import React from 'react';
import {SceneData} from './types';
import {HookChat} from './scenes/HookChat';
import {BrandIntro} from './scenes/BrandIntro';
import {ConceptCompare} from './scenes/ConceptCompare';
import {AgentSimulation} from './scenes/AgentSimulation';
import {ToolsGrid} from './scenes/ToolsGrid';
import {OutroCTA} from './scenes/OutroCTA';

export const SceneRenderer: React.FC<{scene: SceneData; hasLogo?: boolean}> = ({scene, hasLogo = false}) => {
  switch (scene.component) {
    case 'HookChat':
      return <HookChat scene={scene} />;
    case 'BrandIntro':
      return <BrandIntro scene={scene} hasLogo={hasLogo} />;
    case 'ConceptCompare':
      return <ConceptCompare scene={scene} />;
    case 'AgentSimulation':
      return <AgentSimulation scene={scene} />;
    case 'ToolsGrid':
      return <ToolsGrid scene={scene} />;
    case 'OutroCTA':
      return <OutroCTA scene={scene} hasLogo={hasLogo} />;
    default:
      return null;
  }
};
