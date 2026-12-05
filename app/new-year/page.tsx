import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Personalized New Year Wishes & Digital Surprise',
  description:
    'Create a New Year digital surprise with a year-in-review note, favorite photos, music, and a QR code or link to share.',
  alternates: { canonical: '/new-year' },
};

export default function NewYearPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden px-6 py-24">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/midnight-sky.jpg')" }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-indigo-950/45" />
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-amber-200">
            A fresh chapter
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-7xl">
            Welcome the New Year with a memory
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100/85">
            Gather the moments you loved, write a note for the year ahead, and turn them into a personal digital surprise. Share it by link or QR code at midnight or any time after.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/create?occasion=newyear" className="rounded-2xl bg-amber-400 px-7 py-4 font-bold text-slate-950 shadow-lg shadow-slate-950/40 transition hover:bg-amber-300">
              Create a New Year surprise
            </Link>
            <Link href="#year-in-review" className="rounded-2xl border border-white/30 bg-black/20 px-7 py-4 font-bold text-white transition hover:bg-white/10">
              Get an idea
            </Link>
          </div>
          <p className="mt-5 text-sm text-amber-100/70">Try the Midnight Gold Countdown theme in the creator.</p>
        </div>
      </section>

      <section id="year-in-review" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">A year in your own words</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Turn little moments into a new-year story</h2>
            <p className="mt-5 leading-8 text-zinc-300">
              Choose a few favorite photos, add memories from the past year, and write a message about what you hope comes next. The recipient can open the surprise on their phone.
            </p>
          </div>
          <div className="rounded-3xl border border-amber-300/20 bg-slate-900/70 p-8">
            <h3 className="text-xl font-bold">Make it in three steps</h3>
            <ol className="mt-5 space-y-4 text-zinc-300">
              <li><span className="mr-3 font-black text-amber-300">01</span>Choose New Year and add names.</li>
              <li><span className="mr-3 font-black text-amber-300">02</span>Add a year-in-review note, photos, and memories.</li>
              <li><span className="mr-3 font-black text-amber-300">03</span>Preview the surprise and share its link or QR code.</li>
            </ol>
            <p className="mt-6 text-sm text-zinc-400">WishMaker offers a one-year subscription for ₹49. Check the terms shown before payment.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-800 bg-slate-900/50 px-6 py-16 text-center">
        <h2 className="text-3xl font-black">Make the first message of the year count</h2>
        <p className="mx-auto mt-3 max-w-xl text-zinc-300">Create a personal note for someone you want to celebrate.</p>
        <Link href="/create?occasion=newyear" className="mt-7 inline-flex rounded-xl bg-amber-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-300">
          Start your New Year surprise
        </Link>
      </section>
    </main>
  );
}
