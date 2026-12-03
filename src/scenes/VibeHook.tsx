import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Cursor, Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type HookProps = {
  kicker: string;
  lineTop: string;
  lineMid: string;
  lineBottom: string;
  prompt: string;
  badge: string;
};

const KineticLine: React.FC<{text: string; start: number; size?: number; color?: string; outline?: boolean}> = ({
  text,
  start,
  size = 124,
  color = COLORS.ink,
  outline = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.16}}>
      {text.split(' ').map((word, i) => {
        const pop = spring({frame: frame - start - i * 4, fps, config: {damping: 15, stiffness: 170, mass: 0.62}});
        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              fontFamily: FONT,
              fontSize: size,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: -5,
              color: outline ? 'transparent' : color,
              WebkitTextStroke: outline ? '2px rgba(244,244,245,0.55)' : undefined,
              opacity: pop,
              transform: `translateY(${(1 - pop) * 52}px) rotateX(${(1 - pop) * -44}deg) scale(${0.9 + pop * 0.1})`,
              filter: `drop-shadow(0 14px 38px rgba(0,0,0,0.45))`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const SkeletonBrowser: React.FC<{frame: number}> = ({frame}) => {
  const shimmer = (frame * 4) % 1200;
  return (
    <div
      style={{
        width: 900,
        height: 470,
        borderRadius: 24,
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(8,9,12,0.74)',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 40px 100px rgba(0,0,0,0.55)',
      }}
    >
      <div style={{height: 48, borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px'}}>
        {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
          <div key={c} style={{width: 9, height: 9, borderRadius: 99, background: c, opacity: 0.8}} />
        ))}
        <div style={{marginLeft: 12, width: 360, height: 22, borderRadius: 7, background: 'rgba(255,255,255,0.05)'}} />
      </div>
      <div style={{padding: '30px 34px'}}>
        <div style={{width: 150, height: 10, borderRadius: 99, background: 'rgba(224,161,90,0.4)', marginBottom: 22}} />
        <div style={{width: 500, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.16)', marginBottom: 12}} />
        <div style={{width: 380, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.1)', marginBottom: 22}} />
        <div style={{width: 300, height: 9, borderRadius: 99, background: 'rgba(255,255,255,0.08)', marginBottom: 8}} />
        <div style={{width: 250, height: 9, borderRadius: 99, background: 'rgba(255,255,255,0.06)'}} />
        <div style={{display: 'flex', gap: 14, marginTop: 30}}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 100,
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.025)',
                opacity: 0.9 - i * 0.12,
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          width: 180,
          left: shimmer - 180,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.055), transparent)',
          transform: 'skewX(-16deg)',
        }}
      />
    </div>
  );
};

export const VibeHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as HookProps;
  const frame = useCurrentFrame();
  const questionCue = localCue(scene, 'question', 0);
  const sentenceCue = localCue(scene, 'sentence', 62);
  const cardIn = usePop(0, {damping: 20, stiffness: 90});
  const typedCount = Math.max(0, Math.floor((frame - sentenceCue - 8) / 1.7));
  const typed = props.prompt.slice(0, typedCount);
  const typingDone = typedCount >= props.prompt.length;
  const caret = typingDone ? Math.floor(frame / 16) % 2 === 0 : true;
  const spark = interpolate(Math.sin(frame / 18), [-1, 1], [0.55, 1]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.12, rotateX: 3, rotateY: -3},
        {at: 30, x: 0, y: 0, zoom: 1.04, rotateX: 0, rotateY: 0},
        {at: sentenceCue, x: -6, y: 8, zoom: 1.0, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 176, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 23, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>

        <div style={{position: 'absolute', top: 262, left: 60, right: 60, textAlign: 'center'}}>
          <KineticLine text={props.lineTop} start={questionCue} size={96} />
          <div style={{height: 6}} />
          <KineticLine text={props.lineMid} start={questionCue + 12} size={142} />
          <div style={{height: 2}} />
          <KineticLine text={props.lineBottom} start={questionCue + 24} size={142} outline />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 980,
            left: 90,
            width: 900,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 40}px) scale(${0.96 + cardIn * 0.04})`,
          }}
        >
          <GlassCard glow={COLORS.accent} intensity={0.18} sweep sweepDelay={18} style={{height: 132}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '0 26px', height: '100%'}}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT,
                  fontSize: 18,
                  fontWeight: 800,
                  color: COLORS.muted,
                }}
              >
                1
              </div>
              <div style={{flex: 1, fontFamily: FONT, fontSize: 31, fontWeight: 600, color: COLORS.ink, letterSpacing: -0.5}}>
                {typed || ' '}
                <span
                  style={{
                    display: 'inline-block',
                    width: 3,
                    height: 31,
                    marginLeft: 3,
                    verticalAlign: 'text-bottom',
                    background: COLORS.accent,
                    opacity: caret ? 1 : 0,
                    boxShadow: `0 0 14px ${COLORS.accent}`,
                  }}
                />
              </div>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 99,
                  background: 'rgba(224,161,90,0.16)',
                  border: '1px solid rgba(224,161,90,0.36)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 26px rgba(224,161,90,${0.18 + spark * 0.18})`,
                }}
              >
                <SparkleIcon size={26} color={COLORS.amber} />
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 1132, left: 90, opacity: 0.72}}>
          <SkeletonBrowser frame={frame} />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1098,
            right: 74,
            transform: `translateY(${Math.sin(frame / 12) * 5}px) rotate(-7deg)`,
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.6))',
          }}
        >
          <Cursor size={48} />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1618,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            opacity: interpolate(frame, [sentenceCue + 20, sentenceCue + 40], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {props.badge.split('•').map((t) => (
            <div
              key={t}
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.03)',
                fontFamily: FONT,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 2,
                color: COLORS.dim,
              }}
            >
              {t.trim()}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
