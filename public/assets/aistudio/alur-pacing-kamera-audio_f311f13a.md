# Panduan Pacing Shot, Bahasa Kamera 3D & Tata Audio

Rangkuman parameter kuantitatif dari analisis `ffprobe`, deteksi perpindahan adegan (`ffmpeg scene > 0.25`), dan analisis RMS audio video `@dunia_ngonten` (`7719042206467624193`).

---

## 1. Statistik Acuan Video Referensi

- **Durasi Total**: `84,08 detik` (`2.018 frame` @ `24 FPS`)
- **Total Pergantian Shot (`scene > 0.25`)**: `51 cut`
- **Rata-rata Durasi Shot**: **`1,62 detik`** (~`39 frame` pada `24 FPS`)
- **Jeda Hening > 0,35s (`-35 dB`)**: Hanya **1 kali** di penghujung video (`83,63–84,03s`)
- **Volume Rata-rata (`mean_volume`)**: **`-19,3 dB`**
- **Volume Puncak (`max_volume`)**: **`-1,3 dB`**
- **Energi Audio per 10 Detik (RMS)**:
  - `00–10s`: `0.099` (Hook bertenaga)
  - `10–20s`: `0.102` (Eskalasi 1 lincah)
  - `20–30s`: **`0.071`** *(titik terendah — peluang perbaikan: tambah SFX riser & transisi cepat)*
  - `30–40s`: `0.094` (Eskalasi 2 stabil)
  - `40–50s`: `0.095` (Transisi naik level)
  - `50–60s`: `0.106` (Fasilitas mewah, puncak RMS `0.355`)
  - `60–70s`: `0.082` (Persiapan klimaks)
  - `70–80s`: **`0.121`** (Klimaks rapat, ketok palu & hujan uang)
  - `80–84s`: `0.062` (Pertanyaan penutup santai)

---

## 2. Kosakata Kamera 3D Komedi (*Shot Rotation*)

Jangan pernah memakai 2 sudut kamera identik berturut-turut. Putar jenis *shot* berikut mengikuti ketukan kalimat VO:

| Jenis Shot | Posisi / Lensa (9:16) | Kapan Digunakan |
| :--- | :--- | :--- |
| **Establishing Medium-Wide** | 35–40mm, sejajar pinggang–dada | Membuka lokasi baru (kantor, pemakaman, pendopo) |
| **Dramatic Close-Up Wajah** | 65–85mm, *tight* di wajah | Reaksi kaget, *"Eh, keterima!"*, senyum licik, CTA akhir |
| **Over-the-Shoulder (OTS)** | 50mm dari belakang bahu karakter utama | Adegan pendaftaran loket atau berhadapan dengan NPC |
| **Insert Prop Close-Up** | 50–70mm sudut miring 15°–30° | Memperlihatkan teks lelucon (*slip gaji, kartu partai, jadwal dewan*) |
| **Macro Low-Angle / Reveal** | 28–35mm agak mendongak | Baliho raksasa, tumpukan uang, podium juara |
| **Cosmic Zoom-Out** | 35mm mundur cepat ke ruang gelap | *Punchline* hiperbolis akhir (*galaksi Andromeda*) |

---

## 3. Peta Transisi & Penataan Waktu di 24 FPS

- **Hard Cut**: Dipakai untuk **85–90%** pergantian shot (cocok dengan ritme komedi cepat dan hemat waktu render).
- **Quick Push-In (`8–12 frame`)**: Zoom 10–18% ke wajah atau properti saat kata reaksi diucapkan (*"Bebas pajak!"*, *"Mantap!"*).
- **Crash Pull-Out (`16–24 frame`)**: Tarik kamera mundur drastis saat transisi dari podium ke galaksi klimaks.
- **Anti-Kebosanan Visual**: Apabila satu kalimat VO berdurasi > `2,5 detik`, pecah menjadi 2 *angle* (misal: *character reaction* 1,2s → *insert prop* 1,4s).

---

## 4. Resep Tata Suara & Peta SFX

