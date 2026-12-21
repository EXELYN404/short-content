import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {GlassCard} from '../components/GlassCard';
import {ArrowIcon, Kicker, Pill} from '../components/ui';
import {localCue, usePop} from '../lib';
import {COLORS, FONT} from '../theme';
import {SceneData} from '../types';

type Tool = {name: string; url: string; tag: string; cue?: string};
type ToolsProps = {
  kicker: string;
  title: string;
  tools: Tool[];
  source: string;
};

const LinkIcon: React.FC<{color: string}> = ({color}) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9M14 10a5 5 0 0 0-7.1 0l-2.4 2.4a5 5 0 0 0 7.1 7.1l1.4-1.4"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const splitTitle = (title: string): string[] => {
  const words = title.split(' ');
  if (words.length <= 2) return [title];
  const middle = Math.ceil(words.length / 2);
  return [words.slice(0, middle).join(' '), words.slice(middle).join(' ')];
};

export const ToolsGrid: React.FC<{scene: SceneData}> = ({scene}) => {
  const props = scene.props as unknown as ToolsProps;
  const frame = useCurrentFrame();
  const cueIds = props.tools.map((tool, i) => tool.cue ?? ['openhands', 'crewai', 'autogpt'][i] ?? `tool${i}`);
  const accents = [COLORS.accent, COLORS.violet, COLORS.success];
  const titleIn = usePop(2);
  const titleLines = splitTitle(props.title);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 244, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Kicker color={COLORS.dim}>{props.kicker}</Kicker>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 286,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 24}px)`,
        }}
      >
        {titleLines.map((line) => (
          <div
            key={line}
            style={{
              fontFamily: FONT,
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: -2.5,
              lineHeight: 1.04,
              color: COLORS.ink,
            }}
          >
            {line}
          </div>
        ))}
        <Pill active color={COLORS.success} style={{fontSize: 17, padding: '8px 16px', letterSpacing: 2, marginTop: 14}}>
          GRATIS UNTUK DICOBA
        </Pill>
      </div>

      <div style={{position: 'absolute', top: 570, left: 120, width: 840}}>
        {props.tools.map((tool, i) => {
          const start = localCue(scene, cueIds[i], 20 + i * 40);
          const pop = usePop(start, {damping: 16, stiffness: 150});
          const active = frame >= start;
          const reveal = active ? pop : 0;
          const accent = accents[i];
          return (
            <div
              key={tool.name}
              style={{
                marginBottom: 26,
                opacity: 0.3 + reveal * 0.7,
                transform: active
                  ? `translateY(${(1 - reveal) * 10}px) scale(${0.97 + reveal * 0.03})`
                  : 'scale(0.985)',
              }}
            >
              <GlassCard intensity={0.14} glow={accent} style={{height: 196, borderColor: `${accent}44`}}>
                <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 28px', gap: 22}}>
                  <div
                    style={{
                      width: 76,
                      height: 76,
                      borderRadius: 22,
                      background: `linear-gradient(150deg, ${accent}33, rgba(255,255,255,0.03))`,
                      border: `1px solid ${accent}66`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONT,
                      fontSize: 34,
                      fontWeight: 800,
                      color: accent,
                    }}
                  >
                    {tool.name.slice(0, 1)}
                  </div>
                  <div style={{flex: 1, minWidth: 0}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                      <span style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: COLORS.ink, letterSpacing: -0.5}}>
                        {tool.name}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT,
                          fontSize: 13,
                          fontWeight: 800,
                          letterSpacing: 1.5,
                          color: accent,
                          border: `1px solid ${accent}55`,
                          background: `${accent}14`,
                          borderRadius: 999,
                          padding: '4px 10px',
                        }}
                      >
                        {tool.tag}
                      </span>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 8}}>
                      <LinkIcon color={COLORS.dim} />
                      <span style={{fontFamily: FONT, fontSize: 21, color: COLORS.muted}}>{tool.url}</span>
                    </div>
                  </div>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      border: `1px solid ${COLORS.border}`,
                      background: 'rgba(255,255,255,0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: reveal,
                    }}
                  >
                    <ArrowIcon size={22} color={accent} />
                  </div>
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 1290,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: FONT,
          fontSize: 19,
          color: COLORS.dim,
          letterSpacing: 0.3,
        }}
      >
        {props.source}
      </div>
    </AbsoluteFill>
  );
};
