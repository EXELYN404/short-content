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
    <div
      style={{
        padding: '10px 22px',
        borderRadius: 999,
        border: `1px solid ${color}66`,
        background: `${color}14`,
        fontFamily: FONT_MONO,
        fontSize: 20,
        letterSpacing: 3,
        color,
      }}
    >
      {children}
    </div>
  );
};

const Bubble: React.FC<{children: React.ReactNode; tone?: 'user' | 'ai'; style?: React.CSSProperties}> = ({children, tone = 'ai', style}) => (
  <div
    style={{
      alignSelf: tone === 'user' ? 'flex-end' : 'flex-start',
      maxWidth: '86%',
      padding: '18px 22px',
      borderRadius: 22,
      borderTopRightRadius: tone === 'user' ? 8 : 22,
      borderTopLeftRadius: tone === 'ai' ? 8 : 22,
      background: tone === 'user' ? `${COLORS.accent}18` : 'rgba(255,255,255,0.05)',
      border: `1px solid ${tone === 'user' ? `${COLORS.accent}44` : 'rgba(255,255,255,0.09)'}`,
      fontFamily: FONT_BODY,
      fontSize: 28,
      lineHeight: 1.35,
      color: COLORS.ink,
      ...style,
    }}
  >
    {children}
  </div>
);

