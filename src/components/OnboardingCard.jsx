import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function OnboardingCard({ step, index, total, onNext, onBack, onSkip }) {
  const { Icon, title, body } = step;
  const last = index === total - 1;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-title"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="relative w-full max-w-md rounded-3xl bg-cream p-7 shadow-2xl ring-1 ring-poui/50 md:p-8"
    >
      <button
        type="button"
        onClick={onSkip}
        aria-label="Close the welcome tour"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full text-charcoal/60 transition hover:bg-charcoal/5 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet"
      >
        <X className="h-5 w-5" />
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <motion.span
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="grid h-16 w-16 place-items-center rounded-2xl bg-poui text-charcoal shadow-lg"
          >
            <Icon className="h-8 w-8" aria-hidden="true" />
          </motion.span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-scarlet">
            Step {index + 1} of {total}
          </p>
          <h2 id="tour-title" className="mt-2 font-heading text-3xl leading-tight text-charcoal">
            {title}
          </h2>
          <p className="mt-3 text-charcoal/75">{body}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-6 bg-scarlet' : 'w-2 bg-samaan/20'
            }`}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={index === 0}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-charcoal/70 transition hover:bg-charcoal/5 disabled:opacity-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-scarlet px-6 py-2.5 font-heading text-lg text-cream shadow-lg transition hover:bg-scarlet/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
        >
          {last ? 'Start reading' : 'Next'} <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}