import React from 'react';
import {Img, staticFile} from 'remotion';
import {FONT_BODY, FONT_MONO} from '../theme';
import {Cursor, SparkleIcon} from './ui';

type CursorState = {x: number; y: number; visible?: boolean; pressed?: boolean; label?: string};
export type BriefEntry = [string, string];

type LiveExelynUIProps = {
  mode?: 'prompt' | 'brief';
  typedChars?: number;
  briefProgress?: number;
  briefScroll?: number;
  cursor?: CursorState;
  sparklePulse?: number;
  offsetX?: number;
  offsetY?: number;
  width?: number;
  height?: number;
  scale?: number;
  style?: React.CSSProperties;
  promptText?: string;
  brief?: BriefEntry[];
  activeTitle?: string;
};

const UI_W = 1440;
const UI_H = 1000;
const SIDEBAR = 290;
const COMPOSER_W = 760;
const COMPOSER_LEFT = (UI_W - SIDEBAR - COMPOSER_W) / 2 + SIDEBAR;
const COMPOSER_TOP = 510;

const BRIEF_PROMPT = 'buatkan landing page untuk jasa desain interior yang bersih dan premium';

const BRIEF: BriefEntry[] = [
  ['h', '## Tujuan'],
  ['p', 'Landing page premium untuk Ruang Teduh, studio desain interior yang menjual ruang tinggal hangat, rapi, dan personal.'],
  ['h', '## Audiens'],
  ['p', 'Pemilik rumah dan apartemen usia 28–45 di Jakarta yang menghargai detail, tidak ingin renovasi berlarut-larut, dan butuh satu tim yang bisa dipercaya dari konsep sampai furnitur.'],
  ['h', '## Arah desain'],
  ['li', 'Palet: charcoal #0b0908, warm ivory #f4ede6, amber #e0a15a.'],
  ['li', 'Tipografi: serif editorial untuk headline, sans humanis untuk body.'],
  ['li', 'Ruang napas lega, grid 12 kolom, sudut lembut, tanpa efek berlebihan.'],
  ['li', 'Foto/ilustrasi ruang harus terasa nyata, bukan render plastik.'],
  ['h', '## Struktur halaman'],
  ['li', 'Hero: headline, subheadline, CTA konsultasi, visual ruang utama.'],
  ['li', 'Tiga layanan: desain & konsep, furnitur custom, renovasi terkelola.'],
  ['li', 'Testimonial singkat + statistik proyek.'],
  ['li', 'CTA penutup: jadwalkan konsultasi, balas 1×24 jam.'],
  ['h', '## Aturan copy'],
  ['li', 'Kalimat pendek, konkret, tanpa superlative kosong.'],
  ['li', 'Sebut manfaat ruang, bukan sekadar daftar material.'],
  ['li', 'CTA selalu jelas: “Mulai proyek Anda” atau “Jadwalkan konsultasi”.'],
  ['h', '## Checklist anti AI slop'],
  ['li', 'Tidak ada gradient ungu-biru, blob, atau ilustrasi generik.'],
  ['li', 'Tidak ada teks placeholder, ikon acak, atau kartu seragam tanpa hierarki.'],
  ['li', 'Setiap bagian punya tujuan dan bukti nyata.'],
  ['h', '## Deliverable'],
  ['li', 'index.html lengkap dengan CSS inline, responsif, dan mudah dijalankan.'],
  ['li', 'Ringkasan keputusan desain dan cara menjalankannya.'],
  ['li', 'Tanpa TODO, tautan mati, atau tombol yang belum diimplementasikan.'],
  ['h', '## Kriteria penerimaan'],
  ['li', 'Pengunjung baru paham penawaran dalam lima detik.'],
  ['li', 'Tidak ada scroll horizontal di mobile.'],
  ['li', 'Kontras teks minimal 4.5:1 dan fokus keyboard terlihat.'],
  ['li', 'Hasilnya terlihat sengaja didesain, bukan template bawaan.'],
];

const stroke = '#a1a1aa';
const dim = '#71717a';

