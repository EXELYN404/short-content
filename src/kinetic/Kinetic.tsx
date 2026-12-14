import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {KaraokeCaptions} from '../components/KaraokeCaptions';
import {VideoProps} from '../types';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = Easing.out(Easing.cubic);

export const K = {
  bg: '#070708', ink: '#ffffff', soft: 'rgba(255,255,255,0.62)', faint: 'rgba(255,255,255,0.25)',
  line: 'rgba(255,255,255,0.14)', glassFill: 'rgba(255,255,255,0.06)', glassBorder: 'rgba(255,255,255,0.16)',
  font: 'Inter, system-ui, sans-serif',
};

export type TextAnim = 'blurUp' | 'maskSlide' | 'tracking' | 'glowPop' | 'drawUnderline';
export type DiagramKind = 'stars' | 'textWall' | 'pipeline' | 'split' | 'bars' | 'logo' | 'scan' | 'list' | 'dualgraph' | 'shot' | 'brakes' | 'sizebars' | 'pains' | 'flow' | 'render' | 'bench';

export type KineticScene = {
  chapter: string; setup: string; headline: string; keyword: string;
  textAnim: TextAnim; diagram: DiagramKind; focus: {x: number; y: number}; headlineAt?: number;
};

export const KINETIC: Record<string, KineticScene> = {
  repo_hook: {chapter: 'TRENDING', setup: 'REPO PALING PANAS HARI INI', headline: 'NAIK 1.055 BINTANG DALAM SEHARI', keyword: '1.055', textAnim: 'glowPop', diagram: 'stars', focus: {x: 0.5, y: 0.46}},
  repo_problem: {chapter: 'MASALAH', setup: 'CARA AI BIASA MENJAWAB', headline: 'DINDING TEKS YANG TIDAK TERBACA', keyword: 'DINDING TEKS', textAnim: 'blurUp', diagram: 'textWall', focus: {x: 0.5, y: 0.42}},
  repo_pipeline: {chapter: 'CARA KERJA', setup: 'SATU BAHASA, EMPAT FRAMEWORK', headline: 'KODE RINGKAS JADI KOMPONEN', keyword: 'KOMPONEN', textAnim: 'maskSlide', diagram: 'pipeline', focus: {x: 0.5, y: 0.44}},
  repo_demo: {chapter: 'BUKTI', setup: 'REKAMAN PLAYGROUND ASLI', headline: 'KIRI KODE, KANAN TAMPILAN', keyword: 'TAMPILAN', textAnim: 'tracking', diagram: 'split', focus: {x: 0.5, y: 0.45}},
  repo_facts: {chapter: 'KENAPA PENTING', setup: 'DIBANDING JSON BIASA', headline: '67 PERSEN LEBIH HEMAT TOKEN', keyword: '67', textAnim: 'drawUnderline', diagram: 'bars', focus: {x: 0.5, y: 0.44}},
  repo_cta: {chapter: 'SIMPAN', setup: 'INFO MENARIK LAINNYA', headline: 'IKUTI EXELYN', keyword: 'EXELYN', textAnim: 'glowPop', diagram: 'logo', focus: {x: 0.5, y: 0.42}},
  artex_hook: {chapter: 'CELAH', setup: 'REPO PALING CEPAT NAIK', headline: 'AI YANG KERJANYA MENCARI CELAH', keyword: 'CELAH', textAnim: 'glowPop', diagram: 'scan', focus: {x: 0.5, y: 0.5}},
  artex_problem: {chapter: 'MASALAH', setup: 'SCANNER BIASA', headline: 'DAFTAR TANPA BUKTI', keyword: 'BUKTI', textAnim: 'blurUp', diagram: 'list', focus: {x: 0.5, y: 0.44}},
  artex_engine: {chapter: 'CARA KERJA', setup: 'PLANNER DAN WORKER', headline: 'TUJUAN JADI TUGAS, HASIL JADI DUA GRAF', keyword: 'DUA GRAF', textAnim: 'maskSlide', diagram: 'dualgraph', focus: {x: 0.5, y: 0.5}},
  artex_evidence: {chapter: 'BUKTI', setup: 'REKAMAN DARI DASHBOARD ASLI', headline: 'SETIAP TEMUAN PUNYA REQUEST DAN RESPONSE', keyword: 'RESPONSE', textAnim: 'tracking', diagram: 'shot', focus: {x: 0.5, y: 0.5}},
  artex_brakes: {chapter: 'REM', setup: 'SCOPE, IZIN, BUDGET', headline: 'OTONOMI YANG PUNYA REM', keyword: 'REM', textAnim: 'drawUnderline', diagram: 'brakes', focus: {x: 0.5, y: 0.46}},
  artex_cta: {chapter: 'SIMPAN', setup: 'INFO MENARIK LAINNYA', headline: 'IKUTI EXELYN', keyword: 'EXELYN', textAnim: 'glowPop', diagram: 'logo', focus: {x: 0.5, y: 0.42}},
  sculta_hook: {chapter: 'UKURAN', setup: 'REPO PALING CEPAT NAIK', headline: '3D ENGINE 1,7 MB PENGGANTI BLENDER', keyword: '1,7 MB', textAnim: 'glowPop', diagram: 'sizebars', focus: {x: 0.5, y: 0.5}},
  sculta_problem: {chapter: 'MASALAH', setup: 'BLENDER TANPA LAYAR', headline: '953 MB CUMA BUAT BIKIN MESH', keyword: '953 MB', textAnim: 'blurUp', diagram: 'pains', focus: {x: 0.5, y: 0.46}},
  sculta_engine: {chapter: 'CARA KERJA', setup: 'SATU BINARY RUST', headline: 'AGENT NULIS PERINTAH, KELUAR JADI GLB', keyword: 'GLB', textAnim: 'maskSlide', diagram: 'flow', focus: {x: 0.5, y: 0.44}},
  sculta_proof: {chapter: 'BUKTI', setup: 'RENDER ASLI DARI REPO', headline: 'EMPAT SUDUT, TANPA GPU', keyword: 'TANPA GPU', textAnim: 'tracking', diagram: 'render', focus: {x: 0.5, y: 0.48}},
  sculta_facts: {chapter: 'ANGKA', setup: 'DIBANDING HEADLESS BLENDER', headline: '77 KALI LEBIH CEPAT', keyword: '77', textAnim: 'drawUnderline', diagram: 'bench', focus: {x: 0.5, y: 0.46}},
  sculta_cta: {chapter: 'SIMPAN', setup: 'INFO MENARIK LAINNYA', headline: 'IKUTI EXELYN', keyword: 'EXELYN', textAnim: 'glowPop', diagram: 'logo', focus: {x: 0.5, y: 0.42}},
};

