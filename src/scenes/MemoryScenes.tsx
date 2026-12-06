import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {BrowserWindow} from '../components/BrowserWindow';
import {SceneFrame} from '../components/SceneFrame';
import {CheckIcon, Cursor, Kicker, TypingDots} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_BODY, FONT_MONO, STYLE, glassStyle} from '../theme';
import {SceneData} from '../types';

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pop = (frame: number, delay: number, fps: number, damping = 14, stiffness = 160) =>
  spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.7}});
const fade = (frame: number, start: number, end: number) => interpolate(frame, [start, end], [0, 1], CLAMP);

const Badge: React.FC<{children: React.ReactNode; tone?: 'accent' | 'danger'}> = ({children, tone = 'accent'}) => {
  const color = tone === 'danger' ? COLORS.danger : COLORS.accent;
  return (
    <div style={{padding: '10px 22px', borderRadius: 999, border: `1px solid ${color}66`, background: `${color}14`, fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 3, color}}>
      {children}
    </div>
  );
};

const Bubble: React.FC<{children: React.ReactNode; tone?: 'user' | 'ai'; style?: React.CSSProperties}> = ({children, tone = 'ai', style}) => (
  <div
    style={{
      alignSelf: tone === 'user' ? 'flex-end' : 'flex-start',
      maxWidth: '86%',
      padding: '16px 20px',
      borderRadius: 20,
      borderTopRightRadius: tone === 'user' ? 8 : 20,
      borderTopLeftRadius: tone === 'ai' ? 8 : 20,
      background: tone === 'user' ? `${COLORS.accent}18` : 'rgba(255,255,255,0.05)',
      border: `1px solid ${tone === 'user' ? `${COLORS.accent}44` : 'rgba(255,255,255,0.09)'}`,
      fontFamily: FONT_BODY,
      fontSize: 27,
      lineHeight: 1.35,
      color: COLORS.ink,
      ...style,
    }}
  >
    {children}
  </div>
);

const NoteCard: React.FC<{n: string; title: string; body: string; style?: React.CSSProperties}> = ({n, title, body, style}) => (
  <div style={{width: 840, padding: '20px 24px', borderRadius: STYLE.radii.card, display: 'flex', gap: 18, alignItems: 'flex-start', ...glassStyle, ...style}}>
    <div style={{fontFamily: FONT_MONO, fontSize: 30, color: COLORS.accent, minWidth: 46}}>{n}</div>
    <div>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: COLORS.ink}}>{title}</div>
      <div style={{marginTop: 6, fontFamily: FONT_BODY, fontSize: 24, color: COLORS.muted, lineHeight: 1.35}}>{body}</div>
    </div>
  </div>
);

