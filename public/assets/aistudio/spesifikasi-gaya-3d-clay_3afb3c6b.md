# Spesifikasi Gaya Visual 3D Clay / Toy Satir 9:16

Dokumen ini merinci spesifikasi visual, karakter, properti teks diegetik, palet warna adegan, dan peningkatan teknis dari pembedahan video referensi `@dunia_ngonten` (`7719042206467624193`).

---

## 1. Perbandingan Spesifikasi Referensi vs Standar Produksi

| Parameter | Video Referensi | Standar Produksi Disarankan | Alasan |
| :--- | :--- | :--- | :--- |
| Resolusi | `576 × 1024` (9:16) | **`1080 × 1920`** (9:16) | Membuat teks properti 3D (*slip gaji, papan rapat*) tetap tajam di layar HP |
| Frame Rate | `24 FPS` | **`24 FPS`** | Memberi rasa *stop-motion/clay* yang hidup & efisien waktu render |
| Bitrate Video | ~272 kbps | **`6 – 10 Mbps` (H.264)** | Menghindari artefak kompresi pada konfeti, hujan uang, & latar gelap |
| Durasi | `84,08 detik` | **`60 – 90 detik`** | Cukup ruang untuk 3 eskalasi + 1 klimaks + *punchline* kosmik |
| Subtitle | Putih tipis + shadow halus | **Putih + pill/box gelap transparan + highlight kuning** | Menjaga keterbacaan di adegan terang (kantor putih, kertas slip gaji) |

---

## 2. Bahasa Bentuk, Material & Pencahayaan

1. **Geometri (*Low-Poly Rounded*)**:
   - Gunakan *subdivision* tingkat rendah–sedang (level 1–2) dengan sudut tumpul (*bevel*) agar semua objek terasa seperti mainan vinil / tanah liat lunak (*clay-toy*).
   - Hindari detail mikro fotorealistik; kekuatan gaya ini ada pada **siluet yang sederhana dan ekspresi yang berlebihan**.
2. **Material Shader (*Matte Clay*)**:
   - `Roughness`: `0.68 – 0.85` (matte lembut, menyerap pantulan keras).
   - `Specular IOR Level`: `0.15 – 0.25`.
   - `Subsurface Weight` (khusus kulit karakter): `0.05 – 0.12` agar wajah tampak hangat, bukan plastik kaku.
3. **Skema Pencahayaan 3-Titik Lembut**:
   - **Key Light (Area)**: Hangat netral (`#FFF4E6`), sudut 45° depan-atas, ukuran besar agar bayangan jatuh lembut.
   - **Fill Light (Area)**: Sejuk lembut (`#DCEEFF`), intensitas 35–45% dari Key Light untuk menghilangkan bayangan hitam pekat.
   - **Rim Light**: Halus dari belakang (`#FFFFFF` / `#FDE68A`) khusus pada adegan gelap/galaksi agar siluet karakter tetap terpisah dari latar belakang.

---

## 3. Desain Karakter Utama & Sistem Kostum Progresif

Agar penonton mengenali brand kreator dalam 0,3 detik bahkan tanpa melihat nama akun:

1. **Penanda Siluet Khas (*Silhouette Anchor*)**:
   - Gunakan 1 ciri geometris unik pada kepala (contoh pada referensi: **jambul rambut melengkung satu helai ke atas** yang mudah terlihat di kamera *close-up*, *back-shot*, maupun *wide shot*).
2. **Ekspresi Kunci yang Wajib Disiapkan (*Blendshapes / Pose*)**:
   - `tertekan`: kepala menunduk, bahu turun (untuk *hook* masalah).
   - `kaget / cengo`: mata terbuka bulat penuh, mulut terbuka sedikit.
   - `percaya_diri`: tangan di pinggang, senyum lebar, dagu terangkat.
   - `selebrasi`: dua tangan diangkat tinggi, mata terpejam bahagia (`^ ^`).
   - `berpikir / menantang`: satu tangan menopang dagu menatap kamera (*CTA penutup*).
3. **Kostum sebagai Penanda Eskalasi Cerita**:
   - **Tahap 1 (Rakyat Biasa)**: Kaos santai berwarna kontras (mis. hijau daun `#3C9D4E`) + celana jeans biru + logo brand kecil di dada.
   - **Tahap 2 (Absurd/Komedi)**: Kaos sama + **properti jenaka di kepala** (mis. panci stainless / kardus).
   - **Tahap 3 (Birokrasi & Pejabat)**: Kemeja putih/hijau muda + dasi bergaris + jas abu-abu gelap (`#4B5563`).

---

## 4. Palet Warna per Lokasi (Pergantian Suasana Antar Babak)

| Babak / Lokasi | Warna Dominan | Aksen Utama | Peran Psikologis |
| :--- | :--- | :--- | :--- |
| Kantor Awal (Hook) | Krem lembut `#E8DFD5` & Putih dingin `#DDE5ED` | Banner Disclaimer `#F59E0B` | Rutinitas datar & penat |
| Pemakaman Komedi | Hijau tanah pastel `#B5C9A8` & Abu batu `#7C8794` | Tanah merah muda `#D8A48F` | Absurd, tidak menakutkan |
| Jalanan / Warung / Hujan | Biru abu mendung `#4B5E78` → Krem siang `#EAE3D2` | Struk panjang putih `#F8FAFC` | Kontras susah vs bebas |
| Pendopo & Kantor Kerajaan | Bata merah `#9F4A3C`, Kayu cokelat `#5B3A29`, Langit `#6FA4D6` | Papan hijau gelap `#2F5D50` | Parodi lokal yang hangat |
| Ruang Sidang Paripurna | Ungu lembut `#8B7BC0` & Beige dinding `#D8D3CC` | Palu kayu `#8C5A32`, Kertas uang `#D8F3DC` | Satir birokrasi mewah |
| Klimaks Galaksi | Hitam antariksa `#070914` | Putih bintang `#F8FAFC` & Emas piala `#FACC15` | Hiperbola puncak |

