import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, FONT, FONT_BODY, FONT_MONO, glassStyle, STYLE} from '../theme';
import {Background} from '../components/Background';
import {ParallaxDepth} from '../components/ParallaxDepth';
import {GlassCard} from '../components/GlassCard';
import {CameraRig} from '../components/CameraRig';
import {LightSweep} from '../components/LightSweep';
import {
  Kicker,
  Pill,
  SparkleIcon,
  CheckIcon,
  XIcon,
  BookmarkIcon,
  FollowIcon,
  ArrowIcon,
  Cursor,
  TypingDots,
} from '../components/ui';
import {SceneData} from '../types';

const {enterFrames, exitFrames} = STYLE.motion;
const GLOW = COLORS.glow;
const INK = COLORS.ink;
const MUTED = COLORS.muted;
const DIM = COLORS.dim;
const LINE = COLORS.line;
const RED = COLORS.danger;
const GREEN = COLORS.success;
const AMBER = COLORS.amber;
const BLUE = '#3b82f6';
const VIOLET = '#a78bfa';
const CYAN = '#22d3ee';

type SceneScene = {
  scene: SceneData;
  localFrame: number;
  duration: number;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => t * t * (3 - 2 * t);

/* ========================================================================
   SHARED HELPERS
   ======================================================================== */

const localCue = (scene: SceneData, id: string): number => {
  const cue = scene.cues[id];
  return cue ? cue.startFrame - scene.startFrame : 0;
};

const activeCue = (scene: SceneData, id: string, frame: number): boolean => {
  const cue = scene.cues[id];
  if (!cue) return false;
  return frame >= cue.startFrame && frame < cue.endFrame;
};

const Text = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => (
  <div
    style={{
      fontFamily: FONT_BODY,
      color: INK,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ========================================================================
   SCENE 1 : HOOK — 3 AI DISKUSI BARENG? (0 - 6.63s)
   ======================================================================== */

export const MultiAgentHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const local = frame - scene.startFrame;

  // Giant glass "3" with camera zoom-out + impact shake at "BARENG?"
  const numScale = interpolate(local, [0, 18], [1.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const numOpacity = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Orbit rings rotate continuously
  const r1 = (local / 20) * 360;
  const r2 = -((local / 30) * 360);
  const r3 = (local / 45) * 360;

  // Screen shake on impact (around 3.0s / when "BARENG?" hits)
  const shake = Math.min(1, Math.max(0, (local - 90) / 8));
  const shakeX = Math.sin(frame / 4) * 6 * shake;
  const shakeY = Math.cos(frame / 5) * 6 * shake;

  const reveal = localCue(scene, 'reveal'); // "tiga AI disuruh diskusi bareng"
  const kickerOpacity = interpolate(local, [reveal, reveal + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Background />
      <ParallaxDepth />
      <AbsoluteFill
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0) scale(${1 + shake * 0.02})`,
        }}
      >
        {/* Orbit rings */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 360,
            height: 360,
            marginTop: -180,
            marginLeft: -180,
            border: `2px solid ${BLUE}`,
            borderRadius: '50%',
            opacity: 0.5,
            transform: `rotate(${r1}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 540,
            height: 540,
            marginTop: -270,
            marginLeft: -270,
            border: `2px solid ${VIOLET}`,
            borderRadius: '50%',
            opacity: 0.35,
            transform: `rotate(${r2}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 720,
            height: 720,
            marginTop: -360,
            marginLeft: -360,
            border: `2px solid ${CYAN}`,
            borderRadius: '50%',
            opacity: 0.25,
            transform: `rotate(${r3}deg)`,
          }}
        />
        {/* Center sun */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 44,
            height: 44,
            marginTop: -22,
            marginLeft: -22,
            background: '#fff',
            borderRadius: '50%',
            boxShadow: `0 0 30px ${GLOW}`,
            zIndex: 3,
          }}
        />
        <div
          style={{
            fontFamily: FONT,
            fontSize: 260,
            fontWeight: 800,
            lineHeight: 1,
            color: '#fff',
            letterSpacing: -0.03,
            transform: `scale(${numScale})`,
            opacity: numOpacity,
            filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.35))',
            textShadow: '0 0 40px rgba(255,255,255,0.25)',
          }}
        >
          3
        </div>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            marginTop: 250,
            fontFamily: FONT,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: 0.2,
            textTransform: 'uppercase',
            color: GLOW,
            opacity: kickerOpacity,
            transform: `translateY(${20 * (1 - kickerOpacity)}px)`,
            textShadow: `0 0 20px ${GLOW}`,
          }}
        >
          3 AI DISKUSI BARENG?
        </div>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            marginTop: 320,
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 400,
            color: MUTED,
            opacity: kickerOpacity,
            textAlign: 'center',
            maxWidth: 860,
            lineHeight: 1.5,
          }}
        >
          Tiga AI, satu tugas, diskusi bareng.
        </div>
      </AbsoluteFill>

      <LightSweep delay={6} color="rgba(255,255,255,0.25)" angle={16} />
    </AbsoluteFill>
  );
};

/* ========================================================================
   SCENE 2 : MASALAH CHATBOT (6.63 - 14.67s)
   Chat bubbles back-and-forth, revisi counter, red stuck loading bar
   ======================================================================== */

const TURNS = [
  {who: 'Kamu', text: 'Tolong buatkan desain landing page.', them: true},
  {who: 'Bot', text: 'Baik, ini hasilnya.', them: false},
  {who: 'Kamu', text: 'Revisi: ubah warna jadi gelap.', them: true},
  {who: 'Bot', text: 'Oke, sudah.', them: false},
  {who: 'Kamu', text: 'Revisi: tambah tombol CTA.', them: true},
  {who: 'Bot', text: 'Siap.', them: false},
  {who: 'Kamu', text: 'Revisi: perbaiki typo di hero.', them: true},
  {who: 'Bot', text: 'Done.', them: false},
  {who: 'Kamu', text: 'Revisi: ganti font.', them: true},
  {who: 'Bot', text: 'Selesai.', them: false},
];

export const MultiAgentProblem: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const local = frame - scene.startFrame;

  // Turns appear one by one with spacing
  TURNS.forEach(() => {});

  return (
    <AbsoluteFill>
      <Background />
      <ParallaxDepth />
      <AbsoluteFill
        style={{
          position: 'absolute',
          top: 180,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 0.18,
            textTransform: 'uppercase',
            color: GLOW,
            opacity: 0.85,
          }}
        >
          CHATBOT BIASA
        </div>

        {/* Chat container */}
        <div
          style={{
            width: 720,
            maxWidth: '92%',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            padding: '0 40px',
          }}
        >
          {TURNS.map((turn, i) => {
            const appear = 14 + i * 26; // frames per turn
            const disappear = appear + 20;
            const op = interpolate(local, [appear, appear + 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const off = interpolate(local, [disappear, disappear + 10], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            if (local < appear - 2 || local > disappear + 10) return null;
            return (
              <div
                key={i}
                style={{
                  opacity: Math.min(op, off),
                  transform: `translateY(${20 * (1 - op)}px)`,
                  alignSelf: turn.them ? 'flex-start' : 'flex-end',
                  maxWidth: '68%',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: 0.14,
                    textTransform: 'uppercase',
                    color: turn.them ? GLOW : DIM,
                    marginBottom: 6,
                  }}
                >
                  {turn.who}
                </div>
                <div
                  style={{
                    padding: '13px 18px',
                    borderRadius: 18,
                    background: turn.them
                      ? `rgba(59,130,246,0.14)`
                      : COLORS.bgElevated,
                    border: `1px solid ${turn.them ? 'rgba(59,130,246,0.32)' : LINE}`,
                    color: turn.them ? '#dbeafe' : INK,
                    fontFamily: FONT_BODY,
                    fontSize: 17,
                    lineHeight: 1.4,
                    boxShadow: turn.them
                      ? '0 0 20px rgba(59,130,246,0.18)'
                      : 'none',
                  }}
                >
                  {turn.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stuck loading bar */}
        {local > 40 && (
          <div
            style={{
              width: 720,
              maxWidth: '92%',
              padding: '0 40px',
              opacity: interpolate(local, [40, 52], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div
              style={{
                height: 7,
                background: 'rgba(255,255,255,0.07)',
                borderRadius: 4,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  height: '100%',
                  width: '100%',
                  background: `linear-gradient(90deg, ${RED}, ${AMBER})`,
                  borderRadius: 4,
                  animation: 'loadPing 1.6s ease-in-out infinite',
                }}
              />
            </div>
            <style>{`@keyframes loadPing { 0% { transform: translateX(-100%) } 60% { transform: translateX(130%) } 100% { transform: translateX(-100%) } }`}</style>
          </div>
        )}

        {/* Revisi counter */}
        {local > 70 && (
          <div
            style={{
              width: 720,
              maxWidth: '92%',
              padding: '0 40px',
              marginTop: 10,
              display: 'flex',
              justifyContent: 'center',
              opacity: interpolate(local, [70, 82], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 18px',
                borderRadius: 999,
                background: `rgba(248,113,113,0.12)`,
                border: `1px solid ${RED}44`,
                color: RED,
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 0.5,
                boxShadow: `0 0 20px ${RED}22`,
              }}
            >
              <span style={{width: 8, height: 8, borderRadius: '50%', background: RED, animation: 'blink 1s infinite'}} />
              <span>Revisi ke-5</span>
            </div>
            <style>{`@keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0.35 } }`}</style>
          </div>
        )}
      </AbsoluteFill>

      <LightSweep delay={10} color="rgba(255,255,255,0.16)" angle={14} />
    </AbsoluteFill>
  );
};

/* ========================================================================
   SCENE 3 : TRANSFORMASI SWARM (14.67 - 22.37s)
   Chatbox explode -> 3 glass cards connected by glowing pipes
   ======================================================================== */

export const MultiAgentTransform: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const local = frame - scene.startFrame;

  // Explode scale of the old chatbox (represented as a glass card breaking)
  const explodeScale = interpolate(local, [0, 14], [1, 1.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const explodeOpacity = interpolate(local, [8, 22], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3 cards slide in
  const cards = [
    {id: 'a1', x: -260, title: 'AGEN 1', color: BLUE},
    {id: 'a2', x: 0, title: 'AGEN 2', color: CYAN},
    {id: 'a3', x: 260, title: 'AGEN 3', color: GLOW},
  ];

  return (
    <AbsoluteFill>
      <Background />
      <ParallaxDepth />

      {/* Exploding chatbox placeholder */}
      <GlassCard
        style={{
          position: 'absolute',
          top: 220,
          left: '50%',
          transform: `translateX(-50%) scale(${explodeScale})`,
          width: 720,
          height: 520,
          opacity: explodeOpacity,
          zIndex: 2,
        }}
      >
        <div style={{padding: 30}}>
          <Kicker color={RED}>CHATBOT BIASA</Kicker>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONT,
              fontSize: 48,
              fontWeight: 800,
              color: INK,
              letterSpacing: -0.02,
            }}
          >
            BOLAK-BALIK PERINTAH
          </div>
        </div>
      </GlassCard>

      {/* Cards container */}
      <AbsoluteFill
        style={{
          position: 'absolute',
          top: 330,
          left: '50%',
          display: 'flex',
          gap: 30,
          transform: `translateX(-50%)`,
          opacity: interpolate(local, [22, 40], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {cards.map((c) => {
          const cardAppear = 28 + (c.x === -260 ? 0 : c.x === 0 ? 6 : 12);
          const op = interpolate(local, [cardAppear, cardAppear + 16], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = interpolate(local, [cardAppear, cardAppear + 16], [40, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <GlassCard
              key={c.id}
              glow={c.color}
              intensity={0.3}
              sweep
              sweepDelay={8}
              style={{
                width: 250,
                height: 380,
                opacity: op,
                transform: `translateY(${y * (1 - op)}px)`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 20,
                  left: 20,
                  right: 20,
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 0.16,
                  textTransform: 'uppercase',
                  color: c.color,
                  opacity: 0.9,
                }}
              >
                {c.title}
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: 32,
                  left: 28,
                  right: 28,
                  fontFamily: FONT,
                  fontSize: 21,
                  fontWeight: 800,
                  color: INK,
                  letterSpacing: -0.02,
                  textAlign: 'center',
                }}
              >
                Modul {c.title.slice(-1)}
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: 86,
                  left: 28,
                  right: 28,
                  height: 1,
                  background: LINE,
                  opacity: 0.6,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 100,
                  left: 28,
                  right: 28,
                  fontFamily: FONT_MONO,
                  fontSize: 10,
                  color: MUTED,
                  textAlign: 'center',
                  lineHeight: 1.4,
                }}
              >
                AI otonom terhubung dalam satu alur.
              </div>
            </GlassCard>
          );
        })}
      </AbsoluteFill>

      {/* Pipes between cards */}
      <AbsoluteFill
        style={{
          position: 'absolute',
          top: 330 + 190,
          left: '50%',
          display: 'flex',
          gap: 30,
          transform: `translateX(-50%)`,
          opacity: interpolate(local, [40, 52], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {[{x: -130, w: 130}, {x: 130, w: 130}].map((p, i) => {
          const op = interpolate(local, [44 + i * 2, 56 + i * 2], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: p.x,
                width: p.w,
                height: 4,
                background: `linear-gradient(90deg, ${GLOW}, #fff)`,
                borderRadius: 2,
                opacity: op,
                boxShadow: `0 0 14px ${GLOW}88`,
                transform: `scaleX(${op})`,
                transformOrigin: 'left center',
              }}
            />
          );
        })}
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          top: 130,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: FONT,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 0.18,
          textTransform: 'uppercase',
          color: GLOW,
          opacity: interpolate(local, [22, 34], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          textShadow: `0 0 20px ${GLOW}`,
        }}
      >
        SATU PERINTAH &rarr; TIM AI OTONOM
      </div>

      <LightSweep delay={6} color="rgba(255,255,255,0.2)" angle={16} />
    </AbsoluteFill>
  );
};

