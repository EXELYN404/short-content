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
import {CvaHook, CvaTask, CvaChatbot, CvaAgent, CvaHands, CvaLoop, CvaDecision, CvaReveal, CvaOutro} from './scenes/CvaScenes';
import {GvaHook, GvaNews, GvaPrice, GvaTools, GvaSource, GvaOutro} from './scenes/GvaScenes';
import {SketchHook, SketchSketch, SketchUpload, SketchBuild, SketchPreview, SketchInteract, SketchPayoff, SketchCTA} from './scenes/SketchScenes';
import {RepoHook, RepoProblem, RepoPipeline, RepoDemo, RepoFacts} from './scenes/RepoScenes';
import {MemoryHook, MemoryProblem, MemoryDaily, MemoryProfile, MemoryArchive, MemoryCTA} from './scenes/MemoryScenes';
import {HonestyHook, HonestyTest1, HonestyWhy, HonestyTest2, HonestyRules, HonestyCTA} from './scenes/HonestyScenes';
import {OfflineHook, OfflineInstall, OfflineModel, OfflineRun, OfflinePerks, OfflineCTA} from './scenes/OfflineScenes';
import {VersusHook} from './scenes/VersusHook';
import {VersusPosition} from './scenes/VersusPosition';
import {VersusFeatures} from './scenes/VersusFeatures';
import {VersusSecurity} from './scenes/VersusSecurity';
import {VersusVerdict} from './scenes/VersusVerdict';
import {VersusOutro} from './scenes/VersusOutro';

export const SceneRenderer: React.FC<{scene: SceneData; hasLogo?: boolean}> = ({scene, hasLogo = false}) => {
  switch (scene.component) {
    case 'RepoHook':
      return <RepoHook scene={scene} />;
    case 'RepoProblem':
      return <RepoProblem scene={scene} />;
    case 'RepoPipeline':
      return <RepoPipeline scene={scene} />;
    case 'RepoDemo':
      return <RepoDemo scene={scene} />;
    case 'RepoFacts':
      return <RepoFacts scene={scene} />;
    case 'MemoryHook':
      return <MemoryHook scene={scene} />;
    case 'MemoryProblem':
      return <MemoryProblem scene={scene} />;
    case 'MemoryDaily':
      return <MemoryDaily scene={scene} />;
    case 'MemoryProfile':
      return <MemoryProfile scene={scene} />;
    case 'MemoryArchive':
      return <MemoryArchive scene={scene} />;
    case 'MemoryCTA':
      return <MemoryCTA scene={scene} />;
    case 'HonestyHook':
      return <HonestyHook scene={scene} />;
    case 'HonestyTest1':
      return <HonestyTest1 scene={scene} />;
    case 'HonestyWhy':
      return <HonestyWhy scene={scene} />;
    case 'HonestyTest2':
      return <HonestyTest2 scene={scene} />;
    case 'HonestyRules':
      return <HonestyRules scene={scene} />;
    case 'HonestyCTA':
      return <HonestyCTA scene={scene} />;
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
    case 'CvaHook':
      return <CvaHook scene={scene} />;
    case 'CvaTask':
      return <CvaTask scene={scene} />;
    case 'CvaChatbot':
      return <CvaChatbot scene={scene} />;
    case 'CvaAgent':
      return <CvaAgent scene={scene} />;
    case 'CvaHands':
      return <CvaHands scene={scene} />;
    case 'CvaLoop':
      return <CvaLoop scene={scene} />;
    case 'CvaDecision':
      return <CvaDecision scene={scene} />;
    case 'CvaReveal':
      return <CvaReveal scene={scene} />;
    case 'CvaOutro':
      return <CvaOutro scene={scene} />;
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
    case 'GvaHook':
      return <GvaHook scene={scene} />;
    case 'GvaNews':
      return <GvaNews scene={scene} />;
    case 'GvaPrice':
      return <GvaPrice scene={scene} />;
    case 'GvaTools':
      return <GvaTools scene={scene} />;
    case 'GvaSource':
      return <GvaSource scene={scene} />;
    case 'GvaOutro':
      return <GvaOutro scene={scene} />;
    case 'SketchHook':
      return <SketchHook scene={scene} />;
    case 'SketchSketch':
      return <SketchSketch scene={scene} />;
    case 'SketchUpload':
      return <SketchUpload scene={scene} />;
    case 'SketchBuild':
      return <SketchBuild scene={scene} />;
    case 'SketchPreview':
      return <SketchPreview scene={scene} />;
    case 'SketchInteract':
      return <SketchInteract scene={scene} />;
    case 'SketchPayoff':
      return <SketchPayoff scene={scene} />;
    case 'SketchCTA':
      return <SketchCTA scene={scene} />;
    case 'OfflineHook':
      return <OfflineHook scene={scene} />;
    case 'OfflineInstall':
      return <OfflineInstall scene={scene} />;
    case 'OfflineModel':
      return <OfflineModel scene={scene} />;
    case 'OfflineRun':
      return <OfflineRun scene={scene} />;
    case 'OfflinePerks':
      return <OfflinePerks scene={scene} />;
    case 'OfflineCTA':
      return <OfflineCTA scene={scene} />;
    default:
      return null;
  }
};
