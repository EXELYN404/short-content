import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type OutroProps = {
  brand: string;
  tagline: string;
  headlineTop: string;
  headlineBottom: string;
  url: string;
  cta: string;
};

export const VibeOutro: React.FC<{scene: SceneData; hasLogo: boolean}> = ({scene, hasLogo}) => {
  const props = scene.props as unknown as OutroProps;
  const frame = useCurrentFrame();
  const brandCue = localCue(scene, 'brand', 0);
  const lineCue = localCue(scene, 'line', 50);
  const appCue = localCue(scene, 'app', 100);
  const urlCue = localCue(scene, 'url', 160);
  const cardIn = usePop(0, {damping: 20, stiffness: 85});
  const urlIn = usePop(urlCue, {damping: 16, stiffness: 140});
  const glow = interpolate(Math.sin(frame / 20), [-1, 1], [0.4, 0.85]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.1, rotateX: 2, rotateY: 0},
        {at: lineCue, x: -8, y: 4, zoom: 1.03, rotateX: 0, rotateY: 1},
        {at: urlCue, x: 6, y: -6, zoom: 1.0, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 176, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            DARI PROMPT KE PRODUK
          </Kicker>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 226,
            left: 110,
            width: 860,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 38}px) scale(${0.93 + cardIn * 0.07})`,
          }}
        >
          <GlassCard sweep sweepDelay={20} glow={COLORS.accent} intensity={0.24} style={{height: 1160}}>
            <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '54px 52px 40px'}}>
              <div style={{position: 'relative', width: 150, height: 150, marginBottom: 18}}>
                <div
                  style={{
                    position: 'absolute',
                    inset: -8,
                    borderRadius: 44,
                    border: '1px solid rgba(103,232,249,0.24)',
                    transform: `rotate(${frame * 0.55}deg)`,
                    boxShadow: `0 0 46px rgba(103,232,249,${0.1 + glow * 0.14})`,
                  }}
                />
                <div
                  style={{
                    width: 150,
                    height: 150,
                    borderRadius: 40,
                    background: 'linear-gradient(150deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))',
                    border: '1px solid rgba(255,255,255,0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 ${50 + glow * 24}px rgba(103,232,249,0.18), inset 0 1px 0 rgba(255,255,255,0.28)`,
                  }}
                >
                  {hasLogo ? (
                    <Img
                      src={staticFile('logo-exelyn.png')}
                      style={{width: 118, height: 118, objectFit: 'contain', filter: `drop-shadow(0 0 ${14 + glow * 12}px rgba(103,232,249,0.42))`}}
                    />
                  ) : (
                    <SparkleIcon size={72} />
                  )}
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 108,
                  fontWeight: 800,
                  letterSpacing: 3,
                  lineHeight: 1,
                  backgroundImage: `linear-gradient(104deg, #fff 18%, #fff 38%, ${COLORS.accent} 50%, #fff 62%, #fff 82%)`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {props.brand}
              </div>
              <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 6, color: COLORS.muted, marginTop: 10}}>
                {props.tagline}
              </div>

              <div
                style={{
                  width: 220,
                  height: 2,
                  margin: '28px 0 34px',
                  background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
                }}
              />

              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 58,
                  fontWeight: 800,
                  letterSpacing: -1.8,
                  lineHeight: 1.06,
                  textAlign: 'center',
                  color: COLORS.ink,
                }}
              >
                {props.headlineTop}
                <br />
                <span style={{color: COLORS.accent}}>{props.headlineBottom}</span>
              </div>

              <div
                style={{
                  marginTop: 30,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '13px 20px',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.035)',
                  opacity: urlIn,
                  transform: `translateY(${(1 - urlIn) * 18}px)`,
                }}
              >
                <span style={{width: 8, height: 8, borderRadius: 99, background: COLORS.success, boxShadow: `0 0 12px ${COLORS.success}`}} />
                <span style={{fontFamily: FONT_MONO, fontSize: 20, color: COLORS.ink, letterSpacing: 0.2}}>{props.url}</span>
              </div>

              <div
                style={{
                  marginTop: 26,
                  padding: '18px 30px',
                  borderRadius: 999,
                  background: COLORS.accent,
                  color: '#09090b',
                  fontFamily: FONT,
                  fontSize: 20,
                  fontWeight: 900,
                  letterSpacing: 1.4,
                  opacity: interpolate(frame, [urlCue + 14, urlCue + 32], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  boxShadow: '0 16px 44px rgba(228,228,231,0.18)',
                }}
              >
                {props.cta} →
              </div>

              <div style={{marginTop: 'auto', display: 'flex', gap: 10, opacity: 0.75}}>
                {['TIPS AI', 'CODING PRAKTIS', 'LAPTOP & HP'].map((t) => (
                  <div
                    key={t}
                    style={{
                      padding: '8px 13px',
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.025)',
                      fontFamily: FONT,
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: 1.4,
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
      </AbsoluteFill>
    </CameraRig>
  );
};
