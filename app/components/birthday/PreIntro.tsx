'use client';

import { GiftCube } from './GiftLock';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EventType, ThemeConfig } from '../../types/birthday';

interface PreIntroProps {
  onNext: () => void;
  themeConfig: ThemeConfig;
  eventType?: EventType;
}

export const PreIntro: React.FC<PreIntroProps> = ({ onNext, themeConfig, eventType }) => {
  const [dismissed, setDismissed] = useState(false);
  const invitation = eventType === 'askout';

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center relative overflow-hidden">
      
      {/* 🌸 Cute Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
         <span className="absolute top-12 left-8 text-3xl">✨</span>
         <span className="absolute bottom-24 right-10 text-3xl">💖</span>
         <span className="absolute top-1/3 right-8 text-2xl">🌸</span>
      </div>

      {/* 🎁 Dynamic Center Emoji */}
      <motion.div
        key="gift"
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", bounce: 0.6 }}
        className="mb-8 z-10"
      >
        <div className={`w-32 h-32 rounded-full ${themeConfig.cardClass} flex items-center justify-center shadow-2xl border-4 border-white/20 backdrop-blur-md`}>
          {invitation ? <span className="text-7xl drop-shadow-xl">💌</span> : <GiftCube theme={themeConfig.id}/>}
        </div>
      </motion.div>

      {/* A warm invitation with a clear, unpressured choice. */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-2xl md:text-3xl font-black ${themeConfig.textClass} mb-12 drop-shadow-lg leading-snug z-10`}
      >
        {dismissed
          ? <>No pressure at all.<br />You can come back whenever you like.</>
          : invitation
            ? <>Someone has a kind question for you.<br />Would you like to read it?</>
            : <>A little surprise was made for you.<br />Would you like to open it?</>}
      </motion.h2>

      {/* 🔘 Buttons Container */}
      <div className="flex flex-row items-center justify-center gap-6 w-full relative z-20 min-h-[120px]">
        
        {dismissed ? (
          <button onClick={onNext} className={`px-8 py-4 rounded-full ${themeConfig.primaryButtonClass} font-bold text-base shadow-lg`}>Open when ready</button>
        ) : (
          <>
            <button onClick={onNext} className={`px-7 py-4 rounded-full ${themeConfig.primaryButtonClass} font-bold text-base shadow-lg`}>{invitation ? 'Read the note' : 'Open surprise'}</button>
            <button onClick={() => setDismissed(true)} className={`px-7 py-4 rounded-full ${themeConfig.secondaryButtonClass} font-semibold text-base shadow-sm`}>Not now</button>
          </>
        )}
        
      </div>
    </div>
  );
};
