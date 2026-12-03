import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {CheckIcon, Kicker, XIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type WarningProps = {
  kicker: string;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  checks: {title: string; body: string}[];
  stamp: string;
};

const GhostTerminal: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 470,
      left: 70,
      width: 940,
      height: 760,
      borderRadius: 22,
      border: '1px solid rgba(251,191,36,0.14)',
      background: 'rgba(6,8,12,0.5)',
      overflow: 'hidden',
      opacity: 0.55,
    }}
  >
    <div style={{height: 44, borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 7, padding: '0 16px'}}>
      {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
        <div key={c} style={{width: 8, height: 8, borderRadius: 99, background: c, opacity: 0.7}} />
      ))}
      <span style={{marginLeft: 8, fontFamily: FONT_MONO, fontSize: 11, color: 'rgba(255,255,255,0.3)'}}>agent — zsh</span>
    </div>
    <div style={{padding: '20px 22px', fontFamily: FONT_MONO, fontSize: 17, lineHeight: 1.9, color: 'rgba(255,255,255,0.26)'}}>
      <div><span style={{color: 'rgba(74,222,128,0.5)'}}>$</span> npm run build</div>
      <div><span style={{color: 'rgba(74,222,128,0.5)'}}>✓</span> build complete</div>
      <div><span style={{color: 'rgba(74,222,128,0.5)'}}>$</span> git diff --stat</div>
      <div> index.html | 128 +++++++++++++</div>
      <div><span style={{color: 'rgba(74,222,128,0.5)'}}>$</span> npm test</div>
      <div style={{color: 'rgba(251,191,36,0.4)'}}> 3 tests passed</div>
      <div style={{marginTop: 10}}><span style={{color: 'rgba(74,222,128,0.5)'}}>$</span> _</div>
    </div>
  </div>
);

export const VibeWarning: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as WarningProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const trapCue = localCue(scene, 'trap', 0);
  const controlCue = localCue(scene, 'control', 60);
  const checkCues = [localCue(scene, 'read', 120), localCue(scene, 'check', 180), localCue(scene, 'verify', 240)];
  const cardIn = usePop(0, {damping: 18, stiffness: 95});
  const stamp = usePop(checkCues[2] + 12, {damping: 9, stiffness: 240, mass: 0.45});
  const pulse = 0.55 + 0.45 * Math.sin(frame / 16);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.07, rotateX: 2, rotateY: -1},
        {at: trapCue, x: -4, y: 6, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: controlCue, x: 6, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <GhostTerminal />
        <div style={{position: 'absolute', top: 158, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.amber} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 198,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: -2.2,
            color: COLORS.ink,
            lineHeight: 1.02,
          }}
        >
          {props.titleTop}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 276,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 86,
            fontWeight: 800,
            letterSpacing: -3,
            color: COLORS.amber,
            lineHeight: 1.0,
            textShadow: `0 0 40px rgba(251,191,36,${0.12 + pulse * 0.12})`,
          }}
        >
          {props.titleBottom}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 380,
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
            top: 442,
            left: 80,
            width: 920,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 30}px) scale(${0.97 + cardIn * 0.03})`,
          }}
        >
          <GlassCard glow={COLORS.amber} intensity={0.18} sweep sweepDelay={16} style={{height: 730, borderColor: 'rgba(251,191,36,0.26)'}}>
            <div style={{padding: '30px 32px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 26}}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    border: '1px solid rgba(251,191,36,0.4)',
                    background: 'rgba(251,191,36,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <XIcon size={24} color={COLORS.amber} />
                </div>
                <div>
                  <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, color: COLORS.ink}}>Checklist sebelum ship</div>
                  <div style={{fontFamily: FONT, fontSize: 13, color: COLORS.dim, letterSpacing: 1}}>VIBE CODING TETAP BUTUH VERIFIKASI</div>
                </div>
                <div style={{marginLeft: 'auto', padding: '7px 12px', borderRadius: 999, border: '1px solid rgba(251,191,36,0.34)', background: 'rgba(251,191,36,0.08)', fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.2, color: COLORS.amber}}>
                  WAJIB
                </div>
              </div>

              {props.checks.map((item, i) => {
                const local = frame - checkCues[i];
                const pop = spring({frame: local, fps, config: {damping: 15, stiffness: 160, mass: 0.6}});
                return (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      gap: 16,
                      alignItems: 'flex-start',
                      padding: '20px 20px',
                      borderRadius: 16,
                      border: `1px solid rgba(251,191,36,${0.12 + pop * 0.14})`,
                      background: `rgba(251,191,36,${0.035 + pop * 0.03})`,
                      marginBottom: 14,
                      opacity: pop,
                      transform: `translateX(${(1 - pop) * 26}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 11,
                        border: '1px solid rgba(52,211,153,0.34)',
                        background: 'rgba(52,211,153,0.09)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <CheckIcon size={20} />
                    </div>
                    <div>
                      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.ink, letterSpacing: -0.4}}>
                        {item.title}
                      </div>
                      <div style={{fontFamily: FONT, fontSize: 16, color: COLORS.muted, marginTop: 6, lineHeight: 1.5}}>
                        {item.body}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{position: 'absolute', left: 32, right: 32, bottom: 28}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                <span style={{fontFamily: FONT, fontSize: 11, fontWeight: 800, letterSpacing: 1.6, color: COLORS.dim}}>CHECK PROGRESS</span>
                <span style={{fontFamily: FONT, fontSize: 11, fontWeight: 800, letterSpacing: 1.2, color: COLORS.amber}}>WAJIB 3/3</span>
              </div>
              <div style={{height: 6, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}>
                <div
                  style={{
                    height: '100%',
                    width: `${interpolate(frame, [checkCues[2], checkCues[2] + 24], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}%`,
                    borderRadius: 99,
                    background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.success})`,
                    boxShadow: `0 0 18px rgba(251,191,36,0.34)`,
                  }}
                />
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
            opacity: stamp,
            transform: `scale(${0.8 + stamp * 0.2}) rotate(-4deg)`,
          }}
        >
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 12,
              border: '2px solid rgba(248,113,113,0.7)',
              background: 'rgba(248,113,113,0.1)',
              fontFamily: FONT,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: 3,
              color: COLORS.danger,
              boxShadow: '0 0 34px rgba(248,113,113,0.2)',
            }}
          >
            {props.stamp}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
