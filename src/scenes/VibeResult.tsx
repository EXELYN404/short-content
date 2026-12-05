import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {PortfolioLiquidPreview} from '../components/PortfolioLiquidPreview';
import {RuangTeduhPreview} from '../components/RuangTeduhPreview';
import {CheckIcon, Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type ResultProps = {
  kicker: string;
  title: string;
  subtitle: string;
  badge: string;
  stats: string[];
  url?: string;
  preview?: 'interior' | 'portfolio';
};

export const VibeResult: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as ResultProps;
  const frame = useCurrentFrame();
  const sessionCue = localCue(scene, 'session', 0);
  const doneCue = localCue(scene, 'done', 80);
  const cardIn = usePop(0, {damping: 18, stiffness: 95});
  const badge = usePop(doneCue, {damping: 12, stiffness: 190, mass: 0.55});
  const scroll = interpolate(frame, [doneCue, doneCue + 100], [-20, -150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.08, rotateX: 2, rotateY: -1},
        {at: sessionCue, x: -4, y: 4, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: doneCue, x: 6, y: -8, zoom: 1.0, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.success} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 186,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: -2.6,
            color: COLORS.ink,
            lineHeight: 1.02,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 278,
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
            left: 50,
            width: 980,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 34}px) scale(${0.97 + cardIn * 0.03})`,
            filter: 'drop-shadow(0 54px 100px rgba(0,0,0,0.64))',
          }}
        >
          <div
            style={{
              borderRadius: 26,
              border: '1px solid rgba(255,255,255,0.12)',
              background: '#0b0908',
              overflow: 'hidden',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
            }}
          >
            <div
              style={{
                height: 52,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '0 20px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <div style={{display: 'flex', gap: 6}}>
                {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
                  <div key={c} style={{width: 8, height: 8, borderRadius: 99, background: c, opacity: 0.8}} />
                ))}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 30,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 12px',
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  color: COLORS.dim,
                }}
              >
                {props.url ?? 'ruangteduh.id'}
              </div>
              <div style={{fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.2, color: COLORS.success}}>LIVE</div>
            </div>
            <div style={{position: 'relative', height: 1020, overflow: 'hidden', background: '#0b0908'}}>
              <div style={{position: 'absolute', left: 40, top: 0}}>
                {props.preview === 'portfolio' ? (
                  <PortfolioLiquidPreview scale={0.9} scrollY={scroll} />
                ) : (
                  <RuangTeduhPreview scale={0.9} scrollY={scroll} />
                )}
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 86,
                  right: 18,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '11px 16px',
                  borderRadius: 999,
                  background: 'rgba(5,5,6,0.86)',
                  border: '1px solid rgba(52,211,153,0.4)',
                  boxShadow: `0 0 ${18 + badge * 18}px rgba(52,211,153,${0.12 + badge * 0.2})`,
                  transform: `scale(${0.9 + badge * 0.1})`,
                  opacity: 0.35 + badge * 0.65,
                }}
              >
                <CheckIcon size={18} />
                <span style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: COLORS.success}}>
                  {props.badge}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1448,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            opacity: interpolate(frame, [doneCue + 10, doneCue + 28], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {props.stats.map((stat) => (
            <div
              key={stat}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '11px 15px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.035)',
                fontFamily: FONT,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 1.2,
                color: COLORS.muted,
              }}
            >
              <SparkleIcon size={14} color={COLORS.amber} />
              {stat}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
