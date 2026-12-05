'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ThemeConfig, EventType } from '../../types/birthday';
import { Sparkles, RotateCcw } from 'lucide-react';

interface FinalSurpriseProps {
  name: string;
  senderName: string;
  themeConfig: ThemeConfig;
  onReplay: () => void;
  slug: string;
  eventType?: EventType;
}

export const FinalSurprise: React.FC<FinalSurpriseProps> = ({ 
  name, senderName, themeConfig, onReplay, eventType = 'birthday' 
}) => {
  const [reply, setReply] = useState('');
  const [shareStatus, setShareStatus] = useState('');

  const shareReply = async () => {
    if (!reply) return;
    const text = `My reply to ${senderName}: ${reply}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setShareStatus('Reply copied. You can send it wherever you like.');
      }
    } catch {
      setShareStatus('You can copy the reply above and send it whenever you like.');
    }
  };

  if (eventType === 'askout') {
    const replies = [
      'Yes, that sounds nice. Let’s plan something together.',
      'Thanks for asking. I’d like a little time to think.',
      'Thank you for being honest. I don’t feel the same way, but I wish you well.',
    ];
    return (
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center gap-5 overflow-y-auto p-6 text-center">
        <div className="text-6xl" aria-hidden="true">💌</div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">A kind question from {senderName}</p>
        <h2 className={`text-3xl font-black ${themeConfig.textClass}`}>{name}, would you like to spend time together?</h2>
        <p className="max-w-sm text-sm leading-relaxed text-white/75">Any answer is okay. You can choose a reply, take your time, or simply close this page. Your choice is not sent or saved here.</p>
        <div className="flex w-full flex-col gap-3 pt-2">
          {replies.map((option) => (
            <button key={option} onClick={() => { setReply(option); setShareStatus(''); }} aria-pressed={reply === option} className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${reply === option ? 'border-amber-200 bg-amber-100 text-slate-900' : 'border-white/25 bg-white/10 text-white hover:bg-white/15'}`}>
              {option}
            </button>
          ))}
        </div>
        {reply && <div className="w-full space-y-3">
          <textarea aria-label="Your selected reply" readOnly value={reply} rows={3} className="w-full rounded-xl border border-white/20 bg-black/20 p-3 text-sm text-white" />
          <button onClick={shareReply} className={`w-full rounded-full px-6 py-3 font-bold ${themeConfig.primaryButtonClass}`}>Share reply</button>
          {shareStatus && <p aria-live="polite" className="text-sm text-white/80">{shareStatus}</p>}
        </div>}
        <button onClick={onReplay} className="mt-2 text-xs font-semibold text-white/55 underline underline-offset-4">Replay or close</button>
      </div>
    );
  }

  const getFinalText = () => {
    switch (eventType) {
      case 'anniversary': return 'Happy Anniversary!';
      case 'rakshabandhan': return 'Happy Raksha Bandhan!';
      case 'valentines': return 'Happy Valentine\'s Day!';
      case 'christmas': return 'Merry Christmas!';
      case 'newyear': return 'Happy New Year!';
      default: return 'Happy Birthday!';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        className="text-7xl mb-6"
      >
        ✨
      </motion.div>
      
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-4xl font-black ${themeConfig.textClass} mb-4 leading-tight drop-shadow-xl`}
      >
        {getFinalText()} <br/> {name}!
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-white/80 font-medium mb-12"
      >
        Hope you loved this little surprise made by <span className="font-bold text-white">{senderName}</span>.
      </motion.p>
      
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onClick={onReplay}
        className={`flex items-center gap-2 px-6 py-3 rounded-full ${themeConfig.primaryButtonClass} text-white font-bold text-sm shadow-lg active:scale-95 transition-transform`}
      >
        <RotateCcw size={16} /> Replay Experience
      </motion.button>
    </div>
  );
};
