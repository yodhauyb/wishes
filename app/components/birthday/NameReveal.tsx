// @ts-nocheck
'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { EventType } from '../../types/birthday';
import { triggerConfetti } from './Confetti';

interface NameRevealProps {
  name: string;
  onNext: () => void;
  eventType?: EventType;
}

export const NameReveal: React.FC<NameRevealProps> = ({ name, onNext, eventType = 'birthday' }) => {
  // Jaise hi naam reveal ho, fireworks/confetti chalein!
  useEffect(() => {
    try {
      triggerConfetti('burst');
    } catch (e) {}
  }, []);

  // Event ke hisaab se Title, Icon aur Gradient badalna
  const getEventContent = () => {
    switch (eventType as string) {
      case 'diwali': 
        return { 
          icon: '🪔', 
          title: 'HAPPY DIWALI,',
          sub: 'May your life shine brighter than a thousand diyas! ✨🎇',
          gradient: 'from-amber-300 via-yellow-400 to-orange-500'
        };
      case 'anniversary': 
        return { 
          icon: '🥂', 
          title: 'HAPPY ANNIVERSARY,',
          sub: 'Cheers to another beautiful year together! ❤️',
          gradient: 'from-yellow-300 via-pink-400 to-rose-500'
        };
      case 'rakshabandhan': 
        return { 
          icon: '🏵️', 
          title: 'HAPPY RAKHI,',
          sub: 'Celebrating our unbreakable bond forever! ✨',
          gradient: 'from-orange-300 via-amber-400 to-pink-500'
        };
      case 'valentines': 
        return { 
          icon: '🌹', 
          title: 'HAPPY VALENTINE\'S DAY,',
          sub: 'You mean the entire world to me! ❤️',
          gradient: 'from-pink-300 via-rose-400 to-red-500'
        };
      case 'christmas':
        return {
          icon: '🎄',
          title: 'MERRY CHRISTMAS,',
          sub: 'Wishing you a warm holiday filled with joy and good memories. ✨',
          gradient: 'from-emerald-200 via-green-300 to-amber-300'
        };
      case 'newyear':
        return {
          icon: '🎆',
          title: 'HAPPY NEW YEAR,',
          sub: 'Here is to new beginnings and memories still to come. ✨',
          gradient: 'from-amber-200 via-yellow-300 to-orange-400'
        };
      case 'askout':
        return {
          icon: '💌',
          title: 'A NOTE FOR YOU,',
          sub: 'A small invitation, with no pressure either way.',
          gradient: 'from-rose-200 via-pink-300 to-violet-300'
        };
      default: 
        return { 
          icon: '🎂', 
          title: 'HAPPY BIRTHDAY,',
          sub: 'Wishing you the most magical day ever! 🎉',
          gradient: 'from-yellow-300 via-pink-400 to-rose-500'
        };
    }
  };

  const content = getEventContent();

  return (
    <div 
      className="flex flex-col items-center justify-center h-full text-center p-6 cursor-pointer select-none" 
      onClick={onNext}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-7xl mb-6 drop-shadow-[0_0_25px_rgba(251,191,36,0.5)]"
      >
        {content.icon}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
        className="text-3xl font-black text-white mb-3 leading-tight drop-shadow-lg"
      >
        {content.title} <br/>
        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${content.gradient} uppercase tracking-wider text-5xl mt-2 block`}>
          {name}!
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-zinc-200 text-xs sm:text-sm max-w-xs font-medium mt-1"
      >
        {content.sub}
      </motion.p>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="text-white/60 text-xs uppercase tracking-widest font-bold mt-10 animate-pulse bg-black/30 px-5 py-2.5 rounded-full border border-white/15"
      >
        Tap anywhere to continue
      </motion.p>
    </div>
  );
};
