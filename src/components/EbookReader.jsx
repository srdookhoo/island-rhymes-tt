import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { useBadges } from '@/lib/badge-context';
import BadgePopup from '@/components/BadgePopup';

// Splits page text into words so the word being spoken can be highlighted.
function highlightWords(text, offset, charIndex) {
  const parts = text.split(/(\s+)/);
  let pos = offset;
  const items = parts.map((part) => {
    const item = { part, start: pos, isWord: /\S/.test(part) };
    pos += part.length;
    return item;
  });
  let active = -1;
  if (charIndex >= 0) {
    items.forEach((item, i) => {
      if (item.isWord && item.start <= charIndex) active = i;
    });
  }
  return items.map((item, i) =>
    item.isWord ? (
      <span
        key={i}
        className={i === active ? 'rounded px-0.5 bg-poui/70 text-charcoal dark:bg-poui dark:text-charcoal' : undefined}
      >
        {item.part}
      </span>
    ) : (
      item.part
    )
  );
}

export default function EbookReader({ ebookId, book }) {
  const [pages, setPages] = useState(null);
  const [index, setIndex] = useState(0);
  const [pending, setPending] = useState([]);
  const { markBookFinished } = useBadges();
  const [speaking, setSpeaking] = useState(false);
  const [charIndex, setCharIndex] = useState(-1);
  const autoRef = useRef(false);
  const utterRef = useRef(null);
  const canSpeak =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function';

  function stopSpeaking() {
    autoRef.current = false;
    utterRef.current = null;
    if (canSpeak) window.speechSynthesis.cancel();
    setSpeaking(false);
    setCharIndex(-1);
  }

  function speakText(text, onDone) {
    const token = {};
    utterRef.current = token;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9;
    u.pitch = 1.05;
    const settle = (finished) => {
      if (utterRef.current !== token) return;
      utterRef.current = null;
      if (finished) onDone();
      else stopSpeaking();
    };
    u.onend = () => settle(true);
    u.onerror = () => settle(false);
    // Word-by-word highlight as the words are spoken.
    u.onboundary = (e) => {
      if (utterRef.current === token && typeof e.charIndex === 'number') setCharIndex(e.charIndex);
    };
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  // Read the given page, then turn to the next one automatically.
  function readPage(i) {
    const p = pages?.[i];
    const text = p ? [p.label, p.text].filter(Boolean).join('. ') : '';
    if (!canSpeak || !text) {
      stopSpeaking();
      return;
    }
    utterRef.current = null;
    setCharIndex(-1);
    window.speechSynthesis.cancel();
    speakText(text, () => {
      if (i < (pages?.length || 0) - 1) setIndex(i + 1);
      else stopSpeaking();
    });
  }

  // While reading aloud, a page turn starts narrating the new page; otherwise it stops narration.
  useEffect(() => {
    if (!canSpeak) return;
    if (autoRef.current) readPage(index);
    else {
      utterRef.current = null;
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    return () => {
      autoRef.current = false;
      utterRef.current = null;
      if (canSpeak) window.speechSynthesis.cancel();
    };
  }, [canSpeak]);

  useEffect(() => {
    setPages(null);
    base44.entities.EbookPage
      .filter({ ebook_id: ebookId }, 'page_number', 200)
      .then((p) => {
        setPages(p);
        setIndex(0);
      })
      .catch(() => setPages([]));
  }, [ebookId]);

  useEffect(() => {
    function onKey(e) {
      if (!pages) return;
      if (e.key === 'ArrowRight' && index < pages.length - 1) setIndex(index + 1);
      if (e.key === 'ArrowLeft' && index > 0) setIndex(index - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pages, index]);

  useEffect(() => {
    if (pages && pages.length && index === pages.length - 1 && book) {
      const newly = markBookFinished(book);
      if (newly && newly.length) setPending((p) => [...p, ...newly]);
    }
  }, [pages, index, book, markBookFinished]);

  if (!pages) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-samaan/20 border-t-scarlet" />
      </div>
    );
  }

  if (!pages.length) {
    return <p className="py-20 text-center text-charcoal/60">No pages in this ebook yet.</p>;
  }

  const page = pages[index];
  const atStart = index === 0;
  const atEnd = index === pages.length - 1;

  function toggleSpeak() {
    if (!canSpeak) return;
    if (speaking) {
      stopSpeaking();
      return;
    }
    autoRef.current = true;
    readPage(index);
  }

  return (
    <div>
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={page.id || index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-samaan/15"
          >
            <Image
              src={page.image}
              alt={page.is_cover ? 'Cover' : `${page.letter} — ${page.label}`}
              className="aspect-[4/3] w-full"
              fittingType="fit"
            />
          </motion.div>
        </AnimatePresence>

        {!atStart && (
          <button
            onClick={() => setIndex(index - 1)}
            aria-label="Previous page"
            className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-charcoal shadow-lg transition hover:bg-cream md:left-4"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}
        {!atEnd && (
          <button
            onClick={() => setIndex(index + 1)}
            aria-label="Next page"
            className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-charcoal shadow-lg transition hover:bg-cream md:right-4"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-heading text-lg text-charcoal">
          {page.is_cover ? (
            'Cover'
          ) : page.letter ? (
            <>
              <span className="text-scarlet">{page.letter}</span>{' '}
              <span className="text-charcoal/70">— {page.label}</span>
            </>
          ) : (
            <span className="text-charcoal/70">{page.label}</span>
          )}
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <p className="text-sm text-charcoal/70">
            {index + 1} / {pages.length}
          </p>
          {canSpeak && (
            <button
              type="button"
              onClick={toggleSpeak}
              aria-label={speaking ? 'Stop reading' : 'Read this page to me'}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-sm font-semibold text-cream transition hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-2"
            >
              {speaking ? <><VolumeX className="h-4 w-4" /> Stop</> : <><Volume2 className="h-4 w-4" /> Read to me</>}
            </button>
          )}
        </div>
      </div>

      {page.text && (
        <div className="mt-4 rounded-2xl bg-cream p-5 ring-1 ring-samaan/15">
          <p className="whitespace-pre-line font-heading text-xl leading-relaxed text-charcoal/85">
            {highlightWords(page.text, page.label ? page.label.length + 2 : 0, charIndex)}
          </p>
        </div>
      )}

      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-samaan/15">
        <div
          className="h-full rounded-full bg-poui transition-all"
          style={{ width: `${((index + 1) / pages.length) * 100}%` }}
        />
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {pages.map((p, i) => (
          <button
            key={p.id || i}
            onClick={() => setIndex(i)}
            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md ring-2 transition ${
              i === index ? 'ring-scarlet' : 'ring-transparent hover:ring-samaan/30'
            }`}
          >
            <Image src={p.image} alt="" className="h-full w-full" fittingType="fill" />
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-sm text-charcoal/70">
        Use the arrows or your ← → keys to turn the page.
      </p>

      {pending.length > 0 && (
        <BadgePopup badge={pending[0]} onDismiss={() => setPending((p) => p.slice(1))} />
      )}
    </div>
  );
}