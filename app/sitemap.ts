import type { MetadataRoute } from 'next';
import { WISH_PAGES } from '@/lib/wishes-data';

const BASE = 'https://www.wishmaker.sbs';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/create',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/refund-policy',
    '/christmas',
    '/new-year',
    '/wishes',
    '/examples',
    '/ask-someone-out',
  ] as const;

  return [
    ...pages.map((path) => ({
      url: `${BASE}${path}`,
      changeFrequency: path === '' || path === '/wishes' ? 'weekly' as const : 'monthly' as const,
      priority: path === '' ? 1 : path === '/wishes' ? 0.9 : 0.7,
    })),
    ...WISH_PAGES.map((page) => ({
      url: `${BASE}/wishes/${page.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
