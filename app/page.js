"use client";

import { useState } from 'react';

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Real Estate Mentor</h1>
      <p className="text-white/80 max-w-2xl">
        Membership opening soon — join the waitlist to be first to get access to
        Hans’s weekly training videos and the monthly live webinar.
      </p>

      <form
        className="flex flex-col sm:flex-row gap-3 max-w-xl"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-xl bg-white/10 border border-white/15 px-4 py-3 outline-none"
        />
        <button
          className="rounded-xl px-6 py-3 bg-fuchsia-500/80 hover:bg-fuchsia-500 font-medium"
          type="submit"
        >
          Join waitlist
        </button>
      </form>

      {submitted && (
        <div className="text-emerald-300/90">
          Thanks! You’re on the waitlist. (We’ll wire email/CRM next.)
        </div>
      )}

      <div className="mt-10 rounded-2xl border border-white/10 p-6">
        <h2 className="text-2xl font-semibold mb-2">Members Area</h2>
        <p className="text-white/75">
          Already have access? <a className="underline" href="/member/join">Sign in</a> to view the video library.
        </p>
      </div>
    </div>
  );
}
