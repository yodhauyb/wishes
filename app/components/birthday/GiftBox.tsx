// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy, ArrowRight } from 'lucide-react';
import { triggerConfetti } from './Confetti';
import { ThemeConfig, EventType } from '../../types/birthday';

interface GiftBoxProps {
  themeConfig: ThemeConfig;
  name: string;
  eventType?: EventType;
  onNext: () => void;
}

export const GiftBox: React.FC<GiftBoxProps> = ({
  themeConfig,
  name,
  eventType = 'birthday',
  onNext
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleOpen = () => {
    if (isOpened) return;
    setIsShaking(true);
    
    setTimeout(() => {
      setIsShaking(false);
      setIsOpened(true);
      triggerConfetti('burst');
      setTimeout(() => triggerConfetti('side'), 400);
    }, 600);
  };

  // 🎯 Event ke hisaab se Gift aur Vouchers badalna!
  const getGiftConfig = () => {
    switch (eventType as string) {
      case 'diwali':
        return {
          subtitle: 'Shubh Deepavali Shagun',
          title: 'Your Diwali Shagun! 🪔',
          tapHint: 'Tap the Shagun Lifafa to open your blessings',
          boxEmoji: '🧧',
          unlockedTitle: 'Diwali Shagun Unlocked! 🎇',
          unlockedSub: `Happy Diwali, ${name}! ✨`,
          perk1Icon: '🍬',
          perk1Title: 'VIP Mithai Box:',
          perk1Text: '1x Premium Kaju Katli Box (100% Guaranteed NO Soan Papdi Forwarding Policy 😂) + Endless Prosperity!',
          perk2Icon: '🪙',
          perk2Title: 'Golden Blessing:',
          perk2Text: 'May Goddess Lakshmi bless you with massive success, health, happiness, and peace this year! 🙏🪔'
        };
      case 'anniversary':
      case 'valentines':
        return {
          subtitle: 'Token of Eternal Love',
          title: 'Your Love Capsule! 💝',
          tapHint: 'Tap the love box to unwrap your surprise',
          boxEmoji: '💝',
          unlockedTitle: 'Love Voucher Unlocked! ❤️',
          unlockedSub: `For My Favorite Person, ${name}!`,
          perk1Icon: '♾️',
          perk1Title: 'Lifetime Contract:',
          perk1Text: 'Unlimited love, forehead kisses, late-night talks, and 1000 warm hugs redeemable anytime!',
          perk2Icon: '🥂',
          perk2Title: 'Romantic Date Pass:',
          perk2Text: 'Valid for 1x Dream Candlelight Dinner / Movie Date Night, 100% sponsored by me! 🌹🍿'
        };
      case 'rakshabandhan':
        return {
          subtitle: 'Sibling Special Shagun',
          title: 'Your Rakhi Gift! 🏵️',
          tapHint: 'Tap the gift box to claim your shagun',
          boxEmoji: '🎁',
          unlockedTitle: 'Sibling Deal Unlocked! 🌟',
          unlockedSub: `Best Sibling Award goes to ${name}!`,
          perk1Icon: '🛡️',
          perk1Title: 'Lifetime Protection:',
          perk1Text: '100% support in every adventure + keeping all your top secrets safe from parents forever!',
          perk2Icon: '🍫',
          perk2Title: 'Treat & Shopping Pass:',
          perk2Text: 'Valid for 1x Favorite Food Treat + Extra Chocolates (No stealing allowed this time)! 🍕🍨'
        };
      default:
        return {
          subtitle: 'One Final Thing',
          title: 'Your Birthday Gift! 🎁',
          tapHint: 'Tap the present to unwrap it',
          boxEmoji: '🎁',
          unlockedTitle: 'Surprise Unlocked! 🌟',
          unlockedSub: `Happy Birthday, ${name}!`,
          perk1Icon: '💝',
          perk1Title: 'Gift Voucher:',
          perk1Text: 'Unlimited love, lifetime friendship, and 100 free warm hugs redeemable immediately!',
          perk2Icon: '🎟️',
          perk2Title: 'Special Ticket:',
          perk2Text: 'Valid for 1 x Awesome Dinner, Coffee, and Movie Night with the sender, fully sponsored! 🍿☕'
        };
    }
  };

  const gift = getGiftConfig();

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md flex flex-col items-center text-center">
        
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-yellow-300 font-bold">{gift.subtitle}</span>
          <h2 className="text-3xl font-black text-white">{gift.title}</h2>
          <p className="text-xs text-white/70 mt-1">{gift.tapHint}</p>
        </div>

        <div className="relative w-full min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <motion.div
                key="unopened"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isShaking ? {
                  opacity: 1,
                  scale: 1,
                  rotate: [0, -10, 10, -10, 10, 0],
                  x: [0, -5, 5, -5, 5, 0]
                } : {
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0]
                }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={isShaking ? {
                  duration: 0.5,
                  ease: 'easeInOut'
                } : {
                  y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
                }}
                onClick={handleOpen}
                className="cursor-pointer flex flex-col items-center justify-center group"
              >
                <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-3xl filter opacity-40 group-hover:opacity-60 transition-opacity" />

                <div className="relative w-48 h-48 flex items-center justify-center">
                  <span className="text-9xl filter drop-shadow-[0_10px_20px_rgba(245,158,11,0.4)] select-none">
                    {gift.boxEmoji}
                  </span>
                  
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-zinc-950 p-2 rounded-full shadow-lg font-bold text-xs flex items-center gap-1">
                    <Sparkles size={12} className="animate-spin" />
                    <span>TAP ME!</span>
                  </div>
                </div>

                <p className="text-sm font-bold text-amber-300 mt-4 tracking-wide uppercase group-hover:text-yellow-300 transition-colors">
                  Tap to Reveal the surprise
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.6, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0.3, duration: 0.8 }}
                className="w-full bg-zinc-900/90 backdrop-blur-md p-8 rounded-3xl border border-yellow-500/30 text-white shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(234,179,8,0.15),transparent)] pointer-events-none" />

                <div className="flex justify-center mb-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    className="p-4 bg-yellow-500/10 rounded-full border border-yellow-500/30 text-yellow-400"
                  >
                    <Trophy size={36} />
                  </motion.div>
                </div>

                <h3 className="text-2xl font-black text-yellow-300 mb-2">{gift.unlockedTitle}</h3>
                <h4 className="text-lg font-bold text-white mb-4">{gift.unlockedSub}</h4>

                <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-sm leading-relaxed text-zinc-200 text-left space-y-2 mb-6">
                  <div className="flex items-start gap-2">
                    <span className="text-lg">{gift.perk1Icon}</span>
                    <p>
                      <strong>{gift.perk1Title}</strong> {gift.perk1Text}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 pt-2 border-t border-white/5">
                    <span className="text-lg">{gift.perk2Icon}</span>
                    <p>
                      <strong>{gift.perk2Title}</strong> {gift.perk2Text}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 mb-6 italic">
                  Take a screenshot & send it to the sender to claim! 📸
                </p>

                <motion.button
                  onClick={onNext}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 font-bold ${themeConfig.primaryButtonClass}`}
                >
                  <span>Go to Celebration Page</span>
                  <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};