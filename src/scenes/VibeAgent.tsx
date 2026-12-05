import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {LiveChatUI} from '../components/LiveChatUI';
import {CheckIcon, Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type AgentProps = {
  kicker: string;
  title: string;
  subtitle: string;
  steps: string[];
  badge: string;
  prompt?: string;
  answer?: string;
  activeTitle?: string;
};

const TerminalLine: React.FC<{children: React.ReactNode; show: number; tone?: 'muted' | 'ok' | 'cmd'}> = ({
  children,
  show,
  tone = 'muted',
}) => (
  <div
    style={{
      display: 'flex',
      gap: 10,
      alignItems: 'baseline',
      opacity: show,
      transform: `translateX(${(1 - show) * 18}px)`,
      fontFamily: FONT_MONO,
      fontSize: 20,
      lineHeight: 1.8,
      color: tone === 'ok' ? COLORS.success : tone === 'cmd' ? COLORS.ink : COLORS.muted,
    }}
  >
    {children}
  </div>
);

export const VibeAgent: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as AgentProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const runCue = localCue(scene, 'run', 0);
  const readCue = localCue(scene, 'read', 60);
  const writeCue = localCue(scene, 'write', 130);
  const terminalCue = localCue(scene, 'terminal', 190);
  const visibleCue = localCue(scene, 'visible', 260);

  const chatIn = usePop(0, {damping: 18, stiffness: 110});
  const termIn = usePop(terminalCue - 18, {damping: 17, stiffness: 120});
  const stepsIn = usePop(visibleCue, {damping: 16, stiffness: 150});
  const chatAppear = interpolate(frame, [runCue, readCue], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const showAnswer = frame >= writeCue + 22;
  const typed = 'npm run build';
  const typedCount = Math.max(0, Math.floor((frame - terminalCue - 12) / 2.4));
  const typedText = typed.slice(0, typedCount);
  const typingDone = typedCount >= typed.length;

  const line = (cue: number, delay = 0) =>
    interpolate(frame, [cue + delay, cue + delay + 12], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateX: 2, rotateY: -1},
        {at: runCue, x: 0, y: 4, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: terminalCue, x: -6, y: 8, zoom: 1.03, rotateX: 0, rotateY: 1},
        {at: visibleCue, x: 4, y: -4, zoom: 1.01, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 142, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 184,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 52,
            fontWeight: 800,
            letterSpacing: -1.4,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 276,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 19,
            color: COLORS.muted,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 330,
            left: 80,
            width: 920,
            opacity: chatIn,
            transform: `translateY(${(1 - chatIn) * 26}px)`,
          }}
        >
          <GlassCard glow={COLORS.accent} intensity={0.12} style={{height: 338}}>
            <LiveChatUI width={920} height={338} scale={0.86} showSidebar={false} appear={chatAppear} showAnswer={showAnswer} frame={frame} title={props.activeTitle} prompt={props.prompt} answer={props.answer} steps={props.steps} activeTitle={props.activeTitle} />
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 700,
            left: 80,
            width: 920,
            opacity: termIn,
            transform: `translateY(${(1 - termIn) * 30}px)`,
          }}
        >
          <div
            style={{
              borderRadius: 22,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(6,8,12,0.78)',
              overflow: 'hidden',
              boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
            }}
          >
            <div
              style={{
                height: 48,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '0 18px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.02)',
              }}
            >
              {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
                <div key={c} style={{width: 9, height: 9, borderRadius: 99, background: c, opacity: 0.8}} />
              ))}
              <span style={{marginLeft: 10, fontFamily: FONT_MONO, fontSize: 12, color: COLORS.dim}}>agent — zsh</span>
              <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.2, color: COLORS.success}}>
                ● LIVE
              </span>
            </div>
            <div style={{padding: '20px 24px 22px', minHeight: 300}}>
              <TerminalLine show={line(terminalCue)} tone="cmd">
                <span style={{color: COLORS.success}}>$</span> ls
              </TerminalLine>
              <TerminalLine show={line(terminalCue, 14)}>
                <span style={{color: COLORS.ink}}>index.html</span>
                <span style={{color: COLORS.dim, fontSize: 15}}>  10.3 KB</span>
              </TerminalLine>
              <TerminalLine show={line(terminalCue, 36)} tone="cmd">
                <span style={{color: COLORS.success}}>$</span> {typedText}
                {!typingDone ? (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 9,
                      height: 20,
                      background: COLORS.accent,
                      opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0,
                    }}
                  />
                ) : null}
              </TerminalLine>
              <TerminalLine show={line(terminalCue, 74)} tone="ok">
                <CheckIcon size={18} /> build complete
                <span style={{color: COLORS.dim, fontSize: 15}}>  1.2s</span>
              </TerminalLine>
              <TerminalLine show={line(terminalCue, 96)} tone="ok">
                <CheckIcon size={18} /> preview ready on localhost:3000
              </TerminalLine>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1118,
            left: 80,
            right: 80,
            opacity: stepsIn,
            transform: `translateY(${(1 - stepsIn) * 24}px)`,
          }}
        >
          <div style={{display: 'flex', gap: 12}}>
            {props.steps.map((step, i) => {
              const pop = spring({frame: frame - visibleCue - i * 10, fps, config: {damping: 16, stiffness: 170, mass: 0.6}});
              return (
                <div
                  key={step}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '13px 12px',
                    borderRadius: 13,
                    border: '1px solid rgba(52,211,153,0.22)',
                    background: 'rgba(52,211,153,0.06)',
                    opacity: pop,
                    transform: `translateY(${(1 - pop) * 18}px)`,
                  }}
                >
                  <CheckIcon size={17} />
                  <span style={{fontFamily: FONT, fontSize: 12.5, fontWeight: 800, letterSpacing: 0.8, color: COLORS.ink}}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1230,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: interpolate(frame, [visibleCue + 20, visibleCue + 38], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              padding: '10px 16px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              fontFamily: FONT,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: COLORS.muted,
            }}
          >
            <SparkleIcon size={15} color={COLORS.amber} />
            {props.badge}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
