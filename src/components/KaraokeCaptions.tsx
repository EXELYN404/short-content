import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_BODY} from '../theme';
import {CaptionChunk} from '../types';

type Word = {text: string; startFrame: number; endFrame: number};

const MAX_WORDS_PER_LINE = 4;
const LINE_GAP_FRAMES = 14;

const DISPLAY_MAP: Record<string, string> = {ekselin: 'EXELYN', exelyn: 'EXELYN'};

const display = (text: string) => DISPLAY_MAP[text.toLowerCase()] ?? text.toUpperCase();

const buildLines = (chunks: CaptionChunk[]): Word[][] => {
  const words: Word[] = chunks
    .flatMap((chunk) => chunk.words)
    .sort((a, b) => a.startFrame - b.startFrame);

  const lines: Word[][] = [];
  let line: Word[] = [];
  for (const word of words) {
    const prev = line[line.length - 1];
    const gap = prev ? word.startFrame - prev.endFrame : 0;
    const endsSentence = prev ? /[.!?]$/.test(prev.text) : false;
    if (line.length >= MAX_WORDS_PER_LINE || gap > LINE_GAP_FRAMES || endsSentence) {
      if (line.length) lines.push(line);
      line = [];
    }
    line.push(word);
  }
  if (line.length) lines.push(line);
  return lines;
};

const sizeFor = (chars: number) => {
  if (chars <= 10) return 82;
  if (chars <= 18) return 72;
  if (chars <= 28) return 62;
  return 54;
};

const CaptionLine: React.FC<{line: Word[]; frame: number; fps: number}> = ({line, frame, fps}) => {
  const start = line[0].startFrame;
  const end = line[line.length - 1].endFrame + 8;
  if (frame < start - 2 || frame > end) return null;

  const chars = line.reduce((acc, w) => acc + w.text.length + 1, 0);
  const fontSize = sizeFor(chars);
  const enter = spring({frame: frame - start, fps, config: {damping: 18, stiffness: 210, mass: 0.5}});

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 236,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 54px',
        opacity: Math.min(1, Math.max(0, (frame - start + 3) / 4)),
        transform: `translateY(${(1 - enter) * 16}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          columnGap: fontSize * 0.24,
          rowGap: 10,
          maxWidth: 960,
        }}
      >
        {line.map((word, i) => {
          const spoken = frame >= word.startFrame;
          const active = spoken && frame < word.endFrame;
          const pop = spring({frame: frame - word.startFrame, fps, config: {damping: 13, stiffness: 260, mass: 0.4}});
          return (
            <span
              key={`${word.startFrame}-${i}`}
              style={{
                display: 'inline-block',
                fontFamily: FONT_BODY,
                fontSize,
                fontWeight: 700,
                lineHeight: 1.14,
                letterSpacing: 1.2,
                textTransform: 'uppercase',
                color: active || spoken ? '#ffffff' : 'rgba(255,255,255,0.45)',
                opacity: active || spoken ? 1 : 0.45,
                padding: active ? `${fontSize * 0.02}px ${fontSize * 0.18}px ${fontSize * 0.06}px` : '0 2px',
                borderRadius: fontSize * 0.28,
                background: active ? 'rgba(255,255,255,0.12)' : 'transparent',
                backdropFilter: active ? 'blur(16px)' : undefined,
                WebkitBackdropFilter: active ? 'blur(16px)' : undefined,
                border: active ? '1px solid rgba(255,255,255,0.25)' : '1px solid transparent',
                boxShadow: active
                  ? 'inset 0 1px 1px rgba(255,255,255,0.3), 0 8px 24px rgba(0,0,0,0.4)'
                  : 'none',
                textShadow: '0 2px 16px rgba(0,0,0,0.6)',
                transform: active
                  ? 'scale(1.05) translateY(-1px)'
                  : `scale(${0.94 + Math.min(1, Math.max(0, pop)) * 0.06})`,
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
  const {fps} = useVideoConfig();
  const lines = React.useMemo(() => buildLines(chunks), [chunks]);
  const visible = lines.filter((line) => frame >= line[0].startFrame - 2 && frame <= line[line.length - 1].endFrame + 8);

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 520,
          background: 'linear-gradient(180deg, transparent, rgba(6,6,8,0.55) 48%, rgba(6,6,8,0.92))',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />
      <div style={{position: 'absolute', inset: 0, zIndex: 21, pointerEvents: 'none'}}>
        {visible.map((line) => (
          <CaptionLine key={line[0].startFrame} line={line} frame={frame} fps={fps} />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 204,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 96,
          height: 2,
          borderRadius: 2,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
          zIndex: 21,
        }}
      />
    </>
  );
};
