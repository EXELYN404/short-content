import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FONT_FAMILY, RADIUS} from '../tokens';
import {easeInOut, easeOut, springAt} from '../tokens/motion';

export type TextPresetName =
  | 'blur-rise'
  | 'word-stagger'
  | 'char-mask-reveal'
  | 'slide-up-mask'
  | 'tracking-tighten'
  | 'glow-ignite'
  | 'underline-draw'
  | 'typewriter'
  | 'scramble'
  | 'split-line-wipe'
  | 'scale-punch'
  | 'flip-3d'
  | 'shimmer-sweep'
  | 'silver-sweep'
  | 'strike-replace'
  | 'slot-machine'
  | 'highlight-box'
  | 'count-up'
  | 'curve-flow'
  | 'exit-blur-fade-up'
  | 'collapse'
  | 'dissolve-particles';

export const TEXT_PRESETS: {name: TextPresetName; label: string; use: string}[] = [
  {name: 'blur-rise', label: 'Blur Rise', use: 'Kata masuk dari blur, default untuk hampir semua headline.'},
  {name: 'word-stagger', label: 'Word Stagger', use: 'Kata muncul satu per satu dengan spring.'},
  {name: 'char-mask-reveal', label: 'Char Mask Reveal', use: 'Huruf naik dari balik mask, cocok untuk kata teknis.'},
  {name: 'slide-up-mask', label: 'Slide Up Mask', use: 'Baris teks naik dari balik garis mask.'},
  {name: 'tracking-tighten', label: 'Tracking Tighten', use: 'Huruf dari renggang ke rapat, terasa premium.'},
  {name: 'glow-ignite', label: 'Glow Ignite', use: 'Kata kunci menyala dari abu ke putih.'},
  {name: 'underline-draw', label: 'Underline Draw', use: 'Garis bawah tergambar tangan setelah teks.'},
  {name: 'typewriter', label: 'Typewriter', use: 'Mengetik dengan kursor berkedip, untuk prompt/kode.'},
  {name: 'scramble', label: 'Scramble Decode', use: 'Huruf acak jadi final, topik hacking/AI.'},
  {name: 'split-line-wipe', label: 'Split Line Wipe', use: 'Wipe dua arah, untuk transisi teks cepat.'},
  {name: 'scale-punch', label: 'Scale Punch', use: 'Punch saat kata kunci, menarik perhatian.'},
  {name: 'flip-3d', label: '3D Flip', use: 'Kartu teks membalik halus di sumbu X.'},
  {name: 'shimmer-sweep', label: 'Shimmer Sweep', use: 'Kilau melintas di atas teks.'},
  {name: 'silver-sweep', label: 'Silver Sweep', use: 'Gradien perak bergerak, untuk brand statement.'},
  {name: 'strike-replace', label: 'Strike Replace', use: 'Coret kata lama lalu ganti kata baru.'},
  {name: 'slot-machine', label: 'Slot Machine', use: 'Kata berputar seperti mesin slot.'},
  {name: 'highlight-box', label: 'Highlight Box', use: 'Kotak kaca berpindah antar kata.'},
  {name: 'count-up', label: 'Count Up', use: 'Angka berhitung naik.'},
  {name: 'curve-flow', label: 'Curve Flow', use: 'Teks mengalir di kurva/lingkaran.'},
  {name: 'exit-blur-fade-up', label: 'Exit Blur Fade Up', use: 'Masuk blur-rise, keluar blur ke atas.'},
  {name: 'collapse', label: 'Collapse', use: 'Teks runtuh vertikal saat keluar.'},
  {name: 'dissolve-particles', label: 'Dissolve Particles', use: 'Teks buyar jadi partikel saat keluar.'},
];

const rand = (i: number, seed = 1) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/\\';

export type KineticTextProps = {
  preset: TextPresetName;
  text: string;
  startAt?: number;
  durationSeconds?: number;
  exitAt?: number;
  size?: number;
  weight?: number;
  color?: string;
  keywords?: string[];
  stagger?: number;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
  replaceWith?: string;
  value?: number;
  suffix?: string;
  lineHeight?: number;
  style?: React.CSSProperties;
};

const Word: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <span style={{display: 'inline-block', whiteSpace: 'pre', ...style}}>{children}</span>
);

