import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, '../output/frames');
fs.mkdirSync(dir, {recursive: true});
const fps = Number(process.env.FPS || 30);
const seconds = Number(process.env.DURATION || 58);
const url = process.env.PREVIEW_URL;

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('[pageerror]', e.message));
  await page.setViewport({width: 1080, height: 1920});
  await page.goto(url, {waitUntil: 'load', timeout: 120000});
  await page.waitForFunction('window.__ready === true', {timeout: 120000});
  const total = Math.round(fps * seconds);
  for (let i = 0; i < total; i++) {
    const t = i / fps;
    const b64 = await page.evaluate((tt) => window.__frameAt(tt), t);
    fs.writeFileSync(path.join(dir, `f_${String(i + 1).padStart(4, '0')}.jpg`), Buffer.from(b64.split(',')[1], 'base64'));
    if (i % 150 === 0) console.log('frame', i, '/', total);
  }
  console.log('done', total);
} finally {
  await browser.close();
}
