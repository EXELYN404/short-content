import {spring, SpringConfig, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneData} from './types';

export const localCue = (scene: SceneData, id: string, fallback = 0): number => {
  const cue = scene.cues[id];
  return cue ? cue.startFrame - scene.startFrame : fallback;
};

export const usePop = (delay: number, config?: Partial<SpringConfig>): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    config: {damping: 16, stiffness: 150, mass: 0.6, ...config},
  });
};

export const seeded = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
