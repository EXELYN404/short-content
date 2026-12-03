import React from 'react';
import {CameraRig} from '../components/CameraRig';
import {localCue} from '../lib';
import {SceneData} from '../types';
import {OutroCTA} from './OutroCTA';

export const RoleOutro: React.FC<{scene: SceneData; hasLogo: boolean}> = ({scene, hasLogo}) => {
  const saveCue = localCue(scene, 'save', 30);
  const followCue = localCue(scene, 'follow', 100);

  return (
    <CameraRig
      keys={[
        {at: 0, x: 0, y: 0, zoom: 1.1, rotateX: 2, rotateY: 0},
        {at: saveCue, x: -10, y: 6, zoom: 1.04, rotateX: 0, rotateY: 2},
        {at: followCue, x: 8, y: -8, zoom: 1.0, rotateX: 0, rotateY: 0},
      ]}
    >
      <OutroCTA scene={scene} hasLogo={hasLogo} />
    </CameraRig>
  );
};
