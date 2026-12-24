# Pola Gerak Kontinu & Visual Storytelling (Referensi @prompters.id)

Dokumen pelengkap ini merangkum hasil pembedahan frame-by-frame dan analisis audio dari video referensi kedua: TikTok **`@prompters.id`** (ID `7720996536322182408`, `576×1024`, **`30 FPS`**, **`79,81 detik`**, `21 hard cut`, rata-rata `~3,8 detik` per setup adegan kontinu, `mean_volume -16,3 dB`, `max_volume -0,7 dB`).

> **Catatan:** Dokumen ini **melengkapi** (tidak menggantikan) formula `@dunia_ngonten`. Gunakan gabungan keduanya agar setiap scene tidak hanya cepat, tetapi juga **mengalir hidup seperti film pendek animasi 3D**.

---

## 1. Statistik Terukur `@prompters.id` vs `@dunia_ngonten`

| Parameter | `@dunia_ngonten` (Dasar) | `@prompters.id` (Tambahan Baru) | Rekomendasi Gabungan |
| :--- | :--- | :--- | :--- |
| Durasi | `84,08s` | `79,81s` | `60 – 85 detik` |
| Frame Rate | `24 FPS` | `30 FPS` | `24 FPS` (clay snappy) atau `30 FPS` (gerak kamera sangat mulus) |
| Hard Cuts (`scene > 0.28`) | `51 cut` (`~1,6s/shot`) | `21 cut` (`~3,8s/setup`) | `20 – 35 setup`, **aksi & gerak kamera tidak pernah diam > 1,5s** |
| Mean Volume | `-19,3 dB` (turun di `20–30s`) | **`-16,3 dB` stabil total** | **`-16,5 dB` s.d. `-16,0 dB`** (rata di tiap segmen 10 detik) |
| True Peak | `-1,3 dB` | **`-0,7 dB`** | **`-1,0 dB` s.d. `-0,7 dB`** |
| Energi per 10 Detik | `0.062 – 0.121` (fluktuatif) | **`-16,46 dB` – `-16,19 dB`** (super rata) | Variasi antar segmen `< 1 dB` |
| Jeda Hening (`>0,3s @ -35dB`) | 1× di akhir | 2× pendek (`1.56–2.01s`, `33.54–33.88s`) + tail akhir | Maksimal jeda dramatis `0,3–0,45s` khusus sebelum *punchline* |
| Subtitle | Putih tipis / pill satu warna | **Kata aktif ber-pill kuning `#FACC15` + teks hitam** | **Karaoke Highlight Pill** 2–4 kata |

---

## 2. Peta Scene-by-Scene Video Referensi (`00:00 – 01:19`)

| Timestamp | Aksi Visual & Pergerakan Kamera | Elemen Grafis / Komedi Fisik |
| :--- | :--- | :--- |
| `00:00 – 00:04` | Medium close-up karakter di meja bundar → **dolly pull-back** membuka ruangan kosong besar | Badge hitam-kuning **`KAMU`** di atas kepala |
| `00:05 – 00:08` | Karakter berjalan masuk di karpet merah *paling pagi* (jam dinding pagi) → zoom-in bingung | Badge **`PALING PAGI`** |
| `00:09 – 00:12` | Ulurkan tangan untuk salaman → kamera geser sedikit → yang disalami malah orang di belakang | *Slapstick blocking* antar karakter (NPC) |
| `00:13 – 00:15` | Lingkaran obrolan delegasi *langsung menutup*, karakter tersisih di luar | *Group exclusion staging* |
| `00:16 – 00:21` | Adegan **`PULL-ASIDE`**: delegasi mengobrol di dekat pot tanaman, karakter berakhir menoleh ke tanaman | Badge **`PULL-ASIDE`** + komedi fisik dengan properti |
| `00:22 – 00:27` | Lari ke ujung panggung foto bersama → **hard cut ke Insert Prop `KORAN DUNIA`** → zoom ke pinggir | Badge **`CEKREK!`**, **lingkaran merah fokus**, banner merah **`TINGGAL SETENGAH`** |
| `00:28 – 00:31` | Pidato penuh percaya diri di podium | **Speech bubble putih bersih**: `"NEGARA KAMI SIAP MEMIMPIN DUNIA"` |
| `00:32 – 00:35` | *Reverse angle* ke bilik **`PENERJEMAH`**, mengangkat tangan berpikir | **Speech bubble reaksi**: `"INI SERIUS?"` |
| `00:36 – 00:39` | Wide pull-out / orbit meja bundar besar semua delegasi | Transisi bernapas sebelum blok fakta |
| `00:40 – 00:43` | Layar atas: kartu checklist **`BERITA NEGARAMU`** bertambah 1 baris tiap detik · Layar bawah: **kamera panning horizontal melewati 4 mini-diorama** | `Hutan → Rusak`, `Ekonomi → Lesu`, `Demo → Tiap bulan`, `Korupsi → Dibiarkan` |
| `00:44 – 00:47` | Konferensi pers dengan 4 penanya angkat tangan | **Stacked Spam Bubbles (3 tumpuk)**: `"SEDANG KAMI PELAJARI"` |
| `00:48 – 00:50` | Metafora ruang kelas: papan tulis hijau `"TAHUN KE-2"` | **Stempel merah menghantam**: **`BELUM LULUS`** |
| `00:51 – 00:56` | Metafora harfiah: 4 masalah disapu ke bawah **`KARPET MERAH`** → karpet bergelombang & dibawa jalan | Badge **`KARPET MERAH`** + *physical gag* |
| `00:57 – 01:03` | Duduk sendiri dekat kursi kosong → delegasi menghampiri → karakter siap difoto → *twist* | Speech bubble **`"KURSI INI KOSONG?"`** |
| `01:04 – 01:13` | Pesawat mendarat → turun tangga → foto bersama kabinet → zoom-in wajah 2 anggota kabinet | Speech bubble `"DUNIA MENGHORMATI KITA"` → badge **`TAKUT HILANG KURSI`** |
| `01:14 – 01:19` | **Bookend pull-back** ke meja bundar kosong (persis seperti `00:00–00:04`) | Badge hitam-kuning **`?`** + pertanyaan reflektif terbuka |

