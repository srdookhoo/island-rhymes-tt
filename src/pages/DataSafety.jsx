import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Trash2, Baby, X, Check } from 'lucide-react';

const EFFECTIVE_DATE = '8 December 2026';

const DATA_TYPES = [
  {
    name: 'Email address',
    collected: 'Collected',
    shared: 'Not shared',
    purpose: 'Creating your account, signing in, and sending purchase or account messages.',
    optional: 'Required to have an account',
  },
  {
    name: 'Name',
    collected: 'Collected',
    shared: 'Not shared',
    purpose: 'Greeting you in the app and signing the reviews you choose to post.',
    optional: 'Optional — only what your sign-in provider shares',
  },
  {
    name: 'Password',
    collected: 'Collected (encrypted)',
    shared: 'Not shared',
    purpose: 'Keeping your account secure. Stored encrypted, never in plain text.',
    optional: 'Required for email sign-in',
  },
  {
    name: 'Purchase history',
    collected: 'Collected',
    shared: 'Shared with Google Play billing',
    purpose: 'Confirming a purchase and unlocking the book you bought.',
    optional: 'Only if you buy a book',
  },
  {
    name: 'Device or other IDs',
    collected: 'Collected',
    shared: 'Not shared',
    purpose: 'A device and app-instance identifier used by the mobile app so it can run correctly, keep accounts secure and report crashes.',
    optional: 'Required for the mobile app to run',
  },
  {
    name: 'Reviews you write',
    collected: 'Collected',
    shared: 'Visible to other readers in the app',
    purpose: 'Showing star ratings and comments on a story page.',
    optional: 'Optional',
  },
  {
    name: 'Reading activity (history, favourites, badges)',
    collected: 'Not collected — stored on your device only',
    shared: 'Not shared',
    purpose: 'Remembering where you left off and which stories you finished.',
    optional: 'Optional — cleared when you clear it or uninstall',
  },
];

const NOT_COLLECTED = [
  'Precise or approximate location',
  'Contacts, calendar or call logs',
  'Photos, videos or files on your device',
  'Camera or microphone access',
  'Advertising IDs used to target ads elsewhere (the app shows no advertising)',
  'Card or bank details (payments are handled by Google Play)',
];

function Badge({ ok, children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
        ok ? 'bg-samaan/10 text-samaan' : 'bg-muted text-charcoal/70'
      }`}
    >
      {ok ? <Check className="h-3 w-3" aria-hidden="true" /> : <X className="h-3 w-3" aria-hidden="true" />}
      {children}
    </span>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <section className="scroll-mt-24">
      <h2 className="flex items-center gap-2 font-heading text-2xl text-charcoal">
        {Icon && <Icon className="h-5 w-5 text-scarlet" aria-hidden="true" />}
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-charcoal/80">{children}</div>
    </section>
  );
}

export default function DataSafety() {
  return (
    <div className="min-h-screen bg-cream">
      <section className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-samaan">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-samaan" />
        <div className="relative z-10 px-6 py-20 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-poui" aria-hidden="true" />
          <p className="mt-4 font-heading text-sm uppercase tracking-[0.4em] text-poui">Data safety</p>
          <h1 className="mt-3 font-heading text-4xl text-cream md:text-5xl">Our Data Safety Declaration</h1>
          <p className="mt-3 text-cream/80">Effective {EFFECTIVE_DATE}</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-10 text-lg leading-relaxed">
          <p className="rounded-2xl bg-card p-6 text-charcoal/80 ring-1 ring-samaan/15">
            This page is the plain-language version of the data safety declaration we file with Google Play. It lists
            every type of data Island Rhymes T&amp;T collects or shares, why, and whether you can use the app without
            giving it. Nothing here is sold, and no data is used for advertising.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-card p-5 ring-1 ring-samaan/15">
              <p className="font-heading text-xl text-charcoal">What we collect</p>
              <p className="mt-1 text-sm text-charcoal/70">Account details, purchases and the reviews you choose to post.</p>
            </div>
            <div className="rounded-2xl bg-card p-5 ring-1 ring-samaan/15">
              <p className="font-heading text-xl text-charcoal">What we share</p>
              <p className="mt-1 text-sm text-charcoal/70">Only purchase details, with Google Play billing. Nothing else.</p>
            </div>
            <div className="rounded-2xl bg-card p-5 ring-1 ring-samaan/15">
              <p className="font-heading text-xl text-charcoal">What stays put</p>
              <p className="mt-1 text-sm text-charcoal/70">Reading history, favourites and badges live on your device.</p>
            </div>
          </div>

          <Section title="1. Data types we collect and share">
            <div className="space-y-3">
              {DATA_TYPES.map((item) => (
                <div key={item.name} className="rounded-2xl bg-card p-5 ring-1 ring-samaan/15">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-heading text-xl text-charcoal">{item.name}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge ok={item.collected.startsWith('Collected')}>{item.collected}</Badge>
                      <Badge ok={false}>{item.shared}</Badge>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-charcoal/70">{item.purpose}</p>
                  <p className="mt-1 text-sm text-charcoal/55">{item.optional}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="2. Data we never collect" icon={X}>
            <ul className="space-y-2">
              {NOT_COLLECTED.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <X className="mt-1 h-4 w-4 shrink-0 text-scarlet" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="3. Security practices" icon={Lock}>
            <p>All data travels over an encrypted connection. Passwords are stored encrypted, purchase tokens are verified with Google before a book unlocks, and access to stored data is limited to the people who run the library.</p>
            <p>You can use most of the app without an account — signing in is only needed to buy a book, leave a review, or keep your library across devices.</p>
          </Section>

          <Section title="4. Deleting your data" icon={Trash2}>
            <p>
              You can delete your account and its data yourself from the <Link to="/settings" className="font-semibold text-scarlet underline">Settings</Link> screen. That removes your account record, the reviews you posted, and any purchase records we hold. Reading history, favourites and badges are cleared from your device when you clear them in the app or uninstall it.
            </p>
            <p>
              If you would rather ask us to do it, <Link to="/contact" className="font-semibold text-scarlet underline">contact us</Link> and we will delete your data within 30 days.
            </p>
          </Section>

          <Section title="5. Children&apos;s privacy" icon={Baby}>
            <p>
              Island Rhymes T&amp;T is made for young children to enjoy with a parent or guardian, and accounts are created by adults. We do not knowingly collect personal information from children, and we never show advertising or ask for a child&apos;s location, photo or contact details.
            </p>
          </Section>

          <Section title="6. Questions">
            <p>
              If anything here is unclear, read our <Link to="/privacy" className="font-semibold text-scarlet underline">Privacy Policy</Link> or <Link to="/contact" className="font-semibold text-scarlet underline">get in touch</Link>.
            </p>
          </Section>
        </div>

        <div className="mt-12 rounded-2xl border border-samaan/15 bg-card p-6 text-center shadow-sm">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-scarlet px-8 py-3 font-heading text-lg text-cream shadow-lg transition hover:scale-105">
            Back to the library
          </Link>
        </div>
      </section>
    </div>
  );
}