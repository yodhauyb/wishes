// @ts-nocheck
'use client';
import { GiftLock, LockSettings, Depth } from '../birthday/GiftLock';
import { sealGift, lockError } from '../../lib/giftLock';
import studio from '../../create/studio.module.css';
import Script from 'next/script'; // Razorpay script loader

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, ImageIcon, Calendar, BookOpen, 
  Palette, Music, Eye, CheckCircle, ArrowLeft, ArrowRight, Smartphone, Sparkles, Upload, Link as LinkIcon, Lock
} from 'lucide-react';

import { createClient } from '@/app/utils/supabase/client';
import { GoogleLogin } from '../ui/GoogleLogin';

import { BirthdayData, Photo, Memory, ThemeType, EventType } from '../../types/birthday';
import { THEME_CONFIGS } from '@/app/lib/themes';
import { clearLocalDraft, loadLocalDraft, saveLocalDraft } from '@/app/lib/draftStorage';
import { inlineMediaBytes, MAX_INLINE_MEDIA_BYTES } from '@/app/lib/photoCompression';

// Import builder parts
import { ThemeSelector } from './ThemeSelector';
import { PhotoUploader } from './PhotoUploader';
import { MemoryEditor } from './MemoryEditor';
import { QRGenerator } from './QRGenerator';

// Import preview scenes & Player
import { MusicPlayer } from '../birthday/MusicPlayer'; 
import { PreIntro } from '../birthday/PreIntro'; 
import { BirthdayIntro } from '../birthday/BirthdayIntro';
import { NameReveal } from '../birthday/NameReveal';
import { BirthdayMessage } from '../birthday/BirthdayMessage';
import { GroupInvite } from './GroupInvite';
import type { Wish } from '../birthday/Extras';
import { Scratch, WishWall } from '../birthday/Extras';
import { Cake, Prints, Puzzle, momentFlow } from '../birthday/Moments';
import { MemoryTimeline } from '../birthday/MemoryTimeline';
import { LetterSection } from '../birthday/LetterSection';
import { GiftBox } from '../birthday/GiftBox';
import { FinalSurprise } from '../birthday/FinalSurprise';

