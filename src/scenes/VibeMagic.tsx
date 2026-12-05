import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {BrowserWindow} from '../components/BrowserWindow';
import {BriefEntry, LiveExelynUI} from '../components/LiveExelynUI';
import {CheckIcon, Kicker, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type MagicProps = {
  kicker: string;
  title: string;
  subtitle: string;
  items: string[];
  badge: string;
  prompt: string;
  activeTitle?: string;
  brief: BriefEntry[];
};

export const VibeMagic: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as MagicProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const clickCue = localCue(scene, 'click', 40);
  const briefCue = localCue(scene, 'brief', 110);
  const itemsCue = localCue(scene, 'items', 150);
  const inlineCue = localCue(scene, 'inline', 230);

  const move = interpolate(frame, [clickCue - 36, clickCue - 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const press = spring({frame: frame - clickCue, fps, config: {damping: 9, stiffness: 280, mass: 0.45}});
  const flash = interpolate(frame, [clickCue, clickCue + 8, clickCue + 22], [0, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brief = interpolate(frame, [briefCue, briefCue + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const zoom = interpolate(frame, [briefCue, briefCue + 80], [0.72, 0.86], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const briefProgress = interpolate(frame, [briefCue, briefCue + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const briefOffsetX = interpolate(frame, [briefCue, briefCue + 80], [0, -245], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const briefOffsetY = interpolate(frame, [briefCue, briefCue + 80], [0, -150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const briefScroll = interpolate(frame, [briefCue + 12, itemsCue + 40], [0, 290], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const offsetX = interpolate(frame, [briefCue, briefCue + 80], [-20, -185], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const offsetY = interpolate(frame, [briefCue, briefCue + 80], [-35, -170], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = 1250 - move * 80;
  const cursorY = 760 - move * 147;
  const chipIn = usePop(itemsCue, {damping: 16, stiffness: 150});

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.04, rotateX: 1, rotateY: -2},
        {at: clickCue, x: -6, y: 6, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: briefCue, x: 4, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.amber} style={{fontSize: 22, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 194,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 62,
            fontWeight: 800,
            letterSpacing: -1.8,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 286,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 21,
            color: COLORS.muted,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 350,
            left: 50,
            filter: 'drop-shadow(0 50px 90px rgba(0,0,0,0.62))',
          }}
        >
          <BrowserWindow url="exelyn-ai-cloud.vercel.app" style={{width: 980}}>
            <div style={{position: 'relative'}}>
              <LiveExelynUI
                width={980}
                height={660}
                scale={zoom}
                offsetX={briefOffsetX}
                offsetY={briefOffsetY}
                typedChars={999}
                promptText={props.prompt}
                brief={props.brief}
                activeTitle={props.activeTitle}
                briefProgress={briefProgress}
                briefScroll={briefScroll}
                cursor={{
                  x: cursorX,
                  y: cursorY,
                  pressed: frame >= clickCue && frame < clickCue + 9,
                  label: 'MAGIC PROMPT',
                  visible: frame < briefCue + 8,
                }}
                sparklePulse={interpolate(frame, [clickCue - 10, clickCue + 20], [0.4, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(255,255,255,0.9)',
                  opacity: flash,
                  pointerEvents: 'none',
                }}
              />
            </div>
          </BrowserWindow>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1110,
            left: 80,
            right: 80,
            opacity: chipIn,
            transform: `translateY(${(1 - chipIn) * 26}px)`,
          }}
        >
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
            {props.items.map((item, i) => {
              const local = frame - itemsCue - i * 10;
              const pop = spring({frame: local, fps, config: {damping: 16, stiffness: 160, mass: 0.6}});
              return (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 11,
                    padding: '15px 17px',
                    borderRadius: 14,
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.035)',
                    opacity: pop,
                    transform: `translateX(${(1 - pop) * (i % 2 === 0 ? -22 : 22)}px)`,
                  }}
                >
                  <CheckIcon size={19} color={COLORS.amber} />
                  <span style={{fontFamily: FONT, fontSize: 15, fontWeight: 700, color: COLORS.ink, letterSpacing: 0.4}}>
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1320,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: interpolate(frame, [inlineCue, inlineCue + 16], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '11px 18px',
              borderRadius: 999,
              border: '1px solid rgba(224,161,90,0.34)',
              background: 'rgba(224,161,90,0.1)',
              fontFamily: FONT,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: COLORS.amber,
            }}
          >
            <SparkleIcon size={16} color={COLORS.amber} />
            {props.badge}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1368,
            left: 80,
            right: 80,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '18px 20px',
            borderRadius: 18,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.03)',
            opacity: interpolate(frame, [inlineCue + 8, inlineCue + 28], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `translateY(${(1 - interpolate(frame, [inlineCue + 8, inlineCue + 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * 18}px)`,
          }}
        >
          <div style={{padding: '10px 13px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', fontFamily: FONT, fontSize: 11, fontWeight: 800, letterSpacing: 1.2, color: COLORS.muted}}>
            1 KALIMAT
          </div>
          <div style={{fontFamily: FONT, fontSize: 22, color: COLORS.amber}}>→</div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 800, color: COLORS.ink, letterSpacing: 0.2}}>BRIEF SIAP EKSEKUSI</div>
            <div style={{fontFamily: FONT, fontSize: 12, color: COLORS.dim, marginTop: 4}}>Jenis proyek · arah desain · struktur · anti AI slop</div>
          </div>
          <SparkleIcon size={22} color={COLORS.amber} />
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
