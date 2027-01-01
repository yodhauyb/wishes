import Link from 'next/link';

type FeedbackContext = 'returning' | 'published' | 'trial-ended';

const copy: Record<FeedbackContext, { title: string; description: string }> = {
  returning: {
    title: 'Help us make WishMaker better',
    description: 'Tell us what worked, what was confusing, or what you would love to see next.',
  },
  published: {
    title: 'How was making your surprise?',
    description: 'Your honest feedback helps us make the next surprise even better.',
  },
  'trial-ended': {
    title: 'Not ready to upgrade?',
    description: 'Tell us what would make WishMaker more useful for you.',
  },
};

export function FeedbackPrompt({ context }: { context: FeedbackContext }) {
  const { title, description } = copy[context];
  return (
    <section aria-label="Optional feedback" className="rounded-2xl border border-pink-400/25 bg-[#201620] p-4 text-left text-[#fff8ed]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-bold text-pink-300">{title}</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-300">{description}</p>
          <p className="mt-1 text-xs text-zinc-400">Optional · Private feedback</p>
        </div>
        <Link href="/review" prefetch={false} target="_blank" rel="noopener noreferrer"
          className="shrink-0 self-start rounded-full border border-pink-400/40 px-4 py-2.5 text-center text-sm font-semibold text-pink-300 hover:bg-pink-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-400 sm:self-center"
          aria-label="Leave feedback (opens in a new tab)">
          Leave feedback ↗
        </Link>
      </div>
    </section>
  );
}
