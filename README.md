# SynKyn Studios — Next.js Rebuild

A production-grade **Next.js 15 (App Router, JavaScript)** rebuild of the SynKyn
Studios single-page marketing site — an AI-native film & ad production house.
The original 1 MB static HTML file has been re-engineered into a clean,
component-based application with CSS Modules, GSAP/rAF-driven animation,
Lenis smooth scroll, full SEO metadata, accessibility, and robust error
handling — while staying **visually faithful** to the original.

## Quick start

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint (next/core-web-vitals)
```

Requires Node.js 18.18+ (Next.js 15).

## What's inside

- **Cinematic desktop hero** — a framed, chromed "player" in a tall sticky
  scroll region that tilts toward the cursor, then zooms on scroll until its
  sides meet the viewport edges and holds (never fullscreen). Inner layers
  parallax for depth. A live 24 fps timecode and a typing prompt line complete
  the camera feel.
- **Dedicated mobile hero** — a fullscreen vertical video with the navbar kept
  visible above it.
- **Intro loader** — animated progress counter, then a FLIP hand-off where the
  loader logo flies to the navbar logo before the panels split open.
- **Scroll-driven capabilities roadmap** — a lit SVG path draws as you scroll,
  a glowing dot rides it, and each capability card lights up in turn.
- **3D-tilt team cards**, **masonry reel**, **why grid**, **contact panel**.
- **Atmosphere** — drifting particle canvas, cursor sparks, animated film grain,
  and a vignette. Shared between the loader and the persistent background via a
  single rAF loop.

## Architecture

```
src/
  app/            App Router: layout, page, error/global-error/not-found,
                  sitemap, robots
  components/
    layout/       Shell (client orchestrator), Navbar, Footer, Loader
    hero/         HeroDesktop, HeroMobile
    sections/     CapabilitiesRoadmap, TeamSection/TeamCard, ReelSection,
                  WhySection, ContactSection
    atmosphere/   Atmosphere (canvas + grain + vignette)
    ui/           Button, Eyebrow, Icons, ErrorBoundary
  hooks/          Animation/behaviour engines (see below)
  lib/            math helpers, constants, SEO metadata + JSON-LD
  data/           capabilities, team, reel/why content
  styles/         global tokens + resets
public/           logo, favicons, web app manifest
```

Each component pairs a `.jsx` with a co-located `.module.css`. Design tokens
(the `--ink`/`--bone`/`--volt` palette, type families, easings) live in
`src/styles/globals.css` and are reused everywhere.

### Hooks (the animation layer)

| Hook | Responsibility |
| --- | --- |
| `useHeroZoom` | Desktop hero: scroll-zoom-to-edges, cursor tilt, layer parallax |
| `useRoadmap` | Capabilities path draw, dot tracking, node activation |
| `useNavScroll` | Navbar hide-on-down / shrink-on-up |
| `useTeamTilt` | Per-card 3D tilt + glare |
| `useAtmosphereCanvas` | Particle field + cursor sparks (fx + loader) |
| `useLoader` | Progress counter + FLIP logo hand-off |
| `useLenis` | Smooth scroll (exposes `window.__lenis`) |
| `useTypingPrompt`, `useTimecode` | Hero text engines |
| `useVideoAutoplay` | Pause/resume hero video off-screen |
| `useIntersectionReveal`, `useReducedMotion`, `useMediaQuery` | Utilities |

## Performance & resilience

- **GPU-only transforms** — every engine writes `transform`/`opacity` and runs a
  single throttled `requestAnimationFrame` loop, started/stopped via
  IntersectionObserver where relevant.
- **`prefers-reduced-motion`** — fully honoured: the loader is skipped, the hero
  collapses to a static panel, the grain/particles are disabled, and all
  reveals show immediately.
- **Robust error handling** — `app/error.js`, `app/global-error.js`, and
  `app/not-found.js` provide on-brand recovery screens; every decorative island
  (loader, atmosphere, hero) is wrapped in an `ErrorBoundary`; and every browser
  API (canvas context, `IntersectionObserver`, `matchMedia`, `video.play()`,
  `getBoundingClientRect`, `getTotalLength`) is feature-guarded and `try/catch`-ed
  so a cosmetic failure can never blank the page.
- **`next/font`** self-hosts Archivo / Spline Sans / IBM Plex Mono (no runtime
  font requests, no FOUT).
- **`next/image`** for the logo/portraits; remote hero videos are allow-listed
  in `next.config.mjs`.
- **`content-visibility`** defers below-the-fold paint cost.

## SEO

Full metadata (canonical, hreflang, Open Graph, Twitter), `theme-color`,
Apple web-app tags, JSON-LD (`Organization` + `WebSite`), a generated
`sitemap.xml` and `robots.txt`, and a PWA web app manifest — all driven from
`src/lib/seo.js` and `src/lib/constants.js`.

## Notes

- Team portraits and reel plates use the studio logo / gradient placeholders, as
  in the original. Swap `photo` in `src/data/team.js` and the `look` gradients in
  `src/data/reel.js` for real assets.
- The desktop hero video and mobile hero video are loaded from the original
  remote URLs; update them in `src/lib/constants.js`.
