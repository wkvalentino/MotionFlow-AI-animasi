export interface AeLayerPresetItem {
  index: string;
  layerName: string;
  layerType: string;
  labelColorName: string;
  labelColorHex: string;
  timeWindow: string;
  locked: boolean;
  role: string;
}

export interface AeTransitionBlueprint {
  id: string;
  phrase: string;
  timeWindow: string;
  accentHex: string;
  transitionStyle: string;
  keyframeRecipe: string;
  easingCurve: string;
  sfxCue: string;
  expressionCode: string;
}

export interface AeBrandRuleItem {
  id: string;
  title: string;
  spec: string;
  detail: string;
}

export const AE_AICAMP_FOLDERS = [
  {
    folder: '01_Main_Comps',
    contents: 'AICamp_Promo_9x16_120BPM (1080×1920 @ 60fps, 65 detik)',
  },
  {
    folder: '02_PreComps',
    contents: 'PC_Brand_Header_DBS_Dicoding, PC_Cards_Umum_SMK_Univ, PC_EndCard_Lockup',
  },
  {
    folder: '03_Brand_Logos_DBS_Dicoding',
    contents: 'DBS_Foundation_White.ai / .svg, Dicoding_White.ai / .svg (wajib vektor)',
  },
  {
    folder: '04_Audio_VO_MiniMax_BGM',
    contents: 'VO_MiniMax_Master.wav, BGM_120BPM_Ducking.wav, SFX_Whip_Pop_Chime',
  },
  {
    folder: '05_Assets_Mascot_UI',
    contents: 'Mascot_Cube_Expressions, Bitt_Dashboard_Mockup, OJK_LPS_Footer',
  },
];

