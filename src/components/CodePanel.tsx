import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, FONT, FONT_MONO} from '../theme';

const CODE = [
  ['<span style="color:#c4b5fd">&lt;!doctype html&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;html</span> <span style="color:#fbbf24">lang</span>=<span style="color:#86efac">"id"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;head&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;meta</span> <span style="color:#fbbf24">charset</span>=<span style="color:#86efac">"utf-8"</span> <span style="color:#93c5fd">/&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;title&gt;</span>Ruang Teduh<span style="color:#93c5fd">&lt;/title&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;style&gt;</span>', ''],
  ['    <span style="color:#fbbf24">:root</span> { <span style="color:#93c5fd">--amber</span>: <span style="color:#86efac">#e0a15a</span>; }', ''],
  ['    <span style="color:#fbbf24">.hero</span> { <span style="color:#93c5fd">display</span>: grid; <span style="color:#93c5fd">gap</span>: <span style="color:#fbbf24">44px</span>; }', ''],
  ['  <span style="color:#93c5fd">&lt;/style&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;/head&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;body&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;header&gt;</span>Ruang Teduh<span style="color:#93c5fd">&lt;/header&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;main&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;section</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"hero"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;h1&gt;</span>Rumah yang terasa lebih tenang<span style="color:#93c5fd">&lt;/h1&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;/section&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;/main&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;/body&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;/html&gt;</span>', ''],
];

type CodePanelProps = {
  style?: React.CSSProperties;
  highlight?: number;
  title?: string;
  files?: string[];
  activeFile?: string;
  code?: string[][];
  lineCount?: number;
  changeLabel?: string;
};

export const CodePanel: React.FC<CodePanelProps> = ({
  style,
  highlight = 13,
  title = 'index.html',
  files = ['src', 'index.html', 'styles.css', 'README.md'],
  activeFile = 'index.html',
  code = CODE,
  lineCount = 128,
  changeLabel = 'index.html dibuat',
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.45 + 0.55 * Math.sin(frame / 14);

  return (
    <div
      style={{
        display: 'flex',
        height: '100%',
        background: 'rgba(6,8,12,0.72)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 22,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          width: 236,
          borderRight: '1px solid rgba(255,255,255,0.07)',
          padding: '18px 14px',
          background: 'rgba(255,255,255,0.018)',
        }}
      >
        <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 2, color: COLORS.dim, marginBottom: 14}}>
          FILES
        </div>
        {files.map((name, i) => (
          <div
            key={name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '9px 8px',
              borderRadius: 8,
              background: name.trim() === activeFile ? 'rgba(224,161,90,0.12)' : 'transparent',
              border: name.trim() === activeFile ? '1px solid rgba(224,161,90,0.22)' : '1px solid transparent',
              fontFamily: FONT_MONO,
              fontSize: 13,
              color: name.trim() === activeFile ? COLORS.ink : COLORS.muted,
            }}
          >
            <span style={{color: name.includes('.') ? COLORS.amber : COLORS.dim, fontSize: 11}}>{name.includes('.') ? '·' : '▾'}</span>
            {name.trim()}
            {name.trim() === activeFile ? <span style={{marginLeft: 'auto', color: COLORS.success, fontSize: 10}}>M</span> : null}
          </div>
        ))}
        <div style={{marginTop: 22, padding: 10, borderRadius: 10, border: '1px solid rgba(52,211,153,0.22)', background: 'rgba(52,211,153,0.07)'}}>
          <div style={{fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.4, color: COLORS.success}}>+ {lineCount} BARIS</div>
          <div style={{fontFamily: FONT, fontSize: 10, color: COLORS.dim, marginTop: 4}}>{changeLabel}</div>
        </div>
      </div>

      <div style={{flex: 1, padding: '18px 22px', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14}}>
          <span style={{width: 8, height: 8, borderRadius: 99, background: COLORS.success, boxShadow: `0 0 12px ${COLORS.success}`}} />
          <span style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.muted}}>{title}</span>
          <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 10, color: COLORS.dim}}>UTF-8</span>
        </div>
        <div style={{fontFamily: FONT_MONO, fontSize: 13.5, lineHeight: 1.62, whiteSpace: 'pre'}}>
          {code.map(([line], i) => {
            const active = i === highlight;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 12,
                  margin: '0 -8px',
                  padding: '0 8px',
                  borderRadius: 5,
                  background: active ? `rgba(224,161,90,${0.08 + pulse * 0.08})` : 'transparent',
                  borderLeft: active ? `2px solid ${COLORS.amber}` : '2px solid transparent',
                }}
              >
                <span style={{width: 22, textAlign: 'right', color: 'rgba(255,255,255,0.2)', fontSize: 11, paddingTop: 2}}>{i + 1}</span>
                <span style={{color: '#d8d2cc'}} dangerouslySetInnerHTML={{__html: line}} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
