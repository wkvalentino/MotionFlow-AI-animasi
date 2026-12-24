# Stack Adobe After Effects, Plugin Presisi & Padanan Remotion

Karena Adobe After Effects merupakan aplikasi desktop (macOS/Windows), paket skill ini menyediakan **dua jalur implementasi** yang saling melengkapi:
1. **Jalur Desktop (Adobe After Effects + Plugin Presisi + ExtendScript `.jsx`)**
2. **Jalur Programatik (Remotion + Framer Motion + Web Audio API)** yang dapat langsung dirender lewat kode.

---

## 1. Daftar Tech Stack & Plugin After Effects untuk Motion Graphics Presisi

| Kategori | Alat / Plugin AE | Fungsi Utama pada Gaya Video Ini | Padanan di Ekosistem Kode (Remotion) |
| :--- | :--- | :--- | :--- |
| **Host Video** | Adobe After Effects CC (2024+) | Komposisi 1080×1920 60fps & rendering | `remotion` + `@remotion/cli` |
| **Curve & Spring** | **Motion 4** (Mt. Mograph) / **Motion Tools Pro** | Anchor point tengah instan, *Excite/Spring*, cloning grid | `spring()` + `interpolate()` di Remotion |
| **Speed Graph** | **Flow** | Preset kurva bezier cepat (*Expo Out*, *Back Out*) sekali klik | Fungsi easing `Easing.bezier(0.16, 1, 0.3, 1)` |
| **Sinkronisasi Musik** | **BeatEdit** / **Trapcode Sound Keys** | Deteksi ketukan audio otomatis ke marker layer & keyframe | Web Audio API Peak Detector + `useBeatSync()` |
| **Vektor & UI Import** | **Overlord** (Battle Axe) | Memindahkan desain kartu/maskot dari Figma & Illustrator langsung ke AE Shape Layers tanpa rasterisasi | Komponen SVG / React JSX + Tailwind CSS |
| **Rigging Maskot** | **Duik Angela** / **Limber** | Menggerakkan tangan, mata, dan pose maskot chibi dengan halus | State ekspresi SVG + `spring()` |
| **Tipografi Kinetik** | **TextEvo 2** / **TypeMonkey** | Animasi kata per kata bertahap dengan jeda terukur | Pemecahan array `.split(' ')` dengan stagger frame |
| **Glow & Cahaya** | **Deep Glow** | Efek pendar radial biru/cyan yang halus pada tombol dan teks CTA | CSS `box-shadow` & `radial-gradient` berlapis |

---

## 2. Kumpulan After Effects Expressions Siap Pakai

Salin dan tempel ekspresi berikut ke properti di After Effects (`Alt + Klik` pada ikon stopwatch).

### A. Inertial Overshoot Bounce (Untuk Properti `Scale` atau `Position`)
Menghasilkan pantulan kenyal otomatis di setiap keyframe tanpa perlu membuat keyframe tambahan:

```javascript
// Tempel pada properti Scale / Position setelah memberi 2 keyframe cepat (durasi 6-10 frame)
amp = 0.06;
freq = 3.2;
decay = 7.5;
n = 0;
if (numKeys > 0) {
  n = nearestKey(time).index;
  if (key(n).time > time) { n--; }
}
if (n == 0) { t = 0; } else { t = time - key(n).time; }
if (n > 0 && t < 1) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else {
  value;
}
```

### B. Beat-Sync Scale Pulse Berbasis BPM (Untuk Properti `Scale`)
Membuat elemen berdenyut ringan tepat di setiap ketukan musik tanpa harus meng-keyframe manual:

```javascript
bpm = 120; // Ubah sesuai tempo musik Anda
pulseAmount = 6; // Besaran skala tambahan (%)
beatDur = 60 / bpm;
t = time % beatDur;
decay = Math.exp(-t * 14);
s = value[0] + pulseAmount * decay;
[s, s];
```

### C. Typewriter Cursor Blink (Untuk `Opacity` Garis Kursor Terminal)

```javascript
blinkSpeed = 2.5; // Kedipan per detik
Math.sin(time * Math.PI * blinkSpeed * 2) > 0 ? 100 : 0;
```

### D. Counter Persentase Tabular (Untuk `Source Text` Layer Angka)
Hubungkan ke efek *Slider Control* bernama `"Target Persen"`:

```javascript
val = Math.round(effect("Target Persen")("Slider"));
val + "%";
```
