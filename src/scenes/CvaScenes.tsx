import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {GlassCard} from '../components/GlassCard';
import {ArrowIcon, CheckIcon, Cursor, Kicker, SparkleIcon, TypingDots, XIcon} from '../components/ui';
import {COLORS, FONT, FONT_BODY, FONT_MONO} from '../theme';
import {SceneData} from '../types';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const pop = (frame: number, delay: number, fps: number, damping = 15, stiffness = 150) =>
  spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.7}});

const Card: React.FC<{
  children: React.ReactNode;
  glow?: string;
  style?: React.CSSProperties;
  intensity?: number;
}> = ({children, glow = COLORS.accent, style, intensity = 0.16}) => (
  <GlassCard glow={glow} intensity={intensity} style={{borderRadius: 26, ...style}}>
    {children}
  </GlassCard>
);

const Label: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties}> = ({
  children,
  color = COLORS.ink,
  size = 34,
  style,
}) => (
  <div style={{fontFamily: FONT, fontSize: size, fontWeight: 800, letterSpacing: -1, color, ...style}}>{children}</div>
);

/* ------------------------------------------------------------------ */
/* 1. Hook                                                             */
/* ------------------------------------------------------------------ */

type HookProps = {
  kicker: string;
  left: string;
  right: string;
  leftSub: string;
  rightSub: string;
  badge: string;
};

