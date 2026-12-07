import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR} from '../tokens';

export type BackgroundName = 'blob-drift' | 'grid-drift' | 'particles' | 'contours' | 'code-rain' | 'signal-wave' | 'grain' | 'vignette' | 'spotlight' | 'circuit';

/** Placeholder replaced in stage 4 with the full background library. */
export const Background: React.FC<{variant?: BackgroundName; intensity?: number}> = ({variant = 'blob-drift', intensity = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${50 + Math.sin(t) * 10}% ${40 + Math.cos(t * 0.8) * 10}%, rgba(255,255,255,${0.10 * intensity}) 0%, ${COLOR.bgDeep} 62%)`}} data-variant={variant} />
  );
};
