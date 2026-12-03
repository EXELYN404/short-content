import React from 'react';
import {COLORS, FONT} from '../theme';
import {SparkleIcon} from './ui';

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
    <SparkleIcon size={22} color={COLORS.accent} />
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