export const CvaHook: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as HookProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const left = pop(frame, 8, fps, 14, 130);
  const right = pop(frame, 24, fps, 14, 130);
  const vs = pop(frame, 40, fps, 12, 180);
  const badge = pop(frame, 120, fps, 18, 110);
  const glow = interpolate(Math.sin(frame / 14), [-1, 1], [0.3, 0.8]);

  return (
    <CameraRig keys={[{at: 0, zoom: 1.06, rotateX: 3, rotateY: -2}, {at: 40, zoom: 1.0, rotateX: 0, rotateY: 0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 22, letterSpacing: 8}}>
            {p.kicker}
          </Kicker>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 380,
            left: 54,
            width: 450,
            height: 760,
            opacity: left,
            transform: `translateX(${(1 - left) * -260}px) rotate(${(1 - left) * -4}deg)`,
          }}
        >
          <Card glow="#9ca3af" intensity={0.1} style={{height: '100%', borderColor: 'rgba(255,255,255,0.12)'}}>
            <div style={{padding: '44px 34px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2.4, color: COLORS.dim}}>TIPE 01</div>
              <div style={{marginTop: 26, width: 96, height: 96, borderRadius: 26, border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)'}}>
                <div style={{width: 54, height: 38, borderRadius: 12, border: '2px solid rgba(255,255,255,0.55)', position: 'relative'}}>
                  <div style={{position: 'absolute', left: 10, bottom: -9, width: 12, height: 12, borderLeft: '2px solid rgba(255,255,255,0.55)', borderBottom: '2px solid rgba(255,255,255,0.55)', transform: 'skewX(-22deg)'}} />
                </div>
              </div>
              <div style={{marginTop: 30}}>
                <Label size={56}>{p.left}</Label>
                <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 700, letterSpacing: 2.2, color: COLORS.dim, marginTop: 10}}>{p.leftSub}</div>
              </div>
              <div style={{marginTop: 'auto', fontFamily: FONT_BODY, fontSize: 19, lineHeight: 1.5, color: COLORS.muted}}>
                Cuma bisa jawab. Nggak bisa ngerjain.
              </div>
            </div>
          </Card>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 380,
            right: 54,
            width: 450,
            height: 760,
            opacity: right,
            transform: `translateX(${(1 - right) * 260}px) rotate(${(1 - right) * 4}deg)`,
          }}
        >
          <Card glow={COLORS.accent} intensity={0.24} style={{height: '100%', borderColor: `rgba(103,232,249,${0.25 + glow * 0.2})`}}>
            <div style={{padding: '44px 34px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2.4, color: COLORS.accent}}>TIPE 02</div>
              <div style={{marginTop: 26, width: 96, height: 96, borderRadius: 26, border: '1px solid rgba(103,232,249,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(103,232,249,0.07)', boxShadow: `0 0 40px rgba(103,232,249,${0.12 + glow * 0.12})`}}>
                <SparkleIcon size={54} color={COLORS.accent} />
              </div>
              <div style={{marginTop: 30}}>
                <Label size={56}>{p.right}</Label>
                <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 700, letterSpacing: 2.2, color: COLORS.accent, marginTop: 10}}>{p.rightSub}</div>
              </div>
              <div style={{marginTop: 'auto', fontFamily: FONT_BODY, fontSize: 19, lineHeight: 1.5, color: COLORS.muted}}>
                Bisa buka file, jalanin alat, sampai selesai.
              </div>
            </div>
          </Card>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 700,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: vs,
            transform: `scale(${0.6 + vs * 0.4})`,
          }}
        >
          <div style={{width: 118, height: 118, borderRadius: 999, border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(8,10,14,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: COLORS.ink, boxShadow: '0 0 50px rgba(0,0,0,0.6)'}}>
            VS
          </div>
        </div>

        <div style={{position: 'absolute', top: 1320, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: badge, transform: `translateY(${(1 - badge) * 18}px)`}}>
          <div style={{padding: '14px 22px', borderRadius: 999, border: `1px solid rgba(103,232,249,${0.2 + glow * 0.14})`, background: 'rgba(103,232,249,0.05)', fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: COLORS.muted}}>
            {p.badge}
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Task                                                             */
/* ------------------------------------------------------------------ */

type TaskProps = {title: string; files: string[]};

export const CvaTask: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as TaskProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = spring({frame: frame - 4, fps, config: {damping: 12, stiffness: 140, mass: 0.8}});
  const files = p.files.map((_, i) => pop(frame, 18 + i * 8, fps, 14, 170));

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.dim} style={{fontSize: 20, letterSpacing: 7}}>
          TUGAS YANG SAMA
        </Kicker>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 90,
          right: 90,
          opacity: drop,
          transform: `translateY(${(1 - drop) * -120}px) scale(${0.94 + drop * 0.06})`,
        }}
      >
        <Card glow={COLORS.accent} intensity={0.18} style={{padding: '46px 40px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 54, height: 54, borderRadius: 16, border: '1px solid rgba(103,232,249,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <SparkleIcon size={30} color={COLORS.accent} />
            </div>
            <div style={{fontFamily: FONT, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: COLORS.accent}}>TASK</div>
          </div>
          <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, color: COLORS.ink, marginTop: 26}}>
            {p.title}
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 38, flexWrap: 'wrap'}}>
            {p.files.map((file, i) => (
              <div key={file} style={{opacity: files[i], transform: `translateY(${(1 - files[i]) * 16}px)`, display: 'flex', alignItems: 'center', gap: 10, padding: '13px 18px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.04)', fontFamily: FONT_MONO, fontSize: 16, color: COLORS.muted}}>
                <span style={{color: COLORS.accent}}>▤</span>
                {file}
              </div>
            ))}
          </div>
          <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{padding: '16px 20px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)', fontFamily: FONT_MONO, fontSize: 15, color: COLORS.muted}}>3 FILE MASUK</div>
            <div style={{flex: 1, height: 2, background: 'linear-gradient(90deg, rgba(255,255,255,0.08), rgba(103,232,249,0.5), rgba(255,255,255,0.08))'}} />
            <div style={{padding: '16px 20px', borderRadius: 14, border: '1px solid rgba(103,232,249,0.3)', background: 'rgba(103,232,249,0.07)', fontFamily: FONT_MONO, fontSize: 15, color: COLORS.accent}}>1 LAPORAN KELUAR</div>
          </div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 3. Chatbot                                                          */
/* ------------------------------------------------------------------ */

type ChatbotProps = {title: string; reply: string; badge: string};

