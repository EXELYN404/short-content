import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {STYLE} from '../theme';

export const SceneFrame: React.FC<{children: React.ReactNode; duration: number; enter?: boolean}> = ({
  children,
  duration,
  enter = true,
}) => {
  const frame = useCurrentFrame();
  const enterFrames = STYLE.motion.enterFrames;
  const exitFrames = STYLE.motion.exitFrames;
  const enterOpacity = enter
    ? interpolate(frame, [0, enterFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  const exit = interpolate(frame, [Math.max(0, duration - exitFrames), duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [0, enterFrames], [1.035, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lift = interpolate(frame, [0, 14], [26, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exit),
        transform: `scale(${scale}) translateY(${lift}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
