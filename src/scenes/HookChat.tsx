import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {GlassCard} from '../components/GlassCard';
import {Kicker, Pill, TypingDots, XIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type HookProps = {
  question: string;
  headlineTop: string;
  headlineBottom: string;
  badge: string;
};

export const HookChat: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as HookProps;
  const frame = useCurrentFrame();
  const reveal = localCue(scene, 'reveal', 55);
  const pop = usePop(reveal);
  const typed = props.question.slice(0, Math.max(0, Math.floor((frame - 8) / 2.6)));
  const typingDone = typed.length >= props.question.length;
  const shake = frame > reveal ? Math.sin((frame - reveal) * 1.4) * Math.max(0, 1 - (frame - reveal) / 22) * 7 : 0;
  const cardGlow = interpolate(pop, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 268, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.dim}>KAMU MASIH MIKIR?</Kicker>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 330,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          opacity: interpolate(pop, [0, 1], [0.18, 1]),
          transform: `translateY(${(1 - pop) * 34}px) scale(${0.96 + pop * 0.04})`,
        }}
      >
        <div style={{fontFamily: FONT, fontSize: 72, fontWeight: 800, letterSpacing: -1.5, color: 'rgba(235,240,255,0.86)'}}>
          {props.headlineTop}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 148,
            fontWeight: 800,
            letterSpacing: -6,
            lineHeight: 0.98,
            backgroundImage: `linear-gradient(180deg, #ffffff 12%, ${COLORS.accent} 62%, ${COLORS.accentDeep} 100%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 10px 40px rgba(56,189,248,0.28))',
          }}
        >
          {props.headlineBottom}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 772,
          left: 128,
          width: 824,
          transform: `translateX(${shake}px)`,
        }}
      >
        <GlassCard
          glow={COLORS.danger}
          intensity={0.14 + cardGlow * 0.16}
          style={{height: 344, borderColor: `rgba(251,113,133,${0.12 + cardGlow * 0.3})`}}
        >
          <div style={{padding: '30px 34px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 15,
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.03))',
                  border: `1px solid ${COLORS.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 22,
                  color: COLORS.muted,
                }}
              >
                AI
              </div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: COLORS.ink}}>Chatbot</div>
                <div style={{fontFamily: FONT, fontSize: 18, color: COLORS.dim}}>{props.badge} • tanya jawab</div>
              </div>
            </div>

            <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 34}}>
              <div
                style={{
                  maxWidth: 520,
                  padding: '18px 24px',
                  borderRadius: '22px 22px 6px 22px',
                  background: 'rgba(125,211,252,0.13)',
                  border: '1px solid rgba(125,211,252,0.28)',
                  fontFamily: FONT,
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.ink,
                  minWidth: 240,
                }}
              >
                {typed}
                {!typingDone ? (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 3,
                      height: 30,
                      marginLeft: 4,
                      verticalAlign: 'text-bottom',
                      background: COLORS.accent,
                    }}
                  />
                ) : null}
              </div>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 26}}>
              <div
                style={{
                  padding: '14px 22px',
                  borderRadius: '20px 20px 20px 6px',
                  background: 'rgba(255,255,255,0.05)',
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                {typingDone && pop > 0.2 ? (
                  <span style={{fontFamily: FONT, fontSize: 24, color: COLORS.muted}}>Aku cuma bisa balas teks.</span>
                ) : (
                  <TypingDots frame={frame} />
                )}
              </div>
              {pop > 0.25 ? (
                <span style={{fontFamily: FONT, fontSize: 20, color: COLORS.danger, letterSpacing: 2, fontWeight: 700}}>
                  TANPA AKSI
                </span>
              ) : null}
            </div>
          </div>

        </GlassCard>

        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -30,
            width: 106,
            height: 106,
            borderRadius: 99,
            background: 'rgba(12,6,10,0.92)',
            border: '2px solid rgba(251,113,133,0.7)',
            boxShadow: '0 0 54px rgba(251,113,133,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${Math.max(0, pop)}) rotate(${(1 - pop) * -30}deg)`,
            opacity: pop,
            zIndex: 3,
          }}
        >
          <XIcon size={52} />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 1160,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: interpolate(pop, [0, 1], [0, 1]),
          transform: `translateY(${(1 - pop) * 18}px)`,
        }}
      >
        <Pill active color={COLORS.accent} style={{fontSize: 26, padding: '14px 28px', letterSpacing: 3}}>
          AI ≠ CHATBOT
        </Pill>
      </div>
    </AbsoluteFill>
  );
};
