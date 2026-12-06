import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {SceneFrame} from '../components/SceneFrame';
import {ArrowIcon, CheckIcon, Cursor, Kicker, SparkleIcon, TypingDots} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_BODY, FONT_MONO, STYLE, glassStyle} from '../theme';
import {SceneData} from '../types';


const Panel: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div style={{...glassStyle, borderRadius: STYLE.radii.card, position: 'relative', overflow: 'hidden', ...style}}>{children}</div>
);

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const pop = (frame: number, delay: number, fps: number, damping = 15, stiffness = 150) =>
  spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.7}});

const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], CLAMP);

const WifiIcon: React.FC<{size?: number; color?: string; off?: boolean}> = ({size = 48, color = COLORS.ink, off = false}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{position: 'relative'}}>
    <g stroke={color} strokeWidth={3.4} fill="none" strokeLinecap="round">
      <path d="M8 18a24 24 0 0 1 32 0" />
      <path d="M14 25a16 16 0 0 1 20 0" />
      <path d="M20 32a8 8 0 0 1 8 0" />
      <circle cx="24" cy="38" r="2.4" fill={color} stroke="none" />
    </g>
    {off ? <line x1="8" y1="8" x2="40" y2="40" stroke={COLORS.danger} strokeWidth={4} strokeLinecap="round" /> : null}
  </svg>
);

