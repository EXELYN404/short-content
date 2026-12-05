import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {CodePanel} from '../components/CodePanel';
import {PortfolioLiquidPreview} from '../components/PortfolioLiquidPreview';
import {RuangTeduhPreview} from '../components/RuangTeduhPreview';
import {CheckIcon, Kicker} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT, FONT_MONO} from '../theme';
import {SceneData} from '../types';

const PORTFOLIO_CODE = [
  ['<span style="color:#c4b5fd">&lt;!doctype html&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;html</span> <span style="color:#fbbf24">lang</span>=<span style="color:#86efac">"id"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;head&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;meta</span> <span style="color:#fbbf24">charset</span>=<span style="color:#86efac">"utf-8"</span> <span style="color:#93c5fd">/&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;title&gt;</span>Raka Aditya — Product Designer<span style="color:#93c5fd">&lt;/title&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;style&gt;</span>', ''],
  ['    <span style="color:#fbbf24">:root</span> { <span style="color:#93c5fd">--glass</span>: <span style="color:#86efac">rgba(255,255,255,.06)</span>; }', ''],
  ['    <span style="color:#fbbf24">.hero</span> { <span style="color:#93c5fd">display</span>: grid; <span style="color:#93c5fd">gap</span>: <span style="color:#fbbf24">64px</span>; }', ''],
  ['  <span style="color:#93c5fd">&lt;/style&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;/head&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;body&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;header&gt;</span>Raka Aditya<span style="color:#93c5fd">&lt;/header&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;section</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"hero"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;h1&gt;</span>Ruang digital yang terasa hidup.<span style="color:#93c5fd">&lt;/h1&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;p&gt;</span>Product designer untuk founder yang butuh website premium.<span style="color:#93c5fd">&lt;/p&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;nav&gt;</span>Work About Contact<span style="color:#93c5fd">&lt;/nav&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;/section&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;section</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"work"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;article</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"card glass"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;h2&gt;</span>Nimbus<span style="color:#93c5fd">&lt;/h2&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;p&gt;</span>AI workspace for operations teams.<span style="color:#93c5fd">&lt;/p&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;span</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"tag"</span><span style="color:#93c5fd">&gt;</span>Product Design<span style="color:#93c5fd">&lt;/span&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;/article&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;article</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"card glass"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;h2&gt;</span>Sagara<span style="color:#93c5fd">&lt;/h2&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;p&gt;</span>Travel planning, without the tabs.<span style="color:#93c5fd">&lt;/p&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;span</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"tag"</span><span style="color:#93c5fd">&gt;</span>Mobile<span style="color:#93c5fd">&lt;/span&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;/article&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;article</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"card glass"</span><span style="color:#93c5fd">&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;h2&gt;</span>Kios<span style="color:#93c5fd">&lt;/h2&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;p&gt;</span>Commerce tools for small studios.<span style="color:#93c5fd">&lt;/p&gt;</span>', ''],
  ['      <span style="color:#93c5fd">&lt;span</span> <span style="color:#fbbf24">class</span>=<span style="color:#86efac">"tag"</span><span style="color:#93c5fd">&gt;</span>Brand + Web<span style="color:#93c5fd">&lt;/span&gt;</span>', ''],
  ['    <span style="color:#93c5fd">&lt;/article&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;/section&gt;</span>', ''],
  ['  <span style="color:#93c5fd">&lt;footer&gt;</span>© 2026 Raka Aditya<span style="color:#93c5fd">&lt;/footer&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;/body&gt;</span>', ''],
  ['<span style="color:#93c5fd">&lt;/html&gt;</span>', ''],
];

type PreviewProps = {
  kicker: string;
  title: string;
  subtitle: string;
  url: string;
  preview?: 'interior' | 'portfolio';
};

const Tab: React.FC<{label: string; active: boolean; color?: string}> = ({label, active, color = COLORS.amber}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '0 18px',
      height: 56,
      borderBottom: `2px solid ${active ? color : 'transparent'}`,
      fontFamily: FONT,
      fontSize: 14,
      fontWeight: 800,
      letterSpacing: 0.8,
      color: active ? COLORS.ink : COLORS.dim,
      background: active ? 'rgba(255,255,255,0.035)' : 'transparent',
    }}
  >
    <span style={{width: 7, height: 7, borderRadius: 99, background: active ? color : 'rgba(255,255,255,0.18)'}} />
    {label}
  </div>
);

