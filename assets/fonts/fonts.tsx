import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

const FACES = [
  {family: 'Inter', file: 'inter-latin-400-normal.woff2', weight: 400},
  {family: 'Inter', file: 'inter-latin-600-normal.woff2', weight: 600},
  {family: 'Inter', file: 'inter-latin-800-normal.woff2', weight: 800},
  {family: 'Plus Jakarta Sans', file: 'plus-jakarta-sans-latin-400-normal.woff2', weight: 400},
  {family: 'Plus Jakarta Sans', file: 'plus-jakarta-sans-latin-600-normal.woff2', weight: 600},
  {family: 'Plus Jakarta Sans', file: 'plus-jakarta-sans-latin-800-normal.woff2', weight: 800},
  {family: 'JetBrains Mono', file: 'jetbrains-mono-latin-400-normal.woff2', weight: 400},
  {family: 'JetBrains Mono', file: 'jetbrains-mono-latin-600-normal.woff2', weight: 600},
];

let loaded = false;

/** Loads the bundled OFL fonts from assets/fonts (synced to public/assets/fonts). */
export const FontLoader: React.FC = () => {
  const [handle] = React.useState(() => delayRender('Loading local fonts'));
  React.useEffect(() => {
    if (loaded) {
      continueRender(handle);
      return;
    }
    const style = document.createElement('style');
    style.textContent = FACES.map(
      (f) => `@font-face{font-family:'${f.family}';font-style:normal;font-weight:${f.weight};font-display:block;src:url('${staticFile(`assets/fonts/${f.file}`)}') format('woff2');}`,
    ).join('\n');
    document.head.appendChild(style);
    Promise.all(
      FACES.map((f) => document.fonts.load(`${f.weight} 32px "${f.family}"`).catch(() => null)),
    ).then(() => {
      loaded = true;
      continueRender(handle);
    });
  }, [handle]);
  return null;
};
