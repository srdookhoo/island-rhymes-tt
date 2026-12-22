import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function PlanCard({ plan, isCurrent, busy, onChoose }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl bg-card p-6 ring-1 ${
        plan.badge ? 'ring-2 ring-scarlet/40 shadow-lg' : 'ring-samaan/15'
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-scarlet px-3 py-1 text-xs font-bold uppercase tracking-wide text-cream">
          <Sparkles className="h-3 w-3" /> {plan.badge}
        </span>
      )}
      <h3 className="font-heading text-2xl text-charcoal">{plan.name}</h3>
      <p className="mt-3 flex items-baseline gap-1">
        <span className="font-heading text-4xl text-scarlet">{plan.price}</span>
        <span className="text-sm text-charcoal/60">{plan.cadence}</span>
      </p>
      <p className="mt-2 text-sm text-charcoal/70">{plan.blurb}</p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-charcoal/80">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-samaan" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onChoose(plan.id)}
        disabled={busy}
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-scarlet px-6 py-3 font-semibold text-cream transition hover:bg-scarlet/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
      >
        {busy ? 'Opening checkout…' : isCurrent ? 'Renew or extend' : 'Choose this plan'}
      </button>
    </div>
  );
}