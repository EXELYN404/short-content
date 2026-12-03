import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {AnimatedTerminal, TerminalLine} from '../components/AnimatedTerminal';
import {BrowserWindow} from '../components/BrowserWindow';
import {CheckIcon, Kicker, Pill, SparkleIcon} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type SimulationProps = {
  appName: string;
  url: string;
  prompt: string;
  steps: string[];
};

const FARES = [
  {name: 'Garuda Indonesia', detail: '1 transit • 6j 10m', price: 'Rp 1.240.000'},
  {name: 'Citilink', detail: 'langsung • 2j 05m', price: 'Rp 980.000'},
  {name: 'Batik Air', detail: 'langsung • 1j 55m', price: 'Rp 875.000'},
];

const CalendarIcon: React.FC<{size?: number}> = ({size = 28}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect x="4" y="6" width="24" height="22" rx="5" stroke={COLORS.accent} strokeWidth="2.4" />
    <path d="M4 13h24M10 3v6M22 3v6" stroke={COLORS.accent} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="16" cy="21" r="2.4" fill={COLORS.accent} />
  </svg>
);

export const AgentSimulation: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as SimulationProps;
  const frame = useCurrentFrame();
  const promptCue = localCue(scene, 'prompt', 4);
  const browserCue = localCue(scene, 'browser', 90);
  const compareCue = localCue(scene, 'compare', 140);
  const calendarCue = localCue(scene, 'calendar', 210);
  const doneCue = localCue(scene, 'done', 260);

  const windowIn = usePop(0, {damping: 18, stiffness: 110});
  const typedCount = Math.max(0, Math.floor((frame - 6) / 2.2));
  const typed = props.prompt.slice(0, typedCount);
  const typingDone = typedCount >= props.prompt.length;
  const orbPulse = 0.6 + 0.4 * Math.sin(frame / 9);

  const lines: TerminalLine[] = props.steps.map((text, i) => {
    const starts = [browserCue, compareCue, calendarCue];
    const start = starts[i];
    const status: 'pending' | 'run' | 'done' =
      frame >= start + 22 ? 'done' : frame >= start ? 'run' : 'pending';
    return {text, startFrame: 0, status};
  });

  const hasResults = frame >= compareCue;
  const hasCalendar = frame >= calendarCue;
  const doneIn = interpolate(frame, [doneCue, doneCue + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 238, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.accent}>CONTOH NYATA</Kicker>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 278,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: FONT,
          fontSize: 58,
          fontWeight: 800,
          letterSpacing: -1.5,
          color: COLORS.ink,
        }}
      >
        SATU PERINTAH, SEMUA BERES
      </div>

      <div
        style={{
          position: 'absolute',
          top: 386,
          left: 80,
          width: 920,
          opacity: windowIn,
          transform: `translateY(${(1 - windowIn) * 34}px) scale(${0.97 + windowIn * 0.03})`,
        }}
      >
        <BrowserWindow url={props.url} appName={props.appName}>
          <div style={{padding: '22px 24px 26px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 15,
                  background: 'radial-gradient(circle at 35% 30%, rgba(125,211,252,0.9), rgba(56,189,248,0.18) 70%)',
                  boxShadow: `0 0 ${24 + orbPulse * 26}px rgba(56,189,248,0.5)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <SparkleIcon size={26} color="#04121c" />
              </div>
              <div>
                <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, color: COLORS.ink}}>AI Agent</div>
                <div style={{fontFamily: FONT, fontSize: 17, color: COLORS.success}}>● online • siap mengeksekusi</div>
              </div>
              <div style={{flex: 1}} />
              <Pill color={COLORS.dim} style={{fontSize: 15, padding: '7px 13px', letterSpacing: 1.5}}>
                0 KLIK MANUAL
              </Pill>
            </div>

            <div
              style={{
                marginTop: 20,
                height: 72,
                borderRadius: 18,
                border: `1px solid ${typingDone ? 'rgba(125,211,252,0.45)' : 'rgba(255,255,255,0.12)'}`,
                background: 'rgba(255,255,255,0.045)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '0 18px',
                boxShadow: typingDone ? '0 0 30px rgba(56,189,248,0.18)' : 'none',
              }}
            >
              <span style={{fontFamily: FONT, fontSize: 22, color: COLORS.accent, fontWeight: 800}}>&gt;</span>
              <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: COLORS.ink}}>
                {typed}
                {!typingDone ? (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 3,
                      height: 26,
                      marginLeft: 3,
                      verticalAlign: 'text-bottom',
                      background: COLORS.accent,
                    }}
                  />
                ) : null}
              </span>
              <div style={{flex: 1}} />
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: typingDone ? COLORS.accent : 'rgba(255,255,255,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${typingDone ? 1 : 0.92})`,
                }}
              >
                <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M6 16h18M17 8l8 8-8 8"
                    stroke={typingDone ? '#04121c' : COLORS.dim}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <AnimatedTerminal
              title="agent.log — live"
              lines={lines}
              fontSize={21}
              style={{marginTop: 18, background: 'rgba(4,6,10,0.55)'}}
            />

            <div
              style={{
                marginTop: 18,
                padding: '16px 18px',
                borderRadius: 18,
                border: `1px solid rgba(255,255,255,0.1)`,
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', marginBottom: 10}}>
                <span style={{fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: COLORS.dim}}>
                  HASIL PERBANDINGAN
                </span>
                <div style={{flex: 1}} />
                <span style={{fontFamily: FONT, fontSize: 16, color: hasResults ? COLORS.success : COLORS.dim}}>
                  {hasResults ? '3 maskapai' : 'mencari...'}
                </span>
              </div>
              {!hasResults
                ? [0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '8px 12px',
                        marginTop: 4,
                        opacity: 0.5 + 0.35 * Math.sin((frame + i * 8) / 7),
                      }}
                    >
                      <div style={{height: 14, width: 190, borderRadius: 7, background: 'rgba(255,255,255,0.09)'}} />
                      <div style={{height: 12, width: 150, borderRadius: 6, background: 'rgba(255,255,255,0.05)'}} />
                      <div style={{flex: 1}} />
                      <div style={{height: 14, width: 96, borderRadius: 7, background: 'rgba(255,255,255,0.08)'}} />
                    </div>
                  ))
                : null}
              {hasResults && FARES.map((fare, i) => {
                const cheapest = i === FARES.length - 1;
                const rowIn = interpolate(frame, [compareCue + i * 6, compareCue + i * 6 + 12], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={fare.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '8px 12px',
                      borderRadius: 10,
                      marginTop: 4,
                      background: cheapest ? 'rgba(52,211,153,0.09)' : 'transparent',
                      border: `1px solid ${cheapest ? 'rgba(52,211,153,0.28)' : 'transparent'}`,
                      opacity: rowIn,
                      transform: `translateX(${(1 - rowIn) * 18}px)`,
                    }}
                  >
                    <span style={{fontFamily: FONT, fontSize: 19, fontWeight: 600, color: cheapest ? '#ecfdf5' : COLORS.muted, width: 210}}>
                      {fare.name}
                    </span>
                    <span style={{fontFamily: FONT, fontSize: 16, color: COLORS.dim, flex: 1}}>{fare.detail}</span>
                    {cheapest ? (
                      <span
                        style={{
                          fontFamily: FONT,
                          fontSize: 13,
                          fontWeight: 800,
                          letterSpacing: 1,
                          color: COLORS.success,
                          border: '1px solid rgba(52,211,153,0.4)',
                          borderRadius: 999,
                          padding: '3px 9px',
                        }}
                      >
                        TERMURAH
                      </span>
                    ) : null}
                    <span style={{fontFamily: FONT, fontSize: 19, fontWeight: 700, color: cheapest ? COLORS.success : COLORS.muted}}>
                      {fare.price}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 18px',
                borderRadius: 16,
                border: `1px solid ${hasCalendar ? 'rgba(125,211,252,0.3)' : 'rgba(255,255,255,0.08)'}`,
                background: hasCalendar ? 'rgba(125,211,252,0.07)' : 'rgba(255,255,255,0.02)',
                opacity: hasCalendar ? 1 : 0.55,
                transform: `translateY(${hasCalendar ? 0 : 6}px)`,
              }}
            >
              <CalendarIcon size={30} />
              <div style={{flex: 1}}>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 20,
                    fontWeight: 700,
                    color: hasCalendar ? COLORS.ink : COLORS.dim,
                  }}
                >
                  {hasCalendar ? 'Tiket tersimpan ke Kalender' : 'Menunggu jadwal...'}
                </div>
                <div style={{fontFamily: FONT, fontSize: 16, color: hasCalendar ? COLORS.muted : COLORS.dim}}>
                  {hasCalendar ? '12 Feb 2027 • 08:00 • Batik Air' : 'otomatis setelah harga terbaik ditemukan'}
                </div>
              </div>
              {hasCalendar ? <CheckIcon size={26} /> : null}
            </div>
          </div>
        </BrowserWindow>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 1288,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: doneIn,
          transform: `translateY(${(1 - doneIn) * 18}px) scale(${0.96 + doneIn * 0.04})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 28px',
            borderRadius: 999,
            background: 'rgba(52,211,153,0.12)',
            border: '1px solid rgba(52,211,153,0.45)',
            boxShadow: '0 0 38px rgba(52,211,153,0.25)',
          }}
        >
          <CheckIcon size={24} />
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: '#ecfdf5'}}>
            SELESAI TANPA KLIK
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
