import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS} from '../theme';

export type CameraKey = {
  at: number;
  x?: number;
  y?: number;
  zoom?: number;
  rotateX?: number;
  rotateY?: number;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const CameraRig: React.FC<{
  children: React.ReactNode;
  keys: CameraKey[];
  spotlight?: boolean;
  style?: React.CSSProperties;
}> = ({children, keys, spotlight = true, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const first = keys[0] ?? {at: 0};
  let x = first.x ?? 0;
  let y = first.y ?? 0;
  let zoom = first.zoom ?? 1;
  let rotateX = first.rotateX ?? 0;
  let rotateY = first.rotateY ?? 0;

  for (let i = 1; i < keys.length; i++) {
    const key = keys[i];
    const progress = spring({
      frame: frame - key.at,
      fps,
      config: {damping: 22, stiffness: 62, mass: 1.15},
    });
    const t = Math.max(0, Math.min(1, progress));
    x = lerp(x, key.x ?? x, t);
    y = lerp(y, key.y ?? y, t);
    zoom = lerp(zoom, key.zoom ?? zoom, t);
    rotateX = lerp(rotateX, key.rotateX ?? rotateX, t);
    rotateY = lerp(rotateY, key.rotateY ?? rotateY, t);
  }

  // A slow breathing drift keeps even a "settled" camera alive.
  const driftX = Math.sin(frame / 105) * 4;
  const driftY = Math.cos(frame / 130) * 3;
  const breathe = Math.sin(frame / 95) * 0.005;

  return (
    <AbsoluteFill style={{perspective: 1600, overflow: 'hidden', ...style}}>
      <AbsoluteFill
        style={{
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 44%',
          transform: `translate3d(${x + driftX}px, ${y + driftY}px, 0) scale(${zoom + breathe}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        {children}
      </AbsoluteFill>
      {spotlight ? (
        <div
          style={{
            position: 'absolute',
            left: `${50 + x / 14}%`,
            top: `${42 + y / 22}%`,
            width: 980,
            height: 980,
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, ${COLORS.accent}18, transparent 64%)`,
            filter: 'blur(10px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
