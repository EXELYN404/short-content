import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FONT_FAMILY, RADIUS, SPACE} from '../tokens';
import {easeInOut, easeOut, idle} from '../tokens/motion';

type CalloutProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  enterAt?: number;
  duration?: number;
  label?: string;
  strokeWidth?: number;
};

const draw = (frame: number, start: number, frames: number) =>
  interpolate(frame, [start, start + frames], [0, 1], {easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const HighlightBox: React.FC<CalloutProps & {labelPosition?: 'top' | 'bottom'}> = ({
  x = 0,
  y = 0,
  width = 400,
  height = 120,
  enterAt = 0,
  duration = 22,
  label,
  strokeWidth = 3,
  labelPosition = 'top',
}) => {
  const frame = useCurrentFrame();
  const p = draw(frame, enterAt, duration);
  return (
    <div style={{position: 'absolute', left: x, top: y, width, height, pointerEvents: 'none'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <rect
          x={2}
          y={2}
          width={width - 4}
          height={height - 4}
          rx={RADIUS.md}
          fill="none"
          stroke={COLOR.white}
          strokeWidth={strokeWidth}
          strokeDasharray={2 * (width + height)}
          strokeDashoffset={2 * (width + height) * (1 - p)}
          opacity={0.9}
        />
      </svg>
      {label ? (
        <div
          style={{
            position: 'absolute',
            left: 8,
            [labelPosition === 'top' ? 'top' : 'bottom']: -44,
            fontFamily: FONT_FAMILY.body,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: COLOR.textSoft,
            opacity: p,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};

export const HighlightRing: React.FC<CalloutProps & {radius?: number}> = ({x = 0, y = 0, radius = 90, enterAt = 0, duration = 20}) => {
  const frame = useCurrentFrame();
  const p = draw(frame, enterAt, duration);
  const size = radius * 2;
  const c = 2 * Math.PI * radius;
  return (
    <div style={{position: 'absolute', left: x - radius, top: y - radius, width: size, height: size, pointerEvents: 'none'}}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={radius}
          cy={radius}
          r={radius - 3}
          fill="none"
          stroke={COLOR.white}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - p)}
          transform={`rotate(-90 ${radius} ${radius})`}
          opacity={0.9}
        />
      </svg>
    </div>
  );
};

export const HighlightUnderline: React.FC<CalloutProps & {color?: string}> = ({x = 0, y = 0, width = 400, enterAt = 0, duration = 18}) => {
  const frame = useCurrentFrame();
  const p = draw(frame, enterAt, duration);
  const w = width;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 24, pointerEvents: 'none'}}>
      <svg width={w} height={24} viewBox={`0 0 ${w} 24`} style={{overflow: 'visible'}}>
        <path
          d={`M2 16 C ${w * 0.25} 6, ${w * 0.55} 20, ${w - 2} 8`}
          fill="none"
          stroke={COLOR.white}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray={w * 1.2}
          strokeDashoffset={w * 1.2 * (1 - p)}
          opacity={0.95}
        />
      </svg>
    </div>
  );
};

export const HighlightArrow: React.FC<CalloutProps & {direction?: 'left' | 'right' | 'up' | 'down'}> = ({
  x = 0,
  y = 0,
  width = 220,
  height = 120,
  enterAt = 0,
  duration = 20,
  direction = 'right',
}) => {
  const frame = useCurrentFrame();
  const p = draw(frame, enterAt, duration);
  const rot = {right: 0, down: 90, left: 180, up: -90}[direction];
  return (
    <div style={{position: 'absolute', left: x, top: y, width, height, pointerEvents: 'none', transform: `rotate(${rot}deg)`, transformOrigin: 'center'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{overflow: 'visible'}}>
        <path
          d={`M6 ${height / 2} C ${width * 0.35} ${height / 2 - 26}, ${width * 0.6} ${height / 2 + 22}, ${width - 22} ${height / 2}`}
          fill="none"
          stroke={COLOR.white}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={width * 1.4}
          strokeDashoffset={width * 1.4 * (1 - p)}
        />
        <path
          d={`M${width - 46} ${height / 2 - 20} L${width - 20} ${height / 2} L${width - 46} ${height / 2 + 20}`}
          fill="none"
          stroke={COLOR.white}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={Math.max(0, (p - 0.75) / 0.25)}
        />
      </svg>
    </div>
  );
};

export const HighlightBracket: React.FC<CalloutProps> = ({x = 0, y = 0, width = 400, height = 120, enterAt = 0, duration = 18, label}) => {
  const frame = useCurrentFrame();
  const p = draw(frame, enterAt, duration);
  const arm = 34;
  const d = `M2 ${arm} L2 2 L${arm} 2 M${width - arm} 2 L${width - 2} 2 L${width - 2} ${arm} M${width - 2} ${height - arm} L${width - 2} ${height - 2} L${width - arm} ${height - 2} M${arm} ${height - 2} L2 ${height - 2} L2 ${height - arm}`;
  return (
    <div style={{position: 'absolute', left: x, top: y, width, height, pointerEvents: 'none'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{overflow: 'visible'}}>
        <path
          d={d}
          fill="none"
          stroke={COLOR.white}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={2 * (width + height)}
          strokeDashoffset={2 * (width + height) * (1 - p)}
          opacity={0.85}
        />
      </svg>
      {label ? (
        <div style={{position: 'absolute', right: 0, top: -40, fontFamily: FONT_FAMILY.mono, fontSize: 20, color: COLOR.textSoft, opacity: p}}>{label}</div>
      ) : null}
    </div>
  );
};

export const Callout: React.FC<
  CalloutProps & {
    kind?: 'box' | 'ring' | 'underline' | 'arrow' | 'bracket';
    radius?: number;
    direction?: 'left' | 'right' | 'up' | 'down';
  }
> = ({kind = 'box', ...props}) => {
  const frame = useCurrentFrame();
  const wobble = idle(frame, 1.2, 0.03);
  const style = {transform: `translateY(${wobble}px)`};
  const inner =
    kind === 'ring' ? (
      <HighlightRing {...props} />
    ) : kind === 'underline' ? (
      <HighlightUnderline {...props} />
    ) : kind === 'arrow' ? (
      <HighlightArrow {...props} />
    ) : kind === 'bracket' ? (
      <HighlightBracket {...props} />
    ) : (
      <HighlightBox {...props} />
    );
  return <div style={style}>{inner}</div>;
};
