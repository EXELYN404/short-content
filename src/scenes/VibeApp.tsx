import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {BrowserWindow} from '../components/BrowserWindow';
import {LiveExelynUI} from '../components/LiveExelynUI';
import {Cursor, Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type AppProps = {
  kicker: string;
  title: string;
  subtitle: string;
  prompt: string;
  callout: string;
  activeTitle?: string;
};

export const VibeApp: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as AppProps;
  const frame = useCurrentFrame();
  const typeCue = localCue(scene, 'type', 40);
  const promptCue = localCue(scene, 'prompt', 100);
  const cardIn = usePop(0, {damping: 18, stiffness: 100});
  const typedChars = Math.max(0, Math.floor((frame - typeCue) * 1.35));
  const calloutIn = usePop(promptCue, {damping: 16, stiffness: 130});
  const zoom = interpolate(frame, [0, promptCue], [0.70, 0.78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const offsetX = interpolate(frame, [0, promptCue], [0, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const offsetY = interpolate(frame, [0, promptCue], [-30, -70], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateX: 2, rotateY: -2},
        {at: typeCue, x: 0, y: 8, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: promptCue, x: 6, y: 0, zoom: 1.03, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 158, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 204,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: -2.4,
            color: COLORS.ink,
            lineHeight: 1.02,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 292,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 20,
            color: COLORS.muted,
            letterSpacing: 0.5,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 360,
            left: 50,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 34}px) scale(${0.96 + cardIn * 0.04})`,
            filter: 'drop-shadow(0 50px 90px rgba(0,0,0,0.6))',
          }}
        >
          <BrowserWindow url="exelyn-ai-cloud.vercel.app" style={{width: 980}}>
            <LiveExelynUI
              width={980}
              height={660}
              scale={zoom}
              typedChars={typedChars}
              briefProgress={0}
              promptText={props.prompt}
              activeTitle={props.activeTitle}
              sparklePulse={interpolate(frame, [typeCue, typeCue + 40], [0.35, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
            />
          </BrowserWindow>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1118,
            left: 90,
            width: 900,
            opacity: calloutIn,
            transform: `translateY(${(1 - calloutIn) * 30}px)`,
          }}
        >
          <GlassCard glow={COLORS.amber} intensity={0.16} style={{height: 150}}>
            <div style={{height: '100%', display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px'}}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 15,
                  border: '1px solid rgba(224,161,90,0.34)',
                  background: 'rgba(224,161,90,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <SparkleIcon size={28} color={COLORS.amber} />
              </div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: COLORS.ink, lineHeight: 1.2}}>
                  “{props.prompt}”
                </div>
                <div style={{fontFamily: FONT, fontSize: 15, color: COLORS.dim, letterSpacing: 1.4, marginTop: 8}}>
                  {props.callout}
                </div>
              </div>
              <div style={{transform: 'rotate(-8deg)'}}>
                <Cursor size={44} />
              </div>
            </div>
          </GlassCard>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
