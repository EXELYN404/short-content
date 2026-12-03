import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {CheckIcon} from './ui';

export const enter = (frame: number, delay: number, fps: number) =>
  spring({frame: frame - delay, fps, config: {damping: 18, stiffness: 135, mass: 0.8}});

export const MiniTerminal: React.FC<{
  title: string;
  name: string;
  stars: string;
  label: string;
  lines: string[];
  accent?: string;
  delay?: number;
  width?: number;
}> = ({title, name, stars, label, lines, accent = COLORS.ink, delay = 0, width = 450}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = enter(frame, delay, fps);
  const count = Math.round(interpolate(frame, [delay + 10, delay + 48], [0, parseInt(stars, 10)], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));

  return (
    <div
      style={{
        width,
        borderRadius: 24,
        border: `1px solid ${accent}33`,
        background: 'rgba(5,7,12,0.82)',
        overflow: 'hidden',
        opacity: pop,
        transform: `translateY(${(1 - pop) * 38}px) scale(${0.96 + pop * 0.04})`,
        boxShadow: `0 34px 90px rgba(0,0,0,0.58), 0 0 40px ${accent}10`,
      }}
    >
      <div
        style={{
          height: 46,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 18px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(255,255,255,0.025)',
        }}
      >
        {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
          <div key={c} style={{width: 9, height: 9, borderRadius: 99, background: c, opacity: 0.75}} />
        ))}
        <span style={{marginLeft: 8, fontFamily: FONT_MONO, fontSize: 12, color: COLORS.dim}}>{title}</span>
      </div>
      <div style={{padding: '24px 24px 28px'}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: accent, letterSpacing: 0.5}}>{name}</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8}}>
          <span style={{fontFamily: FONT, fontSize: 66, fontWeight: 800, letterSpacing: -3, color: COLORS.ink}}>
            {count}K
          </span>
          <span style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.6, color: COLORS.dim}}>STARS</span>
        </div>
        <div
          style={{
            marginTop: 14,
            padding: '7px 10px',
            borderRadius: 999,
            display: 'inline-block',
            border: `1px solid ${accent}44`,
            background: `${accent}12`,
            fontFamily: FONT,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: 1.4,
            color: accent,
          }}
        >
          {label}
        </div>
        <div style={{marginTop: 24, display: 'grid', gap: 10}}>
          {lines.map((line, i) => (
            <div key={line} style={{display: 'flex', gap: 10, alignItems: 'center'}}>
              <span style={{fontFamily: FONT_MONO, fontSize: 14, color: accent}}>{i === 0 ? '$' : '·'}</span>
              <span style={{fontFamily: FONT_MONO, fontSize: 14, color: i === 0 ? COLORS.ink : COLORS.muted, lineHeight: 1.35}}>
                {line}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ChannelChip: React.FC<{label: string; delay: number; accent?: string}> = ({
  label,
  delay,
  accent = COLORS.muted,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 18, stiffness: 160, mass: 0.6}});
  return (
    <div
      style={{
        padding: '10px 12px',
        borderRadius: 10,
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.035)',
        fontFamily: FONT_MONO,
        fontSize: 12,
        color: accent,
        opacity: pop,
        transform: `translateY(${(1 - pop) * 14}px)`,
      }}
    >
      {label}
    </div>
  );
};

export const CheckRow: React.FC<{text: string; delay: number; color?: string}> = ({
  text,
  delay,
  color = COLORS.success,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 18, stiffness: 160, mass: 0.6}});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: pop, transform: `translateX(${(1 - pop) * 18}px)`}}>
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `${color}18`,
          border: `1px solid ${color}44`,
          flexShrink: 0,
        }}
      >
        <CheckIcon size={16} color={color} />
      </div>
      <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: COLORS.ink, lineHeight: 1.35}}>{text}</span>
    </div>
  );
};

export const RatioBar: React.FC<{value: number; color: string; delay?: number; label?: string}> = ({
  value,
  color,
  delay = 0,
  label,
}) => {
  const frame = useCurrentFrame();
  const width = interpolate(frame, [delay, delay + 28], [0, value], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div>
      {label ? (
        <div style={{fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.4, color: COLORS.dim, marginBottom: 7}}>
          {label}
        </div>
      ) : null}
      <div style={{height: 8, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden'}}>
        <div
          style={{
            height: '100%',
            width: `${width}%`,
            borderRadius: 99,
            background: `linear-gradient(90deg, ${color}66, ${color})`,
            boxShadow: `0 0 18px ${color}44`,
          }}
        />
      </div>
    </div>
  );
};
