// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EventType } from '../../types/birthday';
import { triggerConfetti } from './Confetti';

interface BirthdayIntroProps {
  name: string;
  onOpen: () => void;
  eventType?: EventType;
}

export const BirthdayIntro: React.FC<BirthdayIntroProps> = ({ name, onOpen, eventType = 'birthday' }) => {
  const [diyaLit, setDiyaLit] = useState(false);

  const isDiwali = (eventType as string) === 'diwali';

  const getEventContent = () => {
    switch (eventType as string) {
      case 'diwali':
        return { 
          icon: '🪔', 
          text: diyaLit ? 'Shubh Deepavali! The light of joy is here ✨' : 'Tap the Diya to light up the darkness...',
          btnText: diyaLit ? 'ENTER FESTIVE SURPRISE 🎇' : 'TAP TO LIGHT DIYA 🔥'
        };
      case 'anniversary': 
        return { icon: '💝', text: 'A beautiful milestone just for you...', btnText: 'TAP TO OPEN' };
      case 'rakshabandhan': 
        return { icon: '🏵️', text: 'A special bond, a special surprise...', btnText: 'TAP TO OPEN' };
      case 'valentines': 
        return { icon: '💌', text: 'A token of my love for you...', btnText: 'TAP TO OPEN' };
      case 'christmas':
        return { icon: '🎄', text: 'A little Christmas magic is waiting for you...', btnText: 'OPEN YOUR HOLIDAY SURPRISE' };
      case 'newyear':
        return { icon: '🎆', text: 'A fresh year, a new memory, and a surprise for you...', btnText: 'OPEN YOUR NEW YEAR SURPRISE' };
      case 'askout':
        return { icon: '💌', text: 'There is a kind question here, whenever you feel ready...', btnText: 'READ THE NOTE' };
      default: 
        return { icon: '🎁', text: 'A special surprise just for you...', btnText: 'TAP TO OPEN' };
    }
  };

  const content = getEventContent();

  const handleClick = () => {
    // Agar Diwali hai aur Diya abhi nahi jala hai, toh pehle Diya jalao!
    if (isDiwali && !diyaLit) {
      setDiyaLit(true);
      try {
        triggerConfetti('burst');
      } catch (e) {}
      setTimeout(() => {
        onOpen();
      }, 1700);
    } else {
      onOpen();
    }
  };

  return (
    <div 
      className="flex flex-col items-center justify-center h-full text-center p-6 cursor-pointer relative"
      onClick={handleClick}
    >
      {/* 🪔 DIWALI GOLDEN GLOW EFFECT WHEN LIT */}
      {isDiwali && diyaLit && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1.6 }}
          transition={{ duration: 0.8 }}
          className="absolute w-72 h-72 bg-amber-500/30 rounded-full blur-3xl pointer-events-none"
        />
      )}

      <motion.div
        animate={isDiwali && diyaLit ? { scale: [1, 1.2, 1.1] } : { y: [0, -15, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className={`text-8xl mb-8 relative select-none transition-all duration-700 ${
          isDiwali && !diyaLit ? 'brightness-50 grayscale-[40%]' : 'drop-shadow-[0_0_35px_rgba(245,158,11,0.8)]'
        }`}
      >
        {content.icon}
        {/* Animated Flame on top of Diya when lit */}
        {isDiwali && diyaLit && (
          <motion.span 
            initial={{ opacity: 0, y: 10, scale: 0 }}
            animate={{ opacity: 1, y: -25, scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-5xl"
          >
            🔥
          </motion.span>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-white mb-3 tracking-wide">
          Hey {name},
        </h2>
        <p className={`text-sm font-medium transition-colors duration-500 ${isDiwali && diyaLit ? 'text-amber-300 font-bold text-base' : 'text-zinc-300'}`}>
          {content.text}
        </p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className={`mt-12 text-white text-xs font-bold px-8 py-3.5 rounded-full shadow-lg animate-pulse transition-all ${
          isDiwali 
            ? 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-amber-500/40' 
            : 'bg-pink-500 hover:bg-pink-600 shadow-pink-500/30'
        }`}
      >
        {content.btnText}
      </motion.button>
    </div>
  );
};
