// @ts-nocheck
'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BirthdayData } from '../../types/birthday';
import { THEME_CONFIGS } from '../../lib/themes';

import { Depth } from './GiftLock';
import { MusicPlayer } from './MusicPlayer';
import { PreIntro } from './PreIntro';
import { BirthdayIntro } from './BirthdayIntro';
import { NameReveal } from './NameReveal';
import { BirthdayMessage } from './BirthdayMessage';
import { Scratch, WishWall } from '../birthday/Extras';
import { Cake, Prints, Puzzle, momentFlow } from '../birthday/Moments';
import { MemoryTimeline } from './MemoryTimeline';
import { LetterSection } from './LetterSection';
import { GiftBox } from './GiftBox';
import { FinalSurprise } from './FinalSurprise';

interface BirthdayExperienceProps {
  data: BirthdayData;
}

export const BirthdayExperience: React.FC<BirthdayExperienceProps> = ({ data }) => {
  const [scene, setScene] = useState<number>(0);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const unlockAt = (() => {
    const match = data.birthdayDate?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])).getTime() : 0;
  })();
  const themeConfig = THEME_CONFIGS[data.theme] || THEME_CONFIGS['water'];
  const afterLetter = data.eventType === 'askout' || data.scratch?.trim() ? 8 : 7;
  const afterNotes = data.scratch?.trim() ? 11 : afterLetter;
  const extras = data.wishes?.length ? 12 : afterNotes;
  const flow = momentFlow(data.eventType, data.photos, data.memories);
  const isDiwali = (data.eventType as string) === 'diwali';

  if (unlockAt > now) {
    const remaining = unlockAt - now;
    const units: [string, number][] = [
      ['Days', Math.floor(remaining / 86400000)],
      ['Hours', Math.floor((remaining % 86400000) / 3600000)],
      ['Minutes', Math.floor((remaining % 3600000) / 60000)],
      ['Seconds', Math.floor((remaining % 60000) / 1000)],
    ];
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#14182B] px-6 text-center text-white">
        <div className="max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
          <div className="mb-5 text-6xl" aria-hidden="true">✉️</div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-amber-200">A surprise is waiting</p>
          <h1 className="text-3xl font-black">Made especially for {data.name}</h1>
          <p className="mt-3 text-white/70">It opens at midnight in your local time.</p>
          <div className="mt-7 grid grid-cols-4 gap-2" aria-live="polite">
            {units.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/10 px-2 py-3">
                <div className="text-2xl font-black tabular-nums">{String(value).padStart(2, '0')}</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-white/60">{label}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/50">You can close this page and return to the same link later.</p>
        </div>
      </main>
    );
  }

  return (
    <main className={`relative w-full h-dvh overflow-hidden flex flex-col justify-between ${themeConfig.bgClass}`}>
      
      {/* 🌟 ANIMATED BACKGROUND IMAGE CONTAINER */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.img 
          src={themeConfig.bgImage} 
          alt="Theme Background"
          initial={{ scale: 1 }}
          animate={{ scale: 1.15 }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            repeatType: "reverse", 
            ease: "easeInOut" 
          }}
          className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      <Depth theme={data.theme}/>
      <MusicPlayer url={data.music || ''} isPlaying={scene > 0} />

      {/* Decorative Floating Particles for Diwali vs Hearts */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        {data.theme === 'hearts' && <div className="absolute inset-0 flex items-center justify-center text-rose-300 text-8xl">❤️</div>}
        {isDiwali && (
          <div className="absolute top-10 inset-x-0 flex justify-around text-3xl animate-pulse">
            <span>🪔</span><span>✨</span><span>🎇</span><span>✨</span><span>🪔</span>
          </div>
        )}
      </div>

      {/* Main Content Viewer */}
      <div className="flex-1 min-h-0 relative z-10 flex flex-col justify-center max-w-md mx-auto w-full" style={scene===0?{overflowY:"auto",justifyContent:"flex-start"}:undefined}>
        {scene === 0 && <PreIntro name={data.name || ""} senderName={data.senderName || ""} intro={data.intro} eventType={data.eventType} onNext={() => setScene(1)} />}
        {scene === 1 && <BirthdayIntro name={data.name} eventType={data.eventType} onOpen={() => setScene(2)} />}
        {scene === 2 && <NameReveal name={data.name} eventType={data.eventType} onNext={() => setScene(3)} />}
        {scene === 3 && <BirthdayMessage message={data.message} name={data.name} senderName={data.senderName} themeConfig={themeConfig} eventType={data.eventType} onNext={() => setScene(flow.greeting)} />}
        
        {/* Diwali mein PhotoGallery ke baad boring MemoryTimeline (Scene 5) skip karke seedha Festive Card (Scene 6) par jayega! */}
        {scene === 9 && <Cake onNext={() => setScene(flow.gallery)} />}
        {scene === 4 && <Prints photos={data.photos} onNext={() => setScene(flow.timeline)} />}
        {scene === 10 && data.photos?.[0] && <Puzzle photo={data.photos[0]} onNext={() => setScene(6)} />}
        {scene === 5 && <MemoryTimeline memories={data.memories} themeConfig={themeConfig} onNext={() => setScene(flow.puzzle)} />}
        {scene === 6 && <LetterSection letter={data.letter} senderName={data.senderName} themeConfig={themeConfig} eventType={data.eventType} onNext={() => setScene(extras)} />}
        {scene === 12 && <WishWall notes={data.wishes || []} onNext={() => setScene(afterNotes)} />}
        {scene === 11 && <Scratch text={data.scratch || ''} onNext={() => setScene(afterLetter)} />}
        
        {/* Passed eventType to GiftBox so it shows Diwali Shagun Lifafa or Anniversary Capsule! */}
        {scene === 7 && <GiftBox themeConfig={themeConfig} name={data.name} eventType={data.eventType} onNext={() => setScene(8)} />}
        {scene === 8 && <FinalSurprise name={data.name} senderName={data.senderName} themeConfig={themeConfig} eventType={data.eventType} onReplay={() => setScene(0)} slug={data.slug} />}
      </div>

      {/* Bottom Branding */}
      <div className="py-3 text-center z-10">
        <span className="text-[10px] text-white/40 tracking-widest uppercase font-semibold">
          Made with ❤️ by WishMaker
        </span>
      </div>
    </main>
  );
};
