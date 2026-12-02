import React from 'react';
import { Share2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

export default function ShareButton({ title, text, className = '' }) {
  async function share() {
    const url = window.location.href;
    const payload = { title, text, url };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: 'Link copied', description: 'Paste it wherever you like to share the story.' });
    } catch {
      toast({ title: 'Could not share this story', description: url, variant: 'destructive' });
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-samaan/25 px-4 py-2 text-sm font-semibold text-charcoal transition hover:border-scarlet hover:text-scarlet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2 ${className}`}
    >
      <Share2 className="h-4 w-4" aria-hidden="true" /> Share this story
    </button>
  );
}