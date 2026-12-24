---
name: dunia-ngonten-satire-3d
description: >-
  Sistem produksi dan panduan referensi gaya animasi 3D clay/toy satir
  vertikal 9:16 berbasis pembedahan video @dunia_ngonten (durasi ~84 detik,
  24 FPS, pacing ~1,6 detik/shot, pola naskah Escalating Satire Loop,
  parody shield semesta fiktif lokal, karakter maskot dengan progres kostum,
  properti teks diegetik, dan VO rapat minim jeda). Gunakan skill ini setiap
  kali pengguna meminta AI membuat konsep cerita, naskah satir, storyboard
  shot-list, skrip scene Blender 3D, atau overlay subtitle Remotion bergaya
  animasi 3D storytelling komedi/satir Indonesia.
---

# Skill Referensi Animasi 3D Satir Storytelling (Gaya Dunia Ngonten)

Skill ini mendokumentasikan secara terukur seluruh formula visual, penceritaan, *pacing* kamera, tata suara, serta skrip bantu produksi hasil pembedahan video referensi TikTok **@dunia_ngonten** (ID `7719042206467624193`, 84,08 detik, 576×1024 → ditingkatkan ke standar produksi **1080×1920**, **24 FPS**, ~51 pergantian *shot*, rata-rata **1,6 detik/shot**).

---

## 1. Kapan Skill Ini Dipanggil

Aktifkan seluruh aturan dalam skill ini ketika pengguna ingin:
1. Membuat video animasi pendek vertikal (TikTok, Reels, Shorts) bertema **satir sosial, komedi situasi, atau edukasi berbasis cerita absurd**.
2. Menyusun naskah berpola **`Escalating Satire Loop`** (*Masalah → Solusi Absurd → "Tapi..." → Naik Level → Punchline Kosmik*).
3. Membangun *shot-list* atau storyboard **3D low-poly / clay-toy** dengan pergantian *angle* cepat (~1,5–2 detik per *shot*) dan lelucon tersembunyi pada properti teks (*diegetic props*).
4. Menyiapkan scene **Blender 3D** otomatis (9:16, 24 FPS, pencahayaan *matte clay* lembut) lewat `scripts/Setup_Satire3D_Blender.py`.
5. Membuat *overlay* **disclaimer banner + subtitle cepat 2–4 kata** versi kontras tinggi di **Remotion** menggunakan `templates/SatireSubtitleTemplate.tsx`.

---

## 2. Identitas Gaya Visual Inti

Rujuk detail teknis di `references/spesifikasi-gaya-3d-clay.md`. Aturan wajib:

1. **Format & Kanvas Produksi**:
   - Rasio wajib **9:16**, resolusi target produksi **1080 × 1920** (naik kelas dari referensi 576×1024 agar teks pada properti 3D tajam), frame rate **24 FPS** untuk nuansa animasi *clay/stop-motion* terasa hidup dan hangat.
2. **Estetika Material & Pencahayaan**:
   - Gaya **3D low-poly / clay-toy *matte*** (`Roughness: 0.65–0.85`, *specular* rendah, hindari kilap plastik berlebih).
   - Pencahayaan *soft diffused daylight / studio matte* agar topik satir berat tetap terasa ringan, jenaka, dan ramah ditonton.
3. **Konsistensi Karakter & Progres Kostum**:
   - Pertahankan **satu siluet ikonik** yang langsung terbaca dalam 0,3 detik (pada referensi: rambut jambul melengkung satu helai + proporsi kepala besar-ekspresif).
   - Gunakan **perubahan kostum sebagai penanda babak** (*visual storytelling*):
     - Babak awal (rakyat biasa): kaos kasual beridentitas brand akun.
     - Babak tengah (konyol/absurd): properti komedi di kepala (mis. panci/atribut jenaka).
     - Babak naik kelas (pejabat/elit): kemeja putih rapi + jas abu-abu berdasi.
4. **World-Building Satir (*Parody Shield*)**:
   - Pindahkan seluruh istilah sensitif dunia nyata ke **semesta fiktif lokal yang konsisten** (pada referensi: arsitektur pendopo joglo & bata merah kerajaan, *Aparatur Sipil Kerajaan / ASK*, *Partai Gelembung*, *Kas Kerajaan*).
   - Tampilkan **banner disclaimer kuning** singkat (`"Cerita ini fiktif belaka"`) pada detik `00:00–00:03` di area atas-tengah yang aman.
5. **Properti sebagai *Punchline* Sekunder (*Diegetic Props*)**:
   - Minimal 1 properti teks di setiap babak (papan target, nisan komedi, slip gaji, struk memanjang, kartu anggota partai, papan jadwal rapat) agar penonton tertarik *pause* atau menonton ulang.
6. **Subtitle Cepat & Kontras Tinggi**:
   - Potongan **2–4 kata per muncul**, selaras suku kata VO.
   - Letakkan di zona tengah-bawah (`y ≈ 64%–72%` tinggi frame, aman dari UI deskripsi TikTok).
   - **Peningkatan dari video referensi**: gunakan *backing pill/box* gelap transparan (`rgba(9,17,30,0.62)`) atau *stroke* hitam tegas + aksen kuning (`#FACC15`) pada 1 kata kunci agar tetap terbaca pada latar terang.

