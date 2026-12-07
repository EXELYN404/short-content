import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BLUR, COLOR, FONT_FAMILY, GLASS, RADIUS, SPACE, TYPE} from '../tokens';
import {easeInOut, idle, usePhase} from '../tokens/motion';

type BaseProps = {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  enterAt?: number;
  exitAt?: number;
  idle?: boolean;
  className?: string;
};

const surface = (radius: number, blur: number = BLUR.glass, strong: boolean = false): React.CSSProperties => ({
  position: 'relative',
  background: strong ? COLOR.glassFillStrong : COLOR.glassFill,
  border: `1px solid ${strong ? COLOR.strokeStrong : COLOR.stroke}`,
  borderRadius: radius,
  backdropFilter: `blur(${blur}px) saturate(120%)`,
  WebkitBackdropFilter: `blur(${blur}px) saturate(120%)`,
  boxShadow: `${GLASS.innerShadow}, ${GLASS.outerShadow}`,
  overflow: 'hidden',
  color: COLOR.text,
  fontFamily: FONT_FAMILY.body,
});

export const Specular: React.FC<{radius?: number; opacity?: number}> = ({radius = RADIUS.lg, opacity = 1}) => (
  <>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: radius,
        background: GLASS.specular,
        opacity,
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: '10%',
        right: '10%',
        top: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${COLOR.specular}, transparent)`,
        pointerEvents: 'none',
      }}
    />
  </>
);

export const GlassSurface: React.FC<
  BaseProps & {radius?: number; blur?: number; strong?: boolean; glow?: number}
> = ({children, style, radius = RADIUS.lg, blur = BLUR.glass, strong = false, glow = 0}) => (
  <div
    style={{
      ...surface(radius, blur, strong),
      boxShadow: `${GLASS.innerShadow}, ${GLASS.outerShadow}${glow ? `, 0 0 ${glow}px ${COLOR.glowSoft}` : ''}`,
      ...style,
    }}
  >
    <Specular radius={radius} />
    <div style={{position: 'relative', zIndex: 1}}>{children}</div>
  </div>
);

const CARD_VARIANTS = {
  sm: {width: 420, padding: SPACE.lg, radius: RADIUS.md},
  md: {width: 620, padding: SPACE.xl, radius: RADIUS.lg},
  wide: {width: 936, padding: SPACE.xl, radius: RADIUS.lg},
  tall: {width: 620, padding: SPACE.xl, radius: RADIUS.xl, minHeight: 640},
  full: {width: '100%' as const, padding: SPACE.xl, radius: RADIUS.lg},
} as const;

export type CardVariant = keyof typeof CARD_VARIANTS;

export const GlassCard: React.FC<
  BaseProps & {variant?: CardVariant; glow?: number; align?: React.CSSProperties['alignItems']}
> = ({children, style, variant = 'md', enterAt, exitAt, idle: doIdle = true, glow = 0, align = 'stretch'}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 34});
  const v = CARD_VARIANTS[variant];
  return (
    <div
      style={{
        ...surface(v.radius),
        width: v.width,
        padding: v.padding,
        minHeight: 'minHeight' in v ? v.minHeight : undefined,
        display: 'flex',
        flexDirection: 'column',
        alignItems: align,
        gap: SPACE.md,
        opacity: phase.opacity,
        transform: `translateY(${phase.y + (doIdle ? idle(frame, 3, 0.018) : 0)}px) scale(${phase.scale})`,
        filter: phase.blur > 0.05 ? `blur(${phase.blur}px)` : undefined,
        boxShadow: `${GLASS.innerShadow}, ${GLASS.outerShadow}${glow ? `, 0 0 ${glow}px ${COLOR.glowSoft}` : ''}`,
        ...style,
      }}
    >
      <Specular radius={v.radius} />
      <div style={{position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: SPACE.md, width: '100%', alignItems: align}}>
        {children}
      </div>
    </div>
  );
};

export const GlassPill: React.FC<
  BaseProps & {label: React.ReactNode; icon?: React.ReactNode; active?: boolean; size?: 'sm' | 'md'}
> = ({label, icon, active = false, size = 'md', enterAt, exitAt, idle: doIdle = true, style}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 14, enterScale: 0.9});
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: SPACE.xs,
        padding: size === 'sm' ? `8px 16px` : `12px 24px`,
        borderRadius: RADIUS.pill,
        background: active ? COLOR.glassFillStrong : COLOR.glassFillSoft,
        border: `1px solid ${active ? COLOR.strokeStrong : COLOR.stroke}`,
        backdropFilter: `blur(${BLUR.glass}px)`,
        WebkitBackdropFilter: `blur(${BLUR.glass}px)`,
        boxShadow: `inset 0 1px 0 ${COLOR.glassInner}`,
        color: active ? COLOR.white : COLOR.textSoft,
        fontFamily: FONT_FAMILY.body,
        fontSize: size === 'sm' ? 24 : 28,
        fontWeight: 600,
        letterSpacing: '0.02em',
        opacity: phase.opacity,
        transform: `translateY(${phase.y + (doIdle ? idle(frame, 2, 0.02) : 0)}px) scale(${phase.scale})`,
        ...style,
      }}
    >
      {icon}
      {label}
    </div>
  );
};

export const GlassChip = GlassPill;

export const GlassButton: React.FC<
  BaseProps & {label: string; state?: 'normal' | 'hover' | 'press'; icon?: React.ReactNode; width?: number}
> = ({label, state = 'normal', icon, width, enterAt, exitAt, style}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 18, enterScale: 0.94});
  const press = state === 'press' ? 0.96 : state === 'hover' ? 1.02 : 1;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACE.sm,
        width,
        padding: `22px 40px`,
        borderRadius: RADIUS.pill,
        background: state === 'normal' ? COLOR.glassFillSoft : COLOR.glassFillStrong,
        border: `1px solid ${state === 'normal' ? COLOR.stroke : COLOR.strokeStrong}`,
        backdropFilter: `blur(${BLUR.glass}px)`,
        boxShadow:
          state === 'hover'
            ? `inset 0 1px 0 ${COLOR.glassInner}, 0 0 40px ${COLOR.glowSoft}`
            : `inset 0 1px 0 ${COLOR.glassInner}`,
        color: COLOR.white,
        fontFamily: FONT_FAMILY.body,
        fontSize: 30,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        opacity: phase.opacity,
        transform: `translateY(${phase.y + idle(frame, 2, 0.024)}px) scale(${phase.scale * press})`,
        ...style,
      }}
    >
      {icon}
      {label}
    </div>
  );
};

export const GlassInput: React.FC<
  BaseProps & {value: string; placeholder?: string; typingFrames?: number; startAt?: number; caret?: boolean; width?: number}
> = ({value, placeholder = 'Tulis prompt…', typingFrames = 45, startAt = 0, caret = true, width = 700, enterAt, exitAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phase = usePhase({enterAt, exitAt, enterY: 20});
  const typed = interpolate(frame, [startAt, startAt + typingFrames], [0, value.length], {
    easing: easeInOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const text = value.slice(0, Math.round(typed));
  const blink = caret ? (Math.floor(frame / (fps * 0.45)) % 2 === 0 ? 1 : 0) : 0;
  return (
    <div
      style={{
        ...surface(RADIUS.pill, BLUR.glassSoft),
        width,
        padding: `26px 34px`,
        display: 'flex',
        alignItems: 'center',
        gap: SPACE.sm,
        opacity: phase.opacity,
        transform: `translateY(${phase.y}px) scale(${phase.scale})`,
      }}
    >
      <div style={{flex: 1, fontFamily: FONT_FAMILY.mono, fontSize: 26, color: text ? COLOR.text : COLOR.textMuted}}>
        {text || placeholder}
        {caret ? <span style={{opacity: blink, color: COLOR.white}}>▍</span> : null}
      </div>
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: RADIUS.pill,
          border: `1px solid ${COLOR.strokeStrong}`,
          background: COLOR.glassFillStrong,
          display: 'grid',
          placeItems: 'center',
          color: COLOR.white,
          fontSize: 26,
        }}
      >
        ↑
      </div>
    </div>
  );
};

export const GlassToggle: React.FC<BaseProps & {on?: boolean; label?: string}> = ({on = true, label, enterAt, exitAt}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 12});
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: SPACE.sm, opacity: phase.opacity, transform: `translateY(${phase.y}px)`}}>
      <div
        style={{
          width: 96,
          height: 52,
          borderRadius: RADIUS.pill,
          border: `1px solid ${COLOR.strokeStrong}`,
          background: on ? COLOR.glassFillStrong : COLOR.glassFillSoft,
          position: 'relative',
          boxShadow: `inset 0 1px 0 ${COLOR.glassInner}${on ? `, 0 0 28px ${COLOR.glowSoft}` : ''}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 5,
            left: on ? 49 : 5,
            width: 42,
            height: 42,
            borderRadius: RADIUS.pill,
            background: on ? COLOR.white : COLOR.textMuted,
            boxShadow: on ? `0 0 18px ${COLOR.glow}` : 'none',
          }}
        />
      </div>
      {label ? <span style={{fontFamily: FONT_FAMILY.body, fontSize: 26, color: COLOR.textSoft}}>{label}</span> : null}
    </div>
  );
};

