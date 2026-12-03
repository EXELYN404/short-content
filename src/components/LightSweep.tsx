import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const LightSweep: React.FC<{
  delay?: number;
  color?: string;
  angle?: number;
  strength?: number;
}> = ({delay = 0, color = 'rgba(255,255,255,0.22)', angle = 14, strength = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 26, stiffness: 42, mass: 1},
  });
  const travel = interpolate(progress, [0, 1], [-150, 170], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', opacity: strength}}>
      <div
        style={{
          position: 'absolute',
          top: '-45%',
          bottom: '-45%',
          width: '46%',
          left: `${travel}%`,
          transform: `rotate(${angle}deg)`,
          background: `linear-gradient(90deg, transparent 0%, ${color} 46%, rgba(255,255,255,0.03) 62%, transparent 100%)`,
          filter: 'blur(3px)',
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
};
