# short-content — EXELYN automated vertical video factory

Fully automated 1080×1920 (9:16) production pipeline for YouTube Shorts and
Instagram Reels. One command turns a text script into a finished MP4 with an
Indonesian male voiceover, word-perfect karaoke captions, procedural SFX,
ambient BGM and animated motion graphics.

**Sample production:** _Alasan Jawaban AI Kamu Sering Ngawur: Gunakan Teknik
Role-Based Prompting_ → `output/exelyn_role_prompting_motion.mp4` (41.66 s,
60 fps, F5-TTS Indonesian voice, 3D camera rig + parallax dust).

---

## Quick start

Requirements: Python 3.11 for the TTS venv, Node.js 20+, `uv`, `ffmpeg`/`ffprobe`, and Chromium.

```bash
uv venv --python 3.11 .venv-tts
uv pip install --python .venv-tts/bin/python -r requirements-tts.txt
./scripts/setup_f5.sh          # 1.3 GB checkpoint + 6 s male reference
pip install -r requirements.txt
npm install
./build_video.sh
```

`build_video.sh` runs the complete pipeline:

```
input/role_prompting_script.txt
      │
      ▼
[1] generate_audio.py   F5-TTS Eempostor/F5-TTS-INDO-FINETUNE-V2 (CPU)
      │                 → podcast voice chain → voiceover.mp3
      │                 faster-whisper word timestamps → captions.json
      │                 word-anchored scenes/SFX → timeline.json + video-data.json
      ▼
[2] generate_sfx.py     procedural SFX + dark ambient bed (numpy, no assets)
      ▼
[3] mix_audio.py        narration + BGM 12% + SFX → audio/mix.wav (-14 LUFS)
      ▼
[4] remotion render     1080×1920 @ 60fps → output/exelyn_role_prompting_motion.mp4
```

Useful scripts:

```bash
npm run audio      # regenerate voiceover + captions + timeline only
npm run sfx        # regenerate procedural SFX + BGM
npm run mix        # rebuild the final audio mix
npm run studio     # open Remotion Studio for live preview
npm run render     # render using the existing generated data
npm run typecheck  # TypeScript check
```

---

## Project layout

```
input/
  role_prompting_script.txt      narration for the current sample
  role_prompting_storyboard.json scenes, props, cue phrases and SFX cues
  script.txt                     previous AI Agent script (kept for reference)
  storyboard.json                previous AI Agent storyboard
  ref/ref_voice.wav              6 s male casual reference for F5-TTS
scripts/
  generate_audio.py       F5-TTS + podcast voice chain + Whisper timestamps
  setup_f5.sh             downloads the checkpoint and builds the reference voice
  generate_sfx.py         procedural SFX and ambient bed
  mix_audio.py            ffmpeg mix + loudness normalisation
  extract_logo.py         SVG icon → 512×512 transparent PNG
requirements-tts.txt      F5-TTS / torch / faster-whisper dependencies
models/                   F5 checkpoint (gitignored, 1.3 GB)
src/
  Root.tsx                Remotion composition (reads public/video-data.json)
  Video.tsx               timeline, captions, audio, progress bar
  components/             Background, GlassCard, KaraokeCaptions,
                          CameraRig, ParallaxDepth, LightSweep,
                          LaptopMockup, PhoneMockup, AnimatedTerminal,
                          BrowserWindow, SceneFrame, Watermark
  style/                  dark-glass-mono.json + darkGlassMono.ts (canonical preset)
  scenes/                 RoleHook, RoleBrand, RoleLayers, RoleSimulation,
                          RoleOutput, RoleOutro, plus the previous AI Agent scenes
public/
  logo-exelyn.svg         original EXELYN origami icon (from exelyn-ai-canvas)
  logo-exelyn.png         generated 512×512 transparent logo
  voiceover.mp3           generated narration
  captions.json           word-level timestamps (seconds)
  timeline.json           scene boundaries + absolute SFX times
  video-data.json         frame-level data consumed by Remotion
  sfx/*.wav               generated SFX
  audio/bgm.wav           generated ambient bed
  audio/mix.wav           final soundtrack
output/
  exelyn_role_prompting_motion.mp4  current render
  exelyn_ai_agent_v3.mp4            previous F5-TTS sample
  exelyn_ai_agent_v2.mp4            previous edge-tts sample
```

---

## How sync works

Timecodes in the storyboard are **not** used as hard cuts. Every scene start,
visual cue and SFX is anchored to the words actually spoken:

1. `generate_audio.py` synthesizes each sentence with F5-TTS, trims silence and
   concatenates scenes with known gaps, so scene boundaries are exact.
