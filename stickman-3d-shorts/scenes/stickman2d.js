// Flat 2D cel character drawn on a canvas, composited into a 3D stage.
const INK = '#15161b';
const FACE = '#f8f5ef';
const SHIRT = '#17191f';
const HAIR = '#121317';
const SKIN = '#f8f5ef';

const line = (ctx, width) => {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = width;
  ctx.strokeStyle = INK;
};

const limb = (ctx, x1, y1, x2, y2, w = 20) => {
  line(ctx, w);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
};

const circle = (ctx, x, y, r, fill, stroke = INK, sw = 18) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = sw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
};

const roundRect = (ctx, x, y, w, h, r, fill, stroke = INK, sw = 18) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = sw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
};

const drawFace = (ctx, cx, cy, R, pose, squash = 1) => {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(squash, 1);

  circle(ctx, 0, 0, R, FACE, INK, 20);

  const eyeY = R * 0.02;
  const eyeX = R * 0.34;
  const eyeR = pose.eyes === 'wide' ? 1.25 : pose.eyes === 'half' ? 0.72 : 1;
  [-1, 1].forEach((s) => {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(s * eyeX, eyeY, R * 0.12 * eyeR, R * 0.16 * eyeR, 0, 0, Math.PI * 2);
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * eyeX + R * 0.04, eyeY - R * 0.05, R * 0.035, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  });

  // brows
  const browLift = pose.brows === 'raised' ? R * 0.16 : pose.brows === 'angry' ? -R * 0.02 : 0;
  [-1, 1].forEach((s) => {
    const bx = s * eyeX;
    const by = eyeY - R * 0.3 + browLift;
    line(ctx, R * 0.075);
    ctx.beginPath();
    if (pose.brows === 'angry') {
      ctx.moveTo(bx - s * R * 0.11, by - R * 0.06);
      ctx.lineTo(bx + s * R * 0.11, by + R * 0.02);
    } else {
      ctx.moveTo(bx - s * R * 0.11, by);
      ctx.lineTo(bx + s * R * 0.11, by - R * 0.02);
    }
    ctx.stroke();
  });

  // mouth
  line(ctx, R * 0.07);
  ctx.strokeStyle = INK;
  ctx.beginPath();
  if (pose.mouth === 'open') {
    ctx.ellipse(0, R * 0.42, R * 0.13, R * 0.17, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#5c2a24';
    ctx.fill();
    ctx.stroke();
  } else if (pose.mouth === 'flat') {
    ctx.moveTo(-R * 0.16, R * 0.4);
    ctx.lineTo(R * 0.16, R * 0.4);
    ctx.stroke();
  } else {
    ctx.arc(0, R * 0.26, R * 0.22, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
};

export const drawCharacter = (ctx, W, H, pose = {}) => {
  const p = {
    bounce: 0,
    headTilt: 0,
    armL: 0.28,
    armR: -0.28,
    elbowL: 0.12,
    elbowR: -0.12,
    legL: 0.11,
    legR: -0.11,
    eyes: 'normal',
    brows: 'neutral',
    mouth: 'smile',
    squash: 1,
    ...pose,
  };

  ctx.clearRect(0, 0, W, H);
  const cx = W / 2;
  const headR = H * 0.13;
  const headY = H * 0.235 - p.bounce;
  const neckY = headY + headR * 0.92;
  const shoulderY = neckY + H * 0.045;
  const hipY = H * 0.63 - p.bounce;
  const torsoTop = shoulderY - H * 0.01;
  const torsoH = hipY - torsoTop;
  const torsoW = H * 0.115;

  // legs
  const legLen = H * 0.3;
  [-1, 1].forEach((s) => {
    const ang = s === -1 ? p.legL : p.legR;
    const hx = cx + s * H * 0.052;
    const kx = hx + Math.sin(ang) * legLen * 0.6;
    const ky = hipY + Math.cos(ang) * legLen * 0.55;
    const fx = kx + Math.sin(ang * 1.05) * legLen * 0.45;
    const fy = ky + Math.cos(ang * 1.15) * legLen * 0.45;
    limb(ctx, hx, hipY, kx, ky, H * 0.021);
    limb(ctx, kx, ky, fx, fy, H * 0.016);
    roundRect(ctx, fx - H * 0.035, fy - H * 0.005, H * 0.07, H * 0.022, H * 0.011, '#20252f', INK, H * 0.008);
  });

  // back arm
  const armLen = H * 0.235;
  const drawArm = (s, ang, elbow) => {
    const sx = cx + s * (torsoW / 2 - H * 0.006);
    const sy = shoulderY + H * 0.02;
    const ex = sx + Math.sin(ang) * armLen * 0.55;
    const ey = sy + Math.cos(ang) * armLen * 0.55;
    const hx = ex + Math.sin(ang + elbow) * armLen * 0.45;
    const hy = ey + Math.cos(ang + elbow) * armLen * 0.45;
    limb(ctx, sx, sy, ex, ey, H * 0.012);
    limb(ctx, ex, ey, hx, hy, H * 0.012);
    circle(ctx, hx, hy, H * 0.019, SKIN, INK, H * 0.008);
  };
  drawArm(-1, -p.armL, -p.elbowL);

  // torso (plain solid tee)
  roundRect(ctx, cx - torsoW / 2, torsoTop, torsoW, torsoH, H * 0.03, SHIRT, INK, H * 0.011);
  [-1, 1].forEach((s) => {
    roundRect(ctx, cx + s * (torsoW / 2) - H * 0.026, torsoTop + H * 0.004, H * 0.052, H * 0.05, H * 0.016, SHIRT, INK, H * 0.009);
  });

  // neck
  roundRect(ctx, cx - H * 0.018, neckY - H * 0.02, H * 0.036, H * 0.05, H * 0.012, SKIN, INK, H * 0.008);

  // head
  ctx.save();
  ctx.translate(cx, headY);
  ctx.rotate(p.headTilt);
  drawFace(ctx, 0, 0, headR, p, p.squash);
  ctx.restore();

  // front arm
  drawArm(1, -p.armR, -p.elbowR);
};

export const createCharacterTexture = (THREE, {width = 1024, height = 2048, pose = {}} = {}) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawCharacter(ctx, width, height, pose);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return {texture, canvas, redraw: (next) => { drawCharacter(ctx, width, height, next); texture.needsUpdate = true; }};
};
