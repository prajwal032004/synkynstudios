import { SITE } from './constants';

// Next.js Metadata object. Mirrors the original <head> exactly, expressed in
// the App Router's metadata API so Next emits canonical/OG/Twitter tags for us.
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: SITE.keywords,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: { telephone: false },
  alternates: {
    canonical: '/',
    languages: { en: '/', 'x-default': '/' },
  },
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
  openGraph: {
    type: 'website',
    url: SITE.url,
    title: SITE.title,
    description:
      "AI-native production house crafting films, ad campaigns, and cinematic worlds with generative tools and a filmmaker's eye.",
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      {
        url: `${SITE.url}/og-cover.jpg`,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — AI-Native Film & Ad Production`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE.twitter,
    creator: SITE.twitter,
    title: SITE.title,
    description: SITE.description,
    images: [`${SITE.url}/og-cover.jpg`],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    title: SITE.name,
    statusBarStyle: 'black-translucent',
  },
  category: 'technology',
};

// viewport is a separate export in the App Router (Next 14+/15).
export const viewport = {
  themeColor: SITE.themeColor,
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

// JSON-LD: Organization + WebSite graph. Injected as a <script> in layout.
export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/web-app-manifest-512x512.png`,
        email: SITE.email,
        foundingDate: '2024',
        knowsAbout: [
          'AI filmmaking',
          'Generative video',
          'Look development',
          'VFX',
          'Ad production',
        ],
        serviceType: 'AI-native film and advertising production',
        areaServed: 'Worldwide',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://instagram.com/synkyn',
          'https://linkedin.com/company/synkyn',
          'https://youtube.com/@synkyn',
          'https://x.com/synkyn',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        name: SITE.name,
        url: SITE.url,
        inLanguage: 'en',
        publisher: { '@id': `${SITE.url}/#organization` },
      },
    ],
  };
}
