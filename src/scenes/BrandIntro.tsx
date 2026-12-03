import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GlassCard} from '../components/GlassCard';
import {Kicker, SparkleIcon} from '../components/ui';
import {usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type BrandProps = {
  brand: string;
  tagline: string;
  kicker: string;
};

export const BrandIntro: React.FC<{scene: SceneData; hasLogo: boolean}> = ({scene, hasLogo}) => {
  const props = scene.props as unknown as BrandProps;
  const frame = useCurrentFrame();
  const zoom = usePop(0, {damping: 22, stiffness: 70, mass: 0.9});
  const sweep = interpolate(frame, [0, 95], [-140, 240], {extrapolateRight: 'clamp'});
  const glow = interpolate(Math.sin(frame / 22), [-1, 1], [0.35, 0.8]);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 560,
          left: 120,
          width: 840,
          transform: `scale(${0.86 + zoom * 0.14})`,
          transformOrigin: 'center center',
        }}
      >
        <GlassCard glow={COLORS.accent} intensity={0.22} style={{height: 700}}>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '0 54px',
            }}
          >
            <Kicker color={COLORS.muted} style={{fontSize: 23, letterSpacing: 7}}>
              {props.kicker}
            </Kicker>

            <div style={{height: 44}} />

            <div
              style={{
                width: 168,
                height: 168,
                borderRadius: 44,
                background: 'linear-gradient(150deg, rgba(125,211,252,0.2), rgba(167,139,250,0.12))',
                border: '1px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 ${70 * glow}px rgba(56,189,248,0.3), inset 0 1px 0 rgba(255,255,255,0.25)`,
              }}
            >
              {hasLogo ? (
                <Img
                  src={staticFile('logo-exelyn.png')}
                  style={{
                    width: 138,
                    height: 138,
                    objectFit: 'contain',
                    transform: `scale(${0.78 + zoom * 0.22})`,
                    filter: `drop-shadow(0 0 ${18 + glow * 16}px rgba(56,189,248,0.45))`,
                  }}
                />
              ) : (
                <SparkleIcon size={92} />
              )}
            </div>

            <div style={{height: 18}} />

            <div
              style={{
                fontFamily: FONT,
                fontSize: 158,
                fontWeight: 800,
                letterSpacing: 2,
                lineHeight: 1,
                backgroundImage: `linear-gradient(108deg, #ffffff 18%, #ffffff 38%, ${COLORS.accent} 50%, #ffffff 62%, #ffffff 82%)`,
                backgroundSize: '260% 100%',
                backgroundPosition: `${sweep}% 0`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: `drop-shadow(0 0 42px rgba(56,189,248,${0.18 + glow * 0.18}))`,
              }}
            >
              {props.brand}
            </div>

            <div
              style={{
                width: 220,
                height: 2,
                margin: '14px 0 18px',
                background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
              }}
            />

            <div
              style={{
                fontFamily: FONT,
                fontSize: 27,
                fontWeight: 700,
                letterSpacing: 7,
                color: COLORS.muted,
                textAlign: 'center',
              }}
            >
              {props.tagline}
            </div>

            <div style={{display: 'flex', gap: 12, marginTop: 34}}>
              {['TIPS AI', 'CODING', 'LAPTOP & HP'].map((t) => (
                <div
                  key={t}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 999,
                    border: `1px solid ${COLORS.border}`,
                    background: 'rgba(255,255,255,0.03)',
                    fontFamily: FONT,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: COLORS.dim,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: interpolate(zoom, [0, 1], [0, 0.9]),
        }}
      >
        <Kicker color={COLORS.accent} style={{fontSize: 24, letterSpacing: 6}}>
          BRAND BARU • KONTEN SIMPEL
        </Kicker>
      </div>
    </AbsoluteFill>
  );
};
