import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from './components/Background';
import {ParallaxDepth} from './components/ParallaxDepth';
import {KaraokeCaptions} from './components/KaraokeCaptions';
import {SceneFrame} from './components/SceneFrame';
import {Watermark} from './components/Watermark';
import {SceneRenderer} from './SceneRenderer';
import {COLORS} from './theme';
import {VideoProps} from './types';

const ProgressBar: React.FC<{total: number}> = ({total}) => {
  const frame = useCurrentFrame();
  const pct = Math.min(1, frame / Math.max(1, total - 1));
  return (
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'rgba(255,255,255,0.06)'}}>
      <div
        style={{
          height: '100%',
          width: `${pct * 100}%`,
          background: `linear-gradient(90deg, ${COLORS.accentDeep}, ${COLORS.accent}, ${COLORS.violet})`,
          boxShadow: `0 0 18px ${COLORS.accent}`,
        }}
      />
    </div>
  );
};

export const ExelynVideo: React.FC<VideoProps> = ({scenes, captions, audio, durationInFrames, hasLogo}) => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, overflow: 'hidden'}}>
      <Background />
      <ParallaxDepth />
      <Watermark />

      {scenes.map((scene) => {
        const duration = Math.max(1, scene.endFrame - scene.startFrame);
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={duration}
            name={scene.id}
            layout="none"
          >
            <SceneFrame duration={duration} enter={scene.id !== 'hook'}>
              <SceneRenderer scene={scene} hasLogo={hasLogo} />
            </SceneFrame>
          </Sequence>
        );
      })}

      <KaraokeCaptions chunks={captions.chunks} />
      <ProgressBar total={durationInFrames} />
      <Audio src={staticFile(audio)} />
    </AbsoluteFill>
  );
};
