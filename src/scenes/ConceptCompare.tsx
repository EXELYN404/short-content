import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {GlassCard} from '../components/GlassCard';
import {ArrowIcon, CheckIcon, Kicker, Pill, SparkleIcon, TypingDots, XIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type ConceptProps = {
  kicker: string;
  title: string;
  chatbotTitle: string;
  chatbotLine: string;
  agentTitle: string;
  agentLine: string;
  flow: string[];
};

const FlowChip: React.FC<{label: string; start: number; index: number}> = ({label, start, index}) => {
  const pop = usePop(start, {damping: 15, stiffness: 180});
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin((frame - start) / 8);

  return (
    <div
      style={{
        width: 150,
        height: 78,
        borderRadius: 20,
        border: `1px solid rgba(125,211,252,${0.18 + pop * 0.42})`,
        background: `linear-gradient(160deg, rgba(125,211,252,${0.04 + pop * 0.16}), rgba(255,255,255,0.02))`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        opacity: 0.22 + pop * 0.78,
        transform: `translateY(${(1 - pop) * 26}px) scale(${0.9 + pop * 0.1})`,
        boxShadow: pop > 0.7 ? `0 0 ${18 + pulse * 18}px rgba(56,189,248,0.22)` : 'none',
      }}
    >
      <div style={{fontFamily: FONT, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: COLORS.dim}}>
        STEP {index + 1}
      </div>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 0.5, color: COLORS.ink}}>{label}</div>
    </div>
  );
};

