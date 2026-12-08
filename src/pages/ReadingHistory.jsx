import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReadingHistory } from '@/lib/reading-history-context';
import { useBadges } from '@/lib/badge-context';
import { History, BookOpen, Trash2, ArrowRight, Heart } from 'lucide-react';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import PullIndicator from '@/components/PullIndicator';
import HistoryEntry from '@/components/HistoryEntry';

const TABS = [
  { id: 'all', label: 'All stories' },
  { id: 'favorites', label: 'Favourites' },
];

export default function ReadingHistory() {
  const { history, favorites, clearHistory, refresh } = useReadingHistory();
  const { finished } = useBadges();
  const { ref, pullDistance, refreshing } = usePullToRefresh(refresh);
  const [tab, setTab] = useState('all');

  const entries = tab === 'favorites' ? favorites : history;
  const isFinished = (entry) => Boolean(entry.ebook_id && finished?.has(entry.ebook_id));

  return (
    <div ref={ref} className="px-6 py-12 md:py-16">
      <PullIndicator className="mx-auto max-w-5xl" pullDistance={pullDistance} refreshing={refreshing} />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-poui">Your journey</p>
            <h1 className="mt-2 font-heading text-4xl text-charcoal md:text-5xl">Reading History</h1>
            <p className="mt-3 text-charcoal/70">
              The stories you've opened, most recent first. Pick up right where you left off.
            </p>
          </div>
          {tab === 'all' && history.length > 0 && (
            <button
              onClick={clearHistory}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-samaan/20 px-4 py-2 text-sm text-charcoal/70 transition hover:border-scarlet hover:text-scarlet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
            >
              <Trash2 className="h-4 w-4" /> Clear history
            </button>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All stories', count: history.length },
            { id: 'favorites', label: 'Favourites', count: favorites.length },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-pressed={tab === t.id}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2 ${
                tab === t.id
                  ? 'bg-samaan text-cream'
                  : 'bg-cream text-charcoal/70 ring-1 ring-samaan/15 hover:text-scarlet'
              }`}
            >
              {t.label}
              <span className={tab === t.id ? 'text-cream/70' : 'text-charcoal/45'}>{t.count}</span>
            </button>
          ))}
        </div>

        {entries.length === 0 ? (
          <div className="mt-16 flex flex-col items-center text-center">
            {tab === 'favorites' ? (
              <>
                <Heart className="h-12 w-12 text-samaan/40" />
                <p className="mt-4 font-heading text-2xl text-charcoal/70">No favourites yet</p>
                <p className="mt-2 text-charcoal/70">
                  Open a story and tap “Add to favourites” to keep it close.
                </p>
              </>
            ) : (
              <>
                <History className="h-12 w-12 text-samaan/40" />
                <p className="mt-4 font-heading text-2xl text-charcoal/70">No stories opened yet</p>
                <p className="mt-2 text-charcoal/70">Open a book and it'll show up here.</p>
              </>
            )}
            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-poui px-6 py-3 font-heading text-lg text-charcoal transition hover:brightness-105"
            >
              <BookOpen className="h-5 w-5" /> Browse the library <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {entries.map((entry) => (
              <HistoryEntry key={entry.id} entry={entry} finished={isFinished(entry)} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}