import React from 'react';
import { Link } from 'react-router-dom';
import { MEMBERSHIP_PLANS } from '@/lib/membership';
import PlanCard from '@/components/membership/PlanCard';
import { Crown, Mail } from 'lucide-react';

export default function Membership() {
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

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-card p-6 text-center ring-1 ring-samaan/20 md:p-8">
          <h2 className="font-heading text-2xl text-charcoal">Online payments open soon</h2>
          <p className="mt-2 text-charcoal/75">
            We are connecting a local payment option so you can pay from Trinidad &amp; Tobago. In the meantime,
            message us and we will set up your reading access by hand.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-scarlet px-8 py-3 font-heading text-lg text-cream shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Contact us to join
          </Link>
        </div>
      </div>
    </div>
  );
}