import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FONT_FAMILY, RADIUS, SPACE, TYPE} from '../tokens';
import {easeInOut, easeOut, idle, usePhase} from '../tokens/motion';
import {Specular} from './Glass';

export const ChapterChip: React.FC<{
  index: number;
  total?: number;
  name: string;
  enterAt?: number;
  exitAt?: number;
  style?: React.CSSProperties;
}> = ({index, total = 10, name, enterAt, exitAt, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phase = usePhase({enterAt, exitAt, enterY: -18, enterScale: 0.94});
  const num = Math.round(
    interpolate(frame, [(enterAt ?? 0), (enterAt ?? 0) + fps * 0.6], [Math.max(0, index - 1), index], {
      easing: easeOut,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: SPACE.sm,
        padding: '14px 26px',
        borderRadius: RADIUS.pill,
        background: COLOR.glassFillSoft,
        border: `1px solid ${COLOR.stroke}`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: `inset 0 1px 0 ${COLOR.glassInner}`,
        opacity: phase.opacity,
        transform: `translateY(${phase.y + idle(frame, 2, 0.02)}px) scale(${phase.scale})`,
        ...style,
      }}
    >
      <span style={{fontFamily: FONT_FAMILY.mono, fontSize: 24, color: COLOR.white, fontWeight: 600, fontVariantNumeric: 'tabular-nums'}}>
        {pad(num)}/{pad(total)}
      </span>
      <span style={{width: 4, height: 4, borderRadius: 999, background: COLOR.textMuted}} />
      <span style={{fontFamily: FONT_FAMILY.body, fontSize: 22, fontWeight: 600, letterSpacing: '0.16em', color: COLOR.textSoft, textTransform: 'uppercase'}}>
        {name}
      </span>
    </div>
  );
};

export const ProgressBar: React.FC<{
  steps?: number;
  active?: number;
  enterAt?: number;
  width?: number;
  style?: React.CSSProperties;
}> = ({steps = 10, active = 3, enterAt = 0, width = 420, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = interpolate(frame, [enterAt, enterAt + fps * 0.8], [0, active], {
    easing: easeOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div style={{display: 'flex', gap: 6, width, ...style}}>
      {Array.from({length: steps}).map((_, i) => {
        const fill = Math.min(1, Math.max(0, p - i));
        return (
          <div key={i} style={{flex: 1, height: 5, borderRadius: 999, background: COLOR.strokeFaint, overflow: 'hidden'}}>
            <div
              style={{
                width: `${fill * 100}%`,
                height: '100%',
                borderRadius: 999,
                background: fill > 0.98 ? COLOR.white : COLOR.textSoft,
                boxShadow: fill > 0.98 ? `0 0 12px ${COLOR.glow}` : undefined,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export const LowerThird: React.FC<{
  name: string;
  role?: string;
  enterAt?: number;
  exitAt?: number;
  align?: 'left' | 'center';
  width?: number;
}> = ({name, role, enterAt, exitAt, align = 'left', width = 760}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phase = usePhase({enterAt, exitAt, enterY: 26});
  const line = interpolate(frame, [(enterAt ?? 0) + fps * 0.15, (enterAt ?? 0) + fps * 0.7], [0, 1], {
    easing: easeInOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        width,
        display: 'flex',
        flexDirection: 'column',
        gap: SPACE.xs,
        alignItems: align === 'center' ? 'center' : 'flex-start',
        opacity: phase.opacity,
        transform: `translateY(${phase.y + idle(frame, 2, 0.02)}px)`,
      }}
    >
      <div
        style={{
          padding: '18px 28px',
          borderRadius: RADIUS.md,
          background: COLOR.glassFillSoft,
          border: `1px solid ${COLOR.stroke}`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: `inset 0 1px 0 ${COLOR.glassInner}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Specular radius={RADIUS.md} />
        <div style={{position: 'relative', fontFamily: FONT_FAMILY.display, fontSize: 38, fontWeight: 700, color: COLOR.white, letterSpacing: '-0.02em'}}>{name}</div>
        {role ? <div style={{position: 'relative', fontFamily: FONT_FAMILY.body, fontSize: 24, color: COLOR.textSoft, marginTop: 4}}>{role}</div> : null}
      </div>
      <div
        style={{
          width: 120,
          height: 2,
          background: `linear-gradient(90deg, ${COLOR.white}, transparent)`,
          transform: `scaleX(${line})`,
          transformOrigin: align === 'center' ? 'center' : 'left center',
        }}
      />
    </div>
  );
};

export const Watermark: React.FC<{handle?: string; opacity?: number; style?: React.CSSProperties}> = ({
  handle = '@exelyn',
  opacity = 0.5,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT_FAMILY.body,
      fontSize: 26,
      fontWeight: 600,
      letterSpacing: '0.02em',
      color: COLOR.white,
      opacity,
      textShadow: `0 0 18px ${COLOR.glowSoft}`,
      ...style,
    }}
  >
    {handle}
  </div>
);

export const Subtitle: React.FC<{
  text: string;
  enterAt?: number;
  exitAt?: number;
  width?: number;
  size?: number;
}> = ({text, enterAt, exitAt, width = 900, size = 36}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 14, enterScale: 0.98});
  return (
    <div
      style={{
        width,
        textAlign: 'center',
        fontFamily: FONT_FAMILY.body,
        fontSize: size,
        fontWeight: 500,
        lineHeight: 1.4,
        color: COLOR.textSoft,
        textShadow: '0 2px 20px rgba(0,0,0,0.8)',
        opacity: phase.opacity,
        transform: `translateY(${phase.y}px)`,
      }}
    >
      {text}
    </div>
  );
};