const MUSIC_OPTIONS = [
  { id: 'pal-special', label: '🌟 Our Special Song (Pal)', url: 'https://rixmnakgfxrfrdumdjwe.supabase.co/storage/v1/object/public/music/vidssave.com%20Pal%20(Female%20Version)%20-%20Lyrical%20Video%20_%20Shreya%20Ghoshal%20_%20Varun%20_%20Rhea%20_%20Javed-Mohsin%20256kbps.mp3' },
  { id: 'diwali-vibe', label: '🪔 Festive Diwali Sparkle', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  { id: 'romantic-acoustic', label: '❤️ Sweet Romantic Acoustic', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 'magical-soft', label: '✨ Magical & Emotional', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 'party-upbeat', label: '🎧 Happy Celebration Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 'lofi-chill', label: '☕ Late Night Lofi Vibes', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 'none', label: '🔇 No Music (Silent)', url: '' }
];

const getLocalDateValue = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const RESUME_DRAFT_SESSION_KEY = 'wishmaker_resume_draft_after_google_login';

const getOccasionTemplate = (eventType: EventType, name: string, senderName: string) => {
  switch (eventType as string) {
    case 'diwali':
      return {
        intro: 'Lighting up the sky and our favorite memories together... 🪔✨',
        message: 'Happy Diwali! May this festival of lights bring endless joy, prosperity, and magical moments into your life. 🎇❤️',
        letter: `Dear ${name},\n\nWishing you the brightest and happiest Diwali! 🪔✨\n\nJust like diyas light up the darkest night, your presence lights up my life every single day. Here are some of my favorite memories with you...`,
      };
    case 'anniversary':
      return {
        intro: 'Today marks another beautiful year together...',
        message: 'Happy Anniversary! Thank you for the endless love, patience, and magic you bring into my life. ❤️',
        letter: `My Dearest ${name},\n\nHappy Anniversary! 🥂\n\nEvery moment spent with you feels like a dream. Here's to a lifetime of memories...`,
      };
    case 'rakshabandhan':
      return {
        intro: 'Celebrating the most annoying yet most loving person!',
        message: 'Happy Raksha Bandhan! Promise to always protect you (and steal your chocolates). 🏵️✨',
        letter: `Dear ${name},\n\nHappy Rakhi! \n\nNo matter how much we fight, you will always be my first best friend...`,
      };
    case 'valentines':
      return {
        intro: 'To the one who holds my heart...',
        message: "Happy Valentine's Day! You are my today and all of my tomorrows. 🌹",
        letter: `My Love ${name},\n\nHappy Valentine's Day! ❤️\n\nWords fall short when I try to explain how much you mean to me...`,
      };
    case 'christmas':
      return {
        intro: 'A little Christmas magic, made just for you... 🎄✨',
        message: 'Merry Christmas! Wishing you a day full of warmth, laughter, and moments worth keeping.',
        letter: `Dear ${name},\n\nMerry Christmas! 🎄\n\nI made this little surprise to celebrate the memories we have shared and the lovely moments still to come. I hope your holiday is full of warmth, laughter, and joy.\n\nWith love`,
      };
    case 'newyear':
      return {
        intro: 'Here is to a fresh year and the memories we will make... ✨',
        message: 'Happy New Year! May the year ahead bring you new adventures, happy surprises, and plenty of reasons to smile. 🎆',
        letter: `Dear ${name},\n\nHappy New Year! 🎆\n\nBefore the new year begins, I wanted to thank you for being part of so many good memories. Here is to new adventures, more laughter, and making this next chapter unforgettable.\n\nWith love`,
      };
    case 'askout':
      return {
        intro: 'I wanted to ask you something, in a way that feels like us.',
        message: `Hi ${name}, I really enjoy spending time with you. Would you like to go for a relaxed coffee or walk sometime? No pressure either way.`,
        letter: `Hi ${name},\n\nI have really enjoyed getting to know you, and I wanted to ask if you would like to hang out sometime. Maybe coffee, a walk, or something you enjoy.\n\nThere is no pressure to say yes. It is completely okay if you would rather stay friends or need time to think.\n\nTake care,\n${senderName}`,
        theme: 'hearts' as ThemeType,
      };
    default:
      return {
        intro: "Today is a very special day... Let's look back at our wonderful moments!",
        message: 'Wishing you another year of infinite laughter, magic moments, and dreams coming true. 🎂',
        letter: `Dear ${name},\n\nHappy Birthday! 🎂✨\n\nYou bring so much joy into my life...`,
      };
  }
};

type LetterTone = 'default' | 'heartfelt' | 'funny' | 'simple';

const getSuggestedLetter = (eventType: EventType, name: string, senderName: string, tone: LetterTone): string => {
  if (eventType !== 'birthday' || tone === 'default') {
    return getOccasionTemplate(eventType, name, senderName).letter;
  }
  const recipient = name.trim() || 'Friend';
  const sender = senderName.trim() || 'Someone special';
  switch (tone) {
    case 'heartfelt':
      return `Dear ${recipient},\n\nHappy Birthday! Thank you for being exactly who you are. The little moments with you mean more than words can say. I hope this year brings you as much happiness as you bring to the people around you.\n\nWith love,\n${sender}`;
    case 'funny':
      return `Hey ${recipient},\n\nAnother year older, another excuse to eat cake! I hope your birthday is full of laughter, good surprises and absolutely zero boring moments. Never stop being wonderfully you.\n\nYour fellow cake enthusiast,\n${sender}`;
    default:
      return `Dear ${recipient},\n\nHappy Birthday! Wishing you a lovely day and a wonderful year ahead. I'm so glad you're in my life.\n\nFrom,\n${sender}`;
  }
};

export const BirthdayForm: React.FC<{ fromPreview?: boolean; initialEventType: EventType; initialStep?: number; isDecember?: boolean }> = ({ fromPreview, initialEventType, initialStep = 1, isDecember = false }) => {
  // 🔐 1. Auth States & User Profile
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  const supabase = useMemo(() => createClient(), []);
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

  // 📝 2. Form States
  const [eventType, setEventType] = useState<EventType>(initialEventType);
  const [name, setName] = useState('Priya');
  const [senderName, setSenderName] = useState('Krishna');
  const [birthdayDate, setBirthdayDate] = useState(getLocalDateValue);
  const initialTemplate = getOccasionTemplate(initialEventType, 'Priya', 'Krishna');
  const [intro, setIntro] = useState(initialTemplate.intro);
  const [message, setMessage] = useState(initialTemplate.message);
  const [letter, setLetter] = useState(initialTemplate.letter);
  const [letterTone, setLetterTone] = useState<LetterTone>('default');
  
  const [theme, setTheme] = useState<ThemeType>(initialTemplate.theme || 'fairy');
  const [musicUrl, setMusicUrl] = useState('');
  const [customMusicInput, setCustomMusicInput] = useState('');
  const [isUploadingMusic, setIsUploadingMusic] = useState(false);
  const [uploadedSongName, setUploadedSongName] = useState<string>('');
  const [isCheckingCustomMusic, setIsCheckingCustomMusic] = useState(false);
  const [customMusicError, setCustomMusicError] = useState('');
  const customMusicCheckRef = useRef<(() => void) | null>(null);

  const [readingPhotos,setReadingPhotos]=useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);

  const [activeStep, setActiveStep] = useState(initialStep);
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaveWarning, setDraftSaveWarning] = useState(false);
  const [scratch,setScratch]=useState('');
  const [wishes,setWishes]=useState<Wish[]>([]);
  const [invite,setInvite]=useState('');
  const [locked, setLocked] = useState(false);
  const [password, setPassword] = useState('');
  const [hint, setHint] = useState('');
  const [publishedLocked,setPublishedLocked]=useState(false);
  const [generatedSlug, setGeneratedSlug] = useState<string | null>(null);
  const generatingRef = useRef(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [tabView, setTabView] = useState<'edit' | 'preview'>('edit');
  const [playPreview,setPlayPreview]=useState(false);
  const [previewScene, setPreviewScene] = useState<number>(0);
  useEffect(() => {
    if (activeStep === 4) setPreviewScene(photos.length ? 4 : 0);
  }, [activeStep, photos.length]);

  // 👇 PROMO CODE STATES 👇
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [currentTimestamp, setCurrentTimestamp] = useState(0);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'YODHAAI') {
      setDiscountApplied(true);
      alert('Mubarak ho! 50% discount lag gaya 🚀');
    } else {
      alert('Invalid Promo Code!');
      setDiscountApplied(false);
    }
  };

  // Update only untouched suggestions. A name can be a single letter while
  // typing, so replacing matching substrings would corrupt words and custom text.
  const updateSuggestedText = (
    nextEventType: EventType,
    nextName: string,
    nextSenderName: string
  ) => {
    const previous = getOccasionTemplate(eventType, name, senderName);
    const next = getOccasionTemplate(nextEventType, nextName, nextSenderName);
    const previousLetter = getSuggestedLetter(eventType, name, senderName, letterTone);
    const nextLetter = getSuggestedLetter(nextEventType, nextName, nextSenderName, nextEventType === eventType ? letterTone : 'default');
    setIntro((current) => current === previous.intro ? next.intro : current);
    setMessage((current) => current === previous.message ? next.message : current);
    setLetter((current) => current === previousLetter ? nextLetter : current);
  };

  const handleOccasionChange = (nextEventType: EventType) => {
    if (nextEventType === eventType) return;
    updateSuggestedText(nextEventType, name, senderName);
    setEventType(nextEventType);
    setPreviewScene(locked ? -1 : 0);
    setLetterTone('default');
    const template = getOccasionTemplate(nextEventType, name, senderName);
    setTheme(template.theme || 'fairy');
  };

  const handleRecipientNameChange = (nextName: string) => {
    updateSuggestedText(eventType, nextName, senderName);
    setName(nextName);
  };

  const handleSenderNameChange = (nextSenderName: string) => {
    updateSuggestedText(eventType, name, nextSenderName);
    setSenderName(nextSenderName);
  };

  const chooseLetterTone = (tone: LetterTone) => {
    const previousSuggestion = getSuggestedLetter(eventType, name, senderName, letterTone);
    const nextSuggestion = getSuggestedLetter(eventType, name, senderName, tone);
    if (letter !== previousSuggestion && letter !== nextSuggestion &&
        !window.confirm('Replace your current letter with this suggested letter?')) return;
    setLetterTone(tone);
    setLetter(nextSuggestion);
  };

  const resetSuggestedLetter = () => chooseLetterTone('default');

  const previewApplied = useRef(false);
  // 💾 Resume only an interrupted edit, reload, or Google sign-in return.
  useEffect(() => {
    let isMounted = true;
    const restoreDraft = async () => {
      try {
        const resumeAfterLogin = sessionStorage.getItem(RESUME_DRAFT_SESSION_KEY) === '1';
        try {
          sessionStorage.removeItem(RESUME_DRAFT_SESSION_KEY);
        } catch {
          // Draft recovery should still work if session storage is restricted.
        }

        if (fromPreview && !resumeAfterLogin) {
          const key = 'wm-preview-' + initialEventType;
          const recipient = sessionStorage.getItem(key);
          if (recipient !== null) {
            previewApplied.current = true;
            sessionStorage.removeItem(key);
            if (recipient) {
              const template = getOccasionTemplate(initialEventType, recipient, 'Krishna');
              setName(recipient);
              setIntro(template.intro);
              setMessage(template.message);
              setLetter(template.letter);
            }
          }
          if (previewApplied.current) return;
        }
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
        const shouldRestoreDraft = resumeAfterLogin || navigation?.type === 'reload' || navigation?.type === 'back_forward';
        if (!shouldRestoreDraft) return;

        const parsed = await loadLocalDraft<any>();
        if (isMounted && parsed && typeof parsed === 'object') {
          setScratch(parsed.scratch || '');
          setWishes(parsed.wishes || []);
          setInvite(parsed.invite || '');
          setLocked(parsed.locked === true);
          if (parsed.locked === true) setPreviewScene(-1);
          setHint(typeof parsed.hint === 'string' ? parsed.hint : '');
          if (parsed.eventType !== undefined) setEventType(parsed.eventType);
          if (parsed.name !== undefined) setName(parsed.name);
          if (parsed.senderName !== undefined) setSenderName(parsed.senderName);
          if (parsed.birthdayDate !== undefined) setBirthdayDate(parsed.birthdayDate);
          if (parsed.intro !== undefined) setIntro(parsed.intro);
          if (parsed.message !== undefined) setMessage(parsed.message);
          if (parsed.letter !== undefined) setLetter(parsed.letter);
          if (['default', 'heartfelt', 'funny', 'simple'].includes(parsed.letterTone)) setLetterTone(parsed.letterTone);
          if (parsed.theme !== undefined) setTheme(parsed.theme);
          if (parsed.musicUrl !== undefined) setMusicUrl(parsed.musicUrl);
          if (parsed.customMusicInput !== undefined) setCustomMusicInput(parsed.customMusicInput);
          if (parsed.uploadedSongName !== undefined) setUploadedSongName(parsed.uploadedSongName);
          if (parsed.photos !== undefined) setPhotos(parsed.photos);
          if (parsed.memories !== undefined) setMemories(parsed.memories);
          if (Number.isInteger(parsed.activeStep) && parsed.activeStep >= 1 && parsed.activeStep <= 6) {
            setActiveStep(parsed.activeStep);
          }
        }
      } catch (err) {
        console.error('Failed to restore draft:', err);
        if (isMounted) setDraftSaveWarning(true);
      } finally {
        if (isMounted) setDraftReady(true);
      }
    };
    void restoreDraft();
    return () => { isMounted = false; };
  }, [fromPreview, initialEventType]);

  useEffect(() => () => customMusicCheckRef.current?.(), []);

  useEffect(() => {
    if (!draftReady) return;
    if (activeStep >= 7) {
      void clearLocalDraft();
      return;
    }

    let isMounted = true;
    void saveLocalDraft({
      eventType, name, senderName, birthdayDate, intro, message, letter, letterTone, theme,
      musicUrl, customMusicInput, uploadedSongName, photos, memories, activeStep, locked, hint, scratch, wishes, invite
    }).then(() => {
      if (isMounted) setDraftSaveWarning(false);
    }).catch((err) => {
      console.error('Failed to save draft on this device:', err);
      if (isMounted) setDraftSaveWarning(true);
    });
    return () => { isMounted = false; };
  }, [draftReady, eventType, name, senderName, birthdayDate, intro, message, letter, letterTone, theme, musicUrl, customMusicInput, uploadedSongName, photos, memories, activeStep, locked, hint, scratch, wishes, invite]);

  useEffect(() => {
    const fetchProfileAndSetUser = async (currentUser: any) => {
      if (!currentUser) {
        setUser(null);
        setUserProfile(null);
        setIsAuthLoading(false);
        return;
      }

      setUser(currentUser);
      setShowLoginModal(false);
      
      let { data: profile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', currentUser.id)
        .single();

      if (!profile) {
        const { data: newProfile } = await supabase
          .from('user_profiles')
          .insert([{ id: currentUser.id, email: currentUser.email }])
          .select()
          .single();
        profile = newProfile;
      }
      
      setUserProfile(profile);
      setCurrentTimestamp(Date.now());
      setIsAuthLoading(false);
    };

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      await fetchProfileAndSetUser(session?.user);
    };

    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthLoading(true);
      fetchProfileAndSetUser(session?.user);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!userProfile?.created_at) return;
    const timer = window.setInterval(() => setCurrentTimestamp(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, [userProfile?.created_at]);

  // 🎵 Handle Custom MP3 File Upload to Supabase (with Live Preview & Auto-Play!)
  const handleMusicFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    customMusicCheckRef.current?.();
    setIsCheckingCustomMusic(false);
    setCustomMusicError('');
    setIsUploadingMusic(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `custom-${Date.now()}.${fileExt}`;
      
      const { data, error } = await supabase.storage
        .from('music')
        .upload(fileName, file, { upsert: true });

      if (!error && data) {
        const { data: publicUrlData } = supabase.storage
          .from('music')
          .getPublicUrl(fileName);
        setMusicUrl(publicUrlData.publicUrl);
        setUploadedSongName(file.name);
        setPreviewScene(1); // Auto-jump to Scene 1 so music plays right away!
        alert(`🎉 "${file.name}" upload ho gaya aur lag gaya! Niche mini-player ya phone preview mein suno 🎶`);
      } else {
        console.error("Supabase Storage Error:", error);
        setCustomMusicError('Song upload nahi ho paya, isliye ise surprise mein add nahi kiya. Dobara try karein.');
      }
    } catch (err) {
      console.error("Song upload error:", err);
      setCustomMusicError('Song upload nahi ho paya, isliye ise surprise mein add nahi kiya. Dobara try karein.');
    } finally {
      setIsUploadingMusic(false);
      e.target.value = '';
    }
  };

  const handleUseCustomMusic = () => {
    const url = customMusicInput.trim();
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      setCustomMusicError('Valid direct MP3 link paste karein. YouTube/Spotify links nahi chalenge.');
      return;
    }

    if (!['https:', 'http:'].includes(parsedUrl.protocol) || !/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(parsedUrl.pathname)) {
      setCustomMusicError('Direct audio file link chahiye, jaise .mp3. YouTube/Spotify links nahi chalenge.');
      return;
    }

    customMusicCheckRef.current?.();
    setCustomMusicError('');
    setIsCheckingCustomMusic(true);

    const audio = new Audio();
    audio.preload = 'auto';
    let isSettled = false;
    let timeoutId: number;
    const cleanup = () => {
      if (isSettled) return;
      isSettled = true;
      window.clearTimeout(timeoutId);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      customMusicCheckRef.current = null;
    };
    const finish = (isPlayable: boolean) => {
      if (isSettled) return;
      cleanup();
      setIsCheckingCustomMusic(false);
      if (isPlayable) {
        setMusicUrl(url);
        setUploadedSongName('Custom Link Song');
        setPreviewScene(1);
        setCustomMusicError('');
      } else {
        setCustomMusicError('Ye audio link play nahi hua. Public direct MP3 link try karein.');
      }
    };
    const onCanPlay = () => finish(true);
    const onError = () => finish(false);
    timeoutId = window.setTimeout(onError, 12000);
    customMusicCheckRef.current = cleanup;
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);
    audio.src = url;
    audio.load();
  };

  const getCurrentData = (): BirthdayData => ({
    id: `birthday-${Date.now()}`,
    slug: generatedSlug || 'preview-slug',
    eventType, name, senderName, birthdayDate, intro, message, letter, theme, music: musicUrl, photos, memories, scratch, wishes
  });

  const afterLetter = eventType === 'askout' || scratch.trim() ? 8 : 7;
  const afterNotes = scratch?.trim() ? 11 : afterLetter;
  const extras = wishes?.length ? 12 : afterNotes;
  const flow = momentFlow(eventType, photos, memories);
  const activeThemeConfig = THEME_CONFIGS[theme] || THEME_CONFIGS['water'];

  // 🚀 GENERATE LOGIC (Checks Login + Verifies Supabase Save!)
  const handleGenerate = async () => {
    if (!user) {
      const draftData = {
        eventType, name, senderName, birthdayDate, intro, message, letter, letterTone, theme,
        musicUrl, customMusicInput, uploadedSongName, photos, memories, activeStep, locked, hint, scratch, wishes, invite
      };
      try {
        await saveLocalDraft(draftData);
      } catch (err) {
        console.error('Could not save draft before sign-in:', err);
        setDraftSaveWarning(true);
      }
      setShowLoginModal(true);
      return;
    }

    if (!name.trim() || !senderName.trim()) {setActiveStep(2);return;}
    if (readingPhotos) return;
    const inlineBytes = photos.reduce((n, photo) => n + inlineMediaBytes(photo.url), 0)
      + memories.reduce((n, memory) => n + inlineMediaBytes(memory.photoUrl), 0);
    if (inlineBytes > MAX_INLINE_MEDIA_BYTES) {
      alert('Your draft has large older photos. Please remove or re-add those photos to optimize them before sharing. Your draft has not been deleted.');
      return;
    }
    if (locked && lockError(password, hint)) {
      alert(lockError(password, hint));
      return;
    }
    if (generatingRef.current) return;
    generatingRef.current = true;
    setIsGenerating(true);
    try {
      // A new opaque slug avoids collisions and keeps recipient names out of URLs.
      const slug = crypto.randomUUID();
      const finalData: BirthdayData = { ...getCurrentData(), slug };
      const row = locked ? await sealGift(finalData, password, hint) : {
          slug: finalData.slug,
          event_type: finalData.eventType,
          name: finalData.name,
          sender_name: finalData.senderName,
          birthday_date: finalData.birthdayDate,
          intro: finalData.intro,
          message: finalData.message,
          letter: finalData.letter,
          theme: finalData.theme,
          music: finalData.music,
          photos: finalData.photos,
          memories: finalData.memories,
          ...(scratch.trim() || wishes.length ? {extras:{scratch:scratch.trim(),wishes}} : {})
      };
      const { error: insertError } = await supabase.from('surprises').insert([row]);

      if (insertError) {
        console.error('Surprise save failed:', insertError);
        alert('Your surprise could not be published. Your draft is still here; please try again.');
        return;
      }

      // A counter error should never disguise a successful gift publication.
      try {
        const { error: countError } = await supabase
          .from('user_profiles')
          .update({ surprises_created: (userProfile?.surprises_created || 0) + 1 })
          .eq('id', user.id);
        if (!countError) {
          setUserProfile((prev: any) => ({ ...prev, surprises_created: (prev?.surprises_created || 0) + 1 }));
        }
      } catch (error) {
        console.warn('Surprise counter update failed:', error);
      }
      setPublishedLocked(locked);
      setPassword('');
      setHint('');
      setLocked(false);
      setPreviewScene(0);
      setGeneratedSlug(slug);
      setActiveStep(7);
    } catch (error) {
      console.error('Surprise generation failed:', error);
      alert('Something went wrong while publishing. Your draft is still here; please try again.');
    } finally {
      generatingRef.current = false;
      setIsGenerating(false);
    }

  };

  // RAZORPAY PAYMENT LOGIC
  const handlePayment = async () => {
    try {
      const loadScript = () => {
        return new Promise((resolve) => {
          if ((window as any).Razorpay) {
            resolve(true);
            return;
          }
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve(true);
          script.onerror = () => resolve(false);
          document.body.appendChild(script);
        });
      };
      
      const isLoaded = await loadScript();
      if (!isLoaded) {
        alert("Razorpay SDK fail to load. Please check your network.");
        return;
      }

      const res = await fetch('/api/create-order', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPromoApplied: discountApplied })
      });
      
      const data = await res.json();
      
      if (!res.ok || !data.orderId) {
         console.error("Order creation failed", data);
         alert("Backend error: Order ID create nahi ho pa rahi hai.");
         return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
        amount: discountApplied ? 2450 : 4900, 
        currency: "INR",
        name: "WishMaker Pro",
        description: "1 Year Unlimited Surprises",
        order_id: data.orderId,
        handler: async function (response: any) {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response)
          });
          const verifyData = await verifyRes.json();
          
          if (verifyData.success) {
            await supabase
              .from('user_profiles')
              .update({ is_premium: true })
              .eq('id', user.id);
              
            setUserProfile((prev: any) => ({ ...prev, is_premium: true }));
            alert("Payment Successful! You are now a PRO user. ✨");
          } else {
            alert("Payment verification failed!");
          }
        },
        prefill: { email: user?.email },
        theme: { color: "#ec4899" } 
      };
      
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment setup error:", error);
      alert("Something went wrong loading payment gateway.");
    }
  };

  // 🚪 3. THE GATEKEEPER LOGIC
  if (isAuthLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="animate-pulse text-xl font-bold text-pink-500">Loading WishMaker Magic... ✨</p>
      </div>
    );
  }

  if (!draftReady) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]" role="status">
        <p className="animate-pulse text-sm font-semibold text-zinc-500">Restoring your draft…</p>
      </div>
    );
  }

  // 👑 BOSS & 24-HOUR TRIAL LOGIC
  const isBoss = Boolean(adminEmail && user?.email && user.email === adminEmail);
  const isPremium = userProfile?.is_premium;
  
  const signupTimestamp = userProfile?.created_at ? Date.parse(userProfile.created_at) : 0;
  const diffInHours = signupTimestamp && currentTimestamp
    ? (currentTimestamp - signupTimestamp) / (1000 * 3600)
    : 0;
  const isTrialActive = diffInHours <= 24;
  const trialHoursLeft = Math.max(0, Math.floor(24 - diffInHours));

  // Agar user LOGGED IN hai, Boss nahi hai, Premium nahi hai, AUR 24-hr Trial khatam ho gaya -> Paywall dikhao
  if (user && !isBoss && !isPremium && !isTrialActive) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 w-full">
        <Script src="https://checkout.razorpay.com/v1/checkout.js" />
        
        <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-1 rounded-3xl shadow-2xl max-w-md w-full">
          <div className="bg-white dark:bg-zinc-900 rounded-[1.3rem] p-8 text-center space-y-6">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-pink-100 dark:bg-pink-900/30 rounded-full text-pink-500">
                <Sparkles size={40} />
              </div>
            </div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white">24-Hour Trial Expired 🥺</h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Your 24-hour free trial has ended. Existing surprise links remain available while WishMaker and their content are available; creating more surprises requires the ₹49/year plan.
            </p>
            
            <div className="mb-6 mt-4 text-center p-5 border border-pink-500/30 rounded-2xl bg-gradient-to-b from-pink-500/10 to-transparent backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-pink-500 font-black text-5xl drop-shadow-sm">
                  ₹49<span className="text-lg font-medium text-pink-400">/yr</span>
                </span>
              </div>
              
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3">
                Create unlimited surprises for one year. No automatic renewal.
              </p>
            </div>

            {/* 👇 PROMO CODE UI START 👇 */}
            <div className="flex gap-2 mb-4 w-full">
              <input
                type="text"
                placeholder="Promo Code (YODHAAI)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-pink-500/30 rounded-xl text-sm focus:ring-2 focus:ring-pink-500 font-bold outline-none"
              />
              <button
                onClick={handleApplyPromo}
                className="px-5 py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-colors"
              >
                Apply
              </button>
            </div>
            {/* 👆 PROMO CODE UI END 👆 */}
            
            <button 
              onClick={handlePayment} 
              className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-black font-black rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
            >
              Get 1 year ({discountApplied ? '₹24.50' : '₹49'})
            </button>
            
            <p className="text-xs text-zinc-400 mt-4">Secure payment powered by Razorpay</p>
          </div>
        </div>
      </div>
    );
  }

  const titles = [
    ['Choose the ', 'occasion.'], ['Make it ', 'personal.'], ['Write your ', 'letter.'],
    ['Pick your ', 'photos.'], ['Tell your ', 'story.'], ['Set the ', 'mood.'], ['Ready to ', 'share.']
  ];
  const steps=['Occasion','Details','Letter','Photos','Memories','Finishing touches'];
  const advance=(step:number)=>{
    setActiveStep(step);
    setPlayPreview(false);
    setTabView('edit');
    setPreviewScene(step===6 && locked ? -1 : step===3 ? 6 : step===4 && photos.length ? 4 : step===5 && memories.length ? 5 : 0);
    window.scrollTo({top:0,behavior:'instant'});
  };
  // 🎨 4. Main Form UI 
  return (
    <div className={studio.layout}>
      
      {/* 🔐 LOGIN MODAL (Shows only when guest clicks Generate on Step 6!) */}
      {showLoginModal && !user && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="bg-white dark:bg-zinc-900 border border-pink-500/30 p-6 md:p-8 rounded-3xl max-w-md w-full text-center space-y-5 shadow-2xl relative"
          >
            <div className="w-16 h-16 bg-pink-500/10 text-pink-500 rounded-full flex items-center justify-center mx-auto">
              <Sparkles size={32} />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
              {activeStep===3?'Sign in to invite friends':'Sign in to publish your gift'}
            </h3>
            <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
              {draftSaveWarning
                ? <>Your draft could not be saved on this device. Keep this page open while you sign in.</>
                : <>Your draft is saved on this device. Sign in to create and share your link. The 24-hour trial starts with your account. Existing links remain available while WishMaker and their content are available; creating more surprises after the trial requires ₹49/year.</>}
            </p>
            <div className="py-2 flex justify-center">
              <GoogleLogin />
            </div>
            <button 
              onClick={() => setShowLoginModal(false)} 
              className="text-xs font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 underline"
            >
              Continue Editing First
            </button>
          </motion.div>
        </div>
      )}

      {activeStep<7 && <div className={studio.tabs}>
        <button aria-pressed={tabView==='edit'} onClick={()=>{setTabView('edit');setPlayPreview(false)}}>Edit gift</button>
        <button aria-pressed={tabView==='preview'} onClick={()=>setTabView('preview')}><Eye size={16}/> Live preview</button>
      </div>}
      <div className={studio.editor} data-hidden={tabView==='preview' && activeStep<7}>
        <div className={studio.eyebrow}><Sparkles size={15}/>
          {activeStep<7 ? 'Step '+activeStep+' of 6 · '+steps[activeStep-1] : 'Your WishMaker gift'}
        </div>
        <h1 className={studio.title}>{titles[activeStep-1][0]}<em>{titles[activeStep-1][1]}</em></h1>
        {activeStep<7 && <div className={studio.progress}>
          {steps.map((title,i)=><button key={title} aria-label={'Step '+(i+1)+' '+title} title={title}
            disabled={i+1>=activeStep} aria-current={i+1===activeStep?'step':undefined}
            data-done={i+1<=activeStep} onClick={()=>advance(i+1)}/>)}
        </div>}
        {user && !isBoss && !isPremium && isTrialActive && <p className={studio.helper}>Free trial · {trialHoursLeft} hours left</p>}
        <div className={studio.form} data-step={activeStep}>
          <AnimatePresence mode="wait">
            
            {/* STEP 1: CHOOSE OCCASION */}
            {activeStep === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6 flex-grow">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {[
                    { id: 'diwali', icon: '🪔', label: 'Diwali Special', color: 'bg-amber-500' },
                    { id: 'birthday', icon: '🎂', label: 'Birthday', color: 'bg-pink-500' },
                    { id: 'anniversary', icon: '💍', label: 'Anniversary', color: 'bg-rose-500' },
                    { id: 'valentines', icon: '❤️', label: 'Love / Couple', color: 'bg-red-500' },
                    { id: 'rakshabandhan', icon: '🏵️', label: 'Sibling / Bestie', color: 'bg-orange-500' },
                    { id: 'christmas', icon: '🎄', label: 'Christmas', color: 'bg-emerald-600', badge: isDecember ? 'In season' : undefined },
                    { id: 'newyear', icon: '🎆', label: 'New Year', color: 'bg-amber-500' },
                    { id: 'askout', icon: '💌', label: 'Ask Someone Out', color: 'bg-rose-500' },
                  ].map((event) => (
                    <button key={event.id} aria-pressed={eventType === event.id} onClick={() => handleOccasionChange(event.id as EventType)} className={`relative flex flex-col items-center justify-center p-5 rounded-3xl border-2 transition-all duration-300 ${eventType === event.id ? 'border-pink-500 bg-pink-50/10 dark:bg-zinc-800 scale-[1.02] shadow-xl' : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'}`}>
                      {event.badge && (
                        <span className="absolute whitespace-nowrap -top-2.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-black px-2.5 py-0.5 rounded-full shadow">
                          {event.badge}
                        </span>
                      )}
                      <span className="text-4xl md:text-5xl mb-3 drop-shadow-md">{event.icon}</span>
                      <span className="font-bold text-xs md:text-sm text-zinc-800 dark:text-zinc-200 text-center">{event.label}</span>
                      {eventType === event.id && (<motion.div layoutId="activeEvent" className={`absolute -top-2 -right-2 w-7 h-7 ${event.color} rounded-full flex items-center justify-center text-white shadow-lg`}><CheckCircle size={14} /></motion.div>)}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: GENERAL INFO */}
            {activeStep === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-5 flex-grow">
                <h3 className="text-xl font-black flex items-center gap-2"><User className="text-pink-500" /><span>Basic Info</span></h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-2">Their name</label>
                    <input aria-label="Recipient name" type="text" value={name} onChange={(e) => handleRecipientNameChange(e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-500 font-bold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-2">Your name</label>
                    <input aria-label="Sender name" type="text" value={senderName} onChange={(e) => handleSenderNameChange(e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-500 font-bold" />
                  </div>
                </div>
                <div>
                  {(!name.trim() || !senderName.trim()) && <p role="alert" className="mb-2 text-rose-500">Enter both names to continue.</p>}
                  <label htmlFor="unlock-date" className="block text-xs font-bold text-zinc-500 mb-2">Open on</label>
                  <input id="unlock-date" type="date" min={getLocalDateValue()} value={birthdayDate} onChange={(e) => setBirthdayDate(e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-500 font-bold" />
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">Choose today for instant access, or a future date for midnight in their time zone.</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 mb-2" htmlFor="intro">Opening note</label>
                  <textarea id="intro" value={intro} onChange={(e) => setIntro(e.target.value)} rows={2} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-500 resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 mb-2" htmlFor="message">Your greeting</label>
                  <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-500 resize-none" />
                </div>
              </motion.div>
            )}

            {/* STEP 3: LETTER */}
            {activeStep === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-4 flex-grow">
                <h3 className="text-xl font-black flex items-center gap-2"><BookOpen className="text-pink-500" /><span>Personal Letter</span></h3>
                {eventType === 'birthday' && (
                  <div className="rounded-2xl bg-pink-50/80 p-3 dark:bg-zinc-900/70">
                    <p className="mb-2 text-xs font-bold text-pink-700 dark:text-pink-400">Need inspiration? Pick a letter style</p>
                    <div className="grid grid-cols-3 gap-2">
                      {([
                        ['heartfelt', '💗 Heartfelt'],
                        ['funny', '🎉 Funny'],
                        ['simple', '✨ Simple']
                      ] as const).map(([tone, label]) => (
                        <button key={tone} type="button" aria-pressed={letterTone === tone} onClick={() => chooseLetterTone(tone)}
                          className={`min-h-10 rounded-xl px-2 py-2 text-xs font-semibold transition-colors ${letterTone === tone ? 'bg-pink-500 text-white' : 'bg-white text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'}`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-zinc-500">Your personal edits stay as written when you change names.</p>
                  <button type="button" onClick={resetSuggestedLetter} className="text-xs font-semibold text-pink-600 hover:underline dark:text-pink-400">Use fresh suggested letter</button>
                </div>
                <textarea aria-label="Personal letter" value={letter} onChange={(e) => setLetter(e.target.value)} rows={12} className="w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-3xl text-sm focus:ring-2 focus:ring-pink-500 leading-relaxed font-mono resize-none" />
                <label className="block font-bold">Scratch card · Optional
                  <textarea rows={2} maxLength={120} value={scratch} onChange={e=>setScratch(e.target.value)}
                    placeholder="Your secret treat, e.g. Dinner on me this Friday!"
                    className="block w-full p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 font-normal"/>
                </label>
                <GroupInvite token={invite} setToken={setInvite} selected={wishes} choose={setWishes}
                  login={user ? undefined : handleGenerate}/>
              </motion.div>
            )}

            {/* STEP 4: PHOTOS */}
            {activeStep === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-4 flex-grow">
                <h3 className="text-xl font-black flex items-center gap-2"><ImageIcon className="text-pink-500" /><span>Photo Gallery</span></h3>
                <p className="text-sm leading-relaxed text-zinc-400">Photos are optional. Your words are enough to make this gift personal.</p>
                <PhotoUploader onBusy={setReadingPhotos} photos={photos} onChange={setPhotos} />
              </motion.div>
            )}

            {/* STEP 5: TIMELINE */}
            {activeStep === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-4 flex-grow">
                <h3 className="text-xl font-black flex items-center gap-2"><Calendar className="text-pink-500" /><span>Memory Timeline</span></h3>
                <p className="text-sm leading-relaxed text-zinc-400">Memories are optional too. Add a story or continue to the finishing touches.</p>
                <MemoryEditor memories={memories} onChange={next=>{setMemories(next);setPreviewScene(next.length?5:0)}} />
              </motion.div>
            )}

            {/* STEP 6: THEME & CUSTOM MUSIC */}
            {activeStep === 6 && (
              <motion.div key="step6" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6 flex-grow">
                <h3 className="text-xl font-black flex items-center gap-2"><Palette className="text-pink-500" /><span>Theme & Music</span></h3>
                
                <LockSettings enabled={locked} password={password} hint={hint}
                  toggle={on => { setLocked(on); setPreviewScene(on ? -1 : 0); }}
                  setPassword={v => { setPassword(v); setPreviewScene(-1); }}
                  setHint={v => { setHint(v); setPreviewScene(-1); }} />
                <ThemeSelector selected={theme} onChange={setTheme} />
                
                <div className="bg-zinc-50 dark:bg-zinc-800/50 p-5 rounded-3xl space-y-5 border border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center gap-2 text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    <Music size={18} className="text-pink-500" /> Select Background Music
                  </div>

                  {/* Preset Tracks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MUSIC_OPTIONS.map((track) => (
                      <button
                        key={track.id}
                        onClick={() => {
                          customMusicCheckRef.current?.();
                          setIsCheckingCustomMusic(false);
                          setCustomMusicError('');
                          setMusicUrl(track.url);
                          setUploadedSongName('');
                          if (track.url) setPreviewScene(1);
                        }}
                        className={`p-3.5 rounded-2xl border-2 text-left transition-all duration-300 flex items-center gap-3 ${
                          musicUrl === track.url 
                            ? 'border-pink-500 bg-pink-500/10 shadow-md' 
                            : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700/50'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${musicUrl === track.url ? 'border-pink-500' : 'border-zinc-400'}`}>
                          {musicUrl === track.url && <div className="w-2 h-2 bg-pink-500 rounded-full" />}
                        </div>
                        <span className={`text-xs sm:text-sm font-semibold ${musicUrl === track.url ? 'text-pink-600 dark:text-pink-400' : 'text-zinc-700 dark:text-zinc-300'}`}>
                          {track.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* 🎶 ADD ANY CUSTOM SONG SECTION */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700 space-y-3">
                    <p className="text-xs font-bold text-pink-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={14} /> Want your own favorite song?
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Option A: Upload MP3 File */}
                      <label className="cursor-pointer flex items-center justify-center gap-2 p-3 rounded-2xl border-2 border-dashed border-pink-500/40 bg-pink-500/5 hover:bg-pink-500/10 text-xs font-bold text-pink-600 dark:text-pink-400 transition-all">
                        <Upload size={16} />
                        <span>{isUploadingMusic ? 'Uploading Song...' : 'Upload MP3 File from Phone/PC'}</span>
                        <input type="file" accept="audio/*" disabled={isUploadingMusic} onChange={handleMusicFileUpload} className="hidden" />
                      </label>

                      {/* Option B: Paste Direct MP3 Link */}
                      <div className="flex gap-2">
                        <input
                          type="url"
                          placeholder="Or paste any .mp3 link..."
                          value={customMusicInput}
                          onChange={(e) => {
                            customMusicCheckRef.current?.();
                            setIsCheckingCustomMusic(false);
                            setCustomMusicInput(e.target.value);
                            setCustomMusicError('');
                          }}
                          disabled={isCheckingCustomMusic || isUploadingMusic}
                          className="flex-1 px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-pink-500"
                        />
                        <button
                          type="button"
                          onClick={handleUseCustomMusic}
                          disabled={isCheckingCustomMusic || isUploadingMusic}
                          className="px-3 py-2 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl text-xs font-bold disabled:opacity-50"
                        >
                          {isCheckingCustomMusic ? 'Checking…' : 'Use'}
                        </button>
                      </div>
                    </div>

                    {isCheckingCustomMusic && <p className="text-xs text-zinc-500" role="status">Checking that this audio link can play…</p>}
                    {customMusicError && <p className="text-xs font-semibold text-rose-500" role="alert">{customMusicError}</p>}

                    {/* 👇 ACTIVE SONG STATUS & MINI AUDIO PLAYER 👇 */}
                    {musicUrl && (
                      <div className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle size={16} />
                          <span className="truncate max-w-[220px]">
                            Active Song: {uploadedSongName || MUSIC_OPTIONS.find(m => m.url === musicUrl)?.label || 'Custom Song'}
                          </span>
                        </div>
                        <audio controls src={musicUrl} className="h-8 w-full sm:w-56" />
                      </div>
                    )}
                    {/* 👆 ACTIVE SONG STATUS & MINI AUDIO PLAYER 👆 */}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 7: QR DASHBOARD */}
            {activeStep === 7 && generatedSlug && (
              <motion.div key="step7" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 flex-grow">
                <QRGenerator slug={generatedSlug} locked={publishedLocked} />
                <div className="text-center pt-6">
                  <button onClick={() => { setGeneratedSlug(null); setScratch(''); setWishes([]); setInvite(''); setActiveStep(1); }} className="text-sm font-bold text-pink-500 hover:text-pink-600 underline">✏️ Create another surprise</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {activeStep < 7 && (
            <div className={studio.actions}>
              <button onClick={()=>advance(activeStep-1)} disabled={activeStep === 1} className="flex items-center gap-2 text-sm font-bold px-5 py-3 rounded-2xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 disabled:opacity-30 transition-all">
                <ArrowLeft size={16} /><span>Back</span>
              </button>
              {activeStep < 6 ? (
                <button disabled={readingPhotos || (activeStep === 2 && (!name.trim() || !senderName.trim()))} onClick={()=>advance(activeStep+1)} className="flex items-center gap-2 text-sm font-black px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30 active:scale-95 transition-all">
                  <span>{activeStep === 4 && photos.length === 0 ? 'Skip photos' : activeStep === 5 && memories.length === 0 ? 'Skip memories' : 'Continue'}</span><ArrowRight size={16} />
                </button>
              ) : (
                <button onClick={handleGenerate} disabled={isGenerating} className="flex items-center gap-2 text-sm font-black px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 active:scale-95 transition-all animate-pulse">
                  <CheckCircle size={16} />
                  <span>{isGenerating ? 'Publishing…' : user ? 'Create gift link' : 'Sign in to share'}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {!user && activeStep<7 && <p className={studio.helper}>Free to preview · Sign in to invite friends or share your gift</p>}
      </div>
      <aside className={studio.preview} data-hidden={tabView==='edit'}>
        <div className={studio.toolbar}>
          <span><Eye size={16}/> Live preview</span>
            <select aria-label="Preview scene" value={previewScene} onChange={(e) => {setPlayPreview(true);setPreviewScene(Number(e.target.value))}} className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-xs font-bold border-none focus:ring-2 focus:ring-pink-500 outline-none cursor-pointer">
              {locked && <option value={-1}>Secret password</option>}
              <option value={0}>Envelope</option>
              <option value={1}>Intro gift</option><option value={2}>Name reveal</option>
              <option value={3}>Greeting</option> {eventType === 'birthday' && <option value={9}>Cut the cake</option>}
              {photos.length > 0 && <option value={4}>Photo prints</option>}
              {flow.puzzle === 10 && <option value={10}>Photo puzzle</option>}
              {memories.length > 0 && <option value={5}>Timeline</option>}<option value={6}>Letter</option>
               {wishes.length>0 && <option value={12}>Group wishes</option>}
              {scratch.trim() && <option value={11}>Scratch card</option>}
              <option value={7}>Gift</option><option value={8}>Finale</option>
            </select>
          </div>

        <div className={studio.stage} style={{backgroundImage:'linear-gradient(#210f2a66,#180c20a6),url('+activeThemeConfig.bgImage+')'}}>
                {previewScene === -1 && locked ? <GiftLock theme={theme} hint={hint} verify={async value => {
                  if (!password || password.normalize() !== value.normalize()) throw new Error('Try again');
                  return () => setPreviewScene(0);
                }}/> : <>
                <Depth theme={theme}/>
                <MusicPlayer url={musicUrl} isPlaying={playPreview && previewScene > 0} />
                
                {previewScene === 0 && <PreIntro name={name} senderName={senderName} intro={intro} eventType={eventType} onNext={() => {setPlayPreview(true);setPreviewScene(1)}} />}
                {previewScene === 1 && <BirthdayIntro name={name} eventType={eventType} onOpen={() => setPreviewScene(2)} />}
                {previewScene === 2 && <NameReveal name={name} eventType={eventType} onNext={() => setPreviewScene(3)} />}
                {previewScene === 3 && <BirthdayMessage message={message} name={name} senderName={senderName} themeConfig={activeThemeConfig} eventType={eventType} onNext={() => setPreviewScene(flow.greeting)} />}
                {previewScene === 9 && <Cake onNext={() => setPreviewScene(flow.gallery)} />}
        {previewScene === 4 && <Prints photos={photos} onNext={() => setPreviewScene(flow.timeline)} />}
        {previewScene === 10 && !photos?.[0] && <button onClick={() => setPreviewScene(6)}>Continue to letter</button>}
        {previewScene === 10 && photos?.[0] && <Puzzle photo={photos[0]} onNext={() => setPreviewScene(6)} />}
        {previewScene === 5 && <MemoryTimeline memories={memories} themeConfig={activeThemeConfig} onNext={() => setPreviewScene(flow.puzzle)} />}
                {previewScene === 6 && <LetterSection editing={activeStep===3} letter={letter} senderName={senderName} themeConfig={activeThemeConfig} eventType={eventType} onNext={() => setPreviewScene(extras)} />}
        {previewScene === 12 && <WishWall notes={wishes || []} onNext={() => setPreviewScene(afterNotes)} />}
        {previewScene === 11 && <Scratch text={scratch || ''} onNext={() => setPreviewScene(afterLetter)} />}
                {previewScene === 7 && <GiftBox themeConfig={activeThemeConfig} name={name} eventType={eventType} onNext={() => setPreviewScene(8)} />}
                {previewScene === 8 && <FinalSurprise name={name} senderName={senderName} themeConfig={activeThemeConfig} eventType={eventType} onReplay={() => setPreviewScene(1)} slug="demo-preview" />}
                </>}
        </div>
      </aside>
    </div>
  );
};
