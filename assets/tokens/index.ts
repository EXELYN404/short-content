/**
 * Single source of truth for the EXELYN asset library.
 * Every component reads colors, blur, radius, spacing, type, motion and audio
 * levels from here. Re-theming = editing this file only.
 *
 * Style: Dark Glassmorphism x Monochrome Tech Minimalism.
 * Grayscale only. Meaning is carried by brightness, line style and icon shape.
 */

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  safe: {top: 170, bottom: 210, side: 72},
} as const;

export const COLOR = {
  bgDeep: '#050505',
  bg: '#080809',
  bgLift: '#0B0B0C',
  white: '#FFFFFF',
  black: '#000000',

  text: 'rgba(255,255,255,0.95)',
  textSoft: 'rgba(255,255,255,0.62)',
  textDim: 'rgba(255,255,255,0.55)',
  textMuted: 'rgba(255,255,255,0.25)',

  stroke: 'rgba(255,255,255,0.14)',
  strokeStrong: 'rgba(255,255,255,0.22)',
  strokeFaint: 'rgba(255,255,255,0.08)',

  glassFill: 'rgba(255,255,255,0.06)',
  glassFillSoft: 'rgba(255,255,255,0.04)',
  glassFillStrong: 'rgba(255,255,255,0.09)',
  glassInner: 'rgba(255,255,255,0.10)',
  specular: 'rgba(255,255,255,0.34)',

  glow: 'rgba(255,255,255,0.38)',
  glowSoft: 'rgba(255,255,255,0.18)',
  shadow: 'rgba(0,0,0,0.60)',
  scrim: 'rgba(0,0,0,0.55)',
} as const;

export const BLUR = {glassSoft: 12, glass: 24, glassStrong: 30, glow: 64, text: 8} as const;

export const RADIUS = {xs: 10, sm: 14, md: 20, lg: 26, xl: 32, pill: 999} as const;

export const SPACE = {xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64, huge: 96} as const;

export const FONT_FAMILY = {
  display: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
  body: '"Inter", "Plus Jakarta Sans", system-ui, sans-serif',
  mono: '"JetBrains Mono", "SFMono-Regular", ui-monospace, monospace',
} as const;

export const TYPE = {
  hero: {size: 116, weight: 800, tracking: '-0.045em', leading: 0.94, family: FONT_FAMILY.display},
  headline: {size: 86, weight: 800, tracking: '-0.035em', leading: 1.0, family: FONT_FAMILY.display},
  title: {size: 60, weight: 700, tracking: '-0.025em', leading: 1.08, family: FONT_FAMILY.display},
  subtitle: {size: 44, weight: 600, tracking: '-0.015em', leading: 1.2, family: FONT_FAMILY.body},
  body: {size: 34, weight: 400, tracking: '-0.005em', leading: 1.45, family: FONT_FAMILY.body},
  bodyStrong: {size: 34, weight: 600, tracking: '-0.005em', leading: 1.4, family: FONT_FAMILY.body},
  small: {size: 26, weight: 500, tracking: '0em', leading: 1.4, family: FONT_FAMILY.body},
  label: {size: 22, weight: 600, tracking: '0.16em', leading: 1.2, family: FONT_FAMILY.body},
  micro: {size: 18, weight: 500, tracking: '0.08em', leading: 1.3, family: FONT_FAMILY.body},
  code: {size: 26, weight: 400, tracking: '0em', leading: 1.5, family: FONT_FAMILY.mono},
  codeSmall: {size: 21, weight: 400, tracking: '0em', leading: 1.5, family: FONT_FAMILY.mono},
} as const;

export const DURATION = {
  instant: 0.12,
  fast: 0.26,
  base: 0.45,
  slow: 0.75,
  slower: 1.1,
  idle: 4,
} as const;

export const EASE = {
  out: 'cubic-bezier(0.16, 1, 0.30, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  in: 'cubic-bezier(0.55, 0, 1, 0.45)',
  linear: 'linear',
} as const;

export const SPRING = {
  snappy: {damping: 20, mass: 0.6, stiffness: 180},
  smooth: {damping: 18, mass: 0.8, stiffness: 120},
  soft: {damping: 24, mass: 1, stiffness: 80},
  bouncy: {damping: 12, mass: 0.7, stiffness: 170},
} as const;

export const CAMERA = {
  maxScale: 1.10,
  minScale: 1.0,
  handheldDeg: 0.4,
  parallax: {background: 0.3, diagram: 1.0, text: 1.15},
} as const;

export const AUDIO = {
  sampleRate: 48000,
  channels: 2,
  bitrate: '192k',
  targetLufs: -14,
  truePeakDbtp: -1,
  levelsDb: {
    whoosh: -14,
    pop: -18,
    tick: -18,
    thud: -10,
    riser: -16,
    ui: -20,
    chime: -17,
    impact: -12,
    ambient: -24,
    bgm: -22,
  },
  duck: {depthDb: 7.5, attack: 0.08, release: 0.3, thresholdDb: -28},
  reverb: {roomMs: 380, mix: 0.16},
} as const;

export const GLASS = {
  blur: BLUR.glass,
  fill: COLOR.glassFill,
  border: `1px solid ${COLOR.stroke}`,
  specular: `linear-gradient(135deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.05) 26%, rgba(255,255,255,0) 52%)`,
  innerShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), inset 0 -18px 40px rgba(0,0,0,0.28)',
  outerShadow: '0 24px 70px rgba(0,0,0,0.55)',
} as const;

export const TOKENS = {CANVAS, COLOR, BLUR, RADIUS, SPACE, TYPE, FONT_FAMILY, DURATION, EASE, SPRING, CAMERA, AUDIO, GLASS} as const;

export type Tokens = typeof TOKENS;
export type TypeToken = keyof typeof TYPE;
