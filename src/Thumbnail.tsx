import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from './components/Background';
import {GlassCard} from './components/GlassCard';
import {SparkleIcon} from './components/ui';
import {COLORS, FONT, FONT_MONO} from './theme';

const statCards = [
  {
    name: 'OPENCLAW',
    stars: '390K',
    tag: 'EKOSISTEM',
    detail: '26+ CHANNEL · HOST ACCESS',
    color: COLORS.amber,
    glow: 'rgba(251,191,36,0.2)',
  },
  {
    name: 'HERMES',
    stars: '260K',
    tag: 'BELAJAR',
    detail: 'MEMORY · SELF-SKILL',
    color: COLORS.glow,
    glow: 'rgba(103,232,249,0.22)',
  },
];

export const ExelynThumbnail: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
    <Background />

    <div style={{position: 'absolute', top: 96, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <SparkleIcon size={30} color={COLORS.glow} />
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, letterSpacing: 9, color: COLORS.ink}}>EXELYN</span>
    </div>

    <div style={{position: 'absolute', top: 196, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 7, color: COLORS.dim}}>
      AGENT AI 2026
    </div>

    <div style={{position: 'absolute', top: 258, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 144, fontWeight: 800, letterSpacing: -7, lineHeight: 0.98, color: COLORS.amber, textShadow: '0 0 70px rgba(251,191,36,0.18)'}}>
      OPENCLAW
    </div>

    <div style={{position: 'absolute', top: 410, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{width: 122, height: 76, borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.055)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, letterSpacing: 2, color: COLORS.ink, boxShadow: '0 18px 50px rgba(0,0,0,0.5)'}}>
        VS
      </div>
    </div>

    <div style={{position: 'absolute', top: 505, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 158, fontWeight: 800, letterSpacing: -8, lineHeight: 0.98, color: COLORS.glow, textShadow: '0 0 78px rgba(103,232,249,0.26)'}}>
      HERMES
    </div>

    <div style={{position: 'absolute', top: 674, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 800, letterSpacing: 17, color: COLORS.muted}}>
      AGENT
    </div>

    <div style={{position: 'absolute', top: 762, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 78, fontWeight: 800, letterSpacing: -2, lineHeight: 1.02, color: COLORS.ink}}>
      STARS <span style={{color: COLORS.amber}}>BUKAN</span>
    </div>
    <div style={{position: 'absolute', top: 852, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 118, fontWeight: 800, letterSpacing: -5, lineHeight: 1, color: COLORS.ink, textShadow: '0 0 58px rgba(103,232,249,0.36)'}}>
      JAWABAN
    </div>
    <div style={{position: 'absolute', top: 976, left: 366, width: 348, height: 3, borderRadius: 99, background: `linear-gradient(90deg, transparent, ${COLORS.glow}, transparent)`}} />

    {statCards.map((card, i) => (
      <GlassCard
        key={card.name}
        glow={card.color}
        intensity={0.22}
        style={{
          position: 'absolute',
          top: 1034,
          left: i === 0 ? 56 : 558,
          width: 466,
          height: 246,
          borderRadius: 28,
          borderColor: card.glow,
        }}
      >
        <div style={{padding: '22px 24px'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span style={{fontFamily: FONT, fontSize: 19, fontWeight: 800, letterSpacing: 2.5, color: card.color}}>{card.name}</span>
            <span style={{fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.5, color: COLORS.dim}}>0{i + 1}</span>
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 10}}>
            <span style={{fontFamily: FONT, fontSize: 78, fontWeight: 800, letterSpacing: -4, lineHeight: 1, color: COLORS.ink}}>{card.stars}</span>
            <span style={{fontFamily: FONT, fontSize: 14, fontWeight: 800, letterSpacing: 1.5, color: COLORS.dim}}>STARS</span>
          </div>
          <div style={{marginTop: 12, display: 'inline-flex', padding: '7px 10px', borderRadius: 999, border: `1px solid ${card.color}44`, background: `${card.color}12`, fontFamily: FONT, fontSize: 11, fontWeight: 800, letterSpacing: 1.5, color: card.color}}>
            {card.tag}
          </div>
          <div style={{marginTop: 13, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: 1, color: COLORS.dim}}>{card.detail}</div>
        </div>
      </GlassCard>
    ))}

    <div style={{position: 'absolute', top: 1350, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 28px', borderRadius: 999, border: '1px solid rgba(251,191,36,0.42)', background: 'rgba(251,191,36,0.09)', boxShadow: '0 0 60px rgba(251,191,36,0.1)'}}>
        <span style={{fontFamily: FONT_MONO, fontSize: 18, color: COLORS.amber}}>!</span>
        <span style={{fontFamily: FONT, fontSize: 27, fontWeight: 800, letterSpacing: 2.5, color: COLORS.ink}}>CEK 3 HAL SEBELUM PILIH</span>
      </div>
    </div>

    <div style={{position: 'absolute', top: 1478, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 700, letterSpacing: 5, color: COLORS.muted}}>
      TIPS AI • CODING PRAKTIS • LAPTOP &amp; HP
    </div>
  </AbsoluteFill>
);
