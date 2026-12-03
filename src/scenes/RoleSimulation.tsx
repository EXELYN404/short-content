import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {Cursor, Kicker, TypingDots} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type PromptBlock = {
  num: string;
  label: string;
  color: string;
  text: string;
};

type SimulationProps = {
  kicker: string;
  title: string;
  subtitle: string;
  model: string;
  blocks: PromptBlock[];
  sendLabel: string;
  sendingLabel: string;
};

const ArrowUp: React.FC<{color: string}> = ({color}) => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
    <path d="M16 25V7M8 15l8-8 8 8" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RoleSimulation: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as SimulationProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cueIds = ['role', 'context', 'constraint'];
  const cues = [localCue(scene, 'role', 30), localCue(scene, 'context', 130), localCue(scene, 'constraint', 240)];
  const sendCue = localCue(scene, 'send', 330);
  const windowIn = usePop(0, {damping: 18, stiffness: 90});
  const sendPress = usePop(sendCue, {damping: 7, stiffness: 300, mass: 0.45});
  const sent = frame >= sendCue;

  const activeIndex = cues.reduce((acc, cue, i) => (frame >= cue ? i : acc), -1);
  const cursorSpring = spring({
    frame: frame - (activeIndex >= 0 ? cues[activeIndex] : 0),
    fps,
    config: {damping: 20, stiffness: 90, mass: 0.8},
  });
  const cursorY = activeIndex < 0 ? 235 : 235 + activeIndex * 230 + 60;
  const cursorX = activeIndex < 0 ? 790 : 760;

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateX: 3, rotateY: -2},
        {at: cues[0], x: -18, y: 34, zoom: 1.1, rotateX: 1, rotateY: 0},
        {at: cues[1], x: 14, y: 2, zoom: 1.12, rotateX: 1, rotateY: 2},
        {at: cues[2], x: 0, y: -26, zoom: 1.1, rotateX: 0, rotateY: 0},
        {at: sendCue, x: 0, y: 16, zoom: 1.03, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 6}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 248,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -2,
            color: COLORS.ink,
            lineHeight: 1.04,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 316,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 21,
            color: COLORS.muted,
            letterSpacing: 0.5,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 390,
            left: 70,
            width: 940,
            opacity: windowIn,
            transform: `translateY(${(1 - windowIn) * 40}px) scale(${0.96 + windowIn * 0.04}) rotateX(${(1 - windowIn) * 4}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            style={{
              borderRadius: 32,
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(6,7,12,0.72)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 34px 100px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: 84,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '0 26px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(255,255,255,0.025)',
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 13,
                  background: 'linear-gradient(150deg, rgba(125,211,252,0.3), rgba(167,139,250,0.18))',
                  border: '1px solid rgba(125,211,252,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT,
                  fontSize: 18,
                  fontWeight: 800,
                  color: COLORS.accent,
                }}
              >
                EX
              </div>
              <div>
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: COLORS.ink}}>Exelyn Prompt Lab</div>
                <div style={{fontFamily: FONT, fontSize: 15, color: COLORS.dim, letterSpacing: 1}}>ROLE-BASED PROMPTING</div>
              </div>
              <div style={{flex: 1}} />
              <div
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: '1px solid rgba(125,211,252,0.28)',
                  background: 'rgba(125,211,252,0.08)',
                  color: COLORS.accent,
                  fontFamily: FONT,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                {props.model}
              </div>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 99,
                  background: COLORS.success,
                  boxShadow: `0 0 14px ${COLORS.success}`,
                  opacity: 0.55 + 0.45 * Math.sin(frame / 8),
                }}
              />
            </div>

            <div style={{padding: '26px 28px 28px'}}>
              {props.blocks.map((block, i) => {
                const start = cues[i];
                const local = frame - start;
                const typedCount = Math.max(0, Math.floor(local / 2.15));
                const typed = block.text.slice(0, typedCount);
                const done = typedCount >= block.text.length;
                const active = activeIndex === i;
                const pop = spring({
                  frame: local,
                  fps,
                  config: {damping: 16, stiffness: 150, mass: 0.7},
                });
                const settled = Math.max(0, Math.min(1, pop));
                return (
                  <div
                    key={block.num}
                    style={{
                      marginBottom: i === props.blocks.length - 1 ? 0 : 20,
                      opacity: settled,
                      transform: `translateY(${(1 - settled) * 26}px) scale(${0.97 + settled * 0.03})`,
                    }}
                  >
                    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}>
                      <div
                        style={{
                          padding: '7px 12px',
                          borderRadius: 8,
                          border: `1px solid ${block.color}66`,
                          background: `${block.color}18`,
                          color: block.color,
                          fontFamily: FONT,
                          fontSize: 14,
                          fontWeight: 800,
                          letterSpacing: 1.5,
                        }}
                      >
                        {block.num} {block.label}
                      </div>
                      {active ? (
                        <span style={{fontFamily: FONT, fontSize: 14, color: block.color, letterSpacing: 1}}>
                          {done ? 'SIAP' : 'MENGETIK...'}
                        </span>
                      ) : null}
                    </div>
                    <div
                      style={{
                        minHeight: 98,
                        padding: '18px 20px',
                        borderRadius: 18,
                        border: `1px solid ${active ? `${block.color}88` : 'rgba(255,255,255,0.1)'}`,
                        background: active ? `${block.color}12` : 'rgba(255,255,255,0.035)',
                        boxShadow: active ? `0 0 36px ${block.color}18` : 'none',
                        fontFamily: FONT,
                        fontSize: 27,
                        fontWeight: 600,
                        lineHeight: 1.35,
                        color: COLORS.ink,
                      }}
                    >
                      {typed}
                      {active && !done ? (
                        <span
                          style={{
                            display: 'inline-block',
                            width: 3,
                            height: 26,
                            marginLeft: 3,
                            verticalAlign: 'text-bottom',
                            background: block.color,
                          }}
                        />
                      ) : null}
                    </div>
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: 24,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  paddingTop: 20,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div style={{flex: 1}}>
                  {sent ? (
                    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                      <TypingDots frame={frame} color={COLORS.success} />
                      <span style={{fontFamily: FONT, fontSize: 18, color: COLORS.success}}>
                        AI sedang menyusun jawaban...
                      </span>
                    </div>
                  ) : (
                    <span style={{fontFamily: FONT, fontSize: 18, color: COLORS.dim}}>
                      Prompt 3 lapis siap dikirim
                    </span>
                  )}
                </div>
                <div
                  style={{
                    height: 64,
                    padding: '0 26px',
                    borderRadius: 18,
                    background: sent ? COLORS.success : COLORS.accent,
                    color: sent ? '#04120c' : '#04121c',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: FONT,
                    fontSize: 21,
                    fontWeight: 800,
                    letterSpacing: 1,
                    transform: `scale(${1 - Math.max(0, 1 - sendPress) * 0.08})`,
                    boxShadow: `0 0 34px ${sent ? COLORS.success : COLORS.accent}44`,
                  }}
                >
                  <ArrowUp color={sent ? '#04120c' : '#04121c'} />
                  {sent ? props.sendingLabel : props.sendLabel}
                </div>
              </div>
            </div>
          </div>

          {sent ? (
            <>
              <div
                style={{
                  position: 'absolute',
                  right: 96,
                  bottom: 8,
                  width: 90,
                  height: 90,
                  borderRadius: 99,
                  border: `2px solid ${COLORS.success}`,
                  opacity: interpolate(frame, [sendCue, sendCue + 24], [0.8, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  transform: `scale(${interpolate(frame, [sendCue, sendCue + 24], [0.4, 1.8], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })})`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 106,
                  bottom: 18,
                  width: 70,
                  height: 70,
                  borderRadius: 99,
                  border: `2px solid ${COLORS.accent}`,
                  opacity: interpolate(frame, [sendCue + 6, sendCue + 32], [0.7, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  transform: `scale(${interpolate(frame, [sendCue + 6, sendCue + 32], [0.3, 1.9], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })})`,
                }}
              />
            </>
          ) : null}

          <div
            style={{
              position: 'absolute',
              left: cursorX,
              top: cursorY + (1 - cursorSpring) * 30,
              opacity: 0.9,
              transform: `rotate(-8deg) scale(${0.9 + cursorSpring * 0.1})`,
              filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.55))',
            }}
          >
            <Cursor size={38} />
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
