import { SITE } from '@/lib/constants';

/**
 * robots.txt: allow everything, point crawlers at the sitemap.
 */
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