export const AE_AICAMP_LAYER_STACK: AeLayerPresetItem[] = [
  {
    index: '01',
    layerName: '01_GUIDE_SafeZone_Reels_TikTok',
    layerType: 'Guide Layer',
    labelColorName: 'Yellow',
    labelColorHex: '#FACC15',
    timeWindow: '00:00 – 01:05',
    locked: true,
    role: 'Batas aman UI Reels/TikTok (Top 180px, Bottom 420px, Right 140px). Tidak ikut ter-render.',
  },
  {
    index: '02',
    layerName: '02_BRAND_Header_DBS_Dicoding',
    layerType: 'Pre-Comp (Terkunci)',
    labelColorName: 'Cyan',
    labelColorHex: '#38BDF8',
    timeWindow: '00:00 – 01:05',
    locked: true,
    role: 'Berada DI ATAS Adjustment Layer agar logo DBS Foundation & Dicoding tetap tajam, stabil, dan bebas blur saat transisi teks.',
  },
  {
    index: '03',
    layerName: '03_ADJ_Whip_Transition_MotionBlur',
    layerType: 'Adjustment Layer',
    labelColorName: 'Purple',
    labelColorHex: '#C084FC',
    timeWindow: '00:00 – 01:05',
    locked: false,
    role: 'Menambahkan Directional Blur (0 → 32px → 0) & micro zoom push tepat di titik cut antar 3 teks sorotan utama.',
  },
  {
    index: '04',
    layerName: '04_CTL_Beat_Master_120BPM',
    layerType: 'Null Controller',
    labelColorName: 'Red',
    labelColorHex: '#F43F5E',
    timeWindow: '00:00 – 01:05',
    locked: false,
    role: 'Menyimpan marker Downbeat/Backbeat dan Slider Control untuk menggerakkan animasi overshoot serta pulse.',
  },
  {
    index: '05',
    layerName: '05_TXT_Hero_100Persen_GRATIS',
    layerType: 'Text + Shape Matte',
    labelColorName: 'Yellow',
    labelColorHex: '#FACC15',
    timeWindow: '00:08 – 00:22',
    locked: false,
    role: 'Teks sorotan #1: Kinetic Slam Scale 165% → 100% + overshoot kenyal dengan highlight bar kuning #FACC15.',
  },
  {
    index: '06',
    layerName: '06_TXT_Hero_Konversi_20_SKS',
    layerType: 'Text + Slider Counter',
    labelColorName: 'Green',
    labelColorHex: '#22C55E',
    timeWindow: '00:22 – 00:38',
    locked: false,
    role: 'Teks sorotan #2: Masuk lewat Whip-Pan horizontal (X: -420 → 540) disertai angka tabular berhitung 0 → 20 SKS.',
  },
  {
    index: '07',
    layerName: '07_TXT_Hero_Siap_Kerja',
    layerType: 'Text + Trim Underline',
    labelColorName: 'Sky',
    labelColorHex: '#38BDF8',
    timeWindow: '00:38 – 00:52',
    locked: false,
    role: 'Teks sorotan #3: 3D Flip-Up & Position rise dengan garis bawah Trim Paths #38BDF8 + badge AI Engineer & Data Science.',
  },
  {
    index: '08',
    layerName: '08_TRANS_Dynamic_Shape_Wipe',
    layerType: 'Shape Layer',
    labelColorName: 'Orange',
    labelColorHex: '#FB923C',
    timeWindow: '00:08 – 00:58',
    locked: false,
    role: 'Bilahan warna diagonal (8 frame) penyapu layar saat berpindah segmen Umum/Pemula, SMK (PKL), dan Mahasiswa (20 SKS).',
  },
  {
    index: '09',
    layerName: '09_CHAR_Mascot_Presenter',
    layerType: 'Vector / PNG',
    labelColorName: 'Blue',
    labelColorHex: '#60A5FA',
    timeWindow: '00:00 – 01:05',
    locked: false,
    role: 'Maskot presenter kubus di zona bawah (Y: 1460px) dengan ekspresi berganti mengikuti babak VO.',
  },
  {
    index: '10',
    layerName: '10_UI_Cards_Umum_SMK_Univ',
    layerType: 'Pre-Comp',
    labelColorName: 'Teal',
    labelColorHex: '#2DD4BF',
    timeWindow: '00:14 – 00:52',
    locked: false,
    role: 'Kartu ringkas Bitt by Dicoding (Umum/Pemula), Deadline SMK 31 Des 2026 (PKL), dan Universitas (20 SKS).',
  },
  {
    index: '11',
    layerName: '11_CTA_Referral_Link_Terminal',
    layerType: 'Shape + Text',
    labelColorName: 'Yellow',
    labelColorHex: '#FACC15',
    timeWindow: '00:52 – 01:05',
    locked: false,
    role: 'Kotak terminal CTA berisi link referral aktif Anda (go.dbs.com/dbsfaicamp atau link kustom) + End-Card co-branding.',
  },
  {
    index: '12',
    layerName: '12_BRAND_Footer_OJK_LPS_Legal',
    layerType: 'Text Layer',
    labelColorName: 'Slate',
    labelColorHex: '#94A3B8',
    timeWindow: '00:56 – 01:05',
    locked: true,
    role: 'Keterangan resmi perizinan PT Bank DBS Indonesia (OJK, BI, LPS) rata tengah di atas safe zone bawah.',
  },
  {
    index: '13',
    layerName: '13_BG_Blueprint_Grid_48px',
    layerType: 'Solid + Grid FX',
    labelColorName: 'Dark Blue',
    labelColorHex: '#1E3A8A',
    timeWindow: '00:00 – 01:05',
    locked: true,
    role: 'Grid teknikal 48px warna #38BDF8 opacity 7% agar nuansa teknologi modern tetap bersih.',
  },
  {
    index: '14',
    layerName: '14_AUD_VO_MiniMax_BGM_SFX',
    layerType: 'Audio Tracks',
    labelColorName: 'Emerald',
    labelColorHex: '#10B981',
    timeWindow: '00:00 – 01:05',
    locked: false,
    role: 'VO MiniMax (-3 dB), BGM 120 BPM sidechain (-18 dB saat VO aktif), dan SFX Pop/Whip/Chime.',
  },
];

