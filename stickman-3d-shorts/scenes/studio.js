import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export const createStudio = (renderer, {width = 1200, height = 1500} = {}) => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07090c);
  scene.fog = new THREE.Fog(0x07090c, 5.5, 12);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.55;

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(6, 96),
    new THREE.MeshStandardMaterial({color: 0x0b0f14, roughness: 0.42, metalness: 0.15}),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const backdrop = new THREE.Mesh(
    new THREE.CylinderGeometry(5.2, 5.2, 4.4, 96, 1, true, Math.PI * 0.15, Math.PI * 1.7),
    new THREE.MeshStandardMaterial({color: 0x0d1218, roughness: 0.95, side: THREE.BackSide}),
  );
  backdrop.position.y = 2.1;
  scene.add(backdrop);

  const glow = new THREE.Mesh(
    new THREE.CircleGeometry(1.9, 64),
    new THREE.MeshBasicMaterial({color: 0x0f3a4a, transparent: true, opacity: 0.55}),
  );
  glow.position.set(0, 1.1, -1.9);
  scene.add(glow);

  const key = new THREE.DirectionalLight(0xfff4e8, 2.8);
  key.position.set(2.4, 3.6, 2.8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  const cam = key.shadow.camera;
  cam.left = -1.6;
  cam.right = 1.6;
  cam.top = 2.4;
  cam.bottom = -0.4;
  cam.near = 0.5;
  cam.far = 9;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x9ecfff, 0.85);
  fill.position.set(-2.6, 1.9, 1.6);
  scene.add(fill);

  const rim = new THREE.SpotLight(0x7fe3ff, 26, 8, 0.85, 0.9, 1.6);
  rim.position.set(-1.5, 2.7, -2.4);
  rim.target.position.set(0, 1.1, 0);
  scene.add(rim);
  scene.add(rim.target);

  const kicker = new THREE.PointLight(0xffffff, 1.6, 4, 2);
  kicker.position.set(0.9, 1.5, 1.4);
  scene.add(kicker);

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  return {scene, floor, key, fill, rim, kicker};
};
