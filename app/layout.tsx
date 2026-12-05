import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.wishmaker.sbs'),

  title: {
    default: 'WishMaker - Create Personal Digital Surprises',
    template: '%s | WishMaker',
  },

  description:
    'Create personalized digital surprises for birthdays, anniversaries, Christmas, New Year and thoughtful invitations. Add a message, photos and music, then share by link or QR code.',

  applicationName: 'WishMaker',

  keywords: [
    'WishMaker',
    'digital birthday gifts',
    'digital birthday wishes online',
    'birthday surprise with QR code',
    'QR code birthday gift',
    'personalized birthday surprise',
    'anniversary gift with QR code',
    'digital anniversary gifts',
    'personalized Christmas wishes',
    'digital New Year wishes',
    'custom song greeting card',
    'personalized musical wishes',
    'online digital gifts India',
    'online Diwali wishes',
    'digital Diwali gifts',
    'personalized QR code gifts',
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'WishMaker | Personal Digital Surprises',
    description:
      'Create a personalized birthday, holiday or thoughtful invitation with a message, photos, music and a shareable QR code.',
    url: 'https://www.wishmaker.sbs/',
    siteName: 'WishMaker',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'WishMaker - a gift they open on their phone',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'WishMaker | Personal Digital Surprises',
    description: 'Personalized celebrations and thoughtful invitations with messages, photos, music and QR sharing.',
    images: ['/og.png'],
  },

  other: {
    // Pinterest website claim (Settings > Claimed accounts).
    'p:domain_verify': '11c8fd8956345c1bda1c98d6a23a1062',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.wishmaker.sbs/#website',
        name: 'WishMaker',
        url: 'https://www.wishmaker.sbs/',
        description:
          'Personalized digital celebrations and invitations with your message, photos, music and a shareable QR code.',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebApplication',
        '@id': 'https://www.wishmaker.sbs/#webapplication',
        name: 'WishMaker',
        url: 'https://www.wishmaker.sbs/',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires HTML5',
        description:
          'Create a personalized birthday surprise with your message, photos, music and QR code sharing.',
        offers: {
          '@type': 'Offer',
          price: '49',
          priceCurrency: 'INR',
          url: 'https://www.wishmaker.sbs/',
        },
      },
    ],
  };

  return (
    <html lang="en-IN" className={`${inter.className} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>

      <body className="min-h-full flex flex-col">
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-9NQKY0SM0Z"
        />

        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9NQKY0SM0Z');
            `,
          }}
        />

        {children}
      </body>
    </html>
  );
}