export const GlassTooltip: React.FC<BaseProps & {text: string; width?: number}> = ({text, width = 320, enterAt, exitAt, idle: doIdle = true}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 16, enterScale: 0.92});
  return (
    <div style={{position: 'relative', opacity: phase.opacity, transform: `translateY(${phase.y + (doIdle ? idle(frame, 3, 0.03) : 0)}px) scale(${phase.scale})`}}>
      <div style={{...surface(RADIUS.md, BLUR.glassSoft), width, padding: `18px 24px`}}>
        <Specular radius={RADIUS.md} />
        <div style={{position: 'relative', fontFamily: FONT_FAMILY.body, fontSize: 24, color: COLOR.text, lineHeight: 1.35}}>{text}</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 40,
          bottom: -8,
          width: 16,
          height: 16,
          background: COLOR.glassFill,
          borderRight: `1px solid ${COLOR.stroke}`,
          borderBottom: `1px solid ${COLOR.stroke}`,
          transform: 'rotate(45deg)',
        }}
      />
    </div>
  );
};

export const GlassBadge: React.FC<BaseProps & {label: string; tone?: 'solid' | 'outline'}> = ({label, tone = 'outline', enterAt, exitAt}) => {
  const frame = useCurrentFrame();
  const phase = usePhase({enterAt, exitAt, enterY: 8, enterScale: 0.85});
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '8px 16px',
        borderRadius: RADIUS.pill,
        background: tone === 'solid' ? COLOR.white : 'transparent',
        color: tone === 'solid' ? COLOR.bgDeep : COLOR.textSoft,
        border: `1px solid ${tone === 'solid' ? COLOR.white : COLOR.strokeStrong}`,
        fontFamily: FONT_FAMILY.body,
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        opacity: phase.opacity,
        transform: `translateY(${phase.y + idle(frame, 1.5, 0.03)}px) scale(${phase.scale})`,
      }}
    >
      {label}
    </span>
  );
};

