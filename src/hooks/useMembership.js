import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';

export function isMembershipActive(membership) {
  return Boolean(
    membership &&
      membership.status === 'active' &&
      (!membership.current_period_end || new Date(membership.current_period_end) > new Date())
  );
}

/**
 * The signed-in reader's current paid access. Access is granted only by the
 * Membership records written by the Stripe webhook.
 */
export default function useMembership() {
  const { user } = useAuth();
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setMembership(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    base44.entities.Membership.filter(
      { user_id: user.id, status: 'active' },
      { sort: '-created_date', limit: 10 }
    )
      .then(({ items }) => {
        if (cancelled) return;
        setMembership(items.find(isMembershipActive) || null);
      })
      .catch(() => {
        if (cancelled) return;
        setMembership(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  return { loading, membership, isMember: Boolean(membership) };
}