import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {SceneFrame} from '../components/SceneFrame';
import {ArrowIcon, CheckIcon, Cursor, Kicker, SparkleIcon} from '../components/ui';
import {localCue, seeded} from '../lib';
import {COLORS, FONT, FONT_BODY, FONT_MONO} from '../theme';
import {SceneData} from '../types';

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const pop = (frame: number, delay: number, fps: number, damping = 15, stiffness = 150) =>
  spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.7}});

const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], CLAMP);

const PAPER_INK = 'rgba(244,246,250,0.9)';

type Block = {label: string; note: string};

const Paper: React.FC<{
  width: number;
  height: number;
  rotate?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({width, height, rotate = -3, style, children}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 26,
      background: 'linear-gradient(160deg, rgba(30,32,38,0.96), rgba(12,13,16,0.98))',
      border: '1px solid rgba(255,255,255,0.14)',
      boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
      transform: `rotate(${rotate}deg)`,
      position: 'relative',
      ...style,
    }}
  >
    <div style={{position: 'absolute', top: -14, left: '50%', width: 120, height: 28, marginLeft: -60, background: 'rgba(255,255,255,0.16)', borderRadius: 4, transform: 'rotate(-2deg)'}} />
    {children}
  </div>
);

const Stroke: React.FC<{frame: number; start: number; dur?: number; children: React.ReactNode; w?: number; h?: number}> = ({
  frame,
  start,
  dur = 26,
  children,
  w = 600,
  h = 700,
}) => {
  const t = interpolate(frame, [start, start + dur], [1, 0], CLAMP);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0}}>
      <g stroke={PAPER_INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={4000} strokeDashoffset={4000 * t}>
        {children}
      </g>
    </svg>
  );
};

