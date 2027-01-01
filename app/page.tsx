'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Gift,
  MailOpen,
  ArrowRight,
  QrCode,
  Heart,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
  Palette,
} from 'lucide-react';

import styles from './postcard.module.css';

const EVENTS = [
  {
    id: 'birthday', image: 'fairy-lights', title: 'Happy birthday', note: 'I still laugh when I think about that midnight cake disaster. Same time next year?', description: 'Turn an inside joke, a birthday wish and your favourite photos into a story.',
    name: 'Birthday',
    icon: '🎂',
    color: 'text-pink-500',
    bg: 'bg-pink-500',
    gradient: 'from-pink-500/20 to-transparent',
  },
  {
    id: 'anniversary', image: 'anime-couple', title: 'Happy anniversary', note: 'I’d take that wrong turn again. It led us to our favourite little café.', description: 'Revisit your first date and the little moments that came after.',
    name: 'Anniversary',
    icon: '💍',
    color: 'text-rose-500',
    bg: 'bg-rose-500',
    gradient: 'from-rose-500/20 to-transparent',
  },
  {
    id: 'rakshabandhan', image: 'vintage-summer', title: 'Happy Rakhi', note: 'You can have the last chocolate today. Tomorrow we’re back to fighting over it.', description: 'Bring back childhood photos and the jokes only you two get.',
    name: 'Rakhi',
    icon: '🏵️',
    color: 'text-orange-500',
    bg: 'bg-orange-500',
    gradient: 'from-orange-500/20 to-transparent',
  },
  {
    id: 'valentines', image: 'romantic-hearts', title: 'My favourite person', note: 'Even a trip to the grocery store feels like a date when it’s with you.', description: 'Pair a love letter with the moments that made you fall for them.',
    name: "Valentine's",
    icon: '🌹',
    color: 'text-red-500',
    bg: 'bg-red-500',
    gradient: 'from-red-500/20 to-transparent',
  },
  {
    id: 'christmas', image: 'fairy-lights', title: 'Merry Christmas', note: 'I saved you the seat by the window and the biggest slice of plum cake.', description: 'Send a little warmth home with a Christmas letter and family photos.',
    name: 'Christmas',
    icon: '🎄',
    color: 'text-emerald-400',
    bg: 'bg-emerald-600',
    gradient: 'from-emerald-500/20 to-transparent',
  },
  {
    id: 'newyear', image: 'midnight-sky', title: 'Happy New Year', note: 'More train rides, more chai stops and a few less missed trains this year?', description: 'Look back at your best memories and make a plan for the next one.',
    name: 'New Year',
    icon: '🎆',
    color: 'text-amber-400',
    bg: 'bg-amber-500',
    gradient: 'from-amber-500/20 to-transparent',
  },
  {
    id: 'askout', image: 'tulips-butterfly', title: 'A little question', note: 'Coffee and a walk this Sunday? I’d love to spend some time with you. No pressure.', description: 'Ask them out with a personal note and space to say yes or no.',
    name: 'Ask Someone Out',
    icon: '💌',
    color: 'text-rose-400',
    bg: 'bg-rose-500',
    gradient: 'from-rose-500/20 to-transparent',
  },
  { id: 'diwali', image: 'fairy-lights', title: 'Happy Diwali', note: 'The diya on our balcony is for you. Can’t wait to celebrate together again.', description: 'Light a virtual diya and send a festive note to someone far away.', name: 'Diwali', icon: '🪔', color: 'text-amber-300', bg: 'bg-amber-600', gradient: 'from-amber-500/20 to-transparent' },
];

const STEPS = [
  {
    number: '01',
    icon: Palette,
    title: 'Choose Your Surprise',
    description:
      'Pick an occasion and create a personalized digital surprise for someone special.',
  },
  {
    number: '02',
    icon: Heart,
    title: 'Make It Personal',
    description:
      'Customize your surprise using the options available in your selected template.',
  },
  {
    number: '03',
    icon: QrCode,
    title: 'Share the Magic',
    description:
      'Generate your surprise QR code and share it with your loved one.',
  },
];

const FAQS = [
  {
    question: 'What is WishMaker?',
    answer:
      'WishMaker is a digital surprise platform where you can create personalized experiences for birthdays, anniversaries, Rakhi, Valentine’s Day and other special moments.',
  },
  {
    question: 'How do I create a QR code surprise?',
    answer:
      'Choose a surprise template, follow the creation steps available on the website, and generate your QR code. You can then share the QR code with the intended recipient.',
  },
  {
    question: 'How much does a WishMaker subscription cost?',
    answer:
      'The subscription costs ₹49 for one year. Please check the subscription details displayed during checkout before completing your payment.',
  },
  {
    question: 'Does the subscription renew automatically?',
    answer:
      'No. The subscription does not renew automatically. You need to make another payment manually when your current subscription expires.',
  },
  {
    question: 'Can I create multiple surprises with one subscription?',
    answer:
      'During an active subscription, you can create surprises without a set creation limit, subject to reasonable technical limitations and the applicable terms of service.',
  },
  {
    question: 'Will my downloaded QR code work forever?',
    answer:
      'Downloading a QR code does not by itself guarantee permanent access. The QR code depends on the destination surprise page remaining available and accessible.',
  },
  {
    question: 'How can I contact WishMaker for support?',
    answer:
      'For assistance with your account, subscription or payments, please visit our Contact Us page or email krishnapathak20305@gmail.com.',
  },
];

