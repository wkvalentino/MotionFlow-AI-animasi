# Spesifikasi Gaya Visual Video Tech-Explainer 9:16

Dokumen ini merinci seluruh token desain, tipografi, fisika gerak, dan spesifikasi komponen visual hasil pembedahan video referensi `tiktok_fee3f632.mp4`.

---

## 1. Sistem Warna & Kontras

| Token | Kode Hex | Fungsi Visual |
| :--- | :--- | :--- |
| `--bg-navy-base` | `#091322` | Latar belakang utama seluruh frame |
| `--bg-navy-glow` | `#112A4A` | Radial spotlight di tengah-atas kanvas |
| `--grid-line` | `rgba(56, 189, 248, 0.06)` | Garis grid blueprint ukuran `48px × 48px` |
| `--card-surface` | `#0D1829` | Permukaan kartu kode, terminal, dan logo |
| `--card-border` | `rgba(148, 163, 184, 0.18)` | Garis tepi tipis kartu 1px–1.5px |
| `--text-primary` | `#F8FAFC` | Teks judul netral & badan kalimat |
| `--accent-amber` | `#FACC15` | Kata kunci utama, angka hero, CTA |
| `--accent-cyan` | `#38BDF8` | Istilah sistem, fitur browser, highlight |
| `--semantic-pass` | `#22C55E` | Lulus, solusi, badge GRATIS, grafik naik |
| `--semantic-fail` | `#F43F5E` | Gagal, kode usang, perbandingan negatif |

---

## 2. Tipografi & Skala Layar (1080 × 1920)

- **Judul Hook Raksasa**: `96px – 120px`, berat `800 (ExtraBold)`, tracking `-0.02em`, huruf kapital semua (*UPPERCASE*) khusus untuk kata kunci 1–3 kata agar terbaca instan dalam < 0.3 detik.
- **Subjudul / Frasa Pengantar**: `44px – 56px`, berat `700 (Bold)`, tracking `0.01em`.
- **Angka Statistik / Counter**: `110px – 140px`, berat `800`, wajib `font-variant-numeric: tabular-nums` agar lebar angka `0` hingga `9` seragam saat beranimasi.
- **Kode & Terminal**: `JetBrains Mono` / `Fira Code`, ukuran `24px – 28px`, `line-height: 1.55`.

---

## 3. Fisika Gerak & Kurva Easing

Gaya animasi video ini bukan gerak linier lambat, melainkan **snappy overshoot**:

1. **Pop-In Kata Kunci & Kartu**:
   - Skala awal `0.78` → puncak overshoot `1.06` → menetap di `1.00`.
   - Opasitas `0` → `1` dalam **4 frame** pertama (pada 60fps).
   - Remotion: `spring({ damping: 13, stiffness: 240, mass: 0.65 })`.
   - After Effects: Speed Graph keluar `85%` masuk `0%` + Expression Inertial Bounce.
2. **Transisi Antar Babak**:
   - *Micro Zoom-Out / Cross-Blur* cepat (`8–10 frame`) atau geser vertikal cepat (`translateY: 60px → 0`).
3. **Hover & Breathing Maskot**:
   - Gerakan mengambang halus (`sin(frame * 0.08) * 6px`) agar karakter tidak terasa beku saat VO berbicara.

---

## 4. Katalog Komponen Khas

1. **Floating App Badges (Babak 1)**:
   - Kotak persegi membulat (`border-radius: 28px`), ukuran `180px × 180px`, miring kiri `-6deg` dan kanan `+6deg`, dipisahkan garis miring `/` berwarna oranye.
2. **Matriks 200-Kotak (Babak 2 & 3)**:
   - Grid `20 kolom × 10 baris`, jarak antar kotak `6px`, ukuran kotak `36px × 36px`, sudut membulat `5px`.
   - Pengisian dilakukan secara acak terstruktur atau berurutan dengan selisih `0.5 – 1 frame` per kotak sehingga 200 kotak terisi dalam ~2.5 detik sinkron dengan counter `0% → 55%`.
3. **Jendela Kode IDE & Terminal (Babak 4, 5, 6)**:
   - Header 3 titik macOS (`#EF4444`, `#F59E0B`, `#22C55E`) + nama file di tengah/kiri.
   - Mode gulir otomatis menggunakan `translateY` lembut untuk menunjukkan "kode panjang", lalu disorot badge merah `25 BARIS`.
4. **Grafik Batang Perbandingan (Babak 7)**:
   - Dua batang berdampingan (lebar `210px`), sudut atas membulat `18px`.
   - Batang kiri (Merah `#F43F5E`) berhenti di `55%`, batang kanan (Hijau `#22C55E`) melesat melewati batasnya ke `92%` bersamaan dengan munculnya teks `+37` di celah tengah.
5. **Maskot Chibi Kubus 2D (Seluruh Babak)**:
   - Posisi konsisten di `bottom: 40px` (area aman 30% bawah).
   - Minimal 6 variasi ekspresi: `netral`, `kaget`, `berpikir`, `sedih/menangis`, `mengetik/fokus`, `jempol/selebrasi`.
   - Perubahan ekspresi wajib bertepatan dengan **Downbeat** musik.
