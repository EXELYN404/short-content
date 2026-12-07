import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BLUR, COLOR, RADIUS} from '../tokens';
import {idle, springAt} from '../tokens/motion';
import {ICONS, IconPart, getIcon} from './registry';

export type IconProps = {
  name: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
  draw?: boolean;
  pop?: boolean;
  enterAt?: number;
  durationSeconds?: number;
  glow?: boolean;
  style?: React.CSSProperties;
};

const renderPart = (
  part: IconPart,
  i: number,
  extra: {strokeDasharray?: number; strokeDashoffset?: number},
) => {
  const common = {
    key: i,
    pathLength: 1,
    fill: 'none',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...extra,
  };
  if (part.t === 'p') return <path d={part.d} {...common} />;
  if (part.t === 'c') return <circle cx={part.cx} cy={part.cy} r={part.r} {...common} />;
  if (part.t === 'r') return <rect x={part.x} y={part.y} width={part.w} height={part.h} rx={part.rx} {...common} />;
  return <line x1={part.x1} y1={part.y1} x2={part.x2} y2={part.y2} {...common} />;
};

/** Monoline icon with draw-on and pop-in variants. */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 64,
  strokeWidth = 1.7,
  color = COLOR.white,
  draw = false,
  pop = false,
  enterAt = 0,
  durationSeconds = 0.55,
  glow = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entry = getIcon(name);
  if (!entry) {
    return <div style={{width: size, height: size, border: `1px dashed ${COLOR.stroke}`}} />;
  }
  const drawP = interpolate(frame, [enterAt, enterAt + durationSeconds * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const popP = pop ? springAt(frame, fps, enterAt, durationSeconds) : 1;
  const float = idle(frame, 0.6, 0.02);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{
        overflow: 'visible',
        transform: `translateY(${float}px) scale(${0.6 + 0.4 * popP})`,
        filter: glow ? `drop-shadow(0 0 ${size * 0.18}px ${COLOR.glow})` : undefined,
        ...style,
      }}
    >
      <g stroke={color} strokeWidth={strokeWidth} opacity={pop ? popP : 1}>
        {entry.parts.map((part, i) =>
          renderPart(part, i, {strokeDasharray: draw ? 1 : undefined, strokeDashoffset: draw ? 1 - drawP : undefined}),
        )}
      </g>
    </svg>
  );
};

/** Icon inside a glass disc: the standard diagram node. */
export const IconBadge: React.FC<
  IconProps & {padding?: number; radius?: number; strong?: boolean; label?: string}
> = ({size = 72, padding = 26, radius = RADIUS.lg, strong = false, label, ...rest}) => {
  const frame = useCurrentFrame();
  const box = size + padding * 2;
  return (
    <div
      style={{
        width: box,
        height: box,
        borderRadius: radius,
        background: strong ? COLOR.glassFillStrong : COLOR.glassFillSoft,
        border: `1px solid ${strong ? COLOR.strokeStrong : COLOR.stroke}`,
        backdropFilter: `blur(${BLUR.glass}px)`,
        WebkitBackdropFilter: `blur(${BLUR.glass}px)`,
        boxShadow: `inset 0 1px 0 ${COLOR.glassInner}, 0 18px 44px ${COLOR.shadow}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        transform: `translateY(${idle(frame, 2.4, 0.02)}px)`,
      }}
    >
      <Icon {...rest} size={size} />
      {label ? <span style={{fontFamily: '"Inter", sans-serif', fontSize: 15, fontWeight: 600, letterSpacing: '0.1em', color: COLOR.textSoft, textTransform: 'uppercase'}}>{label}</span> : null}
    </div>
  );
};

export const ICON_CATALOG = Object.keys(ICONS);
export type IconName = keyof typeof ICONS;