const Blob: React.FC<{x: number; y: number; r: number; o: number; speed: number; phase: number}> = ({x, y, r, o, speed, phase}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x + Math.sin(f / speed + phase) * 60 - r / 2, top: y + Math.cos(f / (speed * 1.3) + phase) * 80 - r / 2, width: r, height: r, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,255,255,${o}) 0%, rgba(255,255,255,0) 68%)`, filter: 'blur(90px)'}} />;
};

export const KineticBackground: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <AbsoluteFill style={{background: K.bg, overflow: 'hidden'}}>
    <Blob x={220} y={520} r={900} o={0.10} speed={210} phase={0} />
    <Blob x={860} y={1200} r={820} o={0.08} speed={260} phase={2.1} />
    <Blob x={540} y={1750} r={700} o={0.06} speed={320} phase={4.2} />
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)', backgroundSize: '90px 90px', backgroundPosition: `${(f * 0.5) % 90}px ${(f * 0.3) % 90}px`}} />
  </AbsoluteFill>
  );
};

const useCamera = (dur: number, keywordAt: number, focus: {x: number; y: number}) => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, dur], [1, 1.045], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const punch = interpolate(f, [keywordAt, keywordAt + 20, keywordAt + 80], [0, 0.03, 0], {...clamp, easing: easeOut});
  const exit = interpolate(f, [dur - 16, dur], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  return {
    transform: `translate(${Math.sin(f / 74) * 7}px, ${Math.cos(f / 96) * 9}px) rotate(${Math.sin(f / 120) * 0.4}deg) scale(${push + punch + exit * 0.05})`,
    transformOrigin: `${focus.x * 100}% ${focus.y * 100}%`,
    filter: `blur(${exit * 5}px)`,
    opacity: 1 - exit * 0.35,
  };
};

const Keyword: React.FC<{text: string; frame: number; glow: number}> = ({text, frame, glow}) => {
  const pulse = 0.85 + Math.sin(frame / 26) * 0.15;
  return <span style={{color: '#fff', textShadow: `0 0 ${28 + glow * 34}px rgba(255,255,255,${0.22 * pulse}), 0 0 ${70 + glow * 40}px rgba(255,255,255,${0.12 * pulse})`}}>{text}</span>;
};

const KineticText: React.FC<{scene: KineticScene; dur: number}> = ({scene, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const setupIn = interpolate(f, [2, 20], [0, 1], {...clamp, easing: easeOut});
  const headlineAt = scene.headlineAt ?? 12;
  const keywordAt = headlineAt + 26;
  const exit = interpolate(f, [dur - 22, dur], [0, 1], clamp);
  const words = scene.headline.split(' ');
  const kw = scene.keyword.toLowerCase().replace(/[^a-z0-9.]/g, '');
  const glow = interpolate(f, [keywordAt, keywordAt + 30], [0, 1], clamp);
  const wordStyle = (isKw: boolean, i: number): React.CSSProperties => {
    const delay = headlineAt + i * 4;
    if (scene.textAnim === 'maskSlide') {
      const p = spring({frame: f - delay, fps, config: {damping: 20, stiffness: 140, mass: 0.8}});
      return {display: 'inline-block', transform: `translateY(${(1 - p) * 105}%)`, opacity: p > 0.02 ? 1 : 0};
    }
    if (scene.textAnim === 'tracking') {
      const p = interpolate(f, [delay, delay + 24], [0, 1], {...clamp, easing: easeOut});
      return {display: 'inline-block', opacity: p, letterSpacing: `${interpolate(p, [0, 1], [10, -2])}px`, filter: `blur(${(1 - p) * 6}px)`};
    }
    const p = spring({frame: f - delay, fps, config: {damping: 14, stiffness: 120, mass: 0.7}});
    const isGlow = scene.textAnim === 'glowPop' && isKw;
    return {display: 'inline-block', opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 24}px) scale(${isGlow ? 0.92 + p * 0.08 : 1})`, filter: `blur(${(1 - p) * 12}px)`};
  };
  return (
    <div style={{position: 'absolute', left: 72, right: 72, top: 300, opacity: 1 - exit, transform: `translateY(${-exit * 16}px)`, filter: `blur(${exit * 10}px)`}}>
      <div style={{fontFamily: K.font, fontSize: 24, fontWeight: 500, letterSpacing: 5, textTransform: 'uppercase', color: K.soft, opacity: setupIn, transform: `translateY(${(1 - setupIn) * 18}px)`, filter: `blur(${(1 - setupIn) * 8}px)`}}>{scene.setup}</div>
      <div style={{marginTop: 26, display: 'flex', flexWrap: 'wrap', columnGap: 16, rowGap: 4, fontFamily: K.font, fontSize: scene.headline.length > 34 ? 62 : scene.headline.length > 24 ? 72 : 84, lineHeight: 1.06, fontWeight: 800, letterSpacing: -2, color: K.ink}}>
        {words.map((word, i) => {
          const isKw = word.toLowerCase().replace(/[^a-z0-9.]/g, '').startsWith(kw) && kw.length > 0;
          return (
            <span key={`${word}-${i}`} style={{overflow: 'hidden', display: 'inline-block', paddingBottom: 6}}>
              <span style={wordStyle(isKw, i)}>{isKw ? <Keyword text={word} frame={f} glow={glow} /> : word}</span>
            </span>
          );
        })}
      </div>
      {scene.textAnim === 'drawUnderline' ? <div style={{marginTop: 18, height: 3, width: `${interpolate(f, [keywordAt, keywordAt + 34], [0, 46], {...clamp, easing: easeOut})}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0.85), rgba(255,255,255,0))'}} /> : null}
    </div>
  );
};

const Glass: React.FC<React.PropsWithChildren<{style?: React.CSSProperties}>> = ({children, style}) => {
  const f = useCurrentFrame();
  const shimmer = (f * 0.6) % 320;
  return (
    <div style={{position: 'relative', borderRadius: 24, background: K.glassFill, border: `1px solid ${K.glassBorder}`, backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.22), 0 18px 46px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
      <div style={{position: 'absolute', top: 0, left: shimmer - 160, width: 160, height: '100%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.10), transparent)', transform: 'skewX(-14deg)'}} />
      {children}
    </div>
  );
};

const DashedLine: React.FC<{x1: number; y1: number; x2: number; y2: number; progress: number; speed?: number}> = ({x1, y1, x2, y2, progress, speed = 90}) => {
  const f = useCurrentFrame();
  const len = Math.hypot(x2 - x1, y2 - y1);
  const travel = (f % speed) / speed;
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.30)" strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={len - len * progress} />
      {progress > 0.98 ? <circle cx={x1 + (x2 - x1) * travel} cy={y1 + (y2 - y1) * travel} r={4} fill="rgba(255,255,255,0.9)" /> : null}
    </>
  );
};

const Node: React.FC<{x: number; y: number; label: string; delay: number; size?: number}> = ({x, y, label, delay, size = 118}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 12, stiffness: 150, mass: 0.6}});
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2 + Math.sin(f / 34 + delay) * 5, width: size, height: size, transform: `scale(${0.6 + s * 0.46 - (s > 1 ? (s - 1) * 0.06 : 0)})`, opacity: Math.min(1, s * 1.6)}}>
      <Glass style={{width: size, height: size, borderRadius: size / 2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontFamily: K.font, fontSize: 20, fontWeight: 700, letterSpacing: 1, color: K.ink, textAlign: 'center', padding: 6}}>{label}</span>
      </Glass>
    </div>
  );
};

const StarsDiagram: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const value = Math.round(interpolate(f, [10, Math.min(dur - 30, 150)], [0, 18860], clamp));
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 420}}>
      <svg width={900} height={900} style={{position: 'absolute'}}>
        {Array.from({length: 26}).map((_, i) => {
          const a = (i / 26) * Math.PI * 2 + f / 260;
          const r = 300 + Math.sin(f / 50 + i) * 26;
          return <circle key={i} cx={450 + Math.cos(a) * r} cy={450 + Math.sin(a) * r} r={i % 5 === 0 ? 3.4 : 2} fill={`rgba(255,255,255,${0.18 + (i % 4) * 0.12})`} />;
        })}
      </svg>
      <div style={{transform: `scale(${1 + Math.sin(f / 40) * 0.02})`, textAlign: 'center'}}>
        <div style={{fontFamily: K.font, fontSize: 168, fontWeight: 800, letterSpacing: -6, color: K.ink, textShadow: '0 0 60px rgba(255,255,255,0.25)'}}>{value.toLocaleString('id-ID')}</div>
        <div style={{fontFamily: K.font, fontSize: 26, letterSpacing: 6, color: K.soft}}>BINTANG · +1.055 HARI INI</div>
      </div>
    </div>
  );
};

const TextWallDiagram: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 420}}>
      <Glass style={{width: 760, padding: 34}}>
        {Array.from({length: 11}).map((_, i) => {
          const p = interpolate(f, [8 + i * 4, 26 + i * 4], [0, 1], clamp);
          return <div key={i} style={{height: 16, marginTop: 14, borderRadius: 8, width: `${62 + ((i * 31) % 34)}%`, background: `rgba(255,255,255,${0.30 - i * 0.015})`, opacity: p, transform: `translateX(${(1 - p) * -18}px)`}} />;
        })}
        <div style={{marginTop: 26, display: 'flex', gap: 12, justifyContent: 'flex-end'}}>
          {['TOMBOL', 'TABEL', 'GRAFIK'].map((t, i) => {
            const p = interpolate(f, [70 + i * 14, 90 + i * 14], [0, 1], clamp);
            return <div key={t} style={{padding: '12px 20px', borderRadius: 14, border: `1px solid ${K.glassBorder}`, fontFamily: K.font, fontSize: 20, letterSpacing: 2, color: K.ink, opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>{t}</div>;
          })}
        </div>
      </Glass>
    </div>
  );
};

const PipelineDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ['AI MENULIS', 'JADI KOMPONEN', 'TAMPIL DI LAYAR'];
  const ys = [720, 980, 1240];
  return (
    <div style={{position: 'absolute', inset: 0, paddingBottom: 420}}>
      <svg width={1080} height={1400} style={{position: 'absolute', top: 120}}>
        {ys.slice(0, -1).map((y, i) => (
          <DashedLine key={i} x1={540} y1={y + 62} x2={540} y2={ys[i + 1] - 62} progress={interpolate(f, [26 + i * 22, 56 + i * 22], [0, 1], clamp)} speed={70 + i * 15} />
        ))}
      </svg>
      {steps.map((s, i) => <Node key={s} x={540} y={ys[i]} label={s} delay={8 + i * 22} size={i === 1 ? 168 : 150} />)}
      <div style={{position: 'absolute', top: 1330, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 12}}>
        {['REACT', 'VUE', 'SVELTE', 'ANGULAR'].map((fw, i) => {
          const p = interpolate(f, [80 + i * 8, 100 + i * 8], [0, 1], clamp);
          return <div key={fw} style={{padding: '10px 18px', borderRadius: 999, border: `1px solid ${K.line}`, fontFamily: K.font, fontSize: 16, letterSpacing: 2, color: K.soft, opacity: p}}>{fw}</div>;
        })}
      </div>
    </div>
  );
};

const SplitDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [4, 24], [0, 1], {...clamp, easing: easeOut});
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 420}}>
      <div style={{width: 940, marginTop: 80, opacity: enter, transform: `scale(${0.96 + enter * 0.04})`, borderRadius: 22, overflow: 'hidden', border: `1px solid ${K.glassBorder}`, boxShadow: '0 26px 70px rgba(0,0,0,0.6)'}}>
        <OffthreadVideo src={staticFile('openui/demo.mp4')} startFrom={60} muted style={{width: '100%', display: 'block'}} />
      </div>
    </div>
  );
};

const BarsDiagram: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const json = interpolate(f, [10, Math.min(dur - 30, 110)], [0, 100], {...clamp, easing: easeOut});
  const openui = interpolate(f, [20, Math.min(dur - 20, 120)], [0, 33], {...clamp, easing: easeOut});
  const rows = [{label: 'JSON BIASA', v: json, note: '100%'}, {label: 'OPENUI LANG', v: openui, note: '33%'}];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 420, gap: 34}}>
      {rows.map((r, i) => (
        <div key={r.label} style={{width: 820}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: K.font, fontSize: 20, letterSpacing: 3, color: K.soft, marginBottom: 12}}><span>{r.label}</span><span style={{color: K.ink}}>{r.note}</span></div>
          <div style={{height: 26, borderRadius: 13, background: 'rgba(255,255,255,0.06)', border: `1px solid ${K.line}`, overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${r.v}%`, background: i === 0 ? 'rgba(255,255,255,0.22)' : 'linear-gradient(90deg, rgba(255,255,255,0.9), rgba(255,255,255,0.55))', boxShadow: i === 1 ? '0 0 24px rgba(255,255,255,0.35)' : 'none'}} />
          </div>
        </div>
      ))}
    </div>
  );
};

