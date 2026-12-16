import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle2 } from 'lucide-react';

export default function DeleteAccountForm() {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await base44.entities.AccountDeletionRequest.create({
        email: email.trim(),
        note: note.trim() || undefined,
        requested_at: new Date().toISOString(),
      });
      setDone(true);
    } catch (err) {
      setError(err?.message || 'We could not send your request. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-card p-6 ring-1 ring-samaan/15">
        <CheckCircle2 className="h-8 w-8 text-samaan" aria-hidden="true" />
        <h3 className="mt-3 font-heading text-2xl text-charcoal">Request received</h3>
        <p className="mt-2 text-charcoal/80">
          We will delete the account for <strong>{email}</strong> and the data linked to it within 30 days. If you
          need anything sooner, <a href="mailto:hello@islandrhythmbooks.tt" className="font-semibold text-scarlet underline">email us</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl bg-card p-6 ring-1 ring-samaan/15">
      <div className="space-y-2">
        <Label htmlFor="delete-email">Email address of the account</Label>
        <Input
          id="delete-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>
      <div className="mt-4 space-y-2">
        <Label htmlFor="delete-note">Anything we should know? (optional)</Label>
        <Textarea
          id="delete-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="For example, a different sign-in email or a review you want removed."
          rows={3}
        />
      </div>
      {error && <p className="mt-3 text-sm font-semibold text-destructive">{error}</p>}
      <Button type="submit" disabled={saving} className="mt-5 w-full rounded-full sm:w-auto">
        {saving ? 'Sending…' : 'Request account deletion'}
      </Button>
    </form>
  );
}