import React from 'react';
import {COLORS, FONT} from '../theme';
import {glassStyle} from '../theme';

type BrowserWindowProps = {
  children: React.ReactNode;
  url?: string;
  appName?: string;
  style?: React.CSSProperties;
};

export const BrowserWindow: React.FC<BrowserWindowProps> = ({children, url = 'exelyn.ai/agent', appName, style}) => (
  <div style={{...glassStyle, borderRadius: 30, overflow: 'hidden', ...style}}>
    <div
      style={{
        height: 66,
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: 10,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.025)',
      }}
    >
      {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
        <div key={c} style={{width: 12, height: 12, borderRadius: 99, background: c, opacity: 0.85}} />
      ))}
      <div
        style={{
          marginLeft: 18,
          flex: 1,
          height: 38,
          borderRadius: 12,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '0 16px',
          fontFamily: FONT,
          fontSize: 19,
          color: COLORS.dim,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="10" width="14" height="10" rx="2.5" stroke={COLORS.dim} strokeWidth="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={COLORS.dim} strokeWidth="2" />
        </svg>
        {url}
      </div>
      {appName ? (
        <div
          style={{
            marginLeft: 8,
            padding: '7px 14px',
            borderRadius: 10,
            background: 'rgba(125,211,252,0.12)',
            border: '1px solid rgba(125,211,252,0.3)',
            color: COLORS.accent,
            fontFamily: FONT,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          {appName}
        </div>
      ) : null}
    </div>
    <div style={{position: 'relative'}}>{children}</div>
  </div>
);