const LogoDiagram: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 950, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {[0, 1, 2].map((i) => {
          const ring = ((f + i * 30) % 90) / 90;
          return <div key={i} style={{position: 'absolute', width: 260 + ring * 560, height: 260 + ring * 560, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.20)', opacity: (1 - ring) * 0.9}} />;
        })}
        {Array.from({length: 3}).map((_, i) => {
          const a = f / 55 + (i * Math.PI * 2) / 3;
          return <div key={i} style={{position: 'absolute', width: 9, height: 9, borderRadius: 5, background: '#fff', opacity: 0.6, transform: `translate(${Math.cos(a) * 200}px, ${Math.sin(a) * 200}px)`}} />;
        })}
      </div>
      <div style={{position: 'absolute', width: 520, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.13), transparent 68%)', filter: 'blur(30px)', transform: `scale(${1 + Math.sin(f / 30) * 0.06})`}} />
      <Img src={staticFile('logo-exelyn.png')} style={{width: 480, position: 'relative', transform: `scale(${1 + Math.sin(f / 34) * 0.012})`, filter: 'drop-shadow(0 0 40px rgba(255,255,255,0.28))'}} />
    </div>
  );
};

const ScanDiagram: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const sweep = (f / 90) * 360;
  const value = Math.round(interpolate(f, [8, Math.min(dur - 30, 130)], [0, 38627], clamp));
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width={760} height={760} style={{position: 'absolute'}}>
        {[140, 230, 320].map((r, i) => (
          <circle key={r} cx={380} cy={380} r={r + Math.sin(f / 40 + i) * 4} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={1} />
        ))}
        <line x1={380} y1={380} x2={380 + Math.cos((sweep * Math.PI) / 180) * 320} y2={380 + Math.sin((sweep * Math.PI) / 180) * 320} stroke="rgba(255,255,255,0.55)" strokeWidth={2} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * 61 + f / 8) * (Math.PI / 180);
          const r = 120 + i * 34;
          const blink = 0.35 + 0.65 * Math.abs(Math.sin(f / 22 + i));
          return <circle key={i} cx={380 + Math.cos(a) * r} cy={380 + Math.sin(a) * r} r={4} fill={`rgba(255,255,255,${blink})`} />;
        })}
      </svg>
      <div style={{textAlign: 'center', marginTop: 420}}>
        <div style={{fontFamily: K.font, fontSize: 120, fontWeight: 800, letterSpacing: -4, color: K.ink, textShadow: '0 0 60px rgba(255,255,255,0.3)'}}>{value.toLocaleString('id-ID')}</div>
        <div style={{fontFamily: K.font, fontSize: 24, letterSpacing: 6, color: K.soft}}>BINTANG · DIBUAT OKTOBER 2026</div>
      </div>
    </div>
  );
};

