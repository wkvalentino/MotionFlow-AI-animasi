export interface SceneBreakdown {
  id: string;
  index: string;
  title: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  beatRole: string;
  narrativePurpose: string;
  typographyStyle: string;
  motionPhysics: string;
  uiComponents: string[];
  mascotAction: string;
  palette: { label: string; hex: string }[];
}

export interface PluginComparisonItem {
  category: string;
  aeTool: string;
  aeRole: string;
  remotionEquivalent: string;
  precisionNote: string;
}

export const REFERENCE_VIDEO_META = {
  src: '/assets/aistudio/tiktok_fee3f632.mp4',
  title: 'Website Bikinan AI Yakin Udah Modern?',
  creator: '@loka.vista',
  durationSec: 43,
  resolution: '1080 × 1920 (9:16)',
  targetFps: 60,
  estimatedBpm: 120,
  pacingMetric: '8 Babak · ~5.3 detik/babak',
};

export const COLOR_TOKENS = [
  { name: 'Navy Kanvas Dasar', token: '--bg-navy', hex: '#091322', usage: 'Latar belakang utama seluruh video' },
  { name: 'Radial Spotlight', token: '--bg-glow', hex: '#112A4A', usage: 'Pendar lembut di pusat atas belakang headline' },
  { name: 'Kartu Kode & Panel', token: '--surface-card', hex: '#0D1829', usage: 'Jendela kode macOS, terminal, dan kotak logo' },
  { name: 'Teks Utama Netral', token: '--text-white', hex: '#F8FAFC', usage: 'Kata penghubung dan label instruksi' },
  { name: 'Sorotan Hook & Angka', token: '--accent-amber', hex: '#FACC15', usage: 'Kata kunci penekanan, angka hero, dan CTA' },
  { name: 'Aksen Teknologi', token: '--accent-cyan', hex: '#38BDF8', usage: 'Nama alat, istilah browser, garis grid 48px' },
  { name: 'Status Lulus / Solusi', token: '--semantic-pass', hex: '#22C55E', usage: 'Matriks lulus, badge GRATIS, grafik batang 92%' },
  { name: 'Status Gagal / Masalah', token: '--semantic-fail', hex: '#F43F5E', usage: 'Matriks gagal, kode usang 25 baris, grafik 55%' },
];

