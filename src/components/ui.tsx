import React from 'react';
import {COLORS, FONT} from '../theme';

export const Kicker: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({
  children,
  color = COLORS.accent,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT,
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: 5,
      color,
      textTransform: 'uppercase',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{
  children: React.ReactNode;
  active?: boolean;
  color?: string;
  style?: React.CSSProperties;
}> = ({children, active = false, color = COLORS.accent, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 22px',
      borderRadius: 999,
      border: `1px solid ${active ? color : COLORS.border}`,
      background: active ? `${color}22` : 'rgba(255,255,255,0.03)',
      color: active ? color : COLORS.muted,
      fontFamily: FONT,
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: 1.5,
      ...style,
    }}
  >
    {children}
  </div>
);

export const SparkleIcon: React.FC<{size?: number; color?: string}> = ({size = 56, color = COLORS.accent}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 4c2.6 14.2 13.8 25.4 28 28-14.2 2.6-25.4 13.8-28 28-2.6-14.2-13.8-25.4-28-28C18.2 29.4 29.4 18.2 32 4Z"
      fill={color}
    />
    <circle cx="50" cy="14" r="5" fill="#fff" opacity="0.85" />
  </svg>
);

export const TerminalIcon: React.FC<{size?: number; color?: string}> = ({size = 44, color = COLORS.accent}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="3" y="7" width="42" height="34" rx="7" stroke={color} strokeWidth="3" />
    <path d="m12 19 6 5-6 5M23 30h12" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckIcon: React.FC<{size?: number; color?: string}> = ({size = 28, color = COLORS.success}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="m7 17 6 6L25 9" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const XIcon: React.FC<{size?: number; color?: string}> = ({size = 30, color = COLORS.danger}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M9 9l14 14M23 9 9 23" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
  </svg>
);

export const BookmarkIcon: React.FC<{size?: number; color?: string; filled?: boolean}> = ({
  size = 32,
  color = '#fff',
  filled = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M9 5h14a2 2 0 0 1 2 2v20l-9-6-9 6V7a2 2 0 0 1 2-2Z"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const FollowIcon: React.FC<{size?: number; color?: string}> = ({size = 32, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="13" cy="11" r="5" stroke={color} strokeWidth="2.6" />
    <path d="M4 26c0-4.4 4-7.5 9-7.5s9 3.1 9 7.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
    <path d="M25 9v8M21 13h8" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const ArrowIcon: React.FC<{size?: number; color?: string; style?: React.CSSProperties}> = ({
  size = 26,
  color = COLORS.dim,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={style}>
    <path d="M12 7l9 9-9 9" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Cursor: React.FC<{size?: number}> = ({size = 46}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M10 5l27 16-12 3-6 13L10 5Z"
      fill="#fff"
      stroke="#0b0b12"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const TypingDots: React.FC<{frame: number; color?: string}> = ({frame, color = COLORS.muted}) => (
  <div style={{display: 'flex', gap: 8}}>
    {[0, 1, 2].map((i) => {
      const o = 0.35 + 0.65 * Math.max(0, Math.sin((frame + i * 5) / 7));
      return <div key={i} style={{width: 12, height: 12, borderRadius: 99, background: color, opacity: o}} />;
    })}
  </div>
);