2. Each scene WAV is transcribed with `faster-whisper` (`small`, `id`) using
   word timestamps. Recognized words are aligned to the script tokens with
   `difflib`; unmatched brand/acronym words keep their interpolated slot and the
   displayed text always comes from the script.
3. Each scene declares its narration sentence and named cue phrases. The script
   finds the matching word index (exact match, then fuzzy match ≥ 0.72) and
   converts it to a frame.
4. SFX are resolved the same way (`anchor`) or as a relative offset (`at`).
5. Video length = voiceover duration + `meta.tailSeconds`, rounded to frames.

Result for the current sample: voiceover 40.66 s, video 2499 frames (41.66 s);
the final mix is −14.5 LUFS / −1.5 dBTP and the voice sits at 0 ms offset in
the mix.

---

## Storyboard format

```jsonc
{
  "meta": {
    "fps": 60, "width": 1080, "height": 1920,
    "tailSeconds": 1.0, "bgmVolume": 0.12, "bgmFadeOutSeconds": 2.0,
    "voice": "f5-tts:Eempostor/F5-TTS-INDO-FINETUNE-V2",
    "rate": "1.05x", "pitch": "reference"
  },
  "scenes": [
    {
      "id": "role_hook",
      "component": "RoleHook",
      "narration": "Alasan kenapa jawaban AI kamu sering ngawur dan kaku: karena kamu masih nanya kayak lagi nyari di Google.",
      "sfx": [{"file": "bass_impact_soft.wav", "at": 0.0, "gain": 0.55}],
      "cues": [
        {"id": "headline", "phrase": "Alasan kenapa"},
        {"id": "strike", "phrase": "nanya kayak"}
      ],
      "props": { "prompt": "buatin caption jualan", "headlineTop": "STOP NANYA AI", "headlineBottom": "KAYAK DI GOOGLE!" }
    }
  ]
}
```

- `narration` must appear verbatim in the active script file (currently
  `input/role_prompting_script.txt`).
- `cue.phrase` must appear verbatim in that scene's narration.
- `sfx[].anchor` is a phrase; `sfx[].at` is seconds from the scene start.
- `props` are passed untouched to the scene component.

To make a new video, edit `input/role_prompting_script.txt` and
`input/role_prompting_storyboard.json`, then run `./build_video.sh`. To use
different files or a different output name:

```bash
SCRIPT=input/my_script.txt STORYBOARD=input/my_storyboard.json SLUG=my_video ./build_video.sh
```

Add `F5_REUSE=1` to reuse cached sentence WAVs when only cues or visuals change.

---

## Visual system

**Default style: Dark Glassmorphism × Monochrome Tech Minimalism.**
Read [`docs/STYLE_DARK_GLASS_MONO.md`](docs/STYLE_DARK_GLASS_MONO.md) before
adding a scene. The canonical preset is `src/style/dark-glass-mono.json`,
exposed through `src/theme.ts`; import `COLORS`, `FONT`, `FONT_MONO`,
`glassStyle`, and `STYLE` instead of hardcoding new values.

- Background `#050506`, perspective grid, drifting dust particles, moving
  ambient spotlight and vignette.
- Glassmorphism: `rgba(255,255,255,0.035)`, `backdrop-filter: blur(24px)`,
  1 px `rgba(255,255,255,0.10)` border, specular corner highlight and a light
  sweep on every main card.
- Camera rig: spring-driven zoom, micro-pan and `rotateX`/`rotateY` 3D tilt per
  scene, with a soft breathing drift after the move settles.
- Monochrome rule: 90% neutral; cyan is a cold light leak only; red/amber/green
  are semantic (error/warning/success), never decoration.
- Product demos use real EXELYN AI UI captures. Keep the logo in the app header
  and show the full brand lockup in the intro and outro.
- Typography: Plus Jakarta Sans (headings) and Inter (body), bundled locally via
  `@fontsource` so renders never need network access.
- Captions: bottom-centre, 3-word chunks, active word gets a cyan glass pill,
  glow and slight scale. Timing comes from `captions.json`.
- Scene transitions: fade + scale + lift on every scene boundary.

### Reusable components

