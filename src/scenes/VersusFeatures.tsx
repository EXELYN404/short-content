import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {AnimatedTerminal} from '../components/AnimatedTerminal';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {ChannelChip, enter} from '../components/VersusUI';
import {CheckIcon, Kicker} from '../components/ui';
import {localCue} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

type FeaturesProps = {
  kicker: string;
  title: string;
  subtitle: string;
  openclawTitle: string;
  openclawSub: string;
  channels: string[];
  hermesTitle: string;
  hermesSub: string;
  terminalTitle: string;
  terminalLines: string[];
  badge: string;
};

export const VersusFeatures: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as FeaturesProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const channelsCue = localCue(scene, 'channels', 0);
  const skillsCue = Math.min(localCue(scene, 'skills', 70), 70);
  const memoryCue = Math.min(localCue(scene, 'memory', 150), 110);
  const selfCue = Math.min(localCue(scene, 'selfskill', 220), 160);
  const leftIn = enter(frame, 0, fps);
  const rightIn = enter(frame, 18, fps);
  const badgeIn = spring({frame: frame - selfCue, fps, config: {damping: 17, stiffness: 130, mass: 0.7}});
  const pulse = interpolate(Math.sin(frame / 14), [-1, 1], [0.35, 0.9]);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.06, rotateX: 2, rotateY: -1},
        {at: channelsCue, x: -5, y: 6, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: selfCue, x: 4, y: -4, zoom: 1.02, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 138, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
            {props.kicker}
          </Kicker>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 186,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: -2,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div style={{position: 'absolute', top: 260, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: COLORS.muted}}>
          {props.subtitle}
        </div>

        <div style={{position: 'absolute', top: 345, left: 54, width: 470, opacity: leftIn, transform: `translateY(${(1 - leftIn) * 30}px)`}}>
          <GlassCard glow={COLORS.accent} intensity={0.17} style={{height: 900}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.openclawTitle}</div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim, marginTop: 7}}>{props.openclawSub}</div>

              <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 34}}>
                <div style={{fontFamily: FONT, fontSize: 104, fontWeight: 800, color: COLORS.ink, letterSpacing: -5}}>26+</div>
                <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.6, color: COLORS.dim}}>CHANNEL</div>
              </div>
              <div style={{fontFamily: FONT, fontSize: 17, color: COLORS.muted, lineHeight: 1.5, marginTop: 4}}>
                Satu agent, banyak pintu masuk.
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginTop: 32}}>
                {props.channels.map((channel, i) => (
                  <ChannelChip key={channel} label={channel} delay={channelsCue + 10 + i * 5} />
                ))}
              </div>

              <div style={{display: 'flex', gap: 10, alignItems: 'center', marginTop: 34, padding: '14px 15px', borderRadius: 13, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)'}}>
                <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.accent}}>REGISTRY</div>
                <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: COLORS.ink}}>RIBUAN SKILL</div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 345, right: 54, width: 470, opacity: rightIn, transform: `translateY(${(1 - rightIn) * 30}px)`}}>
          <GlassCard glow={COLORS.glow} intensity={0.2} style={{height: 900, borderColor: 'rgba(103,232,249,0.22)'}}>
            <div style={{padding: '28px 26px'}}>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: COLORS.ink}}>{props.hermesTitle}</div>
              <div style={{fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: COLORS.dim, marginTop: 7}}>{props.hermesSub}</div>

              <div style={{marginTop: 28}}>
                <AnimatedTerminal
                  title={props.terminalTitle}
                  prompt=""
                  typedText="$ hermes"
                  typingStartFrame={8}
                  framesPerChar={3}
                  lines={[
                    {text: props.terminalLines[1], startFrame: skillsCue, status: 'done'},
                    {text: props.terminalLines[2], startFrame: memoryCue, status: 'done'},
                    {text: props.terminalLines[3], startFrame: selfCue, status: 'done'},
                  ]}
                  style={{width: 418, borderColor: 'rgba(103,232,249,0.24)', background: 'rgba(4,8,14,0.82)'}}
                  fontSize={15}
                />
              </div>

              <div
                style={{
                  marginTop: 18,
                  padding: '15px 15px',
                  borderRadius: 14,
                  border: `1px solid rgba(103,232,249,${0.22 + pulse * 0.2})`,
                  background: `rgba(103,232,249,${0.05 + pulse * 0.03})`,
                  opacity: badgeIn,
                  transform: `translateY(${(1 - badgeIn) * 16}px)`,
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <div style={{width: 26, height: 26, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.34)'}}>
                    <CheckIcon size={15} />
                  </div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.ink}}>
                    ~/.hermes/skills/<span style={{color: COLORS.glow}}>weekly-ai-brief</span>
                  </div>
                </div>
                <div style={{fontFamily: FONT, fontSize: 12, color: COLORS.dim, marginTop: 9, lineHeight: 1.45}}>
                  Cara kerja disimpan. Besok nggak mulai dari nol.
                </div>
              </div>

              <div style={{marginTop: 20, fontFamily: FONT, fontSize: 14, color: COLORS.muted, lineHeight: 1.55}}>
                Memori bikin konteks nyambung. Skill bikin kerja berulang makin cepat.
              </div>
            </div>
          </GlassCard>
        </div>

        <div style={{position: 'absolute', top: 1320, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: badgeIn}}>
          <div style={{padding: '11px 18px', borderRadius: 999, border: '1px solid rgba(103,232,249,0.28)', background: 'rgba(103,232,249,0.07)', fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.5, color: COLORS.muted}}>
            {props.badge}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
