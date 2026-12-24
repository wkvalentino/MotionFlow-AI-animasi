---
name: loka-tech-motion
description: >-
  Panduan lengkap dan sistem produksi untuk membuat video motion graphics
  vertikal 9:16 bergaya tech-explainer modern (seperti gaya Loka.Vista: latar
  navy grid, tipografi kinetik multi-warna, matriks data 200-kotak, simulasi
  kode & terminal, grafik batang delta, serta maskot chibi 2D interaktif)
  menggunakan Remotion maupun Adobe After Effects dengan sinkronisasi musik
  dan ritme visual presisi. Gunakan skill ini setiap kali pengguna meminta AI
  membuat naskah visual, komposisi Remotion, atau script After Effects untuk
  video pendek edukasi teknologi / coding / produk digital.
---

# Skill Produksi Video Tech-Explainer Vertikal (Gaya Loka Motion)

Skill ini membungkus seluruh standar visual, struktur penceritaan, alur sinkronisasi musik-ritme, template kode **Remotion**, serta script otomasi **Adobe After Effects** agar AI dapat menghasilkan video motion graphics vertikal (1080×1920) yang tajam, ritmis, dan konsisten.

---

## 1. Kapan Skill Ini Dipanggil

Aktifkan seluruh aturan dalam skill ini ketika pengguna ingin:
1. Membuat video pendek vertikal (TikTok, Instagram Reels, YouTube Shorts) bertema teknologi, coding, AI, SaaS, atau bedah data.
2. Menyusun komposisi **Remotion** (`1080×1920`, 30fps atau 60fps) lengkap dengan sinkronisasi ketukan musik (BPM).
3. Menghasilkan script **ExtendScript (`.jsx`)** atau **AE Expressions** untuk Adobe After Effects dengan gaya *tech blueprint + kinetic typography*.
4. Memecah naskah Voice-Over (VO) menjadi *shot-list* frame-akurat berbasis ketukan musik (*beat-grid*).

---

## 2. Identitas Gaya Visual Inti

Rujuk detail lengkap pada `references/spesifikasi-gaya-visual.md`. Ringkasan aturan wajib:

1. **Kanvas & Latar Belakang**:
   - Resolusi wajib: `1080 × 1920` (rasio 9:16), **60 fps** (atau minimal 30 fps).
   - Warna dasar: Navy gelap (`#091322`) dengan radial glow lembut di bagian atas/tengah (`#112A4A`) + garis grid blueprint `48px × 48px` (`rgba(56, 189, 248, 0.06)`).
2. **Tipografi Kinetik Semantik**:
   - Headline: Sans-serif geometris tebal (*Plus Jakarta Sans ExtraBold* / *Montserrat Black*), rata tengah, jarak baris rapat (`line-height: 1.08`).
   - Pewarnaan kata per peran makna:
     - **Putih (`#F8FAFC`)**: Kata penghubung / konteks netral.
     - **Amber Emas (`#FACC15`)**: Kata kunci utama, pertanyaan pancingan (*hook*), angka hero, dan CTA.
     - **Cyan (`#38BDF8`)**: Nama teknologi, fitur bawaan, atau istilah sistem.
     - **Hijau (`#22C55E`)**: Solusi, status lulus, peningkatan, label "GRATIS".
     - **Merah Koral (`#F43F5E`)**: Masalah, kode usang, status gagal.
3. **Zona Aman (Safe Zone TikTok/Reels)**:
   - Atas `180px`: Kosongkan dari teks utama (area status bar / notch).
   - Kanan `140px`: Hindari elemen kritis di tepi kanan bawah (area tombol Like/Comment/Share).
   - Bawah `480px`: Zona khusus **Maskot Chibi Host** + ruang napas di atas caption platform.
4. **Komponen Khas yang Wajib Dipakai Bergantian**:
   - **Floating App Badges**: Ikon kartu membulat miring `±6°` dengan *spring pop*.
   - **200-Unit Matrix Grid**: 20 kolom × 10 baris kotak mikro yang terisi berurutan mengikuti angka counter persentase.
   - **IDE Code Window**: Jendela kode gelap (`#0B1220`) dengan 3 titik macOS, nomor baris monospace, *syntax highlight*, dan efek sorot/gulir baris.
   - **Terminal Typing Box**: Ketikan perintah `$ npx ...` per karakter sinkron dengan ketukan 1/16 + baris hasil `✓ berhasil`.
   - **Bar Chart Perbandingan**: 2 batang vertikal (Sebelum vs Sesudah) lengkap dengan angka persentase dan label delta (`+37`).
   - **Maskot Chibi Foreground**: Karakter pembawa acara di 30% bawah layar yang berganti pose/ekspresi setiap pergantian babak (berpikir, kaget, memegang kaca pembesar, mengetik laptop, mengacungkan jempol, selebrasi).

---

## 3. Arsitektur Narasi 8-Babak (Format 35–45 Detik)

Saat menyusun storyboard atau kode Remotion dari naskah pengguna, bagi video ke dalam struktur ritmis berikut:

