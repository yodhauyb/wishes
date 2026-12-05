import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | WishMaker',
  description:
    'Learn how WishMaker handles account information, personal data, and privacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-16 text-white">
      <article className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold">
          Privacy Policy
        </h1>

        <p className="mb-6 text-sm text-zinc-400">
          Last updated: October 13, 2026
        </p>

        <p className="mb-8 leading-7 text-zinc-300">
          WishMaker provides a digital platform for creating
          personalized surprises and generating QR codes.
          This policy explains how information may be handled
          when you use our website.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          1. Information We Collect
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          When you sign in using Google, we may receive basic
          account information such as your name, email address,
          and profile information permitted by your Google
          sign-in permissions. We may also process information
          you submit while creating a surprise and information
          required to manage your subscription.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          2. How We Use Information
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Information may be used to provide the service,
          manage accounts and subscriptions, generate and
          display surprises, provide customer support, and
          maintain website security.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          3. Payments
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Payments are processed through the payment provider
          presented during checkout. Payment information is
          handled according to the provider&apos;s applicable
          privacy and security practices.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          4. Data Security and Retention
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          We take reasonable measures to protect information.
          Information is retained for as long as necessary for
          the purposes described in this policy, subject to
          applicable legal requirements.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          5. Your Choices
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          You may contact us with questions or requests
          regarding your personal information. Requests will
          be handled in accordance with applicable law.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          6. Contact Us
        </h2>

        <p className="leading-7 text-zinc-300">
          Email:{' '}
          <a
            className="text-pink-400 underline"
            href="mailto:krishnapathak20305@gmail.com"
          >
            krishnapathak20305@gmail.com
          </a>
        </p>
      </article>
    </main>
  );
}