import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_BODY} from '../theme';
import {CaptionChunk} from '../types';

type Word = {text: string; startFrame: number; endFrame: number};

const MAX_WORDS_PER_LINE = 5;
const LINE_GAP_FRAMES = 14;

const DISPLAY_MAP: Record<string, string> = {ekselin: 'EXELYN', exelyn: 'EXELYN'};

const display = (text: string) => DISPLAY_MAP[text.toLowerCase()] ?? text;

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
  if (chars <= 12) return 76;
  if (chars <= 22) return 68;
  if (chars <= 34) return 60;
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
        bottom: 300,
        display: 'flex',
        justifyContent: 'flex-start',
        padding: '0 64px',
        opacity: Math.min(1, Math.max(0, (frame - start + 3) / 4)),
        transform: `translateY(${(1 - enter) * 16}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'flex-start',
          alignItems: 'baseline',
          columnGap: fontSize * 0.16,
          rowGap: 12,
          maxWidth: 960,
          textAlign: 'left',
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
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: -0.4,
                color: active ? '#08080a' : spoken ? '#ffffff' : 'rgba(255,255,255,0.45)',
                opacity: active || spoken ? 1 : 0.45,
                padding: active ? `${fontSize * 0.04}px ${fontSize * 0.2}px ${fontSize * 0.08}px` : '0 1px',
                margin: active ? '0 6px' : '0',
                borderRadius: fontSize * 0.14,
                background: active ? 'rgba(248,250,252,0.94)' : 'transparent',
                backdropFilter: active ? 'blur(16px)' : undefined,
                WebkitBackdropFilter: active ? 'blur(16px)' : undefined,
                border: active ? '1px solid rgba(255,255,255,0.55)' : '1px solid transparent',
                boxShadow: active
                  ? 'inset 0 1px 1px rgba(255,255,255,0.6), 0 8px 24px rgba(0,0,0,0.45)'
                  : 'none',
                textShadow: active ? 'none' : '0 2px 16px rgba(0,0,0,0.65)',
                transform: active
                  ? 'scale(1.05)'
                  : `scale(${0.96 + Math.min(1, Math.max(0, pop)) * 0.04})`,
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
          bottom: 268,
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
