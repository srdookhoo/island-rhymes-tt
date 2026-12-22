import { base44 } from '@/api/base44Client';

export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly All-Access',
    price: '$4.99',
    cadence: 'per month',
    badge: null,
    blurb: 'The whole library, renewed each month. Cancel anytime.',
    features: [
      'Every story in the library',
      'New releases included',
      'Read-aloud narration',
      'Read on any device',
    ],
  },
  {
    id: 'annual',
    name: 'Annual All-Access',
    price: '$39.99',
    cadence: 'per year',
    badge: 'Best value',
    blurb: 'Two months free compared with paying monthly.',
    features: [
      'Everything in Monthly',
      'Two months free',
      'One payment for the year',
      'Cancel before renewal',
    ],
  },
  {
    id: 'prepaid_3m',
    name: '3-Month Pass',
    price: '$9.99',
    cadence: 'one payment',
    badge: 'No auto-renewal',
    blurb: 'A prepaid pass for three months of reading. Nothing renews.',
    features: [
      'Three months of access',
      'No subscription, no renewal',
      'Buy again whenever you like',
      'Great for school holidays',
    ],
  },
];

/**
 * Opens Stripe Checkout. When the app runs inside the builder preview iframe the
 * tab is opened synchronously in the click handler so popup blockers keep it.
 */
export async function startMembershipCheckout(planId) {
  const isFramed = window.self !== window.top;
  const checkoutTab = isFramed ? window.open('', '_blank') : null;
  if (isFramed && !checkoutTab) {
    throw new Error('Allow pop-ups to continue to checkout.');
  }
  if (checkoutTab) checkoutTab.opener = null;

  try {
    const res = await base44.functions.invoke('createMembershipCheckout', { plan_id: planId });
    const url = res?.data?.url;
    if (!url) throw new Error(res?.data?.error || 'Could not start checkout.');
    if (checkoutTab) checkoutTab.location.replace(url);
    else window.location.assign(url);
  } catch (error) {
    checkoutTab?.close();
    throw error;
  }
}