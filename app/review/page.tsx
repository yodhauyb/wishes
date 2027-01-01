'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/app/utils/supabase/client';

export default function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('wishmaker_feedback_draft');
      if (raw) { const draft = JSON.parse(raw); if (Number.isInteger(draft.rating) && draft.rating >= 1 && draft.rating <= 5) setRating(draft.rating); if (typeof draft.message === 'string') setMessage(draft.message.slice(0,2000)); }
    } catch {}
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating || message.trim().length < 10) { setStatus('Choose a rating and write at least 10 characters.'); return; }
    setBusy(true); setStatus('');
    try {
      const db = createClient();
      const { data: { user } } = await db.auth.getUser();
      if (!user) { setStatus('Please sign in with Google below, then submit your feedback.'); return; }
      const { error } = await db.from('wishmaker_feedback').upsert({ user_id: user.id, rating, message: message.trim() }, { onConflict: 'user_id' });
      if (error) throw error;
      sessionStorage.removeItem('wishmaker_feedback_draft');
      setDone(true);
    } catch { setStatus('We could not save your feedback. Please try again shortly.'); }
    finally { setBusy(false); }
  }
  async function login() {
    sessionStorage.setItem('wishmaker_feedback_draft', JSON.stringify({ rating, message }));
    const { error } = await createClient().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/review` } });
    if(error) setStatus('Sign-in could not start. Please try again.');
  }
  return <main className="min-h-screen bg-[#0b080c] text-[#fff8ec] px-6 py-12">
    <div className="max-w-xl mx-auto">
      <Link href="/" className="font-bold text-xl">Wish<span className="text-pink-400">Maker</span></Link>
      <p className="mt-16 text-pink-300 tracking-widest text-xs uppercase">Made with you, for you</p>
      <h1 className="font-serif text-5xl mt-4 mb-5">How did it <em className="text-pink-300">feel?</em></h1>
      <p className="text-zinc-400 mb-10">Tell us what you loved, what went wrong, or what you want next. Every honest opinion helps.</p>
      {done ? <div role="status" className="rounded-3xl border border-pink-300/20 p-8"><h2 className="text-2xl font-serif">Thank you for helping us grow ♥</h2><p className="mt-4 text-zinc-400">Your feedback has been sent privately to the WishMaker team.</p><Link className="inline-block mt-6 text-pink-300" href="/">Back to WishMaker →</Link></div> : <form onSubmit={submit} className="space-y-6">
        <fieldset><legend className="mb-3">Your experience</legend><div className="flex gap-3">{[1,2,3,4,5].map(n=><button key={n} type="button" aria-label={`${n} star${n===1?'':'s'}`} aria-pressed={rating===n} onClick={()=>setRating(n)} className={`text-4xl rounded-lg focus-visible:outline focus-visible:outline-pink-300 ${n<=rating?'text-pink-300':'text-zinc-600'}`}>★</button>)}</div></fieldset>
        <label className="block">Your feedback<textarea required minLength={10} maxLength={2000} value={message} onChange={e=>setMessage(e.target.value)} placeholder="What should we keep, fix, or add?" className="block w-full mt-3 rounded-2xl bg-white/5 border border-white/15 p-4 min-h-40" /></label>
        <p className="text-xs text-zinc-400">Private feedback. Your words will not be published as a testimonial without your permission. One review per account; submitting again updates it.</p>
        {status && <p role="alert" className="text-pink-300">{status}</p>}
        <button disabled={busy} className="w-full rounded-full bg-pink-300 text-black py-4 font-bold disabled:opacity-50">{busy?'Sending…':'Send feedback →'}</button>
        <button type="button" onClick={login} className="w-full text-sm text-zinc-300 underline">Sign in with Google</button>
      </form>}
    </div>
  </main>;
}
