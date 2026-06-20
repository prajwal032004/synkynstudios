// Centralised inline SVG icons. Each is a tiny stateless component that
// inherits color via `currentColor`, so the parent's CSS controls the stroke.
// Paths are lifted verbatim from the source design to preserve the exact look.

const stroke = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const strokeBold = { ...stroke, strokeWidth: 2 };

/* ---------- Capability icons (roadmap cards) ---------- */

function FilmIcon() {
  return (
    <svg {...stroke}>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 8h18M3 16h18M8 4v16M16 4v16" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg {...stroke}>
      <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1Z" />
      <path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" />
    </svg>
  );
}

function PosterIcon() {
  return (
    <svg {...stroke}>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <circle cx="12" cy="9" r="2.4" />
      <path d="M7 18c1.2-2.6 3-4 5-4s3.8 1.4 5 4" />
    </svg>
  );
}

function BoardsIcon() {
  return (
    <svg {...stroke}>
      <rect x="3" y="4" width="8" height="6" rx="1" />
      <rect x="13" y="4" width="8" height="6" rx="1" />
      <rect x="3" y="14" width="8" height="6" rx="1" />
      <rect x="13" y="14" width="8" height="6" rx="1" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg {...stroke}>
      <path d="M12 2 2 7l10 5 10-5-10-5Z" />
      <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
    </svg>
  );
}

function LookIcon() {
  return (
    <svg {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="8" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="9" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <path d="M12 21a3 3 0 0 0 0-6 2 2 0 0 1 0-4" />
    </svg>
  );
}

/* ---------- Why-point icons ---------- */

function ClockIcon() {
  return (
    <svg {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg {...stroke}>
      <path d="m12 3 2.1 4.6L19 8.3l-3.4 3.4.9 4.8L12 14.4 7.5 16.5l.9-4.8L5 8.3l4.9-.7L12 3Z" />
    </svg>
  );
}

function FormatsIcon() {
  return (
    <svg {...stroke}>
      <rect x="3" y="5" width="11" height="8" rx="1" />
      <rect x="16" y="5" width="5" height="14" rx="1" />
      <rect x="3" y="16" width="7" height="3" rx="1" />
    </svg>
  );
}

function IterateIcon() {
  return (
    <svg {...stroke}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <path d="M6 8.5v7M8.4 6.6c4 .4 7 1.6 7.2 5" />
    </svg>
  );
}

/* ---------- Shared UI icons ---------- */

export function ArrowIcon() {
  return (
    <svg {...strokeBold}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function EnvelopeIcon() {
  return (
    <svg {...strokeBold}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/* ---------- Registries for data-driven rendering ---------- */

const capabilityIcons = {
  film: FilmIcon,
  speaker: SpeakerIcon,
  poster: PosterIcon,
  boards: BoardsIcon,
  layers: LayersIcon,
  look: LookIcon,
};

const whyIcons = {
  clock: ClockIcon,
  star: StarIcon,
  formats: FormatsIcon,
  iterate: IterateIcon,
};

/** Render a capability icon by its `icon` key; falls back to FilmIcon. */
export function CapabilityIcon({ name }) {
  const Cmp = capabilityIcons[name] || FilmIcon;
  return <Cmp />;
}

/** Render a why-point icon by its `icon` key; falls back to ClockIcon. */
export function WhyIcon({ name }) {
  const Cmp = whyIcons[name] || ClockIcon;
  return <Cmp />;
}
