// Centralised constants. Anything that might change per-deploy (asset URLs,
// contact details, breakpoints) lives here so it is changed in exactly one place.

export const SITE = {
  name: 'SynKyn Studios',
  shortName: 'SynKyn',
  title: 'SynKyn Studios — AI-Native Film & Ad Production House',
  description:
    "SynKyn Studios is an AI-native production house crafting films, ad campaigns, and cinematic worlds with generative tools and a filmmaker's eye. From look development to graded delivery.",
  url: 'https://synkyn.studio',
  email: 'hello@synkyn.studio',
  locale: 'en_US',
  themeColor: '#070707',
  twitter: '@synkyn',
  instagram: 'https://instagram.com/',
  keywords: [
    'AI production house',
    'AI filmmaking',
    'generative AI films',
    'AI ad campaigns',
    'cinematic AI',
    'AI video production',
    'look development',
    'AI VFX',
    'SynKyn Studios',
    'AI-native production',
  ],
};

// Remote hero footage. Desktop is anamorphic (2.39:1); mobile is vertical.
export const VIDEO = {
  desktop: 'https://websitemain-tau.vercel.app/videos/herovideo.mp4',
  mobile:
    'https://prajwalportfolio.pythonanywhere.com/uploads/20260618110912_101633-video-720.mp4',
};

// Single source of truth for the mobile breakpoint used by the hero swap and
// the canvas particle budget. Matches the original site's 768px cutoff.
export const BREAKPOINT = {
  mobile: 768,
  nav: 680,
};

// Roadmap SVG path geometry (viewBox 0 0 100 100, non-uniform scale).
export const ROADMAP_PATH = {
  desktop:
    'M 50,0 C 58,10 58,20 50,33 C 42,46 42,56 50,66 C 58,76 58,86 50,100',
  mobile: 'M 8,0 L 8,100',
};

// Nav links. Hash targets scroll within the page; About is a separate route
// in the original — kept as an anchor so the single-page build stays valid.
export const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Reel', href: '#reel' },
];

// Typing-prompt cycle shown in the desktop hero's bottom bar.
export const HERO_PROMPTS = [
  'anamorphic dusk skyline, volumetric haze, 2.39:1, graded volt & ink',
  'macro product shot, liquid splash, 180fps feel, tungsten key, silver rim',
  'motion poster, one-sheet composition, controlled palette, print-grade detail',
  'period street, set extension, historically accurate, physically plausible light',
];