export const AE_AICAMP_TRANSITIONS: AeTransitionBlueprint[] = [
  {
    id: 'gratis',
    phrase: '100% GRATIS',
    timeWindow: '00:08 – 00:22',
    accentHex: '#FACC15',
    transitionStyle: 'Kinetic Slam + Elastic Overshoot Scale',
    keyframeRecipe: 'Frame 0: Scale 165% (Opacity 0%) → Frame 8: Scale 100% + Tracking 0 → Overshoot memantul 94% → 100%',
    easingCurve: 'Speed Graph Out Expo (Influence 85% masuk, 15% keluar) + Motion Blur ON',
    sfxCue: 'Bass Impact + UI Pop (-12 dB) tepat di Downbeat ketukan 1 (pre-roll 2 frame)',
    expressionCode: `// Tempel di properti Scale layer "05_TXT_Hero_100Persen_GRATIS"
amp = 0.065; freq = 3.4; decay = 7.5;
n = 0;
if (numKeys > 0) {
  n = nearestKey(time).index;
  if (key(n).time > time) n--;
}
t = n > 0 ? time - key(n).time : 0;
if (n > 0 && t < 1) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else {
  value;
}`,
  },
  {
    id: 'sks20',
    phrase: 'Konversi 20 SKS',
    timeWindow: '00:22 – 00:38',
    accentHex: '#22C55E',
    transitionStyle: 'Whip-Pan Horizontal + Tabular Counter (0 → 20)',
    keyframeRecipe: 'Frame 0: X -420px + Directional Blur 32px → Frame 11: X 540px + Counter Slider berhitung cepat 0 ke 20 SKS',
    easingCurve: 'Motion Tile Mirror Edges + Cubic Bezier [0.16, 1, 0.3, 1]',
    sfxCue: 'Fast Whip Whoosh (-14 dB) saat slide masuk + Digital Tick saat angka berhenti di 20',
    expressionCode: `// Tempel di Source Text layer angka "20 SKS" (buat Slider Control: "Target_SKS")
angka = Math.round(linear(time, inPoint, inPoint + 0.45, 0, 20));
"KONVERSI " + angka + " SKS";`,
  },
  {
    id: 'siapkerja',
    phrase: 'Siap Kerja',
    timeWindow: '00:38 – 00:52',
    accentHex: '#38BDF8',
    transitionStyle: '3D Skew Flip-Up + Trim Paths Underline Swipe',
    keyframeRecipe: 'Frame 0: Y +140px, Scale 70%, X-Rotation -80° → Frame 11: Y 0, Scale 100%, diikuti Trim Paths garis #38BDF8 0% → 100%',
    easingCurve: '3D Layer Per-Character Enable + Spring Damping 13 / Stiffness 240',
    sfxCue: 'Soft Chime + Rising Swish (-14 dB) saat garis bawah #38BDF8 terkunci',
    expressionCode: `// Tempel di Trim Paths > End (Shape garis bawah "SIAP KERJA")
easeOut(time, inPoint + 0.15, inPoint + 0.45, 0, 100);`,
  },
];

export const AE_BRAND_IDENTITY_RULES: AeBrandRuleItem[] = [
  {
    id: 'layer-order',
    title: '1. Isolasi di Layer 02 (Di Atas Adjustment Layer)',
    spec: 'Urutan Layer: 02_BRAND_Header_DBS_Dicoding > 03_ADJ_Whip_Transition',
    detail:
      'Selalu letakkan Pre-Comp logo DBS Foundation & Dicoding di atas Adjustment Layer kamera/motion blur. Tujuannya agar logo tetap 100% tajam, tidak ikut bergetar (camera shake), dan tidak terkena efek blur saat transisi Whip-Pan.',
  },
  {
    id: 'co-branding-hierarchy',
    title: '2. Posisi Co-Branding & Jarak Aman (Clear Space)',
    spec: 'Kiri: DBS Foundation · Divider 1px · Kanan: Dicoding · Tinggi Seragam 44–46px',
    detail:
      'Tempatkan logo DBS Foundation di sisi kiri (penyelenggara utama / powered by) dan logo Dicoding di sisi kanan (mitra kurikulum), dipisahkan garis vertikal tipis 1px (#F8FAFC 30%). Jaga ruang kosong minimal 24px di keempat sisi masing-masing logo.',
  },
  {
    id: 'safe-zone-y',
    title: '3. Koordinat Safe Zone Reels / TikTok (Y: 132–176px)',
    spec: 'Center Anchor [540, 152] dalam kanvas 1080×1920 · Backing #091322 (Opacity 88%)',
    detail:
      'Posisi Y = 152px berada tepat di bawah status bar ponsel dan di atas judul hook utama sehingga tidak pernah tertutup ikon kamera depan atau UI profil TikTok/Instagram Reels. Gunakan strip backing gelap halus agar logo putih tetap kontras di atas grid blueprint.',
  },
  {
    id: 'vector-integrity',
    title: '4. Larangan Distorsi, Re-Color & Efek Berlebih',
    spec: 'Format wajib .AI / .SVG (Continuously Rasterize ON) · Scale Proporsional',
    detail:
      'Aktifkan ikon matahari (Continuously Rasterize) di After Effects untuk aset vektor logo. Dilarang mengubah warna resmi brand, menarik lebar/tinggi secara tidak proporsional, atau menumpuk Drop Shadow / Outer Glow tebal pada logo.',
  },
  {
    id: 'endcard-lockup',
    title: '5. Closing Brand Lockup & Legal OJK/LPS (00:58 – 01:05)',
    spec: 'End-Card Centered [540, 540] (Height 64px) + Legal Footer Layer 12',
    detail:
      'Pada 7 detik terakhir saat menampilkan link referral, tampilkan lockup DBS Foundation × Dicoding dalam ukuran lebih besar di bagian tengah-atas kartu CTA, disertai teks izin OJK, BI, dan LPS pada Layer 12.',
  },
];
