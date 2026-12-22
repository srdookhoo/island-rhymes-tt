import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';

const enc = new TextEncoder();
const PREPAID_DAYS = 90;

async function validSignature(payload: string, header: string, secret: string) {
  const parts = header.split(',');
  const timestamp = parts.find((p) => p.startsWith('t='))?.slice(2);
  const signatures = parts.filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!timestamp || !signatures.length) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${timestamp}.${payload}`));
  const expected = Array.from(new Uint8Array(mac))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return signatures.includes(expected);
}

function statusFromStripe(status: string) {
  if (status === 'active' || status === 'trialing') return 'active';
  if (status === 'past_due' || status === 'unpaid') return 'past_due';
  if (status === 'canceled' || status === 'incomplete_expired') return 'canceled';
  return 'past_due';
}

export default async function (req) {
  try {
    const secret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
    if (!secret) {
      console.error('stripeWebhook: STRIPE_WEBHOOK_SECRET is not set');
      return Response.json({ error: 'Webhook not configured' }, { status: 500 });
    }

    const raw = await req.text();
    const signature = req.headers.get('stripe-signature') || '';
    if (!(await validSignature(raw, signature, secret))) {
      return Response.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const event = JSON.parse(raw);
    const base44 = createClientFromRequest(req);
    const db = base44.asServiceRole.entities.Membership;

    if (
      event.type === 'checkout.session.completed' ||
      event.type === 'checkout.session.async_payment_succeeded'
    ) {
      const session = event.data.object;
      const meta = session.metadata || {};
      if (meta.base44_test_checkout === 'true') {
        return Response.json({ received: true, skipped: 'self-test' });
      }
      if (session.payment_status !== 'paid') {
        return Response.json({ received: true, skipped: 'not paid yet' });
      }

      const user_id = meta.user_id || session.client_reference_id;
      if (!user_id) {
        console.error('stripeWebhook: session without user id', session.id);
        return Response.json({ received: true, skipped: 'no user' });
      }

      const existing = await db.filter({ stripe_session_id: session.id });
      if (existing.length) {
        return Response.json({ received: true, skipped: 'already recorded' });
      }

      const mode = meta.mode === 'subscription' ? 'subscription' : 'payment';
      let periodEnd = new Date(Date.now() + PREPAID_DAYS * 86400000).toISOString();

      if (mode === 'subscription' && session.subscription) {
        const key = Deno.env.get('STRIPE_SECRET_KEY');
        const res = await fetch(
          `https://api.stripe.com/v1/subscriptions/${session.subscription}`,
          {
            headers: {
              Authorization: `Bearer ${key}`,
              'Stripe-Version': '2025-10-29.clover',
            },
          }
        );
        const sub = await res.json().catch(() => ({}));
        const end = sub.current_period_end || sub.items?.data?.[0]?.current_period_end;
        if (end) periodEnd = new Date(end * 1000).toISOString();
        if (!res.ok) {
          console.error('stripeWebhook: could not read subscription', session.subscription, sub?.error?.message);
        }
      }

      await db.create({
        user_id,
        user_email: session.customer_details?.email || session.customer_email || '',
        plan_id: meta.plan_id || 'monthly',
        plan_name: meta.plan_name || 'Island Rhymes All-Access',
        mode,
        status: 'active',
        current_period_end: periodEnd,
        stripe_customer_id: session.customer || '',
        stripe_subscription_id: session.subscription || '',
        stripe_session_id: session.id,
        provider: 'stripe',
      });

      return Response.json({ received: true, granted: true });
    }

    if (
      event.type === 'customer.subscription.updated' ||
      event.type === 'customer.subscription.deleted'
    ) {
      const sub = event.data.object;
      if (sub.metadata?.base44_test_checkout === 'true') {
        return Response.json({ received: true, skipped: 'self-test' });
      }
      const end = sub.current_period_end || sub.items?.data?.[0]?.current_period_end;
      await db.updateMany(
        { stripe_subscription_id: sub.id },
        {
          $set: {
            status: statusFromStripe(sub.status),
            ...(end ? { current_period_end: new Date(end * 1000).toISOString() } : {}),
          },
        }
      );
      return Response.json({ received: true, updated: sub.id });
    }

    return Response.json({ received: true, ignored: event.type });
  } catch (error) {
    console.error('stripeWebhook failed:', error?.message || error);
    return Response.json({ error: 'Webhook handler failed' }, { status: 500 });
  }
}