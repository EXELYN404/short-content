# Batch 25 Des 2026 — Open Source yang Sedang Naik

Empat short 9:16 tentang proyek open source yang aktif Desember 2026.
Semua preview berjalan di browser pada kanvas 1080×1920, tanpa audio, memakai
style **Dark Glassmorphism × Monochrome Tech Minimalism**.

| # | Folder | Topik | Durasi | Hook |
| --- | --- | --- | --- | --- |
| 00 | `00_immich/` | Immich — Google Photos di server sendiri | 32 s | Foto kamu nggak perlu nyewa cloud |
| 01 | `01_noca/` | NVIDIA NOCA — computer-use agent | 34 s | Satu terminal, delapan desktop |
| 02 | `02_uix/` | UIX — full-stack framework Deno | 32 s | State yang sama di dua device |
| 03 | `03_openhands/` | OpenHands Agent Canvas | 34 s | Semua agent, satu dashboard |

## Cara preview

```bash
# dari root repo
python3 -m http.server 12000
```

Buka `http://localhost:12000/` untuk galeri, atau
`http://localhost:12000/output/2026-12-25/` untuk batch ini.

Kontrol: `Space` pause/play, `R` ulang dari awal, `?t=12` untuk melompat ke
detik tertentu, `?paused=1` untuk frame statis (berguna saat screenshot).

## Jadwal upload

| Tanggal | Waktu | Video | Platform |
| --- | --- | --- | --- |
| 26 Des 2026 | 19.00 WIB | 00_immich | Shorts + Reels + TikTok |
| 27 Des 2026 | 19.00 WIB | 01_noca | Shorts + Reels + TikTok |
| 28 Des 2026 | 19.00 WIB | 02_uix | Shorts + Reels |
| 29 Des 2026 | 19.00 WIB | 03_openhands | Shorts + Reels + TikTok |

Jeda satu hari per video supaya tidak saling makan reach. Kalau salah satu
video performanya di atas 2× rata-rata, tunda video berikutnya 2 hari dan bikin
seri lanjutan dari topik itu.

## Judul dan caption

### 00 — Immich

- **Judul:** Foto Kamu Nggak Perlu Nyewa Cloud — Immich
- **Caption:** Google Photos kamu nagih tiap bulan? Immich adalah pengganti
  open source yang jalan di server sendiri. Backup otomatis dari HP, pencarian
  wajah, peta lokasi, dan file asli tetap di hard disk kamu. Cukup satu Docker
  Compose. Simpan video ini sebelum bayar cloud lagi.
- **Hashtag:** #immich #selfhosted #opensource #googlephotos #homelab #exelyn

### 01 — NVIDIA NOCA

- **Judul:** NVIDIA Bikin 8 Komputer Dikendalikan 1 Terminal
- **Caption:** NOCA adalah toolkit eksperimen NVIDIA untuk menjalankan AI agent
  di komputer terpisah: desktop, browser, dan terminal. Ada sandbox OpenShell,
  approval per tool, dan semua aksi direkam. Cocok buat yang riset computer-use
  agent tanpa mempertaruhkan laptop utama.
- **Hashtag:** #nvidia #aiagent #computeruse #opensource #security #exelyn

### 02 — UIX

- **Judul:** Framework Ini Bikin State Web Hidup di Semua Device
- **Caption:** UIX dari unyt.org menyimpan state di backend Deno, menyambungnya
  langsung ke DOM, dan bisa dipulihkan setelah reload. Tanpa virtual DOM,
  dengan shared state antar device. Buat kamu yang bosan merangkai fetch,
  websocket, dan cache cuma untuk sinkronisasi.
- **Hashtag:** #uix #deno #webdev #javascript #opensource #exelyn

### 03 — OpenHands

- **Judul:** Satu Dashboard untuk Semua Coding Agent Kamu
- **Caption:** OpenHands Agent Canvas menjalankan OpenHands, Claude Code, Codex,
  Gemini, dan OpenCode dari satu tempat. Bisa self-host di laptop, Docker, VM,
  atau cloud, dan automasinya bisa menghubungkan GitHub, Slack, serta Linear.
  Simpan video ini sebelum workspace kamu makin berantakan.
- **Hashtag:** #openhands #codingagent #ai #opensource #devtools #exelyn

## Catatan produksi

- Preview di repo ini adalah motion HTML, belum ada audio. Naskah narasi ada di
  README tiap folder dan sudah dipecah per cue.
- Untuk render final: rekam kanvas 1080×1920 30/60 fps dengan Playwright +
  `ffmpeg`, lalu tempel narasi F5-TTS sesuai aturan di `AGENTS.md` dan
  `docs/STYLE_DARK_GLASS_MONO.md`.
- Jangan ubah `index.html` batch tanpa mengecek ulang durasi di
  `data-total` dan `data-start` tiap scene.
- Fakta yang dipakai (bintang GitHub, lisensi) dicek 25 Des 2026. Perbarui
  angka sebelum upload kalau sudah lewat sebulan.
