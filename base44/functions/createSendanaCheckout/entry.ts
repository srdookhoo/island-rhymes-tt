import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';
import { secrets } from 'base44:runtime';

const MAX_QUANTITY = 10;

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const requested = Array.isArray(body.items) ? body.items : [];
    if (!requested.length) {
      return Response.json({ error: 'Your cart is empty.' }, { status: 400 });
    }

    // Prices always come from the stored Book records, never from the request body.
    const items = [];
    for (const raw of requested) {
      const bookId = String(raw?.book_id || raw?.id || '');
      if (!bookId) {
        return Response.json({ error: 'A cart item is missing its book id.' }, { status: 400 });
      }
      const quantity = Number(raw?.quantity ?? 1);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
        return Response.json({ error: 'Invalid item quantity.' }, { status: 400 });
      }
      let book = null;
      try {
        book = await base44.asServiceRole.entities.Book.get(bookId);
      } catch {
        book = null;
      }
      if (!book || book.available === false) {
        return Response.json(
          { error: 'One of the books in your cart is no longer available.' },
          { status: 400 }
        );
      }
      const price = Number(book.price);
      if (!Number.isFinite(price) || price <= 0) {
        return Response.json(
          { error: 'One of the books in your cart cannot be purchased right now.' },
          { status: 400 }
        );
      }
      items.push({ book_id: book.id, title: book.title, price, quantity });
    }

    const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

    const orderReference = 'TT-' + Date.now().toString(36).toUpperCase();
    const itemsSummary = items.map((i) => `${i.quantity}x ${i.title}`).join(', ');
    const itemsJson = JSON.stringify(items);

    let order = { id: null };
    try {
      order = await base44.asServiceRole.entities.Order.create({
        order_reference: orderReference,
        total,
        status: 'pending',
        customer_email: body.customer_email || user.email || '',
        customer_name: body.customer_name || user.full_name || '',
        items_json: itemsJson,
      });
    } catch {
      /* order tracking is best-effort */
    }

    const apiKey = secrets.get('SENDANA_API_KEY');
    const merchantId = secrets.get('SENDANA_MERCHANT_ID');
    const baseUrl = secrets.get('SENDANA_API_BASE_URL');
    if (!apiKey || !merchantId || !baseUrl) {
      return Response.json(
        {
          error:
            'Sendana is not yet configured. Add your Sendana merchant credentials (SENDANA_API_KEY, SENDANA_MERCHANT_ID, SENDANA_API_BASE_URL) in the app secrets to enable checkout.',
          order_reference: orderReference,
          total,
        },
        { status: 503 }
      );
    }

    // The return target is always this app's own origin — never caller-supplied.
    const returnUrl = new URL('/order-success', new URL(req.url).origin).href;

    let data = {};
    try {
      const res = await fetch(baseUrl.replace(/\/$/, '') + '/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + apiKey,
        },
        body: JSON.stringify({
          merchant_id: merchantId,
          amount: Number(total.toFixed(2)),
          currency: 'USD',
          reference: orderReference,
          description: itemsSummary,
          return_url: returnUrl,
          customer_email: body.customer_email || user.email || undefined,
          customer_name: body.customer_name || user.full_name || undefined,
        }),
      });
      data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return Response.json(
          {
            error:
              'Sendana rejected the payment request: ' +
              (data.message || data.error || res.statusText),
            order_reference: orderReference,
          },
          { status: 502 }
        );
      }
    } catch (e) {
      return Response.json(
        { error: 'Could not reach Sendana: ' + e.message, order_reference: orderReference },
        { status: 502 }
      );
    }

    const checkoutUrl =
      data.checkout_url ||
      data.payment_url ||
      data.redirect_url ||
      data.url ||
      (data.links && data.links.redirect && data.links.redirect.href) ||
      (data.data && (data.data.checkout_url || data.data.payment_url || data.data.redirect_url));

    if (!checkoutUrl) {
      return Response.json(
        {
          error:
            'Sendana did not return a checkout URL. Confirm the API response shape against Sendana merchant docs.',
          order_reference: orderReference,
        },
        { status: 502 }
      );
    }

    return Response.json({
      checkout_url: checkoutUrl,
      order_id: order.id,
      order_reference: orderReference,
      total,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}