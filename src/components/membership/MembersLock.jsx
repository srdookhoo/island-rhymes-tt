import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Check, Lock } from 'lucide-react';

const PERKS = [
  'Every story in the library',
  'Read-aloud narration',
  'New releases included',
  'Read on any device',
];

export default function MembersLock({ bookTitle }) {
  return (
    <div className="rounded-3xl bg-card p-8 text-center shadow-sm ring-1 ring-samaan/20 md:p-12">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-poui/20">
        <Lock className="h-6 w-6 text-samaan" aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-heading text-3xl text-charcoal">This story is for members</h2>
      <p className="mx-auto mt-3 max-w-md text-charcoal/75">
        {bookTitle ? `“${bookTitle}” is` : 'This story is'} part of the members’ library. One membership opens every
        story, every read-aloud and every new release.
      </p>

      <ul className="mx-auto mt-6 grid max-w-sm gap-2 text-left">
        {PERKS.map((perk) => (
          <li key={perk} className="flex items-center gap-2 text-charcoal/80">
            <Check className="h-4 w-4 shrink-0 text-samaan" aria-hidden="true" />
            {perk}
          </li>
        ))}
      </ul>

      <Link
        to="/membership"
        className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-scarlet px-8 py-3 font-heading text-lg text-cream shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
      >
        <Crown className="h-5 w-5" aria-hidden="true" />
        See membership plans
      </Link>
      <p className="mt-3 text-sm text-charcoal/60">Monthly, yearly or a prepaid 3-month pass.</p>
    </div>
  );
}