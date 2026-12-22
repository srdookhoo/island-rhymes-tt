import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import EbookReader from '@/components/EbookReader';
import ShareButton from '@/components/ShareButton';
import ReviewSection from '@/components/ReviewSection';
import ThemeTags from '@/components/ThemeTags';
import FavoriteButton from '@/components/FavoriteButton';
import MembersLock from '@/components/membership/MembersLock';
import useMembership from '@/hooks/useMembership';

export default function EbookLayout({ book }) {
  const { loading, isMember } = useMembership();

  return (
    <div className="px-4 py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-charcoal/60 hover:text-scarlet"
          >
            <ArrowLeft className="h-4 w-4" /> Back to the library
          </Link>
          <div className="text-right">
            <h1 className="font-heading text-2xl text-charcoal md:text-3xl">{book.title}</h1>
            <p className="text-sm text-charcoal/60">{book.age_label}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <ThemeTags themes={book.themes} />
          <div className="flex flex-wrap items-center gap-2">
            <FavoriteButton book={book} />
            <ShareButton title={book.title} text={`Read “${book.title}” on Island Rhymes T&T`} />
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="flex min-h-[40vh] items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-samaan/20 border-t-scarlet" />
            </div>
          ) : isMember ? (
            <EbookReader ebookId={book.ebook_id} book={book} />
          ) : (
            <MembersLock bookTitle={book.title} />
          )}
        </div>

        <div className="mt-10">
          <ReviewSection bookId={book.id} />
        </div>
      </div>
    </div>
  );
}