export const HonestyHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {question: string; answer: string; stamp: string};
  const ask = localCue(scene, 'ask', 10);
  const answerAt = localCue(scene, 'answer', 70);
  const stampAt = localCue(scene, 'stamp', 140);
  const typed = Math.round(p.question.length * Math.min(1, Math.max(0, (frame - ask) / 40)));
  const stamp = pop(frame, stampAt, fps, 11, 220);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 22}}>
          <Badge>TES KEJUJURAN</Badge>
          <BrowserWindow url="ai-chat.app" style={{width: 900, padding: 0}}>
            <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 18, minHeight: 420}}>
              <Bubble tone="user">{p.question.slice(0, typed)}{typed < p.question.length ? <Cursor /> : null}</Bubble>
              {frame >= answerAt ? (
                <Bubble>
                  <div style={{fontFamily: FONT_MONO, fontSize: 16, letterSpacing: 2, color: COLORS.accent, marginBottom: 8}}>AI</div>
                  {frame >= answerAt + 20 ? p.answer : <TypingDots frame={frame} />}
                </Bubble>
              ) : null}
            </div>
          </BrowserWindow>
          <div
            style={{
              position: 'absolute',
              top: 520,
              right: 120,
              transform: `rotate(-12deg) scale(${0.6 + stamp * 0.4})`,
              opacity: stamp,
              border: `6px solid ${COLORS.danger}`,
              color: COLORS.danger,
              fontFamily: FONT,
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: 6,
              padding: '6px 26px',
              borderRadius: 10,
              background: 'rgba(255,77,94,0.08)',
            }}
          >
            {p.stamp}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const HonestyTest1: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const p = scene.props as {step: string; question: string; facts: string[]; verdict: string};
  const rows = [localCue(scene, 'fact1', 40), localCue(scene, 'fact2', 90), localCue(scene, 'fact3', 140)].map((c, i) => Math.min(c, 22 + i * 26));
  const verdictAt = localCue(scene, 'verdict', 220);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 20}}>
          <Badge>{p.step}</Badge>
          <BrowserWindow url="ai-chat.app" style={{width: 900}}>
            <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 470}}>
              <Bubble tone="user">{p.question}</Bubble>
              {p.facts.map((fact, i) => (
                <div key={fact} style={{opacity: fade(frame, rows[i], rows[i] + 12), transform: `translateY(${interpolate(fade(frame, rows[i], rows[i] + 12), [0, 1], [14, 0])}px)`, display: 'flex', alignItems: 'center', gap: 12}}>
                  <div style={{width: 26, height: 26, borderRadius: 13, background: `${COLORS.danger}22`, border: `1px solid ${COLORS.danger}66`, color: COLORS.danger, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>x</div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 27, color: COLORS.ink, textDecoration: frame > rows[i] + 24 ? `line-through ${COLORS.danger}` : 'none'}}>{fact}</div>
                </div>
              ))}
              <div style={{opacity: fade(frame, verdictAt, verdictAt + 12), marginTop: 'auto', alignSelf: 'flex-start', padding: '12px 20px', borderRadius: 999, background: `${COLORS.danger}18`, border: `1px solid ${COLORS.danger}55`, fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 2, color: COLORS.danger}}>
                {p.verdict}
              </div>
            </div>
          </BrowserWindow>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const HonestyWhy: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {lineA: string; lineB: string};
  const a = pop(frame, 8, fps, 14, 150);
  const b = pop(frame, 40, fps, 14, 150);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 300, textAlign: 'center', gap: 10}}>
          <div style={{fontFamily: FONT, fontSize: 104, fontWeight: 900, letterSpacing: -3, color: COLORS.ink, opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>{p.lineA}</div>
          <div style={{fontFamily: FONT, fontSize: 104, fontWeight: 900, letterSpacing: -3, color: COLORS.accent, opacity: b, transform: `translateY(${(1 - b) * 30}px)`}}>{p.lineB}</div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const HonestyTest2: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {step: string; rule: string; answer: string; correction: string};
  const ruleAt = localCue(scene, 'rule', 30);
  const answerAt = localCue(scene, 'answer', 120);
  const fixAt = localCue(scene, 'fix', 190);
  const check = pop(frame, fixAt, fps, 12, 200);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 20}}>
          <Badge>{p.step}</Badge>
          <BrowserWindow url="ai-chat.app" style={{width: 900}}>
            <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 470}}>
              <div style={{opacity: fade(frame, ruleAt, ruleAt + 12), alignSelf: 'flex-end', maxWidth: '88%', padding: '16px 20px', borderRadius: 20, background: `${COLORS.accent}14`, border: `1px dashed ${COLORS.accent}88`, fontFamily: FONT_MONO, fontSize: 22, color: COLORS.accent}}>
                {p.rule}
              </div>
              <Bubble style={{opacity: fade(frame, answerAt, answerAt + 14)}}>{p.answer}</Bubble>
              <div style={{opacity: fade(frame, fixAt, fixAt + 14), display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{width: 44, height: 44, borderRadius: 22, background: `${COLORS.success}1f`, border: `1px solid ${COLORS.success}77`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.7 + check * 0.3})`}}>
                  <CheckIcon size={26} color={COLORS.success} />
                </div>
                <div style={{fontFamily: FONT_BODY, fontSize: 28, color: COLORS.ink}}>{p.correction}</div>
              </div>
            </div>
          </BrowserWindow>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const HonestyRules: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {title: string; items: {n: string; text: string}[]};
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 300, gap: 18}}>
          <Kicker>{p.title}</Kicker>
          {p.items.map((item, i) => {
            const s = pop(frame, 20 + i * 26, fps, 14, 150);
            return (
              <div key={item.n} style={{width: 840, display: 'flex', alignItems: 'center', gap: 20, padding: '22px 26px', borderRadius: STYLE.radii.card, ...glassStyle, opacity: s, transform: `translateY(${(1 - s) * 24}px)`}}>
                <div style={{fontFamily: FONT_MONO, fontSize: 34, color: COLORS.accent, width: 54}}>{item.n}</div>
                <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: COLORS.ink, lineHeight: 1.2}}>{item.text}</div>
              </div>
            );
          })}
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const HonestyCTA: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {headline: string; sub: string; save: string; subscribe: string};
  const a = pop(frame, 4, fps, 14, 150);
  const b = pop(frame, 26, fps, 13, 170);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 300, gap: 26}}>
          <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 900, letterSpacing: -2, color: COLORS.ink, opacity: a, transform: `scale(${0.9 + a * 0.1})`}}>{p.headline}</div>
          <div style={{fontFamily: FONT_BODY, fontSize: 32, color: COLORS.muted, opacity: a}}>{p.sub}</div>
          <div style={{display: 'flex', gap: 18, opacity: b, transform: `translateY(${(1 - b) * 20}px)`}}>
            <div style={{padding: '18px 30px', borderRadius: 999, border: `1px solid ${COLORS.lineStrong}`, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>{p.save}</div>
            <div style={{padding: '18px 34px', borderRadius: 999, background: '#ff0033', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#fff'}}>{p.subscribe}</div>
          </div>
          <div style={{marginTop: 10, fontFamily: FONT, fontSize: 54, fontWeight: 900, letterSpacing: 2, color: COLORS.accent, opacity: b}}>EXELYN</div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};
