'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BirthdayExperience } from '@/app/components/birthday/Birthdayexperience';
import type { BirthdayData, EventType } from '@/app/types/birthday';

const samples: { type: EventType; title: string; icon: string; description: string; theme: BirthdayData['theme']; message: string }[] = [
  { type: 'birthday', title: 'Birthday story', icon: '🎂', description: 'A personal greeting, memory lane and a little reveal.', theme: 'fairy', message: 'Wishing you a year full of laughter, good surprises and people who make you feel at home.' },
  { type: 'christmas', title: 'Christmas note', icon: '🎄', description: 'A warm holiday message with cozy seasonal colors.', theme: 'christmas', message: 'May your holidays bring warm moments, shared stories and a little extra joy.' },
  { type: 'askout', title: 'A thoughtful invitation', icon: '💌', description: 'A gentle invitation that leaves room for any answer.', theme: 'hearts', message: 'I enjoy spending time with you. Would you like to go for a walk sometime? No pressure either way.' },
];

export default function ExamplesGallery() {
  const [active, setActive] = useState<(typeof samples)[number] | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const today = new Date();
  const data: BirthdayData | null = active ? {
    id: 'sample', slug: 'sample', eventType: active.type, name: 'Alex', senderName: 'A friend',
    intro: active.type === 'askout' ? 'I wanted to ask you something, in a way that feels like us.' : 'A little note, made just for you.',
    message: active.message,
    letter: active.type === 'askout' ? 'Hi Alex,\n\nI have really enjoyed getting to know you. Would you like to hang out sometime? No pressure at all, and it is completely okay if you would rather stay friends or need time to think.\n\nTake care,\nA friend' : `Dear Alex,\n\n${active.message}\n\nWith care,\nA friend`,
    theme: active.theme, music: '', photos: [], memories: [], birthdayDate: `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`,
  } : null;

  return <>
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {samples.map((sample) => <article key={sample.type} className="rounded-3xl border border-white/10 bg-white/[0.04] overflow-hidden p-5">
        <div aria-hidden="true" className="-mx-5 -mt-5 h-44 bg-cover bg-center" style={{backgroundImage:'url(/images/'+(sample.type==='birthday'?'fairy-lights':sample.type==='christmas'?'midnight-sky':'tulips-butterfly')+'.jpg)'}}/>
        <h2 className="mt-5 font-serif text-3xl italic">{sample.title}</h2>
        <p className="mt-2 min-h-12 text-sm leading-relaxed text-white/60">{sample.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => { setActive(sample); setPreviewing(true); }} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold hover:bg-white/10">Preview gift</button>
          <Link href={`/create?occasion=${sample.type}`} className="rounded-full bg-[#ff99bc] text-[#310d21] px-4 py-2 text-sm font-bold">Make your own</Link>
        </div>
      </article>)}
    </div>
    {previewing && data && <div className="fixed inset-0 z-50 bg-black" role="dialog" aria-modal="true" aria-label={`${active?.title} example`}>
      <button autoFocus onClick={() => setPreviewing(false)} className="absolute right-4 top-4 z-50 rounded-full bg-white px-5 py-3 font-bold text-zinc-900 shadow-xl">Close sample</button>
      <BirthdayExperience key={active?.type} data={data} />
    </div>}
  </>;
}
