import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS} from '../theme';

type LaptopMockupProps = {
  children: React.ReactNode;
  width?: number;
  zoom?: number;
  zoomIn?: boolean;
  startFrame?: number;
  style?: React.CSSProperties;
};

export const LaptopMockup: React.FC<LaptopMockupProps> = ({
  children,
  width = 940,
  zoom = 1,
  zoomIn = true,
  startFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entrance = spring({frame: frame - startFrame, fps, config: {damping: 16, stiffness: 120}});
  const scale = zoomIn ? zoom * interpolate(entrance, [0, 1], [0.9, 1]) : zoom;
  const screenWidth = width;
  const screenHeight = width * 0.6;

  return (
    <div
      style={{
        width,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        filter: 'drop-shadow(0 40px 70px rgba(0,0,0,0.65))',
        ...style,
      }}
    >
      <div
        style={{
          borderRadius: 26,
          padding: 14,
          background: 'linear-gradient(160deg, #26262f, #101016 55%, #1b1b24)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
        }}
      >
        <div
          style={{
            width: screenWidth - 28,
            height: screenHeight,
            borderRadius: 14,
            overflow: 'hidden',
            position: 'relative',
            background: '#07070c',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 5,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 7,
              height: 7,
              borderRadius: 99,
              background: '#1e293b',
              boxShadow: '0 0 8px rgba(125,211,252,0.5)',
              zIndex: 3,
            }}
          />
          {children}
        </div>
      </div>

      <div
        style={{
          width: width + 96,
          height: 26,
          marginLeft: -48,
          borderRadius: '0 0 26px 26px',
          background: 'linear-gradient(180deg, #22222b, #0c0c12)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 5,
            transform: 'translateX(-50%)',
            width: 120,
            height: 7,
            borderRadius: 6,
            background: 'rgba(255,255,255,0.1)',
          }}
        />
      </div>
      <div
        style={{
          width: width * 0.55,
          height: 10,
          margin: '0 auto',
          borderRadius: '0 0 20px 20px',
          background: COLORS.glass,
        }}
      />
    </div>
  );
};
