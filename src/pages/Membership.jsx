import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { MEMBERSHIP_PLANS, startMembershipCheckout } from '@/lib/membership';
import PlanCard from '@/components/membership/PlanCard';
import { Crown, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Membership() {
  const { user } = useAuth();
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    const { items } = await base44.entities.Membership.filter(
      { user_id: user.id },
      { sort: '-created_date', limit: 20 }
    );
    setMemberships(items);
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const state = new URLSearchParams(window.location.search).get('checkout');
    if (state === 'success') {
      setNotice('Thank you! Your membership is being activated — this usually takes a few seconds.');
      const timer = setTimeout(load, 4000);
      return () => clearTimeout(timer);
    }
    if (state === 'cancelled') setNotice('Checkout cancelled. No payment was taken.');
  }, [load]);

  const active = memberships.find(
    (m) => m.status === 'active' && (!m.current_period_end || new Date(m.current_period_end) > new Date())
  );

  async function choose(planId) {
    setError('');
    setBusy(planId);
    try {
      await startMembershipCheckout(planId);
    } catch (e) {
      setError(e?.response?.data?.error || e?.message || 'Could not start checkout.');
      setBusy('');
    }
  }

  return (
    <div className="px-6 py-10 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-poui/20 px-4 py-1 font-heading text-sm uppercase tracking-[0.2em] text-samaan">
            <Crown className="h-4 w-4" /> Membership
          </span>
          <h1 className="mt-4 font-heading text-4xl text-charcoal md:text-5xl">Read the whole library</h1>
          <p className="mx-auto mt-3 max-w-2xl text-charcoal/75">
            One membership opens every story, every read-aloud and every new release. Pay monthly, save with a
            year, or buy a prepaid pass with nothing to renew.
          </p>
        </div>

        {notice && (
          <div className="mx-auto mt-8 flex max-w-2xl items-start gap-2 rounded-2xl bg-samaan/10 p-4 text-sm text-samaan">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{notice}</p>
          </div>
        )}

        {!loading && active && (
          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-card p-6 ring-1 ring-samaan/20 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-heading text-xl text-charcoal">You are a member</p>
              <p className="text-sm text-charcoal/70">
                {active.plan_name}
                {active.current_period_end
                  ? ` · ${active.mode === 'subscription' ? 'renews' : 'runs until'} ${new Date(
                      active.current_period_end
                    ).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}`
                  : ''}
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-samaan px-5 py-2 font-semibold text-cream transition hover:bg-samaan/90"
            >
              Start reading
            </Link>
          </div>
        )}

        {error && (
          <div className="mx-auto mt-8 flex max-w-2xl items-start gap-2 rounded-2xl bg-scarlet/10 p-4 text-sm text-scarlet">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isCurrent={active?.plan_id === plan.id}
              busy={busy === plan.id}
              onChoose={choose}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-charcoal/60">
          Payments are handled securely by Stripe. Subscriptions renew automatically until cancelled — a prepaid
          pass never renews. Have a discount code? Enter it at checkout.
        </p>
      </div>
    </div>
  );
}