| Component | Purpose |
| --- | --- |
| `CameraRig` | Spring camera with zoom, pan, 3D tilt and focus spotlight |
| `ParallaxDepth` | Perspective grid, dust particles and ambient glow |
| `LightSweep` | Specular sweep across glass surfaces |
| `RoleHook` | Typed short prompt, red neon strike, kinetic headline |
| `RoleBrand` | Logo scale-in, masked EXELYN reveal, light sweep |
| `RoleLayers` | Receding bad prompt + 3 staggered glass layer cards |
| `RoleSimulation` | Chat window typing 3 prompt blocks with a moving cursor |
| `RoleOutput` | Send ripple, sharp answer card, green ready badge, source note |
| `RoleOutro` | Camera-wrapped Save + Follow CTA |
| `LaptopMockup` | Laptop bezel/screen for terminal or browser demos |
| `PhoneMockup` | Smartphone bezel for mobile tips |
| `AnimatedTerminal` | Typewriter prompt, pending/running/done log rows |
| `BrowserWindow` | Glass browser chrome with URL pill |
| `KaraokeCaptions` | Word-synced subtitles with active-word highlight |
| `GlassCard` | Shared glassmorphism surface |

---

## Audio

- Voice: F5-TTS Indonesian finetune `Eempostor/F5-TTS-INDO-FINETUNE-V2`
  (`nfe_step=16`, `speed=1.05`), using a 6 s male casual reference from the
  model card. Each sentence is generated separately, trimmed and joined with
  0.22 s gaps; scenes are joined with 0.38 s gaps.
- Word timestamps: `faster-whisper` `small`, language `id`, int8 on CPU.
- The model is CPU-only here (no CUDA). A full 50 s voiceover takes roughly
  20–30 minutes on 4 vCPU; set `F5_NFE_STEP=8` for a faster, rougher pass.
- Podcast voice chain: high-pass at 70 Hz, +2.2 dB warmth at 170 Hz, +1.6 dB
  presence at 3.2 kHz, −1.2 dB de-esser at 6.8 kHz, gentle 2.4:1 compression,
  and a −0.45 dBFS limiter before the final mix.
- BGM: procedurally generated dark ambient bed (55 Hz drone, filtered noise,
  slow LFO), mixed at 12% with a 2 s fade-out.
- SFX: `bass_impact_soft`, `brand_whoosh`, `glitch_error_soft`,
  `card_snap_1/2/3`, `typing_fast`, `success_chime`, `ui_pop` — all synthesized
  with numpy, so no missing-asset errors.
- Final mix: 48 kHz stereo, loudness-normalised to −14 LUFS / −1.5 dBTP.
- **License note:** the `Eempostor/F5-TTS-INDO-FINETUNE-V2` checkpoint is
  CC-BY-NC 4.0 (non-commercial). Clear commercial use with the model author or
  swap in a commercially licensed checkpoint before monetising the video.

---

## Sample scene map

| Scene | Time | Visual |
| --- | --- | --- |
| Hook | 0.15–5.75 s | Typed “buatin caption jualan”, red X, kinetic “STOP NANYA AI KAYAK DI GOOGLE!” |
| Brand | 5.75–10.06 s | Logo scale-in, masked EXELYN reveal, glass card light sweep |
| Layers | 10.06–20.51 s | Bad prompt blurs away, 3 cards snap in: Peran / Konteks / Batasan |
| Simulation | 20.51–31.59 s | Chat window types the 3 prompt blocks, cursor pans, Send ripples |
| Output | 31.59–36.19 s | Sharp 3-sentence answer, green “OUTPUT TAJAM & SIAP PAKAI”, source note |
| Outro | 36.19–41.66 s | Logo frame, Save + Follow auto-click, “SIMPAN & FOLLOW EXELYN” |

---

## Logo

The original EXELYN origami icon comes from
[`EXELYN404/exelyn-ai-canvas`](https://github.com/EXELYN404/exelyn-ai-canvas)
(`public/exelyn-icon.svg`). It is stored here as `public/logo-exelyn.svg` and
rasterized to a 512×512 transparent `public/logo-exelyn.png`:

```bash
python3 scripts/extract_logo.py
```

`BrandIntro` and `OutroCTA` render the PNG above the EXELYN wordmark with a
scale-up entrance and a soft cyan glow. The sparkle icon remains as a fallback
if the PNG is missing.

## Troubleshooting

- F5-TTS needs the 1.3 GB checkpoint in `models/F5-TTS-INDO-FINETUNE-V2/`.
  Run `./scripts/setup_f5.sh` once. The model and `.venv-tts/` are gitignored.
- F5-TTS is CPU-only on this host. If a render is too slow, lower
  `F5_NFE_STEP` (8–12) or supply `public/voiceover.mp3` manually and skip
  `generate_audio.py`; captions must still be regenerated from that audio.
- If Chromium lives elsewhere, set `BROWSER_EXECUTABLE=/path/to/chromium`.
- Render concurrency defaults to 4; override with `CONCURRENCY=8`.
- `npm run typecheck` requires `public/video-data.json`; run `npm run audio`
  once after cloning if it is missing.