export const KineticText: React.FC<KineticTextProps> = ({
  preset,
  text,
  startAt = 0,
  durationSeconds = 1.2,
  exitAt,
  size = 86,
  weight = 800,
  color = COLOR.text,
  keywords = [],
  stagger = 3,
  align = 'center',
  width = 'auto',
  replaceWith = 'TAPI BEDA',
  value,
  suffix = '',
  lineHeight = 1.02,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - startAt;
  const exitP =
    exitAt === undefined
      ? 0
      : interpolate(frame, [exitAt, exitAt + fps * 0.45], [0, 1], {
          easing: easeInOut,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const base: React.CSSProperties = {
    fontFamily: FONT_FAMILY.display,
    fontSize: size,
    fontWeight: weight,
    lineHeight,
    letterSpacing: '-0.03em',
    textAlign: align,
    width,
    color,
    ...style,
  };
  const words = text.split(/\s+/).filter(Boolean);
  const isKeyword = (w: string) => keywords.some((k) => w.toLowerCase().includes(k.toLowerCase()));

  switch (preset) {
    case 'blur-rise':
      return (
        <div style={{...base, display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start', gap: `0 ${size * 0.22}px`}}>
          {words.map((w, i) => {
            const p = springAt(frame, fps, startAt + i * stagger, 0.5);
            return (
              <Word key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 44 - exitP * 26}px)`, filter: `blur(${(1 - p) * 10 + exitP * 8}px)`, color: isKeyword(w) ? COLOR.white : color, textShadow: isKeyword(w) ? `0 0 34px ${COLOR.glowSoft}` : undefined}}>
                {w}
              </Word>
            );
          })}
        </div>
      );
    case 'word-stagger':
      return (
        <div style={{...base, display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: `0 ${size * 0.2}px`}}>
          {words.map((w, i) => {
            const p = springAt(frame, fps, startAt + i * stagger, 0.45);
            return (
              <Word key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.92 + 0.08 * p})`, color: isKeyword(w) ? COLOR.white : color}}>
                {w}
              </Word>
            );
          })}
        </div>
      );
    case 'char-mask-reveal':
      return (
        <div style={{...base, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${size * 0.2}px`}}>
          {words.map((w, wi) => (
            <Word key={wi} style={{overflow: 'hidden', paddingBottom: size * 0.1}}>
              {w.split('').map((ch, ci) => {
                const p = springAt(frame, fps, startAt + (wi * 4 + ci) * Math.max(1, stagger / 2), 0.5);
                return (
                  <span key={ci} style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`, color: isKeyword(w) ? COLOR.white : color}}>
                    {ch}
                  </span>
                );
              })}
            </Word>
          ))}
        </div>
      );
    case 'slide-up-mask': {
      const lines = text.split('\n');
      return (
        <div style={base}>
          {lines.map((line, i) => (
            <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.08}}>
              <div
                style={{
                  transform: `translateY(${(1 - springAt(frame, fps, startAt + i * 5, 0.6)) * 110}%)`,
                  color: i === 0 ? color : COLOR.textSoft,
                }}
              >
                {line}
              </div>
            </div>
          ))}
        </div>
      );
    }
    case 'tracking-tighten': {
      const p = interpolate(local, [0, durationSeconds * fps], [0, 1], {easing: easeOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <div style={{...base, letterSpacing: `${0.42 - 0.44 * p}em`, opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 18}px)`}}>
          {text}
        </div>
      );
    }
    case 'glow-ignite':
      return (
        <div style={{...base, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${size * 0.2}px`}}>
          {words.map((w, i) => {
            const p = interpolate(local, [i * stagger * 1.6, i * stagger * 1.6 + fps * 0.5], [0, 1], {easing: easeOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const hot = isKeyword(w) || keywords.length === 0;
            return (
              <Word key={i} style={{color: hot ? `rgba(255,255,255,${0.25 + 0.75 * p})` : COLOR.textMuted, textShadow: hot ? `0 0 ${44 * p}px ${COLOR.glow}` : undefined, transform: `scale(${0.98 + 0.02 * p})`}}>
                {w}
              </Word>
            );
          })}
        </div>
      );
    case 'underline-draw': {
      const p = interpolate(local, [fps * 0.35, fps * 0.95], [0, 1], {easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <div style={{...base, display: 'inline-block', position: 'relative'}}>
          <span style={{opacity: interpolate(local, [0, fps * 0.3], [0, 1], {extrapolateRight: 'clamp'}), transform: `translateY(${(1 - p) * 8}px)`, display: 'inline-block'}}>{text}</span>
          <svg width="100%" height={size * 0.22} viewBox={`0 0 400 ${size * 0.22}`} preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -size * 0.06}}>
            <path d={`M4 ${size * 0.16} C 120 ${size * 0.04}, 280 ${size * 0.2}, 396 ${size * 0.1}`} fill="none" stroke={COLOR.white} strokeWidth={size * 0.045} strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - p)} />
          </svg>
        </div>
      );
    }
    case 'typewriter': {
      const chars = Math.round(interpolate(local, [0, durationSeconds * fps], [0, text.length], {easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
      const blink = Math.floor(frame / (fps * 0.42)) % 2 === 0 ? 1 : 0;
      return (
        <div style={{...base, fontFamily: FONT_FAMILY.mono, fontSize: size * 0.78, letterSpacing: '-0.01em', whiteSpace: 'pre-wrap'}}>
          {text.slice(0, chars)}
          <span style={{opacity: blink, color: COLOR.white}}>▍</span>
        </div>
      );
    }
    case 'scramble':
      return (
        <div style={{...base, fontFamily: FONT_FAMILY.mono, letterSpacing: '-0.02em'}}>
          {text.split('').map((ch, i) => {
            if (ch === ' ') return <span key={i}> </span>;
            const resolveAt = startAt + fps * 0.25 + i * Math.max(1, stagger * 0.7);
            if (frame >= resolveAt) return <span key={i} style={{color: COLOR.white}}>{ch}</span>;
            const churn = Math.floor(frame / 2 + i);
            const glyph = CHARS[Math.floor(rand(churn, i + 3) * CHARS.length)];
            return <span key={i} style={{color: COLOR.textMuted, opacity: 0.85}}>{glyph}</span>;
          })}
        </div>
      );
    case 'split-line-wipe': {
      const p = interpolate(local, [0, durationSeconds * fps], [0, 1], {easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <div style={{...base, clipPath: `inset(0 ${(1 - p) * 50}% 0 ${(1 - p) * 50}%)`, transform: `translateY(${(1 - p) * 12}px)`}}>
          {text}
        </div>
      );
    }
    case 'scale-punch': {
      const p = springAt(frame, fps, startAt, 0.6, {damping: 11, mass: 0.6, stiffness: 190});
      return <div style={{...base, transform: `scale(${0.72 + 0.28 * p})`, opacity: Math.min(1, p * 1.4), filter: `blur(${Math.max(0, (1 - p) * 8)}px)`}}>{text}</div>;
    }
    case 'flip-3d': {
      const p = springAt(frame, fps, startAt, 0.7);
      return (
        <div style={{perspective: 900, width, display: 'flex', justifyContent: align === 'center' ? 'center' : 'flex-start'}}>
          <div style={{...base, width: 'auto', transform: `rotateX(${(1 - p) * 92}deg)`, transformOrigin: 'center bottom', opacity: Math.min(1, p * 1.5), backfaceVisibility: 'hidden'}}>{text}</div>
        </div>
      );
    }
    case 'shimmer-sweep': {
      const sweep = ((frame - startAt) * 4) % (size * 14);
      return (
        <div
          style={{
            ...base,
            backgroundImage: `linear-gradient(100deg, ${COLOR.textSoft} 0%, ${COLOR.textSoft} 38%, ${COLOR.white} 50%, ${COLOR.textSoft} 62%, ${COLOR.textSoft} 100%)`,
            backgroundSize: `${size * 12}px 100%`,
            backgroundPosition: `${-sweep}px 0`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            opacity: interpolate(local, [0, fps * 0.4], [0, 1], {extrapolateRight: 'clamp'}),
          }}
        >
          {text}
        </div>
      );
    }
    case 'silver-sweep': {
      const shift = ((frame - startAt) * 2.2) % 200;
      return (
        <div
          style={{
            ...base,
            backgroundImage: `linear-gradient(110deg, #6a6a6a ${shift - 40}%, #ffffff ${shift}%, #8c8c8c ${shift + 40}%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 6px 26px rgba(255,255,255,0.14))',
          }}
        >
          {text}
        </div>
      );
    }
    case 'strike-replace': {
      const strike = interpolate(local, [fps * 0.2, fps * 0.7], [0, 1], {easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const swap = interpolate(local, [fps * 0.85, fps * 1.3], [0, 1], {easing: easeOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <div style={{...base, position: 'relative', display: 'inline-block'}}>
          <span style={{opacity: 1 - swap, color: COLOR.textDim, position: swap > 0.5 ? 'absolute' : 'relative', left: 0, top: 0}}>
            {text}
            <span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: size * 0.06, background: COLOR.white, transform: `scaleX(${strike})`, transformOrigin: 'left center'}} />
          </span>
          <span style={{opacity: swap, color: COLOR.white, display: swap > 0.5 ? 'inline-block' : 'none', textShadow: `0 0 36px ${COLOR.glowSoft}`}}>{replaceWith}</span>
        </div>
      );
    }
    case 'slot-machine': {
      const p = springAt(frame, fps, startAt, 0.8, {damping: 14, mass: 0.8, stiffness: 110});
      return (
        <div style={{...base, overflow: 'hidden', height: size * 1.15, display: 'flex', alignItems: 'center', justifyContent: 'center', width}}>
          <div style={{transform: `translateY(${(1 - p) * size * 1.2}px)`, filter: `blur(${Math.max(0, (1 - p) * 6)}px)`}}>{text}</div>
        </div>
      );
    }
    case 'highlight-box': {
      const active = Math.min(words.length - 1, Math.floor(Math.max(0, local) / Math.max(1, fps * 0.42)));
      return (
        <div style={{...base, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${size * 0.2}px`}}>
          {words.map((w, i) => (
            <Word
              key={i}
              style={{
                position: 'relative',
                color: i === active ? COLOR.white : COLOR.textMuted,
                padding: '2px 8px',
                background: i === active ? COLOR.glassFillStrong : 'transparent',
                borderRadius: RADIUS.sm,
                border: `1px solid ${i === active ? COLOR.strokeStrong : 'transparent'}`,
                boxShadow: i === active ? `inset 0 1px 0 ${COLOR.glassInner}` : undefined,
              }}
            >
              {w}
            </Word>
          ))}
        </div>
      );
    }
    case 'count-up': {
      const target = (value ?? Number(text.replace(/[^\d.-]/g, ''))) || 0;
      const n = interpolate(local, [0, durationSeconds * fps], [0, target], {easing: easeOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const decimals = String(target).includes('.') ? 1 : 0;
      return (
        <div style={{...base, fontVariantNumeric: 'tabular-nums', color: COLOR.white, textShadow: `0 0 40px ${COLOR.glowSoft}`}}>
          {n.toFixed(decimals)}
          {suffix}
        </div>
      );
    }
    case 'curve-flow': {
      const p = interpolate(local, [0, durationSeconds * fps], [0, 1], {easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const r = 210;
      return (
        <svg width={r * 2 + size} height={r * 2 + size} viewBox={`0 0 ${r * 2 + size} ${r * 2 + size}`} style={{overflow: 'visible'}}>
          <defs>
            <path id="curve-flow-path" d={`M ${size / 2} ${r + size / 2} a ${r} ${r} 0 1 1 0.1 0`} fill="none" />
          </defs>
          <text fill={COLOR.white} fontFamily={FONT_FAMILY.display} fontSize={size} fontWeight={700} letterSpacing="0.04em">
            <textPath href="#curve-flow-path" startOffset={`${p * 100}%`}>
              {text}
            </textPath>
          </text>
        </svg>
      );
    }
    case 'exit-blur-fade-up':
      return (
        <div style={{...base, opacity: (1 - exitP) * interpolate(local, [0, fps * 0.4], [0, 1], {extrapolateRight: 'clamp'}), transform: `translateY(${-exitP * 40}px)`, filter: `blur(${exitP * 10}px)`}}>
          {text}
        </div>
      );
    case 'collapse':
      return (
        <div style={{...base, transform: `scaleY(${1 - exitP * 0.9}) translateY(${exitP * 20}px)`, opacity: 1 - exitP, transformOrigin: 'center top'}}>
          {text}
        </div>
      );
    case 'dissolve-particles':
      return (
        <div style={{...base, position: 'relative'}}>
          {text.split('').map((ch, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                opacity: 1 - exitP * (0.4 + rand(i) * 0.6),
                transform: `translate(${(rand(i, 2) - 0.5) * exitP * 120}px, ${(rand(i, 5) - 0.5) * exitP * 140}px) rotate(${exitP * (rand(i, 7) - 0.5) * 90}deg)`,
                filter: `blur(${exitP * rand(i, 9) * 4}px)`,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
      );
    default:
      return <div style={base}>{text}</div>;
  }
};

/** Two-layer headline: small setup line + big headline with keyword emphasis. */
export const KineticHeadline: React.FC<{
  setup?: string;
  headline: string;
  keywords?: string[];
  preset?: TextPresetName;
  startAt?: number;
  exitAt?: number;
  align?: 'left' | 'center';
  size?: number;
  width?: number;
  setupSize?: number;
}> = ({setup, headline, keywords = [], preset = 'blur-rise', startAt = 0, exitAt, align = 'center', size = 86, width = 900, setupSize = 28}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const setupP = interpolate(frame, [startAt, startAt + fps * 0.35], [0, 1], {easing: easeOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{width, display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', gap: 18}}>
      {setup ? (
        <div
          style={{
            fontFamily: FONT_FAMILY.body,
            fontSize: setupSize,
            fontWeight: 600,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: COLOR.textDim,
            opacity: setupP,
            transform: `translateY(${(1 - setupP) * 12}px)`,
          }}
        >
          {setup}
        </div>
      ) : null}
      <KineticText preset={preset} text={headline} keywords={keywords} startAt={startAt + Math.round(fps * 0.12)} exitAt={exitAt} size={size} width={width} align={align} />
    </div>
  );
};
