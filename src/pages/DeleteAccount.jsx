import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Smartphone, Mail, ShieldCheck } from 'lucide-react';
import DeleteAccountForm from '@/components/DeleteAccountForm';

const DELETED = [
  'Your account record, email address and encrypted password',
  'The sign-in link to Google, Microsoft, Facebook or Apple, if you used one',
  'The reviews and star ratings you posted',
];

const KEPT = [
  'Reading history, favourites and badges live only on your device — clear them in the app or uninstall it',
  'Nothing is kept on our servers once your account is deleted, beyond what the law requires us to hold',
];

export default function DeleteAccount() {
  return (
    <div className="min-h-screen bg-cream">
      <section className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-samaan">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-samaan" />
        <div className="relative z-10 px-6 py-20 text-center">
          <Trash2 className="mx-auto h-10 w-10 text-poui" aria-hidden="true" />
          <p className="mt-4 font-heading text-sm uppercase tracking-[0.4em] text-poui">Your data, your choice</p>
          <h1 className="mt-3 font-heading text-4xl text-cream md:text-5xl">Delete your account</h1>
          <p className="mt-3 text-cream/80">No sign-in needed to ask us to delete an account.</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-10 text-lg leading-relaxed">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-card p-5 ring-1 ring-samaan/15">
              <Smartphone className="h-6 w-6 text-scarlet" aria-hidden="true" />
              <h2 className="mt-2 font-heading text-xl text-charcoal">Already signed in?</h2>
              <p className="mt-1 text-sm text-charcoal/70">
                Delete instantly from the{' '}
                <Link to="/settings" className="font-semibold text-scarlet underline">Settings</Link> screen.
              </p>
            </div>
            <div className="rounded-2xl bg-card p-5 ring-1 ring-samaan/15">
              <Mail className="h-6 w-6 text-scarlet" aria-hidden="true" />
              <h2 className="mt-2 font-heading text-xl text-charcoal">Can&apos;t sign in?</h2>
              <p className="mt-1 text-sm text-charcoal/70">Send us a request below and we will do it for you.</p>
            </div>
          </div>

          <section className="scroll-mt-24">
            <h2 className="font-heading text-2xl text-charcoal">Request deletion</h2>
            <p className="mt-2 text-charcoal/80">
              Tell us the email address on the account. We process requests within 30 days and reply to confirm.
            </p>
            <div className="mt-4">
              <DeleteAccountForm />
            </div>
          </section>

          <section className="scroll-mt-24">
            <h2 className="font-heading text-2xl text-charcoal">What gets deleted</h2>
            <ul className="mt-3 space-y-2">
              {DELETED.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Trash2 className="mt-1 h-4 w-4 shrink-0 text-scarlet" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="scroll-mt-24">
            <h2 className="font-heading text-2xl text-charcoal">What stays on your device</h2>
            <ul className="mt-3 space-y-2">
              {KEPT.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-samaan" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="scroll-mt-24">
            <h2 className="font-heading text-2xl text-charcoal">More about your data</h2>
            <p className="mt-3 text-charcoal/80">
              Read our <Link to="/privacy" className="font-semibold text-scarlet underline">Privacy Policy</Link> and{' '}
              <Link to="/data-safety" className="font-semibold text-scarlet underline">Data Safety</Link> pages, or{' '}
              <Link to="/contact" className="font-semibold text-scarlet underline">contact us</Link> with any question.
            </p>
          </section>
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