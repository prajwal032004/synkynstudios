import { SITE } from '@/lib/constants';

/**
 * sitemap.xml generated at build time. Single canonical URL, matching the
 * original static sitemap.
 */
export default function sitemap() {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];
}