export const ConceptCompare: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as ConceptProps;
  const frame = useCurrentFrame();
  const chatbotIn = usePop(6);
  const agentIn = usePop(localCue(scene, 'agent', 40), {damping: 16, stiffness: 120});
  const chatbotCue = localCue(scene, 'chatbot', 20);
  const agentCue = localCue(scene, 'agent', 40);
  const planCue = localCue(scene, 'plan', 90);
  const executeCue = localCue(scene, 'execute', 130);
  const finishCue = localCue(scene, 'finish', 170);
  const chipCues = [agentCue, planCue, executeCue, finishCue];

  const flowProgress = interpolate(frame, [agentCue, finishCue + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outcomeIn = interpolate(frame, [executeCue + 10, executeCue + 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 264, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.dim}>{props.kicker}</Kicker>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 306,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: FONT,
          fontSize: 104,
          fontWeight: 800,
          letterSpacing: -4,
          color: COLORS.ink,
        }}
      >
        {props.title}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 120,
          width: 840,
          opacity: chatbotIn * 0.82,
          transform: `translateY(${(1 - chatbotIn) * 20}px)`,
        }}
      >
        <GlassCard intensity={0.05} style={{height: 246}}>
          <div style={{padding: '24px 30px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.05)',
                  border: `1px solid ${COLORS.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <XIcon size={22} color={COLORS.danger} />
              </div>
              <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.muted, letterSpacing: 1}}>
                {props.chatbotTitle}
              </div>
              <div style={{flex: 1}} />
              <Pill color={COLORS.dim} style={{fontSize: 15, padding: '7px 13px', letterSpacing: 2}}>
                HANYA TEKS
              </Pill>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: 20,
                padding: '14px 18px',
                borderRadius: 14,
                background: 'rgba(255,255,255,0.04)',
                border: `1px solid ${COLORS.border}`,
                fontFamily: FONT,
                fontSize: 21,
                color: COLORS.dim,
              }}
            >
              <span>Kamu:</span>
              <span style={{color: COLORS.muted}}>Rekomendasi tiket?</span>
              <div style={{flex: 1}} />
              <TypingDots frame={frame} color={COLORS.dim} />
            </div>

            <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 10}}>
              <div
                style={{
                  padding: '12px 18px',
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${COLORS.border}`,
                  fontFamily: FONT,
                  fontSize: 21,
                  color: COLORS.dim,
                  opacity: frame > chatbotCue ? 1 : 0.25,
                }}
              >
                {props.chatbotLine}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 752,
          left: 120,
          width: 840,
          opacity: agentIn,
          transform: `translateY(${(1 - agentIn) * 30}px)`,
        }}
      >
        <GlassCard glow={COLORS.accent} intensity={0.24} style={{height: 470, borderColor: 'rgba(125,211,252,0.36)'}}>
          <div style={{padding: '26px 30px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: 'rgba(125,211,252,0.16)',
                  border: '1px solid rgba(125,211,252,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <SparkleIcon size={28} />
              </div>
              <div>
                <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: COLORS.ink, letterSpacing: 1}}>
                  {props.agentTitle}
                </div>
                <div style={{fontFamily: FONT, fontSize: 18, color: COLORS.muted}}>{props.agentLine}</div>
              </div>
              <div style={{flex: 1}} />
              <Pill active color={COLORS.success} style={{fontSize: 15, padding: '7px 13px', letterSpacing: 2}}>
                ONLINE
              </Pill>
            </div>

            <div style={{position: 'relative', marginTop: 28, height: 96}}>
              <div
                style={{
                  position: 'absolute',
                  top: 39,
                  left: 75,
                  height: 2,
                  width: 600,
                  background: 'rgba(255,255,255,0.08)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 39,
                  left: 75,
                  height: 2,
                  width: 600 * flowProgress,
                  background: `linear-gradient(90deg, ${COLORS.accentDeep}, ${COLORS.accent})`,
                  boxShadow: `0 0 14px ${COLORS.accent}`,
                }}
              />
              <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 14}}>
                {props.flow.map((label, i) => (
                  <React.Fragment key={label}>
                    <FlowChip label={label} start={chipCues[i]} index={i} />
                    {i < props.flow.length - 1 ? (
                      <div style={{width: 18, display: 'flex', justifyContent: 'center', flexShrink: 0}}>
                        {frame >= chipCues[i + 1] - 4 ? <ArrowIcon size={18} color={COLORS.accent} /> : null}
                      </div>
                    ) : null}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: 22,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '15px 18px',
                borderRadius: 16,
                background: outcomeIn > 0.5 ? 'rgba(52,211,153,0.07)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${outcomeIn > 0.5 ? 'rgba(52,211,153,0.22)' : 'rgba(255,255,255,0.08)'}`,
                opacity: 0.6 + outcomeIn * 0.4,
                transform: `translateY(${(1 - outcomeIn) * 12}px)`,
              }}
            >
              {outcomeIn > 0.5 ? (
                <>
                  <CheckIcon size={26} />
                  <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: 'rgba(236,253,245,0.9)', flex: 1}}>
                    Tiket termurah ditemukan & dijadwalkan otomatis
                  </span>
                  <Pill active color={COLORS.success} style={{fontSize: 14, padding: '6px 11px', letterSpacing: 1.5}}>
                    0 KLIK
                  </Pill>
                </>
              ) : (
                <>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 99,
                      border: '2.5px solid rgba(125,211,252,0.22)',
                      borderTopColor: COLORS.accent,
                      transform: `rotate(${frame * 9}deg)`,
                    }}
                  />
                  <span style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: COLORS.dim, flex: 1}}>
                    Menunggu eksekusi otomatis...
                  </span>
                </>
              )}
            </div>

            <div style={{display: 'flex', gap: 12, marginTop: 16}}>
              <Pill color={COLORS.dim} style={{fontSize: 16, padding: '9px 15px', letterSpacing: 1.5}}>
                1 PERINTAH
              </Pill>
              <Pill color={COLORS.dim} style={{fontSize: 16, padding: '9px 15px', letterSpacing: 1.5}}>
                4 LANGKAH OTOMATIS
              </Pill>
              <div style={{flex: 1}} />
              <span style={{fontFamily: FONT, fontSize: 18, color: COLORS.dim, alignSelf: 'center'}}>
                tanpa klik satu per satu
              </span>
            </div>
          </div>
        </GlassCard>
      </div>
    </AbsoluteFill>
  );
};