---

## 3. Delapan Teknik Wajib yang Ditambahkan ke Setiap Scene

1. **Aksi Kontinu di Dalam Shot (*Continuous Action Beats*)**
   - Setiap babak wajib berisi **gerak yang berlanjut** (masuk berjalan, dolly pull-back, panning melewati properti, menoleh ke arah aksi, reaksi mundur/melompat) sehingga tidak terasa seperti slide statis berganti gambar.
2. **Metafora Harfiah (*Literal Idiom Visual Metaphor*)**
   - Terjemahkan ucapan kiasan langsung jadi aksi fisik (contoh: *"sedang dipelajari"* → papan kelas + stempel `BELUM LULUS`; *"disembunyikan"* → disapu ke bawah karpet merah berbenjol; *"robot error"* → layar merah berkedip + alarm; *"pegang setir"* → setir fisik yang digerakkan kanan-kiri).
3. **Overlay Diegetik Berstrata (4 Jenis)**
   - **Callout Badge Hitam-Kuning** (`KAMU`, `PALING PAGI`, `CEKREK!`, `AUTO-SCAN`, `?`): latar `#0F172A`, border/teks `#FACC15`, tegas tanpa ramai.
   - **Alert / Stamp Merah + Lingkaran Fokus** (`TINGGAL SETENGAH`, `BELUM LULUS`, `PENSIUN DINI`, `ERROR 503`): menghantam dengan `spring` overshoot untuk menandai realitas pahit / *twist*.
   - **Speech Bubble & Stacked Spam Bubbles**: balon putih bersih ber-border `#0F172A` dengan ekor segitiga mengarah ke karakter/NPC. Tumpuk 2–3 balon berurutan saat menyindir jawaban repetitif.
   - **Live Progressive Checklist Card**: kartu daftar bersih di bagian atas layar yang barisnya menyala/muncul **satu per satu** mengikuti panning atau aksi bukti visual di bawahnya.
4. **Karaoke Word-Highlight Subtitle**
   - Dalam potongan 2–4 kata, **kata yang sedang diucapkan / kata kunci** dibungkus **pill kuning `#FACC15` bertuliskan hitam `#0F172A`** (sedangkan kata lain putih dengan stroke/shadow gelap tebal). Ritme mata penonton jauh lebih terkunci.
5. **Interaksi NPC / Lawan Main (*Multi-Character Blocking*)**
   - Hadirkan minimal 1 lawan main di adegan sosial (NPC, mesin/lengan robot, palang otomatis, penanya, penerjemah, atau kolega) agar ekspresi karakter utama punya **arah pandang & reaksi yang nyata**.
6. **Reverse-Angle Reaction Cutaway + Payoff Insert**
   - Setelah klaim besar, selalu selipkan **reaksi singkat** pihak lain (`"INI SERIUS?"`) atau **insert bukti** (koran/layar/alarm) agar komedinya pecah dua kali (*setup → visual punchline*).
7. **Bookend Framing (Pembuka & Penutup Saling Terhubung)**
   - Komposisi awal dan penutup berbagi motif visual serupa (mis. ruang/meja yang sama atau badge `?` penutup), menciptakan rasa tuntas & memperkuat ingatan penonton.
8. **Energi Audio Rata Sepanjang Video**
   - Pertahankan **RMS datar `-16,5 dB` s.d. `-16,0 dB`** di seluruh segmen 10 detik, puncak `-0,7 dB` s.d. `-1,0 dB`, dan sisipkan *micro-pause* `0,25–0,40s` **hanya** tepat sebelum *twist* atau kalimat reflektif akhir.
