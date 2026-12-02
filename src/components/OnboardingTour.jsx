import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import OnboardingCard from '@/components/OnboardingCard';
import { TOUR_STEPS, TOUR_EVENT, hasSeenTour, markTourSeen } from '@/lib/onboarding';

export default function OnboardingTour() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!hasSeenTour()) setOpen(true);
    const start = () => {
      setIndex(0);
      setOpen(true);
    };
    window.addEventListener(TOUR_EVENT, start);
    return () => window.removeEventListener(TOUR_EVENT, start);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const close = () => {
    markTourSeen();
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="tour"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-sm"
        >
          <OnboardingCard
            step={TOUR_STEPS[index]}
            index={index}
            total={TOUR_STEPS.length}
            onNext={() => (index < TOUR_STEPS.length - 1 ? setIndex(index + 1) : close())}
            onBack={() => setIndex(Math.max(0, index - 1))}
            onSkip={close}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}