export const MemoryHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {question: string; answer: string; stamp: string};
  const ask = localCue(scene, 'ask', 10);
  const answerAt = localCue(scene, 'answer', 60);
  const stampAt = localCue(scene, 'stamp', 120);
  const typed = Math.round(p.question.length * Math.min(1, Math.max(0, (frame - ask) / 36)));
  const stamp = pop(frame, stampAt, fps, 11, 220);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 20}}>
          <Badge>MEMORI AI</Badge>
          <BrowserWindow url="ai-chat.app" style={{width: 900}}>
            <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 18, minHeight: 400}}>
              <Bubble tone="user">{p.question.slice(0, typed)}{typed < p.question.length ? <Cursor /> : null}</Bubble>
              {frame >= answerAt ? (
                <Bubble>
                  <div style={{fontFamily: FONT_MONO, fontSize: 16, letterSpacing: 2, color: COLORS.accent, marginBottom: 8}}>AI</div>
                  {frame >= answerAt + 18 ? p.answer : <TypingDots frame={frame} />}
                </Bubble>
              ) : null}
            </div>
          </BrowserWindow>
          <div
            style={{
              position: 'absolute',
              top: 500,
              right: 130,
              transform: `rotate(-11deg) scale(${0.6 + stamp * 0.4})`,
              opacity: stamp,
              border: `6px solid ${COLORS.danger}`,
              color: COLORS.danger,
              fontFamily: FONT,
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: 5,
              padding: '6px 24px',
              borderRadius: 10,
              background: 'rgba(248,113,113,0.08)',
            }}
          >
            {p.stamp}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const MemoryProblem: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {lineA: string; lineB: string; notes: {n: string; title: string}[]};
  const a = pop(frame, 6, fps, 14, 150);
  const b = pop(frame, 34, fps, 14, 150);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 300, gap: 22}}>
          <div style={{fontFamily: FONT, fontSize: 92, fontWeight: 900, letterSpacing: -3, color: COLORS.ink, opacity: a, transform: `translateY(${(1 - a) * 26}px)`, textAlign: 'center'}}>{p.lineA}</div>
          <div style={{fontFamily: FONT, fontSize: 74, fontWeight: 900, letterSpacing: -2, color: COLORS.accent, opacity: b, transform: `translateY(${(1 - b) * 26}px)`}}>{p.lineB}</div>
          <div style={{display: 'flex', gap: 16, marginTop: 12}}>
            {p.notes.map((note, i) => {
              const s = pop(frame, 60 + i * 22, fps, 13, 170);
              return (
                <div key={note.n} style={{width: 250, height: 160, borderRadius: 24, border: `1px dashed ${COLORS.lineStrong}`, background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: s, transform: `translateY(${(1 - s) * 20}px)`}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 26, color: COLORS.accent}}>{note.n}</div>
                  <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: COLORS.ink, textAlign: 'center', padding: '0 12px'}}>{note.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const MemoryDaily: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const p = scene.props as {step: string; title: string; body: string; messages: string[]};
  const linkAt = localCue(scene, 'link', 40);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 18}}>
          <Badge>{p.step}</Badge>
          <BrowserWindow url="ai-chat.app" style={{width: 900}}>
            <div style={{padding: 24, display: 'flex', flexDirection: 'column', gap: 14, minHeight: 440}}>
              {p.messages.map((m, i) => {
                const s = fade(frame, 20 + i * 18, 32 + i * 18);
                return (
                  <Bubble key={m} tone={i % 2 === 0 ? 'user' : 'ai'} style={{opacity: s, transform: `translateY(${(1 - s) * 12}px)`}}>
                    {m}
                  </Bubble>
                );
              })}
              <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12, opacity: fade(frame, linkAt, linkAt + 14)}}>
                <div style={{flex: 1, height: 2, background: `linear-gradient(90deg, ${COLORS.accent}, transparent)`}} />
                <div style={{fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.accent}}>KONTEKS AKTIF</div>
              </div>
            </div>
          </BrowserWindow>
          <div style={{width: 840, display: 'flex', gap: 14, alignItems: 'center'}}>
            <CheckIcon size={26} color={COLORS.success} />
            <div style={{fontFamily: FONT_BODY, fontSize: 26, color: COLORS.muted}}>{p.body}</div>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const MemoryProfile: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {step: string; file: string; lines: string[]; reply: string};
  const pasteAt = localCue(scene, 'paste', 70);
  const replyAt = localCue(scene, 'reply', 150);
  const slide = pop(frame, pasteAt, fps, 15, 120);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 18}}>
          <Badge>{p.step}</Badge>
          <div style={{width: 860, borderRadius: 22, border: `1px solid ${COLORS.lineStrong}`, background: '#0b0b0d', overflow: 'hidden', opacity: Math.min(1, slide + 0.2), transform: `translateY(${(1 - slide) * -30}px)`}}>
            <div style={{height: 54, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', borderBottom: `1px solid ${COLORS.line}`}}>
              <div style={{width: 10, height: 10, borderRadius: 99, background: '#fb7185'}} />
              <div style={{width: 10, height: 10, borderRadius: 99, background: '#fbbf24'}} />
              <div style={{width: 10, height: 10, borderRadius: 99, background: '#34d399'}} />
              <div style={{marginLeft: 12, fontFamily: FONT_MONO, fontSize: 18, color: COLORS.muted}}>{p.file}</div>
            </div>
            <div style={{padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 10}}>
              {p.lines.map((line, i) => (
                <div key={line} style={{fontFamily: FONT_MONO, fontSize: 22, color: i === 0 ? COLORS.accent : COLORS.ink, opacity: fade(frame, 20 + i * 12, 32 + i * 12)}}>
                  {line}
                </div>
              ))}
            </div>
          </div>
          <div style={{opacity: fade(frame, replyAt, replyAt + 16), width: 860}}>
            <BrowserWindow url="ai-chat.app" style={{width: '100%'}}>
              <div style={{padding: 22}}>
                <Bubble>{p.reply}</Bubble>
              </div>
            </BrowserWindow>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const MemoryArchive: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {step: string; query: string; files: string[]};
  const typeAt = localCue(scene, 'type', 30);
  const typed = Math.round(p.query.length * Math.min(1, Math.max(0, (frame - typeAt) / 30)));
  const hit = pop(frame, typeAt + 50, fps, 12, 200);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 18}}>
          <Badge>{p.step}</Badge>
          <div style={{width: 860, padding: 22, borderRadius: STYLE.radii.card, ...glassStyle}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: `1px solid ${COLORS.line}`}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 22, color: COLORS.dim}}>/</div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, color: COLORS.ink}}>{p.query.slice(0, typed)}<span style={{opacity: 0.6}}>|</span></div>
            </div>
            <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10}}>
              {p.files.map((file, i) => {
                const isHit = i === 1;
                return (
                  <div key={file} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 14, background: isHit && frame > typeAt + 50 ? `${COLORS.accent}12` : 'rgba(255,255,255,0.02)', border: `1px solid ${isHit && frame > typeAt + 50 ? `${COLORS.accent}66` : COLORS.line}`, transform: isHit ? `scale(${0.98 + hit * 0.02})` : 'none'}}>
                    <div style={{fontFamily: FONT_MONO, fontSize: 18, color: isHit ? COLORS.accent : COLORS.dim}}>DOC</div>
                    <div style={{fontFamily: FONT_BODY, fontSize: 24, color: COLORS.ink}}>{file}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const MemoryCTA: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {headline: string; sub: string; save: string; subscribe: string};
  const a = pop(frame, 4, fps, 14, 150);
  const b = pop(frame, 24, fps, 13, 170);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 300, gap: 24}}>
          <div style={{fontFamily: FONT, fontSize: 82, fontWeight: 900, letterSpacing: -2, color: COLORS.ink, opacity: a, transform: `scale(${0.9 + a * 0.1})`, textAlign: 'center'}}>{p.headline}</div>
          <div style={{fontFamily: FONT_BODY, fontSize: 30, color: COLORS.muted, opacity: a}}>{p.sub}</div>
          <div style={{display: 'flex', gap: 18, opacity: b, transform: `translateY(${(1 - b) * 20}px)`}}>
            <div style={{padding: '18px 30px', borderRadius: 999, border: `1px solid ${COLORS.lineStrong}`, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>{p.save}</div>
            <div style={{padding: '18px 34px', borderRadius: 999, background: '#ff0033', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#fff'}}>{p.subscribe}</div>
          </div>
          <div style={{marginTop: 8, fontFamily: FONT, fontSize: 54, fontWeight: 900, letterSpacing: 2, color: COLORS.accent, opacity: b}}>EXELYN</div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};
