'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Gift,
  Eye,
  ArrowRight,
  QrCode,
  Heart,
  Smartphone,
  ShieldCheck,
  ChevronDown,
  Palette,
} from 'lucide-react';

const EVENTS = [
  {
    id: 'birthday',
    name: 'Birthday',
    icon: '🎂',
    color: 'text-pink-500',
    bg: 'bg-pink-500',
    gradient: 'from-pink-500/20 to-transparent',
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    icon: '💍',
    color: 'text-rose-500',
    bg: 'bg-rose-500',
    gradient: 'from-rose-500/20 to-transparent',
  },
  {
    id: 'rakshabandhan',
    name: 'Rakhi',
    icon: '🏵️',
    color: 'text-orange-500',
    bg: 'bg-orange-500',
    gradient: 'from-orange-500/20 to-transparent',
  },
  {
    id: 'valentines',
    name: "Valentine's",
    icon: '🌹',
    color: 'text-red-500',
    bg: 'bg-red-500',
    gradient: 'from-red-500/20 to-transparent',
  },
  {
    id: 'christmas',
    name: 'Christmas',
    icon: '🎄',
    color: 'text-emerald-400',
    bg: 'bg-emerald-600',
    gradient: 'from-emerald-500/20 to-transparent',
  },
  {
    id: 'newyear',
    name: 'New Year',
    icon: '🎆',
    color: 'text-amber-400',
    bg: 'bg-amber-500',
    gradient: 'from-amber-500/20 to-transparent',
  },
  {
    id: 'askout',
    name: 'Ask Someone Out',
    icon: '💌',
    color: 'text-rose-400',
    bg: 'bg-rose-500',
    gradient: 'from-rose-500/20 to-transparent',
  },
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

  useEffect(() => {
    const resetHomeScroll = () => {
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };

    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.addEventListener('pageshow', resetHomeScroll);
    resetHomeScroll();

    const interval = setInterval(() => {
      setCurrentEventIndex((prev) => (prev + 1) % EVENTS.length);
    }, 2500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('pageshow', resetHomeScroll);
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  const activeEvent = EVENTS[currentEventIndex];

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
            Examples
          </Link>

          <Link
            href="/examples"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-pink-500/20 transition-all hover:scale-105 hover:bg-pink-600"
          >
            See Examples →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 px-6 pb-28 pt-16 lg:flex-row lg:pt-20">
        <div className="z-10 flex-1 text-left">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-400">
            <Sparkles size={14} />
            <span>Personalized Digital Surprises</span>
          </div>

          <h1 className="mb-6 text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Create a
            <br />
            <span className="text-pink-500">Personal Surprise</span>
            <br />
            They&apos;ll Remember
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-relaxed text-zinc-400">
            Make a digital birthday, holiday or just-because surprise with your own
            words, photos and music. Preview it first, then share by link or QR code.
            Plans start at ₹49 per year.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href="/create?occasion=birthday"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 font-black text-white shadow-xl shadow-pink-500/20 transition-all hover:scale-105 sm:w-auto"
            >
              Create Your Surprise
              <Gift size={18} />
            </Link>

            <Link
              href="/examples"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900 px-8 py-4 font-bold text-white transition-all hover:bg-zinc-800 sm:w-auto"
            >
              <Eye size={18} />
              Preview Examples
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6 border-t border-zinc-900 pt-10 sm:gap-8">
            <div>
              <p className="text-3xl font-black">7+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-zinc-500">
                Occasions
              </p>
            </div>

            <div>
              <p className="text-3xl font-black">QR</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-zinc-500">
                Easy Sharing
              </p>
            </div>

            <div>
              <p className="text-3xl font-black">₹49</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-zinc-500">
                Per Year
              </p>
            </div>
          </div>
        </div>

        {/* Phone Preview */}
        <div className="relative hidden w-full max-w-md flex-1 md:block">
          <div className="relative aspect-[9/17] overflow-hidden rounded-[3rem] border-8 border-zinc-800 bg-zinc-900 p-4 shadow-2xl transition-transform duration-700 hover:rotate-0 lg:rotate-[-3deg]">
            <div className="absolute left-1/2 top-0 z-20 h-6 w-1/3 -translate-x-1/2 rounded-b-xl bg-zinc-800" />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 p-6 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.name}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center"
                >
                  <span className="mb-6 text-7xl drop-shadow-2xl">
                    {activeEvent.icon}
                  </span>

                  <h2 className="mb-2 text-xl font-black uppercase tracking-widest">
                    Happy {activeEvent.name}
                  </h2>

                  <p className="text-xs italic text-zinc-500">
                    A magical surprise awaits inside...
                  </p>

                  <div
                    className={`mt-8 rounded-full px-6 py-2 text-xs font-bold uppercase tracking-wider ${activeEvent.bg}/20 ${activeEvent.color} animate-pulse`}
                  >
                    Tap to Open
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-pink-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-orange-500/20 blur-[100px]" />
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
              Explore the Experiences
            </h2>

            <p className="mx-auto max-w-2xl text-zinc-400">
              Explore birthday, Christmas, New Year and thoughtful invitation ideas. Open a sample or start creating with a free preview.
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

                <div className="relative z-10">
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${event.bg} text-2xl shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110`}
                  >
                    {event.icon}
                  </div>

                  <h3 className="mb-2 text-xl font-bold">
                    {event.name} Surprise
                  </h3>

                  <p className="mb-8 text-sm leading-relaxed text-zinc-400">
                    Discover a personalized digital surprise for celebrating
                    your special {event.name.toLowerCase()} moments.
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
                    Create This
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
