import React from 'react';
import {SceneData} from './types';
import {HookChat} from './scenes/HookChat';
import {BrandIntro} from './scenes/BrandIntro';
import {ConceptCompare} from './scenes/ConceptCompare';
import {AgentSimulation} from './scenes/AgentSimulation';
import {ToolsGrid} from './scenes/ToolsGrid';
import {OutroCTA} from './scenes/OutroCTA';
import {RoleHook} from './scenes/RoleHook';
import {RoleBrand} from './scenes/RoleBrand';
import {RoleLayers} from './scenes/RoleLayers';
import {RoleSimulation} from './scenes/RoleSimulation';
import {RoleOutput} from './scenes/RoleOutput';
import {RoleOutro} from './scenes/RoleOutro';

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
    case 'RoleHook':
      return <RoleHook scene={scene} />;
    case 'RoleBrand':
      return <RoleBrand scene={scene} hasLogo={hasLogo} />;
    case 'RoleLayers':
      return <RoleLayers scene={scene} />;
    case 'RoleSimulation':
      return <RoleSimulation scene={scene} />;
    case 'RoleOutput':
      return <RoleOutput scene={scene} />;
    case 'RoleOutro':
      return <RoleOutro scene={scene} hasLogo={hasLogo} />;
    default:
      return null;
  }
};