---

## 3. Arsitektur Naskah: *Escalating Satire Loop* (6 Babak, 60–90 Detik)

Rujuk panduan penulisan lengkap di `references/formula-naskah-satir.md`. Struktur standar:

| Babak | Proporsi Waktu (Acuan 84s) | Fungsi Narasi | Penanda Visual & Pivot |
| :--- | :--- | :--- | :--- |
| **01. Hook Kejutan** | `0% – 8%` (`00:00–00:07`) | Premis masalah + "solusi" paling ekstrem/absurd | Banner disclaimer kuning + wajah tertekan → *cut* cepat ke visual ironis |
| **02. Eskalasi 1 (Absurd)** | `8% – 29%` (`00:07–00:24`) | Alternatif konyol tanpa biaya/beban | Properti komedi di kepala + gerak bebas → pivot **"tapi gak enak juga ya"** |
| **03. Eskalasi 2 (Level Sistem)** | `29% – 51%` (`00:24–00:43`) | Naik kelas lewat jalur birokrasi/sistem fiktif | Ganti kostum rapi/jas → *close-up* dokumen resmi → pivot **"tapi cuma sebagian doang"** |
| **04. Eskalasi 3 (Level Kekuasaan)** | `51% – 74%` (`00:43–01:02`) | Masuk ke level elite / pengambil keputusan | Kartu keanggotaan fiktif + baliho raksasa + gedung megah → pivot **"tapi masih kurang"** |
| **05. Klimaks (Puncak Satir)** | `74% – 88%` (`01:02–01:14`) | Puncak ironi sistematis (rapat/jadwal/tunjangan) | Papan daftar satir → ketok palu / efek puncak → hujan konfeti/uang |
| **06. Punchline Kosmik & CTA** | `88% – 100%` (`01:14–01:24`) | *Zoom-out* hiperbolis + pemicu komentar | Podium + latar luar angkasa/galaksi → pertanyaan terbuka: **"Selanjutnya, kamu mau jadi apa?"** |

---

## 4. Aturan *Pacing*, Kamera & Audio

Rujuk spesifikasi rinci di `references/alur-pacing-kamera-audio.md`:

1. **Disiplin Pergantian Shot**:
   - Target **1,4–1,9 detik per shot** (pada 24 FPS = **34–45 frame/shot**). Video referensi 84 detik memiliki **51 shot** (~1,62 detik/shot).
   - Setiap kalimat baru atau pergantian frasa *"tapi..."* wajib memicu **hard cut**, perubahan sudut kamera, atau *close-up* properti teks.
2. **Aliran VO Rapat (Zero Dead Air)**:
   - Jangan biarkan jeda hening lebih dari **0,3 detik** di antara kalimat. Pada video referensi, hampir tidak ada keheningan sepanjang 00:00–01:23,6.
   - Target kecepatan bicara: **140–160 kata/menit** dengan intonasi santai, sedikit sarkastik, dan penekanan naik pada kalimat *"Selamat!"*, *"Tapi..."*, dan *punchline*.
3. **Target Energi & Mix Audio**:
   - Normalisasi *mean loudness* sekitar **`-19 dB` hingga `-16 dB`** dengan puncak di **`-1,3 dB` s.d. `-1,0 dB`**.
   - Turunkan BGM komedi ringan sebesar **`-12 dB` s.d. `-15 dB`** saat VO berbicara.
   - Pastikan **segmen transisi pertengahan (detik 20–30)** tetap punya *SFX riser*, *whoosh*, atau potongan komedi singkat agar energi audio tidak turun terlalu jauh.

---

## 5. Instruksi Eksekusi untuk AI Agent

### A. Jika Pengguna Meminta Naskah / Storyboard Baru:
1. Isi template `templates/Storyboard_EscalatingSatire.json` menggunakan topik dari pengguna.
2. Pastikan setiap nama lembaga, partai, atau jabatan disamarkan menjadi versi **semesta fiktif konsisten** (*parody shield*).
3. Pecah VO ke dalam blok `subtitle_chunks` berisi **2–4 kata** per tampilan, tandai 1 kata kunci aksen (`highlightWord`) pada kalimat penting.
4. Cantumkan minimal 1 teks *diegetic prop* unik untuk setiap babak.

### B. Jika Pengguna Meminta Setup Scene 3D di Blender:
1. Gunakan atau adaptasi `scripts/Setup_Satire3D_Blender.py`.
2. Pastikan resolusi `1080×1920`, `24 FPS`, pencahayaan *soft matte clay*, material *low-specular*, serta penanda timeline (`timeline_markers`) sesuai *timestamp* 6 babak.

### C. Jika Pengguna Meminta Overlay Subtitle & Finishing di Remotion:
1. Gunakan `templates/SatireSubtitleTemplate.tsx` pada komposisi **1080×1920, 24 FPS**.
2. Layer paling bawah adalah render video 3D (MP4/WebM), di atasnya **banner disclaimer kuning (`00:00–00:03`)** dan **subtitle kontras tinggi 2–4 kata**.