export const VIDEO_SCENES: SceneBreakdown[] = [
  {
    id: 'babak-1',
    index: '01',
    title: 'Hook Provokatif & Ikon Mengambang',
    timeRange: '00:00 – 00:04',
    startSec: 0,
    endSec: 4,
    beatRole: 'Downbeat masuk pada detik 0.0 · Backbeat pop pada kata "MODERN?"',
    narrativePurpose: 'Menghentikan scroll dalam 1.5 detik pertama lewat pertanyaan langsung dan dua ikon AI yang dikenal audiens.',
    typographyStyle: 'Subjudul Cyan 48px ("WEBSITE BIKINAN AI") + Headline raksasa 116px Putih & Kuning Emas ("YAKIN UDAH MODERN?").',
    motionPhysics: 'Spring pop-in cepat (overshoot 1.06 → 1.0 dalam 8 frame) + floating rotasi ±6° berlawanan arah pada ikon Claude & OpenAI.',
    uiComponents: ['Kartu ikon membulat 28px', 'Garis pemisah miring oranye', 'Latar grid 48px dengan radial blur'],
    mascotAction: 'Menunjuk ke ikon lalu menyilangkan tangan dengan ekspresi skeptis/menantang.',
    palette: [
      { label: 'Navy', hex: '#091322' },
      { label: 'Cyan', hex: '#38BDF8' },
      { label: 'Amber', hex: '#FACC15' },
    ],
  },
  {
    id: 'babak-2',
    index: '02',
    title: 'Otoritas Riset & Skala 200 Tugas',
    timeRange: '00:04 – 00:06',
    startSec: 4,
    endSec: 6,
    beatRole: 'Transisi zoom-out di Downbeat detik 4.0 · Angka 200 mendarat pada ketukan ke-2',
    narrativePurpose: 'Membangun kredibilitas data dengan menampilkan logo Chrome dan jumlah sampel pengujian.',
    typographyStyle: 'Teks atas Cyan + Putih ("TIM CHROME NGUJI") dan angka counter besar 124px tabular-nums ("200").',
    motionPhysics: 'Counter bergulir cepat dari 0 ke 200 dengan kurva Expo Out bersamaan munculnya grid 200 kotak kosong.',
    uiComponents: ['Logo Chrome vektor', 'Grid 20×10 kotak kosong (#1E293B)'],
    mascotAction: 'Menggunakan kaca pembesar lalu mengetik laptop dengan fokus.',
    palette: [
      { label: 'Navy', hex: '#091322' },
      { label: 'Cyan', hex: '#38BDF8' },
      { label: 'Slate', hex: '#1E293B' },
    ],
  },
  {
    id: 'babak-3',
    index: '03',
    title: 'Visualisasi Data Gagal (55%)',
    timeRange: '00:06 – 00:10',
    startSec: 6,
    endSec: 10,
    beatRole: 'Subdivisi 1/16 beat menggerakkan pengisian kotak matriks beruntun',
    narrativePurpose: 'Memperlihatkan secara visual bahwa hampir separuh hasil AI coding gagal tanpa panduan.',
    typographyStyle: 'Sorotan merah ("PANDUAN", "CUMA LULUS") dan angka persentase kuning besar ("0% → 55%").',
    motionPhysics: 'Stagger fill 0.5 frame per kotak (Hijau vs Merah) disinkronkan dengan kenaikan angka 0% ke 55%.',
    uiComponents: ['Matriks 200-kotak terisi (110 hijau, 90 merah)', 'Legenda LULUS / GAGAL'],
    mascotAction: 'Berpikir dengan tangan di dagu lalu berubah menjadi menangis kaget saat angka berhenti di 55%.',
    palette: [
      { label: 'Merah', hex: '#F43F5E' },
      { label: 'Hijau', hex: '#22C55E' },
      { label: 'Amber', hex: '#FACC15' },
    ],
  },
  {
    id: 'babak-4',
    index: '04',
    title: 'Diagnosa Masalah pada Kode Lama',
    timeRange: '00:10 – 00:15',
    startSec: 10,
    endSec: 15,
    beatRole: 'Cut bersih saat Downbeat detik 10.0 · Badge "25 BARIS" memantul pada Backbeat',
    narrativePurpose: 'Membuktikan akar masalah dengan cuplikan file Modal.jsx yang panjang dan boros JavaScript.',
    typographyStyle: 'Header Merah ("MASALAHNYA") berubah ke Putih+Amber ("KODE GAYA LAMA", "PULUHAN BARIS JAVASCRIPT").',
    motionPhysics: 'Window kode muncul dari skala 0.9 + scroll vertikal lembut pada baris kode; badge stempel miring masuk dengan overshoot.',
    uiComponents: ['Jendela kode macOS (Modal.jsx)', 'Badge kotak merah "25 BARIS KODE" & "ANIMASI"'],
    mascotAction: 'Menutup wajah dengan kedua tangan (facepalm) lalu ekspresi panik.',
    palette: [
      { label: 'IDE Dark', hex: '#0B1220' },
      { label: 'Merah', hex: '#F43F5E' },
      { label: 'Amber', hex: '#FACC15' },
    ],
  },
  {
    id: 'babak-5',
    index: '05',
    title: 'Bukti Perbandingan Fitur Bawaan Browser',
    timeRange: '00:15 – 00:18',
    startSec: 15,
    endSec: 18,
    beatRole: 'Pop-in popover "Halo!" tepat di ketukan ke-4',
    narrativePurpose: 'Menunjukkan kontras dramatis: 25 baris JS vs hanya 4 baris HTML popover bawaan.',
    typographyStyle: 'Headline Putih + Cyan ("BROWSER PUNYA FITUR BAWAAN") berganti ke Putih + Hijau ("LEBIH RINGAN").',
    motionPhysics: 'Dua bar horizontal memanjang secara simultan (Merah 25 Baris vs Hijau 4 Baris), disusul klik simulasi tombol "BUKA".',
    uiComponents: ['Kode popover HTML 4 baris', 'Progress bar perbandingan', 'Tombol BUKA + popover Halo!'],
    mascotAction: 'Mengangkat satu jari telunjuk (ide) lalu mengacungkan jempol tersenyum.',
    palette: [
      { label: 'Cyan', hex: '#38BDF8' },
      { label: 'Hijau', hex: '#22C55E' },
      { label: 'Merah', hex: '#F43F5E' },
    ],
  },
  {
    id: 'babak-6',
    index: '06',
    title: 'Solusi, Ekosistem & Demo Terminal',
    timeRange: '00:18 – 00:30',
    startSec: 18,
    endSec: 30,
    beatRole: 'Grid 4 logo browser masuk tiap 1/8 beat · Ketikan npx mengikuti ritme 1/16 beat',
    narrativePurpose: 'Memperkenalkan Modern Web Guidance, status gratis dari 4 vendor, dan cara instalasi 1 baris.',
    typographyStyle: 'Hijau ("SOLUSINYA") + Banner kuning ("Modern Web Guidance 1.0") + Monospace terminal hijau-putih.',
    motionPhysics: 'Kartu kuning masuk dengan rotasi -2° → 0°, 4 kartu browser pop beruntun, lalu typewriter terminal dengan kursor berkedip 2.5Hz.',
    uiComponents: ['Kartu rilis Modern Web Guidance', 'Grid 2×2 Chrome/Firefox/Edge/MDN', 'Terminal macOS + output ✓ skills terpasang'],
    mascotAction: 'Mempresentasikan kartu dengan tangan terbuka, lalu serius mengetik di laptop saat terminal berjalan.',
    palette: [
      { label: 'Hijau', hex: '#22C55E' },
      { label: 'Amber', hex: '#FACC15' },
      { label: 'Terminal', hex: '#0B1220' },
    ],
  },
  {
    id: 'babak-7',
    index: '07',
    title: 'Dampak Terukur (+37%) & Legacy Scan',
    timeRange: '00:30 – 00:39',
    startSec: 30,
    endSec: 39,
    beatRole: 'Batang grafik hijau berhenti di puncak 92% tepat pada Downbeat + chime SFX',
    narrativePurpose: 'Menutup argumen dengan lonjakan skor 55% → 92% dan mode pemindaian proyek lama.',
    typographyStyle: 'Amber + Cyan ("HASILNYA TINGKAT LULUS NAIK") + angka tabular besar 55% & 92%.',
    motionPhysics: 'Batang grafik tumbuh vertikal (`scaleY`) dengan Expo Out, angka counter berputar real-time, lalu panah diff menghubungkan kode lama → API modern.',
    uiComponents: ['Grafik batang 2 kolom + delta +37', 'Kartu Legacy Scan dengan panah pemetaan API'],
    mascotAction: 'Mengangkat kedua tangan selebrasi saat 92% tercapai, lalu memegang kaca pembesar untuk mode scan.',
    palette: [
      { label: 'Hijau', hex: '#22C55E' },
      { label: 'Merah', hex: '#F43F5E' },
      { label: 'Cyan', hex: '#38BDF8' },
    ],
  },
  {
    id: 'babak-8',
    index: '08',
    title: 'CTA Penutup & Identitas Akun',
    timeRange: '00:39 – 00:43',
    startSec: 39,
    endSec: 43,
    beatRole: 'Beat penutup mengunci teks "FOLLOW" dengan kilau cyan sebelum loop',
    narrativePurpose: 'Mengonversi penonton menjadi pengikut akun dengan identitas merek yang jelas.',
    typographyStyle: 'Logo monogram putih di atas, kata "FOLLOW" tebal 116px, kalimat pengunci Putih+Kuning+Cyan, dan handle @loka.vista.',
    motionPhysics: 'Sparkle/kilau cyan muncul di sudut huruf F, badge handle pop-in, dan maskot kembali ke pose laptop → selebrasi.',
    uiComponents: ['Avatar monogram brand', 'Badge handle @loka.vista', 'Sparkle aksen cyan'],
    mascotAction: 'Melambaikan tangan, mengetik singkat, lalu menutup video dengan selebrasi penuh semangat.',
    palette: [
      { label: 'Putih', hex: '#F8FAFC' },
      { label: 'Amber', hex: '#FACC15' },
      { label: 'Cyan', hex: '#38BDF8' },
    ],
  },
];

