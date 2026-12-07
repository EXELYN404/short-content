import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FONT_FAMILY, RADIUS} from '../tokens';
import {easeOut} from '../tokens/motion';

export type CaptionWord = {text: string; start: number; end: number};

export const splitWords = (text: string, start: number, durationSeconds: number): CaptionWord[] => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const weights = words.map((w) => Math.max(2, w.replace(/[^\p{L}\p{N}]/gu, '').length + 1));
  const total = weights.reduce((a, b) => a + b, 0);
  let t = start;
  return words.map((w, i) => {
    const d = (weights[i] / total) * durationSeconds;
    const out = {text: w, start: t, end: t + d};
    t += d;
    return out;
  });
};

/**
 * Karaoke caption: words light up in sync with the narration.
 * Timing is derived from the single timeline event (start + duration) unless
 * explicit word timings are supplied.
 */
export const KaraokeCaption: React.FC<{
  text: string;
  startAt?: number;
  durationSeconds?: number;
  words?: CaptionWord[];
  width?: number;
  size?: number;
  maxWordsPerLine?: number;
  mode?: 'highlight' | 'color' | 'box';
  enterAt?: number;
  exitAt?: number;
}> = ({text, startAt = 0, durationSeconds = 3, words, width = 940, size = 52, maxWordsPerLine = 5, mode = 'color', enterAt, exitAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const list = words ?? splitWords(text, startAt / fps, durationSeconds);
  const chunks: CaptionWord[][] = [];
  for (let i = 0; i < list.length; i += maxWordsPerLine) chunks.push(list.slice(i, i + maxWordsPerLine));
  const active = list.findIndex((w) => t >= w.start && t < w.end);
  const currentChunk = active >= 0 ? Math.floor(active / maxWordsPerLine) : 0;
  const exitP = exitAt
    ? interpolate(frame, [exitAt, exitAt + fps * 0.25], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  const enterP = enterAt ? interpolate(frame, [enterAt, enterAt + fps * 0.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const opacity = Math.min(enterP, exitP);
  return (
    <div style={{width, display: 'flex', justifyContent: 'center', opacity, transform: `translateY(${(1 - opacity) * 14}px)`}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 14px', rowGap: 10}}>
        {(chunks[currentChunk] ?? chunks[0] ?? []).map((w, i) => {
          const idx = currentChunk * maxWordsPerLine + i;
          const isActive = idx === active;
          const isPast = active >= 0 && idx < active;
          const isFuture = idx > active || active < 0;
          const pop = isActive ? interpolate(frame % Math.max(1, fps * 0.3), [0, fps * 0.12, fps * 0.3], [1, 1.06, 1], {easing: easeOut, extrapolateRight: 'clamp'}) : 1;
          return (
            <span
              key={`${w.text}-${idx}`}
              style={{
                position: 'relative',
                fontFamily: FONT_FAMILY.display,
                fontSize: size,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: isActive ? COLOR.white : isPast ? COLOR.textSoft : COLOR.textMuted,
                textShadow: isActive ? `0 0 26px ${COLOR.glow}` : 'none',
                transform: `scale(${pop})`,
                transition: 'none',
              }}
            >
              {mode === 'box' && isActive ? (
                <span
                  style={{
                    position: 'absolute',
                    inset: '-6px -10px',
                    borderRadius: RADIUS.sm,
                    background: COLOR.glassFillStrong,
                    border: `1px solid ${COLOR.strokeStrong}`,
                    zIndex: -1,
                  }}
                />
              ) : null}
              {mode === 'highlight' && isActive ? (
                <span style={{position: 'absolute', left: 0, right: 0, bottom: -4, height: 8, background: COLOR.white, opacity: 0.85, borderRadius: 999}} />
              ) : null}
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
