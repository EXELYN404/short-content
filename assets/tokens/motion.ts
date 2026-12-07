import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {DURATION, EASE, SPRING} from './index';

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Frame-based 0..1 progress over a duration expressed in seconds. */
export const progress = (frame: number, start: number, seconds: number, fps = 30, ease = easeOut) =>
  interpolate(frame, [start, start + seconds * fps], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export type SpringConfig = {damping?: number; mass?: number; stiffness?: number};

/** Spring that starts at `delay` frames and settles at `seconds`. */
export const springAt = (
  frame: number,
  fps: number,
  delay = 0,
  seconds: number = DURATION.base,
  config: SpringConfig = SPRING.smooth,
) =>
  spring({
    frame: frame - delay,
    fps,
    durationInFrames: Math.max(2, Math.round(seconds * fps)),
    config: {damping: config.damping, mass: config.mass, stiffness: config.stiffness},
  });

/** Smooth float used for idle loops: never fully static. */
export const idle = (frame: number, amp = 4, speed = 0.03, phase = 0) =>
  Math.sin((frame * speed + phase) * Math.PI * 2) * amp;

export const idleCos = (frame: number, amp = 3, speed = 0.021, phase = 0) =>
  Math.cos((frame * speed + phase) * Math.PI * 2) * amp;

export type Phase = {enter: number; exit: number; visible: number; y: number; scale: number; blur: number; opacity: number};

/**
 * Shared enter/idle/exit phase. `enterAt`/`exitAt` are frames relative to the
 * component's parent timeline (defaults: enter now, exit never).
 */
export const usePhase = (opts: {
  enterAt?: number;
  enterSeconds?: number;
  exitAt?: number;
  exitSeconds?: number;
  enterY?: number;
  enterScale?: number;
  spring?: SpringConfig;
} = {}): Phase => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enterAt = opts.enterAt ?? 0;
  const enterSeconds = opts.enterSeconds ?? DURATION.base;
  const enter = springAt(frame, fps, enterAt, enterSeconds, opts.spring ?? SPRING.smooth);
  const exitAt = opts.exitAt;
  const exitSeconds = opts.exitSeconds ?? DURATION.fast;
  const exit =
    exitAt === undefined
      ? 0
      : interpolate(frame, [exitAt, exitAt + exitSeconds * fps], [0, 1], {
          easing: easeInOut,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const enterY = opts.enterY ?? 28;
  const enterScale = opts.enterScale ?? 0.97;
  return {
    enter,
    exit,
    visible: enter * (1 - exit),
    y: (1 - enter) * enterY - exit * 18,
    scale: enterScale + (1 - enterScale) * enter - exit * 0.02,
    blur: (1 - enter) * 10 + exit * 8,
    opacity: clamp01(enter * (1 - exit)),
  };
};

export const stagger = (index: number, per = 4) => index * per;

export const cssEase = {out: EASE.out, inOut: EASE.inOut, in: EASE.in} as const;