---

## 6. Checklist Verifikasi Sebelum Publikasi

- [ ] Apakah hook 3 detik pertama langsung menyodorkan solusi/pernyataan absurd yang membuat penonton berhenti *scroll*?
- [ ] Apakah *parody shield* (disclaimer kuning + caption + nama lembaga/karakter fiktif) sudah konsisten dari awal sampai akhir?
- [ ] Apakah rata-rata pergantian *shot* berada di kisaran **1,4–1,9 detik** tanpa *shot* statis lebih dari 3 detik?
- [ ] Apakah properti teks di dalam scene 3D terbaca jelas pada resolusi **1080×1920**?
- [ ] Apakah subtitle 2–4 kata tetap kontras tinggi di atas adegan terang maupun gelap?
- [ ] Apakah video ditutup dengan **pertanyaan terbuka** yang memancing penonton mengusulkan episode berikutnya di komentar?

---

## 7. Tambahan Wajib dari Analisis Referensi `@prompters.id` (ID `7720996536322182408`)

> Rujukan lengkap: `references/pola-gerak-dan-visual-prompters.md` (`79,81 detik`, `30 FPS`, `21 hard cut`, `mean_volume -16,3 dB`, `max_volume -0,7 dB`). **Bagian ini melengkapi seluruh aturan di atas tanpa menghapusnya.**

Kekurangan dari pola lama yang wajib ditutup agar setiap *scene* bergerak hidup seperti `@prompters.id`:

1. **Aksi Kontinu di Dalam Shot (*Continuous Action Beats*)**: Jangan hanya mengandalkan *hard cut* cepat 1,6 detik seperti slideshow. Setiap setup (`~2,5–4,5s`) wajib berisi **pergerakan kamera mulus** (*dolly pull-back*, *horizontal diorama pan*, *push-in*, atau *orbit*) plus **aksi karakter berkelanjutan** (berjalan masuk, menoleh, menyapa, mundur canggung, menunjuk properti, bereaksi).
2. **Metafora Harfiah (*Literal Idiom Gags*)**: Visualkan kalimat kiasan secara fisik di dalam adegan (mis. *"sembunyikan masalah di bawah karpet"* → benar-benar menyapu objek ke bawah karpet merah berbenjol; *"sedang kami pelajari"* → papan kelas + stempel merah **`BELUM LULUS`**).
3. **Empat Lapisan Overlay Diegetik**:
   - **Callout Badge Hitam-Kuning** (`KAMU`, `PALING PAGI`, `PULL-ASIDE`, `CEKREK!`, `?`) untuk menandai identitas/aksi secara instan.
   - **Alert / Stamp Merah + Lingkaran Fokus** (`TINGGAL SETENGAH`, `BELUM LULUS`, `PENSIUN DINI`, `ERROR 503`) untuk *twist* atau realitas pahit.
   - **Speech Bubble & Stacked Spam Bubbles** (balon putih bersih ber-border gelap, bisa ditumpuk 2–3 lapis untuk sindiran jawaban berulang).
   - **Live Progressive Checklist Card** (`BERITA NEGARAMU` / `JADWAL ERROR ROBOT`) yang barisnya aktif satu per satu sinkron dengan *panning* bukti visual di bawahnya.
4. **Karaoke Word-Highlight Subtitle**: Potongan **2–4 kata** dengan **kata aktif dibungkus kotak/pill kuning `#FACC15` bertuliskan hitam `#0F172A`** (kata lain putih dengan stroke gelap tebal).
5. **Multi-Character Blocking & Reverse-Angle Reaction**: Hadirkan lawan main (NPC, kolega, penerjemah, robot, atau alat otomatis) lalu potong ke *reaction cutaway* singkat setelah klaim besar.
6. **Bookend Framing & CTA Reflektif**: Gunakan komposisi pembuka dan penutup yang saling mengikat, tutup dengan **ikon `?` hitam-kuning** + pertanyaan reflektif analitis (*"Menurut kamu, kenapa..."* / *"Kerjaan apa lagi yang..."*).
7. **Loudness Rata & Stabil (`-16,3 dB`)**: Hindari penurunan energi di tengah video (`20–30s`); jaga RMS stabil di kisaran **`-16,5 dB` s.d. `-16,0 dB`** dan *true peak* **`-1,0 dB` s.d. `-0,7 dB`**.

### Checklist Tambahan (Wajib Cek Sebelum Render):
- [ ] Apakah setiap scene memiliki gerak kamera kontinu + aksi karakter yang menyambung (tidak diam > 1,5 detik)?
- [ ] Apakah ada callout badge hitam-kuning, stempel/lingkaran merah fokus, speech bubble (atau tumpukan balon), dan checklist progresif?
- [ ] Apakah subtitle memakai **karaoke pill kuning `#FACC15`** pada kata aktif/kunci?
- [ ] Apakah minimal ada 1 metafora harfiah & 1 *reaction/payoff cutaway* di tengah cerita?
- [ ] Apakah level energi audio konsisten rata (`-16,5` s.d. `-16,0 dB`) dari awal hingga akhir?

