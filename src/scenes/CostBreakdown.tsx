import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {Kicker, Pill} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type CostBar = {
  label: string;
  percent: number;
  note: string;
  cue: string;
};

type BreakdownProps = {
  kicker: string;
  title: string;
  subtitle: string;
  bars: CostBar[];
  formulaLabel: string;
  formulaValue: string;
  footer: string;
};

const BAR_COLORS = [COLORS.danger, COLORS.amber, COLORS.accent];

const BreakdownBar: React.FC<{bar: CostBar; start: number; color: string}> = ({bar, start, color}) => {
  const frame = useCurrentFrame();
  const pop = usePop(start, {damping: 16, stiffness: 150});
  const width = interpolate(frame, [start, start + 30], [0, bar.percent], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{opacity: 0.32 + pop * 0.68, transform: `translateY(${(1 - pop) * 18}px)`}}>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
        <span style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, color: COLORS.ink}}>{bar.label}</span>
        <span style={{fontFamily: FONT, fontSize: 33, fontWeight: 800, color}}>{bar.percent}%</span>
      </div>
      <div style={{height: 14, borderRadius: 99, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', marginTop: 10}}>
        <div
          style={{
            height: '100%',
            width: `${width}%`,
            borderRadius: 99,
            background: `linear-gradient(90deg, ${color}55, ${color})`,
            boxShadow: `0 0 20px ${color}44`,
          }}
        />
      </div>
      <div style={{fontFamily: FONT, fontSize: 16, color: COLORS.dim, marginTop: 9}}>{bar.note}</div>
    </div>
  );
};

export const CostBreakdown: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as BreakdownProps;
  const frame = useCurrentFrame();
  const formulaStart = localCue(scene, 'formula', 200);
  const cardIn = usePop(0, {damping: 18, stiffness: 100});
  const formulaIn = usePop(20, {damping: 14, stiffness: 160});
  const pulse = 0.55 + 0.45 * Math.sin(frame / 9);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.07, rotateX: 2, rotateY: -1},
        {at: 0, x: 0, y: 0, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: formulaStart, x: 0, y: -4, zoom: 1.04, rotateX: 1, rotateY: 0},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.amber} style={{fontSize: 20, letterSpacing: 6}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 242,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 58,
            fontWeight: 800,
            letterSpacing: -2.4,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 322,
            left: 60,
            right: 60,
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
            top: 410,
            left: 80,
            width: 920,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 34}px)`,
          }}
        >
          <GlassCard glow={COLORS.amber} intensity={0.12} style={{height: 520, borderColor: 'rgba(251,191,36,0.16)'}}>
            <div style={{padding: '40px 38px', display: 'flex', flexDirection: 'column', gap: 40}}>
              {props.bars.map((bar, i) => (
                <BreakdownBar
                  key={bar.label}
                  bar={bar}
                  start={localCue(scene, bar.cue, 24 + i * 34)}
                  color={BAR_COLORS[i % BAR_COLORS.length]}
                />
              ))}
            </div>
          </GlassCard>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 980,
            left: 80,
            width: 920,
            opacity: formulaIn,
            transform: `translateY(${(1 - formulaIn) * 22}px)`,
          }}
        >
          <div
            style={{
              padding: '22px 26px',
              borderRadius: 22,
              border: '1px solid rgba(103,232,249,0.22)',
              background: 'rgba(103,232,249,0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div style={{flex: 1}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 1.6, color: COLORS.dim}}>
                RUMUS BIAYANYA
              </div>
              <div style={{fontFamily: FONT, fontSize: 29, fontWeight: 800, color: COLORS.ink, marginTop: 8}}>
                {props.formulaLabel}
                <span
                  style={{
                    color: COLORS.glow,
                    padding: '0 12px',
                    textShadow: `0 0 ${18 + pulse * 22}px rgba(103,232,249,0.45)`,
                  }}
                >
                  ×
                </span>
                {props.formulaValue}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1130,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: formulaIn,
          }}
        >
          <Pill color={COLORS.dim} style={{fontSize: 12, padding: '8px 14px', letterSpacing: 1.6}}>
            {props.footer}
          </Pill>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
