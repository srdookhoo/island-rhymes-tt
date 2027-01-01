import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import { ArrowLeft, Smartphone } from 'lucide-react';
import ThemeTags from '@/components/ThemeTags';
import ShareButton from '@/components/ShareButton';
import FavoriteButton from '@/components/FavoriteButton';

// Store listing links — fill these in once the listings are live.
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.base6abd0752646018ec90ff9353.app';
const APP_STORE_URL = '';

export default function StoryPreview({ book }) {
  const [sample, setSample] = useState(null);

  useEffect(() => {
    let active = true;
    base44.entities.EbookPage
      .filter({ ebook_id: book.ebook_id }, { sort: 'page_number', limit: 4 })
      .then((page) => {
        const pages = page?.items ?? [];
        const pick = pages.find((p) => !p.is_cover && p.text) || pages[0];
        if (active) setSample(pick || null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [book.ebook_id]);

  const hasStoreLink = Boolean(GOOGLE_PLAY_URL || APP_STORE_URL);

  return (
    <div className="px-6 py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-charcoal/60 hover:text-scarlet">
          <ArrowLeft className="h-4 w-4" /> Back to the library
        </Link>

        <div className="mt-8 grid gap-8 md:gap-10 md:grid-cols-2">
          <div className="md:sticky md:top-20 md:self-start">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <Image src={book.cover_image} alt={book.title} className="aspect-[3/4] w-full" fittingType="fill" />
            </div>
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-cream p-6 ring-1 ring-samaan/15">
              <p className="font-heading text-sm uppercase tracking-wide text-samaan">{book.age_label}</p>
              <span className="rounded-full bg-samaan/10 px-3 py-1 text-sm font-semibold text-samaan">{book.page_count} pages</span>
            </div>
          </div>

          <div className="space-y-8 md:space-y-10">
            <div>
              <h1 className="font-heading text-4xl text-charcoal md:text-5xl">{book.title}</h1>
              <ThemeTags themes={book.themes} className="mt-3" />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <FavoriteButton book={book} />
                <ShareButton title={book.title} text={`Read “${book.title}” on Island Rhymes T&T`} />
              </div>
            </div>

            <div>
              <p className="font-heading text-sm uppercase tracking-wide text-poui">The story</p>
              <p className="mt-3 text-lg leading-relaxed text-charcoal/80">{book.description}</p>
            </div>

            {sample && (
              <div>
                <p className="font-heading text-sm uppercase tracking-wide text-scarlet">Peek inside</p>
                <div className="mt-3 overflow-hidden rounded-2xl bg-cream ring-1 ring-samaan/15">
                  <Image
                    src={sample.image}
                    alt={sample.label || `A page from ${book.title}`}
                    className="aspect-[4/3] w-full"
                    fittingType="fill"
                  />
                  {sample.text && <p className="p-4 text-charcoal/80">{sample.text}</p>}
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-samaan p-6 text-cream">
              <Smartphone className="h-6 w-6 text-poui" />
              <h2 className="mt-2 font-heading text-2xl text-poui">The full story opens in the app</h2>
              <p className="mt-2 text-cream/90">
                The browser shows a peek. Every illustrated page, with read-aloud rhyme, lives in the
                Island Rhymes T&amp;T app for iPhone and Android.
              </p>
              {hasStoreLink ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {GOOGLE_PLAY_URL && (
                    <a
                      href={GOOGLE_PLAY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full bg-poui px-5 font-semibold text-charcoal"
                    >
                      Get it on Google Play
                    </a>
                  )}
                  {APP_STORE_URL && (
                    <a
                      href={APP_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full bg-cream px-5 font-semibold text-charcoal"
                    >
                      Download on the App Store
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-sm text-cream/70">Coming soon to Google Play and the App Store.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}