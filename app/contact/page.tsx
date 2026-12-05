import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us | WishMaker',
  description:
    'Contact WishMaker for subscription, payment, account, and technical support.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-16 text-white">
      <section className="mx-auto max-w-3xl">

        <Link
          href="/"
          className="mb-8 inline-block text-sm text-pink-400 hover:text-pink-300"
        >
          ← Back to WishMaker
        </Link>

        <h1 className="mb-4 text-4xl font-bold">
          Contact Us
        </h1>

        <p className="mb-10 leading-7 text-zinc-400">
          Have a question about your subscription, digital
          surprises, or a payment? We are here to help.
          Contact us using the details below.
        </p>

        <div className="space-y-6 rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <div>
            <h2 className="mb-2 text-lg font-semibold">
              Customer Support Email
            </h2>

            <a
              href="mailto:krishnapathak20305@gmail.com"
              className="break-all text-pink-400 hover:text-pink-300"
            >
              krishnapathak20305@gmail.com
            </a>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold">
              Phone Support
            </h2>

            <a
              href="tel:+917579567142"
              className="text-pink-400 hover:text-pink-300"
            >
              +91 75795 67142
            </a>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold">
              What Can We Help With?
            </h2>

            <ul className="list-inside list-disc space-y-2 text-zinc-300">
              <li>Subscription and account questions</li>
              <li>Payment-related issues</li>
              <li>QR code and surprise creation problems</li>
              <li>Technical support</li>
            </ul>
          </div>

        </div>

        <p className="mt-8 text-sm leading-6 text-zinc-500">
          When contacting support about a payment, include
          your registered email and payment reference.
          Never share your password or OTP.
        </p>

      </section>
    </main>
  );
}