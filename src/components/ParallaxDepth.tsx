import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {seeded} from '../lib';

const DUST = Array.from({length: 42}, (_, i) => ({
  left: seeded(i + 1) * 100,
  top: seeded(i + 21) * 100,
  size: 2 + seeded(i + 41) * 5,
  speed: 0.06 + seeded(i + 61) * 0.18,
  phase: seeded(i + 81) * Math.PI * 2,
  depth: 0.25 + seeded(i + 101) * 0.75,
}));

export const ParallaxDepth: React.FC = () => {
  const frame = useCurrentFrame();
  const gridScroll = (frame * 0.55) % 90;
  const glowX = 50 + Math.sin(frame / 90) * 14;
  const glowY = 38 + Math.cos(frame / 110) * 9;

  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: '-40%',
          right: '-40%',
          bottom: '-12%',
          height: '78%',
          transform: 'perspective(900px) rotateX(62deg)',
          transformOrigin: 'bottom center',
          backgroundImage: [
            'linear-gradient(rgba(125,211,252,0.16) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(125,211,252,0.13) 1px, transparent 1px)',
          ].join(','),
          backgroundSize: '90px 90px',
          backgroundPosition: `0px ${gridScroll}px`,
          maskImage: 'linear-gradient(180deg, transparent 4%, black 34%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 4%, black 34%, transparent 92%)',
          opacity: 0.34,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: `${glowX}%`,
          top: `${glowY}%`,
          width: 760,
          height: 760,
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${COLORS.accent}14, transparent 64%)`,
          filter: 'blur(8px)',
          mixBlendMode: 'screen',
        }}
      />

      {DUST.map((dust, i) => {
        const y = ((dust.top + frame * dust.speed) % 112) - 6;
        const x = dust.left + Math.sin(frame / (70 + i) + dust.phase) * (1.2 + dust.depth * 2.4);
        const twinkle = 0.28 + 0.42 * (0.5 + 0.5 * Math.sin(frame / (32 + i * 2) + dust.phase));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: dust.size,
              height: dust.size,
              borderRadius: 99,
              background: i % 3 === 0 ? COLORS.accent : 'rgba(255,255,255,0.72)',
              opacity: twinkle * dust.depth,
              boxShadow: `0 0 ${8 + dust.size * 3}px ${i % 3 === 0 ? COLORS.accent : 'rgba(255,255,255,0.55)'}`,
              filter: `blur(${dust.depth < 0.45 ? 0.6 : 0}px)`,
            }}
          />
        );
      })}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 46%, rgba(0,0,0,0.55) 100%)',
          opacity: interpolate(Math.sin(frame / 120), [-1, 1], [0.65, 0.9]),
        }}
      />
    </AbsoluteFill>
  );
};
