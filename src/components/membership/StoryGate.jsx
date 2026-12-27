import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Crown, ArrowLeft, BookOpen } from 'lucide-react';
import { Image } from '@/components/ui/image';

export default function StoryGate({ book }) {
  return (
    <div className="px-6 py-10 md:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm text-charcoal/60 transition hover:text-scarlet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the library
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl bg-card shadow-lg ring-1 ring-samaan/20">
          <div className="grid md:grid-cols-[240px_1fr]">
            <div className="relative">
              <Image
                src={book.cover_image}
                alt={book.title}
                className="aspect-[3/4] w-full md:h-full"
                fittingType="fill"
              />
              <div className="absolute inset-0 grid place-items-center bg-charcoal/45">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-cream/95 shadow-lg">
                  <Lock className="h-7 w-7 text-samaan" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-poui/20 px-3 py-1 font-heading text-xs uppercase tracking-[0.2em] text-samaan">
                <Crown className="h-3.5 w-3.5" aria-hidden="true" /> Members only
              </span>
              <h1 className="mt-3 font-heading text-3xl text-charcoal md:text-4xl">{book.title}</h1>
              <p className="mt-1 text-sm text-charcoal/60">
                {book.age_label}
                {book.page_count ? ` · ${book.page_count} pages` : ''}
              </p>
              <p className="mt-4 text-charcoal/80">
                This story opens for members of the village. Join to read “{book.title}” and every other story in
                the library, with new releases included.
              </p>
              {book.snippet && (
                <p className="mt-4 rounded-2xl bg-scarlet/5 p-4 font-heading text-lg italic leading-relaxed text-charcoal/80 ring-1 ring-scarlet/15">
                  “{book.snippet}”
                </p>
              )}
              <Link
                to="/membership"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-scarlet px-6 py-3 font-heading text-lg text-cream shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" /> See membership plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}