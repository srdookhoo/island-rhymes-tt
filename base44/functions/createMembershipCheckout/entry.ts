import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';

// Server-owned catalogue: the browser may only choose a plan id, never a price.
const PLANS = {
  monthly: {
    price_id: 'price_1UpVvjCyZVGqeHq1HMj7TbmJ',
    mode: 'subscription',
    name: 'Monthly All-Access',
  },
  annual: {
    price_id: 'price_1UpVvkCyZVGqeHq1zsnLtJ7A',
    mode: 'subscription',
    name: 'Annual All-Access',
  },
  prepaid_3m: {
    price_id: 'price_1UpVvkCyZVGqeHq1sFum66tv',
    mode: 'payment',
    name: '3-Month Prepaid Pass',
  },
};

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const plan = PLANS[body.plan_id];
    if (!plan) {
      return Response.json({ error: 'Unknown membership plan.' }, { status: 400 });
    }

    const appUrl = req.headers.get('X-Base44-App-Url');
    if (!appUrl) {
      console.error('createMembershipCheckout: missing X-Base44-App-Url header');
      return Response.json({ error: 'Checkout is unavailable right now.' }, { status: 500 });
    }
    const origin = appUrl.replace(/\/$/, '');

    const key = Deno.env.get('STRIPE_SECRET_KEY');
    if (!key) {
      console.error('createMembershipCheckout: STRIPE_SECRET_KEY is not set');
      return Response.json({ error: 'Checkout is unavailable right now.' }, { status: 500 });
    }
    const appId = Deno.env.get('BASE44_APP_ID') || '';

    const params = new URLSearchParams();
    params.set('mode', plan.mode);
    params.set('line_items[0][price]', plan.price_id);
    params.set('line_items[0][quantity]', '1');
    params.set('success_url', `${origin}/membership?checkout=success&session_id={CHECKOUT_SESSION_ID}`);
    params.set('cancel_url', `${origin}/membership?checkout=cancelled`);
    params.set('client_reference_id', user.id);
    params.set('allow_promotion_codes', 'true');
    if (user.email) params.set('customer_email', user.email);
    params.set('metadata[base44_app_id]', appId);
    params.set('metadata[user_id]', user.id);
    params.set('metadata[plan_id]', body.plan_id);
    params.set('metadata[plan_name]', plan.name);
    params.set('metadata[mode]', plan.mode);
    if (plan.mode === 'subscription') {
      params.set('subscription_data[metadata][base44_app_id]', appId);
      params.set('subscription_data[metadata][user_id]', user.id);
      params.set('subscription_data[metadata][plan_id]', body.plan_id);
    }

    const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Stripe-Version': '2025-10-29.clover',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: params.toString(),
    });
    const session = await res.json().catch(() => ({}));

    if (!res.ok || !session.url) {
      console.error('createMembershipCheckout: Stripe error', res.status, session?.error?.message);
      return Response.json(
        { error: session?.error?.message || 'Could not start checkout. Please try again.' },
        { status: 502 }
      );
    }

    return Response.json({ url: session.url, session_id: session.id });
  } catch (error) {
    console.error('createMembershipCheckout failed:', error?.message || error);
    return Response.json({ error: 'Could not start checkout. Please try again.' }, { status: 500 });
  }
}