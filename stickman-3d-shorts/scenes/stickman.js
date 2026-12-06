import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const SKIN = 0xf0c9a8;
const HAIR = 0x15161c;
const SHIRT = 0x141a24;
const PANTS = 0x232b38;
const SHOE = 0x10141b;

const capsule = (radius, length, mat) => {
  const geo = new THREE.CapsuleGeometry(radius, length, 12, 22);
  geo.translate(0, -length / 2, 0);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

const sphere = (radius, mat, x = 0, y = 0, z = 0, seg = 32) => {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, seg, Math.round(seg * 0.8)), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

const fabricTexture = () => {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 9000; i++) {
    const shade = 238 + Math.random() * 17;
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1.5, 1.5);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
};

const logoTexture = (icon) => {
  const W = 1024;
  const H = 384;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  const pad = 26;
  let iconW = 0;
  const iconH = 230;
  if (icon) {
    iconW = (icon.width / icon.height) * iconH;
    ctx.drawImage(icon, pad, (H - iconH) / 2, iconW, iconH);
  }
  const text = 'EXELYN';
  const left = pad + iconW + (iconW ? 32 : 0);
  const maxWidth = W - left - pad;
  let fontSize = 200;
  ctx.textBaseline = 'middle';
  do {
    ctx.font = `600 ${fontSize}px Inter, Helvetica, Arial, sans-serif`;
    fontSize -= 6;
  } while (ctx.measureText(text).width > maxWidth && fontSize > 60);
  ctx.fillStyle = '#f2f7fc';
  ctx.fillText(text, left, H / 2 + 4);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

export const loadLogoIcon = () =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/public/logo-exelyn.svg';
  });

