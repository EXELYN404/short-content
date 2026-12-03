# short-content — EXELYN automated vertical video factory

Fully automated 1080×1920 (9:16) production pipeline for YouTube Shorts and
Instagram Reels. One command turns a text script into a finished MP4 with an
Indonesian male voiceover, word-perfect karaoke captions, procedural SFX,
ambient BGM and animated motion graphics.

**Sample production:** _Apa Itu AI Agent? Penjelasan Simpel untuk Pemula_ →
`output/exelyn_ai_agent_v2.mp4` (50.89 s, 60 fps).

---

## Quick start

Requirements: Python 3.10+, Node.js 20+, `ffmpeg`/`ffprobe`, and Chromium.

```bash
pip install -r requirements.txt
npm install
./build_video.sh
```

`build_video.sh` runs the complete pipeline:

```
input/script.txt
      │
      ▼
[1] generate_audio.py   edge-tts (id-ID-ArdiNeural, +11%, pitch +4Hz)
      │                 → podcast voice chain → voiceover.mp3
      │                 WordBoundary events → captions.json
      │                 word-anchored scenes/SFX → timeline.json + video-data.json
      ▼
[2] generate_sfx.py     procedural SFX + dark ambient bed (numpy, no assets)
      ▼
[3] mix_audio.py        narration + BGM 13% + SFX → audio/mix.wav (-14 LUFS)
      ▼
[4] remotion render     1080×1920 @ 60fps → output/exelyn_ai_agent_v2.mp4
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
  script.txt              narration, read verbatim by edge-tts
  storyboard.json         scenes, props, cue phrases and SFX cues
scripts/
  generate_audio.py       TTS + podcast voice chain + word timestamps
  generate_sfx.py         procedural SFX and ambient bed
  mix_audio.py            ffmpeg mix + loudness normalisation
  extract_logo.py         SVG icon → 512×512 transparent PNG
src/
  Root.tsx                Remotion composition (reads public/video-data.json)
  Video.tsx               timeline, captions, audio, progress bar
  components/             Background, GlassCard, KaraokeCaptions,
                          LaptopMockup, PhoneMockup, AnimatedTerminal,
                          BrowserWindow, SceneFrame, Watermark
  scenes/                 HookChat, BrandIntro, ConceptCompare,
                          AgentSimulation, ToolsGrid, OutroCTA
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
  exelyn_ai_agent_v2.mp4  current render
  exelyn_ai_agent_pemula.mp4  previous render
```

---

## How sync works

Timecodes in the storyboard are **not** used as hard cuts. Every scene start,
visual cue and SFX is anchored to the words edge-tts actually spoke:

1. `generate_audio.py` streams `WordBoundary` events (100 ns ticks) and writes
   `captions.json` with `{text, start, end}` per word.
2. Each scene declares its narration sentence and named cue phrases. The script
   finds the matching word index (exact match, then fuzzy match ≥ 0.72) and
   converts it to a frame.
3. SFX are resolved the same way (`anchor`) or as a relative offset (`at`).
4. Video length = voiceover duration + `meta.tailSeconds`, rounded to frames.

Result for the sample: voiceover 49.99 s, video 3054 frames (50.89 s), and the
success chime lands on “tanpa perlu kamu klik” at 34.26 s — the same moment the
third task row turns green.

---

## Storyboard format

```jsonc
{
  "meta": {
    "fps": 60, "width": 1080, "height": 1920,
    "tailSeconds": 0.9, "bgmVolume": 0.13, "bgmFadeOutSeconds": 2.0,
    "voice": "id-ID-ArdiNeural", "rate": "+11%", "pitch": "+4Hz"
  },
  "scenes": [
    {
      "id": "hook",
      "component": "HookChat",
      "narration": "Kamu masih mikir AI itu cuma tempat tanya jawab kayak chatbot biasa?",
      "sfx": [{"file": "bass_impact_soft.wav", "at": 0.0, "gain": 0.55}],
      "cues": [{"id": "reveal", "phrase": "cuma tempat tanya jawab"}],
      "props": { "question": "Apa itu AI?", "headlineTop": "BUKAN SEKADAR", "headlineBottom": "CHATBOT!" }
    }
  ]
}
```

