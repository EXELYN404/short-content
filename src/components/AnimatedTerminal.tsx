import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT} from '../theme';
import {CheckIcon} from './ui';

export type TerminalLine = {
  text: string;
  startFrame: number;
  status?: 'pending' | 'run' | 'done';
};

type AnimatedTerminalProps = {
  title?: string;
  prompt?: string;
  typedText?: string;
  typingStartFrame?: number;
  framesPerChar?: number;
  lines?: TerminalLine[];
  style?: React.CSSProperties;
  fontSize?: number;
};

const PendingDot: React.FC = () => (
  <div
    style={{
      width: 20,
      height: 20,
      borderRadius: 99,
      border: '2px solid rgba(255,255,255,0.22)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <div style={{width: 6, height: 6, borderRadius: 99, background: 'rgba(255,255,255,0.3)'}} />
  </div>
);

const Spinner: React.FC<{frame: number}> = ({frame}) => (
  <div
    style={{
      width: 22,
      height: 22,
      borderRadius: 99,
      border: '2.5px solid rgba(125,211,252,0.22)',
      borderTopColor: COLORS.accent,
      transform: `rotate(${frame * 9}deg)`,
    }}
  />
);

export const AnimatedTerminal: React.FC<AnimatedTerminalProps> = ({
  title = 'agent — zsh',
  prompt = 'exelyn@agent ~ %',
  typedText = '',
  typingStartFrame = 0,
  framesPerChar = 2,
  lines = [],
  style,
  fontSize = 26,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const typedCount = Math.max(0, Math.floor((frame - typingStartFrame) / framesPerChar));
  const visibleTyped = typedText.slice(0, typedCount);
  const typingDone = typedCount >= typedText.length;
  const caretOn = typingDone ? Math.floor(frame / 18) % 2 === 0 : true;

  return (
    <div
      style={{
        borderRadius: 24,
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(6,8,14,0.72)',
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          height: 52,
          display: 'flex',
          alignItems: 'center',
          gap: 9,
          padding: '0 20px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(255,255,255,0.025)',
        }}
      >
        {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
          <div key={c} style={{width: 11, height: 11, borderRadius: 99, background: c, opacity: 0.8}} />
        ))}
        <div style={{marginLeft: 10, fontFamily: FONT, fontSize: 18, color: COLORS.dim, letterSpacing: 0.5}}>{title}</div>
      </div>

      <div style={{padding: '26px 28px 30px', fontFamily: FONT, fontSize, lineHeight: 1.55}}>
        {typedText ? (
          <div style={{display: 'flex', gap: 12, alignItems: 'baseline', marginBottom: lines.length ? 20 : 0}}>
            <span style={{color: COLORS.success, fontWeight: 700}}>{prompt}</span>
            <span style={{color: COLORS.ink, fontWeight: 600, wordBreak: 'break-word'}}>
              {visibleTyped}
              <span
                style={{
                  display: 'inline-block',
                  width: 13,
                  height: fontSize + 4,
                  marginLeft: 3,
                  verticalAlign: 'text-bottom',
                  background: COLORS.accent,
                  opacity: caretOn ? 0.95 : 0,
                  boxShadow: `0 0 12px ${COLORS.accent}`,
                }}
              />
            </span>
          </div>
        ) : null}

        {lines.map((line, i) => {
          const local = frame - line.startFrame;
          if (local < 0) return null;
          const enter = spring({frame: local, fps, config: {damping: 18, stiffness: 170, mass: 0.6}});
          const status = line.status ?? 'done';
          const done = status === 'done';
          const running = status === 'run';
          return (
            <div
              key={`${line.text}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginTop: 14,
                padding: '12px 16px',
                borderRadius: 14,
                background: done
                  ? 'rgba(52,211,153,0.08)'
                  : running
                    ? 'rgba(125,211,252,0.06)'
                    : 'rgba(255,255,255,0.025)',
                border: `1px solid ${
                  done ? 'rgba(52,211,153,0.28)' : running ? 'rgba(125,211,252,0.2)' : 'rgba(255,255,255,0.07)'
                }`,
                opacity: interpolate(enter, [0, 1], [0, 1]),
                transform: `translateX(${(1 - enter) * 34}px)`,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: done
                    ? 'rgba(52,211,153,0.16)'
                    : running
                      ? 'rgba(125,211,252,0.12)'
                      : 'rgba(255,255,255,0.03)',
                  flexShrink: 0,
                }}
              >
                {done ? <CheckIcon size={20} /> : running ? <Spinner frame={frame} /> : <PendingDot />}
              </div>
              <span
                style={{
                  color: done ? 'rgba(236,253,245,0.92)' : running ? COLORS.muted : 'rgba(235,240,255,0.32)',
                  fontWeight: 600,
                  fontSize: fontSize - 2,
                }}
              >
                {line.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
