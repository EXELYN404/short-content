// Copies runtime assets (fonts, audio) into public/ so Remotion can serve them
// through staticFile(). assets/ stays the single source of truth.
import {cpSync, existsSync, mkdirSync, rmSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const targets = ['fonts', 'audio'];
mkdirSync(join(root, 'public/assets'), {recursive: true});
for (const dir of targets) {
  const src = join(root, 'assets', dir);
  const dest = join(root, 'public/assets', dir);
  if (!existsSync(src)) continue;
  rmSync(dest, {recursive: true, force: true});
  cpSync(src, dest, {recursive: true});
  console.log(`synced assets/${dir} -> public/assets/${dir}`);
}
