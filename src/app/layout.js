import { Archivo, Spline_Sans, IBM_Plex_Mono } from 'next/font/google';
import { metadata as siteMetadata, viewport as siteViewport, structuredData } from '@/lib/seo';
import { Shell } from '@/components/layout/Shell';
import '@/styles/globals.css';

// Self-hosted via next/font — no external requests at runtime, no FOUT, and
// the family is exposed as a CSS variable consumed by globals.css tokens.
const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-archivo',
  display: 'swap',
});

const spline = Spline_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-spline',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spline.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Organization + WebSite structured data. */}
        <script
          type="application/ld+json"
          // Controlled, static JSON — safe to inject.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla, Grammarly)
          inject attributes like `cz-shortcut-listen` onto <body> before React
          hydrates. Suppressing here ignores those extension-only mismatches; it
          does NOT hide real mismatches inside your components. */}
      <body suppressHydrationWarning>
        <a href="#capabilities" className="sr-only">
          Skip to content
        </a>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}