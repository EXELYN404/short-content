# Template video EXELYN (role_prompting)

Template yang dipakai: **"Alasan Jawaban AI Kamu Sering Ngawur"**
(`input/role_prompting_script.txt` + `input/role_prompting_storyboard.json`).
Semua teks di scene diambil dari `props` storyboard, jadi video baru **tidak
butuh ubah kode** — cukup ganti dua file input.

## 1. File yang diubah

| File | Isi |
| --- | --- |
| `input/<slug>_script.txt` | narasi lengkap, satu paragraf |
| `input/<slug>_storyboard.json` | `meta` + 6 scene (narration, cues, props) |

Salin dua file role_prompting, ganti nama jadi `<slug>_script.txt` dan
`<slug>_storyboard.json`, lalu edit isinya.

## 2. Urutan scene (jangan diubah komponennya)

| # | Komponen | Fungsi |
| --- | --- | --- |
| 1 | `RoleHook` | hook + prompt jelek + headline |
| 2 | `RoleBrand` | perkenalan EXELYN |
| 3 | `RoleLayers` | rumus 3 lapis (Peran, Konteks, Batasan) |
| 4 | `RoleSimulation` | simulasi prompt dibaca AI |
| 5 | `RoleOutput` | hasil jawaban AI |
| 6 | `RoleOutro` | simpan + follow |

## 3. Props tiap scene

```jsonc
// RoleHook
{"kicker":"KESALAHAN PROMPT #01","prompt":"buatin caption jualan",
 "headlineTop":"STOP NANYA AI","headlineBottom":"KAYAK DI GOOGLE!",
 "verdict":"PROMPT PENDEK = HASIL NGAWUR"}

// RoleBrand
{"kicker":"KENALIN","brand":"EXELYN","tagline":"AI & CODING MADE SIMPLE",
 "subline":"...","tags":["TIPS AI","PROMPTING","CODING"]}

// RoleLayers
{"kicker":"BONGKAR RUMUSNYA","title":"RUMUS 3 LAPIS","subtitle":"...",
 "oldPrompt":"...","oldVerdict":"...",
 "layers":[{"num":"01","title":"PERAN","label":"ROLE","question":"...","example":"..."}, ...]}

// RoleSimulation
{"kicker":"SIMULASI LIVE","title":"SATU PROMPT, TIGA LAPIS","subtitle":"...",
 "model":"EXELYN-1",
 "blocks":[{"num":"01","label":"PERAN","color":"#7dd3fc","text":"..."}, ...]}

// RoleOutput
{"kicker":"HASILNYA","title":"OUTPUT TAJAM","subtitle":"...",
 "userPrompt":"...","outputLines":["...","...","..."]}

// RoleOutro
{"brand":"EXELYN","tagline":"AI & CODING MADE SIMPLE",
 "headline":"SIMPAN & FOLLOW EXELYN","saveLabel":"SIMPAN","followLabel":"FOLLOW",
 "savedLabel":"TERSIMPAN","followingLabel":"DIIKUTI"}
```

## 4. Aturan yang divalidasi build

- `scene.narration` harus muncul **verbatim** di file script.
- Setiap `cue.phrase` harus muncul verbatim di `narration` scene itu.
- `cues` menentukan kapan visual berubah; `id` cue dipakai scene (`localCue`).
- `meta.fps` 60, `width` 1080, `height` 1920, `rate` 1.05x (default template).

## 5. Build

1. Edit `.github/video-config.json` → isi `slug`, `script`, `storyboard`,
   `tts_script`.
2. Push ke branch. Workflow `Build video` menjalankan:
   - narasi F5-TTS (±10–15 menit) → commit `public/voiceover.mp3` + JSON,
   - render Remotion 1080×1920 60 fps (±6–8 menit) → commit
     `output/<slug>.mp4`.
3. Hasil: `output/<slug>.mp4` di branch.

Render ulang setelah ubah visual saja: pakai workflow
`Render Google vs AI (artifact)` (tanpa regenerasi narasi).

## 6. Biaya waktu

| Tahap | Durasi |
| --- | --- |
| narasi F5-TTS (nfe 16, 3 chunk) | ±10–12 menit |
| render 60 fps (1877 frame) | ±6–8 menit |
| render 30 fps `--every-nth-frame=2` | ±3–4 menit |

Catatan: `--every-nth-frame=2` mempercepat audio 2x (bug Remotion), jangan
dipakai untuk video final. Untuk pratinjau cepat pakai `--scale=0.5`.
