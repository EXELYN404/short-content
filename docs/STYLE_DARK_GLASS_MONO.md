# Style contract — Dark Glassmorphism × Monochrome Tech Minimalism

This is the default visual system for every new EXELYN vertical video.
Use it unless the brief explicitly asks for a different direction.

- Machine-readable preset: `src/style/dark-glass-mono.json`
- TypeScript access: `src/style/darkGlassMono.ts`
- Theme exports: `src/theme.ts` (`COLORS`, `FONT`, `FONT_BODY`, `FONT_MONO`, `glassStyle`, `STYLE`)

## Why this style

It makes product UI the hero. The frame stays near-black and neutral, glass
surfaces give depth without decoration, and a single cold cyan light leak adds
tech energy. It reads as premium and intentional instead of “AI slop”.

## Visual principles

1. **90% neutral.** Near-black, graphite, silver, and white carry the frame.
2. **One cold accent.** Cyan is a light leak or focus glow, never a large fill.
3. **No rainbow.** No purple, indigo, or multi-accent gradients.
4. **One focal panel per scene.** Keep the rest of the frame quiet.
5. **Real product first.** Product demos use real EXELYN AI UI captures, not
   invented browser mockups.
6. **Semantic color only.** Red = error, amber = warning, green = success.
7. **Motion with weight.** Spring entrances, slow drift, no cartoon bounce.
8. **Generous negative space.** An 8px spacing rhythm and a 12-column grid.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `bg` | `#050506` | Full-frame base |
| `bgElevated` | `#0a0a0c` | Panels behind glass |
| `surface` | `rgba(255,255,255,0.035)` | Glass fill |
| `ink` | `#f4f4f5` | Primary text |
| `muted` | `rgba(244,244,245,0.62)` | Secondary text |
| `dim` | `rgba(244,244,245,0.34)` | Metadata, hints |
| `line` | `rgba(255,255,255,0.10)` | Hairline borders |
| `accent` | `#e4e4e7` | Silver highlight, primary UI accent |
| `glow` | `#67e8f9` | Cyan light leak / focus glow |
| `success` | `#4ade80` | Completed / ready |
| `warning` | `#fbbf24` | Caution |
| `danger` | `#f87171` | Error / destructive |

Glass: `rgba(255,255,255,0.035)` fill, `1px` white 10% border,
`blur(24px)`, deep black shadow, inner top highlight. Use `GlassCard` instead
of rebuilding it.

## Typography

- Display: **Plus Jakarta Sans** — 600/700/800, tight tracking.
- Body: **Inter** — 400/500/600.
- Terminal/code: **JetBrains Mono** with system monospace fallback.
- Kickers: uppercase, `0.18em` tracking, 12–14px equivalent.
- Never set body copy below 24px in a 1080×1920 frame.

## Layout and motion

- 1080×1920, 60 fps.
- Keep the main subject inside the middle 80% safe area.
- Captions sit in the lower third; never cover the product UI controls.
- Spring presets live in `STYLE.motion`; use `snapSpring` for small cards and
  `spring` for camera/panel entrances.
- Entrances: 18 frames. Exits: 13 frames. Camera drift: slow and continuous.
- Animate `transform` and `opacity`; avoid layout thrash.

## EXELYN AI product UI rules

When the video promotes EXELYN AI:

1. Record the real app, including the real header and logo. Do not redraw or
   restyle the product UI.
2. Show the actual feature names: **Magic prompt**, **Agent**, **Files**,
   **Terminal**, **Browser**.
3. For Magic prompt, capture the full interaction: type a short brief, click
   the sparkles button, and show the composer expanding into a detailed brief.
4. For code-from-file, show the attachment or workspace file and the same file
   in the Files tab. Make it obvious the agent read the file.
5. For terminal, show real commands and output. Mask tokens, API keys, private
   paths, emails, and customer data.
6. For preview, show the real generated page in the Browser tab, not a stock
   website.
7. Keep the EXELYN logo visible in the app header during product captures.

## Brand lockup

- Intro: logo + `EXELYN AI` before the feature demo.
- Outro: full logo lockup, `AI & Coding Made Simple`, and the website URL.
- Use `public/logo-exelyn.png`; never stretch, recolor, or crop the mark.
- Keep clear space around the mark equal to at least half its height.

## Scene recipe

1. **Hook** — one sentence, one visual question, no logo animation first.
2. **Context** — show the real UI or the problem.
3. **Feature** — one feature per scene; let the UI do the explaining.
4. **Proof** — show the result: file, terminal output, or live preview.
5. **Caveat** — one honest limitation or “but…” beat. This is what makes the
   video credible.
6. **CTA** — logo, product name, URL, one action.

## Do not

- Purple/indigo hero gradients, rainbow accents, or neon everywhere.
- Three identical icon cards as a section.
- Random 3D blobs, particles with no meaning, or glass cards on every surface.
- Low-contrast gray text on black.
- Fake browser chrome for a real product demo.
- A logo that appears only at the end. Put it in the real UI header and in the
  intro/outro lockup.

## New-video checklist

- [ ] Read this file and `src/style/dark-glass-mono.json`.
- [ ] Import colors and type from `src/theme.ts`; no new hex values in scenes.
- [ ] Use `Background`, `GlassCard`, and `SceneFrame`.
- [ ] Capture the real EXELYN UI for product scenes.
- [ ] Keep the logo in the UI header and in the intro/outro.
- [ ] Run `npm run typecheck`.
- [ ] Render a still at the hook, feature, proof, and CTA before the full render.
