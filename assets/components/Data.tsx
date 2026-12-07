import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BLUR, COLOR, FONT_FAMILY, GLASS, RADIUS, SPACE} from '../tokens';
import {easeOut, idle, usePhase} from '../tokens/motion';
import {Specular} from './Glass';

export const Counter: React.FC<{
  value: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  startAt?: number;
  durationSeconds?: number;
  size?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({value, from = 0, decimals = 0, prefix = '', suffix = '', startAt = 0, durationSeconds = 1.1, size = 120, weight = 800, color = COLOR.white, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = interpolate(frame, [startAt, startAt + durationSeconds * fps], [from, value], {
    easing: easeOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <span
      style={{
        fontFamily: FONT_FAMILY.display,
        fontSize: size,
        fontWeight: weight,
        letterSpacing: '-0.04em',
        color,
        fontVariantNumeric: 'tabular-nums',
        lineHeight: 1,
        textShadow: `0 0 40px ${COLOR.glowSoft}`,
        ...style,
      }}
    >
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const StatCard: React.FC<{
  label: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delta?: string;
  width?: number;
  enterAt?: number;
  exitAt?: number;
}> = ({label, value, decimals = 0, prefix = '', suffix = '', delta, width = 380, enterAt, exitAt}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 24});
  return (
    <div
      style={{
        width,
        padding: SPACE.lg,
        borderRadius: RADIUS.lg,
        background: COLOR.glassFillSoft,
        border: `1px solid ${COLOR.stroke}`,
        backdropFilter: `blur(${BLUR.glass}px)`,
        WebkitBackdropFilter: `blur(${BLUR.glass}px)`,
        boxShadow: `${GLASS.innerShadow}, ${GLASS.outerShadow}`,
        position: 'relative',
        overflow: 'hidden',
        opacity: phase.opacity,
        transform: `translateY(${phase.y + idle(frame, 2.5, 0.02)}px) scale(${phase.scale})`,
      }}
    >
      <Specular radius={RADIUS.lg} />
      <div style={{position: 'relative', fontFamily: FONT_FAMILY.body, fontSize: 22, letterSpacing: '0.14em', textTransform: 'uppercase', color: COLOR.textSoft}}>{label}</div>
      <div style={{position: 'relative', display: 'flex', alignItems: 'baseline', gap: SPACE.xs, marginTop: SPACE.xs}}>
        <Counter value={value} decimals={decimals} prefix={prefix} suffix={suffix} startAt={(enterAt ?? 0) + 6} size={72} />
        {delta ? <span style={{fontFamily: FONT_FAMILY.mono, fontSize: 22, color: COLOR.textDim}}>{delta}</span> : null}
      </div>
    </div>
  );
};

export const StatusBadge: React.FC<{label?: 'NEW' | 'BETA' | 'PRO' | string; enterAt?: number}> = ({label = 'NEW', enterAt}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, enterY: 8, enterScale: 0.8});
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.18);
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '7px 14px',
        borderRadius: RADIUS.pill,
        border: `1px solid ${COLOR.strokeStrong}`,
        background: COLOR.glassFill,
        color: COLOR.white,
        fontFamily: FONT_FAMILY.body,
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: '0.18em',
        opacity: phase.opacity,
        transform: `translateY(${phase.y}px) scale(${phase.scale})`,
        boxShadow: `0 0 ${14 + pulse * 14}px ${COLOR.glowSoft}`,
      }}
    >
      <span style={{width: 7, height: 7, borderRadius: 999, background: COLOR.white, opacity: 0.5 + pulse * 0.5}} />
      {label}
    </span>
  );
};

export const Loader: React.FC<{variant?: 'ring' | 'dots' | 'bars'; size?: number; label?: string}> = ({variant = 'ring', size = 64, label}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rot = (frame / fps) * 300;
  const content =
    variant === 'ring' ? (
      <svg width={size} height={size} viewBox="0 0 64 64" style={{transform: `rotate(${rot}deg)`}}>
        <circle cx={32} cy={32} r={26} fill="none" stroke={COLOR.strokeFaint} strokeWidth={4} />
        <circle cx={32} cy={32} r={26} fill="none" stroke={COLOR.white} strokeWidth={4} strokeLinecap="round" strokeDasharray={40} strokeDashoffset={0} />
      </svg>
    ) : variant === 'dots' ? (
      <div style={{display: 'flex', gap: 10, alignItems: 'center', height: size}}>
        {[0, 1, 2].map((i) => {
          const t = (frame * 0.12 + i * 0.28) % 1;
          const scale = 0.6 + 0.4 * Math.sin(t * Math.PI);
          return <span key={i} style={{width: size * 0.22, height: size * 0.22, borderRadius: 999, background: COLOR.white, opacity: 0.35 + scale * 0.6, transform: `scale(${scale})`}} />;
        })}
      </div>
    ) : (
      <div style={{display: 'flex', gap: 7, alignItems: 'flex-end', height: size}}>
        {[0, 1, 2, 3].map((i) => {
          const h = 0.3 + 0.7 * Math.abs(Math.sin(frame * 0.12 + i * 0.7));
          return <span key={i} style={{width: size * 0.16, height: size * h, borderRadius: 6, background: COLOR.white, opacity: 0.45 + h * 0.5}} />;
        })}
      </div>
    );
  return (
    <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: SPACE.sm}}>
      {content}
      {label ? <span style={{fontFamily: FONT_FAMILY.mono, fontSize: 20, color: COLOR.textSoft}}>{label}</span> : null}
    </div>
  );
};

export const Skeleton: React.FC<{width?: number | string; height?: number; lines?: number; enterAt?: number}> = ({width = '100%', height = 28, lines = 3, enterAt}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, enterY: 10});
  const sweep = ((frame * 3) % 160) - 30;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, width, opacity: phase.opacity, transform: `translateY(${phase.y}px)`}}>
      {Array.from({length: lines}).map((_, i) => (
        <div
          key={i}
          style={{
            height,
            width: i === lines - 1 ? '62%' : '100%',
            borderRadius: 10,
            background: `linear-gradient(100deg, ${COLOR.strokeFaint} 20%, rgba(255,255,255,0.14) ${sweep + 20}%, ${COLOR.strokeFaint} ${sweep + 45}%)`,
            backgroundSize: '220% 100%',
          }}
        />
      ))}
    </div>
  );
};
