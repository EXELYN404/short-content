import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {CheckRow, enter} from '../components/VersusUI';
import {Kicker, XIcon} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type SecurityProps = {
  kicker: string;
  title: string;
  subtitle: string;
  leftTitle: string;
  leftSub: string;
  leftItems: string[];
  rightTitle: string;
  rightSub: string;
  rightItems: string[];
  warning: string;
};

const RiskRow: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 18, stiffness: 160, mass: 0.6}});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: pop, transform: `translateX(${(1 - pop) * 18}px)`}}>
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(251,191,36,0.1)',
          border: '1px solid rgba(251,191,36,0.34)',
          flexShrink: 0,
        }}
      >
        <XIcon size={15} color={COLORS.amber} />
      </div>
      <span style={{fontFamily: FONT, fontSize: 17, fontWeight: 600, color: COLORS.ink, lineHeight: 1.35}}>{text}</span>
    </div>
  );
};

export const VersusSecurity: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as SecurityProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tradeoffCue = localCue(scene, 'tradeoff', 0);
  const hostCue = Math.min(localCue(scene, 'host', 60), 60);
  const sandboxCue = localCue(scene, 'sandbox', 110);
  const strictCue = Math.min(localCue(scene, 'strict', 160), 80);
  const approvalCue = Math.min(localCue(scene, 'approval', 200), 120);
  const leftIn = enter(frame, 0, fps);
  const rightIn = enter(frame, 20, fps);
  const warningIn = spring({frame: frame - strictCue, fps, config: {damping: 17, stiffness: 120, mass: 0.8}});
  const pulse = interpolate(Math.sin(frame / 12), [-1, 1], [0.35, 0.9]);
  const toggle = interpolate(frame, [sandboxCue, sandboxCue + 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.05, rotateX: 2, rotateY: -1},
        {at: tradeoffCue, x: -4, y: 6, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: approvalCue, x: 4, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 140, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.amber} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div style={{position: 'absolute', top: 188, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 62, fontWeight: 800, letterSpacing: -2.2, color: COLORS.ink}}>
          {props.title}
        </div>
        <div style={{position: 'absolute', top: 268, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: COLORS.muted}}>
          {props.subtitle}
        </div>

        <div style={{position: 'absolute', top: 355, left: 54, width: 470, opacity: leftIn, transform: `translateY(${(1 - leftIn) * 30}px)`}}>
          <GlassCard glow={COLORS.amber} intensity={0.16} style={{height: 700, borderColor: 'rgba(251,191,36,0.22)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.leftTitle}</div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.6, color: COLORS.amber, marginTop: 7}}>{props.leftSub}</div>

              <div style={{marginTop: 34, padding: '18px 16px', borderRadius: 16, border: `1px solid rgba(251,191,36,${0.25 + pulse * 0.18})`, background: `rgba(251,191,36,${0.055 + pulse * 0.03})`}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.muted}}>SANDBOX</div>
                  <div
                    style={{
                      width: 48,
                      height: 26,
                      borderRadius: 99,
                      background: `rgba(251,191,36,${0.12 + toggle * 0.1})`,
                      border: '1px solid rgba(251,191,36,0.36)',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 3,
                      justifyContent: 'flex-start',
                    }}
                  >
                    <div style={{width: 18, height: 18, borderRadius: 99, background: COLORS.amber, opacity: 0.8}} />
                  </div>
                </div>
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.amber, marginTop: 12}}>
                  OFF
                </div>
                <div style={{fontFamily: FONT, fontSize: 13, color: COLORS.dim, marginTop: 4}}>default: host access</div>
              </div>

              <div style={{display: 'grid', gap: 14, marginTop: 30}}>
                {props.leftItems.map((item, i) => (
                  <RiskRow key={item} text={item} delay={hostCue + i * 10} />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 355, right: 54, width: 470, opacity: rightIn, transform: `translateY(${(1 - rightIn) * 30}px)`}}>
          <GlassCard glow={COLORS.success} intensity={0.16} style={{height: 700, borderColor: 'rgba(74,222,128,0.22)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.rightTitle}</div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.6, color: COLORS.success, marginTop: 7}}>{props.rightSub}</div>

              <div style={{marginTop: 34, padding: '18px 16px', borderRadius: 16, border: '1px solid rgba(74,222,128,0.26)', background: 'rgba(74,222,128,0.055)'}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.muted}}>APPROVAL</div>
                  <div style={{width: 48, height: 26, borderRadius: 99, background: 'rgba(74,222,128,0.2)', border: '1px solid rgba(74,222,128,0.4)', display: 'flex', alignItems: 'center', padding: 3, justifyContent: 'flex-end'}}>
                    <div style={{width: 18, height: 18, borderRadius: 99, background: COLORS.success}} />
                  </div>
                </div>
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.success, marginTop: 12}}>ON</div>
                <div style={{fontFamily: FONT, fontSize: 13, color: COLORS.dim, marginTop: 4}}>manual + allowlist</div>
              </div>

              <div style={{display: 'grid', gap: 14, marginTop: 30}}>
                {props.rightItems.map((item, i) => (
                  <CheckRow key={item} text={item} delay={strictCue + i * 10} color={COLORS.success} />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1090,
            left: 72,
            width: 936,
            opacity: warningIn,
            transform: `translateY(${(1 - warningIn) * 20}px)`,
          }}
        >
          <div
            style={{
              padding: '18px 20px',
              borderRadius: 16,
              border: '1px solid rgba(251,191,36,0.24)',
              background: 'rgba(251,191,36,0.06)',
              display: 'flex',
              gap: 13,
              alignItems: 'center',
            }}
          >
            <div style={{width: 30, height: 30, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.34)', flexShrink: 0}}>
              <XIcon size={15} color={COLORS.amber} />
            </div>
            <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 600, color: COLORS.ink, lineHeight: 1.4}}>{props.warning}</div>
          </div>
        </div>

        <div style={{position: 'absolute', top: 1178, left: 72, width: 936, display: 'flex', gap: 9}}>
          {['Akses file?', 'Bisa kirim data?', 'Bisa jalan otomatis?'].map((item) => (
            <div key={item} style={{flex: 1, padding: '11px 12px', borderRadius: 11, border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.025)', fontFamily: FONT, fontSize: 11, fontWeight: 700, color: COLORS.muted, textAlign: 'center'}}>
              {item}
            </div>
          ))}
        </div>

        <div style={{position: 'absolute', top: 1290, left: 0, right: 0, display: 'flex', justifyContent: 'center', fontFamily: FONT, fontSize: 11, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim}}>
          DEFAULT BUKAN MODE AMAN • CEK DULU
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
