import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Kicker, SparkleIcon} from '../components/ui';
import {usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type BrandProps = {
  kicker: string;
  brand: string;
  tagline: string;
  subline: string;
  tags: string[];
};

const MaskedWord: React.FC<{text: string; start: number; delay?: number; size?: number}> = ({
  text,
  start,
  delay = 0,
  size = 152,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({
    frame: frame - start - delay,
    fps,
    config: {damping: 18, stiffness: 90, mass: 0.9},
  });
  return (
    <div style={{overflow: 'hidden', paddingBottom: 10}}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: size,
          fontWeight: 800,
          letterSpacing: 4,
          lineHeight: 1,
          backgroundImage: `linear-gradient(102deg, #ffffff 12%, #ffffff 36%, ${COLORS.accent} 52%, #ffffff 68%, #ffffff 90%)`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          transform: `translateY(${(1 - pop) * 108}%)`,
          opacity: Math.min(1, pop * 1.4),
          filter: `drop-shadow(0 0 34px rgba(56,189,248,${0.12 + pop * 0.2}))`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const RoleBrand: React.FC<{scene: SceneData; hasLogo: boolean}> = ({scene, hasLogo}) => {
  const props = scene.props as unknown as BrandProps;
  const frame = useCurrentFrame();
  const cardIn = usePop(0, {damping: 18, stiffness: 80, mass: 1});
  const logoIn = usePop(10, {damping: 14, stiffness: 140, mass: 0.7});
  const glow = interpolate(Math.sin(frame / 20), [-1, 1], [0.4, 0.85]);
  const ring = frame * 0.7;

  return (
    <CameraRig
      keys={[
        {at: 0, x: -74, y: 0, zoom: 1.12, rotateY: -12, rotateX: 2},
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateY: 0, rotateX: 0},
        {at: 54, x: 42, y: -10, zoom: 1.02, rotateY: 7, rotateX: 0},
        {at: 110, x: 0, y: 0, zoom: 1.0, rotateY: 0, rotateX: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 282, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 23, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 430,
            left: 110,
            width: 860,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 44}px) scale(${0.9 + cardIn * 0.1}) rotateY(${(1 - cardIn) * -14}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <GlassCard sweep sweepDelay={26} glow={COLORS.accent} intensity={0.26} style={{height: 790}}>
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 56px',
              }}
            >
              <div style={{position: 'relative', width: 196, height: 196, marginBottom: 22}}>
                <div
                  style={{
                    position: 'absolute',
                    inset: -10,
                    borderRadius: 58,
                    border: '1px solid rgba(125,211,252,0.24)',
                    transform: `rotate(${ring}deg)`,
                    boxShadow: `0 0 42px rgba(56,189,248,${0.12 + glow * 0.16})`,
                  }}
                />
                <div
                  style={{
                    width: 196,
                    height: 196,
                    borderRadius: 52,
                    background: 'linear-gradient(150deg, rgba(125,211,252,0.22), rgba(167,139,250,0.14))',
                    border: '1px solid rgba(255,255,255,0.24)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 ${60 + glow * 30}px rgba(56,189,248,0.28), inset 0 1px 0 rgba(255,255,255,0.3)`,
                    transform: `scale(${0.7 + logoIn * 0.3}) rotate(${(1 - logoIn) * -18}deg)`,
                  }}
                >
                  {hasLogo ? (
                    <Img
                      src={staticFile('logo-exelyn.png')}
                      style={{
                        width: 158,
                        height: 158,
                        objectFit: 'contain',
                        filter: `drop-shadow(0 0 ${18 + glow * 18}px rgba(56,189,248,0.5))`,
                      }}
                    />
                  ) : (
                    <SparkleIcon size={100} />
                  )}
                </div>
              </div>

              <MaskedWord text={props.brand} start={8} size={152} />

              <div
                style={{
                  width: 240,
                  height: 2,
                  margin: '18px 0 16px',
                  background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
                  transform: `scaleX(${logoIn})`,
                }}
              />

              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 4,
                  color: COLORS.muted,
                  textAlign: 'center',
                  opacity: logoIn,
                  transform: `translateY(${(1 - logoIn) * 18}px)`,
                }}
              >
                {props.tagline}
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: FONT,
                  fontSize: 20,
                  color: COLORS.dim,
                  textAlign: 'center',
                  maxWidth: 660,
                  lineHeight: 1.45,
                  opacity: logoIn,
                }}
              >
                {props.subline}
              </div>

              <div style={{display: 'flex', gap: 12, marginTop: 30}}>
                {props.tags.map((tag, i) => {
                  const pop = spring({
                    frame: frame - 20 - i * 4,
                    fps: 60,
                    config: {damping: 16, stiffness: 170, mass: 0.6},
                  });
                  return (
                    <div
                      key={tag}
                      style={{
                        padding: '10px 18px',
                        borderRadius: 999,
                        border: `1px solid ${COLORS.border}`,
                        background: 'rgba(255,255,255,0.03)',
                        fontFamily: FONT,
                        fontSize: 17,
                        fontWeight: 700,
                        letterSpacing: 2,
                        color: COLORS.dim,
                        opacity: pop,
                        transform: `translateY(${(1 - pop) * 14}px) scale(${0.9 + pop * 0.1})`,
                      }}
                    >
                      {tag}
                    </div>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
