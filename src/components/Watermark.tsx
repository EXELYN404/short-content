import React from 'react';
import {Img, staticFile} from 'remotion';
import {FONT} from '../theme';

export const Watermark: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 92,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 12,
      opacity: 0.5,
      zIndex: 5,
    }}
  >
    <Img src={staticFile('logo-exelyn.png')} style={{height: 30, width: 30, objectFit: 'contain', opacity: 0.9}} />
    <span
      style={{
        fontFamily: FONT,
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: 7,
        color: 'rgba(255,255,255,0.8)',
      }}
    >
      EXELYN
    </span>
  </div>
);