export const createStickman = ({logoIcon = null} = {}) => {
  const root = new THREE.Group();
  root.name = 'stickman';

  const skinMat = new THREE.MeshPhysicalMaterial({color: SKIN, roughness: 0.62, clearcoat: 0.05, sheen: 0.15, sheenColor: 0xffdcc6});
  const hairMat = new THREE.MeshPhysicalMaterial({color: HAIR, roughness: 0.5, clearcoat: 0.15, sheen: 0.5, sheenColor: 0x3a3a45});
  const fabric = fabricTexture();
  const shirtMat = new THREE.MeshStandardMaterial({color: SHIRT, roughness: 0.85, metalness: 0.02, bumpMap: fabric, bumpScale: 0.003});
  const pantsMat = new THREE.MeshStandardMaterial({color: PANTS, roughness: 0.8});
  const shoeMat = new THREE.MeshStandardMaterial({color: SHOE, roughness: 0.4, metalness: 0.15});
  const frameMat = new THREE.MeshPhysicalMaterial({color: 0xe6edf6, roughness: 0.25, metalness: 0.5, clearcoat: 0.6});
  const lensMat = new THREE.MeshPhysicalMaterial({color: 0xffffff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.1, transmission: 0.9, thickness: 0.006, ior: 1.5, clearcoat: 1});
  const eyeWhite = new THREE.MeshPhysicalMaterial({color: 0xfbfaf7, roughness: 0.25, clearcoat: 0.6});
  const irisMat = new THREE.MeshStandardMaterial({color: 0x2a2118, roughness: 0.25});
  const mouthMat = new THREE.MeshStandardMaterial({color: 0x8d4a3d, roughness: 0.5});
  const browMat = new THREE.MeshStandardMaterial({color: 0x14151b, roughness: 0.45});

  // ---- hips / legs (short cartoon legs)
  const hips = new THREE.Group();
  hips.position.y = 0.70;
  root.add(hips);

  const pelvis = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.16, 0.19, 4, 0.06), pantsMat);
  pelvis.castShadow = true;
  hips.add(pelvis);

  const spine = new THREE.Group();
  hips.add(spine);

  // ---- torso: short and wide, cartoon shirt
  const torso = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.34, 0.22, 6, 0.1), shirtMat);
  torso.position.y = 0.17;
  torso.castShadow = true;
  torso.receiveShadow = true;
  spine.add(torso);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.018, 12, 28), shirtMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.345;
  spine.add(collar);

  const logoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.075),
    new THREE.MeshStandardMaterial({map: logoTexture(logoIcon), transparent: true, roughness: 0.6}),
  );
  logoPlane.position.set(0, 0.2, 0.112);
  spine.add(logoPlane);

  // ---- neck + big cartoon head
  const chest = new THREE.Group();
  chest.position.y = 0.34;
  spine.add(chest);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.1, 20), skinMat);
  neck.position.y = 0.05;
  neck.castShadow = true;
  chest.add(neck);

  const head = new THREE.Group();
  head.position.y = 0.28;
  chest.add(head);

  const skull = sphere(0.205, skinMat, 0, 0, 0, 56);
  skull.scale.set(1, 1.02, 0.98);
  head.add(skull);

  const jaw = sphere(0.16, skinMat, 0, -0.085, 0.02, 40);
  jaw.scale.set(0.94, 0.82, 0.95);
  head.add(jaw);

  [-1, 1].forEach((side) => {
    const ear = sphere(0.032, skinMat, side * 0.198, -0.01, 0.01, 20);
    ear.scale.set(0.5, 1, 0.85);
    head.add(ear);
  });

  // ---- eyes: big white sclera + iris + highlight
  const eyes = new THREE.Group();
  eyes.position.set(0, 0.02, 0);
  head.add(eyes);
  [-1, 1].forEach((side) => {
    const white = sphere(0.062, eyeWhite, side * 0.079, 0, 0.152, 32);
    white.scale.set(1, 1.12, 0.55);
    eyes.add(white);
    const iris = sphere(0.031, irisMat, side * 0.079, -0.002, 0.192, 24);
    iris.scale.set(1, 1.05, 0.45);
    eyes.add(iris);
    const glint = sphere(0.011, new THREE.MeshBasicMaterial({color: 0xffffff}), side * 0.079 + 0.012, 0.012, 0.207, 12);
    eyes.add(glint);
  });

  // ---- brows
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new RoundedBoxGeometry(0.082, 0.019, 0.022, 3, 0.008), browMat);
    brow.position.set(side * 0.081, 0.088, 0.186);
    brow.rotation.z = side * -0.16;
    head.add(brow);
  });

  // ---- nose + mouth
  head.add(sphere(0.019, skinMat, 0, -0.028, 0.203, 20));
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.009, 10, 28, Math.PI * 0.85), mouthMat);
  smile.rotation.set(0, 0, Math.PI + Math.PI * 0.075);
  smile.position.set(0, -0.075, 0.183);
  head.add(smile);

  // ---- hair: cap + curtain panels
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.212, 56, 40, 0, Math.PI * 2, 0, Math.PI * 0.40), hairMat);
  hairCap.position.set(0, 0.004, -0.006);
  hairCap.scale.set(1.02, 1.04, 1.03);
  hairCap.castShadow = true;
  head.add(hairCap);

  const backMass = new THREE.Mesh(new THREE.SphereGeometry(0.205, 40, 32, Math.PI * 0.58, Math.PI * 0.84, 0.1, Math.PI * 0.46), hairMat.clone());
  backMass.material.side = THREE.DoubleSide;
  backMass.position.set(0, 0.0, -0.008);
  head.add(backMass);

  const curtainGeo = new THREE.SphereGeometry(0.214, 44, 40, 0, Math.PI * 0.19, 0.0, Math.PI * 0.44);
  [-1, 1].forEach((side) => {
    const curtain = new THREE.Mesh(curtainGeo, hairMat.clone());
    curtain.material.side = THREE.DoubleSide;
    curtain.rotation.y = side === 1 ? Math.PI * 0.31 : Math.PI * 0.69;
    curtain.scale.set(1.01, 1.03, 1.02);
    curtain.position.set(0, 0.004, 0.004);
    curtain.castShadow = true;
    head.add(curtain);
  });

  // ---- square glasses
  const glasses = new THREE.Group();
  glasses.position.set(0, 0.022, 0.198);
  head.add(glasses);
  const lensW = 0.102;
  const lensH = 0.088;
  [-1, 1].forEach((side) => {
    const frame = new THREE.Group();
    frame.position.x = side * 0.079;
    const bar = (w, h, x, y) => {
      const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.007, 3, 0.003), frameMat);
      mesh.position.set(x, y, 0);
      frame.add(mesh);
    };
    bar(lensW + 0.01, 0.007, 0, lensH / 2);
    bar(lensW + 0.01, 0.007, 0, -lensH / 2);
    bar(0.007, lensH + 0.01, -lensW / 2, 0);
    bar(0.007, lensH + 0.01, lensW / 2, 0);
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(lensW, lensH), lensMat);
    lens.position.z = 0.0015;
    frame.add(lens);
    const temple = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.11, 8), frameMat);
    temple.rotation.z = Math.PI / 2;
    temple.position.set(side * (lensW / 2 + 0.045), 0.012, -0.05);
    frame.add(temple);
    glasses.add(frame);
  });
  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.024, 8), frameMat);
  bridge.rotation.z = Math.PI / 2;
  glasses.add(bridge);

  // ---- arms: short sleeves + thin limbs
  const arm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.195, 0.29, 0);
    spine.add(shoulder);
    const pad = sphere(0.05, shirtMat, 0, 0, 0, 24);
    shoulder.add(pad);
    shoulder.add(capsule(0.048, 0.11, shirtMat));
    const elbow = new THREE.Group();
    elbow.position.y = -0.13;
    shoulder.add(elbow);
    elbow.add(sphere(0.045, skinMat, 0, 0, 0, 20));
    elbow.add(capsule(0.042, 0.19, skinMat));
    const hand = new THREE.Group();
    hand.position.y = -0.225;
    elbow.add(hand);
    const palm = sphere(0.055, skinMat, 0, -0.01, 0, 24);
    palm.scale.set(1, 1.05, 0.7);
    hand.add(palm);
    return {shoulder, elbow, hand};
  };

  const leg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.088, -0.06, 0);
    hips.add(hip);
    hip.add(sphere(0.062, pantsMat, 0, 0, 0, 20));
    hip.add(capsule(0.058, 0.3, pantsMat));
    const knee = new THREE.Group();
    knee.position.y = -0.315;
    hip.add(knee);
    knee.add(sphere(0.052, pantsMat, 0, 0, 0, 20));
    knee.add(capsule(0.05, 0.27, pantsMat));
    const ankle = new THREE.Group();
    ankle.position.y = -0.285;
    knee.add(ankle);
    const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.115, 0.075, 0.22, 4, 0.032), shoeMat);
    shoe.position.set(0, -0.02, 0.05);
    shoe.castShadow = true;
    ankle.add(shoe);
    return {hip, knee, ankle};
  };

  const leftArm = arm(-1);
  const rightArm = arm(1);
  const leftLeg = leg(-1);
  const rightLeg = leg(1);

  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return {root, hips, spine, chest, head, glasses, logoPlane, leftArm, rightArm, leftLeg, rightLeg, materials: {shirtMat, skinMat, hairMat}};
};