const ListDiagram: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 420}}>
      <Glass style={{width: 820, padding: 30}}>
        {Array.from({length: 8}).map((_, i) => {
          const p = interpolate(f, [6 + i * 5, 24 + i * 5], [0, 1], clamp);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16, opacity: p, transform: `translateX(${(1 - p) * -22}px)`}}>
              <div style={{width: 60, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.35)'}} />
              <div style={{flex: 1, height: 10, borderRadius: 5, background: `rgba(255,255,255,${0.26 - i * 0.02})`}} />
              <div style={{fontFamily: K.font, fontSize: 18, color: K.faint}}>?</div>
            </div>
          );
        })}
        <div style={{marginTop: 26, display: 'flex', justifyContent: 'flex-end'}}>
          <div style={{padding: '10px 18px', borderRadius: 12, border: '1px dashed rgba(255,255,255,0.3)', fontFamily: K.font, fontSize: 18, letterSpacing: 2, color: K.soft, opacity: interpolate(f, [60, 80], [0, 1], clamp)}}>TANPA BUKTI</div>
        </div>
      </Glass>
    </div>
  );
};

const GraphPanel: React.FC<{title: string; nodes: string[]; delay: number; x: number}> = ({title, nodes, delay, x}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 16, stiffness: 120, mass: 0.8}});
  return (
    <div style={{position: 'absolute', left: x, top: 640, width: 420, opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 30}px)`}}>
      <Glass style={{padding: 24}}>
        <div style={{fontFamily: K.font, fontSize: 17, letterSpacing: 3, color: K.soft, marginBottom: 16}}>{title}</div>
        {nodes.map((n, i) => {
          const p = spring({frame: f - delay - 8 - i * 8, fps, config: {damping: 14, stiffness: 140, mass: 0.6}});
          return (
            <div key={n} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 14}px)`}}>
              <div style={{width: 8, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.75)'}} />
              <div style={{fontFamily: K.font, fontSize: 19, color: K.ink, letterSpacing: 0.5}}>{n}</div>
            </div>
          );
        })}
      </Glass>
    </div>
  );
};

const DualGraphDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const link = interpolate(f, [80, 120], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <GraphPanel title="ASSET GRAPH" nodes={['root domain', 'subdomain', 'service', 'endpoint']} delay={8} x={70} />
      <GraphPanel title="EXPLORATION GRAPH" nodes={['goal', 'intent', 'fact', 'finding']} delay={26} x={590} />
      <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0}}>
        <line x1={490} y1={840} x2={590} y2={840} stroke="rgba(255,255,255,0.45)" strokeWidth={2} strokeDasharray="7 7" strokeDashoffset={100 - link * 100} />
        {link > 0.95 ? <circle cx={540} cy={840} r={5} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 20))} /> : null}
      </svg>
      <div style={{position: 'absolute', top: 1000, left: 0, right: 0, textAlign: 'center', fontFamily: K.font, fontSize: 20, letterSpacing: 4, color: K.soft, opacity: interpolate(f, [100, 130], [0, 1], clamp)}}>SETIAP TEMUAN PUNYA JEJAK</div>
    </div>
  );
};

const ShotDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [4, 26], [0, 1], {...clamp, easing: easeOut});
  const zoom = interpolate(f, [0, 240], [1, 1.04], clamp);
  const box = interpolate(f, [70, 100], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 540}}>
      <div style={{width: 1000, opacity: enter, transform: `scale(${0.96 + enter * 0.04})`, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', position: 'relative'}}>
        <Img src={staticFile('artex/findings.png')} style={{width: '100%', display: 'block', transform: `scale(${zoom})`, transformOrigin: '50% 50%'}} />
        <div style={{position: 'absolute', left: '26%', top: '43.2%', width: `${44 * box}%`, height: `${5 * box}%`, border: '3px solid #fff', borderRadius: 8, boxShadow: '0 0 0 3px rgba(0,0,0,0.55), 0 0 26px rgba(255,255,255,0.55)', opacity: box}} />
      </div>
      <div style={{position: 'absolute', top: 1240, left: 0, right: 0, textAlign: 'center', fontFamily: K.font, fontSize: 19, letterSpacing: 4, color: K.soft, opacity: enter}}>TRAFFIC EVIDENCE: 2 · RETEST · DEEPEN</div>
    </div>
  );
};

const BrakesDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chips = ['SCOPE', 'IZIN MANUSIA', 'BATAS TOKEN'];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 300, gap: 26}}>
      {chips.map((c, i) => {
        const s = spring({frame: f - 10 - i * 14, fps, config: {damping: 13, stiffness: 150, mass: 0.7}});
        return (
          <div key={c} style={{width: 700, opacity: Math.min(1, s * 1.4), transform: `scale(${0.7 + s * 0.3})`}}>
            <Glass style={{padding: '20px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{fontFamily: K.font, fontSize: 26, letterSpacing: 4, color: K.ink}}>{c}</span>
              <span style={{padding: '6px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.22)', fontFamily: K.font, fontSize: 14, letterSpacing: 2, color: K.soft}}>AKTIF</span>
            </Glass>
          </div>
        );
      })}
      <div style={{marginTop: 20, padding: '14px 22px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.28)', fontFamily: K.font, fontSize: 17, letterSpacing: 2, color: K.ink, opacity: interpolate(f, [70, 95], [0, 1], clamp)}}>HANYA UNTUK SISTEM YANG KAMU PUNYA IZIN UJI</div>
    </div>
  );
};

const KineticScene: React.FC<{scene: KineticScene; dur: number}> = ({scene, dur}) => {
  const f = useCurrentFrame();
  const camera = useCamera(dur, 38, scene.focus);
  const diagramIn = interpolate(f, [10, 34], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={camera}>
        <div style={{position: 'absolute', inset: 0, opacity: diagramIn, transform: `translateY(${(1 - diagramIn) * 26}px)`}}>
          {scene.diagram === 'stars' ? <StarsDiagram dur={dur} /> : null}
          {scene.diagram === 'textWall' ? <TextWallDiagram /> : null}
          {scene.diagram === 'pipeline' ? <PipelineDiagram /> : null}
          {scene.diagram === 'split' ? <SplitDiagram /> : null}
          {scene.diagram === 'bars' ? <BarsDiagram dur={dur} /> : null}
          {scene.diagram === 'logo' ? <LogoDiagram /> : null}
          {scene.diagram === 'scan' ? <ScanDiagram dur={dur} /> : null}
          {scene.diagram === 'list' ? <ListDiagram /> : null}
          {scene.diagram === 'dualgraph' ? <DualGraphDiagram /> : null}
          {scene.diagram === 'shot' ? <ShotDiagram /> : null}
          {scene.diagram === 'brakes' ? <BrakesDiagram /> : null}
          {scene.diagram === 'sizebars' ? <SizeBarsDiagram /> : null}
          {scene.diagram === 'pains' ? <PainsDiagram /> : null}
          {scene.diagram === 'flow' ? <FlowDiagram /> : null}
          {scene.diagram === 'render' ? <RenderShotDiagram /> : null}
          {scene.diagram === 'bench' ? <BenchDiagram dur={dur} /> : null}
        </div>
        <KineticText scene={scene} dur={dur} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Chrome: React.FC<{scenes: VideoProps['scenes']; total: number}> = ({scenes, total}) => {
  const f = useCurrentFrame();
  const active = Math.max(0, scenes.findIndex((s) => f >= s.startFrame && f < s.endFrame));
  const scene = scenes[active];
  const slide = interpolate(f - (scene?.startFrame ?? 0), [0, 10], [0, 1], {...clamp, easing: easeOut});
  const chapter = KINETIC[scene?.id ?? '']?.chapter ?? '';
  return (
    <>
      <div style={{position: 'absolute', top: 84, left: 72, right: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{overflow: 'hidden', height: 34}}>
          <div style={{transform: `translateY(${(1 - slide) * 34}px)`, fontFamily: K.font, fontSize: 20, letterSpacing: 4, color: K.soft}}>{`0${active + 1}/0${scenes.length} · ${chapter}`}</div>
        </div>
        <div style={{fontFamily: K.font, fontSize: 20, letterSpacing: 4, color: K.faint}}>EXELYN</div>
      </div>
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'rgba(255,255,255,0.06)'}}>
        <div style={{height: '100%', width: `${(f / total) * 100}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0.5), #fff)', boxShadow: '0 0 18px rgba(255,255,255,0.5)'}} />
      </div>
    </>
  );
};

export const KineticVideo: React.FC<VideoProps> = ({scenes, captions, audio, durationInFrames}) => (
  <AbsoluteFill style={{backgroundColor: K.bg, overflow: 'hidden'}}>
    <KineticBackground />
    {scenes.map((scene) => {
      const meta = KINETIC[scene.id];
      if (!meta) return null;
      return (
        <Sequence key={scene.id} from={scene.startFrame} durationInFrames={Math.max(1, scene.endFrame - scene.startFrame)} layout="none" name={scene.id}>
          <KineticScene scene={meta} dur={scene.endFrame - scene.startFrame} />
        </Sequence>
      );
    })}
    <KaraokeCaptions chunks={captions.chunks} />
    <Chrome scenes={scenes} total={durationInFrames} />
    <Audio src={staticFile(audio)} />
  </AbsoluteFill>
);

const SizeBarsDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const big = interpolate(f, [6, 42], [0, 100], {...clamp, easing: easeOut});
  const small = interpolate(f, [30, 62], [0, 100], {...clamp, easing: easeOut});
  const badge = interpolate(f, [66, 84], [0, 1], clamp);
  const rows = [
    {label: 'BLENDER 5.3', value: '953 MB', fill: big, width: 100, dim: true},
    {label: 'SCULTA', value: '1,7 MB', fill: small, width: 2.4, glow: true},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 430, gap: 56}}>
      {rows.map((r, i) => (
        <div key={r.label} style={{width: 820}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: K.font, fontSize: 20, letterSpacing: 3, color: K.soft, marginBottom: 14}}>
            <span>{r.label}</span>
            <span style={{color: K.ink, fontSize: 28, fontWeight: 700, letterSpacing: 1}}>{r.value}</span>
          </div>
          <div style={{height: 32, borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: `1px solid ${K.line}`, overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${(r.width * r.fill) / 100}%`, minWidth: r.fill > 0 ? 18 : 0, background: r.glow ? 'linear-gradient(90deg, rgba(255,255,255,0.95), rgba(255,255,255,0.6))' : 'rgba(255,255,255,0.2)', boxShadow: r.glow ? '0 0 34px rgba(255,255,255,0.55)' : 'none', opacity: r.dim ? 0.85 : 1}} />
          </div>
        </div>
      ))}
      <div style={{fontFamily: K.font, fontSize: 22, letterSpacing: 4, color: K.soft, opacity: badge, marginTop: 4}}>±530 KALI LEBIH KECIL</div>
    </div>
  );
};

const PainsDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = [
    {label: 'INSTALL', value: '953 MB'},
    {label: 'COLD START', value: '1.307 ms'},
    {label: 'TOKEN PER MODEL', value: '294.661'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 430, gap: 26}}>
      {items.map((it, i) => {
        const s = spring({frame: f - (10 + i * 14), fps, config: {damping: 14, stiffness: 140, mass: 0.7}});
        return (
          <div key={it.label} style={{width: 760, padding: '26px 32px', borderRadius: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: K.glassFill, border: `1px solid ${K.glassBorder}`, opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 40}px)`}}>
            <span style={{fontFamily: K.font, fontSize: 20, letterSpacing: 3, color: K.soft}}>{it.label}</span>
            <span style={{fontFamily: K.font, fontSize: 38, fontWeight: 700, color: K.ink}}>{it.value}</span>
          </div>
        );
      })}
      <div style={{fontFamily: K.font, fontSize: 18, letterSpacing: 3, color: K.faint, marginTop: 8}}>HEADLESS BLENDER + bpy</div>
    </div>
  );
};

const FlowDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ['AGENT', 'SCULTA-PIPE', 'GLB'];
  const ys = [720, 980, 1240];
  return (
    <div style={{position: 'absolute', inset: 0, paddingBottom: 420}}>
      <svg width={1080} height={1400} style={{position: 'absolute', top: 120}}>
        {ys.slice(0, -1).map((y, i) => (
          <DashedLine key={i} x1={540} y1={y + 62} x2={540} y2={ys[i + 1] - 62} progress={interpolate(f, [26 + i * 22, 56 + i * 22], [0, 1], clamp)} speed={70 + i * 15} />
        ))}
      </svg>
      {steps.map((s, i) => <Node key={s} x={540} y={ys[i]} label={s} delay={8 + i * 22} size={i === 1 ? 180 : 150} />)}
      <div style={{position: 'absolute', top: 1330, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 12}}>
        {['CLI', 'WASM', 'MCP'].map((t, i) => {
          const p = interpolate(f, [80 + i * 8, 100 + i * 8], [0, 1], clamp);
          return <div key={t} style={{padding: '10px 20px', borderRadius: 999, border: `1px solid ${K.line}`, fontFamily: K.font, fontSize: 16, letterSpacing: 2, color: K.soft, opacity: p}}>{t}</div>;
        })}
      </div>
    </div>
  );
};

const RenderShotDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const zoom = interpolate(f, [0, durationInFrames], [1.0, 1.1]);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 400, gap: 22}}>
      <div style={{width: 940, height: 660, borderRadius: 24, overflow: 'hidden', border: `1px solid ${K.glassBorder}`, boxShadow: '0 40px 120px rgba(0,0,0,0.75)', position: 'relative'}}>
        <Img src={staticFile('sculta/readme_quad_views.png')} style={{position: 'absolute', width: 1560, left: -20, top: -40, transform: `scale(${zoom})`, transformOrigin: '40% 40%'}} />
      </div>
      <div style={{fontFamily: K.font, fontSize: 18, letterSpacing: 4, color: K.soft}}>RENDER ASLI DARI REPO · ZERO GPU</div>
    </div>
  );
};

const BenchDiagram: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const rows = [
    {label: 'COLD START', before: '1.307 ms', after: '15,3 ms', gain: '89×'},
    {label: 'TOKEN', before: '294.661', after: '84.551', gain: '3,5×'},
    {label: 'PASS RATE', before: '79,1%', after: '95,5%', gain: '+16,4'},
    {label: 'RAM', before: '223 MB', after: '6-14 MB', gain: '16×'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 430, gap: 18}}>
      {rows.map((r, i) => {
        const p = interpolate(f, [12 + i * 12, 34 + i * 12], [0, 1], clamp);
        return (
          <div key={r.label} style={{width: 800, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 26px', borderRadius: 18, background: K.glassFill, border: `1px solid ${K.glassBorder}`, opacity: p, transform: `translateX(${(1 - p) * 30}px)`}}>
            <span style={{fontFamily: K.font, fontSize: 17, letterSpacing: 3, color: K.soft, width: 190}}>{r.label}</span>
            <span style={{fontFamily: K.font, fontSize: 26, color: K.faint, textDecoration: 'line-through'}}>{r.before}</span>
            <span style={{fontFamily: K.font, fontSize: 30, fontWeight: 700, color: K.ink}}>{r.after}</span>
            <span style={{fontFamily: K.font, fontSize: 20, letterSpacing: 1, color: K.soft, width: 96, textAlign: 'right'}}>{r.gain}</span>
          </div>
        );
      })}
    </div>
  );
};
