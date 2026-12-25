# 02 — UIX

**Durasi preview:** 32 s · **Rasio:** 1080×1920 · **Topik:** full-stack framework
**Repo:** https://github.com/unyt-org/uix · **Lisensi:** MIT
**Situs:** https://uix.unyt.org · **Data dicek:** 25 Des 2026

## Naskah narasi

> State yang sama bisa hidup di dua device sekaligus.
> Klik di satu layar, layar lain ikut berubah. Tanpa API tambahan, tanpa websocket manual.
> Masalahnya, di framework biasa, reload sekali state hilang. Sinkronisasi jadi kerja tambahan.
> UIX menyelesaikan itu. Framework full-stack dari unyt.org, jalan di backend Deno, dan mendukung JSX.
> UIX menyambung state langsung ke DOM. Tanpa virtual DOM, tanpa lapisan render tambahan.
> State-nya shared dan bisa dipulihkan setelah reload. Ada juga SSR dengan partial hydration dan cross-realm import.
> Testing library, stage, dan deployment sudah termasuk.
> Simpan video ini, lalu coba UIX di project berikutnya.

## Storyboard

| Waktu | Scene | Visual |
| --- | --- | --- |
| 0–6 s | Hook | “State yang sama, di dua device” + chip MIT/Deno |
| 6–12 s | Masalah | Baris error reload, meter sinkronisasi manual |
| 12–19 s | Reveal | Tree `uix.unyt.org`: deno, shared state, cross-realm |
| 19–27 s | Demo | Dua device (laptop + HP) menampilkan counter sama |
| 27–32 s | CTA | “Framework kecil. Ide besar.” + testing/deploy |

## Caption siap pakai

UIX dari unyt.org menyimpan state di backend Deno, menyambungnya langsung ke DOM,
dan bisa dipulihkan setelah reload. Tanpa virtual DOM, dengan shared state antar
device. Buat kamu yang bosan merangkai fetch, websocket, dan cache cuma untuk
sinkronisasi.

#uix #deno #webdev #javascript #opensource #exelyn

## Catatan

- Preview memakai demo konsep counter, bukan kode API resmi. Jangan tampilkan
  snippet yang seolah-olah dokumentasi.
- UIX masih kecil (sekitar 100 bintang). Framing “framework kecil, ide besar”
  lebih jujur daripada klaim “pengganti React”.
