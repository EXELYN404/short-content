import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const page = process.argv[2] || 'preview.html';
const outFile = path.resolve(here, `../output/${process.argv[3] || 'character_preview.png'}`);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const filePath = path.join(root, urlPath);
  if (!filePath.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, {'Content-Type': MIME[path.extname(filePath)] ?? 'application/octet-stream'});
    res.end(data);
  });
});

let url;
if (process.env.PREVIEW_URL) {
  url = process.env.PREVIEW_URL;
} else {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${server.address().port}/stickman-3d-shorts/${page}`;
}

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

try {
  const page = await browser.newPage();
  page.on('console', (msg) => console.log('[page]', msg.text()));
  page.on('pageerror', (err) => console.error('[pageerror]', err.message));
  await page.setViewport({width: 2400, height: 3000, deviceScaleFactor: 1});
  await page.goto(url, {waitUntil: 'load', timeout: 120000});
  await page.waitForFunction('window.__previewReady === true', {timeout: 180000});
  await new Promise((r) => setTimeout(r, 600));

  const canvas = await page.$('#stage');
  fs.mkdirSync(path.dirname(outFile), {recursive: true});
  await canvas.screenshot({path: outFile});
  console.log('saved', outFile);
} finally {
  await browser.close();
  server.close();
}
