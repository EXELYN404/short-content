import React from 'react';
import {AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {BookmarkIcon, CheckIcon, Cursor, Kicker, SparkleIcon, XIcon} from '../components/ui';
import {localCue, seeded} from '../lib';
import {COLORS, FONT, FONT_BODY, FONT_MONO} from '../theme';
import {SceneData} from '../types';

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const pop = (frame: number, delay: number, fps: number, damping = 15, stiffness = 150) =>
  spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.7}});

const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], CLAMP);

const GoogleGlyph: React.FC<{size?: number; color?: string}> = ({size = 64, color = COLORS.ink}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      border: `1px solid ${color}44`,
      background: 'rgba(255,255,255,0.04)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT,
      fontSize: size * 0.52,
      fontWeight: 800,
      color,
    }}
  >
    G
  </div>
);

const AiGlyph: React.FC<{size?: number; color?: string}> = ({size = 64, color = COLORS.accent}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      border: `1px solid ${color}55`,
      background: `${color}14`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: `0 0 34px ${color}22`,
    }}
  >
    <SparkleIcon size={size * 0.55} color={color} />
  </div>
);

const PanelLabel: React.FC<{name: string; sub: string; color?: string}> = ({name, sub, color = COLORS.muted}) => (
  <div>
    <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, letterSpacing: -1, color: COLORS.ink}}>{name}</div>
    <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2.2, color, marginTop: 6}}>{sub}</div>
  </div>
);

const Chip: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({
  children,
  color = COLORS.muted,
  style,
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 20px',
      borderRadius: 999,
      border: `1px solid ${color}44`,
      background: `${color}12`,
      color,
      fontFamily: FONT,
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: 1.6,
      ...style,
    }}
  >
    {children}
  </div>
);

const LiveDot: React.FC<{frame: number; color?: string}> = ({frame, color = COLORS.success}) => {
  const pulse = 0.55 + Math.sin(frame / 6) * 0.35;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 99,
          background: color,
          boxShadow: `0 0 0 ${6 + pulse * 8}px ${color}22, 0 0 22px ${color}`,
          opacity: 0.6 + pulse * 0.4,
        }}
      />
      <span style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2, color}}>LIVE</span>
    </div>
  );
};

const Bar: React.FC<{width: number; height?: number; opacity?: number; style?: React.CSSProperties}> = ({
  width,
  height = 12,
  opacity = 0.14,
  style,
}) => (
  <div style={{width, height, borderRadius: 99, background: `rgba(255,255,255,${opacity})`, ...style}} />
);

/* ------------------------------------------------------------------ */
/* 1. Hook                                                             */
/* ------------------------------------------------------------------ */

type HookProps = {
  kicker: string;
  titleTop: string;
  titleMid: string;
  titleBottom: string;
  panelLeft: string;
  panelRight: string;
  badge: string;
};

