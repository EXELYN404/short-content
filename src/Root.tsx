import React from 'react';
import {CalculateMetadataFunction, Composition} from 'remotion';
import videoData from '../public/video-data.json';
import cvaData from '../public/cva-data.json';
import {ExelynVideo} from './Video';
import {KineticVideo} from './kinetic/Kinetic';
import {ExelynThumbnail} from './Thumbnail';
import {VideoProps} from './types';
import './fonts';

const defaultProps = videoData as unknown as VideoProps;
const cvaProps = cvaData as unknown as VideoProps;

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
      id="KineticExplainer"
      component={KineticVideo}
      durationInFrames={defaultProps.durationInFrames}
      fps={defaultProps.fps}
      width={defaultProps.width}
      height={defaultProps.height}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
    <Composition
      id="ChatbotVsAgent"
      component={ExelynVideo}
      durationInFrames={cvaProps.durationInFrames}
      fps={cvaProps.fps}
      width={cvaProps.width}
      height={cvaProps.height}
      defaultProps={cvaProps}
      calculateMetadata={calculateMetadata}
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
