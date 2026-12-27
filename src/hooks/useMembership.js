import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { isMembershipActive } from '@/lib/membership';

export default function useMembership() {
  const { user, isLoadingAuth } = useAuth();
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoadingAuth) return;
    if (!user) {
      setMembership(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    base44.entities.Membership.filter({ user_id: user.id })
      .then((records) => {
        if (cancelled) return;
        setMembership(records.find(isMembershipActive) || null);
      })
      .catch(() => {
        if (!cancelled) setMembership(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id, isLoadingAuth]);

  const isMember = user?.role === 'admin' || Boolean(membership);

  return { loading: isLoadingAuth || loading, membership, isMember, user };
}