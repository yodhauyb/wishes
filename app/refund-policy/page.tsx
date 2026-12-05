import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | WishMaker',
  description:
    'Read WishMaker subscription, cancellation, and refund terms for the annual digital surprise service.',
};

export default function RefundPolicyPage() {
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
          Refund & Cancellation Policy
        </h1>

        <p className="mb-8 text-sm text-zinc-400">
          Last updated: October 13, 2026
        </p>

        <p className="mb-8 leading-7 text-zinc-300">
          This policy explains the subscription payment,
          renewal, cancellation, and refund terms for WishMaker.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          1. Subscription Price and Duration
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          WishMaker offers an annual subscription priced at ₹49
          for one year. The subscription provides access to the
          eligible surprise creation features described on our
          website.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          2. Automatic Renewal
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Subscriptions do not renew automatically. After the
          subscription expires, users must manually purchase
          another subscription to continue using subscription
          features.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          3. Cancellation
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Subscription purchases cannot ordinarily be cancelled
          after successful activation. However, this policy does
          not remove any cancellation or other rights that may
          apply under applicable law.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          4. Refunds
        </h2>

        <p className="mb-6 leading-7 text-zinc-300">
          Subscription fees are generally non-refundable once
          the service has been activated. If you are charged
          more than once for the same purchase, your payment
          succeeds but access is not provided, or another
          payment-related issue occurs, please contact our
          support team for review.
        </p>

        <p className="mb-6 leading-7 text-zinc-300">
          Refund requests will be assessed according to the
          circumstances, applicable law, and payment provider
          requirements. Nothing in this policy excludes any
          refund entitlement required by law.
        </p>

        <h2 className="mb-3 text-xl font-semibold">
          5. How to Contact Us
        </h2>

        <p className="mb-3 leading-7 text-zinc-300">
          For payment problems or refund requests, contact:
        </p>

        <p className="mb-2 text-zinc-300">
          Email:{' '}
          <a
            href="mailto:krishnapathak20305@gmail.com"
            className="text-pink-400 underline"
          >
            krishnapathak20305@gmail.com
          </a>
        </p>

        <p className="mb-8 text-zinc-300">
          Phone: 7579567142
        </p>

        <p className="leading-7 text-zinc-400">
          Please include your registered email address and
          payment reference when contacting support. Never
          share your password, OTP, or full payment credentials.
        </p>

      </article>
    </main>
  );
}