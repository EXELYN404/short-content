import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {BrowserWindow} from '../components/BrowserWindow';
import {SceneFrame} from '../components/SceneFrame';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_BODY, FONT_MONO, STYLE, glassStyle} from '../theme';
import {SceneData} from '../types';

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pop = (frame: number, delay: number, fps: number, damping = 14, stiffness = 160) =>
  spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.7}});
const fade = (frame: number, start: number, end: number) => interpolate(frame, [start, end], [0, 1], CLAMP);

const Badge: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{padding: '10px 22px', borderRadius: 999, border: `1px solid ${COLORS.accent}66`, background: `${COLORS.accent}14`, fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 3, color: COLORS.accent}}>
    {children}
  </div>
);

export const RepoHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {repo: string; desc: string; stars: string; today: string; badge: string};
  const card = pop(frame, 4, fps, 15, 140);
  const countAt = localCue(scene, 'stars', 60);
  const value = Math.round(interpolate(frame, [countAt, countAt + 40], [0, 18860], CLAMP));
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 20}}>
          <Badge>{p.badge}</Badge>
          <div style={{width: 880, padding: 30, borderRadius: STYLE.radii.card, ...glassStyle, opacity: card, transform: `translateY(${(1 - card) * 26}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.08)', border: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 20, color: COLORS.muted}}>GH</div>
              <div style={{fontFamily: FONT_MONO, fontSize: 30, color: COLORS.ink}}>{p.repo}</div>
            </div>
            <div style={{marginTop: 14, fontFamily: FONT_BODY, fontSize: 26, color: COLORS.muted, lineHeight: 1.35}}>{p.desc}</div>
            <div style={{marginTop: 22, display: 'flex', alignItems: 'flex-end', gap: 18}}>
              <div style={{fontFamily: FONT, fontSize: 76, fontWeight: 900, color: COLORS.ink, letterSpacing: -2}}>
                {value.toLocaleString('id-ID')}
              </div>
              <div style={{paddingBottom: 14, fontFamily: FONT_MONO, fontSize: 22, color: COLORS.accent}}>{p.stars}</div>
            </div>
            <div style={{marginTop: 6, fontFamily: FONT_MONO, fontSize: 24, color: COLORS.success}}>{p.today}</div>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const RepoProblem: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {leftTitle: string; rightTitle: string; ui: string[]};
  const l = pop(frame, 4, fps, 14, 150);
  const r = pop(frame, 30, fps, 14, 150);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 22}}>
          <div style={{display: 'flex', gap: 24, alignItems: 'stretch'}}>
            <div style={{width: 420, padding: 22, borderRadius: STYLE.radii.card, ...glassStyle, opacity: l, transform: `translateY(${(1 - l) * 24}px)`}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.muted}}>{p.leftTitle}</div>
              <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 9}}>
                {Array.from({length: 9}).map((_, i) => (
                  <div key={i} style={{height: 12, borderRadius: 6, width: `${70 + ((i * 37) % 28)}%`, background: 'rgba(255,255,255,0.16)'}} />
                ))}
              </div>
            </div>
            <div style={{width: 420, padding: 22, borderRadius: STYLE.radii.card, ...glassStyle, opacity: r, transform: `translateY(${(1 - r) * 24}px)`}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.accent}}>{p.rightTitle}</div>
              <div style={{marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 10}}>
                {p.ui.map((item, i) => (
                  <div key={item} style={{padding: '12px 18px', borderRadius: 12, border: `1px solid ${COLORS.lineStrong}`, background: 'rgba(255,255,255,0.05)', fontFamily: FONT_BODY, fontSize: 22, color: COLORS.ink, opacity: fade(frame, 40 + i * 12, 54 + i * 12)}}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const RepoPipeline: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {steps: string[]; frameworks: string[]; saving: string};
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 20}}>
          {p.steps.map((step, i) => {
            const s = pop(frame, 6 + i * 20, fps, 14, 160);
            return (
              <React.Fragment key={step}>
                <div style={{width: 780, padding: '20px 26px', borderRadius: 20, ...glassStyle, opacity: s, transform: `translateX(${(1 - s) * -22}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 22, color: COLORS.accent}}>{`0${i + 1}`}</div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 28, color: COLORS.ink}}>{step}</div>
                </div>
                {i < p.steps.length - 1 ? (
                  <div style={{width: 2, height: 26, background: `linear-gradient(180deg, ${COLORS.accent}88, transparent)`, opacity: fade(frame, 16 + i * 20, 30 + i * 20)}} />
                ) : null}
              </React.Fragment>
            );
          })}
          <div style={{display: 'flex', gap: 10, marginTop: 8}}>
            {p.frameworks.map((f, i) => (
              <div key={f} style={{padding: '10px 18px', borderRadius: 999, border: `1px solid ${COLORS.lineStrong}`, fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 1, color: COLORS.muted, opacity: fade(frame, 70 + i * 8, 84 + i * 8)}}>
                {f}
              </div>
            ))}
          </div>
          <div style={{marginTop: 10, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: COLORS.accent, opacity: fade(frame, 104, 120)}}>{p.saving}</div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const RepoDemo: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {q1: string; table: {name: string; price: string}[]; q2: string; days: string[]};
  const t1 = pop(frame, 10, fps, 14, 150);
  const t2 = pop(frame, 70, fps, 14, 150);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
          <BrowserWindow url="ai-chat.app" style={{width: 900}}>
            <div style={{padding: 22, display: 'flex', flexDirection: 'column', gap: 14, minHeight: 480}}>
              <div style={{alignSelf: 'flex-end', padding: '12px 18px', borderRadius: 16, background: `${COLORS.accent}18`, border: `1px solid ${COLORS.accent}44`, fontFamily: FONT_BODY, fontSize: 24, color: COLORS.ink}}>{p.q1}</div>
              <div style={{opacity: t1, transform: `translateY(${(1 - t1) * 14}px)`, borderRadius: 16, border: `1px solid ${COLORS.lineStrong}`, overflow: 'hidden'}}>
                {p.table.map((row, i) => (
                  <div key={row.name} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 18px', background: i % 2 ? 'rgba(255,255,255,0.03)' : 'transparent', fontFamily: FONT_BODY, fontSize: 24, color: COLORS.ink}}>
                    <span>{row.name}</span>
                    <span style={{fontFamily: FONT_MONO, color: COLORS.accent}}>{row.price}</span>
                  </div>
                ))}
              </div>
              <div style={{alignSelf: 'flex-end', padding: '12px 18px', borderRadius: 16, background: `${COLORS.accent}18`, border: `1px solid ${COLORS.accent}44`, fontFamily: FONT_BODY, fontSize: 24, color: COLORS.ink}}>{p.q2}</div>
              <div style={{opacity: t2, transform: `translateY(${(1 - t2) * 14}px)`, display: 'flex', gap: 10}}>
                {p.days.map((d, i) => (
                  <div key={d} style={{flex: 1, padding: '16px 10px', borderRadius: 12, textAlign: 'center', background: i === 2 ? `${COLORS.accent}18` : 'rgba(255,255,255,0.04)', border: `1px solid ${i === 2 ? `${COLORS.accent}66` : COLORS.line}`, fontFamily: FONT_MONO, fontSize: 18, color: COLORS.ink}}>{d}</div>
                ))}
              </div>
            </div>
          </BrowserWindow>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const RepoFacts: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {facts: {k: string; v: string}[]};
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320, gap: 18}}>
          {p.facts.map((fact, i) => {
            const s = pop(frame, 6 + i * 22, fps, 14, 160);
            return (
              <div key={fact.k} style={{width: 820, padding: '22px 26px', borderRadius: 20, ...glassStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: s, transform: `translateY(${(1 - s) * 18}px)`}}>
                <div style={{fontFamily: FONT_BODY, fontSize: 28, color: COLORS.muted}}>{fact.k}</div>
                <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: COLORS.ink}}>{fact.v}</div>
              </div>
            );
          })}
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};
