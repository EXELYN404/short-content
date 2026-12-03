import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {CheckRow, enter} from '../components/VersusUI';
import {Kicker, SparkleIcon} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type PositionProps = {
  kicker: string;
  title: string;
  subtitle: string;
  leftTitle: string;
  leftSub: string;
  leftItems: string[];
  rightTitle: string;
  rightSub: string;
  rightItems: string[];
};

const Node: React.FC<{label: string; top: number; left: number; color: string; delay: number}> = ({
  label,
  top,
  left,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 17, stiffness: 150, mass: 0.6}});
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        padding: '10px 13px',
        borderRadius: 11,
        border: `1px solid ${color}44`,
        background: `${color}10`,
        fontFamily: FONT_MONO,
        fontSize: 12,
        color: COLORS.ink,
        opacity: pop,
        transform: `scale(${0.8 + pop * 0.2})`,
      }}
    >
      {label}
    </div>
  );
};

const LoopStep: React.FC<{label: string; body: string; delay: number; color: string}> = ({label, body, delay, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 16, stiffness: 150, mass: 0.65}});
  return (
    <div
      style={{
        padding: '16px 16px',
        borderRadius: 16,
        border: `1px solid ${color}3a`,
        background: `${color}0d`,
        opacity: pop,
        transform: `translateY(${(1 - pop) * 16}px)`,
      }}
    >
      <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 800, letterSpacing: 1.2, color}}>{label}</div>
      <div style={{fontFamily: FONT_MONO, fontSize: 13, color: COLORS.muted, marginTop: 7, lineHeight: 1.45}}>{body}</div>
    </div>
  );
};

export const VersusPosition: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as PositionProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const splitCue = localCue(scene, 'split', 0);
  const ecoCue = Math.min(localCue(scene, 'ecosystem', 70), 70);
  const learnCue = Math.min(localCue(scene, 'learn', 150), 70);
  const leftIn = enter(frame, 0, fps);
  const rightIn = enter(frame, 20, fps);
  const pulse = interpolate(Math.sin(frame / 16), [-1, 1], [0.35, 0.85]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateX: 2, rotateY: -1},
        {at: ecoCue, x: -4, y: 4, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: learnCue, x: 5, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 140, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 190,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 58,
            fontWeight: 800,
            letterSpacing: -2.2,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div style={{position: 'absolute', top: 270, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: COLORS.muted}}>
          {props.subtitle}
        </div>

        <div style={{position: 'absolute', top: 365, left: 54, width: 470, opacity: leftIn, transform: `translateY(${(1 - leftIn) * 30}px)`}}>
          <GlassCard glow={COLORS.accent} intensity={0.18} style={{height: 820}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div>
                  <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.leftTitle}</div>
                  <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim, marginTop: 7}}>{props.leftSub}</div>
                </div>
                <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.accent}}>01</div>
              </div>

              <div style={{position: 'relative', height: 430, marginTop: 24}}>
                <div style={{position: 'absolute', left: 125, top: 150, width: 160, height: 160, borderRadius: 99, border: `1px solid ${COLORS.accent}55`, background: `${COLORS.accent}0d`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 44px ${COLORS.accent}22`}}>
                  <div style={{textAlign: 'center'}}>
                    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: COLORS.ink}}>26+</div>
                    <div style={{fontFamily: FONT, fontSize: 9, fontWeight: 800, letterSpacing: 1.2, color: COLORS.dim, marginTop: 5}}>CHANNELS</div>
                  </div>
                </div>
                <Node label="WhatsApp" top={22} left={4} color={COLORS.accent} delay={ecoCue + 8} />
                <Node label="Telegram" top={20} left={286} color={COLORS.accent} delay={ecoCue + 16} />
                <Node label="Slack" top={362} left={2} color={COLORS.accent} delay={ecoCue + 24} />
                <Node label="iMessage" top={365} left={275} color={COLORS.accent} delay={ecoCue + 32} />
                <div style={{position: 'absolute', left: 72, top: 92, width: 180, height: 1, background: `linear-gradient(90deg, ${COLORS.accent}66, transparent)`}} />
                <div style={{position: 'absolute', left: 226, top: 92, width: 180, height: 1, background: `linear-gradient(90deg, transparent, ${COLORS.accent}66)`}} />
                <div style={{position: 'absolute', left: 72, top: 338, width: 180, height: 1, background: `linear-gradient(90deg, ${COLORS.accent}66, transparent)`}} />
                <div style={{position: 'absolute', left: 226, top: 338, width: 180, height: 1, background: `linear-gradient(90deg, transparent, ${COLORS.accent}66)`}} />
              </div>

              <div style={{display: 'grid', gap: 12, marginTop: 4}}>
                {props.leftItems.map((item, i) => (
                  <CheckRow key={item} text={item} delay={ecoCue + 22 + i * 8} color={COLORS.accent} />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 365, right: 54, width: 470, opacity: rightIn, transform: `translateY(${(1 - rightIn) * 30}px)`}}>
          <GlassCard glow={COLORS.glow} intensity={0.2} style={{height: 820, borderColor: 'rgba(103,232,249,0.2)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div>
                  <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.rightTitle}</div>
                  <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim, marginTop: 7}}>{props.rightSub}</div>
                </div>
                <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.glow}}>02</div>
              </div>

              <div style={{position: 'relative', height: 430, marginTop: 24, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8}}>
                <LoopStep label="TASK" body="agent menyelesaikan kerja" delay={learnCue + 10} color={COLORS.glow} />
                <div style={{alignSelf: 'center', color: COLORS.glow, fontSize: 24, opacity: pulse}}>↓</div>
                <LoopStep label="SKILL" body="cara kerja disimpan" delay={learnCue + 28} color={COLORS.glow} />
                <div style={{alignSelf: 'center', color: COLORS.glow, fontSize: 24, opacity: pulse}}>↓</div>
                <LoopStep label="MEMORY" body="konteks dipakai lagi" delay={learnCue + 46} color={COLORS.glow} />
              </div>

              <div style={{display: 'grid', gap: 12, marginTop: 4}}>
                {props.rightItems.map((item, i) => (
                  <CheckRow key={item} text={item} delay={learnCue + 60 + i * 8} color={COLORS.glow} />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 1260, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim}}>
            <SparkleIcon size={15} color={COLORS.glow} />
            DUA FILOSOFI • SATU PILIHAN
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
