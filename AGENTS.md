# AGENTS.md

## Project

EXELYN automated vertical video factory: F5-TTS narration + Whisper captions +
Remotion 1080×1920 @ 60 fps.

## Commands

```bash
npm run typecheck
npm run studio
./build_video.sh
F5_REUSE=1 ./build_video.sh   # reuse cached sentence WAVs after cue-only edits
```

## Default video style

Every new video uses **Dark Glassmorphism × Monochrome Tech Minimalism**.
Read `docs/STYLE_DARK_GLASS_MONO.md` before writing a scene.

- Import `COLORS`, `FONT`, `FONT_BODY`, `FONT_MONO`, `glassStyle`, and `STYLE`
  from `src/theme.ts`. Do not add new hex values inside scenes.
- Canonical preset: `src/style/dark-glass-mono.json`; access it through
  `src/style/darkGlassMono.ts`.
- Use `Background`, `GlassCard`, and `SceneFrame` for shared surfaces and
  transitions.
- Keep the frame 90% neutral. Cyan is only a light leak/focus glow. No purple
  or indigo gradients.
- Use semantic colors only: red error, amber warning, green success.
- Product demos must use real EXELYN AI UI captures, not invented mockups.
- Keep the EXELYN logo in the real app header, and show the full brand lockup in
  the intro and outro.

## Audio rules

Read `docs/AUDIO_PRODUCTION_RULES.md` before generating narration. One
assembled master per video, generated in sentence-group chunks that stay under
F5's internal batch limit; never per-word or per-scene concatenation.

## Storyboard rules

- `narration` must appear verbatim in the active script file.
- Every `cue.phrase` must appear verbatim in that scene’s narration.
- SFX anchors follow the same rule; update them whenever a cue phrase changes.
- Prefer one focal panel per scene and one idea per 3–5 seconds.
