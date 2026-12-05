import React from 'react';
import {FONT, FONT_BODY, FONT_MONO} from '../theme';

type PortfolioLiquidPreviewProps = {
  scrollY?: number;
  scale?: number;
  style?: React.CSSProperties;
};

const PAGE_W = 1000;
const PAGE_H = 1700;

const glass: React.CSSProperties = {
  background: 'rgba(255,255,255,0.045)',
  border: '1px solid rgba(255,255,255,0.12)',
  backdropFilter: 'blur(26px)',
  WebkitBackdropFilter: 'blur(26px)',
  boxShadow: '0 30px 80px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.1)',
};

const projects = [
  ['NIMBUS', 'AI workspace for operations teams', 'PRODUCT DESIGN · 2026', 'linear-gradient(145deg,#0d2428,#071114 70%)', '#67e8f9'],
  ['SAGARA', 'Travel planning, without the tabs', 'MOBILE · 2025', 'linear-gradient(145deg,#141b2a,#080b10 70%)', '#fbbf24'],
  ['KIOS', 'Commerce tools for small studios', 'BRAND + WEB · 2025', 'linear-gradient(145deg,#251a16,#0d0908 70%)', '#f59e0b'],
];

export const PortfolioLiquidPreview: React.FC<PortfolioLiquidPreviewProps> = ({
  scrollY = 0,
  scale = 0.9,
  style,
}) => (
  <div style={{width: PAGE_W * scale, height: PAGE_H * scale, overflow: 'hidden', ...style}}>
    <div
      style={{
        width: PAGE_W,
        height: PAGE_H,
        transform: `translateY(${scrollY}px) scale(${scale})`,
        transformOrigin: 'top left',
        background: '#050608',
        color: '#f4f4f5',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: FONT_BODY,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(520px 420px at 82% 8%, rgba(103,232,249,0.18), transparent 68%), radial-gradient(520px 440px at 8% 55%, rgba(251,191,36,0.08), transparent 70%), radial-gradient(680px 520px at 68% 94%, rgba(103,232,249,0.08), transparent 72%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(circle at 50% 38%, black, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 38%, black, transparent 76%)',
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -140,
          top: 238,
          width: 420,
          height: 420,
          borderRadius: '48% 52% 57% 43%',
          filter: 'blur(2px)',
          background: 'linear-gradient(145deg, rgba(103,232,249,0.13), rgba(255,255,255,0.015))',
          border: '1px solid rgba(255,255,255,0.08)',
          transform: 'rotate(-18deg)',
        }}
      />

      <div style={{position: 'relative', padding: '0 52px'}}>
        <div
          style={{
            height: 94,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.09)',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div
              style={{
                width: 31,
                height: 31,
                borderRadius: 11,
                background: 'linear-gradient(145deg,#a5f3fc,#0e7490 58%,#083344)',
                boxShadow: '0 0 30px rgba(103,232,249,0.24), inset 0 1px 0 rgba(255,255,255,0.5)',
              }}
            />
            <div>
              <div style={{fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: -0.3}}>RAKA ADITYA</div>
              <div style={{fontFamily: FONT_MONO, fontSize: 8, letterSpacing: 1.7, color: 'rgba(255,255,255,0.42)', marginTop: 3}}>
                PRODUCT DESIGNER
              </div>
            </div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, fontSize: 11, color: 'rgba(255,255,255,0.62)'}}>
            <span>Work</span>
            <span>About</span>
            <span>Contact</span>
            <span
              style={{
                padding: '9px 13px',
                borderRadius: 999,
                border: '1px solid rgba(103,232,249,0.3)',
                background: 'rgba(103,232,249,0.08)',
                color: '#a5f3fc',
                fontFamily: FONT_MONO,
                fontSize: 9,
              }}
            >
              ● OPEN FOR Q1
            </span>
          </div>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: '1.02fr .98fr', gap: 42, padding: '62px 0 54px', alignItems: 'center'}}>
          <div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, color: '#67e8f9', fontFamily: FONT_MONO, fontSize: 10, letterSpacing: 2.3, marginBottom: 24}}>
              <span style={{width: 26, height: 1, background: '#67e8f9', opacity: 0.7}} />
              PORTFOLIO 2026
            </div>
            <div style={{fontFamily: FONT, fontSize: 62, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3}}>
              Ruang digital yang terasa <span style={{color: '#a5f3fc', fontStyle: 'italic'}}>hidup.</span>
            </div>
            <div style={{fontSize: 14, lineHeight: 1.75, color: 'rgba(255,255,255,0.58)', maxWidth: 380, marginTop: 24}}>
              Saya bantu founder mengubah ide rumit jadi produk yang jelas, cepat, dan terasa premium — dari riset sampai ship.
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 11, marginTop: 30}}>
              <div style={{padding: '13px 19px', borderRadius: 999, background: '#f4f4f5', color: '#09090b', fontSize: 11, fontWeight: 700}}>
                Lihat karya <span style={{fontFamily: FONT_MONO}}>↘</span>
              </div>
              <div style={{padding: '13px 19px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.035)', fontSize: 11}}>
                Tentang saya
              </div>
            </div>
            <div style={{display: 'flex', gap: 22, marginTop: 44, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: 1.4, color: 'rgba(255,255,255,0.36)'}}>
              <span>08 TAHUN</span>
              <span>24 PRODUK</span>
              <span>JAKARTA / REMOTE</span>
            </div>
          </div>

          <div
            style={{
              ...glass,
              height: 430,
              borderRadius: 30,
              padding: 20,
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(145deg, rgba(255,255,255,0.09), rgba(255,255,255,0.025))',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 9, letterSpacing: 1.4, color: 'rgba(255,255,255,0.48)'}}>
              <span>SELECTED WORK</span>
              <span>01 / 03</span>
            </div>
            <div style={{position: 'absolute', left: 92, top: 92, width: 270, height: 270, borderRadius: '50%', border: '1px solid rgba(103,232,249,0.28)', boxShadow: '0 0 90px rgba(103,232,249,0.18)'}} />
            <div style={{position: 'absolute', left: 150, top: 150, width: 154, height: 154, borderRadius: '50%', background: 'radial-gradient(circle at 34% 26%, #d9fbff, #67e8f9 32%, #0e7490 68%, #083344)', filter: 'blur(1px)', boxShadow: '0 0 80px rgba(103,232,249,0.36)'}} />
            <div style={{position: 'absolute', left: 44, right: 44, bottom: 26, ...glass, borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div>
                <div style={{fontFamily: FONT_MONO, fontSize: 9, letterSpacing: 1.5, color: '#67e8f9'}}>AURORA FINANCE</div>
                <div style={{fontSize: 13, fontWeight: 600, marginTop: 4}}>Onboarding, simplified.</div>
              </div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#a5f3fc'}}>3.2×</div>
            </div>
          </div>
        </div>

        <div style={{borderTop: '1px solid rgba(255,255,255,0.09)', padding: '42px 0 48px'}}>
          <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24}}>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 9, letterSpacing: 2.2, color: 'rgba(255,255,255,0.36)', marginBottom: 9}}>SELECTED WORK / 03</div>
              <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, letterSpacing: -1.5}}>Kerja yang berbicara.</div>
            </div>
            <div style={{fontFamily: FONT_MONO, fontSize: 9, color: 'rgba(255,255,255,0.34)'}}>2024 — 2026</div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12}}>
            {projects.map(([name, body, meta, bg, accent], i) => (
              <div key={name} style={{...glass, borderRadius: 20, padding: 12, background: 'rgba(255,255,255,0.03)'}}>
                <div style={{height: 154, borderRadius: 14, background: bg, position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)'}}>
                  <div style={{position: 'absolute', left: 22, top: 22, width: 74, height: 74, borderRadius: '50%', border: `1px solid ${accent}55`, boxShadow: `0 0 34px ${accent}22`}} />
                  <div style={{position: 'absolute', right: 18, bottom: 18, width: 54, height: 54, borderRadius: 16, background: `linear-gradient(145deg,${accent}66,transparent)`, border: `1px solid ${accent}33`}} />
                  <div style={{position: 'absolute', left: 16, bottom: 14, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: 1.4, color: accent}}>0{i + 1}</div>
                </div>
                <div style={{padding: '12px 4px 3px'}}>
                  <div style={{fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: -0.3}}>{name}</div>
                  <div style={{fontSize: 10, lineHeight: 1.5, color: 'rgba(255,255,255,0.48)', marginTop: 4, minHeight: 30}}>{body}</div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 8, letterSpacing: 1.1, color: 'rgba(255,255,255,0.3)', marginTop: 10}}>{meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{borderTop: '1px solid rgba(255,255,255,0.09)', padding: '40px 0 36px', display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 42, alignItems: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 28, lineHeight: 1.22, letterSpacing: -1, color: 'rgba(255,255,255,0.88)'}}>
            “Raka membuat hal rumit terasa <span style={{color: '#a5f3fc'}}>sederhana</span>. Tim kami ship lebih cepat.”
          </div>
          <div style={{...glass, borderRadius: 18, padding: 20}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 8, letterSpacing: 1.5, color: 'rgba(255,255,255,0.36)'}}>LET&apos;S BUILD SOMETHING</div>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, marginTop: 8}}>Punya ide? Cerita dulu.</div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18}}>
              <span style={{fontFamily: FONT_MONO, fontSize: 10, color: '#a5f3fc'}}>halo@raka.design</span>
              <span style={{fontFamily: FONT_MONO, fontSize: 10, color: 'rgba(255,255,255,0.4)'}}>+62 812 0000 0000</span>
            </div>
          </div>
        </div>

        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 0 30px', borderTop: '1px solid rgba(255,255,255,0.08)', fontFamily: FONT_MONO, fontSize: 8, letterSpacing: 1.3, color: 'rgba(255,255,255,0.3)'}}>
          <span>© 2026 RAKA ADITYA</span>
          <span>DARK LIQUID GLASS · BUILT WITH EXELYN AI</span>
        </div>
      </div>
    </div>
  </div>
);
