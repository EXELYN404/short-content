import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {CheckRow, enter} from '../components/VersusUI';
import {Kicker} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type VerdictProps = {
  kicker: string;
  title: string;
  subtitle: string;
  leftTitle: string;
  leftPick: string;
  leftItems: string[];
  rightTitle: string;
  rightPick: string;
  rightItems: string[];
  footer: string;
};

const Pick: React.FC<{children: string; delay: number; color: string}> = ({children, delay, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 190, mass: 0.55}});
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: 62,
        fontWeight: 800,
        letterSpacing: -3,
        color,
        lineHeight: 1,
        opacity: pop,
        transform: `translateY(${(1 - pop) * 22}px) scale(${0.92 + pop * 0.08})`,
      }}
    >
      {children}
    </div>
  );
};

export const VersusVerdict: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as VerdictProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chatCue = localCue(scene, 'chat', 0);
  const openclawCue = Math.min(localCue(scene, 'openclaw', 55), 45);
  const workflowCue = localCue(scene, 'workflow', 120);
  const hermesCue = Math.min(localCue(scene, 'hermes', 175), 90);
  const leftIn = enter(frame, 0, fps);
  const rightIn = enter(frame, 18, fps);
  const footerIn = spring({frame: frame - hermesCue - 20, fps, config: {damping: 17, stiffness: 120, mass: 0.8}});
  const pulse = interpolate(Math.sin(frame / 18), [-1, 1], [0.35, 0.8]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.05, rotateX: 2, rotateY: -1},
        {at: chatCue, x: -4, y: 6, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: workflowCue, x: 4, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 140, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.success} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 58, fontWeight: 800, letterSpacing: -2.2, color: COLORS.ink}}>
          {props.title}
        </div>
        <div style={{position: 'absolute', top: 270, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: COLORS.muted}}>
          {props.subtitle}
        </div>

        <div style={{position: 'absolute', top: 365, left: 54, width: 470, opacity: leftIn, transform: `translateY(${(1 - leftIn) * 30}px)`}}>
          <GlassCard glow={COLORS.accent} intensity={0.18} style={{height: 820}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 13, fontWeight: 800, letterSpacing: 1.5, color: COLORS.dim, lineHeight: 1.4}}>{props.leftTitle}</div>
              <div style={{marginTop: 18}}>
                <Pick delay={openclawCue} color={COLORS.ink}>{props.leftPick}</Pick>
              </div>
              <div style={{height: 1, background: 'rgba(255,255,255,0.1)', margin: '26px 0'}} />
              <div style={{display: 'grid', gap: 18}}>
                {props.leftItems.map((item, i) => (
                  <CheckRow key={item} text={item} delay={openclawCue + 10 + i * 10} color={COLORS.accent} />
                ))}
              </div>
              <div style={{marginTop: 40, padding: '14px 15px', borderRadius: 13, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', fontFamily: FONT, fontSize: 13, color: COLORS.muted, lineHeight: 1.5}}>
                Pilih ini kalau agent harus nyambung ke banyak aplikasi.
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 365, right: 54, width: 470, opacity: rightIn, transform: `translateY(${(1 - rightIn) * 30}px)`}}>
          <GlassCard glow={COLORS.glow} intensity={0.2} style={{height: 820, borderColor: 'rgba(103,232,249,0.24)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 13, fontWeight: 800, letterSpacing: 1.5, color: COLORS.dim, lineHeight: 1.4}}>{props.rightTitle}</div>
              <div style={{marginTop: 18}}>
                <Pick delay={hermesCue} color={COLORS.glow}>{props.rightPick}</Pick>
              </div>
              <div style={{height: 1, background: 'rgba(103,232,249,0.18)', margin: '26px 0'}} />
              <div style={{display: 'grid', gap: 18}}>
                {props.rightItems.map((item, i) => (
                  <CheckRow key={item} text={item} delay={hermesCue + 10 + i * 10} color={COLORS.glow} />
                ))}
              </div>
              <div style={{marginTop: 40, padding: '14px 15px', borderRadius: 13, border: '1px solid rgba(103,232,249,0.18)', background: 'rgba(103,232,249,0.045)', fontFamily: FONT, fontSize: 13, color: COLORS.muted, lineHeight: 1.5}}>
                Pilih ini kalau kamu punya workflow yang diulang tiap minggu.
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 1240, left: 54, width: 972, display: 'flex', gap: 9, opacity: footerIn}}>
          {['01  Tulis workflow', '02  Cek akses', '03  Baru pilih'].map((item) => (
            <div key={item} style={{flex: 1, padding: '12px 12px', borderRadius: 11, border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.025)', fontFamily: FONT, fontSize: 11, fontWeight: 700, color: COLORS.muted, textAlign: 'center'}}>
              {item}
            </div>
          ))}
        </div>

        <div style={{position: 'absolute', top: 1350, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: footerIn, transform: `translateY(${(1 - footerIn) * 18}px)`}}>
          <div style={{padding: '13px 22px', borderRadius: 999, border: `1px solid rgba(103,232,249,${0.2 + pulse * 0.15})`, background: 'rgba(103,232,249,0.06)', fontFamily: FONT, fontSize: 13, fontWeight: 900, letterSpacing: 2.4, color: COLORS.ink}}>
            {props.footer}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
