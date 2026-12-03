# short-content — EXELYN automated vertical video factory

Fully automated 1080×1920 (9:16) production pipeline for YouTube Shorts and
Instagram Reels. One command turns a text script into a finished MP4 with an
Indonesian male voiceover, word-perfect karaoke captions, procedural SFX,
ambient BGM and animated motion graphics.

**Sample production:** _Apa Itu AI Agent? Penjelasan Simpel untuk Pemula_ →
`output/exelyn_ai_agent_pemula.mp4` (50.63 s, 60 fps).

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
[1] generate_audio.py   edge-tts (id-ID-ArdiNeural, +8%) → voiceover.mp3
      │                 WordBoundary events → captions.json
      │                 word-anchored scenes/SFX → timeline.json + video-data.json
      ▼
[2] generate_sfx.py     procedural SFX + dark ambient bed (numpy, no assets)
      ▼
[3] mix_audio.py        narration + BGM 13% + SFX → audio/mix.wav (-14 LUFS)
      ▼
[4] remotion render     1080×1920 @ 60fps → output/exelyn_ai_agent_pemula.mp4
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
  generate_audio.py       TTS + word timestamps + scene/SFX timing resolver
  generate_sfx.py         procedural SFX and ambient bed
  mix_audio.py            ffmpeg mix + loudness normalisation
src/
  Root.tsx                Remotion composition (reads public/video-data.json)
  Video.tsx               timeline, captions, audio, progress bar
  components/             Background, GlassCard, KaraokeCaptions,
                          LaptopMockup, PhoneMockup, AnimatedTerminal,
                          BrowserWindow, SceneFrame, Watermark
  scenes/                 HookChat, BrandIntro, ConceptCompare,
                          AgentSimulation, ToolsGrid, OutroCTA
public/
  voiceover.mp3           generated narration
  captions.json           word-level timestamps (seconds)
  timeline.json           scene boundaries + absolute SFX times
  video-data.json         frame-level data consumed by Remotion
  sfx/*.wav               generated SFX
  audio/bgm.wav           generated ambient bed
  audio/mix.wav           final soundtrack
output/
  exelyn_ai_agent_pemula.mp4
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

Result for the sample: voiceover 49.73 s, video 3038 frames (50.63 s), and the
success chime lands on “tanpa perlu kamu klik” at 34.09 s — the same moment the
third task row turns green.

---

## Storyboard format

```jsonc
{
  "meta": {
    "fps": 60, "width": 1080, "height": 1920,
    "tailSeconds": 0.9, "bgmVolume": 0.13, "bgmFadeOutSeconds": 2.0,
    "voice": "id-ID-ArdiNeural", "rate": "+8%", "pitch": "+0Hz"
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

- Background `#050507`, animated grid, ambient cyan/violet glow, vignette.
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

- Voice: `id-ID-ArdiNeural`, rate `+8%`, pitch `+0Hz`.
- BGM: procedurally generated dark ambient bed (55 Hz drone, filtered noise,
  slow LFO), mixed at 13% with a 2 s fade-out.
- SFX: `bass_impact_soft`, `brand_whoosh`, `ui_pop`, `typing_fast`,
  `success_chime` — all synthesized with numpy, so no missing-asset errors.
- Final mix: 48 kHz stereo, loudness-normalised to −14 LUFS / −1.5 dBTP.

---

## Sample scene map

| Scene | Time | Visual |
| --- | --- | --- |
| Hook | 0.00–3.85 s | Chatbot card, red X, “BUKAN SEKADAR CHATBOT!” |
| Brand | 3.85–8.70 s | EXELYN glass card with light sweep |
| Concept | 8.70–24.34 s | Chatbot vs AI Agent flow (Tujuan → Rencana → Buka Tools → Selesai) |
| Simulation | 24.34–36.52 s | Agent window types the prompt, 3 tasks complete, cheapest fare + calendar |
| Tools | 36.52–43.40 s | OpenHands, CrewAI, AutoGPT cards with source note |
| Outro | 43.40–50.63 s | Save + Follow buttons animate, “SIMPAN & FOLLOW EXELYN” |

---

## Optional branding

Drop a transparent `public/logo.png` and the brand scene will use it instead of
the built-in sparkle icon. No other changes are required.

## Troubleshooting

- `edge-tts` needs outbound HTTPS to Microsoft's TTS endpoint. If it fails, the
  script retries three times; check network access.
- If Chromium lives elsewhere, set `BROWSER_EXECUTABLE=/path/to/chromium`.
- Render concurrency defaults to 4; override with `CONCURRENCY=8`.
- `npm run typecheck` requires `public/video-data.json`; run `npm run audio`
  once after cloning if it is missing.