export const PLUGIN_STACK_COMPARISON: PluginComparisonItem[] = [
  {
    category: 'Mesin Komposisi & Render',
    aeTool: 'Adobe After Effects CC 2024+',
    aeRole: 'Timeline visual 1080×1920 60fps dengan kontrol layer & shape tak terbatas.',
    remotionEquivalent: 'remotion + @remotion/cli',
    precisionNote: '100% frame-akurat berbasis React & TypeScript; ideal untuk otomasi AI dan render massal.',
  },
  {
    category: 'Kurva Spring & Anchor Presisi',
    aeTool: 'Motion 4 (Mt. Mograph) / Motion Tools Pro',
    aeRole: 'Menempatkan Anchor Point di tengah instan, tombol Excite (spring), dan clone grid cepat.',
    remotionEquivalent: 'spring() + CSS Flexbox/Grid',
    precisionNote: 'Di Remotion cukup atur { damping: 13, stiffness: 240, mass: 0.65 } tanpa menggeser anchor manual.',
  },
  {
    category: 'Editor Kurva Bezier',
    aeTool: 'Flow Plugin',
    aeRole: 'Mengaplikasikan kurva Expo Out / Back Out ke banyak keyframe dalam satu klik.',
    remotionEquivalent: 'Easing.bezier(0.16, 1, 0.3, 1)',
    precisionNote: 'Menjamin kecepatan masuk yang konsisten di setiap kartu UI dan headline.',
  },
  {
    category: 'Sinkronisasi Musik & Beat',
    aeTool: 'BeatEdit / Trapcode Sound Keys',
    aeRole: 'Mendeteksi kick/snare otomatis dan menaruh marker ketukan di layer timeline.',
    remotionEquivalent: 'Web Audio API Peak Detector + useBeatSync(bpm)',
    precisionNote: 'Mengunci setiap transisi babak dan denyut skala ke hitungan (fps * 60) / bpm.',
  },
  {
    category: 'Import UI, Ikon & Vektor',
    aeTool: 'Overlord (Battle Axe)',
    aeRole: 'Mengirim desain kartu kode dan ikon dari Figma/Illustrator ke AE sebagai Shape Layer tajam.',
    remotionEquivalent: 'Komponen JSX + SVG + Tailwind CSS',
    precisionNote: 'Jauh lebih cepat di kode karena kartu kode, syntax highlight, dan tombol langsung hidup.',
  },
  {
    category: 'Rigging Maskot Chibi 2D',
    aeTool: 'Duik Angela / Limber',
    aeRole: 'Mengatur rotasi lengan, kedipan mata, dan pertukaran ekspresi wajah maskot.',
    remotionEquivalent: 'Komponen SVG State + spring()',
    precisionNote: 'Mengganti ekspresi cukup lewat props (thinking, shocked, coding, celebrate).',
  },
  {
    category: 'Tipografi Kinetik & Glow',
    aeTool: 'TextEvo 2 + Deep Glow',
    aeRole: 'Memunculkan teks kata per kata berjeda dan menambah pendar radial navy/cyan halus.',
    remotionEquivalent: 'Array .split(" ") stagger + box-shadow',
    precisionNote: 'Setiap kata diberi warna semantik dan delay 3–4 frame agar ritmis dengan VO.',
  },
];
