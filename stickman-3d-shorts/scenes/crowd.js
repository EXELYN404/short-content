// Flat 2D crowd texture: rows of silhouettes receding to the horizon.
export const createCrowdTexture = (THREE, {width = 2048, height = 1024, rows = 8, perRow = 34} = {}) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  const figure = (x, y, h, tint) => {
    const r = h * 0.16;
    const ink = tint ? '#101216' : '#0f1115';
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(2, h * 0.035);

    // legs
    ctx.beginPath();
    ctx.moveTo(x - h * 0.05, y);
    ctx.lineTo(x - h * 0.055, y - h * 0.34);
    ctx.lineTo(x, y - h * 0.5);
    ctx.lineTo(x + h * 0.055, y - h * 0.34);
    ctx.lineTo(x + h * 0.05, y);
    ctx.stroke();

    // torso
    ctx.beginPath();
    ctx.roundRect(x - h * 0.075, y - h * 0.72, h * 0.15, h * 0.24, h * 0.03);
    ctx.fill();

    // arms
    ctx.beginPath();
    ctx.moveTo(x - h * 0.075, y - h * 0.66);
    ctx.lineTo(x - h * 0.13, y - h * 0.5);
    ctx.moveTo(x + h * 0.075, y - h * 0.66);
    ctx.lineTo(x + h * 0.13, y - h * 0.5);
    ctx.stroke();

    // head
    ctx.beginPath();
    ctx.arc(x, y - h * 0.84, r, 0, Math.PI * 2);
    ctx.fillStyle = '#f7f4ee';
    ctx.fill();
    ctx.lineWidth = Math.max(2, h * 0.03);
    ctx.stroke();
    ctx.fillStyle = ink;
  };

  for (let row = 0; row < rows; row++) {
    const depth = row / (rows - 1);
    const h = height * (0.028 + depth * 0.115);
    const baseY = height * (0.5 + depth * 0.45);
    const count = Math.round(perRow * (0.45 + depth * 0.85));
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5 + (Math.random() - 0.5) * 0.5) * (width / count);
      const jitter = (Math.random() - 0.5) * h * 0.05;
      figure(x, baseY + jitter, h * (0.92 + Math.random() * 0.16), Math.random() > 0.6);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};
