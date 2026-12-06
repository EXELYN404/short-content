import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, STYLE} from '../theme';

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const drift = Math.sin(frame / 90) * 70;
  const drift2 = Math.cos(frame / 120) * 60;
  const bg = STYLE.background;
  const gridY = (frame * 0.35) % bg.gridSize;
  const breathe = interpolate(Math.sin(frame / 70), [-1, 1], [0.55, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <AbsoluteFill
        style={{
          backgroundImage: [
            'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
          ].join(','),
          backgroundSize: `${bg.gridSize}px ${bg.gridSize}px`,
          backgroundPosition: `0px ${gridY}px`,
          maskImage: 'radial-gradient(circle at 50% 42%, black 0%, black 46%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 42%, black 0%, black 46%, transparent 78%)',
          opacity: bg.gridOpacity,
        }}
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(560px 560px at ${50 + drift / 18}% ${26 + drift2 / 40}%, ${bg.glowA}, transparent 70%)`,
          opacity: breathe,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(620px 620px at ${28 + drift2 / 20}% ${78 + drift / 50}%, ${bg.glowB}, transparent 72%)`,
          opacity: 0.9,
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(900px 620px at 50% 108%, rgba(255,255,255,0.06), transparent 70%)',
        }}
      />

      <AbsoluteFill
        style={{
          background: 'conic-gradient(from 0deg at 50% 40%, rgba(103,232,249,0.10), transparent 22%, transparent 78%, rgba(103,232,249,0.07))',
          transform: `rotate(${frame * 0.12}deg) scale(1.4)`,
          opacity: 0.55 * breathe,
        }}
      />
      {Array.from({length: 18}).map((_, i) => {
        const seed = i * 37.7;
        const x = (seed * 13.3) % 100;
        const speed = 0.12 + ((i % 5) * 0.05);
        const y = 110 - ((frame * speed + seed * 7) % 130);
        const size = 3 + (i % 3) * 2;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: 99,
              background: 'rgba(255,255,255,0.35)',
              boxShadow: '0 0 10px rgba(103,232,249,0.35)',
              opacity: 0.35 + (i % 4) * 0.1,
            }}
          />
        );
      })}

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, transparent 52%, ${bg.vignette} 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(5,5,7,0.35) 0%, transparent 18%, transparent 78%, rgba(5,5,7,0.85) 100%)`,
          opacity: interpolate(frame, [0, durationInFrames], [0.85, 1], {extrapolateRight: 'clamp'}),
        }}
      />
    </AbsoluteFill>
  );
};
