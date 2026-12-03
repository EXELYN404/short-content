import React from 'react';
import {COLORS, STYLE, glassStyle} from '../theme';
import {LightSweep} from './LightSweep';

type GlassCardProps = {
  children: React.ReactNode;
  style?: React.CSSProperties;
  glow?: string;
  intensity?: number;
  sweep?: boolean;
  sweepDelay?: number;
};

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  glow = COLORS.accent,
  intensity = 0.28,
  sweep = false,
  sweepDelay = 8,
}) => (
  <div
    style={{
      ...glassStyle,
      borderRadius: STYLE.radii.card,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(120% 90% at 18% 0%, ${glow}${Math.round(intensity * 255)
          .toString(16)
          .padStart(2, '0')}, transparent 62%)`,
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(90% 70% at 0% 0%, rgba(255,255,255,0.12), transparent 46%)',
        pointerEvents: 'none',
      }}
    />
    {sweep ? <LightSweep delay={sweepDelay} /> : null}
    <div style={{position: 'relative', height: '100%'}}>{children}</div>
  </div>
);
