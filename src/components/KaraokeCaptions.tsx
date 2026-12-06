import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT} from '../theme';
import {CaptionChunk} from '../types';

const sizeFor = (chars: number) => {
  if (chars <= 11) return 76;
  if (chars <= 18) return 68;
  if (chars <= 26) return 60;
  return 52;
};

const Chunk: React.FC<{chunk: CaptionChunk; frame: number}> = ({chunk, frame}) => {
  const {fps} = useVideoConfig();
  const local = frame - chunk.startFrame;
  if (local < 0 || frame >= chunk.endFrame) return null;

  const pop = spring({frame: local, fps, config: {damping: 16, stiffness: 190, mass: 0.55}});
  const chars = chunk.words.reduce((acc, w) => acc + w.text.length + 1, 0);
  const fontSize = sizeFor(chars);

  let activeIndex = -1;
  chunk.words.forEach((w, i) => {
    if (frame >= w.startFrame) activeIndex = i;
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 236,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 58px',
        opacity: Math.min(1, local / 4),
        transform: `scale(${0.94 + pop * 0.06}) translateY(${(1 - pop) * 14}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          columnGap: fontSize * 0.22,
          rowGap: 8,
          maxWidth: 950,
        }}
      >
        {chunk.words.map((word, i) => {
          const active = i === activeIndex;
          const spoken = frame >= word.startFrame;
          const wordPop = spring({frame: frame - word.startFrame, fps, config: {damping: 12, stiffness: 240, mass: 0.45}});
          return (
            <span
              key={`${word.startFrame}-${i}`}
              style={{
                display: 'inline-block',
                fontFamily: FONT,
                fontSize,
                fontWeight: 800,
                lineHeight: 1.16,
                letterSpacing: -0.6,
                textTransform: 'uppercase',
                color: active ? '#f8fcff' : spoken ? 'rgba(235,240,255,0.78)' : 'rgba(235,240,255,0.34)',
                padding: active ? `2px ${fontSize * 0.16}px 6px` : '2px 2px 6px',
                borderRadius: 16,
                background: active ? 'linear-gradient(180deg, rgba(125,211,252,0.32), rgba(56,189,248,0.14))' : 'transparent',
                border: active ? '1px solid rgba(147,197,253,0.55)' : '1px solid transparent',
                boxShadow: active ? '0 0 34px rgba(56,189,248,0.42), inset 0 1px 0 rgba(255,255,255,0.35)' : 'none',
                textShadow: active ? '0 2px 22px rgba(0,0,0,0.55)' : '0 2px 14px rgba(0,0,0,0.55)',
                transform: active ? 'scale(1.055) translateY(-2px)' : `scale(${0.9 + Math.min(1, wordPop) * 0.1})`,
                transition: 'none',
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const KaraokeCaptions: React.FC<{chunks: CaptionChunk[]}> = ({chunks}) => {
  const frame = useCurrentFrame();
  const active = chunks.filter((c) => frame >= c.startFrame && frame < c.endFrame);

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 560,
          background: 'linear-gradient(180deg, transparent, rgba(9,9,11,0.55) 46%, rgba(9,9,11,0.92))',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />
      <div style={{position: 'absolute', inset: 0, zIndex: 21, pointerEvents: 'none'}}>
        {active.map((chunk) => (
          <Chunk key={chunk.startFrame} chunk={chunk} frame={frame} />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 206,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 120,
          height: 4,
          borderRadius: 4,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
          opacity: 0.7,
          zIndex: 21,
        }}
      />
    </>
  );
};
