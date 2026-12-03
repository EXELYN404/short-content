import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {MiniTerminal} from '../components/VersusUI';
import {Kicker} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type HookProps = {
  kicker: string;
  titleTop: string;
  titleMid: string;
  titleBottom: string;
  leftName: string;
  leftStars: string;
  leftLabel: string;
  rightName: string;
  rightStars: string;
  rightLabel: string;
  badge: string;
};

const TitleLine: React.FC<{text: string; delay: number; size: number; outline?: boolean; color?: string}> = ({
  text,
  delay,
  size,
  outline = false,
  color = COLORS.ink,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 170, mass: 0.6}});
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: size,
        fontWeight: 800,
        lineHeight: 0.92,
        letterSpacing: -5,
        color: outline ? 'transparent' : color,
        WebkitTextStroke: outline ? '2px rgba(244,244,245,0.55)' : undefined,
        opacity: pop,
        transform: `translateY(${(1 - pop) * 30}px) scale(${0.96 + pop * 0.04})`,
      }}
    >
      {text}
    </div>
  );
};

export const VersusHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as HookProps;
  const frame = useCurrentFrame();
  const leftCue = Math.min(localCue(scene, 'openclaw', 30), 60);
  const rightCue = Math.min(localCue(scene, 'hermes', 70), 70);
  const answerCue = localCue(scene, 'answer', 150);
  const badgeIn = spring({frame: frame - answerCue, fps: 60, config: {damping: 18, stiffness: 120, mass: 0.8}});
  const glow = interpolate(Math.sin(frame / 18), [-1, 1], [0.35, 0.75]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.1, rotateX: 3, rotateY: -2},
        {at: leftCue, x: 0, y: 6, zoom: 1.02, rotateX: 0, rotateY: 0},
        {at: answerCue, x: 0, y: -4, zoom: 1.0, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 142, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>

        <div style={{position: 'absolute', top: 186, left: 0, right: 0, textAlign: 'center'}}>
          <TitleLine text={props.titleTop} delay={0} size={142} />
          <TitleLine text={props.titleMid} delay={10} size={118} outline />
          <TitleLine text={props.titleBottom} delay={20} size={150} color={COLORS.accent} />
        </div>

        <div style={{position: 'absolute', top: 690, left: 60, right: 60, display: 'flex', justifyContent: 'space-between'}}>
          <MiniTerminal
            title="openclaw — zsh"
            name={props.leftName}
            stars={props.leftStars}
            label={props.leftLabel}
            lines={['openclaw', '26+ chat channels', 'skill registry', 'default: host access']}
            accent={COLORS.accent}
            delay={leftCue}
            width={460}
          />
          <MiniTerminal
            title="hermes — zsh"
            name={props.rightName}
            stars={props.rightStars}
            label={props.rightLabel}
            lines={['hermes', 'persistent memory', 'self-generated skills', 'default: approvals']}
            accent={COLORS.glow}
            delay={rightCue}
            width={460}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1450,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: badgeIn,
            transform: `translateY(${(1 - badgeIn) * 22}px)`,
          }}
        >
          <div
            style={{
              padding: '13px 20px',
              borderRadius: 999,
              border: `1px solid rgba(103,232,249,${0.22 + glow * 0.16})`,
              background: `rgba(103,232,249,${0.05 + glow * 0.03})`,
              fontFamily: FONT,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: COLORS.muted,
              boxShadow: `0 0 34px rgba(103,232,249,${0.08 + glow * 0.08})`,
            }}
          >
            {props.badge}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
