/**
 * Central Motion & Igloo.inc Glacial Aesthetic Tuning Config
 * ----------------------------------------------------------
 * Crisp tactile easing: cubic-bezier(0.16, 1, 0.3, 1)
 * Cool atmospheric palette: #0E1116, #181D24, #9BA8B4, #B8C4CF, #F0F4F8
 */
export const IGLOO_EASE = [0.16, 1, 0.3, 1];

export const APPLE_SPRING = {
  duration: 0.6,
  ease: IGLOO_EASE,
};

export const DEPTH_REVEAL = {
  initial: { opacity: 0, y: 20, scale: 0.96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: '-32px' },
  transition: { duration: 0.65, ease: IGLOO_EASE },
};

export const MOTION_TUNING = {
  // 1. Low-Strain Muted Sage + Warm Charcoal/Slate Palette
  COLORS: {
    primaryBlue: '#4F6F60',
    darkAccentBlue: '#7FA391',
    iceWhite: '#E8E6E1',
    charcoal: '#12151A',
    glacialSlate: '#1C2128',
    warmBulb: '#D9A760',
    thermoCoral: '#D67878',
    statusGreen: '#6AB390',
  },

  // 2. Fast Minimal Preloader (< 1.5s)
  PRELOADER_DURATION_MS: 1150,

  // 3. Smooth Momentum Scroll (Lenis)
  LENIS_LERP: 0.085,

  // 4. Precision Reticle Cursor & Magnetic Pull
  CURSOR_RING_LERP: 0.2,
  MAGNETIC_RADIUS_PX: 64,
  MAGNETIC_STRENGTH: 0.22,

  // 5. Tactile Card Tilt & Count-Up
  CARD_MAX_TILT_DEG: 4.5,
  COUNT_UP_DURATION_MS: 750,

  // 6. WebGL 3D Crystalline Scene & Ambient Background
  MAX_DPR: 2,
  PARTICLE_COUNT_DESKTOP: 160,
  PARTICLE_COUNT_MOBILE: 40,
  PHYSICS_REPULSION_FORCE: 7.0,
  PHYSICS_SPRING_RETURN: 3.0,
  BLOOM_HALO_OPACITY: 0.16,
};

export const scrollTelemetry = {
  velocity: 0,
  progress: 0,
};
