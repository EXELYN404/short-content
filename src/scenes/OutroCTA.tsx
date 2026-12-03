import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GlassCard} from '../components/GlassCard';
import {BookmarkIcon, Cursor, FollowIcon, SparkleIcon} from '../components/ui';
import {localCue, seeded, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type OutroProps = {
  brand: string;
  tagline: string;
  headline: string;
  saveLabel: string;
  followLabel: string;
  savedLabel: string;
  followingLabel: string;
};

const ActionButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  active: boolean;
  accent: string;
  press: number;
  style?: React.CSSProperties;
}> = ({label, icon, active, accent, press, style}) => (
  <div
    style={{
      width: 300,
      height: 104,
      borderRadius: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      border: `1.5px solid ${active ? accent : COLORS.border}`,
      background: active ? `${accent}22` : 'rgba(255,255,255,0.05)',
      boxShadow: active ? `0 0 42px ${accent}44` : '0 12px 30px rgba(0,0,0,0.35)',
      transform: `scale(${1 - press * 0.06})`,
      fontFamily: FONT,
      fontSize: 27,
      fontWeight: 800,
      letterSpacing: 2,
      color: active ? accent : COLORS.ink,
      ...style,
    }}
  >
    {icon}
    {label}
  </div>
);

export const OutroCTA: React.FC<{scene: SceneData; hasLogo: boolean}> = ({scene, hasLogo}) => {
  const props = scene.props as unknown as OutroProps;
  const frame = useCurrentFrame();
  const saveCue = localCue(scene, 'save', 40);
  const followCue = localCue(scene, 'follow', 110);
  const cardIn = usePop(0, {damping: 20, stiffness: 90});
  const saved = frame >= saveCue;
  const following = frame >= followCue;
  const savePress = usePop(saveCue, {damping: 8, stiffness: 320, mass: 0.4});
  const followPress = usePop(followCue, {damping: 8, stiffness: 320, mass: 0.4});

  const moveToSave = interpolate(frame, [saveCue - 22, saveCue - 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const moveToFollow = interpolate(frame, [followCue - 22, followCue - 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const drift = interpolate(frame, [followCue + 4, followCue + 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorX = 690 - moveToSave * 430 + moveToFollow * 320 + drift * 36;
  const cursorY = 700 - moveToSave * 165 + drift * 70;
  const clickScale = 1 - Math.max(0, Math.sin(Math.max(0, frame - saveCue) / 3)) * 0.12 * (frame < saveCue + 10 ? 1 : 0);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 120,
          width: 840,
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 30}px) scale(${0.94 + cardIn * 0.06})`,
        }}
      >
        <GlassCard sweep sweepDelay={26} glow={COLORS.accent} intensity={0.26} style={{height: 740}}>
          <div style={{position: 'relative', height: '100%'}}>
            <div
              style={{
                position: 'absolute',
                top: 34,
                left: 0,
                right: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {hasLogo && (
                <Img
                  src={staticFile('logo-exelyn.png')}
                  style={{
                    width: 90,
                    height: 90,
                    objectFit: 'contain',
                    transform: `scale(${0.78 + cardIn * 0.22})`,
                    filter: `drop-shadow(0 0 ${14 + cardIn * 12}px rgba(56,189,248,0.45))`,
                  }}
                />
              )}
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 78,
                  fontWeight: 800,
                  letterSpacing: 3,
                  lineHeight: 1,
                  backgroundImage: `linear-gradient(100deg, #fff 20%, ${COLORS.accent} 50%, #fff 78%)`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {props.brand}
              </div>
              <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 5, color: COLORS.muted}}>
                {props.tagline}
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                top: 250,
                left: 60,
                right: 60,
                textAlign: 'center',
                fontFamily: FONT,
                fontSize: 60,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: -1,
                color: COLORS.ink,
              }}
            >
              {props.headline}
            </div>

            <div
              style={{
                position: 'absolute',
                top: 470,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                gap: 26,
              }}
            >
              <ActionButton
                label={saved ? props.savedLabel : props.saveLabel}
                icon={<BookmarkIcon size={30} filled={saved} color={saved ? COLORS.success : '#fff'} />}
                active={saved}
                accent={COLORS.success}
                press={saved ? Math.max(0, 1 - savePress) : 0}
              />
              <ActionButton
                label={following ? props.followingLabel : props.followLabel}
                icon={<FollowIcon size={30} color={following ? COLORS.accent : '#fff'} />}
                active={following}
                accent={COLORS.accent}
                press={following ? Math.max(0, 1 - followPress) : 0}
              />
            </div>

            <div
              style={{
                position: 'absolute',
                top: 650,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
                opacity: interpolate(frame, [followCue, followCue + 16], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <SparkleIcon size={22} />
              <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, color: COLORS.muted}}>
                TUTORIAL BARU TIAP MINGGU
              </span>
            </div>

            {[0, 1, 2, 3, 4, 5].map((i) => {
              const appear = interpolate(frame, [followCue + i * 3, followCue + i * 3 + 12], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const x = i % 2 === 0 ? 28 + seeded(i) * 42 : 768 + seeded(i) * 42;
              const y = 90 + seeded(i + 9) * 620;
              const size = 8 + seeded(i + 3) * 14;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: x,
                    top: y,
                    width: size,
                    height: size,
                    borderRadius: 99,
                    background: i % 2 === 0 ? COLORS.accent : COLORS.violet,
                    opacity: appear * 0.55,
                    transform: `scale(${appear})`,
                    boxShadow: `0 0 18px ${i % 2 === 0 ? COLORS.accent : COLORS.violet}`,
                  }}
                />
              );
            })}

            <div
              style={{
                position: 'absolute',
                left: cursorX,
                top: cursorY,
                transform: `scale(${clickScale})`,
                filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.55))',
              }}
            >
              <Cursor size={48} />
            </div>
          </div>
        </GlassCard>
      </div>
    </AbsoluteFill>
  );
};