1. **Layer 1 — Voice-Over Utama (Prioritas #1)**
   - EQ lembut: *high-pass* 90 Hz, *presence boost* +2 dB di 3–5 kHz agar artikulasi jelas di speaker ponsel.
   - *Compressor* rasio 3:1 untuk menjaga level vokal stabil.
   - Potong seluruh jeda napas lebih dari `0,22 detik`.
2. **Layer 2 — BGM Komedi / Ringan**
   - Tempo sekitar **90–115 BPM** (nuansa santai nakal / *quirky marimba / light pizzicato*).
   - Lakukan *sidechain ducking* **`-12 dB` hingga `-15 dB`** setiap VO aktif.
3. **Layer 3 — SFX Penanda Aksi (*Comic Punctuation*)**
   - `Pop / Boing`: munculnya kartu, properti di kepala, atau reaksi *"Eh, keterima!"*.
   - `Cash Register / Coin Chime`: kata *"gaji"*, *"tunjangan"*, *"uang sidang cair"*.
   - `Sad Trombone / Rain`: pivot *"tapi gak enak juga ya..."*.
   - `Wood Gavel (Ketok Palu)`: tepat pada frame palu menyentuh meja di adegan klimaks.
   - `Whoosh / Riser`: dipakai khusus di transisi **00:20–00:30** dan transisi *zoom-out* galaksi agar energi audio tidak turun.
4. **Target Akhir Mastering**:
   - Loudness rata-rata **`-17 dB` s.d. `-16 dB`** (sedikit lebih bertenaga dari `-19,3 dB` video referensi tanpa *clipping*), True Peak **`≤ -1,0 dB`**.

---

## 5. Tambahan Standar Gerak Kontinu & Audio Stabil (`@prompters.id`)

Hasil pengukuran `ffprobe`, `ffmpeg silencedetect`, `volumedetect`, dan RMS per 10 detik pada `@prompters.id` (`7720996536322182408`):

- **Durasi & Frame Rate**: `79,81 detik`, **`30 FPS`** (memberi gerak kamera *pan/dolly/orbit* lebih mulus dibanding `24 FPS`).
- **Jumlah Hard Cut (`scene > 0.28`)**: **`21 cut`** (`~3,8 detik` per setup — jauh lebih tenang & sinematik dibanding 51 cut cepat, namun di dalam setiap shot **kamera & karakter terus bergerak**).
- **Volume Rata-rata (`mean_volume`)**: **`-16,3 dB`**, **Volume Puncak (`max_volume`)**: **`-0,7 dB`**.
- **Kurva RMS 10 Detik (Hampir Rata Sempurna)**:
  - `00–10s`: `-16,46 dB` · `10–20s`: `-16,23 dB` · `20–30s`: `-16,36 dB` · `30–40s`: `-16,36 dB`
  - `40–50s`: `-16,28 dB` · `50–60s`: `-16,23 dB` · `60–70s`: `-16,19 dB` · `70–80s`: `-16,29 dB`
  - *(Peningkatan besar: tidak ada lagi titik drop energi di detik `20–30s`!)*
- **Micro-Pause Dramatis**: Diperbolehkan **1–2 jeda singkat `0,30–0,45 detik`** tepat setelah kalimat *hook* pembuka atau sebelum *reverse-angle reaction* agar *punchline* punya ruang jatuh.

### Gerak Kamera Kontinu yang Wajib Diputar Antar Scene:
1. **Dolly Pull-Back Reveal** (`00:00–00:04` & `01:14–01:19`): mulai *medium close-up* lalu tarik mundur mulus membuka konteks ruangan (*bookend framing*).
2. **Walk-and-Track Follow**: karakter berjalan masuk frame diikuti kamera geser pelan (*lateral track*).
3. **Horizontal Diorama Pan**: kamera menggeser menyamping melewati 3–4 mini-diorama bukti sementara kartu checklist di atas layar menambah baris satu per satu.
4. **Slow Roundtable Orbit / Drift**: mengambang pelan di atas adegan ramai sebelum masuk ke data/konflik inti.
5. **Punch-In Reaction Zoom**: dorongan zoom cepat + *spring* saat stempel merah/balon reaksi muncul.

