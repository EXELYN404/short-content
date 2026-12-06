import {GLASS, PALETTE, STYLE, TYPOGRAPHY} from './style/darkGlassMono';

export {STYLE};

export const COLORS = {
  bg: PALETTE.bg,
  bgElevated: PALETTE.bgElevated,
  surface: PALETTE.surface,
  surfaceStrong: PALETTE.surfaceStrong,
  ink: PALETTE.ink,
  muted: PALETTE.muted,
  dim: PALETTE.dim,
  line: PALETTE.line,
  lineStrong: PALETTE.lineStrong,
  accent: PALETTE.accent,
  accentDeep: PALETTE.accentDeep,
  glow: PALETTE.glow,
  amber: PALETTE.warning,
  violet: PALETTE.violet,
  success: PALETTE.success,
  danger: PALETTE.danger,
  glass: PALETTE.glass,
  glassStrong: PALETTE.glassStrong,
  border: PALETTE.border,
  borderStrong: PALETTE.borderStrong,
};

export const FONT = TYPOGRAPHY.display;
export const FONT_BODY = TYPOGRAPHY.body;
export const FONT_MONO = TYPOGRAPHY.mono;

export const glassStyle: React.CSSProperties = {
  background: GLASS.background,
  border: GLASS.border,
  backdropFilter: GLASS.backdropFilter,
  WebkitBackdropFilter: GLASS.backdropFilter,
  boxShadow: GLASS.boxShadow,
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