export default function HomePage() {
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [opened, setOpened] = useState(false);
  const [name, setName] = useState('');
  const active = EVENTS[currentEventIndex];

  function personalize() {
    try {
      sessionStorage.setItem('wm-preview-' + active.id, name.trim());
    } catch {
      // The creator remains usable when storage is blocked.
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden scroll-smooth bg-zinc-950 font-sans text-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          aria-label="WishMaker homepage"
          className="flex items-center gap-2 text-xl font-black tracking-tight"
        >
          <Gift className="text-pink-500" />
          <span>
            Wish<span className="text-pink-500">Maker</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="#demos"
            className="hidden text-sm font-bold text-zinc-400 transition-colors hover:text-white sm:block"
          >
            Occasions
          </Link>

          <Link
            href="/examples"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-pink-500/20 transition-all hover:scale-105 hover:bg-pink-600"
          >
            Full demos →
          </Link>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.copy}>
          <div className={styles.kicker}><Sparkles size={16}/> A digital gift, made by you</div>
          <h1>Send a little<br/><em>piece of you.</em></h1>
          <p>Turn your photos, music and a personal letter into a surprise they can open from a link or QR code.</p>
          <div className={styles.fields}>
            <label>Occasion
              <select value={currentEventIndex} onChange={e => {
                setCurrentEventIndex(Number(e.target.value));
                setOpened(false);
              }}>
                {EVENTS.map((event, i) => <option key={event.id} value={i}>{event.name}</option>)}
              </select>
            </label>
            <label>Their name
              <input placeholder="Try Priya" maxLength={32} value={name} onChange={e => setName(e.target.value)}/>
            </label>
          </div>
          <Link className={styles.create} href={'/create?occasion=' + active.id + '&from=preview'} onClick={personalize}>
            Create your surprise <ArrowRight size={19}/>
          </Link>
          <small>Free to preview · ₹49/year to share · No auto-renewal</small>
        </div>
        <div className={styles.stage} style={{backgroundImage: 'linear-gradient(#210f2a66,#180c20a6),url(/images/' + active.image + '.jpg)'}}>
          <span className={styles.badge}>Interactive sample</span>
          <button type="button" className={styles.gift} aria-expanded={opened} onClick={() => setOpened(!opened)}>
            <span className={styles.envelope}>
              <span className={styles.paper} aria-live="polite">
                <span>{active.icon}</span>
                <strong>{opened ? active.title + ', ' : 'For '}{name.trim() || 'Priya'}{opened ? '!' : ''}</strong>
                {opened && <span>{active.note}</span>}
              </span>
              <span className={styles.fold}/>
              <span className={styles.seal}><Heart size={26} fill="currentColor"/></span>
            </span>
            <span className={styles.action}>{opened ? <><RotateCcw size={16}/> Replay</> : <><MailOpen size={18}/> Tap to open</>}</span>
          </button>
        </div>
      </main>

      {/* Demo Templates */}
      <section
        id="demos"
        className="relative border-t border-zinc-900 bg-zinc-950 py-24"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-pink-400">
              Find Your Moment
            </p>

            <h2 className="mb-4 text-4xl font-black tracking-tight lg:text-5xl">
              Who are you celebrating?
            </h2>

            <p className="mx-auto max-w-2xl text-zinc-400">
              Pick an occasion to start with a ready-to-edit message.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EVENTS.map((event) => (
              <article
                key={event.id}
                className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700"
              >
                <div
                  className={`absolute left-0 top-0 h-full w-full bg-gradient-to-b ${event.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative z-10 flex h-full flex-col">
                  <div aria-hidden="true" className="-mx-6 -mt-6 mb-[-2rem] h-36 bg-cover bg-center" style={{backgroundImage: 'linear-gradient(transparent,#18181b),url(/images/' + event.image + '.jpg)'}}/>
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${event.bg} text-2xl shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110`}
                  >
                    {event.icon}
                  </div>

                  <h3 className="mb-2 text-xl font-bold">
                    {event.name}
                  </h3>

                  <p className="mb-8 flex-1 text-sm leading-relaxed text-zinc-400">
                    {event.description}
                  </p>

                  <Link
                    href={
                      event.id === 'askout'
                        ? '/ask-someone-out'
                        : event.id === 'christmas'
                        ? '/christmas'
                        : event.id === 'newyear'
                          ? '/new-year'
                          : '/create?occasion=' + event.id
                    }
                    className={`flex items-center gap-2 text-sm font-bold ${event.color} transition-colors hover:text-white`}
                  >
                    Create this
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-t border-zinc-900 bg-[#0b0b0d] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-pink-400">
              Simple & Meaningful
            </p>

            <h2 className="mb-4 text-4xl font-black tracking-tight lg:text-5xl">
              How WishMaker Works
            </h2>

            <p className="mx-auto max-w-2xl text-zinc-400">
              Create and share a personalized QR code surprise in three simple
              steps.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 transition-colors hover:border-pink-500/40"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-500/20 bg-pink-500/10 text-pink-400">
                      <Icon size={26} />
                    </div>

                    <span className="text-3xl font-black text-zinc-700">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold">{step.title}</h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-xl bg-pink-500 px-7 py-4 font-bold text-white transition hover:bg-pink-600"
            >
              Start Creating
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Subscription Information */}
      <section className="border-t border-zinc-900 bg-zinc-950 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-pink-500/20 bg-gradient-to-br from-pink-500/10 via-zinc-900 to-zinc-950 p-8 text-center sm:p-12">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/10 text-pink-400">
              <ShieldCheck size={28} />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-pink-400">
              Simple Subscription
            </p>

            <h2 className="mb-4 text-3xl font-black sm:text-4xl">
              More Surprises, More Memories
            </h2>

            <p className="mx-auto mb-7 max-w-2xl leading-7 text-zinc-400">
              Get a one-year WishMaker subscription for ₹49. Create surprises
              during your active subscription without a set creation limit.
              There is no automatic renewal; renew manually when needed.
            </p>

            <div className="mb-7 flex items-end justify-center gap-2">
              <span className="text-5xl font-black text-white">₹49</span>
              <span className="pb-2 text-zinc-400">/ year</span>
            </div>

            <Link
              href="/create"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-pink-500 px-8 py-4 font-bold text-white transition hover:bg-pink-600"
            >
              Create Your Surprise
              <Gift size={18} />
            </Link>

            <p className="mt-5 text-xs text-zinc-500">
              Subscription terms and applicable conditions apply. Review the
              details before payment.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="border-t border-zinc-900 bg-[#0b0b0d] py-24"
      >
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-pink-400">
              Need to Know?
            </p>

            <h2 className="mb-4 text-4xl font-black tracking-tight lg:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="text-zinc-400">
              Learn more about digital surprises, QR codes and your WishMaker
              subscription.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <article
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="font-bold text-white">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-pink-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-sm leading-7 text-zinc-400 sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <p className="mb-4 text-sm text-zinc-400">
              Still have questions about WishMaker?
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-bold text-pink-400 transition hover:text-pink-300"
            >
              Contact Our Support
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-sm">
              <Link
                href="/"
                className="text-2xl font-black tracking-tight"
              >
                Wish<span className="text-pink-500">Maker</span>
              </Link>

              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Create personalized digital surprises for birthdays,
                anniversaries and other special moments. Make memories more
                meaningful with WishMaker.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">
                Explore
              </h3>

              <div className="flex flex-col items-start gap-3 text-sm text-zinc-400">
                <Link
                  href="#demos"
                  className="transition-colors hover:text-pink-400"
                >
                  Surprise Templates
                </Link>

                <Link
                  href="#how-it-works"
                  className="transition-colors hover:text-pink-400"
                >
                  How It Works
                </Link>

                <Link
                  href="#faq"
                  className="transition-colors hover:text-pink-400"
                >
                  FAQs
                </Link>

                <Link
                  href="/create"
                  className="transition-colors hover:text-pink-400"
                >
                  Create a Surprise
                </Link>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">
                Legal & Support
              </h3>

              <div className="flex flex-col items-start gap-3 text-sm text-zinc-400">
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-pink-400"
                >
                  Privacy Policy
                </Link>

                <Link
                  href="/terms-and-conditions"
                  className="transition-colors hover:text-pink-400"
                >
                  Terms & Conditions
                </Link>

                <Link
                  href="/refund-policy"
                  className="transition-colors hover:text-pink-400"
                >
                  Refund & Cancellation Policy
                </Link>

                <Link
                  href="/contact"
                  className="transition-colors hover:text-pink-400"
                >
                  Contact Us
                </Link>

                <Link
                  href="/review"
                  prefetch={false}
                  className="transition-colors hover:text-pink-400"
                >
                  Leave feedback
                </Link>
              </div>

              <a
                href="mailto:krishnapathak20305@gmail.com"
                className="mt-5 block break-all text-sm text-zinc-400 transition-colors hover:text-pink-400"
              >
                krishnapathak20305@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500">
            © {new Date().getFullYear()} WishMaker. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