/** Generic logo slot. Never ships a real brand mark: drop your own logo in. */
export const BrandSlot: React.FC<
  {label?: string; size?: number; shape?: 'rounded' | 'circle' | 'square'; style?: React.CSSProperties}
> = ({label = 'LOGO', size = 96, shape = 'rounded', style}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: shape === 'circle' ? '50%' : shape === 'square' ? 8 : size * 0.26,
      border: `1px dashed ${COLOR.strokeStrong}`,
      background: COLOR.glassFillSoft,
      display: 'grid',
      placeItems: 'center',
      color: COLOR.textMuted,
      fontFamily: FONT_FAMILY.body,
      fontSize: Math.max(11, size * 0.16),
      fontWeight: 700,
      letterSpacing: '0.14em',
      ...style,
    }}
  >
    {label}
  </div>
);

export const Divider: React.FC<{width?: number | string; vertical?: boolean; enterAt?: number; draw?: boolean}> = ({
  width = '100%',
  vertical = false,
  enterAt = 0,
  draw = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = interpolate(frame, [enterAt, enterAt + fps * 0.5], [0, 1], {
    easing: easeInOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shown = draw ? p : 1;
  return (
    <div
      style={{
        width: vertical ? 1 : width,
        height: vertical ? width : 1,
        background: `linear-gradient(${vertical ? '180deg' : '90deg'}, transparent, ${COLOR.strokeStrong} 20%, ${COLOR.strokeStrong} 80%, transparent)`,
        transform: vertical ? `scaleY(${shown})` : `scaleX(${shown})`,
        transformOrigin: 'left center',
      }}
    />
  );
};

export const TextToken: React.FC<{children: React.ReactNode; size?: number; weight?: number; color?: string; mono?: boolean; style?: React.CSSProperties}> = ({
  children,
  size = TYPE.body.size,
  weight = TYPE.body.weight,
  color = COLOR.text,
  mono = false,
  style,
}) => (
  <span
    style={{
      fontFamily: mono ? FONT_FAMILY.mono : FONT_FAMILY.body,
      fontSize: size,
      fontWeight: weight,
      color,
      letterSpacing: '-0.01em',
      ...style,
    }}
  >
    {children}
  </span>
);
