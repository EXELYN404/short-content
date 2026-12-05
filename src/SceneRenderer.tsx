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
import {VibeHook} from './scenes/VibeHook';
import {VibeApp} from './scenes/VibeApp';
import {VibeMagic} from './scenes/VibeMagic';
import {VibeAgent} from './scenes/VibeAgent';
import {VibePreview} from './scenes/VibePreview';
import {VibeResult} from './scenes/VibeResult';
import {VibeWarning} from './scenes/VibeWarning';
import {VibeOutro} from './scenes/VibeOutro';
import {VersusHook} from './scenes/VersusHook';
import {VersusPosition} from './scenes/VersusPosition';
import {VersusFeatures} from './scenes/VersusFeatures';
import {VersusSecurity} from './scenes/VersusSecurity';
import {VersusVerdict} from './scenes/VersusVerdict';
import {VersusOutro} from './scenes/VersusOutro';
import {
  MultiAgentHook,
  MultiAgentProblem,
  MultiAgentTransform,
  MultiAgentSim,
  MultiAgentOutro,
} from './scenes/MultiAgentSwarm';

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
    case 'VibeHook':
      return <VibeHook scene={scene} />;
    case 'VibeApp':
      return <VibeApp scene={scene} />;
    case 'VibeMagic':
      return <VibeMagic scene={scene} />;
    case 'VibeAgent':
      return <VibeAgent scene={scene} />;
    case 'VibePreview':
      return <VibePreview scene={scene} />;
    case 'VibeResult':
      return <VibeResult scene={scene} />;
    case 'VibeWarning':
      return <VibeWarning scene={scene} />;
    case 'VibeOutro':
      return <VibeOutro scene={scene} hasLogo={hasLogo} />;
    case 'VersusHook':
      return <VersusHook scene={scene} />;
    case 'VersusPosition':
      return <VersusPosition scene={scene} />;
    case 'VersusFeatures':
      return <VersusFeatures scene={scene} />;
    case 'VersusSecurity':
      return <VersusSecurity scene={scene} />;
    case 'VersusVerdict':
      return <VersusVerdict scene={scene} />;
    case 'VersusOutro':
      return <VersusOutro scene={scene} hasLogo={hasLogo} />;
    case 'Hook':
      return <MultiAgentHook scene={scene} />;
    case 'MasalahChatbot':
      return <MultiAgentProblem scene={scene} />;
    case 'TransformasiSwarm':
      return <MultiAgentTransform scene={scene} />;
    case 'SimulasiAgen':
      return <MultiAgentSim scene={scene} />;
    case 'PenutupCTA':
      return <MultiAgentOutro scene={scene} />;
    default:
      return null;
  }
};