const Badge: React.FC<{children: React.ReactNode; tone?: 'accent' | 'success' | 'danger'; style?: React.CSSProperties}> = ({
  children,
  tone = 'accent',
  style,
}) => {
  const color = tone === 'success' ? COLORS.success : tone === 'danger' ? COLORS.danger : COLORS.accent;
  return (
    <div
      style={{
        padding: '10px 20px',
        borderRadius: 999,
        border: `1px solid ${color}55`,
        background: `${color}1a`,
        fontFamily: FONT_MONO,
        fontSize: 20,
        letterSpacing: 2,
        color,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const OfflineHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; titleBottom: string; toggleLabel: string; offLabel: string; prompt: string; verdict: string};
  const wifi = localCue(scene, 'wifi');
  const jalan = localCue(scene, 'jalan');
  const off = frame >= wifi;
  const knob = pop(frame, wifi, fps, 11, 220);
  const answer = fade(frame, jalan, jalan + 14);
  const typing = frame >= wifi + 6 && frame < jalan;
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 330}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 18, textAlign: 'center'}}>
            <div style={{fontFamily: FONT, fontSize: 96, fontWeight: 900, letterSpacing: -2, color: COLORS.ink}}>{p.title}</div>
            <div style={{fontFamily: FONT, fontSize: 62, fontWeight: 900, letterSpacing: -1, color: COLORS.accent}}>{p.titleBottom}</div>
          </div>
          <Panel style={{marginTop: 30, width: 840, padding: 24, flexShrink: 0}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <WifiIcon size={46} off={off} color={off ? COLORS.danger : COLORS.ink} />
                <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>{p.toggleLabel}</span>
              </div>
              <div style={{width: 108, height: 56, borderRadius: 999, padding: 6, background: off ? 'rgba(248,113,113,0.25)' : 'rgba(74,222,128,0.25)', border: `1px solid ${off ? 'rgba(248,113,113,0.5)' : 'rgba(74,222,128,0.5)'}`, display: 'flex', justifyContent: off ? 'flex-end' : 'flex-start'}}>
                <div style={{width: 44, height: 44, borderRadius: 22, background: off ? COLORS.danger : COLORS.success, transform: `scale(${0.9 + knob * 0.1})`}} />
              </div>
            </div>
            <div style={{marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <Badge tone={off ? 'danger' : 'success'}>{off ? p.offLabel : 'ONLINE'}</Badge>
              <span style={{fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.muted}}>LAPTOP • RAM 8 GB</span>
            </div>
            <div style={{marginTop: 24, padding: '18px 22px', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: FONT_BODY, fontSize: 26, color: COLORS.ink}}>
              {p.prompt}
            </div>
            <div style={{marginTop: 16, minHeight: 108, padding: '18px 22px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)'}}>
              {typing ? (
                <TypingDots frame={frame} color={COLORS.accent} />
              ) : (
                <div style={{opacity: answer}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 23, color: COLORS.success}}>def unik(data):</div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 23, color: COLORS.ink, opacity: 0.85}}>    return list(dict.fromkeys(data))</div>
                </div>
              )}
            </div>
          </Panel>
          <div style={{marginTop: 26, opacity: fade(frame, jalan, jalan + 12)}}>
            <Badge tone="success">{p.verdict}</Badge>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const OfflineInstall: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; apps: {name: string; tag: string; size: string; note: string}[]; badges: string[]; verdict: string};
  const ollama = localCue(scene, 'ollama');
  const lm = localCue(scene, 'lm');
  const os = localCue(scene, 'os');
  const a = pop(frame, ollama, fps, 13, 160);
  const b = pop(frame, lm, fps, 13, 160);
  const click = frame >= lm + 20;
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 330}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 18, fontFamily: FONT, fontSize: 82, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <div style={{marginTop: 44, display: 'flex', gap: 22}}>
            {p.apps.map((app, i) => {
              const enter = i === 0 ? a : b;
              return (
                <Panel key={app.name} style={{width: 400, padding: 26, flexShrink: 0, transform: `scale(${0.88 + enter * 0.12}) translateY(${(1 - enter) * 40}px)`, opacity: Math.min(1, enter * 1.4)}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: COLORS.ink}}>{app.name}</span>
                    <Badge>{app.tag}</Badge>
                  </div>
                  <div style={{marginTop: 10, fontFamily: FONT_BODY, fontSize: 22, color: COLORS.muted}}>{app.note}</div>
                  <div style={{marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span style={{fontFamily: FONT_MONO, fontSize: 20, color: COLORS.muted}}>{app.size}</span>
                    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', borderRadius: 12, background: i === 0 ? COLORS.accent : 'rgba(255,255,255,0.12)', color: i === 0 ? '#04121a' : COLORS.ink, fontFamily: FONT, fontSize: 22, fontWeight: 800}}>
                      DOWNLOAD <ArrowIcon size={20} color={i === 0 ? '#04121a' : COLORS.ink} />
                    </div>
                  </div>
                  {i === 1 && click ? (
                    <div style={{position: 'absolute', right: 70, bottom: 54, opacity: fade(frame, lm + 20, lm + 28)}}>
                      <Cursor size={40} />
                    </div>
                  ) : null}
                </Panel>
              );
            })}
          </div>
          <div style={{marginTop: 34, display: 'flex', gap: 12, opacity: fade(frame, os, os + 12)}}>
            {p.badges.map((badge) => (
              <Badge key={badge} tone="success">{badge}</Badge>
            ))}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const OfflineModel: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; models: {name: string; size: string; bar: number}[]; ramLabel: string; ramValue: string; gpuLabel: string; verdict: string};
  const qwen = localCue(scene, 'qwen');
  const ukuran = localCue(scene, 'ukuran');
  const ram = localCue(scene, 'ram');
  const gpu = localCue(scene, 'gpu');
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 18, fontFamily: FONT, fontSize: 82, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <Panel style={{marginTop: 34, width: 860, padding: 28, flexShrink: 0}}>
            {p.models.map((model, i) => {
              const enter = pop(frame, qwen + i * 10, fps, 14, 160);
              const grow = fade(frame, ukuran + i * 6, ukuran + 30 + i * 6);
              return (
                <div key={model.name} style={{marginBottom: 16, opacity: Math.min(1, enter * 1.5), transform: `translateX(${(1 - enter) * -30}px)`}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                    <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: COLORS.ink}}>{model.name}</span>
                    <span style={{fontFamily: FONT_MONO, fontSize: 24, color: COLORS.accent}}>{model.size}</span>
                  </div>
                  <div style={{marginTop: 10, height: 12, borderRadius: 8, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}>
                    <div style={{height: '100%', width: `${model.bar * grow * 100}%`, borderRadius: 8, background: `linear-gradient(90deg, ${COLORS.accent}, rgba(34,211,238,0.35))`}} />
                  </div>
                </div>
              );
            })}
            <div style={{marginTop: 8, display: 'flex', gap: 12, flexWrap: 'wrap'}}>
              <Badge tone="success" style={{opacity: fade(frame, ram, ram + 12)}}>
                {p.ramLabel} • {p.ramValue}
              </Badge>
              <Badge style={{opacity: fade(frame, gpu, gpu + 12)}}>{p.gpuLabel}</Badge>
            </div>
          </Panel>
          <div style={{marginTop: 28, opacity: fade(frame, gpu + 10, gpu + 22)}}>
            <Badge tone="success">{p.verdict}</Badge>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const OfflineRun: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; command: string; prompt: string; lines: string[]; offLabel: string; verdict: string};
  const offline = localCue(scene, 'offline');
  const kode = localCue(scene, 'kode');
  const jadi = localCue(scene, 'jadi');
  const cmdChars = Math.floor(fade(frame, offline, kode - 6) * p.command.length);
  const promptChars = Math.floor(fade(frame, kode, kode + 40) * p.prompt.length);
  const shown = Math.floor(fade(frame, kode + 40, jadi) * p.lines.length);
  const ok = pop(frame, jadi, fps, 12, 200);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 18, fontFamily: FONT, fontSize: 82, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <Panel style={{marginTop: 34, width: 880, padding: 0, overflow: 'hidden', flexShrink: 0}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 22px', borderBottom: '1px solid rgba(255,255,255,0.08)'}}>
              <span style={{width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.22)'}} />
              <span style={{width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.16)'}} />
              <span style={{width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.12)'}} />
              <div style={{flex: 1, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.muted}}>terminal</div>
              <Badge tone="danger" style={{padding: '6px 12px', fontSize: 15}}>{p.offLabel}</Badge>
            </div>
            <div style={{padding: '26px 30px', minHeight: 380, fontFamily: FONT_MONO, fontSize: 24, lineHeight: 1.55}}>
              <div style={{color: COLORS.success}}>$ {p.command.slice(0, cmdChars)}{cmdChars < p.command.length ? '▍' : ''}</div>
              <div style={{marginTop: 14, color: COLORS.ink}}>
                <span style={{color: COLORS.accent}}>{'>>> '}</span>
                {p.prompt.slice(0, promptChars)}
                {promptChars < p.prompt.length ? <span style={{opacity: frame % 20 < 10 ? 1 : 0}}>▍</span> : null}
              </div>
              <div style={{marginTop: 18}}>
                {p.lines.map((line, i) => (
                  <div key={line} style={{color: i === 0 ? COLORS.accent : COLORS.ink, opacity: i < shown ? 1 : 0}}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </Panel>
          <div style={{marginTop: 26, display: 'flex', gap: 14, alignItems: 'center', transform: `scale(${0.9 + ok * 0.1})`, opacity: fade(frame, jadi, jadi + 12)}}>
            <CheckIcon size={30} />
            <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.success}}>{p.verdict}</span>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const OfflinePerks: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; perks: {label: string; note: string}[]; counter: string; counterLabel: string; verdict: string};
  const gratis = localCue(scene, 'gratis');
  const kuota = localCue(scene, 'kuota');
  const data = localCue(scene, 'data');
  const stamps = [gratis, kuota, data];
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 330}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 18, fontFamily: FONT, fontSize: 80, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <div style={{marginTop: 46, display: 'flex', flexDirection: 'column', gap: 18, width: 820}}>
            {p.perks.map((perk, i) => {
              const enter = pop(frame, stamps[i], fps, 12, 200);
              return (
                <Panel key={perk.label} style={{padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${0.94 + enter * 0.06})`, opacity: Math.min(1, enter * 1.6)}}>
                  <div style={{width: 54, height: 54, borderRadius: 16, background: 'rgba(74,222,128,0.14)', border: '1px solid rgba(74,222,128,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <CheckIcon size={30} />
                  </div>
                  <div>
                    <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: COLORS.ink}}>{perk.label}</div>
                    <div style={{fontFamily: FONT_BODY, fontSize: 22, color: COLORS.muted}}>{perk.note}</div>
                  </div>
                </Panel>
              );
            })}
          </div>
          <div style={{marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 16, opacity: fade(frame, data + 10, data + 22)}}>
            <span style={{fontFamily: FONT, fontSize: 96, fontWeight: 900, color: COLORS.success, lineHeight: 1}}>{p.counter}</span>
            <span style={{fontFamily: FONT_MONO, fontSize: 22, letterSpacing: 3, color: COLORS.muted}}>{p.counterLabel}</span>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const OfflineCTA: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {brand: string; tagline: string; headline: string; saveLabel: string; subscribeLabel: string};
  const simpan = localCue(scene, 'simpan');
  const sub = localCue(scene, 'sub');
  const pulse = pop(frame, sub, fps, 11, 190);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: fade(frame, 0, 12)}}>
            <SparkleIcon size={44} />
            <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, letterSpacing: 6, color: COLORS.ink}}>{p.brand}</span>
          </div>
          <div style={{marginTop: 12, fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 4, color: COLORS.muted}}>{p.tagline}</div>
          <div style={{marginTop: 60, fontFamily: FONT, fontSize: 88, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink, textAlign: 'center', opacity: fade(frame, simpan, simpan + 14)}}>
            {p.headline}
          </div>
          <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 30px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', opacity: fade(frame, simpan + 10, simpan + 22)}}>
            <span style={{fontSize: 28}}>📌</span>
            <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: COLORS.ink}}>{p.saveLabel}</span>
          </div>
          <div style={{marginTop: 56, transform: `scale(${0.9 + pulse * 0.1})`, opacity: fade(frame, sub, sub + 10)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '22px 46px', borderRadius: 18, background: '#ff0033', boxShadow: '0 24px 60px rgba(255,0,51,0.35)'}}>
              <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 900, letterSpacing: 1, color: '#fff'}}>{p.subscribeLabel}</span>
              <ArrowIcon size={30} color="#fff" />
            </div>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};
