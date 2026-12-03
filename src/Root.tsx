import React from 'react';
import {CalculateMetadataFunction, Composition} from 'remotion';
import videoData from '../public/video-data.json';
import {ExelynVideo} from './Video';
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
);
