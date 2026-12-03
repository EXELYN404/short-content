export const COLORS = {
  bg: '#040406',
  ink: '#f7f9ff',
  muted: 'rgba(235, 240, 255, 0.62)',
  dim: 'rgba(235, 240, 255, 0.36)',
  accent: '#7dd3fc',
  amber: '#fbbf24',
  accentDeep: '#38bdf8',
  violet: '#a78bfa',
  success: '#34d399',
  danger: '#fb7185',
  glass: 'rgba(255, 255, 255, 0.03)',
  glassStrong: 'rgba(255, 255, 255, 0.06)',
  border: 'rgba(255, 255, 255, 0.14)',
  borderStrong: 'rgba(255, 255, 255, 0.22)',
};

export const FONT = "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
export const FONT_BODY = "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif";

export const glassStyle: React.CSSProperties = {
  background: COLORS.glass,
  border: `1px solid ${COLORS.border}`,
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  boxShadow: '0 24px 80px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.06)',
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
