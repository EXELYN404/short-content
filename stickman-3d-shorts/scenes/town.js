import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const canvasTexture = (THREE, draw, w = 512, h = 512, repeat = [1, 1]) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat[0], repeat[1]);
  texture.anisotropy = 8;
  return texture;
};

const pavingTexture = (THREE) =>
  canvasTexture(THREE, (ctx, w, h) => {
    ctx.fillStyle = '#e6d6b8';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      for (let x = 0; x < w; x += 64) {
        const shade = 224 + Math.random() * 20;
        ctx.fillStyle = `rgb(${shade},${shade - 16},${shade - 46})`;
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
    ctx.strokeStyle = '#c3ab86';
    ctx.lineWidth = 3;
    for (let i = 0; i <= w; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(w, i);
      ctx.stroke();
    }
  }, 512, 512, [6, 6]);

const facadeTexture = (THREE, base, trim) =>
  canvasTexture(THREE, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = trim;
    ctx.fillRect(0, h * 0.78, w, h * 0.22);
    ctx.fillStyle = '#2c3540';
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const x = 46 + col * 150;
        const y = 70 + row * 150;
        ctx.fillRect(x, y, 100, 96);
        ctx.fillStyle = '#7fb6c9';
        ctx.fillRect(x + 6, y + 6, 88, 84);
        ctx.fillStyle = '#2c3540';
      }
    }
  });

export const createTown = (renderer, THREE_NS = THREE) => {
  const scene = new THREE.Scene();
  const sky = canvasTexture(THREE, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#5aa7d6');
    grad.addColorStop(0.55, '#9fd0e6');
    grad.addColorStop(1, '#f2e3c9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }, 256, 256);
  sky.wrapS = sky.wrapT = THREE.ClampToEdgeWrapping;
  scene.background = sky;

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({map: pavingTexture(THREE), roughness: 0.85}),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const sun = new THREE.DirectionalLight(0xfff0d8, 3.2);
  sun.position.set(-6, 9, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -9;
  sun.shadow.camera.right = 9;
  sun.shadow.camera.top = 9;
  sun.shadow.camera.bottom = -9;
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const ambient = new THREE.HemisphereLight(0xbfe3f5, 0xd9c39c, 0.75);
  scene.add(ambient);

  const building = (x, z, w, d, h, color, trim, rot = 0) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mats = [
      new THREE.MeshStandardMaterial({map: facadeTexture(THREE, color, trim), roughness: 0.9}),
      new THREE.MeshStandardMaterial({map: facadeTexture(THREE, color, trim), roughness: 0.9}),
      new THREE.MeshStandardMaterial({color: trim, roughness: 0.9}),
      new THREE.MeshStandardMaterial({color: '#8f7f68', roughness: 0.95}),
      new THREE.MeshStandardMaterial({map: facadeTexture(THREE, color, trim), roughness: 0.9}),
      new THREE.MeshStandardMaterial({map: facadeTexture(THREE, color, trim), roughness: 0.9}),
    ];
    const mesh = new THREE.Mesh(geo, mats);
    mesh.position.set(x, h / 2, z);
    mesh.rotation.y = rot;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.22, d + 0.4), new THREE.MeshStandardMaterial({color: '#a9523f', roughness: 0.8}));
    roof.position.set(x, h + 0.11, z);
    roof.rotation.y = rot;
    roof.castShadow = true;
    scene.add(roof);
    return mesh;
  };

  building(-7, -6, 6, 5, 5.5, '#e8b48f', '#c98a63', 0.12);
  building(6.5, -6.5, 6.5, 5, 6.2, '#7fc7c2', '#5aa9a4', -0.08);
  building(-8.5, 3.5, 5, 6, 4.6, '#f0d3a8', '#cfae7d', 0.35);
  building(8, 2.5, 5.5, 6, 5.2, '#e9c3c9', '#c497a0', -0.3);
  building(0, -10.5, 7, 4, 7, '#d9d2c4', '#b3a996', 0);

  const tree = (x, z, s = 1) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.22 * s, 1.5 * s, 12), new THREE.MeshStandardMaterial({color: '#7a5236', roughness: 0.9}));
    trunk.position.set(x, 0.75 * s, z);
    trunk.castShadow = true;
    scene.add(trunk);
    const leafMat = new THREE.MeshStandardMaterial({color: '#5f9b52', roughness: 0.85});
    [[0, 1.85, 0, 0.95], [0.5, 1.55, 0.2, 0.65], [-0.45, 1.6, -0.15, 0.6]].forEach(([dx, dy, dz, r]) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(r * s, 20, 16), leafMat);
      leaf.position.set(x + dx * s, dy * s, z + dz * s);
      leaf.castShadow = true;
      leaf.receiveShadow = true;
      scene.add(leaf);
    });
  };

  tree(-3.6, -2.2, 1.05);
  tree(3.4, -2.6, 0.95);
  tree(-2.9, 3.4, 0.85);

  const bench = (x, z, rot) => {
    const group = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({color: '#a9713f', roughness: 0.85});
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.5), wood);
    seat.position.y = 0.45;
    seat.castShadow = true;
    group.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.4, 0.1), wood);
    back.position.set(0, 0.72, -0.2);
    back.castShadow = true;
    group.add(back);
    [-0.65, 0.65].forEach((dx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.45), new THREE.MeshStandardMaterial({color: '#3b3f45', roughness: 0.7}));
      leg.position.set(dx, 0.22, 0);
      leg.castShadow = true;
      group.add(leg);
    });
    group.position.set(x, 0, z);
    group.rotation.y = rot;
    scene.add(group);
  };

  bench(-2.4, 1.2, 0.3);
  bench(2.6, 0.4, -0.5);

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  return {scene, sun, ground};
};
