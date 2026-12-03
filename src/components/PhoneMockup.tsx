import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type PhoneMockupProps = {
  children: React.ReactNode;
  width?: number;
  zoom?: number;
  zoomIn?: boolean;
  startFrame?: number;
  style?: React.CSSProperties;
};

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  children,
  width = 420,
  zoom = 1,
  zoomIn = true,
  startFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entrance = spring({frame: frame - startFrame, fps, config: {damping: 16, stiffness: 120}});
  const scale = zoomIn ? zoom * interpolate(entrance, [0, 1], [0.92, 1]) : zoom;
  const height = width * 2.05;

  return (
    <div
      style={{
        width,
        height,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        position: 'relative',
        filter: 'drop-shadow(0 40px 70px rgba(0,0,0,0.65))',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 58,
          padding: 12,
          background: 'linear-gradient(160deg, #2c2c36, #0b0b10 55%, #1d1d26)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 46,
            overflow: 'hidden',
            background: '#07070c',
            border: '1px solid rgba(255,255,255,0.08)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              width: width * 0.3,
              height: 26,
              borderRadius: 999,
              background: '#09090b',
              border: '1px solid rgba(255,255,255,0.08)',
              zIndex: 3,
            }}
          />
          {children}
        </div>
      </div>

      {[{top: 150}, {top: 240}].map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: -4,
            top: b.top,
            width: 5,
            height: 64,
            borderRadius: 4,
            background: '#2a2a34',
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          right: -4,
          top: 200,
          width: 5,
          height: 96,
          borderRadius: 4,
          background: '#2a2a34',
        }}
      />
    </div>
  );
};