const Ico: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({
  children,
  size = 18,
  color = stroke,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={style}>
    {children}
  </svg>
);

const SearchIcon = () => (
  <Ico size={17}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></Ico>
);
const PlusIcon = () => (
  <Ico size={17}><path d="M12 5v14M5 12h14" /></Ico>
);
const SlidersIcon = () => (
  <Ico size={17}><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2.2" /><circle cx="8" cy="17" r="2.2" /></Ico>
);
const BoltIcon = () => (
  <Ico size={17}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></Ico>
);
const ChatIcon = () => (
  <Ico size={17}><path d="M4 5h16v11H9l-5 4V5Z" /></Ico>
);
const GearIcon = () => (
  <Ico size={17}><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.3 1a7 7 0 0 0-1.7-1L14.5 3h-5l-.4 3a7 7 0 0 0-1.7 1L5 6.1 3 9.5 5.1 11a7 7 0 0 0 0 2L3 14.5l2 3.4 2.4-1a7 7 0 0 0 1.7 1l.4 3h5l.4-3a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2.1-1.5c.1-.3.1-.7.1-1Z" /></Ico>
);
const SendIcon = () => (
  <Ico size={18} color="#18181b"><path d="M12 19V5M6 11l6-6 6 6" /></Ico>
);
const ChevronIcon: React.FC<{size?: number}> = ({size = 14}) => (
  <Ico size={size} color={dim}><path d="m6 9 6 6 6-6" /></Ico>
);
const MicIcon = () => (
  <Ico size={18}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></Ico>
);
const FeedbackIcon = () => (
  <Ico size={17}><path d="M4 5h16v10H9l-5 4V5Z" /></Ico>
);

export const Sidebar: React.FC<{activeTitle?: string}> = ({activeTitle = 'Ruang Teduh — Landing Page'}) => (
  <div
    style={{
      width: SIDEBAR,
      height: UI_H,
      borderRight: '1px solid #1f1f23',
      padding: '15px 14px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      background: '#09090b',
      flexShrink: 0,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '2px 4px 12px'}}>
      <Img src={staticFile('logo-exelyn.png')} style={{width: 27, height: 27, objectFit: 'contain'}} />
      <div style={{fontFamily: FONT_BODY, fontSize: 19, fontWeight: 700, color: '#fafafa', letterSpacing: -0.3}}>
        EXELYN <span style={{color: '#71717a', fontWeight: 500}}>AI</span>
      </div>
      <div style={{marginLeft: 'auto', transform: 'rotate(180deg)'}}>
        <ChevronIcon size={13} />
      </div>
    </div>

    <div
      style={{
        height: 38,
        borderRadius: 9,
        border: '1px solid #27272a',
        display: 'flex',
        alignItems: 'center',
        gap: 9,
        padding: '0 11px',
        color: '#a1a1aa',
        fontFamily: FONT_BODY,
        fontSize: 13,
        marginBottom: 4,
      }}
    >
      <SearchIcon />
      <span>Search commands</span>
      <span
        style={{
          marginLeft: 'auto',
          padding: '2px 6px',
          borderRadius: 5,
          border: '1px solid #27272a',
          fontFamily: FONT_MONO,
          fontSize: 10,
          color: '#71717a',
        }}
      >
        CTRL+K
      </span>
    </div>

    <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '11px 10px', borderRadius: 9, background: '#18181b', color: '#fafafa', fontFamily: FONT_BODY, fontSize: 13.5, fontWeight: 500}}>
      <PlusIcon />
      New Chat
    </div>
    <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '10px 10px', color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 13.5}}>
      <SlidersIcon />
      Customize
    </div>
    <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '10px 10px', color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 13.5}}>
      <BoltIcon />
      Automate
    </div>

    <div style={{display: 'flex', alignItems: 'center', padding: '20px 8px 7px', color: '#71717a', fontFamily: FONT_BODY, fontSize: 10.5, letterSpacing: 1.4, fontWeight: 600}}>
      CONVERSATIONS
      <div style={{marginLeft: 'auto', display: 'flex', gap: 12, opacity: 0.7}}>
        <ChatIcon />
        <SlidersIcon />
      </div>
    </div>

    {[
      [activeTitle, '2m', true],
      ['Buat landing page premium untuk j...', '3m', true],
      ['Buatkan mesin produksi video otom...', '4h', false],
    ].map(([title, time, done], i) => (
      <div
        key={String(title)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 9,
          padding: '9px 9px',
          borderRadius: 8,
          background: i === 0 ? '#18181b' : 'transparent',
          color: '#d4d4d8',
          fontFamily: FONT_BODY,
          fontSize: 12.3,
          fontWeight: i === 0 ? 500 : 400,
        }}
      >
        <span
          style={{
            width: done ? 12 : 7,
            height: done ? 12 : 7,
            borderRadius: 99,
            background: done ? '#22c55e' : '#fb923c',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#052e16',
            fontSize: 9,
            fontWeight: 900,
            flexShrink: 0,
          }}
        >
          {done ? '✓' : ''}
        </span>
        <span style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{title}</span>
        <span style={{marginLeft: 'auto', color: '#52525b', fontSize: 10.5}}>{time}</span>
      </div>
    ))}

    <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 9px', borderTop: '1px solid #1f1f23', color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 12}}>
      <span style={{width: 7, height: 7, borderRadius: 99, background: '#22c55e', boxShadow: '0 0 8px #22c55e'}} />
      Local
      <div style={{marginLeft: 'auto'}}>
        <GearIcon />
      </div>
    </div>
  </div>
);

