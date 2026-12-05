import type { Metadata } from 'next';
import Link from 'next/link';
import ExamplesGallery from './ExamplesGallery';

export const metadata: Metadata = {
  title: 'Explore WishMaker Examples',
  description: 'Preview birthday, holiday and thoughtful invitation experiences before creating your own.',
  alternates: { canonical: '/examples' },
};

export default function ExamplesPage() {
  return <main className="min-h-screen bg-[#14182B] text-white">
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="text-lg font-black">Wish<span className="text-pink-400">Maker</span></Link>
      <Link href="/create?occasion=birthday" className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold">Start creating</Link>
    </header>
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-10">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-200">See it before you make it</p>
      <h1 className="mt-3 max-w-2xl text-4xl font-black sm:text-6xl">Small moments, made memorable.</h1>
      <p className="mt-4 max-w-2xl text-white/65">Open a sample experience, then personalize one with your own words, photos and music. You can try the creator before signing in.</p>
      <ExamplesGallery />
    </section>
  </main>;
}
