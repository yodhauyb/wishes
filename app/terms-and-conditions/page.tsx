import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions | WishMaker',
  description:
    'Read the terms and conditions for using WishMaker digital surprise services and annual subscriptions.',
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-16 text-white">
      <article className="mx-auto max-w-3xl">

        <Link
          href="/"
          className="mb-8 inline-block text-sm text-pink-400 hover:text-pink-300"
        >
          ← Back to WishMaker
        </Link>

        <h1 className="mb-4 text-4xl font-bold">
          Terms & Conditions
        </h1>

        <p className="mb-8 text-sm text-zinc-400">
          Last updated: October 13, 2026
        </p>

        <p className="mb-8 leading-7 text-zinc-300">
          Welcome to WishMaker. These Terms & Conditions explain
          the rules for accessing and using our website and digital
          surprise creation services. By using WishMaker, you agree
          to these terms.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          1. Our Service
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          WishMaker allows users to create personalized digital
          surprises for occasions such as birthdays, anniversaries,
          and other special moments. Available features may include
          personalized content and downloadable QR codes.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          2. Account and Login
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Users sign in using Google Sign-In. You are responsible
          for using your account appropriately and keeping access
          to your account secure.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          3. Annual Subscription
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          The annual subscription is priced at ₹49 for one year.
          An active subscription allows users to create unlimited
          digital surprises, subject to reasonable technical
          limitations and applicable law.
        </p>

        <p className="mb-6 leading-7 text-zinc-300">
          The subscription does not automatically renew. After
          the subscription period expires, users must purchase
          another subscription to continue accessing subscription
          features.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          4. QR Codes and Digital Surprises
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Users may download QR codes generated through the
          service. Downloading a QR code does not by itself
          guarantee that the linked surprise will remain available
          forever. Availability depends on the continued operation
          of the service and the availability of the linked content.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          5. User Responsibilities
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          You must have the necessary rights or permissions to
          upload or share any photos, messages, music, or other
          content. Do not use WishMaker to distribute unlawful,
          harmful, or infringing material.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          6. Payments and Refunds
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Subscription payments are subject to the information
          presented during checkout and our Refund & Cancellation
          Policy. Any non-cancellation or refund restrictions
          remain subject to applicable consumer protection laws.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          7. Service Availability
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          We aim to keep WishMaker available and functioning
          properly, but uninterrupted access cannot be guaranteed.
          We may perform maintenance or make changes to the service.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          8. Contact
        </h2>

        <p className="leading-7 text-zinc-300">
          For questions about these terms, email us at{' '}
          <a
            href="mailto:krishnapathak20305@gmail.com"
            className="text-pink-400 underline"
          >
            krishnapathak20305@gmail.com
          </a>.
        </p>

      </article>
    </main>
  );
}