const Kinetic: React.FC<{text: string; start: number; size: number; outline?: boolean; color?: string}> = ({
  text,
  start,
  size,
  outline = false,
  color = COLORS.ink,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', justifyContent: 'center', columnGap: size * 0.14, flexWrap: 'wrap'}}>
      {text.split(' ').map((word, i) => {
        const p = spring({frame: frame - start - i * 4, fps, config: {damping: 15, stiffness: 170, mass: 0.62}});
        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              fontFamily: FONT,
              fontSize: size,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -size * 0.035,
              color: outline ? 'transparent' : color,
              WebkitTextStroke: outline ? '2px rgba(244,244,245,0.5)' : undefined,
              opacity: Math.max(0, p),
              transform: `translateY(${(1 - p) * 46}px) rotateX(${(1 - p) * -38}deg) scale(${0.92 + p * 0.08})`,
              filter: 'drop-shadow(0 14px 38px rgba(0,0,0,0.45))',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const GvaHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as HookProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pintar = localCue(scene, 'pintar', 0);
  const tiga = localCue(scene, 'tiga', 90);
  const jago = localCue(scene, 'jago', 220);

  const leftIn = pop(frame, 10, fps, 14, 120);
  const rightIn = pop(frame, 24, fps, 14, 120);
  const vsIn = pop(frame, 40, fps, 12, 180);
  const win = pop(frame, jago, fps, 16, 110);
  const bigThree = interpolate(frame, [tiga, tiga + 24], [0, 1], CLAMP);

  return (
    <CameraRig
      keys={[
        {at: 0, zoom: 1.1, rotateX: 3, rotateY: -3},
        {at: 40, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: jago, zoom: 1.03, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            top: 420,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 760,
            fontWeight: 800,
            lineHeight: 0.8,
            color: 'transparent',
            WebkitTextStroke: '2px rgba(103,232,249,0.18)',
            opacity: bigThree * 0.9,
            transform: `scale(${0.9 + bigThree * 0.1})`,
          }}
        >
          3
        </div>

        <div style={{position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 8}}>
            {p.kicker}
          </Kicker>
        </div>

        <div style={{position: 'absolute', top: 236, left: 40, right: 40, textAlign: 'center'}}>
          <Kinetic text={p.titleTop} start={pintar} size={62} />
          <div style={{height: 4}} />
          <Kinetic text={p.titleMid} start={pintar + 8} size={148} />
          <div style={{height: 2}} />
          <Kinetic text={p.titleBottom} start={pintar + 18} size={92} outline />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 830,
            left: 54,
            width: 452,
            height: 640,
            opacity: Math.max(0, leftIn),
            transform: `translateX(${(1 - leftIn) * -240}px) scale(${1 + win * 0.035})`,
          }}
        >
          <GlassCard
            glow={COLORS.ink}
            intensity={0.12}
            style={{height: '100%', borderColor: `rgba(103,232,249,${0.12 + win * 0.5})`}}
          >
            <div style={{padding: '40px 34px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <GoogleGlyph size={62} />
                <PanelLabel name={p.panelLeft} sub="SEARCH • REAL-TIME" />
              </div>

              <div
                style={{
                  marginTop: 34,
                  height: 66,
                  borderRadius: 16,
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 20px',
                  fontFamily: FONT_BODY,
                  fontSize: 20,
                  color: COLORS.muted,
                }}
              >
                harga tiket hari ini
              </div>

              <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 18}}>
                <Bar width={330} height={14} opacity={0.24} />
                <Bar width={280} height={10} opacity={0.14} />
                <Bar width={310} height={10} opacity={0.1} />
              </div>

              <div style={{marginTop: 'auto'}}>
                <Chip color={COLORS.success} style={{fontSize: 17}}>
                  <CheckIcon size={18} /> DETIK INI
                </Chip>
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 830,
            right: 54,
            width: 452,
            height: 640,
            opacity: Math.max(0, rightIn) * (1 - win * 0.35),
            transform: `translateX(${(1 - rightIn) * 240}px) scale(${1 - win * 0.02})`,
          }}
        >
          <GlassCard glow={COLORS.accent} intensity={0.18} style={{height: '100%'}}>
            <div style={{padding: '40px 34px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <AiGlyph size={62} />
                <PanelLabel name={p.panelRight} sub="MODEL • NO TOOLS" color={COLORS.accent} />
              </div>

              <div
                style={{
                  marginTop: 34,
                  borderRadius: 16,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.03)',
                  padding: '18px 20px',
                  fontFamily: FONT_BODY,
                  fontSize: 19,
                  lineHeight: 1.45,
                  color: COLORS.muted,
                }}
              >
                Harga tiket? Data saya berhenti seminggu lalu.
              </div>

              <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18}}>
                <Bar width={300} height={14} opacity={0.18} />
                <Bar width={250} height={10} opacity={0.1} />
                <Bar width={290} height={10} opacity={0.08} />
              </div>

              <div style={{marginTop: 'auto'}}>
                <Chip color={COLORS.danger} style={{fontSize: 17}}>
                  <XIcon size={18} /> DATA LAMA
                </Chip>
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1090,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: Math.max(0, vsIn),
            transform: `scale(${0.6 + vsIn * 0.4})`,
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.18)',
              background: 'rgba(8,10,14,0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT,
              fontSize: 38,
              fontWeight: 800,
              color: COLORS.ink,
              boxShadow: '0 0 50px rgba(0,0,0,0.65)',
            }}
          >
            VS
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1540,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: fade(frame, jago, jago + 16),
          }}
        >
          <Chip color={COLORS.amber} style={{fontSize: 18}}>
            {p.badge}
          </Chip>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Berita terkini                                                   */