/* ========================================================================
   SCENE 4 : SIMULASI 3 AGEN (22.37 - 46.10s)
   Camera pan across 3 cards: Riset (radar + particles), Eksekutor (code + UI),
   Kritikus (laser scan + bug + shield + check)
   ======================================================================== */

export const MultiAgentSim: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - scene.startFrame;

  // Camera keys: pan across agents with spring
  const camKeys = [
    {at: 0, x: 0, zoom: 1},
    {at: 60, x: -330, zoom: 1.05}, // card 1 riset
    {at: 150, x: 0, zoom: 1}, // card 2 eksekutor
    {at: 240, x: 330, zoom: 1.05}, // card 3 kritikus
  ];

  // Card 1 radar sweep angle
  const radarAngle = interpolate(local, [0, 120], [0, 720], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dataCardsOp = interpolate(local, [20, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Particles from card1 -> card2
  const particleStart = 60;
  const particles = [0, 1, 2, 3, 4, 5].map((k) => {
    const t = particleStart + k * 14;
    const op = interpolate(local, [t, t + 30], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const xOff = interpolate(local, [t, t + 30], [0, 330], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {k, op, xOff};
  });

  // Card 2 code typing
  const codeOp = interpolate(local, [140, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const uiAssembleOp = interpolate(local, [170, 200], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const uiScale = interpolate(local, [170, 200], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 3 laser scan + bug + shield
  const scanTop = interpolate(local, [240, 280], ['40%', '92%'], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bugOp = interpolate(local, [300, 314], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shieldOp = interpolate(local, [330, 354], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shieldScale = interpolate(local, [330, 354], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig keys={camKeys} spotlight>
      <Background />
      <ParallaxDepth />

      <AbsoluteFill
        style={{
          position: 'absolute',
          top: 120,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          padding: '0 60px',
        }}
      >
        {/* Card 1 : AI RISET */}
        <GlassCard glow={BLUE} intensity={0.32} sweep sweepDelay={6}>
          <div style={{position: 'relative', width: 290, height: 460, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: 18,
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 0.14,
                textTransform: 'uppercase',
                color: BLUE,
              }}
            >
              AI &bull; RISET
            </div>
            <div
              style={{
                position: 'relative',
                width: 170,
                height: 170,
                marginTop: 20,
              }}
            >
              <svg
                width={170}
                height={170}
                viewBox="0 0 170 170"
                style={{
                  transform: `rotate(${radarAngle}deg)`,
                  transformOrigin: 'center',
                }}
              >
                <circle cx="85" cy="85" r="78" fill="none" stroke={BLUE} strokeWidth="2" opacity="0.3" />
                <circle cx="85" cy="85" r="48" fill="none" stroke={BLUE} strokeWidth="1.5" opacity="0.25" />
                <circle cx="85" cy="85" r="20" fill="none" stroke={BLUE} strokeWidth="3" opacity="0.9" />
                <line
                  x1="85"
                  y1="85"
                  x2="163"
                  y2="85"
                  stroke={BLUE}
                  strokeWidth="3"
                  style={{transform: `rotate(${radarAngle}deg)`, transformOrigin: '85px 85px'}}
                />
              </svg>
              {/* Data cards stacking */}
              {[{w: 150, h: 86, mt: 10}, {w: 112, h: 64, mt: 10}].map((d, i) => {
                const op = interpolate(local, [22 + i * 4, 34 + i * 4], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      top: 230 + i * 22,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: d.w,
                      height: d.h,
                      background: COLORS.surface,
                      border: `1px solid ${LINE}`,
                      borderRadius: 10,
                      opacity: dataCardsOp * op,
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      boxShadow: '0 0 18px rgba(0,0,0,0.4)',
                    }}
                  />
                );
              })}
            </div>
            {/* Particles shooting to card 2 */}
            {particles.map((p) => (
              <div
                key={p.k}
                style={{
                  position: 'absolute',
                  top: 200,
                  left: 145,
                  width: 8,
                  height: 8,
                  background: BLUE,
                  borderRadius: '50%',
                  boxShadow: `0 0 14px ${BLUE}`,
                  opacity: p.op,
                  transform: `translateX(${p.xOff * p.op}px) translateY(${p.k % 2 === 0 ? -6 : 6}px)`,
                }}
              />
            ))}
            <div
              style={{
                marginTop: 20,
                fontFamily: FONT,
                fontSize: 21,
                fontWeight: 800,
                color: INK,
                textAlign: 'center',
                letterSpacing: -0.02,
              }}
            >
              AI RISET
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: MUTED,
                textAlign: 'center',
                maxWidth: 220,
                lineHeight: 1.5,
              }}
            >
              Mencari data terbaru di internet.
            </div>
          </div>
        </GlassCard>

        {/* Card 2 : AI EKSEKUTOR */}
        <GlassCard glow={CYAN} intensity={0.28} sweep sweepDelay={6}>
          <div style={{position: 'relative', width: 290, height: 460, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: 18,
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 0.14,
                textTransform: 'uppercase',
                color: CYAN,
              }}
            >
              AI &bull; EKSEKUTOR
            </div>
            <div
              style={{
                position: 'relative',
                width: 240,
                height: 300,
                marginTop: 18,
                overflow: 'hidden',
                borderRadius: 14,
                background: 'rgba(0,0,0,0.45)',
                border: `1px solid ${LINE}`,
              }}
            >
              <div
                style={{
                  padding: 16,
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  lineHeight: 1.6,
                  color: '#cbd5e1',
                  opacity: codeOp,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {`const build = async () => {
  await ui.render();
  await design.compose();
  return assembler.pack();
};
build();`}
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: 22,
                  left: 16,
                  right: 16,
                  height: 110,
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${LINE}`,
                  borderRadius: 12,
                  opacity: uiAssembleOp,
                  transform: `scale(${uiScale})`,
                  transformOrigin: 'center',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              />
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT,
                fontSize: 21,
                fontWeight: 800,
                color: INK,
                textAlign: 'center',
                letterSpacing: -0.02,
              }}
            >
              AI EKSEKUTOR
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: MUTED,
                textAlign: 'center',
                maxWidth: 220,
                lineHeight: 1.5,
              }}
            >
              Menulis kode & merakit UI otomatis.
            </div>
          </div>
        </GlassCard>

        {/* Card 3 : AI KRITIKUS */}
        <GlassCard glow={RED} intensity={0.3} sweep sweepDelay={6}>
          <div style={{position: 'relative', width: 290, height: 460, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: 18,
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 0.14,
                textTransform: 'uppercase',
                color: RED,
              }}
            >
              AI &bull; KRITIKUS
            </div>
            <div
              style={{
                position: 'relative',
                width: 190,
                height: 260,
                marginTop: 20,
                overflow: 'hidden',
                borderRadius: 16,
                background: 'rgba(0,0,0,0.45)',
                border: `1px solid ${LINE}`,
              }}
            >
              {/* Laser scan line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: 3,
                  top: scanTop,
                  background: `linear-gradient(90deg, transparent, ${RED}, transparent)`,
                  opacity: 0.95,
                  boxShadow: `0 0 18px ${RED}`,
                  zIndex: 3,
                }}
              />
              {/* Scan target box */}
              <div
                style={{
                  position: 'absolute',
                  left: '20%',
                  top: '38%',
                  width: '60%',
                  height: '22%',
                  border: `2px solid ${RED}`,
                  borderRadius: 8,
                  opacity: bugOp > 0.5 ? 1 : 0,
                  boxShadow: `0 0 16px ${RED}`,
                }}
              />
              {/* Bug icon */}
              <div
                style={{
                  position: 'absolute',
                  left: '46%',
                  top: '52%',
                  width: 24,
                  height: 24,
                  background: RED,
                  borderRadius: 6,
                  opacity: bugOp,
                  boxShadow: `0 0 18px ${RED}`,
                  zIndex: 4,
                  transform: `scale(${bugOp})`,
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%,-50%)',
                    color: '#050506',
                    fontWeight: 900,
                    fontSize: 16,
                  }}
                >
                  &times;
                </span>
              </div>
              {/* Shield + check */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '68%',
                  width: 72,
                  height: 72,
                  background: GREEN,
                  borderRadius: '50%',
                  opacity: shieldOp,
                  boxShadow: `0 0 28px ${GREEN}, 0 0 50px ${GREEN}66`,
                  zIndex: 5,
                  transform: `translate(-50%,-50%) scale(${shieldScale})`,
                }}
              >
                <CheckIcon size={34} color="#050506" />
              </div>
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT,
                fontSize: 21,
                fontWeight: 800,
                color: INK,
                textAlign: 'center',
                letterSpacing: -0.02,
              }}
            >
              AI KRITIKUS
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: MUTED,
                textAlign: 'center',
                maxWidth: 220,
                lineHeight: 1.5,
              }}
            >
              Memindai hasil, perbaiki otomatis sampai sempurna.
            </div>
          </div>
        </GlassCard>
      </AbsoluteFill>

      {/* Bottom badge */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 20px',
          borderRadius: 999,
          background: `rgba(74,222,128,0.12)`,
          border: `1px solid ${GREEN}44`,
          color: GREEN,
          fontFamily: FONT_MONO,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 0.5,
          opacity: interpolate(local, [354, 370], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          boxShadow: `0 0 24px ${GREEN}22`,
        }}
      >
        <ArrowIcon size={14} color={GREEN} />
        <span>1 TUGAS &rarr; 3 AGEN &rarr; 0 REVISI</span>
      </div>

      <LightSweep delay={8} color="rgba(255,255,255,0.18)" angle={14} />
    </CameraRig>
  );
};

/* ========================================================================
   SCENE 5 : PENUTUP & CTA (46.10 - 56.44s)
   100% SELESAI OTOMATIS + light sweep + bookmark bounce
   ======================================================================== */

export const MultiAgentOutro: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - scene.startFrame;

  const boxScale = interpolate(local, [0, 20], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boxOpacity = interpolate(local, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Light sweep across the box
  const sweepProgress = spring({
    frame: local - 8,
    fps,
    config: {damping: 22, stiffness: 60, mass: 1},
  });
  const sweepX = interpolate(sweepProgress, [0, 1], [-140, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bookmark bounce
  const bookmarkOp = interpolate(local, [24, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bookmarkY = interpolate(local, [38, 70], [0, -1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bookmarkBounce = Math.sin((local - 38) / 8) * 10 * bookmarkOp;

  return (
    <AbsoluteFill>
      <Background />
      <ParallaxDepth />

      {/* Finish box */}
      <GlassCard intensity={0.34} sweep sweepDelay={4}>
        <div
          style={{
            width: 700,
            maxWidth: '92%',
            padding: '46px 34px',
            borderRadius: 26,
            background: COLORS.bgElevated,
            border: `1px solid ${LINE}`,
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.06)',
            transform: `scale(${boxScale})`,
            opacity: boxOpacity,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontSize: 56,
              fontWeight: 800,
              color: INK,
              letterSpacing: -0.02,
              lineHeight: 1.1,
            }}
          >
            100% SELESAI <span style={{color: GREEN}}>OTOMATIS</span>
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_BODY,
              fontSize: 20,
              color: MUTED,
              lineHeight: 1.5,
            }}
          >
            Tanpa bolak-balik perintah. Tanpa revisi berulang.
          </div>
        </div>
      </GlassCard>

      {/* Light sweep */}
      <AbsoluteFill
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 700,
          height: 160,
          marginTop: -80,
          marginLeft: -350,
          transform: `translateX(${sweepX}px)`,
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-45%',
            bottom: '-45%',
            width: '46%',
            left: 0,
            transform: 'rotate(16deg)',
            background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 46%, rgba(255,255,255,0.03) 62%, transparent 100%)`,
            filter: 'blur(4px)',
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>

      {/* Bookmark */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 120,
          transform: `translateX(-50%) translateY(${bookmarkY * 140 + bookmarkBounce}px)`,
          opacity: bookmarkOp,
          filter: 'drop-shadow(0 0 16px rgba(255,255,255,0.6))',
        }}
      >
        <BookmarkIcon size={60} color="#fff" filled />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 210,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: FONT,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 0.18,
          textTransform: 'uppercase',
          color: GLOW,
          opacity: interpolate(local, [44, 56], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          textShadow: `0 0 20px ${GLOW}`,
        }}
      >
        Simpan &mdash; jangan ketinggalan tren AI.
      </div>

      <LightSweep delay={6} color="rgba(255,255,255,0.22)" angle={16} />
    </AbsoluteFill>
  );
};
