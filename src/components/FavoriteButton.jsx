import React from 'react';
import { Heart } from 'lucide-react';
import { useReadingHistory } from '@/lib/reading-history-context';

export default function FavoriteButton({ book, className = '' }) {
  const { isFavorite, toggleFavorite } = useReadingHistory();
  if (!book) return null;
  const active = isFavorite(book.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(book)}
      aria-pressed={active}
      aria-label={active ? 'Remove from favourites' : 'Add to favourites'}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2 ${
        active
          ? 'border-scarlet bg-scarlet/10 text-scarlet'
          : 'border-samaan/25 text-charcoal hover:border-scarlet hover:text-scarlet'
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${active ? 'fill-scarlet' : ''}`} aria-hidden="true" />
      {active ? 'In favourites' : 'Add to favourites'}
    </button>
  );
}