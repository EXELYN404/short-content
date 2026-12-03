import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Kicker} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type Layer = {
  num: string;
  title: string;
  label: string;
  question: string;
  detail: string;
  color: string;
};

type LayersProps = {
  kicker: string;
  title: string;
  subtitle: string;
  oldPrompt: string;
  oldVerdict: string;
  layers: Layer[];
};

export const RoleLayers: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as LayersProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const glitchCue = localCue(scene, 'glitch', 34);
  const layerCues = [
    localCue(scene, 'role', 62),
    localCue(scene, 'context', 92),
    localCue(scene, 'constraint', 122),
  ];
  const titleIn = usePop(0, {damping: 18, stiffness: 90});
  const glitch = usePop(glitchCue, {damping: 8, stiffness: 260, mass: 0.45});
  const oldOpacity = 1 - Math.max(0, Math.min(1, glitch)) * 0.76;
  const oldBlur = interpolate(glitch, [0, 1], [0, 9], {extrapolateRight: 'clamp'});
  const oldScale = interpolate(glitch, [0, 1], [1, 0.84], {extrapolateRight: 'clamp'});

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.18, rotateX: 8, rotateY: 0},
        {at: glitchCue, x: 0, y: 8, zoom: 1.06, rotateX: 5, rotateY: -4},
        {at: layerCues[0], x: -18, y: 34, zoom: 1.03, rotateX: 3, rotateY: 0},
        {at: layerCues[1], x: 14, y: 6, zoom: 1.0, rotateX: 2, rotateY: 2},
        {at: layerCues[2], x: 0, y: -12, zoom: 0.97, rotateX: 1, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 226, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.dim} style={{fontSize: 22, letterSpacing: 6}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 264,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 26}px)`,
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 82, fontWeight: 800, letterSpacing: -3, color: COLORS.ink, lineHeight: 1.04}}>
            {props.title}
          </div>
          <div style={{fontFamily: FONT, fontSize: 24, color: COLORS.muted, marginTop: 10, letterSpacing: 1}}>
            {props.subtitle}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 446,
            left: 150,
            width: 780,
            opacity: oldOpacity,
            transform: `translateY(${(1 - glitch) * -26}px) scale(${oldScale}) rotateX(${(1 - glitch) * 4}deg)`,
            filter: `blur(${oldBlur}px)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <GlassCard glow={COLORS.danger} intensity={0.1} style={{height: 174, borderColor: 'rgba(251,113,133,0.2)'}}>
            <div style={{padding: '24px 28px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontFamily: FONT, fontSize: 15, fontWeight: 800, letterSpacing: 2, color: COLORS.danger}}>
                  PROMPT BIASA
                </span>
                <div style={{flex: 1}} />
                <span style={{fontFamily: FONT, fontSize: 15, color: COLORS.dim}}>{props.oldVerdict}</span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  padding: '16px 18px',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.04)',
                  fontFamily: FONT,
                  fontSize: 25,
                  color: COLORS.muted,
                }}
              >
                “{props.oldPrompt}”
              </div>
            </div>
          </GlassCard>
          {glitch > 0.1 ? (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: glitch * 0.55,
                background:
                  'repeating-linear-gradient(180deg, rgba(251,113,133,0.16) 0px, rgba(251,113,133,0.16) 2px, transparent 2px, transparent 8px)',
                mixBlendMode: 'screen',
              }}
            />
          ) : null}
        </div>

        <div style={{position: 'absolute', top: 650, left: 160, bottom: 300, width: 2, background: `linear-gradient(180deg, ${COLORS.glow}44, rgba(255,255,255,0.06), transparent)`}} />

        <div style={{position: 'absolute', top: 650, left: 120, width: 840}}>
          {props.layers.map((layer, i) => {
            const pop = spring({
              frame: frame - layerCues[i],
              fps,
              config: {damping: 15, stiffness: 150, mass: 0.75},
            });
            const settled = Math.max(0, Math.min(1, pop));
            const tone = [COLORS.ink, COLORS.accent, COLORS.accentDeep][i] ?? COLORS.accent;
            return (
              <div
                key={layer.num}
                style={{
                  marginBottom: 24,
                  opacity: settled,
                  transform: `translateY(${(1 - settled) * 72}px) translateX(${(1 - settled) * (i % 2 === 0 ? -28 : 28)}px) scale(${0.9 + settled * 0.1}) rotateY(${(1 - settled) * (i % 2 === 0 ? -18 : 18)}deg) rotateX(${(1 - settled) * 7}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <GlassCard
                  glow={tone}
                  intensity={0.18}
                  sweep
                  sweepDelay={layerCues[i] + 8}
                  style={{height: 206, borderColor: `${tone}55`}}
                >
                  <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 28px', gap: 22}}>
                    <div
                      style={{
                        width: 108,
                        height: 88,
                        borderRadius: 26,
                        border: `1px solid ${tone}66`,
                        background: `linear-gradient(150deg, ${tone}33, rgba(255,255,255,0.03))`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 28px ${tone}22`,
                      }}
                    >
                      <span style={{fontFamily: FONT, fontSize: 14, fontWeight: 800, letterSpacing: 2, color: tone}}>
                        {layer.num}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT,
                          fontSize: layer.label.length > 8 ? 15 : 21,
                          fontWeight: 800,
                          color: COLORS.ink,
                          letterSpacing: 0.4,
                        }}
                      >
                        {layer.label}
                      </span>
                    </div>
                    <div style={{flex: 1, minWidth: 0}}>
                      <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, letterSpacing: -0.5, color: COLORS.ink}}>
                        {layer.title}
                      </div>
                      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: tone, marginTop: 2}}>
                        {layer.question}
                      </div>
                      <div style={{fontFamily: FONT, fontSize: 19, color: COLORS.muted, marginTop: 6, lineHeight: 1.35}}>
                        {layer.detail}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
