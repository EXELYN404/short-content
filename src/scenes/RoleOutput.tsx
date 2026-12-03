import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {CheckIcon, Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type OutputProps = {
  kicker: string;
  title: string;
  subtitle: string;
  userPrompt: string;
  outputLines: string[];
  readyBadge: string;
  footer: string;
  source: string;
};

const DownArrow: React.FC<{color: string}> = ({color}) => (
  <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
    <path d="M24 8v28M12 24l12 12 12-12" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RoleOutput: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as OutputProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sendCue = localCue(scene, 'send', 10);
  const resultCue = localCue(scene, 'result', 50);
  const readyCue = localCue(scene, 'ready', 110);
  const cardIn = usePop(0, {damping: 18, stiffness: 90});
  const resultIn = usePop(resultCue, {damping: 16, stiffness: 120});
  const ready = usePop(readyCue, {damping: 9, stiffness: 220, mass: 0.5});
  const glow = interpolate(Math.sin(frame / 16), [-1, 1], [0.3, 0.8]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 20, zoom: 1.12, rotateX: 3, rotateY: 0},
        {at: resultCue, x: -8, y: 12, zoom: 1.04, rotateX: 1, rotateY: 0},
        {at: readyCue, x: 6, y: -10, zoom: 1.0, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.success} style={{fontSize: 22, letterSpacing: 6}}>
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
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: -2.5,
            color: COLORS.ink,
            lineHeight: 1.04,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 326,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 21,
            color: COLORS.muted,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 392,
            left: 120,
            width: 840,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 30}px) scale(${0.96 + cardIn * 0.04})`,
          }}
        >
          <GlassCard glow={COLORS.accent} intensity={0.12} style={{height: 150}}>
            <div style={{padding: '22px 26px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontFamily: FONT, fontSize: 14, fontWeight: 800, letterSpacing: 2, color: COLORS.accent}}>
                  PROMPT 3 LAPIS
                </span>
                <div style={{flex: 1}} />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: '1px solid rgba(52,211,153,0.35)',
                    background: 'rgba(52,211,153,0.1)',
                    color: COLORS.success,
                    fontFamily: FONT,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1,
                    transform: `scale(${0.8 + sendCue < frame ? 0.2 : 0.1})`,
                  }}
                >
                  <CheckIcon size={16} />
                  TERKIRIM
                </div>
              </div>
              <div style={{marginTop: 12, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: COLORS.muted, lineHeight: 1.35}}>
                “{props.userPrompt}”
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 548,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: resultIn,
            transform: `translateY(${(1 - resultIn) * 16}px)`,
          }}
        >
          <DownArrow color={COLORS.success} />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 606,
            left: 96,
            width: 888,
            opacity: resultIn,
            transform: `translateY(${(1 - resultIn) * 42}px) scale(${0.94 + resultIn * 0.06}) rotateX(${(1 - resultIn) * 5}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <GlassCard
            sweep
            sweepDelay={resultCue + 18}
            glow={COLORS.success}
            intensity={0.16}
            style={{height: 510, borderColor: `rgba(52,211,153,${0.24 + ready * 0.3})`}}
          >
            <div style={{padding: '24px 28px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: 'linear-gradient(150deg, rgba(125,211,252,0.3), rgba(167,139,250,0.16))',
                    border: '1px solid rgba(125,211,252,0.36)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SparkleIcon size={27} />
                </div>
                <div>
                  <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, color: COLORS.ink}}>Exelyn AI</div>
                  <div style={{fontFamily: FONT, fontSize: 15, color: COLORS.dim}}>jawaban dari prompt 3 lapis</div>
                </div>
                <div style={{flex: 1}} />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '9px 14px',
                    borderRadius: 999,
                    border: '1px solid rgba(52,211,153,0.4)',
                    background: 'rgba(52,211,153,0.1)',
                    color: COLORS.success,
                    fontFamily: FONT,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 1,
                    opacity: 0.3 + ready * 0.7,
                    transform: `scale(${0.92 + ready * 0.08})`,
                    boxShadow: `0 0 ${18 + ready * 18}px rgba(52,211,153,${0.1 + ready * 0.2})`,
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 99,
                      background: COLORS.success,
                      boxShadow: `0 0 12px ${COLORS.success}`,
                      opacity: glow,
                    }}
                  />
                  {props.readyBadge}
                </div>
              </div>

              <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14}}>
                {props.outputLines.map((line, i) => {
                  const pop = spring({
                    frame: frame - resultCue - 10 - i * 8,
                    fps,
                    config: {damping: 16, stiffness: 140, mass: 0.65},
                  });
                  return (
                    <div
                      key={line}
                      style={{
                        display: 'flex',
                        gap: 12,
                        alignItems: 'flex-start',
                        opacity: pop,
                        transform: `translateX(${(1 - pop) * 26}px)`,
                      }}
                    >
                      <div style={{marginTop: 4}}>
                        <CheckIcon size={22} />
                      </div>
                      <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 600, lineHeight: 1.4, color: 'rgba(240,253,248,0.94)'}}>
                        {line}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 26,
                  paddingTop: 18,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  opacity: ready,
                  transform: `translateY(${(1 - ready) * 12}px)`,
                }}
              >
                <CheckIcon size={20} />
                <span style={{fontFamily: FONT, fontSize: 17, fontWeight: 700, letterSpacing: 1.5, color: COLORS.success}}>
                  {props.footer}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1150,
            left: 80,
            right: 80,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 17,
            color: COLORS.dim,
            lineHeight: 1.4,
            opacity: resultIn,
          }}
        >
          {props.source}
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
