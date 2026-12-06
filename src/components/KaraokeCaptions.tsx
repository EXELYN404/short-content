import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../theme';
import {CaptionChunk} from '../types';

const DISPLAY_MAP: Record<string, string> = {ekselin: 'EXELYN', exelyn: 'EXELYN'};
const display = (text: string) => DISPLAY_MAP[text.toLowerCase()] ?? text;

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
                color: active ? '#ffffff' : spoken ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.38)',
                padding: active ? `2px ${fontSize * 0.16}px 6px` : '2px 2px 6px',
                borderRadius: 16,
                background: active ? 'linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))' : 'transparent',
                backdropFilter: active ? 'blur(16px)' : undefined,
                WebkitBackdropFilter: active ? 'blur(16px)' : undefined,
                border: active ? '1px solid rgba(255,255,255,0.38)' : '1px solid transparent',
                boxShadow: active
                  ? 'inset 0 1px 1px rgba(255,255,255,0.45), 0 8px 24px rgba(0,0,0,0.45)'
                  : 'none',
                textShadow: active ? '0 2px 22px rgba(0,0,0,0.55)' : '0 2px 14px rgba(0,0,0,0.55)',
                transform: active ? 'scale(1.055) translateY(-2px)' : `scale(${0.9 + Math.min(1, wordPop) * 0.1})`,
              }}
            >
              {display(word.text)}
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
          background: 'linear-gradient(180deg, transparent, rgba(6,6,8,0.55) 46%, rgba(6,6,8,0.92))',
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
          width: 110,
          height: 3,
          borderRadius: 3,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
          zIndex: 21,
        }}
      />
    </>
  );
};