const BriefText: React.FC<{brief: BriefEntry[]}> = ({brief}) => (
  <div style={{fontFamily: FONT_BODY, fontSize: 15.5, lineHeight: 1.62, color: '#d4d4d8'}}>
    {brief.map(([kind, text], i) => {
      if (kind === 'h') {
        return (
          <div key={i} style={{fontSize: 16.5, fontWeight: 700, color: '#fafafa', marginTop: i === 0 ? 0 : 12, marginBottom: 4}}>
            {text}
          </div>
        );
      }
      if (kind === 'li') {
        return (
          <div key={i} style={{display: 'flex', gap: 8, marginBottom: 3}}>
            <span style={{color: '#a1a1aa'}}>–</span>
            <span>{text}</span>
          </div>
        );
      }
      return (
        <div key={i} style={{marginBottom: 6}}>
          {text}
        </div>
      );
    })}
  </div>
);

export const LiveExelynUI: React.FC<LiveExelynUIProps> = ({
  mode = 'prompt',
  typedChars = BRIEF_PROMPT.length,
  briefProgress = mode === 'brief' ? 1 : 0,
  briefScroll = 0,
  cursor,
  sparklePulse = 0.6,
  offsetX = 0,
  offsetY = 0,
  width = 980,
  height = 660,
  scale = 0.68,
  style,
  promptText = BRIEF_PROMPT,
  brief = BRIEF,
  activeTitle,
}) => {
  const composerHeight = 146 + briefProgress * 292;
  const typed = promptText.slice(0, Math.max(0, Math.min(promptText.length, typedChars)));
  const briefOpacity = Math.max(0, Math.min(1, (briefProgress - 0.25) / 0.75));

  return (
    <div style={{width, height, overflow: 'hidden', position: 'relative', background: '#09090b', ...style}}>
      <div style={{width: UI_W, height: UI_H, transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`, transformOrigin: 'top left', display: 'flex', background: '#09090b'}}>
        <Sidebar activeTitle={activeTitle} />
        <div style={{flex: 1, position: 'relative', background: '#09090b'}}>
          <div style={{position: 'absolute', top: 22, right: 30, display: 'flex', alignItems: 'center', gap: 7, color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 13}}>
            <FeedbackIcon />
            Feedback
          </div>

          <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10}}>
              <Img src={staticFile('logo-exelyn.png')} style={{width: 26, height: 26, objectFit: 'contain'}} />
              <div style={{fontFamily: FONT_BODY, fontSize: 18, fontWeight: 700, color: '#fafafa', letterSpacing: 0.6}}>
                EXELYN <span style={{color: '#71717a', fontWeight: 500}}>AI</span>
              </div>
            </div>
            <div style={{fontFamily: 'Georgia, serif', fontSize: 45, lineHeight: 1.1, color: '#fafafa', letterSpacing: -1.2, marginBottom: 10}}>
              What do you want to work on?
            </div>
            <div style={{fontFamily: FONT_BODY, fontSize: 16, color: '#a1a1aa', marginBottom: 24}}>
              Investigate, implement, debug, test, review, or automate work across your codebase.
            </div>
            <div style={{display: 'flex', padding: 3, borderRadius: 999, border: '1px solid #27272a', background: '#111113', marginBottom: 26}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 7, padding: '8px 20px', borderRadius: 999, background: '#27272a', color: '#fafafa', fontFamily: FONT_BODY, fontSize: 13.5, fontWeight: 500}}>
                <Ico size={15} color="#fafafa"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></Ico>
                Code
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 7, padding: '8px 20px', color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 13.5}}>
                <BoltIcon />
                Automate
              </div>
            </div>

            <div
              style={{
                width: COMPOSER_W,
                height: composerHeight,
                borderRadius: 14,
                border: '1px solid #27272a',
                background: '#0e0e11',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
              }}
            >
              <div style={{height: 47, display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px', borderBottom: '1px solid #1f1f23'}}>
                <Ico size={17} color="#22c55e"><path d="m8 6-4 6 4 6M16 6l4 6-4 6" /></Ico>
                <span style={{fontFamily: FONT_BODY, fontSize: 10.5, letterSpacing: 1.3, color: '#71717a', fontWeight: 600}}>EXECUTION ENVIRONMENT</span>
                <span style={{fontFamily: FONT_BODY, fontSize: 12.5, color: '#fafafa', fontWeight: 600}}>Sandbox Local</span>
                <span style={{padding: '2px 7px', borderRadius: 5, background: 'rgba(34,197,94,0.15)', color: '#4ade80', fontFamily: FONT_BODY, fontSize: 9.5, fontWeight: 700, letterSpacing: 0.8}}>UNLIMITED</span>
                <ChevronIcon size={13} />
              </div>

              <div style={{position: 'absolute', left: 0, right: 0, top: 47, bottom: 52, overflow: 'hidden'}}>
                {briefProgress > 0.28 ? (
                  <div style={{padding: '14px 20px 0', transform: `translateY(${-briefScroll}px)`, opacity: briefOpacity}}>
                    <BriefText brief={brief} />
                  </div>
                ) : (
                  <div style={{padding: '9px 20px 0', fontFamily: FONT_BODY, fontSize: 16.5, lineHeight: 1.45, color: '#e4e4e7'}}>
                    {typed}
                    <span style={{display: 'inline-block', width: 2, height: 18, background: '#fafafa', marginLeft: 2, verticalAlign: 'text-bottom', opacity: 0.75}} />
                  </div>
                )}
              </div>

              <div style={{position: 'absolute', left: 16, right: 16, bottom: 10, height: 34, display: 'flex', alignItems: 'center', gap: 14}}>
                <PlusIcon />
                <div style={{display: 'flex', alignItems: 'center', gap: 5, color: '#71717a', fontFamily: FONT_BODY, fontSize: 12.5}}>
                  <GearIcon /> default <ChevronIcon size={12} />
                </div>
                <div style={{color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 12.5}}>EXELYN</div>
                <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12}}>
                  <MicIcon />
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(224,161,90,0.12)',
                      border: '1px solid rgba(224,161,90,0.32)',
                      boxShadow: `0 0 ${8 + sparklePulse * 18}px rgba(224,161,90,${0.12 + sparklePulse * 0.22})`,
                    }}
                  >
                    <SparkleIcon size={15} color="#e0a15a" />
                  </div>
                  <div style={{width: 34, height: 34, borderRadius: 99, background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <SendIcon />
                  </div>
                </div>
              </div>
            </div>

            {briefProgress < 0.2 ? (
              <div style={{display: 'flex', gap: 9, marginTop: 14}}>
                {['Open Workspace', 'Plugins'].map((label) => (
                  <div key={label} style={{display: 'flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 8, border: '1px solid #27272a', color: '#a1a1aa', fontFamily: FONT_BODY, fontSize: 12.5}}>
                    {label === 'Plugins' ? <Ico size={14}><path d="M9 7V4h6v3M7 9h10v8a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V9Z" /></Ico> : <Ico size={14}><path d="M4 7h16v12H4zM4 7l3-3h10l3 3" /></Ico>}
                    {label}
                  </div>
                ))}
              </div>
            ) : null}

            {briefProgress < 0.2 ? (
              <div style={{width: COMPOSER_W, marginTop: 32}}>
                <div style={{fontFamily: FONT_BODY, fontSize: 11.5, fontWeight: 600, color: '#a1a1aa', marginBottom: 10, letterSpacing: 0.2}}>Recommended automations</div>
                <div style={{display: 'flex', gap: 10}}>
                  {[
                    ['GitHub CVE Remediation Fact...', 'Deploy scanners and agents to remediate vulnerabilities as soon a...'],
                    ['GitHub code review', 'An agent reviews the open pull requests that need it and posts the...'],
                    ['Custom automation', 'Create a custom automation from a prompt, plugin-powered prompt, o...'],
                  ].map(([title, body]) => (
                    <div key={title} style={{flex: 1, height: 150, borderRadius: 10, border: '1px solid #27272a', background: '#0e0e11', padding: 12}}>
                      <div style={{width: 30, height: 30, borderRadius: 7, border: '1px solid #3f3f46', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10}}>
                        <ChatIcon />
                      </div>
                      <div style={{fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: '#e4e4e7', lineHeight: 1.3, marginBottom: 5}}>{title}</div>
                      <div style={{fontFamily: FONT_BODY, fontSize: 10.5, color: '#71717a', lineHeight: 1.35}}>{body}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {cursor?.visible !== false && cursor ? (
            <div
              style={{
                position: 'absolute',
                left: cursor.x - SIDEBAR,
                top: cursor.y,
                transform: `scale(${cursor.pressed ? 0.86 : 1}) rotate(-8deg)`,
                transformOrigin: 'top left',
                filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.55))',
                zIndex: 9,
              }}
            >
              <Cursor size={34} />
              {cursor.label ? (
                <div
                  style={{
                    marginLeft: 20,
                    marginTop: 8,
                    padding: '6px 9px',
                    borderRadius: 6,
                    background: '#18181b',
                    border: '1px solid #3f3f46',
                    color: '#e4e4e7',
                    fontFamily: FONT_BODY,
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: 0.6,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cursor.label}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
