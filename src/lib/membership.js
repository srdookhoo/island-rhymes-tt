export function isMembershipActive(membership) {
  if (!membership || membership.status !== 'active') return false;
  if (!membership.current_period_end) return true;
  return new Date(membership.current_period_end).getTime() > Date.now();
}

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