export const CvaChatbot: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as ChatbotProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const panel = pop(frame, 4, fps, 16, 120);
  const typing = interpolate(frame, [18, 42], [0, 1], clamp);
  const reply = pop(frame, 48, fps, 15, 150);
  const noTools = pop(frame, 90, fps, 16, 120);

  return (
    <CameraRig keys={[{at: 0, zoom: 1.04}, {at: 60, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 220, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.dim} style={{fontSize: 20, letterSpacing: 7}}>
            RONDE 1
          </Kicker>
        </div>
        <div style={{position: 'absolute', top: 330, left: 60, right: 60, opacity: panel, transform: `translateY(${(1 - panel) * 30}px)`}}>
          <Card glow="#9ca3af" intensity={0.1} style={{borderColor: 'rgba(255,255,255,0.12)'}}>
            <div style={{padding: '30px 30px 36px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <div style={{width: 40, height: 40, borderRadius: 12, border: '1px solid rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 800, color: COLORS.muted}}>C</div>
                  <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.ink}}>{p.title}</div>
                </div>
                <div style={{padding: '8px 12px', borderRadius: 999, border: '1px solid rgba(239,68,68,0.35)', background: 'rgba(239,68,68,0.08)', fontFamily: FONT_MONO, fontSize: 12, color: COLORS.danger}}>{p.badge}</div>
              </div>

              <div style={{marginTop: 30, display: 'flex', justifyContent: 'flex-end'}}>
                <div style={{maxWidth: 560, padding: '18px 20px', borderRadius: '20px 20px 6px 20px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: FONT_BODY, fontSize: 22, color: COLORS.ink}}>
                  Bikin laporan dari 3 file ini.
                </div>
              </div>

              <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 12, opacity: typing}}>
                <div style={{width: 40, height: 40, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 800, color: COLORS.muted}}>C</div>
                <TypingDots frame={frame} color={COLORS.muted} />
              </div>

              <div style={{marginTop: 18, opacity: reply, transform: `translateY(${(1 - reply) * 18}px)`, maxWidth: 640, padding: '20px 22px', borderRadius: '6px 20px 20px 20px', background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: FONT_BODY, fontSize: 24, lineHeight: 1.45, color: COLORS.muted}}>
                {p.reply}
              </div>

              <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 16, opacity: noTools, transform: `translateY(${(1 - noTools) * 14}px)`, padding: '18px 20px', borderRadius: 16, border: '1px dashed rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.04)'}}>
                <XIcon size={30} color={COLORS.danger} />
                <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: COLORS.danger}}>NGGAK BISA BUKA FILE. NGGAK BISA JALANIN ALAT.</div>
              </div>

              <div style={{marginTop: 24, display: 'flex', gap: 12}}>
                {['FILE', 'TERMINAL', 'BROWSER'].map((tool) => (
                  <div key={tool} style={{flex: 1, padding: '16px 10px', borderRadius: 14, border: '1px dashed rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.02)', textAlign: 'center'}}>
                    <div style={{fontFamily: FONT_MONO, fontSize: 12, letterSpacing: 1.4, color: COLORS.dim}}>{tool}</div>
                    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: COLORS.dim, marginTop: 6}}>0</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 4. Agent                                                            */
/* ------------------------------------------------------------------ */

type AgentProps = {title: string; logs: string[]; result: string; badge: string};

export const CvaAgent: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as AgentProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const panel = pop(frame, 4, fps, 16, 120);
  const logPops = p.logs.map((_, i) => pop(frame, 18 + i * 16, fps, 15, 160));
  const result = pop(frame, 96, fps, 13, 160);
  const glow = interpolate(Math.sin(frame / 12), [-1, 1], [0.3, 0.8]);

  return (
    <CameraRig keys={[{at: 0, zoom: 1.05}, {at: 80, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Kicker color={COLORS.accent} style={{fontSize: 20, letterSpacing: 7}}>
            RONDE 1
          </Kicker>
        </div>
        <div style={{position: 'absolute', top: 275, left: 60, right: 60, opacity: panel, transform: `translateY(${(1 - panel) * 30}px)`}}>
          <Card glow={COLORS.accent} intensity={0.2} style={{borderColor: `rgba(103,232,249,${0.22 + glow * 0.16})`}}>
            <div style={{padding: '30px 30px 36px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <div style={{width: 40, height: 40, borderRadius: 12, border: '1px solid rgba(103,232,249,0.35)', background: 'rgba(103,232,249,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <SparkleIcon size={24} color={COLORS.accent} />
                  </div>
                  <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.ink}}>{p.title}</div>
                </div>
                <div style={{padding: '8px 12px', borderRadius: 999, border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.06)', fontFamily: FONT_MONO, fontSize: 12, color: COLORS.success}}>{p.badge}</div>
              </div>

              <div style={{marginTop: 26, borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(3,6,10,0.7)', padding: '20px 20px 14px'}}>
                {p.logs.map((line, i) => (
                  <div key={line} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: logPops[i], transform: `translateX(${(1 - logPops[i]) * -16}px)`, marginBottom: 14}}>
                    <CheckIcon size={20} color={COLORS.success} />
                    <div style={{fontFamily: FONT_MONO, fontSize: 17, color: COLORS.muted}}>
                      <span style={{color: COLORS.accent}}>$</span> {line}
                    </div>
                  </div>
                ))}
                <div style={{display: 'flex', alignItems: 'center', gap: 10, paddingTop: 6}}>
                  <span style={{fontFamily: FONT_MONO, fontSize: 17, color: COLORS.accent}}>›</span>
                  <span style={{width: 12, height: 22, background: COLORS.accent, opacity: Math.sin(frame / 5) > 0 ? 1 : 0.2}} />
                </div>
              </div>

              <div style={{marginTop: 24, opacity: result, transform: `translateY(${(1 - result) * 18}px)`, display: 'flex', alignItems: 'center', gap: 14, padding: '20px 22px', borderRadius: 16, border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.06)'}}>
                <div style={{width: 44, height: 44, borderRadius: 12, background: 'rgba(34,197,94,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <CheckIcon size={26} color={COLORS.success} />
                </div>
                <div>
                  <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: COLORS.ink}}>{p.result}</div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 16, color: COLORS.muted, marginTop: 3}}>Bukan contoh. File-nya benar-benar dibuat.</div>
                </div>
              </div>

              <div style={{marginTop: 22, borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.025)', padding: '16px 18px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 12, color: COLORS.accent}}>laporan.md</div>
                  <div style={{marginLeft: 'auto', fontFamily: FONT_MONO, fontSize: 11, color: COLORS.dim}}>3 FILE → 1 HASIL</div>
                </div>
                {[0.92, 0.78, 0.86, 0.64].map((w, i) => (
                  <div key={i} style={{height: 8, width: `${w * 100}%`, borderRadius: 99, background: 'rgba(255,255,255,0.12)', marginBottom: 8}} />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 5. Hands                                                            */
/* ------------------------------------------------------------------ */

type HandsProps = {title: string; left: string; right: string; tools: string[]; badge: string};

export const CvaHands: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as HandsProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const left = pop(frame, 4, fps, 16, 120);
  const right = pop(frame, 12, fps, 16, 120);
  const tools = p.tools.map((_, i) => pop(frame, 24 + i * 14, fps, 14, 170));
  const glow = interpolate(Math.sin(frame / 12), [-1, 1], [0.3, 0.85]);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
          {p.title}
        </Kicker>
      </div>

      <div style={{position: 'absolute', top: 330, left: 54, width: 450, opacity: left, transform: `translateY(${(1 - left) * 24}px)`}}>
        <Card glow="#9ca3af" intensity={0.08} style={{height: 900, borderColor: 'rgba(255,255,255,0.1)'}}>
          <div style={{padding: '32px 28px', display: 'flex', flexDirection: 'column', height: '100%'}}>
            <Label size={30}>{p.left}</Label>
            <div style={{marginTop: 30, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 150, height: 150, borderRadius: 999, border: '1px dashed rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
                <div style={{width: 60, height: 60, borderRadius: 18, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.04)'}} />
                <div style={{position: 'absolute', bottom: -30, width: 2, height: 34, background: 'rgba(239,68,68,0.6)'}} />
                <div style={{position: 'absolute', bottom: -38, width: 16, height: 16, borderRadius: 999, border: '2px solid rgba(239,68,68,0.6)'}} />
              </div>
            </div>
            <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: COLORS.danger, textAlign: 'center'}}>TANGAN PUTUS</div>
          </div>
        </Card>
      </div>

      <div style={{position: 'absolute', top: 330, right: 54, width: 450, opacity: right, transform: `translateY(${(1 - right) * 24}px)`}}>
        <Card glow={COLORS.accent} intensity={0.24} style={{height: 900, borderColor: `rgba(103,232,249,${0.25 + glow * 0.18})`}}>
          <div style={{padding: '32px 28px', display: 'flex', flexDirection: 'column', height: '100%'}}>
            <Label size={30} color={COLORS.accent}>{p.right}</Label>
            <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14}}>
              {p.tools.map((tool, i) => (
                <div key={tool} style={{opacity: tools[i], transform: `translateX(${(1 - tools[i]) * 26}px)`, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 18px', borderRadius: 14, border: '1px solid rgba(103,232,249,0.26)', background: 'rgba(103,232,249,0.06)'}}>
                  <div style={{width: 38, height: 38, borderRadius: 10, background: 'rgba(103,232,249,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <SparkleIcon size={20} color={COLORS.accent} />
                  </div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 18, color: COLORS.ink}}>{tool}</div>
                  <div style={{marginLeft: 'auto', width: 10, height: 10, borderRadius: 999, background: COLORS.success, boxShadow: `0 0 12px ${COLORS.success}`}} />
                </div>
              ))}
            </div>
            <div style={{marginTop: 'auto', fontFamily: FONT, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: COLORS.success, textAlign: 'center'}}>TANGAN TERSAMBUNG</div>
          </div>
        </Card>
      </div>

      <div style={{position: 'absolute', top: 1290, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{padding: '13px 20px', borderRadius: 999, border: `1px solid rgba(103,232,249,${0.2 + glow * 0.14})`, background: 'rgba(103,232,249,0.05)', fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.7, color: COLORS.muted}}>
          {p.badge}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 6. Loop                                                             */
/* ------------------------------------------------------------------ */

type LoopProps = {title: string; nodes: string[]; badge: string};

export const CvaLoop: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as LoopProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = Math.floor(frame / 28) % 4;
  const error = frame > 70 && frame < 100;
  const done = frame >= 100;
  const center = pop(frame, 4, fps, 16, 120);
  const radius = 290;
  const cx = 540;
  const cy = 980;

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.accent} style={{fontSize: 21, letterSpacing: 7}}>
          {p.title}
        </Kicker>
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 420, height: 1120, opacity: center}}>
        <svg width={1080} height={1120} viewBox="0 0 1080 1120" style={{position: 'absolute', inset: 0}}>
          <circle cx={cx} cy={560} r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth={2} fill="none" strokeDasharray="6 10" />
        </svg>
        {p.nodes.map((node, i) => {
          const angle = -Math.PI / 2 + (i * Math.PI) / 2;
          const x = cx + Math.cos(angle) * radius;
          const y = 560 + Math.sin(angle) * radius;
          const on = active === i;
          const color = done ? COLORS.success : error && i === 2 ? COLORS.danger : on ? COLORS.accent : COLORS.dim;
          return (
            <div key={node} style={{position: 'absolute', left: x - 130, top: y - 58, width: 260, height: 116, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: '100%', height: '100%', borderRadius: 22, border: `1px solid ${on || done ? color : 'rgba(255,255,255,0.1)'}`, background: on ? 'rgba(103,232,249,0.08)' : 'rgba(255,255,255,0.025)', boxShadow: on ? `0 0 40px ${color}44` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, transform: `scale(${on ? 1.06 : 1})`}}>
                <div style={{width: 12, height: 12, borderRadius: 999, background: color, boxShadow: on ? `0 0 16px ${color}` : undefined}} />
                <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 1, color: on || done ? COLORS.ink : COLORS.muted}}>{node}</div>
              </div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: cx - 110, top: 560 - 70, width: 220, height: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 3, color: error ? COLORS.danger : done ? COLORS.success : COLORS.accent}}>
            {error ? 'ERROR' : done ? 'SELESAI' : 'LOOP'}
          </div>
          <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: COLORS.ink, marginTop: 4}}>{error ? '!' : done ? '✓' : '∞'}</div>
        </div>
      </div>

      <div style={{position: 'absolute', top: 1460, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{padding: '13px 20px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)', fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.7, color: COLORS.muted}}>
          {p.badge}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 7. Decision                                                         */
/* ------------------------------------------------------------------ */

type DecisionProps = {title: string; left: string; leftValue: string; right: string; rightValue: string; badge: string};

export const CvaDecision: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as DecisionProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const title = pop(frame, 4, fps, 16, 120);
  const left = pop(frame, 18, fps, 15, 150);
  const right = pop(frame, 42, fps, 15, 150);
  const badge = pop(frame, 100, fps, 16, 120);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: title, transform: `translateY(${(1 - title) * 18}px)`}}>
        <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, letterSpacing: -2, color: COLORS.ink, textAlign: 'center'}}>{p.title}</div>
      </div>

      <div style={{position: 'absolute', top: 400, left: 54, width: 450, opacity: left, transform: `translateY(${(1 - left) * 26}px)`}}>
        <Card glow="#9ca3af" intensity={0.08} style={{height: 760, borderColor: 'rgba(255,255,255,0.1)'}}>
          <div style={{padding: '34px 28px', display: 'flex', flexDirection: 'column', height: '100%'}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2, color: COLORS.dim}}>TETAP</div>
            <Label size={38} style={{marginTop: 18}}>{p.left}</Label>
            <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 14}}>
              <ArrowIcon size={30} color={COLORS.dim} />
              <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: COLORS.muted}}>{p.leftValue}</div>
            </div>
            <div style={{fontFamily: FONT_BODY, fontSize: 19, lineHeight: 1.5, color: COLORS.muted, marginTop: 22}}>
              Tugasnya sama, aturannya jelas. Cukup jawab.
            </div>
          </div>
        </Card>
      </div>

      <div style={{position: 'absolute', top: 400, right: 54, width: 450, opacity: right, transform: `translateY(${(1 - right) * 26}px)`}}>
        <Card glow={COLORS.accent} intensity={0.22} style={{height: 760, borderColor: 'rgba(103,232,249,0.28)'}}>
          <div style={{padding: '34px 28px', display: 'flex', flexDirection: 'column', height: '100%'}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2, color: COLORS.accent}}>BERUBAH</div>
            <Label size={38} color={COLORS.accent} style={{marginTop: 18}}>{p.right}</Label>
            <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 14}}>
              <ArrowIcon size={30} color={COLORS.accent} />
              <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: COLORS.ink}}>{p.rightValue}</div>
            </div>
            <div style={{fontFamily: FONT_BODY, fontSize: 19, lineHeight: 1.5, color: COLORS.muted, marginTop: 22}}>
              Tugasnya berubah, butuh aksi dan koreksi. Baru butuh agent.
            </div>
          </div>
        </Card>
      </div>

      <div style={{position: 'absolute', top: 735, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{width: 86, height: 86, borderRadius: 999, border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(8,10,14,0.94)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: COLORS.muted}}>?</div>
      </div>

      <div style={{position: 'absolute', top: 1270, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: badge}}>
        <div style={{padding: '13px 20px', borderRadius: 999, border: '1px solid rgba(103,232,249,0.2)', background: 'rgba(103,232,249,0.05)', fontFamily: FONT, fontSize: 12, fontWeight: 800, letterSpacing: 1.7, color: COLORS.muted}}>
          {p.badge}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 8. Reveal                                                           */
/* ------------------------------------------------------------------ */

type RevealProps = {
  title: string;
  line2: string;
  left: string;
  leftScore: string;
  right: string;
  rightScore: string;
  leftItems: string[];
  rightItems: string[];
};

export const CvaReveal: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as RevealProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const title = pop(frame, 4, fps, 14, 150);
  const line2 = pop(frame, 52, fps, 12, 180);
  const left = pop(frame, 16, fps, 16, 140);
  const right = pop(frame, 30, fps, 16, 140);
  const glow = interpolate(Math.sin(frame / 12), [-1, 1], [0.3, 0.8]);

  return (
    <CameraRig keys={[{at: 0, zoom: 1.06}, {at: 60, zoom: 1.0}]}>
      <AbsoluteFill>
        <div style={{position: 'absolute', top: 210, left: 60, right: 60, textAlign: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 62, fontWeight: 800, letterSpacing: -2.4, color: COLORS.ink, opacity: title, transform: `translateY(${(1 - title) * 20}px)`}}>
            {p.title}
          </div>
          <div style={{fontFamily: FONT, fontSize: 54, fontWeight: 800, letterSpacing: -2, color: COLORS.accent, marginTop: 8, opacity: line2, transform: `translateY(${(1 - line2) * 20}px)`, textShadow: `0 0 40px rgba(103,232,249,${0.2 + glow * 0.2})`}}>
            {p.line2}
          </div>
        </div>

        <div style={{position: 'absolute', top: 470, left: 54, width: 450, opacity: left, transform: `translateY(${(1 - left) * 24}px)`}}>
          <Card glow="#9ca3af" intensity={0.08} style={{height: 880, borderColor: 'rgba(255,255,255,0.1)'}}>
            <div style={{padding: '34px 28px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.muted}}>{p.left}</div>
              <div style={{fontFamily: FONT, fontSize: 150, fontWeight: 800, lineHeight: 1, color: COLORS.ink, marginTop: 20}}>{p.leftScore}</div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 30}}>
                {p.leftItems.map((item) => (
                  <div key={item} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)'}}>
                    <div style={{width: 9, height: 9, borderRadius: 999, background: COLORS.dim}} />
                    <div style={{fontFamily: FONT_MONO, fontSize: 17, color: COLORS.muted}}>{item}</div>
                  </div>
                ))}
              </div>
              <div style={{marginTop: 'auto', display: 'flex', gap: 8}}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{flex: 1, height: 10, borderRadius: 99, background: i < 1 ? COLORS.dim : 'rgba(255,255,255,0.08)'}} />
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div style={{position: 'absolute', top: 470, right: 54, width: 450, opacity: right, transform: `translateY(${(1 - right) * 24}px)`}}>
          <Card glow={COLORS.accent} intensity={0.24} style={{height: 880, borderColor: `rgba(103,232,249,${0.26 + glow * 0.18})`}}>
            <div style={{padding: '34px 28px', display: 'flex', flexDirection: 'column', height: '100%'}}>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: COLORS.accent}}>{p.right}</div>
              <div style={{fontFamily: FONT, fontSize: 150, fontWeight: 800, lineHeight: 1, color: COLORS.ink, marginTop: 20}}>{p.rightScore}</div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 30}}>
                {p.rightItems.map((item) => (
                  <div key={item} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 12, border: '1px solid rgba(103,232,249,0.24)', background: 'rgba(103,232,249,0.06)'}}>
                    <CheckIcon size={18} color={COLORS.success} />
                    <div style={{fontFamily: FONT_MONO, fontSize: 17, color: COLORS.ink}}>{item}</div>
                  </div>
                ))}
              </div>
              <div style={{marginTop: 'auto', display: 'flex', gap: 8}}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{flex: 1, height: 10, borderRadius: 99, background: COLORS.accent, boxShadow: `0 0 14px ${COLORS.accent}66`}} />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

