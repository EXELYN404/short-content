# AGENTS.md — stickman-3d-shorts

Automated YouTube Shorts factory for the "What-If and rare facts" channel.
Every video is built by code: Three.js renders the 3D world, a Canvas 2D rig draws
the flat characters, Puppeteer captures frames, FFmpeg adds narration, music, SFX and captions.

## Permanent visual rules (never change between videos)

### Characters are strictly flat 2D cel art

- White solid circular face with a thick, consistent black outline.
- Flat black oval eyes, separate graphic eyebrows, simple drawn mouth.
- Solid flat black hair, clean simple shape. No gradients, no strands.
- Plain solid-colour shirt or top. No small logos, no accessories, nothing that breaks at small size.
- Narrow small torso. Arms and legs are thin black lines with smooth joint rotation.
- Small flat round hands, minimal feet.
- No thickness, no sculpted face, no cylindrical limbs, no cloth volume, no shading on the body.

### The world is fully 3D

- Every background, room, floor, prop, tree, bench and building is a shaded 3D object.
- PBR materials, directional sunlight, contact shadows, real perspective.
- Camera moves cinematically: smooth track, push-in, pan, and clean cuts.

### How the two combine

- The character is drawn on a high-resolution canvas, then placed as a flat plane in the 3D scene.
- The plane always faces the camera (billboard).
- The character still casts a real shadow onto the 3D floor through an invisible shadow caster.
- Characters never receive 3D light: no highlights, no ambient shading on the artwork.

## Video spec

- 1080x1920, 9:16, 60 fps, H.264 + AAC, yuv420p, faststart.
- Duration 45 to 60 seconds unless the topic needs more.
- Hook inside the first 3 seconds. One idea per 3 to 5 seconds.
- Every fact must be checkable. No invented numbers.

## TTS (inherited from the parent repo, already validated)

| Setting | Value |
|---|---|
| Model | `f5-tts:Eempostor/F5-TTS-INDO-FINETUNE-V2` |
| Speed | 1.05x (`F5_SPEED=1.0` in CI, rate applied in the mix) |
| NFE steps | 16 |
| Master chunk size | 270 chars (`F5_MASTER_CHUNK_CHARS`) |
| Chunk gap | 0.32 s (`F5_MASTER_GAP`) |
| Tail | 1.2 s |
| BGM | 0.30 gain with sidechain ducking under the voice |
| Mix rule | total length = max(timeline, voice + 0.4), never trim the voice |

Spoken text comes from `*_tts.txt`. Captions come from `*_script.txt`. Word times are
mapped onto the script tokens, so screen text and spoken text may differ.

| On screen | Spoken |
|---|---|
| EXELYN | Ekselin |
| AI | Eijen |
| Google | Gugel |
| Ollama | Olama |
| Qwen | Kwen |

## CTA (standard outro)

```
headline : "SIMPAN VIDEO INI"
pill     : "SIMPAN"
button   : "SUBSCRIBE"  (red #ff0033, arrow)
brand    : "EXELYN" + tagline "AI & CODING MADE SIMPLE"
caption  : "SUBSCRIBE EXELYN"
```

The CTA is the only place where the brand name appears on screen.

## Automation flow

```
topic -> brief (approval) -> scene_preview.png (approval) -> final .mp4
```

- A topic alone must be enough. The system writes the brief, the narration, the shot list,
  the environment list and the SFX/BGM plan without further input.
- Nothing renders before the brief and the preview are approved.

## Asset catalogue

```
assets/   texture generators (fabric, paving, facades), bgm, sfx
scenes/   stickman2d.js  flat cel character rig
          town.js        3D town stage (buildings, trees, benches, sun, shadows)
          studio.js      3D studio stage
scripts/  render_preview.mjs   puppeteer-core + system chromium -> output/*.png
output/   scene_preview.png, character_preview_2d.png, <slug>.mp4
```

## Commands

```bash
# static server for the preview pages
python3 -m http.server 12100 --directory .

# character preview (4 panels)
PREVIEW_URL=http://127.0.0.1:12100/stickman-3d-shorts/preview2d.html \
  node stickman-3d-shorts/scripts/render_preview.mjs preview2d.html character_preview_2d.png

# narration
python scripts/generate_audio.py --script input/<slug>_script.txt --tts input/<slug>_tts.txt \
  --out public/voiceover.mp3 --master
```

## Rendering stack

- Three.js 0.169: `MeshStandardMaterial` and `MeshPhysicalMaterial`, PCF soft shadows,
  `RoomEnvironment` IBL, ACES Filmic tone mapping.
- Character: Canvas 2D at 1024x2048, thick outlines, flat fills, no gradients.
- Capture: puppeteer-core with `/usr/bin/chromium`
  (`--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`).
- Encode: ffmpeg, `-pix_fmt yuv420p -movflags +faststart`.
