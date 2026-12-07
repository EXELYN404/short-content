import React from 'react';
import {
  BrandSlot,
  Callout,
  ChapterChip,
  Counter,
  Divider,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassInput,
  GlassPill,
  GlassToggle,
  GlassTooltip,
  KaraokeCaption,
  Loader,
  LowerThird,
  ProgressBar,
  Skeleton,
  StatCard,
  StatusBadge,
  Subtitle,
  Watermark,
} from './components';
import {Icon} from './icons/Icon';
import {ICON_NAMES} from './icons/registry';
import {KineticHeadline, KineticText, TEXT_PRESETS, TextPresetName} from './text-presets/KineticText';

export type AssetKind = 'component' | 'text-preset' | 'icon' | 'diagram' | 'background' | 'transition' | 'mockup';

export type AssetEntry = {
  kind: AssetKind;
  name: string;
  label: string;
  description?: string;
  render: () => React.ReactNode;
};

const SAMPLE = 'Satu perintah, tim AI langsung kerja.';
const KEYWORDS = ['AI', 'kerja'];

const textPresetEntries: AssetEntry[] = TEXT_PRESETS.map((p) => ({
  kind: 'text-preset',
  name: p.name,
  label: p.label,
  description: p.use,
  render: () => (
    <KineticText
      preset={p.name as TextPresetName}
      text={p.name === 'strike-replace' ? 'CHATBOT BIASA' : SAMPLE}
      keywords={KEYWORDS}
      startAt={0}
      size={72}
      width={880}
      value={87}
      suffix="%"
    />
  ),
}));

const iconEntries: AssetEntry[] = ICON_NAMES.map((name) => ({
  kind: 'icon',
  name,
  label: name,
  render: () => <Icon name={name} size={280} strokeWidth={1.2} draw glow />,
}));

const componentEntries: AssetEntry[] = [
  {
    kind: 'component',
    name: 'glass-card',
    label: 'GlassCard',
    render: () => (
      <GlassCard variant="md">
        <div style={{fontFamily: '"Plus Jakarta Sans"', fontSize: 46, fontWeight: 800, color: '#fff'}}>Liquid glass card</div>
        <div style={{fontFamily: 'Inter', fontSize: 28, color: 'rgba(255,255,255,0.6)'}}>Blur 24px, fill 6%, border 14%, radius 26.</div>
      </GlassCard>
    ),
  },
  {kind: 'component', name: 'glass-pill', label: 'GlassPill', render: () => <GlassPill label="AGENT" active icon={<Icon name="sparkle" size={26} />} />},
  {kind: 'component', name: 'glass-button', label: 'GlassButton', render: () => <GlassButton label="Mulai sekarang" state="hover" icon={<Icon name="play" size={26} />} />},
  {kind: 'component', name: 'glass-input', label: 'GlassInput', render: () => <GlassInput value="Buat landing page untuk kopi" typingFrames={20} />},
  {kind: 'component', name: 'glass-toggle', label: 'GlassToggle', render: () => <GlassToggle on label="Agent mode" />},
  {kind: 'component', name: 'glass-tooltip', label: 'GlassTooltip', render: () => <GlassTooltip text="Agen memakai tool ini untuk membaca file." />},
  {kind: 'component', name: 'glass-badge', label: 'GlassBadge', render: () => <GlassBadge label="NEW" tone="solid" />},
  {kind: 'component', name: 'brand-slot', label: 'BrandSlot', render: () => <BrandSlot label="YOUR LOGO" size={160} />},
  {kind: 'component', name: 'chapter-chip', label: 'ChapterChip', render: () => <ChapterChip index={3} total={10} name="Definisi" />},
  {kind: 'component', name: 'progress-bar', label: 'ProgressBar', render: () => <ProgressBar steps={10} active={4} width={520} />},
  {kind: 'component', name: 'lower-third', label: 'LowerThird', render: () => <LowerThird name="Raka Pratama" role="AI Engineer · EXELYN" align="center" />},
  {kind: 'component', name: 'watermark', label: 'Watermark', render: () => <Watermark handle="@exelyn" opacity={0.8} />},
  {kind: 'component', name: 'subtitle', label: 'Subtitle', render: () => <Subtitle text="Ini contoh subtitle pendukung di bawah headline." />},
  {kind: 'component', name: 'divider', label: 'Divider', render: () => <div style={{width: 640}}><Divider /></div>},
  {kind: 'component', name: 'callout-box', label: 'Callout · box', render: () => <div style={{position: 'relative', width: 420, height: 140}}><Callout kind="box" width={400} height={120} label="fokus" /></div>},
  {kind: 'component', name: 'callout-ring', label: 'Callout · ring', render: () => <div style={{position: 'relative', width: 300, height: 300}}><Callout kind="ring" x={150} y={150} radius={110} /></div>},
  {kind: 'component', name: 'callout-arrow', label: 'Callout · arrow', render: () => <div style={{position: 'relative', width: 300, height: 200}}><Callout kind="arrow" width={260} height={140} /></div>},
  {kind: 'component', name: 'callout-underline', label: 'Callout · underline', render: () => <div style={{position: 'relative', width: 460, height: 60}}><Callout kind="underline" width={420} /></div>},
  {kind: 'component', name: 'callout-bracket', label: 'Callout · bracket', render: () => <div style={{position: 'relative', width: 420, height: 160}}><Callout kind="bracket" width={400} height={140} label="01" /></div>},
  {kind: 'component', name: 'counter', label: 'Counter', render: () => <Counter value={12840} suffix="+" size={150} />},
  {kind: 'component', name: 'stat-card', label: 'StatCard', render: () => <StatCard label="Waktu hemat" value={92} suffix="%" delta="+3.4x" />},
  {kind: 'component', name: 'status-badge', label: 'StatusBadge', render: () => <StatusBadge label="NEW" />},
  {kind: 'component', name: 'loader-ring', label: 'Loader · ring', render: () => <Loader variant="ring" label="thinking…" />},
  {kind: 'component', name: 'loader-dots', label: 'Loader · dots', render: () => <Loader variant="dots" />},
  {kind: 'component', name: 'loader-bars', label: 'Loader · bars', render: () => <Loader variant="bars" />},
  {kind: 'component', name: 'skeleton', label: 'Skeleton', render: () => <div style={{width: 560}}><Skeleton lines={4} /></div>},
  {
    kind: 'component',
    name: 'karaoke-caption',
    label: 'KaraokeCaption',
    render: () => <KaraokeCaption text="agen ini membaca file lalu menulis kode sendiri" startAt={0} durationSeconds={4} size={54} mode="highlight" />,
  },
  {
    kind: 'component',
    name: 'kinetic-headline',
    label: 'KineticHeadline',
    render: () => <KineticHeadline setup="Bab 02 · Definisi" headline="Agen AI bekerja, bukan cuma menjawab." keywords={['bekerja']} />,
  },
];

export const ASSET_REGISTRY: AssetEntry[] = [...componentEntries, ...textPresetEntries, ...iconEntries];

export const ASSETS_BY_KIND = ASSET_REGISTRY.reduce<Record<string, AssetEntry[]>>((acc, a) => {
  (acc[a.kind] ??= []).push(a);
  return acc;
}, {});

export const assetCounts = () =>
  Object.fromEntries(Object.entries(ASSETS_BY_KIND).map(([k, v]) => [k, v.length])) as Record<AssetKind, number>;
