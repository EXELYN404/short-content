import React from 'react';
import {interpolate} from 'remotion';
import {FONT_BODY, FONT_MONO} from '../theme';
import {Sidebar} from './LiveExelynUI';
import {TypingDots} from './ui';

type LiveChatUIProps = {
  appear?: number;
  showAnswer?: boolean;
  width?: number;
  height?: number;
  scale?: number;
  frame?: number;
  showSidebar?: boolean;
  title?: string;
  prompt?: string;
  answer?: string;
  activeTitle?: string;
  steps?: string[];
};

const Ico: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 16, color = '#a1a1aa'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const Message: React.FC<{children: React.ReactNode; show: number; style?: React.CSSProperties}> = ({children, show, style}) => (
  <div style={{opacity: show, transform: `translateY(${(1 - show) * 14}px)`, ...style}}>{children}</div>
);

export const LiveChatUI: React.FC<LiveChatUIProps> = ({
  appear = 1,
  showAnswer = true,
  width = 920,
  height = 338,
  scale = 0.64,
  frame = 0,
  showSidebar = true,
  title = 'Ruang Teduh — Landing Page',
  prompt = 'Buat landing page premium untuk jasa desain interior “Ruang Teduh”. Satu file index.html dengan CSS inline: hero besar, tiga layanan, testimonial singkat, dan CTA. Palet hitam hangat, aksen amber, tipografi serif elegan. Simpan ke index.html.',
  answer = 'Landing page Ruang Teduh sudah siap. Saya membuat hero editorial, tiga layanan, testimonial, dan CTA di index.html.',
  activeTitle,
  steps = ['Wrote to index.html'],
}) => (
  <div style={{width, height, overflow: 'hidden', position: 'relative', background: '#09090b'}}>
    <div style={{width: showSidebar ? 1440 : 1150, height: 1000, transform: `scale(${scale})`, transformOrigin: 'top left', display: 'flex', background: '#09090b'}}>
      {showSidebar ? <Sidebar activeTitle={activeTitle} /> : null}
      <div style={{flex: 1, position: 'relative'}}>
        <div style={{height: 58, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', borderBottom: '1px solid #1f1f23'}}>
          <span style={{fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: '#fafafa'}}>{title}</span>
          <span style={{fontFamily: FONT_BODY, fontSize: 16, color: '#71717a'}}>⋮</span>
          <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14, color: '#a1a1aa'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px', borderRadius: 7, border: '1px solid #27272a', fontFamily: FONT_BODY, fontSize: 11.5}}>
              <Ico size={14}><path d="M7 7h10v10H7z" /></Ico> Git actions
            </div>
            <Ico size={16}><circle cx="12" cy="12" r="8" /><path d="M12 11v5M12 8h.01" /></Ico>
            <Ico size={16}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M15 4v16" /></Ico>
          </div>
        </div>

        <div style={{padding: '26px 120px 0'}}>
          <Message show={interpolate(appear, [0, 1], [0, 1])} style={{marginBottom: 18}}>
            <div style={{maxWidth: 900, padding: '14px 18px', borderRadius: 15, background: '#18181b', border: '1px solid #27272a', fontFamily: FONT_BODY, fontSize: 14.5, lineHeight: 1.55, color: '#e4e4e7'}}>
              {prompt}
            </div>
          </Message>

          {steps.map((step, index) => (
            <Message key={step} show={interpolate(appear, [0.25 + index * 0.08, 0.65], [0, 1])} style={{marginBottom: 14}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONT_MONO, fontSize: 12.5, color: '#a1a1aa'}}>
                <span style={{width: 13, height: 13, borderRadius: 4, border: '1px solid #3f3f46', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e', fontSize: 9}}>✓</span>
                {step} <span style={{color: '#71717a'}}>›</span>
              </div>
            </Message>
          ))}

          <Message show={showAnswer ? interpolate(appear, [0.55, 1], [0, 1]) : 0}>
            <div style={{display: 'flex', gap: 9, alignItems: 'flex-start'}}>
              <div style={{width: 22, height: 22, borderRadius: 6, border: '1px solid #3f3f46', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1}}>
                <Ico size={12} color="#e0a15a"><path d="M12 2c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9Z" /></Ico>
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 14.5, lineHeight: 1.6, color: '#d4d4d8'}}>
                {answer}
              </div>
            </div>
          </Message>

          {!showAnswer ? (
            <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 10}}>
              <TypingDots frame={frame} color="#a1a1aa" />
              <span style={{fontFamily: FONT_BODY, fontSize: 12.5, color: '#71717a'}}>agent sedang bekerja…</span>
            </div>
          ) : null}
        </div>

        <div style={{position: 'absolute', left: 120, right: 120, bottom: 30}}>
          <div style={{height: 92, borderRadius: 14, border: '1px solid #27272a', background: '#0e0e11', padding: '12px 16px'}}>
            <div style={{fontFamily: FONT_BODY, fontSize: 14, color: '#a1a1aa'}}>What do you want to build?</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 12}}>
              <span style={{fontFamily: FONT_BODY, fontSize: 12, color: '#71717a'}}>＋</span>
              <span style={{fontFamily: FONT_BODY, fontSize: 12, color: '#a1a1aa'}}>EXELYN</span>
              <span style={{marginLeft: 'auto', fontFamily: FONT_BODY, fontSize: 11, color: '#22c55e'}}>Done ✓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
