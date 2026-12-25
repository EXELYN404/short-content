# 01 — NVIDIA NOCA

**Durasi preview:** 34 s · **Rasio:** 1080×1920 · **Topik:** computer-use agent
**Repo:** https://github.com/NVIDIA/NOCA · **Lisensi:** Apache-2.0
**Paper:** arXiv 2612.29645 · **Data dicek:** 25 Des 2026 — 12.4k bintang

## Naskah narasi

> Satu terminal, delapan desktop, dikendalikan AI.
> Bukan remote desktop biasa. Ini agent yang benar-benar mengeksekusi tugas di komputer terpisah.
> Tapi kasih AI akses penuh ke laptop kamu? Berani? Satu klik salah, file kerja bisa hilang.
> Di sinilah NOCA masuk. NVIDIA Open Computer Agent, toolkit eksperimen untuk menjalankan agent di target machine yang terisolasi.
> NOCA memakai sandbox OpenShell untuk membatasi akses file dan jaringan. Setiap tool yang mau dipakai harus lewat approval.
> Kamu bisa mengganti model planner dan executor, lalu memeriksa semua aksi yang direkam.
> Delapan VM, delapan sandbox, delapan tugas paralel, dari satu perintah.
> Simpan video ini, biar kamu nggak asal kasih akses ke agent.

## Storyboard

| Waktu | Scene | Visual |
| --- | --- | --- |
| 0–6 s | Hook | “Satu terminal. Delapan desktop.” + chip 8 VM |
| 6–12 s | Risiko | Dialog approval merah: hapus folder + kirim file |
| 12–19 s | Reveal | NOCA + shield di dalam dua ring sandbox |
| 19–28 s | Demo | Terminal `noca run`, grid 8 VM dengan progress bar |
| 28–34 s | CTA | “Agent yang kuat, tetap terkendali” + arXiv |

## Caption siap pakai

NOCA adalah toolkit eksperimen NVIDIA untuk menjalankan AI agent di komputer
terpisah: desktop, browser, dan terminal. Ada sandbox OpenShell, approval per
tool, dan semua aksi direkam. Cocok buat riset computer-use agent tanpa
mempertaruhkan laptop utama.

#nvidia #aiagent #computeruse #opensource #security #exelyn

## Catatan

- NOCA adalah toolkit riset, bukan produk siap pakai. Sebut “eksperimen” agar
  tidak menyesatkan.
- Jangan tampilkan perintah CLI spesifik yang tidak ada di dokumentasi resmi.
  Preview memakai `noca run tasks/*.yaml` sebagai ilustrasi.
