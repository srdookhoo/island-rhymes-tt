import React from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { ArrowRight, Check } from 'lucide-react';

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  return new Date(ts).toLocaleDateString();
}

export default function HistoryEntry({ entry, finished = false }) {
  return (
    <li>
      <Link
        to={`/book/${entry.id}`}
        className="flex items-center gap-5 rounded-2xl bg-cream p-4 ring-1 ring-samaan/15 transition hover:ring-scarlet/40"
      >
        <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg shadow">
          <Image src={entry.cover_image} alt={entry.title} className="h-full w-full" fittingType="fill" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-xl text-charcoal">{entry.title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            {entry.age_label && <span className="text-sm text-charcoal/60">{entry.age_label}</span>}
            {finished && (
              <span className="inline-flex items-center gap-1 rounded-full bg-samaan/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-samaan">
                <Check className="h-3 w-3" aria-hidden="true" /> Finished
              </span>
            )}
          </div>
          {entry.openedAt && (
            <p className="mt-2 text-sm uppercase tracking-wide text-samaan">Opened {timeAgo(entry.openedAt)}</p>
          )}
        </div>
        <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-scarlet sm:inline-flex">
          {finished ? 'Read again' : 'Continue'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
    </li>
  );
}