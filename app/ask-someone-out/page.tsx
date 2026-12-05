import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Ask Someone Out with a Thoughtful Digital Note | WishMaker',
  description: 'Create a personal, low-pressure invitation that lets the other person answer in their own time.',
  alternates: { canonical: '/ask-someone-out' },
};

export default function AskSomeoneOutPage() {
  return <main className="min-h-screen overflow-hidden bg-[#14182B] text-white">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="text-lg font-black">Wish<span className="text-pink-400">Maker</span></Link>
      <Link href="/examples" className="text-sm font-semibold text-white/70 hover:text-white">See examples</Link>
    </nav>
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-200">A note, with room to choose</p>
        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">Say how you feel. Keep it kind.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">Make a personal invitation for a coffee, walk or shared interest. The other person can say yes, take time, or decline comfortably. Their choice stays private unless they choose to share it.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/create?occasion=askout" className="rounded-2xl bg-rose-500 px-7 py-4 text-center font-bold shadow-lg shadow-rose-950/40 hover:bg-rose-400">Create an invitation</Link>
          <Link href="/examples" className="rounded-2xl border border-white/15 px-7 py-4 text-center font-bold hover:bg-white/5">Preview an example</Link>
        </div>
      </div>
      <div className="rounded-[2rem] border border-rose-200/15 bg-gradient-to-br from-rose-500/15 to-violet-400/10 p-8 shadow-2xl sm:p-10">
        <div className="text-5xl" aria-hidden="true">💌</div>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-rose-100/70">A sample message</p>
        <blockquote className="mt-4 text-2xl font-semibold leading-relaxed">“I enjoy spending time with you. Would you like to go for a walk sometime? No pressure either way.”</blockquote>
        <p className="mt-6 text-sm leading-relaxed text-white/55">Keep it honest, simple and specific. Avoid surprises that put someone on the spot in front of others.</p>
      </div>
    </section>
  </main>;
}
