import React from 'react';
import { Star } from 'lucide-react';

const SIZES = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-8 w-8' };

// Read-only stars when no onChange is given; tappable stars when it is.
export default function StarRating({ value = 0, onChange, size = 'md', className = '' }) {
  const iconClass = SIZES[size] || SIZES.md;
  const stars = [1, 2, 3, 4, 5];

  if (typeof onChange !== 'function') {
    return (
      <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${value} out of 5 stars`}>
        {stars.map((n) => (
          <Star
            key={n}
            aria-hidden="true"
            className={`${iconClass} ${n <= Math.round(value) ? 'fill-poui text-poui' : 'text-charcoal/25'}`}
          />
        ))}
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1 ${className}`} role="group" aria-label="Choose a star rating">
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          aria-pressed={n <= value}
          className="rounded-full p-0.5 transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
        >
          <Star className={`${iconClass} ${n <= value ? 'fill-poui text-poui' : 'text-charcoal/30'}`} />
        </button>
      ))}
    </div>
  );
}