const AppWindow: React.FC<{
  url: string;
  title: string;
  placeholder: string;
  addLabel: string;
  items: string[];
  typed?: string;
  typedCount?: number;
  added?: number;
  checkedIndex?: number;
  style?: React.CSSProperties;
  scale?: number;
}> = ({url, title, placeholder, addLabel, items, typed = '', typedCount = 0, added = 0, checkedIndex = -1, style, scale = 1}) => {
  const shown = items.slice(0, 2 + added);
  return (
    <div style={{width: 860, ...style}}>
      <GlassCard style={{padding: 0, overflow: 'hidden'}} intensity={0.3}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)'}}>
          <span style={{width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.22)'}} />
          <span style={{width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.16)'}} />
          <span style={{width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.12)'}} />
          <div style={{flex: 1, marginLeft: 10, padding: '8px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', fontFamily: FONT_MONO, fontSize: 22, color: COLORS.muted}}>
            {url}
          </div>
        </div>
        <div style={{padding: 34}}>
          <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: COLORS.ink, marginBottom: 26}}>{title}</div>
          <div style={{display: 'flex', gap: 12, marginBottom: 26}}>
            <div style={{flex: 1, padding: '18px 20px', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: FONT_BODY, fontSize: 26, color: typedCount > 0 ? COLORS.ink : COLORS.muted}}>
              {typedCount > 0 ? typed.slice(0, typedCount) : placeholder}
              {typedCount > 0 && typedCount < typed.length ? '|' : ''}
            </div>
            <div style={{padding: '18px 26px', borderRadius: 14, background: COLORS.accent, color: '#04121a', fontFamily: FONT, fontSize: 26, fontWeight: 800}}>
              {addLabel}
            </div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {shown.map((item, i) => {
              const checked = i === checkedIndex;
              return (
                <div key={item} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px', borderRadius: 14, background: checked ? 'rgba(74,222,128,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${checked ? 'rgba(74,222,128,0.35)' : 'rgba(255,255,255,0.08)'}`}}>
                  <span style={{width: 30, height: 30, borderRadius: 8, border: `2px solid ${checked ? COLORS.success : 'rgba(255,255,255,0.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    {checked ? <CheckIcon size={20} /> : null}
                  </span>
                  <span style={{fontFamily: FONT_BODY, fontSize: 27, color: checked ? COLORS.muted : COLORS.ink, textDecoration: checked ? 'line-through' : 'none'}}>
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export const SketchHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; titleTop: string; titleBottom: string; question: string; verdict: string};
  const coretan = localCue(scene, 'coretan');
  const jadi = localCue(scene, 'jadi');
  const a = pop(frame, 4, fps, 14, 120);
  const b = pop(frame, 14, fps, 14, 120);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <CameraRig keys={[{at: 0, zoom: 1}, {at: 240, zoom: 1.05}]} style={{alignItems: 'center'}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 210}}>
            <Kicker>{p.kicker}</Kicker>
            <div style={{marginTop: 34, transform: `scale(${0.9 + a * 0.1})`, opacity: fade(frame, 0, 10)}}>
              <Paper width={720} height={520} rotate={-3}>
                <Stroke frame={frame} start={coretan} w={720} h={520} dur={34}>
                  <rect x={54} y={54} width={612} height={86} rx={12} />
                  <rect x={54} y={170} width={40} height={40} rx={8} />
                  <line x1={112} y1={190} x2={600} y2={190} />
                  <rect x={54} y={240} width={40} height={40} rx={8} />
                  <line x1={112} y1={260} x2={540} y2={260} />
                  <rect x={54} y={310} width={40} height={40} rx={8} />
                  <line x1={112} y1={330} x2={570} y2={330} />
                  <rect x={440} y={390} width={226} height={74} rx={16} />
                  <line x1={486} y1={428} x2={560} y2={428} />
                  <line x1={523} y1={412} x2={523} y2={444} />
                </Stroke>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 4, color: 'rgba(255,255,255,0.45)'}}>
                  SPIDOL • KERTAS • 30 DETIK
                </div>
              </Paper>
            </div>
            <div style={{marginTop: 70, textAlign: 'center'}}>
              <div style={{fontFamily: FONT, fontSize: 92, fontWeight: 900, letterSpacing: -2, color: COLORS.ink, opacity: fade(frame, 6, 20), transform: `translateY(${(1 - a) * 40}px)`}}>
                {p.titleTop}
              </div>
              <div style={{fontFamily: FONT, fontSize: 92, fontWeight: 900, letterSpacing: -2, color: COLORS.accent, opacity: fade(frame, 12, 26), transform: `translateY(${(1 - b) * 40}px)`}}>
                {p.titleBottom}
              </div>
            </div>
            <div style={{marginTop: 40, display: 'flex', gap: 18, alignItems: 'center'}}>
              <div style={{padding: '14px 26px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.22)', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: COLORS.ink, opacity: fade(frame, 24, 36)}}>
                {p.question}
              </div>
              <div style={{padding: '14px 26px', borderRadius: 999, background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.35)', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: COLORS.success, opacity: fade(frame, jadi, jadi + 12)}}>
                {p.verdict}
              </div>
            </div>
          </div>
        </CameraRig>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchSketch: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; paperLabel: string; blocks: Block[]; verdict: string};
  const sketsa = localCue(scene, 'sketsa');
  const spidol = localCue(scene, 'spidol');
  const show = (i: number) => fade(frame, spidol + i * 8, spidol + i * 8 + 10);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 190}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 22, fontFamily: FONT, fontSize: 84, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <div style={{marginTop: 44, position: 'relative'}}>
            <Paper width={800} height={860} rotate={-2}>
              <Stroke frame={frame} start={sketsa} w={800} h={860} dur={46}>
                <rect x={60} y={60} width={680} height={110} rx={14} />
                <line x1={96} y1={118} x2={380} y2={118} />
                <rect x={60} y={214} width={52} height={52} rx={10} />
                <line x1={136} y1={242} x2={650} y2={242} />
                <rect x={60} y={300} width={52} height={52} rx={10} />
                <line x1={136} y1={328} x2={590} y2={328} />
                <rect x={60} y={386} width={52} height={52} rx={10} />
                <line x1={136} y1={414} x2={620} y2={414} />
                <rect x={60} y={500} width={680} height={2} />
                <rect x={60} y={540} width={300} height={70} rx={12} />
                <rect x={430} y={640} width={310} height={96} rx={18} />
                <line x1={486} y1={688} x2={588} y2={688} />
                <line x1={537} y1={664} x2={537} y2={712} />
              </Stroke>
              {p.blocks.map((block, i) => (
                <div key={block.label} style={{position: 'absolute', left: 560 - i * 40, top: 250 + i * 90, opacity: show(i), transform: `translateX(${(1 - show(i)) * 24}px)`, textAlign: 'right'}}>
                  <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: COLORS.accent, letterSpacing: 1}}>{block.label}</div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 20, color: COLORS.muted}}>{block.note}</div>
                </div>
              ))}
              <div style={{position: 'absolute', top: 26, right: 30, padding: '8px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.25)', fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.muted}}>
                {p.paperLabel}
              </div>
            </Paper>
          </div>
          <div style={{marginTop: 40, padding: '14px 30px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: COLORS.ink, opacity: fade(frame, spidol + 30, spidol + 42)}}>
            {p.verdict}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchUpload: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; prompt: string; attachment: string; sendLabel: string; verdict: string};
  const foto = localCue(scene, 'foto');
  const perintah = localCue(scene, 'perintah');
  const fungsi = localCue(scene, 'fungsi');
  const chars = Math.floor(fade(frame, perintah, perintah + 70) * p.prompt.length);
  const send = pop(frame, fungsi, fps, 12, 180);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 220}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 22, fontFamily: FONT, fontSize: 84, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <GlassCard style={{marginTop: 56, width: 880, padding: 34}} intensity={0.26}>
            <div style={{display: 'flex', gap: 20, alignItems: 'center', opacity: fade(frame, foto, foto + 12)}}>
              <div style={{width: 132, height: 132, borderRadius: 18, border: '1px solid rgba(255,255,255,0.18)', background: 'linear-gradient(150deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))', position: 'relative', overflow: 'hidden'}}>
                <svg width={132} height={132} viewBox="0 0 132 132">
                  <g stroke={PAPER_INK} strokeWidth={3} fill="none" strokeLinecap="round">
                    <rect x={18} y={18} width={96} height={30} rx={6} />
                    <rect x={18} y={60} width={16} height={16} rx={4} />
                    <line x1={42} y1={68} x2={104} y2={68} />
                    <rect x={18} y={88} width={16} height={16} rx={4} />
                    <line x1={42} y1={96} x2={92} y2={96} />
                  </g>
                </svg>
              </div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: COLORS.ink}}>{p.attachment}</div>
                <div style={{fontFamily: FONT_BODY, fontSize: 22, color: COLORS.muted, marginTop: 6}}>foto sketsa • 1 gambar</div>
              </div>
              <div style={{padding: '10px 18px', borderRadius: 999, background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.35)', fontFamily: FONT_MONO, fontSize: 18, letterSpacing: 2, color: COLORS.accent}}>
                TERLAMPIR
              </div>
            </div>
            <div style={{marginTop: 30, padding: '26px 28px', borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', fontFamily: FONT_BODY, fontSize: 32, lineHeight: 1.45, color: COLORS.ink, minHeight: 150}}>
              {p.prompt.slice(0, chars)}
              {chars < p.prompt.length ? <span style={{opacity: frame % 20 < 10 ? 1 : 0, color: COLORS.accent}}>|</span> : null}
            </div>
            <div style={{marginTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', gap: 10}}>
                {['PERAN', 'KONTEKS', 'BATASAN'].map((chip, i) => (
                  <span key={chip} style={{padding: '8px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.16)', fontFamily: FONT_MONO, fontSize: 17, letterSpacing: 1.5, color: COLORS.muted, opacity: fade(frame, perintah + 10 + i * 8, perintah + 20 + i * 8)}}>
                    {chip}
                  </span>
                ))}
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${0.85 + send * 0.15})`, opacity: fade(frame, fungsi, fungsi + 10)}}>
                <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.ink}}>{p.sendLabel}</span>
                <div style={{width: 64, height: 64, borderRadius: 20, background: COLORS.accent, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <ArrowIcon size={30} color="#04121a" />
                </div>
              </div>
            </div>
          </GlassCard>
          <div style={{marginTop: 40, padding: '14px 30px', borderRadius: 999, background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.35)', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: COLORS.success, opacity: fade(frame, fungsi + 12, fungsi + 24)}}>
            {p.verdict}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchBuild: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; chips: string[]; lines: string[]; verdict: string};
  const layout = localCue(scene, 'layout');
  const rumus = localCue(scene, 'rumus');
  const kode = localCue(scene, 'kode');
  const shown = Math.floor(fade(frame, layout, kode - 10) * p.lines.length);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 200}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 22, fontFamily: FONT, fontSize: 84, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <div style={{marginTop: 50, display: 'flex', gap: 26, alignItems: 'stretch'}}>
            <Paper width={300} height={380} rotate={-4} style={{padding: 22}}>
              <svg width={256} height={336} viewBox="0 0 256 336">
                <g stroke={PAPER_INK} strokeWidth={3} fill="none" strokeLinecap="round">
                  <rect x={14} y={14} width={228} height={44} rx={8} />
                  <rect x={14} y={82} width={22} height={22} rx={5} />
                  <line x1={48} y1={93} x2={224} y2={93} />
                  <rect x={14} y={124} width={22} height={22} rx={5} />
                  <line x1={48} y1={135} x2={200} y2={135} />
                  <rect x={14} y={166} width={22} height={22} rx={5} />
                  <line x1={48} y1={177} x2={210} y2={177} />
                  <rect x={120} y={236} width={122} height={44} rx={10} />
                  <line x1={152} y1={258} x2={212} y2={258} />
                </g>
              </svg>
            </Paper>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <ArrowIcon size={52} color={COLORS.accent} />
            </div>
            <GlassCard style={{width: 520, padding: 26}} intensity={0.22}>
              <div style={{display: 'flex', gap: 8, marginBottom: 18}}>
                <span style={{width: 10, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.25)'}} />
                <span style={{width: 10, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.18)'}} />
                <span style={{width: 10, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.12)'}} />
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 22, lineHeight: 1.55, color: COLORS.ink}}>
                {p.lines.map((line, i) => (
                  <div key={line} style={{opacity: i < shown ? 1 : 0, transform: `translateX(${i < shown ? 0 : -12}px)`, color: i < shown ? COLORS.ink : 'transparent'}}>
                    <span style={{color: 'rgba(255,255,255,0.28)', marginRight: 14}}>{String(i + 1).padStart(2, '0')}</span>
                    {line}
                  </div>
                ))}
                <div style={{marginTop: 6, color: COLORS.accent, opacity: frame % 30 < 15 ? 1 : 0.2}}>▍</div>
              </div>
            </GlassCard>
          </div>
          <div style={{marginTop: 44, display: 'flex', gap: 14}}>
            {p.chips.map((chip, i) => (
              <span key={chip} style={{padding: '12px 22px', borderRadius: 999, background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.3)', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: COLORS.accent, opacity: fade(frame, rumus + i * 10, rumus + i * 10 + 12), transform: `translateY(${(1 - pop(frame, rumus + i * 10, fps, 14, 160)) * 20}px)`}}>
                {chip}
              </span>
            ))}
          </div>
          <div style={{marginTop: 34, padding: '14px 30px', borderRadius: 999, background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.35)', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: COLORS.success, opacity: fade(frame, kode, kode + 12)}}>
            {p.verdict}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchPreview: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; url: string; appTitle: string; placeholder: string; addLabel: string; items: string[]; verdict: string};
  const preview = localCue(scene, 'preview');
  const enter = pop(frame, preview, fps, 13, 140);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <CameraRig keys={[{at: 0, zoom: 0.96}, {at: 150, zoom: 1.04}]} style={{alignItems: 'center'}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 220}}>
            <Kicker>{p.kicker}</Kicker>
            <div style={{marginTop: 22, fontFamily: FONT, fontSize: 84, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
            <div style={{marginTop: 60, transform: `scale(${0.88 + enter * 0.12}) translateY(${(1 - enter) * 60}px)`, opacity: fade(frame, preview, preview + 12)}}>
              <AppWindow url={p.url} title={p.appTitle} placeholder={p.placeholder} addLabel={p.addLabel} items={p.items} />
            </div>
            <div style={{marginTop: 44, padding: '14px 30px', borderRadius: 999, background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.35)', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: COLORS.accent, opacity: fade(frame, preview + 20, preview + 32)}}>
              {p.verdict}
            </div>
          </div>
        </CameraRig>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchInteract: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; title: string; url: string; appTitle: string; placeholder: string; typed: string; addLabel: string; items: string[]; verdict: string};
  const preview = localCue(scene, 'preview');
  const enter = pop(frame, preview, fps, 13, 150);
  const ketik = localCue(scene, 'ketik');
  const tambah = localCue(scene, 'tambah');
  const centang = localCue(scene, 'centang');
  const typedCount = Math.floor(fade(frame, ketik + 8, tambah - 8) * p.typed.length);
  const added = frame >= tambah ? 1 : 0;
  const checked = frame >= centang + 14 ? 1 : -1;
  const click = pop(frame, tambah, fps, 10, 220);
  const cursorX = interpolate(frame, [ketik, tambah, tambah + 18, centang + 8], [300, 520, 760, 420], CLAMP);
  const cursorY = interpolate(frame, [ketik, tambah, tambah + 18, centang + 8], [430, 430, 470, 640], CLAMP);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 220}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 22, fontFamily: FONT, fontSize: 84, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.title}</div>
          <div style={{marginTop: 60, position: 'relative', transform: `scale(${0.9 + enter * 0.1}) translateY(${(1 - enter) * 50}px)`, opacity: Math.min(1, enter * 1.2)}}>
            <AppWindow
              url={p.url}
              title={p.appTitle}
              placeholder={p.placeholder}
              addLabel={p.addLabel}
              items={p.items}
              typed={p.typed}
              typedCount={typedCount}
              added={added}
              checkedIndex={checked}
            />
            <div style={{position: 'absolute', left: cursorX, top: cursorY, transform: `scale(${1 + click * 0.12})`}}>
              <Cursor size={44} />
            </div>
          </div>
          <div style={{marginTop: 44, padding: '14px 30px', borderRadius: 999, background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.35)', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: COLORS.success, opacity: fade(frame, centang + 20, centang + 32)}}>
            {p.verdict}
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchPayoff: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {kicker: string; titleTop: string; titleBottom: string; counter: string; counterLabel: string; verdict: string};
  const coretan = localCue(scene, 'coretan');
  const nol = localCue(scene, 'nol');
  const left = pop(frame, coretan, fps, 14, 130);
  const right = pop(frame, coretan + 20, fps, 14, 130);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 230}}>
          <Kicker>{p.kicker}</Kicker>
          <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 26}}>
            <div style={{opacity: left, transform: `translateX(${(1 - left) * -40}px)`}}>
              <Paper width={330} height={400} rotate={-5}>
                <svg width={330} height={400} viewBox="0 0 330 400">
                  <g stroke={PAPER_INK} strokeWidth={3} fill="none" strokeLinecap="round">
                    <rect x={26} y={26} width={278} height={50} rx={8} />
                    <rect x={26} y={98} width={24} height={24} rx={5} />
                    <line x1={62} y1={110} x2={282} y2={110} />
                    <rect x={26} y={142} width={24} height={24} rx={5} />
                    <line x1={62} y1={154} x2={250} y2={154} />
                    <rect x={26} y={186} width={24} height={24} rx={5} />
                    <line x1={62} y1={198} x2={266} y2={198} />
                    <rect x={170} y={300} width={134} height={48} rx={10} />
                  </g>
                </svg>
              </Paper>
            </div>
            <ArrowIcon size={54} color={COLORS.accent} />
            <div style={{opacity: right, transform: `translateX(${(1 - right) * 40}px)`}}>
              <GlassCard style={{width: 360, padding: 24}} intensity={0.3}>
                <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>Daftar Tugas</div>
                {['Belajar AI', 'Bikin Shorts', 'Publish'].map((item, i) => (
                  <div key={item} style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.05)'}}>
                    <span style={{width: 20, height: 20, borderRadius: 6, border: `2px solid ${i === 0 ? COLORS.success : 'rgba(255,255,255,0.3)'}`}} />
                    <span style={{fontFamily: FONT_BODY, fontSize: 22, color: i === 0 ? COLORS.muted : COLORS.ink, textDecoration: i === 0 ? 'line-through' : 'none'}}>{item}</span>
                  </div>
                ))}
              </GlassCard>
            </div>
          </div>
          <div style={{marginTop: 70, textAlign: 'center'}}>
            <div style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, letterSpacing: -1.5, color: COLORS.ink}}>{p.titleTop}</div>
            <div style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, letterSpacing: -1.5, color: COLORS.accent, marginTop: 6}}>{p.titleBottom}</div>
          </div>
          <div style={{marginTop: 44, display: 'flex', alignItems: 'baseline', gap: 16, opacity: fade(frame, nol, nol + 14)}}>
            <span style={{fontFamily: FONT, fontSize: 120, fontWeight: 900, color: COLORS.success, lineHeight: 1}}>{p.counter}</span>
            <span style={{fontFamily: FONT_MONO, fontSize: 24, letterSpacing: 3, color: COLORS.muted}}>{p.counterLabel}</span>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};

export const SketchCTA: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = scene.props as {brand: string; tagline: string; question: string; commentLabel: string; subscribeLabel: string};
  const tanya = localCue(scene, 'tanya');
  const komentar = localCue(scene, 'komentar');
  const subscribe = localCue(scene, 'subscribe');
  const sub = pop(frame, subscribe, fps, 11, 190);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame duration={scene.endFrame - scene.startFrame}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 300}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: fade(frame, 0, 12)}}>
            <SparkleIcon size={44} />
            <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, letterSpacing: 6, color: COLORS.ink}}>{p.brand}</span>
          </div>
          <div style={{marginTop: 12, fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 4, color: COLORS.muted}}>{p.tagline}</div>
          <div style={{marginTop: 70, width: 820, textAlign: 'center', fontFamily: FONT, fontSize: 68, fontWeight: 900, lineHeight: 1.1, letterSpacing: -1.2, color: COLORS.ink, opacity: fade(frame, tanya, tanya + 14)}}>
            {p.question}
          </div>
          <div style={{marginTop: 54, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 28px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', opacity: fade(frame, komentar, komentar + 12)}}>
            <span style={{fontSize: 30}}>💬</span>
            <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: COLORS.ink}}>{p.commentLabel}</span>
          </div>
          <div style={{marginTop: 60, transform: `scale(${0.9 + sub * 0.1})`, opacity: fade(frame, subscribe, subscribe + 10)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '22px 44px', borderRadius: 18, background: '#ff0033', boxShadow: '0 24px 60px rgba(255,0,51,0.35)'}}>
              <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 900, letterSpacing: 1, color: '#fff'}}>{p.subscribeLabel}</span>
              <ArrowIcon size={30} color="#fff" />
            </div>
          </div>
        </div>
      </SceneFrame>
    </AbsoluteFill>
  );
};
