export type CaptionWord = {
  text: string;
  startFrame: number;
  endFrame: number;
};

export type CaptionChunk = {
  startFrame: number;
  endFrame: number;
  words: CaptionWord[];
};

export type Cue = {
  startFrame: number;
  endFrame: number;
};

export type SceneData = {
  id: string;
  component: string;
  startFrame: number;
  endFrame: number;
  cues: Record<string, Cue>;
  props: Record<string, unknown>;
};

export type VideoProps = {
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  audio: string;
  hasLogo: boolean;
  captions: {chunks: CaptionChunk[]};
  scenes: SceneData[];
};