- `narration` must appear verbatim in `input/script.txt`.
- `cue.phrase` must appear verbatim in that scene's narration.
- `sfx[].anchor` is a phrase; `sfx[].at` is seconds from the scene start.
- `props` are passed untouched to the scene component.

To make a new video, edit `script.txt` and `storyboard.json`, then run
`./build_video.sh`. Use `SLUG=my_video ./build_video.sh` to change the output
filename.

---

## Visual system

- Background `#09090b`, animated grid, ambient cyan/violet glow, vignette.
- Glassmorphism: `rgba(255,255,255,0.04)`, `backdrop-filter: blur(16px)`,
  1 px `rgba(255,255,255,0.12)` border, soft inner highlight.
- Typography: Plus Jakarta Sans (headings) and Inter (body), bundled locally via
  `@fontsource` so renders never need network access.
- Captions: bottom-centre, 3-word chunks, active word gets a cyan glass pill,
  glow and slight scale. Timing comes from `captions.json`.
- Scene transitions: fade + scale + lift on every scene boundary.

### Reusable components

| Component | Purpose |
| --- | --- |
| `LaptopMockup` | Laptop bezel/screen for terminal or browser demos |
| `PhoneMockup` | Smartphone bezel for mobile tips |
| `AnimatedTerminal` | Typewriter prompt, pending/running/done log rows |
| `BrowserWindow` | Glass browser chrome with URL pill |
| `KaraokeCaptions` | Word-synced subtitles with active-word highlight |
| `GlassCard` | Shared glassmorphism surface |

`LaptopMockup` and `PhoneMockup` are ready for storyboards that need device
frames; the sample uses the floating browser window for the agent demo.

---

## Audio

- Voice: `id-ID-ArdiNeural`, rate `+11%`, pitch `+4Hz` for a younger, casual
  delivery. The script keeps natural pauses through punctuation and ellipses.
- Podcast voice chain: high-pass at 70 Hz, +2.2 dB warmth at 170 Hz, +1.6 dB
  presence at 3.2 kHz, −1.2 dB de-esser at 6.8 kHz, gentle 2.4:1 compression,
  and a −0.26 dBFS limiter before the final mix.
- BGM: procedurally generated dark ambient bed (55 Hz drone, filtered noise,
  slow LFO), mixed at 13% with a 2 s fade-out.
- SFX: `bass_impact_soft`, `brand_whoosh`, `ui_pop`, `typing_fast`,
  `success_chime` — all synthesized with numpy, so no missing-asset errors.
- Final mix: 48 kHz stereo, loudness-normalised to −14 LUFS / −1.5 dBTP.

---

## Sample scene map

| Scene | Time | Visual |
| --- | --- | --- |
| Hook | 0.00–4.15 s | Chatbot card, red X, “BUKAN SEKADAR CHATBOT!” |
| Brand | 4.15–9.30 s | Origami logo above EXELYN, glass card with light sweep |
| Concept | 9.30–24.31 s | Chatbot vs AI Agent flow (Tujuan → Rencana → Buka Tools → Selesai) |
| Simulation | 24.31–36.58 s | Agent window types the prompt, 3 tasks complete, cheapest fare + calendar |
| Tools | 36.58–43.17 s | OpenHands, CrewAI, AutoGPT cards with source note |
| Outro | 43.17–50.89 s | Logo, Save + Follow buttons animate, “SIMPAN & FOLLOW EXELYN” |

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

- `edge-tts` needs outbound HTTPS to Microsoft's TTS endpoint. If it fails, the
  script retries three times; check network access.
- If Chromium lives elsewhere, set `BROWSER_EXECUTABLE=/path/to/chromium`.
- Render concurrency defaults to 4; override with `CONCURRENCY=8`.
- `npm run typecheck` requires `public/video-data.json`; run `npm run audio`
  once after cloning if it is missing.