/* ------------------------------------------------------------------ */

type NewsProps = {
  kicker: string;
  title: string;
  staleLabel: string;
  staleValue: string;
  liveLabel: string;
  liveValue: string;
  verdict: string;
};

export const GvaNews: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as NewsProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const berita = localCue(scene, 'berita', 0);
  const seminggu = localCue(scene, 'seminggu', 100);
  const detik = localCue(scene, 'detik', 190);

  const stamp = pop(frame, seminggu, fps, 11, 200);
  const live = pop(frame, berita + 16, fps, 14, 130);
  const staleShift = (1 - stamp) * -60;

  return (
    <CameraRig keys={[{at: 0, zoom: 1.04, rotateX: 2, rotateY: -1}, {at: 60, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 8}}>
            {p.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 232,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 86,
            fontWeight: 800,
            letterSpacing: -3,
            color: COLORS.ink,
            opacity: fade(frame, berita, berita + 12),
            transform: `translateY(${(1 - fade(frame, berita, berita + 12)) * 26}px)`,
          }}
        >
          {p.title}
        </div>

        <div style={{position: 'absolute', top: 430, left: 70, width: 940}}>
          <GlassCard glow={COLORS.danger} intensity={0.1} style={{height: 300}}>
            <div style={{padding: '30px 32px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <AiGlyph size={46} color={COLORS.danger} />
                  <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.ink}}>{p.staleLabel}</div>
                </div>
                <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2, color: COLORS.dim}}>
                  CACHE • TIDAK LIVE
                </div>
              </div>

              <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14}}>
                <Bar width={720} height={18} opacity={0.2} />
                <Bar width={620} height={12} opacity={0.12} />
                <Bar width={680} height={12} opacity={0.1} />
              </div>

              <div
                style={{
                  position: 'absolute',
                  right: 34,
                  bottom: 30,
                  transform: `rotate(-7deg) translateX(${staleShift}px) scale(${0.7 + stamp * 0.3})`,
                  opacity: Math.max(0, stamp),
                  border: `3px solid ${COLORS.danger}`,
                  borderRadius: 12,
                  padding: '10px 18px',
                  fontFamily: FONT,
                  fontSize: 34,
                  fontWeight: 800,
                  letterSpacing: 2,
                  color: COLORS.danger,
                  background: 'rgba(248,113,113,0.08)',
                  boxShadow: '0 0 34px rgba(248,113,113,0.18)',
                }}
              >
                {p.staleValue}
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 770,
            left: 70,
            width: 940,
            opacity: Math.max(0, live),
            transform: `translateY(${(1 - live) * 40}px)`,
          }}
        >
          <GlassCard
            glow={COLORS.success}
            intensity={0.14}
            style={{height: 300, borderColor: `rgba(52,211,153,${0.2 + live * 0.3})`}}
          >
            <div style={{padding: '30px 32px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <GoogleGlyph size={46} />
                  <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.ink}}>{p.liveLabel}</div>
                </div>
                <LiveDot frame={frame} />
              </div>

              <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14}}>
                <Bar width={760} height={18} opacity={0.26} />
                <Bar width={640} height={12} opacity={0.16} />
              </div>

              <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'flex-end'}}>
                <Chip color={COLORS.success} style={{fontSize: 18}}>
                  <CheckIcon size={18} /> {p.liveValue}
                </Chip>
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 1130, left: 110, width: 860}}>
          <div style={{position: 'relative', height: 2, background: 'rgba(255,255,255,0.12)', borderRadius: 99}}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${(i / 6) * 100}%`,
                  top: -4,
                  width: 2,
                  height: 10,
                  background: 'rgba(255,255,255,0.18)',
                }}
              />
            ))}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: -11,
                width: 24,
                height: 24,
                borderRadius: 99,
                background: COLORS.bgElevated,
                border: `2px solid ${COLORS.danger}`,
                transform: `translateX(${-(1 - Math.max(0, stamp)) * 30}px)`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: -13,
                width: 28,
                height: 28,
                borderRadius: 99,
                background: COLORS.success,
                boxShadow: `0 0 0 ${8 + Math.sin(frame / 6) * 4}px rgba(52,211,153,0.12)`,
                opacity: Math.max(0, live),
              }}
            />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 18}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 1.6, color: COLORS.danger}}>
              −7 HARI
            </span>
            <span style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 1.6, color: COLORS.success}}>
              SEKARANG
            </span>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1300,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: fade(frame, seminggu + 40, seminggu + 60),
          }}
        >
          <Chip color={COLORS.amber} style={{fontSize: 20}}>
            {p.verdict}
          </Chip>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 3. Harga dan stok                                                   */
/* ------------------------------------------------------------------ */

type PriceProps = {
  kicker: string;
  title: string;
  cards: string[];
  counterLabel: string;
  verdict: string;
};

const PRICES = ['Rp 1.250.000', 'Rp 1.275.000', 'Rp 1.190.000', 'Rp 1.310.000', 'Rp 1.240.000'];

export const GvaPrice: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as PriceProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const harga = localCue(scene, 'harga', 0);
  const tiket = localCue(scene, 'tiket', 90);
  const berubah = localCue(scene, 'berubah', 220);

  const flicker = frame > berubah ? 3 : 9;
  const tick = Math.floor(frame / flicker);
  const pulse = 0.4 + Math.sin(frame / 5) * 0.3;

  return (
    <CameraRig keys={[{at: 0, zoom: 1.05, rotateX: 2, rotateY: 0}, {at: 80, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 8}}>
            {p.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 232,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: -3,
            color: COLORS.ink,
            opacity: fade(frame, harga, harga + 12),
          }}
        >
          {p.title}
        </div>

        <div style={{position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22}}>
          {p.cards.map((name, i) => {
            const inP = pop(frame, tiket + i * 10, fps, 14, 140);
            const value = PRICES[(tick + i * 3) % PRICES.length];
            const ring = frame > berubah ? 0.18 + pulse * 0.25 : 0.12;
            return (
              <div
                key={name}
                style={{
                  width: 300,
                  opacity: Math.max(0, inP),
                  transform: `translateY(${(1 - inP) * 54}px) scale(${0.94 + inP * 0.06})`,
                }}
              >
                <GlassCard glow={COLORS.amber} intensity={0.12} style={{height: 400, borderColor: `rgba(251,191,36,${ring})`}}>
                  <div style={{padding: '30px 24px', display: 'flex', flexDirection: 'column', height: '100%'}}>
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 16,
                        border: '1px solid rgba(255,255,255,0.14)',
                        background: 'rgba(255,255,255,0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT,
                        fontSize: 24,
                        fontWeight: 800,
                        color: COLORS.muted,
                      }}
                    >
                      {i + 1}
                    </div>
                    <div style={{marginTop: 22, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink, letterSpacing: 0.4}}>
                      {name}
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        fontFamily: FONT_MONO,
                        fontSize: 25,
                        fontWeight: 700,
                        color: frame > berubah ? COLORS.amber : COLORS.muted,
                        letterSpacing: -0.5,
                      }}
                    >
                      {value}
                    </div>
                    <div style={{marginTop: 12}}>
                      <Bar width={190} height={9} opacity={0.12} />
                    </div>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 950,
            left: 70,
            width: 940,
            opacity: fade(frame, tiket, tiket + 20),
          }}
        >
          <GlassCard glow={COLORS.amber} intensity={0.1} style={{height: 118}}>
            <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 30px', gap: 18}}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 99,
                  background: COLORS.amber,
                  opacity: 0.5 + pulse * 0.5,
                  boxShadow: `0 0 22px ${COLORS.amber}`,
                }}
              />
              <div style={{fontFamily: FONT_MONO, fontSize: 15, letterSpacing: 3, color: COLORS.dim}}>LIVE PRICE FEED</div>
              <div style={{marginLeft: 'auto', display: 'flex', gap: 14}}>
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      color: COLORS.muted,
                      opacity: 0.35 + seeded(tick + i) * 0.55,
                    }}
                  >
                    {Math.floor(seeded(tick * 7 + i) * 900 + 100)}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1130,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: fade(frame, berubah, berubah + 16),
          }}
        >
          <Chip color={COLORS.amber} style={{fontSize: 20}}>
            {p.counterLabel}
          </Chip>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1250,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: fade(frame, berubah + 30, berubah + 50),
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, letterSpacing: -0.5, color: COLORS.ink}}>
            {p.verdict}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 4. Tanpa alat vs dengan alat                                        */
/* ------------------------------------------------------------------ */

type ToolsProps = {
  kicker: string;
  title: string;
  offLabel: string;
  offValue: string;
  onLabel: string;
  onValue: string;
  verdict: string;
};

export const GvaTools: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as ToolsProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tahu = localCue(scene, 'tahu', 0);
  const alat = localCue(scene, 'alat', 120);

  const offIn = pop(frame, tahu, fps, 14, 130);
  const onIn = pop(frame, alat, fps, 13, 150);
  const arrow = pop(frame, alat - 10, fps, 14, 120);

  return (
    <CameraRig keys={[{at: 0, zoom: 1.05, rotateY: -2}, {at: alat, zoom: 1.0, rotateY: 2}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 20, letterSpacing: 7}}>
            {p.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 236,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 82,
            fontWeight: 800,
            letterSpacing: -3,
            color: COLORS.ink,
            opacity: fade(frame, tahu, tahu + 12),
          }}
        >
          {p.title}
        </div>

        <div style={{position: 'absolute', top: 470, left: 54, width: 440}}>
          <div
            style={{
              opacity: Math.max(0, offIn) * (1 - Math.max(0, onIn) * 0.25),
              transform: `translateY(${(1 - offIn) * 40}px)`,
            }}
          >
            <GlassCard glow={COLORS.danger} intensity={0.1} style={{height: 640}}>
              <div style={{padding: '36px 30px', display: 'flex', flexDirection: 'column', height: '100%'}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>{p.offLabel}</div>
                  <XIcon size={30} />
                </div>
                <div style={{marginTop: 40, fontFamily: FONT, fontSize: 110, fontWeight: 800, color: COLORS.dim, lineHeight: 1}}>
                  ?
                </div>
                <div style={{marginTop: 18, fontFamily: FONT_MONO, fontSize: 14, letterSpacing: 2, color: COLORS.danger}}>
                  {p.offValue}
                </div>
                <div style={{marginTop: 36, display: 'flex', flexDirection: 'column', gap: 14}}>
                  <Bar width={300} height={12} opacity={0.1} />
                  <Bar width={240} height={10} opacity={0.08} />
                  <Bar width={270} height={10} opacity={0.06} />
                </div>
                <div style={{marginTop: 'auto'}}>
                  <Chip color={COLORS.danger} style={{fontSize: 16}}>
                    TIDAK BISA DIJAWAB
                  </Chip>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 760,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: Math.max(0, arrow),
            transform: `scale(${0.6 + arrow * 0.4}) rotate(90deg)`,
          }}
        >
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 99,
              border: '1px solid rgba(103,232,249,0.4)',
              background: 'rgba(103,232,249,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: COLORS.accent,
              fontFamily: FONT,
              fontSize: 34,
              fontWeight: 800,
              boxShadow: `0 0 40px rgba(103,232,249,${0.1 + arrow * 0.2})`,
            }}
          >
            →
          </div>
        </div>

        <div style={{position: 'absolute', top: 860, right: 54, width: 440}}>
          <div
            style={{
              opacity: Math.max(0, onIn),
              transform: `translateY(${(1 - onIn) * 44}px) scale(${0.96 + onIn * 0.04})`,
            }}
          >
            <GlassCard
              glow={COLORS.accent}
              intensity={0.22}
              sweep
              sweepDelay={10}
              style={{height: 640, borderColor: `rgba(103,232,249,${0.2 + onIn * 0.35})`}}
            >
              <div style={{padding: '36px 30px', display: 'flex', flexDirection: 'column', height: '100%'}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>{p.onLabel}</div>
                  <CheckIcon size={30} />
                </div>

                <div style={{marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 10}}>
                  {['web_search', 'harga_api'].map((tool) => (
                    <div
                      key={tool}
                      style={{
                        padding: '8px 14px',
                        borderRadius: 8,
                        border: '1px solid rgba(103,232,249,0.28)',
                        background: 'rgba(103,232,249,0.07)',
                        fontFamily: FONT_MONO,
                        fontSize: 14,
                        color: COLORS.accent,
                      }}
                    >
                      {tool}
                    </div>
                  ))}
                </div>

                <div style={{marginTop: 34, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: COLORS.ink, letterSpacing: -1}}>
                  Rp 1.250.000
                </div>
                <div style={{marginTop: 12, fontFamily: FONT_MONO, fontSize: 14, letterSpacing: 2, color: COLORS.success}}>
                  {p.onValue}
                </div>

                <div style={{marginTop: 32, display: 'flex', flexDirection: 'column', gap: 14}}>
                  <Bar width={310} height={12} opacity={0.16} />
                  <Bar width={260} height={10} opacity={0.1} />
                </div>

                <div style={{marginTop: 'auto'}}>
                  <Chip color={COLORS.success} style={{fontSize: 16}}>
                    <CheckIcon size={16} /> JAWABAN AKURAT
                  </Chip>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1580,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: fade(frame, alat + 40, alat + 60),
          }}
        >
          <Chip color={COLORS.accent} style={{fontSize: 19}}>
            {p.verdict}
          </Chip>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 5. Sumber yang bisa diklik                                          */
/* ------------------------------------------------------------------ */

type SourceProps = {
  kicker: string;
  title: string;
  fakeLabel: string;
  fakeValue: string;
  realLabel: string;
  realValue: string;
  verdict: string;
};

export const GvaSource: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as SourceProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sumber = localCue(scene, 'sumber', 0);
  const ngarang = localCue(scene, 'ngarang', 90);
  const halaman = localCue(scene, 'halaman', 190);

  const glitchOn = frame > ngarang && frame < ngarang + 34;
  const jitter = glitchOn ? (seeded(frame) - 0.5) * 16 : 0;
  const stamp = pop(frame, ngarang + 18, fps, 10, 220);
  const realIn = pop(frame, sumber + 16, fps, 14, 130);
  const click = pop(frame, halaman + 20, fps, 16, 180);

  return (
    <CameraRig keys={[{at: 0, zoom: 1.05}, {at: 70, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            {p.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 232,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: -3,
            color: COLORS.ink,
            opacity: fade(frame, sumber, sumber + 12),
          }}
        >
          {p.title}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 440,
            left: 70,
            width: 940,
            transform: `translateX(${jitter}px)`,
          }}
        >
          <GlassCard glow={COLORS.danger} intensity={0.1} style={{height: 320}}>
            <div style={{padding: '26px 30px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <AiGlyph size={42} color={COLORS.danger} />
                <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.ink}}>{p.fakeLabel}</div>
                <div style={{marginLeft: 'auto', fontFamily: FONT_MONO, fontSize: 12, letterSpacing: 2, color: COLORS.dim}}>
                  SITASI • TANPA VERIFIKASI
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  height: 52,
                  borderRadius: 10,
                  border: `1px solid rgba(248,113,113,${0.25 + (glitchOn ? 0.35 : 0)})`,
                  background: 'rgba(248,113,113,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 18px',
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  color: COLORS.danger,
                  letterSpacing: 0.4,
                }}
              >
                blog-berita-palsu.com/artikel/2026
              </div>

              <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12}}>
                <Bar width={700} height={14} opacity={0.16} />
                <Bar width={560} height={10} opacity={0.1} />
              </div>

              <div
                style={{
                  position: 'absolute',
                  right: 28,
                  bottom: 24,
                  transform: `rotate(-8deg) scale(${0.7 + stamp * 0.3})`,
                  opacity: Math.max(0, stamp),
                  border: `3px solid ${COLORS.danger}`,
                  borderRadius: 10,
                  padding: '8px 16px',
                  fontFamily: FONT,
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: 2,
                  color: COLORS.danger,
                  background: 'rgba(248,113,113,0.08)',
                }}
              >
                {p.fakeValue}
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 800,
            left: 70,
            width: 940,
            opacity: Math.max(0, realIn),
            transform: `translateY(${(1 - realIn) * 46}px)`,
          }}
        >
          <GlassCard
            glow={COLORS.success}
            intensity={0.14}
            style={{height: 320, borderColor: `rgba(52,211,153,${0.16 + realIn * 0.3})`}}
          >
            <div style={{padding: '26px 30px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <GoogleGlyph size={42} />
                <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.ink}}>{p.realLabel}</div>
                <div style={{marginLeft: 'auto'}}>
                  <Chip color={COLORS.success} style={{fontSize: 15, padding: '8px 14px'}}>
                    <CheckIcon size={15} /> {p.realValue}
                  </Chip>
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  height: 52,
                  borderRadius: 10,
                  border: '1px solid rgba(52,211,153,0.28)',
                  background: 'rgba(52,211,153,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 18px',
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  color: COLORS.success,
                  letterSpacing: 0.4,
                }}
              >
                kompas.com/berita/harga-tiket-hari-ini
              </div>

              <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12}}>
                <Bar width={720} height={14} opacity={0.2} />
                <Bar width={600} height={10} opacity={0.12} />
              </div>

              <div
                style={{
                  position: 'absolute',
                  right: 60,
                  bottom: 40,
                  opacity: Math.max(0, click),
                  transform: `translate(${(1 - click) * 26}px, ${(1 - click) * 20}px) scale(${0.9 + click * 0.1})`,
                }}
              >
                <Cursor size={44} />
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1210,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: fade(frame, halaman + 30, halaman + 50),
          }}
        >
          <Chip color={COLORS.accent} style={{fontSize: 20}}>
            {p.verdict}
          </Chip>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 6. Outro                                                            */
/* ------------------------------------------------------------------ */

type OutroProps = {
  kicker: string;
  titleTop: string;
  titleBottom: string;
  cta: string;
  brand: string;
};

export const GvaOutro: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as OutroProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mikir = localCue(scene, 'mikir', 0);
  const fakta = localCue(scene, 'fakta', 80);
  const simpan = localCue(scene, 'simpan', 170);

  const topIn = pop(frame, mikir, fps, 14, 120);
  const bottomIn = pop(frame, fakta, fps, 14, 120);
  const ctaIn = pop(frame, simpan, fps, 12, 160);
  const bounce = 1 + Math.sin(frame / 9) * 0.03 * ctaIn;

  return (
    <CameraRig keys={[{at: 0, zoom: 1.06}, {at: 60, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            {p.kicker}
          </Kicker>
        </div>

        <div style={{position: 'absolute', top: 380, left: 40, right: 40, textAlign: 'center'}}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -3,
              color: COLORS.accent,
              opacity: Math.max(0, topIn),
              transform: `translateY(${(1 - topIn) * 40}px)`,
              textShadow: '0 0 60px rgba(103,232,249,0.28)',
            }}
          >
            {p.titleTop}
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT,
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: -1.4,
              lineHeight: 1.06,
              color: COLORS.ink,
              opacity: Math.max(0, bottomIn),
              transform: `translateY(${(1 - bottomIn) * 40}px)`,
            }}
          >
            {p.titleBottom}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 700,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: Math.max(0, ctaIn),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '22px 34px',
              borderRadius: 999,
              border: '1px solid rgba(103,232,249,0.4)',
              background: 'rgba(103,232,249,0.08)',
              boxShadow: '0 0 60px rgba(103,232,249,0.16)',
              transform: `scale(${(0.9 + ctaIn * 0.1) * bounce})`,
            }}
          >
            <BookmarkIcon size={30} color={COLORS.accent} filled />
            <span style={{fontFamily: FONT, fontSize: 27, fontWeight: 800, letterSpacing: 1.2, color: COLORS.ink}}>
              {p.cta}
            </span>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 860,
            left: 90,
            right: 90,
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
            opacity: Math.max(0, ctaIn),
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 930,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: 18,
            opacity: Math.max(0, ctaIn),
          }}
        >
          {['AI', 'GOOGLE', 'SUMBER'].map((tag) => (
            <div
              key={tag}
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(255,255,255,0.03)',
                fontFamily: FONT,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: 2.4,
                color: COLORS.dim,
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1250,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            opacity: fade(frame, simpan + 20, simpan + 45),
          }}
        >
          <img src={staticFile('logo-exelyn.png')} style={{width: 92, height: 92, objectFit: 'contain'}} />
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, letterSpacing: 6, color: COLORS.ink}}>{p.brand}</div>
          <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 3, color: COLORS.dim}}>
            AI DAN KODING, DIBUAT SIMPLE
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
