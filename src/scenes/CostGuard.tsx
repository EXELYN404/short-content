import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {CheckRow, enter} from '../components/VersusUI';
import {Kicker, XIcon} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type GuardProps = {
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

const MustRow: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = enter(frame, delay, fps);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: 0.25 + pop * 0.75,
        transform: `translateX(${(1 - pop) * -14}px)`,
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: 7,
          border: '1px solid rgba(251,191,36,0.4)',
          background: 'rgba(251,191,36,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span style={{fontFamily: FONT, fontSize: 13, fontWeight: 900, color: COLORS.amber}}>!</span>
      </div>
      <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 700, color: COLORS.muted}}>{text}</span>
    </div>
  );
};

export const CostGuard: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as GuardProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mustCue = localCue(scene, 'must', 20);
  const safeCue = localCue(scene, 'safe', 110);
  const warnCue = localCue(scene, 'warn', 190);
  const leftIn = enter(frame, 0, fps);
  const rightIn = enter(frame, 20, fps);
  const warningIn = interpolate(frame, [warnCue, warnCue + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame / 12);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateX: 2, rotateY: -1},
        {at: mustCue, x: -4, y: 6, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: warnCue, x: 4, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 176, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.amber} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 62,
            fontWeight: 800,
            letterSpacing: -2.2,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 300,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 20,
            color: COLORS.muted,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 380,
            left: 54,
            width: 470,
            opacity: leftIn,
            transform: `translateY(${(1 - leftIn) * 30}px)`,
          }}
        >
          <GlassCard glow={COLORS.amber} intensity={0.16} style={{height: 470, borderColor: 'rgba(251,191,36,0.22)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.leftTitle}</div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.6, color: COLORS.amber, marginTop: 7}}>
                {props.leftSub}
              </div>

              <div
                style={{
                  marginTop: 30,
                  padding: '18px 16px',
                  borderRadius: 16,
                  border: `1px solid rgba(251,191,36,${0.24 + pulse * 0.16})`,
                  background: `rgba(251,191,36,${0.05 + pulse * 0.03})`,
                }}
              >
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.amber}}>WAJIB</div>
                <div style={{fontFamily: FONT, fontSize: 13, color: COLORS.dim, marginTop: 4}}>tanpa ini kamu buta</div>
              </div>

              <div style={{display: 'grid', gap: 16, marginTop: 30}}>
                {props.leftItems.map((item, i) => (
                  <MustRow key={item} text={item} delay={mustCue + i * 10} />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 380,
            right: 54,
            width: 470,
            opacity: rightIn,
            transform: `translateY(${(1 - rightIn) * 30}px)`,
          }}
        >
          <GlassCard glow={COLORS.success} intensity={0.16} style={{height: 470, borderColor: 'rgba(74,222,128,0.22)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.rightTitle}</div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.6, color: COLORS.success, marginTop: 7}}>
                {props.rightSub}
              </div>

              <div
                style={{
                  marginTop: 30,
                  padding: '18px 16px',
                  borderRadius: 16,
                  border: '1px solid rgba(74,222,128,0.26)',
                  background: 'rgba(74,222,128,0.055)',
                }}
              >
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.success}}>AMAN</div>
                <div style={{fontFamily: FONT, fontSize: 13, color: COLORS.dim, marginTop: 4}}>potong tanpa kehilangan konteks</div>
              </div>

              <div style={{display: 'grid', gap: 16, marginTop: 30}}>
                {props.rightItems.map((item, i) => (
                  <CheckRow key={item} text={item} delay={safeCue + i * 10} color={COLORS.success} />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 910,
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
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(251,191,36,0.12)',
                border: '1px solid rgba(251,191,36,0.34)',
                flexShrink: 0,
              }}
            >
              <XIcon size={15} color={COLORS.amber} />
            </div>
            <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 600, color: COLORS.ink, lineHeight: 1.4}}>
              {props.warning}
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1020,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            fontFamily: FONT,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: COLORS.dim,
            opacity: warningIn,
          }}
        >
          HEMAT TOKEN ≠ HEMAT VERIFIKASI
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
