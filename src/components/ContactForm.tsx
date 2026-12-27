'use client';

import React, { useEffect, useState } from 'react';
import { site } from '@/data/content';
import { useProgress } from '@/lib/progress';

// Free key from web3forms.com. Without it, the form opens the visitor's email app instead.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
type State = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

export default function ContactForm() {
  const [state, setState] = useState<State>('idle');
  const { complete } = useProgress();
  useEffect(() => { complete('contact'); }, [complete]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const subject = `${d.topic} from ${d.name}`;
    if (!KEY) {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}`)}`;
      setState('mail');
      return;
    }
    setState('sending');
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject, name: d.name, email: d.email, message: d.message, botcheck: d.botcheck }),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error();
      form.reset(); setState('sent');
    } catch { setState('error'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label className="full">What is it about?
        <select name="topic" defaultValue="Job or internship"><option>Job or internship</option><option>Research collaboration</option><option>Project</option><option>Something else</option></select>
      </label>
      <label className="full">Message<textarea name="message" rows={6} required maxLength={3000} /></label>
      <input name="botcheck" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-main" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : KEY ? 'Send message' : 'Write in my email app'}</button>
      <p role="status" data-error={state === 'error'}>
        {state === 'sent' && 'Sent. Thank you, I will reply by email.'}
        {state === 'mail' && <>Your email app should open with the message ready. Press send there. If nothing opened, write to <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
        {state === 'error' && <>The message was not sent, and your text is still here. Try again, or write to <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
      </p>
    </form>
  );
}
