import React from 'react';
import {CalculateMetadataFunction, Composition} from 'remotion';
import videoData from '../public/video-data.json';
import {ExelynVideo} from './Video';
import {ExelynThumbnail} from './Thumbnail';
import {TestHarness, TestHarnessProps} from './asset-compositions/TestHarness';
import {VideoProps} from './types';
import './fonts';

const defaultProps = videoData as unknown as VideoProps;

const calculateMetadata: CalculateMetadataFunction<VideoProps> = ({props}) => ({
  durationInFrames: props.durationInFrames,
  fps: props.fps,
  width: props.width,
  height: props.height,
});

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ExelynAIAgent"
      component={ExelynVideo}
      durationInFrames={defaultProps.durationInFrames}
      fps={defaultProps.fps}
      width={defaultProps.width}
      height={defaultProps.height}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
    <Composition
      id="AssetTest"
      component={TestHarness}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{kind: 'component', name: 'glass-card'} as TestHarnessProps}
    />
    <Composition
      id="ExelynThumbnail"
      component={ExelynThumbnail}
      durationInFrames={1}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
