import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Personalized Christmas Wishes & Digital Gifts',
  description:
    'Make a personal Christmas surprise with photos, a heartfelt message, music, and a shareable QR code. Create a holiday memory with WishMaker.',
  alternates: { canonical: '/christmas' },
};

export default function ChristmasPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden px-6 py-24">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/fairy-lights.jpg')" }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-zinc-950/55" />
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-emerald-200">
            Christmas, made personal
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-7xl">
            Send a little Christmas magic
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-50/85">
            Turn a favorite photo, a warm note, and a song into a digital holiday surprise. Share it as a link or QR code, wherever your loved ones are.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/create?occasion=christmas" className="rounded-2xl bg-emerald-500 px-7 py-4 font-bold text-white shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-400">
              Create a Christmas surprise
            </Link>
            <Link href="#how-it-works" className="rounded-2xl border border-white/30 bg-black/20 px-7 py-4 font-bold text-white transition hover:bg-white/10">
              See how it works
            </Link>
          </div>
          <p className="mt-5 text-sm text-emerald-100/70">Choose the Cozy Christmas Lights theme in the creator.</p>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">More than a greeting</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Make the message feel like yours</h2>
            <p className="mt-5 leading-8 text-zinc-300">
              Add a personal letter, a small photo gallery, and memories you want to keep. Pick a festive look, preview the surprise, then share its link or QR code.
            </p>
          </div>
          <div className="rounded-3xl border border-emerald-400/20 bg-emerald-950/40 p-8">
            <h3 className="text-xl font-bold">A simple way to make it</h3>
            <ol className="mt-5 space-y-4 text-zinc-300">
              <li><span className="mr-3 font-black text-emerald-300">01</span>Choose Christmas and add names.</li>
              <li><span className="mr-3 font-black text-emerald-300">02</span>Personalize the note, photos, memories, and theme.</li>
              <li><span className="mr-3 font-black text-emerald-300">03</span>Preview it, then share the link or QR code.</li>
            </ol>
            <p className="mt-6 text-sm text-zinc-400">WishMaker offers a one-year subscription for ₹49. Check the terms shown before payment.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-800 bg-zinc-900/50 px-6 py-16 text-center">
        <h2 className="text-3xl font-black">Make someone feel remembered</h2>
        <p className="mx-auto mt-3 max-w-xl text-zinc-300">Create a Christmas message they can open on their phone and revisit later.</p>
        <Link href="/create?occasion=christmas" className="mt-7 inline-flex rounded-xl bg-emerald-500 px-7 py-4 font-bold text-white transition hover:bg-emerald-400">
          Start your Christmas surprise
        </Link>
      </section>
    </main>
  );
}