/* ------------------------------------------------------------------ */
/* 9. Outro                                                            */
/* ------------------------------------------------------------------ */

type OutroProps = {brand: string; tagline: string; url: string; cta: string};

export const CvaOutro: React.FC<{scene: SceneData}> = ({scene}) => {
  const p = scene.props as unknown as OutroProps;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logo = pop(frame, 4, fps, 16, 120);
  const url = pop(frame, 26, fps, 16, 130);
  const cta = pop(frame, 44, fps, 14, 150);
  const glow = interpolate(Math.sin(frame / 12), [-1, 1], [0.3, 0.8]);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 430, left: 60, right: 60, opacity: logo, transform: `translateY(${(1 - logo) * 26}px)`}}>
        <Card glow={COLORS.accent} intensity={0.24} style={{borderColor: `rgba(103,232,249,${0.24 + glow * 0.16})`}}>
          <div style={{padding: '56px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{width: 120, height: 120, borderRadius: 34, border: '1px solid rgba(103,232,249,0.3)', background: 'rgba(103,232,249,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px rgba(103,232,249,${0.12 + glow * 0.12})`}}>
              <SparkleIcon size={68} color={COLORS.accent} />
            </div>
            <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 800, letterSpacing: 6, color: COLORS.ink, marginTop: 30}}>{p.brand}</div>
            <div style={{fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: 4, color: COLORS.dim, marginTop: 10}}>{p.tagline}</div>

            <div style={{marginTop: 44, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)', opacity: url, transform: `translateY(${(1 - url) * 14}px)`}}>
              <div style={{width: 9, height: 9, borderRadius: 999, background: COLORS.success, boxShadow: `0 0 12px ${COLORS.success}`}} />
              <div style={{fontFamily: FONT_MONO, fontSize: 17, color: COLORS.muted}}>{p.url}</div>
            </div>

            <div style={{marginTop: 30, opacity: cta, transform: `translateY(${(1 - cta) * 14}px)`, padding: '18px 30px', borderRadius: 999, background: COLORS.ink, color: '#08090c', fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 1.6}}>
              {p.cta} →
            </div>
          </div>
        </Card>
      </div>
      <div style={{position: 'absolute', top: 1390, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 13, fontWeight: 800, letterSpacing: 3.2, color: COLORS.dim}}>
        CHATBOT VS AGENT • 45 DETIK
      </div>
    </AbsoluteFill>
  );
};
