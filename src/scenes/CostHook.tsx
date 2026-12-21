import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Kicker} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type CostHookProps = {
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  beforeLabel: string;
  beforeValue: string;
  afterLabel: string;
  afterValue: string;
  cutLabel: string;
  badge: string;
};

const toPercent = (value: string): number => {
  const parsed = Number.parseFloat(value.replace(',', '.'));
  return Number.isFinite(parsed) ? Math.min(100, Math.max(0, parsed)) : 0;
};

export const CostHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as CostHookProps;
  const frame = useCurrentFrame();
  const reveal = localCue(scene, 'reveal', 90);
  const cardIn = usePop(0, {damping: 18, stiffness: 100, mass: 0.9});
  const headlineIn = usePop(6);
  const grow = interpolate(frame, [8, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cut = interpolate(frame, [reveal, reveal + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const afterPct = toPercent(props.afterValue);
  const afterWidth = (100 - (100 - afterPct) * cut) * grow;
  const deltaIn = usePop(reveal + 8, {damping: 12, stiffness: 190, mass: 0.5});

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.14, rotateX: 4, rotateY: -4},
        {at: 0, x: 0, y: 0, zoom: 1.05, rotateX: 0, rotateY: 0},
        {at: reveal, x: -8, y: 6, zoom: 1.09, rotateX: 1, rotateY: 1},
        {at: reveal + 30, x: 0, y: 0, zoom: 1.0, rotateX: 0, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 236, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.amber} style={{fontSize: 21, letterSpacing: 6}}>
            {props.kicker}
          </Kicker>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 282,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: interpolate(headlineIn, [0, 1], [0.2, 1]),
            transform: `translateY(${(1 - headlineIn) * 30}px)`,
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 74, fontWeight: 800, letterSpacing: -2, color: COLORS.muted}}>
            {props.headlineTop}
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 138,
              fontWeight: 800,
              letterSpacing: -6,
              lineHeight: 1,
              backgroundImage: `linear-gradient(180deg, #ffffff 10%, ${COLORS.accent} 62%, ${COLORS.accentDeep} 100%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 10px 40px rgba(56,189,248,0.22))',
            }}
          >
            {props.headlineBottom}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 760,
            left: 120,
            width: 840,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 44}px) rotateX(${(1 - cardIn) * 8}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <GlassCard glow={COLORS.danger} intensity={0.16} sweep style={{height: 470, borderColor: 'rgba(251,113,133,0.18)'}}>
            <div style={{padding: '32px 34px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 99,
                    background: COLORS.danger,
                    boxShadow: `0 0 16px ${COLORS.danger}`,
                    opacity: 0.55 + 0.45 * Math.sin(frame / 8),
                  }}
                />
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: COLORS.ink}}>Claude Code</div>
                <div style={{flex: 1}} />
                <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 1.6, color: COLORS.dim}}>TOKEN BILL</div>
              </div>

              <div style={{height: 1, background: 'rgba(255,255,255,0.08)', margin: '24px 0 28px'}} />

              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: COLORS.dim}}>
                  {props.beforeLabel}
                </span>
                <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.danger}}>{props.beforeValue}</span>
              </div>
              <div style={{height: 34, borderRadius: 12, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', marginTop: 12}}>
                <div
                  style={{
                    height: '100%',
                    width: `${100 * grow}%`,
                    background: `linear-gradient(90deg, ${COLORS.danger}55, ${COLORS.danger})`,
                    boxShadow: `0 0 24px ${COLORS.danger}44`,
                  }}
                />
              </div>

              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 34}}>
                <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: COLORS.dim}}>
                  {props.afterLabel}
                </span>
                <span
                  style={{
                    fontFamily: FONT,
                    fontSize: 30,
                    fontWeight: 800,
                    color: COLORS.success,
                    opacity: 0.25 + cut * 0.75,
                  }}
                >
                  {props.afterValue}
                </span>
              </div>
              <div style={{position: 'relative', marginTop: 12}}>
                <div style={{height: 34, borderRadius: 12, background: 'rgba(255,255,255,0.06)', overflow: 'hidden'}}>
                  <div
                    style={{
                      height: '100%',
                      width: `${afterWidth}%`,
                      background: `linear-gradient(90deg, ${COLORS.success}55, ${COLORS.success})`,
                      boxShadow: `0 0 24px ${COLORS.success}44`,
                    }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    top: -8,
                    bottom: -8,
                    left: `${afterPct}%`,
                    width: 2,
                    background: 'rgba(244,244,245,0.7)',
                    boxShadow: `0 0 12px ${COLORS.success}`,
                    opacity: cut,
                  }}
                />
              </div>

              <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
                <div
                  style={{
                    padding: '11px 20px',
                    borderRadius: 999,
                    border: `1px solid rgba(74,222,128,0.34)`,
                    background: 'rgba(74,222,128,0.09)',
                    fontFamily: FONT,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: 2,
                    color: COLORS.success,
                    opacity: deltaIn,
                    transform: `scale(${0.86 + deltaIn * 0.14})`,
                  }}
                >
                  {props.cutLabel}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1270,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: deltaIn,
            transform: `translateY(${(1 - deltaIn) * 16}px)`,
          }}
        >
          <div
            style={{
              padding: '11px 18px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              fontFamily: FONT,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: COLORS.dim,
            }}
          >
            {props.badge}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
