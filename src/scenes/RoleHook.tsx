import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Cursor, Kicker, XIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type HookProps = {
  kicker: string;
  prompt: string;
  headlineTop: string;
  headlineBottom: string;
  verdict: string;
};

const KineticLine: React.FC<{text: string; start: number; color?: string; size?: number}> = ({
  text,
  start,
  color = COLORS.ink,
  size = 118,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.18, rowGap: 0}}>
      {text.split(' ').map((word, i) => {
        const pop = spring({
          frame: frame - start - i * 3,
          fps,
          config: {damping: 14, stiffness: 170, mass: 0.62},
        });
        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              fontFamily: FONT,
              fontSize: size,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -5,
              color,
              opacity: pop,
              transform: `translateY(${(1 - pop) * 46}px) rotateX(${(1 - pop) * -48}deg) scale(${0.92 + pop * 0.08})`,
              filter: `drop-shadow(0 12px 34px rgba(0,0,0,${0.25 + pop * 0.3}))`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const RoleHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as HookProps;
  const frame = useCurrentFrame();
  const strikeCue = localCue(scene, 'strike', 74);
  const headlineCue = localCue(scene, 'headline', 28);
  const cardIn = usePop(0, {damping: 18, stiffness: 100, mass: 0.9});
  const strike = usePop(strikeCue, {damping: 10, stiffness: 240, mass: 0.5});
  const dim = 1 - Math.max(0, Math.min(1, strike)) * 0.58;
  const typedCount = Math.max(0, Math.floor((frame - 8) / 2.2));
  const typed = props.prompt.slice(0, typedCount);
  const typingDone = typedCount >= props.prompt.length;
  const cursorBlink = typingDone ? Math.floor(frame / 16) % 2 === 0 : true;

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.16, rotateX: 5, rotateY: -5},
        {at: 0, x: 0, y: 0, zoom: 1.07, rotateX: 0, rotateY: 0},
        {at: strikeCue, x: -12, y: 10, zoom: 1.12, rotateX: 2, rotateY: 2},
        {at: strikeCue + 30, x: 8, y: -4, zoom: 1.03, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 282, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.danger} style={{fontSize: 24, letterSpacing: 6}}>
            {props.kicker}
          </Kicker>
        </div>

        <div style={{position: 'absolute', top: 344, left: 70, right: 70, textAlign: 'center'}}>
          <KineticLine text={props.headlineTop} start={headlineCue} size={104} />
          <div style={{height: 8}} />
          <KineticLine
            text={props.headlineBottom}
            start={headlineCue + 14}
            size={132}
            color={COLORS.danger}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 780,
            left: 120,
            width: 840,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 46}px) rotateY(${(1 - cardIn) * -12}deg) rotateX(${(1 - cardIn) * 8}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <GlassCard
            glow={COLORS.danger}
            intensity={0.18}
            sweep
            sweepDelay={12}
            style={{height: 338, borderColor: `rgba(251,113,133,${0.18 + strike * 0.42})`}}
          >
            <div style={{padding: '30px 34px', opacity: dim}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    border: `1px solid ${COLORS.border}`,
                    background: 'rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 20,
                    color: COLORS.muted,
                  }}
                >
                  AI
                </div>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 700, color: COLORS.ink}}>Prompt biasa</div>
                  <div style={{fontFamily: FONT, fontSize: 17, color: COLORS.dim, letterSpacing: 1}}>TANPA PERAN • TANPA KONTEKS</div>
                </div>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 99,
                    background: COLORS.danger,
                    boxShadow: `0 0 16px ${COLORS.danger}`,
                    opacity: 0.5 + 0.5 * Math.sin(frame / 8),
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: 30,
                  padding: '22px 24px',
                  borderRadius: 20,
                  border: '1px solid rgba(125,211,252,0.24)',
                  background: 'rgba(125,211,252,0.08)',
                  fontFamily: FONT,
                  fontSize: 34,
                  fontWeight: 600,
                  color: COLORS.ink,
                  minHeight: 96,
                }}
              >
                {typed}
                {!typingDone ? (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 3,
                      height: 34,
                      marginLeft: 4,
                      verticalAlign: 'text-bottom',
                      background: COLORS.accent,
                      opacity: cursorBlink ? 1 : 0,
                    }}
                  />
                ) : null}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginTop: 22,
                  opacity: strike,
                  transform: `translateY(${(1 - strike) * 12}px)`,
                }}
              >
                <div
                  style={{
                    padding: '10px 16px',
                    borderRadius: 999,
                    border: '1px solid rgba(251,113,133,0.4)',
                    background: 'rgba(251,113,133,0.1)',
                    color: COLORS.danger,
                    fontFamily: FONT,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                  }}
                >
                  HASILNYA STANDAR
                </div>
                <span style={{fontFamily: FONT, fontSize: 18, color: COLORS.dim}}>AI cuma nebak maksud kamu.</span>
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: strike,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '8%',
                  width: '84%',
                  height: 7,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, transparent, ${COLORS.danger}, transparent)`,
                  boxShadow: `0 0 30px ${COLORS.danger}`,
                  transform: `rotate(-12deg) scaleX(${strike})`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '8%',
                  width: '84%',
                  height: 7,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, transparent, ${COLORS.danger}, transparent)`,
                  boxShadow: `0 0 30px ${COLORS.danger}`,
                  transform: `rotate(12deg) scaleX(${strike})`,
                }}
              />            </div>
          </GlassCard>

          <div
            style={{
              position: 'absolute',
              top: -38,
              right: -24,
              width: 96,
              height: 96,
              borderRadius: 99,
              background: 'rgba(14,4,8,0.92)',
              border: `2px solid ${COLORS.danger}`,
              boxShadow: `0 0 46px rgba(251,113,133,0.5)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${Math.max(0, strike)}) rotate(${(1 - strike) * -24}deg)`,
              zIndex: 4,
            }}
          >
            <XIcon size={46} />
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1162,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: strike,
            transform: `translateY(${(1 - strike) * 22}px)`,
          }}
        >
          <div
            style={{
              padding: '14px 26px',
              borderRadius: 999,
              border: '1px solid rgba(251,113,133,0.4)',
              background: 'rgba(251,113,133,0.1)',
              color: COLORS.danger,
              fontFamily: FONT,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            {props.verdict}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 820 + Math.sin(frame / 30) * 10,
            top: 1030 + Math.cos(frame / 34) * 8,
            opacity: cardIn,
            transform: `rotate(${-8 + Math.sin(frame / 40) * 4}deg)`,
          }}
        >
          <Cursor size={44} />
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
