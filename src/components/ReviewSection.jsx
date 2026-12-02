import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import StarRating from '@/components/StarRating';
import { MessageSquare, Trash2 } from 'lucide-react';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ReviewSection({ bookId }) {
  const [reviews, setReviews] = useState(null);
  const [me, setMe] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () =>
    base44.entities.Review.filter({ book_id: bookId }, '-created_date', 100)
      .then(setReviews)
      .catch(() => setReviews([]));

  useEffect(() => {
    setReviews(null);
    setRating(0);
    setComment('');
    load();
    base44.auth.me().then(setMe).catch(() => setMe(null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId]);

  const mine = (reviews || []).find((r) => me && r.created_by_id === me.id);

  useEffect(() => {
    if (mine) {
      setRating(mine.rating || 0);
      setComment(mine.comment || '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mine?.id]);

  const average = reviews && reviews.length
    ? reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
    : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!rating) {
      setError('Pick a star rating first.');
      return;
    }
    setSaving(true);
    setError('');
    const payload = {
      book_id: bookId,
      rating,
      comment: comment.trim(),
      reviewer_name: me?.full_name || 'A reader',
    };
    try {
      if (mine) await base44.entities.Review.update(mine.id, payload);
      else await base44.entities.Review.create(payload);
      await load();
    } catch {
      setError('That review did not save. Please try again.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!mine) return;
    setSaving(true);
    try {
      await base44.entities.Review.delete(mine.id);
      setRating(0);
      setComment('');
      await load();
    } catch {
      setError('Could not remove your review. Please try again.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <section aria-labelledby="reviews-heading" className="rounded-2xl bg-cream p-6 ring-1 ring-samaan/15 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-heading text-sm uppercase tracking-wide text-samaan">From our readers</p>
          <h2 id="reviews-heading" className="mt-1 font-heading text-2xl text-charcoal md:text-3xl">
            Reader reviews
          </h2>
        </div>
        {reviews && reviews.length > 0 && (
          <div className="flex items-center gap-3">
            <StarRating value={average} size="sm" />
            <p className="text-sm text-charcoal/70">
              {average.toFixed(1)} · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-card p-5 ring-1 ring-samaan/10">
        <p className="font-heading text-lg text-charcoal">
          {mine ? 'Update your review' : 'Leave a review'}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <StarRating value={rating} onChange={setRating} />
          <p className="text-sm text-charcoal/70">{rating ? `${rating} of 5 stars` : 'Tap a star to rate'}</p>
        </div>
        <label htmlFor="review-comment" className="mt-4 block text-sm font-semibold text-charcoal/80">
          Your comment {mine ? '' : '(optional)'}
        </label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder="What did your little reader love about this story?"
          className="mt-2 w-full rounded-xl border border-samaan/20 bg-cream px-4 py-3 text-base text-charcoal placeholder:text-charcoal/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet"
        />
        {error && <p className="mt-2 text-sm font-semibold text-destructive">{error}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-scarlet px-6 py-2 font-semibold text-cream transition hover:bg-scarlet/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
          >
            <MessageSquare className="h-4 w-4" />
            {saving ? 'Saving…' : mine ? 'Update review' : 'Post review'}
          </button>
        </div>
        {mine && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={saving}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-charcoal/60 transition hover:text-scarlet disabled:opacity-60"
          >
            <Trash2 className="h-4 w-4" /> Remove my review
          </button>
        )}
        {error && <p className="mt-3 text-sm font-semibold text-destructive">{error}</p>}
      </form>

      <div className="mt-6 space-y-4">
        {reviews === null && (
          <div className="flex justify-center py-6">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-samaan/20 border-t-scarlet" />
          </div>
        )}
        {reviews && reviews.length === 0 && (
          <p className="text-charcoal/60">
            No reviews yet — be the first to share what your little reader thought of this story.
          </p>
        )}
        {reviews && reviews.length === 0 && (
          <p className="text-charcoal/60">
            No reviews yet — be the first to share what your little reader thought of this story.
          </p>
        )}
        {(reviews || []).map((r) => (
          <article key={r.id} className="rounded-xl bg-card p-5 ring-1 ring-samaan/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-heading text-lg text-charcoal">
                {r.reviewer_name || 'A reader'}
                {me && r.created_by_id === me.id && <span className="ml-2 text-sm font-normal text-charcoal/50">(you)</span>}
              </p>
              <StarRating value={r.rating || 0} size="sm" />
            </div>
            {r.comment && <p className="mt-2 leading-relaxed text-charcoal/80">{r.comment}</p>}
            <p className="mt-2 text-sm text-charcoal/50">{formatDate(r.created_date)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}