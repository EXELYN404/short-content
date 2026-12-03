import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Kicker, SparkleIcon} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type OutroProps = {
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  sub: string;
  brand: string;
  tagline: string;
  cta: string;
};

export const VersusOutro: React.FC<{scene: SceneData; hasLogo: boolean}> = ({scene, hasLogo}) => {
  const props = scene.props as unknown as OutroProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const starsCue = localCue(scene, 'stars', 0);
  const workflowCue = localCue(scene, 'workflow', 60);
  const nextCue = localCue(scene, 'next', 130);
  const brandCue = localCue(scene, 'brand', 200);
  const taglineCue = localCue(scene, 'tagline', 230);
  const cardIn = spring({frame, fps, config: {damping: 20, stiffness: 85, mass: 0.9}});
  const brandIn = spring({frame: frame - brandCue, fps, config: {damping: 16, stiffness: 110, mass: 0.8}});
  const ctaIn = spring({frame: frame - nextCue, fps, config: {damping: 17, stiffness: 140, mass: 0.7}});
  const taglineIn = spring({frame: frame - taglineCue, fps, config: {damping: 18, stiffness: 120, mass: 0.8}});
  const glow = interpolate(Math.sin(frame / 20), [-1, 1], [0.35, 0.8]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.08, rotateX: 2, rotateY: 0},
        {at: workflowCue, x: -6, y: 4, zoom: 1.02, rotateX: 0, rotateY: 1},
        {at: brandCue, x: 4, y: -4, zoom: 1.0, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 138, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>

        <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 62, fontWeight: 800, letterSpacing: -2.4, color: COLORS.ink, lineHeight: 1}}>
            {props.headlineTop}
          </div>
          <div style={{fontFamily: FONT, fontSize: 72, fontWeight: 800, letterSpacing: -2.8, color: COLORS.accent, lineHeight: 1.02, marginTop: 6}}>
            {props.headlineBottom}
          </div>
        </div>

        <div style={{position: 'absolute', top: 340, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: COLORS.muted}}>
          {props.sub}
        </div>

        <div style={{position: 'absolute', top: 430, left: 80, width: 920, opacity: cardIn, transform: `translateY(${(1 - cardIn) * 30}px) scale(${0.96 + cardIn * 0.04})`}}>
          <GlassCard glow={COLORS.glow} intensity={0.2} style={{height: 840, borderColor: 'rgba(103,232,249,0.22)'}}>
            <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px 40px 34px'}}>
              <div
                style={{
                  width: 118,
                  height: 118,
                  borderRadius: 34,
                  background: 'linear-gradient(150deg, rgba(255,255,255,0.13), rgba(255,255,255,0.025))',
                  border: '1px solid rgba(255,255,255,0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 ${44 + glow * 20}px rgba(103,232,249,0.16)`,
                  opacity: brandIn,
                  transform: `scale(${0.9 + brandIn * 0.1})`,
                }}
              >
                {hasLogo ? (
                  <Img src={staticFile('logo-exelyn.png')} style={{width: 92, height: 92, objectFit: 'contain'}} />
                ) : (
                  <SparkleIcon size={56} color={COLORS.glow} />
                )}
              </div>

              <div
                style={{
                  marginTop: 20,
                  fontFamily: FONT,
                  fontSize: 92,
                  fontWeight: 800,
                  letterSpacing: 3,
                  lineHeight: 1,
                  backgroundImage: `linear-gradient(104deg, #fff 18%, #fff 38%, ${COLORS.glow} 50%, #fff 62%, #fff 82%)`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  opacity: brandIn,
                  transform: `translateY(${(1 - brandIn) * 18}px)`,
                }}
              >
                {props.brand}
              </div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 4, color: COLORS.muted, marginTop: 8, opacity: taglineIn}}>
                {props.tagline}
              </div>

              <div style={{width: 220, height: 2, margin: '34px 0 30px', background: `linear-gradient(90deg, transparent, ${COLORS.glow}, transparent)`, opacity: taglineIn}} />

              <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', opacity: taglineIn}}>
                {['OPENCLAW', 'HERMES AGENT', 'WORKFLOW'].map((chip) => (
                  <div key={chip} style={{padding: '9px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.4, color: COLORS.dim}}>
                    {chip}
                  </div>
                ))}
              </div>

              <div
                style={{
                  width: '100%',
                  marginTop: 24,
                  padding: '16px 18px',
                  borderRadius: 16,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.025)',
                  opacity: taglineIn,
                  transform: `translateY(${(1 - taglineIn) * 14}px)`,
                }}
              >
                <div style={{fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim, marginBottom: 11}}>
                  NEXT: KEAMANAN OPENCLAW
                </div>
                {['Skill berbahaya di registry', 'Sandbox vs host access', 'Prompt injection'].map((item, i) => (
                  <div key={item} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: i === 0 ? 0 : 8}}>
                    <span style={{fontFamily: FONT_MONO, fontSize: 11, color: COLORS.glow}}>0{i + 1}</span>
                    <span style={{fontFamily: FONT, fontSize: 14, fontWeight: 600, color: COLORS.muted}}>{item}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  width: '100%',
                  padding: '18px 24px',
                  borderRadius: 999,
                  background: COLORS.ink,
                  color: '#09090b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  fontFamily: FONT,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: 1.4,
                  opacity: ctaIn,
                  transform: `translateY(${(1 - ctaIn) * 16}px)`,
                  boxShadow: '0 14px 40px rgba(244,244,245,0.14)',
                }}
              >
                KOMENTAR {props.cta} →
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 1320, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 10, opacity: taglineIn}}>
          {['TIPS AI', 'CODING PRAKTIS', 'LAPTOP & HP'].map((t) => (
            <div key={t} style={{padding: '8px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.025)', fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.2, color: COLORS.dim}}>
              {t}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
