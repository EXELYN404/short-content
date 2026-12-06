import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const outFile = path.resolve(here, '../output/raw.webm');
const url = process.env.PREVIEW_URL;
const seconds = Number(process.env.DURATION || 58);

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'],
});

try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('[pageerror]', e.message));
  await page.setViewport({width: 1080, height: 1920, deviceScaleFactor: 1});
  await page.goto(url, {waitUntil: 'load', timeout: 120000});
  await page.waitForFunction('window.__ready === true', {timeout: 120000});
  console.log('recording', seconds, 's');
  const b64 = await page.evaluate((s) => window.__record(s), seconds);
  fs.writeFileSync(outFile, Buffer.from(b64, 'base64'));
  console.log('saved', outFile, fs.statSync(outFile).size);
} finally {
  await browser.close();
}
