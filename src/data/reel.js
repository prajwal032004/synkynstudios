// Reel stills. `look` keys map to the gradient plates defined in plates.js —
// `ar` controls the masonry footprint (wide / tall / half).

export const reel = [
  { slate: 'SH 010', label: 'Period drama — set extension', ratio: '1:1', ar: 'wide', look: 'dusk', video: 'https://prajwalportfolio.pythonanywhere.com/uploads/20260618110912_101633-video-720.mp4' },
  { slate: 'SH 022', label: 'Motion poster', ratio: '4:5', ar: 'tall', look: 'volt', video: 'https://prajwalab.pythonanywhere.com/static/12330928-uhd_2160_3840_25fps.mp4' },
  { slate: 'SH 031', label: 'Automotive spot', ratio: '16:9', ar: 'half', look: 'tungsten', video: 'https://prajwalportfolio.pythonanywhere.com/uploads/20260618110912_101633-video-720.mp4' },
  { slate: 'SH 044', label: 'FMCG product film', ratio: '16:9', ar: 'half', look: 'silver', video: 'https://prajwalportfolio.pythonanywhere.com/uploads/20260618110912_101633-video-720.mp4' },
];

// Gradient "plates" that stand in for footage thumbnails.
export const plateLooks = {
  dusk: 'linear-gradient(115deg,#0B0903 0%,#2B2105 35%,#A88E00 78%,#F2D500 105%)',
  volt: 'linear-gradient(160deg,#0A0903 0%,#3B3300 45%,#F2D500 100%)',
  tungsten: 'linear-gradient(135deg,#0C0805 0%,#3A2206 50%,#E08A00 110%)',
  silver: 'linear-gradient(125deg,#0A0A0A 0%,#2E2D28 60%,#B9B5A4 130%)',
};

// "Why AI-native" value props. `head` carries one <b>-emphasised</b> phrase.
export const whyPoints = [
  {
    icon: 'clock',
    head: ['Days, ', 'not quarters'],
    body: "Concept-to-delivery timelines collapse. A campaign's worth of film can be looked, generated, and graded inside a single sprint.",
  },
  {
    icon: 'star',
    head: ['Impossible shots, ', 'shot anyway'],
    body: 'Period streets, destroyed cities, products in places no crane reaches — built with historical accuracy and physical plausibility.',
  },
  {
    icon: 'formats',
    head: ['One look, ', 'every format'],
    body: 'A single visual language deployed across film, social cutdowns, key art, and OOH — consistent down to the grain structure.',
  },
  {
    icon: 'iterate',
    head: ['Iterate ', 'like editors'],
    body: 'Change only what the note asks for. Structure-preserving revisions mean version 14 still matches version 3 where it should.',
  },
];