export const VibePreview: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as PreviewProps;
  const frame = useCurrentFrame();
  const filesCue = localCue(scene, 'files', 0);
  const browserCue = localCue(scene, 'browser', 105);
  const previewCue = localCue(scene, 'preview', 185);

  const browser = interpolate(frame, [browserCue, browserCue + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scrollY = interpolate(frame, [previewCue, previewCue + 110], [0, -300], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stageIn = usePop(0, {damping: 18, stiffness: 95});
  const badgeIn = usePop(previewCue, {damping: 15, stiffness: 140});

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.05, rotateX: 1, rotateY: -1},
        {at: browserCue, x: -4, y: 4, zoom: 1.0, rotateX: 0, rotateY: 0},
        {at: previewCue, x: 4, y: -6, zoom: 1.03, rotateX: 0, rotateY: 1},
      ]}
    >
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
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
            fontSize: 70,
            fontWeight: 800,
            letterSpacing: -2.2,
            color: COLORS.ink,
          }}
        >
          {props.title}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 272,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 18,
            color: COLORS.muted,
          }}
        >
          {props.subtitle}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 330,
            left: 60,
            width: 960,
            opacity: stageIn,
            transform: `translateY(${(1 - stageIn) * 26}px) scale(${0.97 + stageIn * 0.03})`,
            filter: 'drop-shadow(0 46px 90px rgba(0,0,0,0.6))',
          }}
        >
          <div
            style={{
              borderRadius: 24,
              border: '1px solid rgba(255,255,255,0.11)',
              background: 'rgba(8,9,12,0.78)',
              overflow: 'hidden',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)'}}>
              <Tab label="Files" active={browser < 0.5} />
              <Tab label="Browser" active={browser >= 0.5} />
              <div style={{flex: 1}} />
              <div style={{display: 'flex', alignItems: 'center', gap: 7, paddingRight: 16, fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1.2, color: COLORS.success}}>
                <span style={{width: 6, height: 6, borderRadius: 99, background: COLORS.success, boxShadow: `0 0 10px ${COLORS.success}`}} />
                LIVE
              </div>
            </div>

            <div style={{position: 'relative', width: 958, height: 1050, overflow: 'hidden'}}>
              <div style={{position: 'absolute', inset: 0, padding: 18, opacity: 1 - browser}}>
                {props.preview === 'portfolio' ? (
                  <CodePanel
                    style={{height: '100%'}}
                    highlight={13}
                    files={['index.html', 'styles.css', 'script.js', 'README.md']}
                    activeFile="index.html"
                    code={PORTFOLIO_CODE}
                    lineCount={164}
                    changeLabel="index.html dibuat"
                  />
                ) : (
                  <CodePanel style={{height: '100%'}} highlight={13} />
                )}
              </div>

              <div style={{position: 'absolute', inset: 0, opacity: browser, transform: `translateX(${(1 - browser) * 40}px)`}}>
                <div
                  style={{
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '0 18px',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                    background: 'rgba(255,255,255,0.025)',
                  }}
                >
                  <div style={{display: 'flex', gap: 6}}>
                    {['#fb7185', '#fbbf24', '#34d399'].map((c) => (
                      <div key={c} style={{width: 8, height: 8, borderRadius: 99, background: c, opacity: 0.8}} />
                    ))}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 28,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 12px',
                      fontFamily: FONT_MONO,
                      fontSize: 11,
                      color: COLORS.dim,
                    }}
                  >
                    {props.url}
                  </div>
                  <div style={{fontFamily: FONT, fontSize: 10, fontWeight: 800, letterSpacing: 1, color: COLORS.success}}>PREVIEW</div>
                </div>
                <div style={{position: 'relative', height: 1000, overflow: 'hidden', background: '#0b0908'}}>
                  <div style={{position: 'absolute', left: 39, top: 0}}>
                    {props.preview === 'portfolio' ? (
                      <PortfolioLiquidPreview scale={0.88} scrollY={scrollY} />
                    ) : (
                      <RuangTeduhPreview scale={0.88} scrollY={scrollY} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1448,
            left: 60,
            right: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: badgeIn,
            transform: `translateY(${(1 - badgeIn) * 20}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '10px 15px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', fontFamily: FONT_MONO, fontSize: 12, color: COLORS.muted}}>
            <CheckIcon size={16} />
            index.html <span style={{color: COLORS.success}}>+128</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '10px 15px', borderRadius: 999, border: '1px solid rgba(52,211,153,0.3)', background: 'rgba(52,211,153,0.08)', fontFamily: FONT, fontSize: 11, fontWeight: 800, letterSpacing: 1.2, color: COLORS.success}}>
            <span style={{width: 6, height: 6, borderRadius: 99, background: COLORS.success, boxShadow: `0 0 10px ${COLORS.success}`}} />
            PREVIEW LIVE
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