---

## 5. Katalog Properti Teks Diegetik (*Visual Gag Props*)

Pastikan setiap babak memiliki minimal 1 objek fisik bertuliskan lelucon singkat (**maksimal 2–6 kata** agar terbaca instan):
- **Papan dinding kantor**: `"TARGET [MASALAH] BULAN INI"`
- **Nisan/plakat ekstrem**: `"LUNAS [MASALAH]"`
- **Dokumen *close-up***: `"SLIP GAJI ..."` dengan stempel merah miring
- **Struk/daftar memanjang**: tumpukan label `"PAJAK"` yang terus memanjang keluar layar
- **Kartu identitas parodi**: `"KARTU ANGGOTA PARTAI GELEMBUNG"`
- **Baliho pinggir jalan**: `"PILIH KAMU! CALON ..."`
- **Papan jadwal satir**: daftar Senin–Jumat repetitif yang sengaja jenaka

---

## 6. Spesifikasi Tipografi Overlay (1080 × 1920)

- **Banner Disclaimer Kuning (`00:00 – 00:03`)**:
  - Posisi: Tengah-atas (`top: 190px`, di bawah notch & UI atas TikTok).
  - Warna latar: `#F59E0B`, teks hitam gelap `#0F172A`, ukuran `28px – 32px`, bobot SemiBold/Bold, sudut membulat `10px`.
  - Teks singkat: `"Cerita ini fiktif belaka"`.
- **Subtitle Dinamis (Sepanjang Video)**:
  - Font: *Plus Jakarta Sans ExtraBold* atau *DM Sans Bold*, ukuran `46px – 54px` pada kanvas `1080×1920`.
  - Isi: **2–4 kata per potongan** (maksimal 24 karakter per baris agar 1 baris rapi).
  - Warna: Putih `#FFFFFF`, kata kunci sorotan `#FACC15` (opsional 1 kata per kalimat penting).
  - Latar kontras (rekomendasi peningkatan): `rgba(9, 17, 30, 0.62)` dengan `padding: 8px 18px`, `border-radius: 12px` atau *stroke* hitam `3px` + *drop shadow* lembut.
  - Posisi aman: `bottom: 520px – 580px` (area tengah-bawah, aman dari tombol kanan & caption TikTok).

---

## 7. Tambahan Lapisan Grafis & Overlay Diegetik (`@prompters.id`)

Untuk membuat setiap *scene* mudah dipahami seketika bahkan saat ditonton tanpa suara (*mute scroll*), tambahkan 5 elemen grafis ini di atas kanvas 3D:

1. **Floating Callout Badge (Hitam–Kuning)**
   - Gaya: Latar `#0F172A`, border tipis `3–4px #FACC15`, teks uppercase `#FACC15` (atau `#FFFFFF`), sudut membulat `10–14px`, bayangan tegas.
   - Contoh pakai: **`KAMU`**, **`PALING PAGI`**, **`PULL-ASIDE`**, **`CEKREK!`**, **`KARPET MERAH`**, **`TAKUT HILANG KURSI`**, **`?`**.
   - Gerak: Masuk dengan *spring pop* (`0.75 → 1.0`), melayang lembut di atas objek/karakter terkait.

2. **Red Alert Stamp & Focus Ring (Merah Tegas)**
   - Gaya: Banner/stempel `#DC2626` teks putih tegas + **lingkaran sorot merah** (`6–10px stroke #EF4444`) untuk menunjuk detail kecil yang memalukan/ironis (contoh: wajah terpotong setengah di koran → **`TINGGAL SETENGAH`**, stempel **`BELUM LULUS`**).
   - Gerak: *Scale slam* dari `1.6 → 1.0` disertai sedikit getaran kamera (`camera shake` 4–6 frame).

3. **Comic Speech Bubble & Stacked Spam Bubbles**
   - Gaya: Kotak putih bersih `#FFFFFF`, border `4–5px #0F172A`, teks `#0F172A` Bold/Black uppercase, ekor segitiga mengarah ke karakter pembicara.
   - Pola khusus **Stacked Spam Bubbles**: saat menyindir jawaban repetitif/alasan klasik, tumpuk **3 balon identik** muncul bertingkat tiap `0,35s` (mis. `"SEDANG KAMI PELAJARI"` ×3).

4. **Progressive Live Checklist / Scoreboard Card**
   - Gaya: Kartu putih bersih di setengah atas frame dengan judul kecil + baris dua kolom (`[Isu] → [Status Merah]`), disinkronkan dengan **mini-diorama / bukti visual** yang digeser mulus di bagian bawah.

5. **Karaoke Word-Highlight Subtitle Pill**
   - Peningkatan dari subtitle putih statis: di dalam setiap chunk **2–4 kata**, **kata aktif / kata kunci** dibungkus **kotak kuning `#FACC15` dengan teks hitam `#0F172A`** (padding horizontal `12px`, `border-radius: 10px`), sedangkan kata lain berwarna putih `#FFFFFF` dengan *text-shadow* / stroke gelap tegas agar sangat tajam di latar terang maupun gelap.