| Babak | Waktu Ideal | Tujuan Narasi | Visual & Pergerakan Utama |
| :--- | :--- | :--- | :--- |
| **01. Hook** | `00:00 – 00:04` | Pertanyaan provokatif / penantang | 2 ikon aplikasi miring + judul raksasa kuning pop-in per kata |
| **02. Bukti Awal** | `00:04 – 00:06` | Fakta riset / skala pengujian | Logo sumber + angka hero besar (`200`) + matriks kotak kosong |
| **03. Masalah Data** | `00:06 – 00:10` | Mengungkap kegagalan awal | Matriks 200 kotak terisi cepat (Hijau vs Merah) + counter `0% → 55%` |
| **04. Akar Masalah** | `00:10 – 00:15` | Menunjukkan kode/proses usang | Jendela kode macOS bergulir cepat + badge jumlah baris (`25 BARIS`) |
| **05. Perbandingan** | `00:15 – 00:18` | Alternatif bawaan yang lebih ringan | Kode ringkas (`4 BARIS`) + perbandingan visual `25` vs `4` + tombol interaktif |
| **06. Solusi & Instalasi** | `00:18 – 00:30` | Memperkenalkan alat & cara pasang | Kartu produk + grid 4 logo pendukung + terminal mengetik perintah `npx` |
| **07. Hasil & Dampak** | `00:30 – 00:39` | Bukti peningkatan terukur | Grafik batang naik `55% → 92%` (`+37`) + kartu pemindaian pola lama ke baru |
| **08. CTA Penutup** | `00:39 – 00:43` | Ajakan follow / aksi selanjutnya | Logo brand di atas, teks "FOLLOW" besar dengan kilau cyan, maskot selebrasi |

---

## 4. Aturan Wajib Sinkronisasi Musik & Ritme

Rujuk panduan lengkap di `references/panduan-sinkronisasi-ritme.md`. Setiap pembuatan animasi harus mematuhi hukum fisika ritme berikut:

1. **Hitung Grid Frame dari BPM**:
   $$\text{Frames Per Beat} = \frac{\text{FPS} \times 60}{\text{BPM}}$$
   Contoh pada `60 fps` dan `120 BPM`: `1 ketukan (1/4) = 30 frame`, `1/8 = 15 frame`, `1/16 = 7.5 frame`.
2. **Anticipation Pre-Roll (2–3 Frame)**:
   Mulai gerakan *scale-in* atau *slide* tepat **2 frame sebelum** puncak ketukan drum/transient audio agar posisi puncak overshoot (`scale: 1.06`) mendarat persis di frame ketukan.
3. **Hierarki Ketukan**:
   - **Downbeat (Ketukan 1 & 3)**: Ganti babak (*scene cut*), ubah ekspresi maskot, atau munculkan kartu utama.
   - **Backbeat (Ketukan 2 & 4)**: Munculkan kata sorotan (*highlight*) kuning/cyan dan angka besar.
   - **Subdivision (1/8 & 1/16)**: Jalankan efek ketikan terminal, pengisian kotak matriks berurutan (*stagger*), dan denyut latar halus.
4. **Audio Ducking**:
   Turunkan volume musik latar sebesar `-12 dB` hingga `-15 dB` saat Voice-Over berbicara, lalu naikkan kembali secara halus (`release 250ms`) pada jeda napas `0.25s`.

---

## 5. Instruksi Eksekusi untuk AI Agent

### A. Jika Pengguna Meminta Proyek Kode / Remotion:
1. Gunakan template di `templates/LokaMotionTemplate.tsx` sebagai fondasi.
2. Wajib impor dan gunakan fungsi `useBeatSync(bpm)` sehingga seluruh transisi, *pop-in*, dan ketikan otomatis terikat pada frame ketukan musik.
3. Gunakan `spring({ frame, fps, config: { damping: 14, stiffness: 220, mass: 0.7 } })` untuk efek *pop-in* yang kenyal namun berhenti bersih tanpa getaran berlebihan.
4. Gunakan `interpolate(..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` untuk seluruh pergeseran posisi dan opasitas.

### B. Jika Pengguna Meminta Workflow Adobe After Effects:
1. Rujuk daftar plugin presisi pada `references/stack-after-effects-plugin.md`.
2. Jalankan atau berikan script `scripts/Setup_LokaTech_Comp.jsx` untuk membangun kanvas 1080×1920, grid 48px, safe-zone, dan layer marker BPM otomatis.
3. Jalankan atau berikan `scripts/DotMatrix_200_Generator.jsx` apabila video memerlukan infografis matriks 200-unit.
4. Terapkan **Inertial Bounce Expression** pada properti `Scale` dan `Position` untuk meniru kurva spring Remotion di dalam After Effects.

---

## 6. Checklist Verifikasi Sebelum Render

- [ ] Apakah setiap perubahan kalimat VO diiringi perubahan visual atau ekspresi maskot maksimal setiap 2–3 detik?
- [ ] Apakah angka statistik menggunakan `tabular-nums` agar tidak bergetar ke kiri-kanan saat counter berjalan?
- [ ] Apakah seluruh teks utama berada di atas `y = 1440px` (aman dari deskripsi & caption video pendek)?
- [ ] Apakah musik latar sudah di-*ducking* di bawah Voice-Over dan SFX klik/whoosh sejajar dengan transient gerakan?
