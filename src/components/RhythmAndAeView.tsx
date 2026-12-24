import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderTree,
  Layers,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PLUGIN_STACK_COMPARISON } from '../data/videoAnalysis';
import {
  AE_AICAMP_FOLDERS,
  AE_AICAMP_LAYER_STACK,
  AE_AICAMP_TRANSITIONS,
  AE_BRAND_IDENTITY_RULES,
} from '../data/aeAiCampPreset';
import { SKILL_FILES, downloadTextFile } from '../data/skillPack';
import { useToast } from './ToastProvider';

const AE_EXPRESSIONS = [
  {
    id: 'bounce',
    title: 'Inertial Overshoot Bounce (Scale / Position)',
    note: 'Tempel ke properti Scale atau Position setelah memberi 2 keyframe cepat (6–10 frame) untuk efek memantul kenyal seperti Remotion spring.',
    code: `amp = 0.06;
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
}`,
  },
  {
    id: 'pulse',
    title: 'Beat-Sync Scale Pulse Otomatis (BPM)',
    note: 'Membuat ikon, maskot, atau angka CTA berdenyut tepat setiap ketukan musik tanpa perlu keyframe manual.',
    code: `bpm = 120; // Sesuaikan dengan tempo musik Anda
pulseAmount = 6; // Persentase skala tambahan
beatDur = 60 / bpm;
t = time % beatDur;
decay = Math.exp(-t * 14);
s = value[0] + pulseAmount * decay;
[s, s];`,
  },
  {
    id: 'cursor',
    title: 'Typewriter Cursor Blink (Opacity)',
    note: 'Tempel pada properti Opacity layer kursor terminal agar berkedip rapi 2.5 kali per detik.',
    code: `blinkSpeed = 2.5;
Math.sin(time * Math.PI * blinkSpeed * 2) > 0 ? 100 : 0;`,
  },
  {
    id: 'counter',
    title: 'Tabular Percentage Counter (Source Text)',
    note: 'Hubungkan layer teks (gunakan font JetBrains Mono / tabular) ke efek Slider Control bernama "Target Persen".',
    code: `val = Math.round(effect("Target Persen")("Slider"));
val + "%";`,
  },
];

const RHYTHM_STEPS = [
  {
    step: '01. Kunci Voice-Over (VO) Terlebih Dahulu',
    detail: 'Rekam VO dengan tempo tegas (~155 kata/menit). Pangkas jeda napas menjadi 0.15–0.25 detik agar energi penonton tidak turun antar kalimat.',
  },
  {
    step: '02. Petakan Marker Ketukan (Downbeat & Backbeat)',
    detail: 'Gunakan lagu 115–128 BPM (ideal 120 BPM pada 60fps = tepat 30 frame/ketuk). Tandai Ketukan 1 (Downbeat) untuk cut babak dan Ketukan 2 & 4 (Backbeat) untuk pop-in kata kunci.',
  },
  {
    step: '03. Terapkan Anticipation Pre-Roll (2–3 Frame)',
    detail: 'Mulai keyframe masuk 2–3 frame sebelum titik transient kick/snare. Puncak overshoot (scale 1.06) harus mendarat tepat di frame ke-0 ketukan agar gerakan terasa mengunci.',
  },
  {
    step: '04. Manfaatkan Subdivisi 1/8 & 1/16 untuk Stagger',
    detail: 'Gunakan ketukan 1/8 (15 frame @ 120BPM) untuk memunculkan 4 kartu atau logo beruntun, dan subdivisi 1/16 (7.5 frame) untuk pengisian matriks serta ketikan terminal.',
  },
  {
    step: '05. Sidechain Music Ducking Otomatis',
    detail: 'Turunkan volume musik ke -18 dB hingga -22 dB saat VO aktif (Ratio 4:1, Attack 25ms, Release 250ms). Biarkan musik naik ke -12 dB di jeda antar babak.',
  },
  {
    step: '06. Lapisan SFX Mikro Penegas Gerak',
    detail: 'Pasang SFX UI Pop (-14 dB) saat ikon/badge masuk, Mechanical Keystroke (-18 dB) saat terminal mengetik, Soft Whoosh saat pindah babak, dan Chime saat angka mencapai target.',
  },
];

export const RhythmAndAeView: React.FC = () => {
  const { toast } = useToast();
  const [bpm, setBpm] = useState(120);
  const [fps, setFps] = useState<60 | 30 | 24>(60);
  const [aePresetTab, setAePresetTab] = useState<'layers' | 'transitions' | 'brand'>('layers');
  const [activeScriptTab, setActiveScriptTab] = useState<'aicamp' | 'setup' | 'matrix' | 'expressions'>('aicamp');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const aiCampScript = SKILL_FILES.find((f) => f.id === 'script-aicamp-ae');
  const setupScript = SKILL_FILES.find((f) => f.id === 'script-setup');
  const matrixScript = SKILL_FILES.find((f) => f.id === 'script-matrix');

  const framesPerBeat = (fps * 60) / bpm;
  const msPerBeat = 60000 / bpm;

  const subdivisions = [
    { label: '1 Bar (4 Ketukan)', frames: framesPerBeat * 4, ms: msPerBeat * 4, usage: 'Durasi minimum 1 babak utama atau 1 kalimat VO' },
    { label: '1/2 Note (2 Ketukan)', frames: framesPerBeat * 2, ms: msPerBeat * 2, usage: 'Perubahan pose maskot & transisi sub-ide' },
    { label: '1 Beat (1/4 Note — Downbeat)', frames: framesPerBeat, ms: msPerBeat, usage: 'Pop-in kartu UI, judul highlight, angka hero' },
    { label: '1/8 Note (Half Beat)', frames: framesPerBeat / 2, ms: msPerBeat / 2, usage: 'Stagger kartu logo berderet (DBS Foundation, Dicoding, dll)' },
    { label: '1/16 Note (Quarter Beat)', frames: framesPerBeat / 4, ms: msPerBeat / 4, usage: 'Ketikan terminal link referral & pengisian matriks cepat' },
    { label: 'Anticipation Pre-Roll', frames: fps === 60 ? 2.5 : 1.5, ms: (fps === 60 ? 2.5 : 1.5) * (1000 / fps), usage: 'Jarak awalan keyframe sebelum transient ketukan jatuh' },
  ];

  const handleCopy = (id: string, text: string, customMsg?: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
    toast.info('Disalin ke Clipboard', customMsg ?? 'Cuplikan script atau expression AE disalin ke clipboard.');
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-medium text-sky-400 tracking-wide mb-2">
            Preset Struktur Aset After Effects 9:16 · Ritme Visual &amp; Brand Safety
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 text-balance">
            Struktur Aset Studio AE 9:16, Transisi Dinamis &amp; Kalkulator Ritme
          </h1>
        </div>
        <div className="text-xs text-slate-400 max-w-md lg:text-right">
          Jalankan script <code className="text-sky-300 font-mono">Setup_AICamp_9x16_Promo.jsx</code> di Adobe After Effects CC untuk membangun struktur layer &amp; Pre-Comp brand otomatis.
        </div>
      </div>

      {/* Bagian 1: Preset Struktur Aset Studio AE 9:16 AI Camp */}
      <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 sm:p-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="space-y-1.5">
            <h2 className="text-lg font-bold text-slate-50 flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              Preset Struktur Aset Studio (After Effects) — Video Promosi 9:16
            </h2>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              Arsitektur komposisi <strong className="text-slate-100">1080 × 1920 @ 60 FPS</strong> berfokus pada transisi dinamis untuk menonjolkan teks{' '}
              <strong className="text-amber-300">100% GRATIS</strong>,{' '}
              <strong className="text-emerald-300">Konversi 20 SKS</strong>, dan{' '}
              <strong className="text-sky-300">Siap Kerja</strong> sekaligus menjaga integritas logo <strong className="text-slate-100">DBS Foundation</strong> &amp; <strong className="text-slate-100">Dicoding</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {aiCampScript && (
              <button
                type="button"
                onClick={() => {
                  downloadTextFile('Setup_AICamp_9x16_Promo.jsx', aiCampScript.content);
                  toast.success(
                    'Preset AE Diunduh',
                    'Setup_AICamp_9x16_Promo.jsx siap dijalankan lewat File > Scripts > Run Script File di After Effects.'
                  );
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Preset AE (.jsx)
              </button>
            )}
          </div>
        </div>

        {/* Navigasi Sub-Modul Preset AE */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#09111E] border border-white/10 rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setAePresetTab('layers')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              aePresetTab === 'layers'
                ? 'bg-sky-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <FolderTree className="w-3.5 h-3.5" />
            Struktur Folder &amp; 14 Layer
          </button>
          <button
            type="button"
            onClick={() => setAePresetTab('transitions')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              aePresetTab === 'transitions'
                ? 'bg-amber-400 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Transisi 3 Teks Sorotan
          </button>
          <button
            type="button"
            onClick={() => setAePresetTab('brand')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              aePresetTab === 'brand'
                ? 'bg-emerald-400 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Panduan Brand DBS × Dicoding
          </button>
        </div>

        {/* Tab A: Struktur Folder & Stack 14 Layer */}
        {aePresetTab === 'layers' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Folder Project AE */}
            <div className="xl:col-span-4 bg-[#09111E] border border-white/10 rounded-xl p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-sky-400" />
                  Hierarki Panel Project AE
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Pisahkan aset vektor logo dari komposisi animasi utama agar mudah diganti tanpa merusak keyframe.
                </p>
              </div>
              <div className="space-y-2.5">
                {AE_AICAMP_FOLDERS.map((item) => (
                  <div
                    key={item.folder}
                    className="p-3 rounded-lg bg-[#060C15] border border-white/10 space-y-1"
                  >
                    <div className="font-mono text-xs font-bold text-amber-300">
                      /{item.folder}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.contents}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack Layer Timeline 01 - 14 */}
            <div className="xl:col-span-8 bg-[#09111E] border border-white/10 rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                <h3 className="text-sm font-bold text-slate-100">
                  Urutan Layer Timeline (`AICamp_Promo_9x16_120BPM`)
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  Top (#01) → Bottom (#14) · 60 FPS
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400">
                      <th className="py-2 pr-3 font-semibold">#</th>
                      <th className="py-2 px-3 font-semibold">Nama Layer &amp; Tipe</th>
                      <th className="py-2 px-3 font-semibold">Durasi</th>
                      <th className="py-2 pl-3 font-semibold">Fungsi &amp; Aturan Layer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {AE_AICAMP_LAYER_STACK.map((layer) => (
                      <tr key={layer.index} className="align-top hover:bg-white/[0.02]">
                        <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-400 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-sm shrink-0"
                              style={{ backgroundColor: layer.labelColorHex }}
                            />
                            {layer.index}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-mono font-semibold text-slate-100 flex items-center gap-1.5">
                            {layer.layerName}
                            {layer.locked && (
                              <Lock className="w-3 h-3 text-amber-400 shrink-0" />
                            )}
                          </div>
                          <div className="text-[11px] text-sky-400 mt-0.5">
                            {layer.layerType}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums text-slate-300 whitespace-nowrap">
                          {layer.timeWindow}
                        </td>
                        <td className="py-2.5 pl-3 text-slate-300 leading-relaxed">
                          {layer.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab B: Blueprint Transisi Dinamis 3 Teks Sorotan */}
        {aePresetTab === 'transitions' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {AE_AICAMP_TRANSITIONS.map((item) => (
              <div
                key={item.id}
                className="bg-[#09111E] border border-white/10 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono tabular-nums text-slate-400">
                      {item.timeWindow}
                    </span>
                    <span
                      className="font-mono font-bold text-xs"
                      style={{ color: item.accentHex }}
                    >
                      {item.accentHex}
                    </span>
                  </div>

                  <div className="border-l-2 pl-3" style={{ borderColor: item.accentHex }}>
                    <h3
                      className="text-lg font-extrabold tracking-tight"
                      style={{ color: item.accentHex }}
                    >
                      &ldquo;{item.phrase}&rdquo;
                    </h3>
                    <p className="text-xs font-semibold text-slate-200 mt-0.5">
                      {item.transitionStyle}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/10">
                    <div>
                      <span className="font-semibold text-slate-200">Resep Keyframe: </span>
                      {item.keyframeRecipe}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-200">Kurva &amp; Efek: </span>
                      {item.easingCurve}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-200">Sinkron SFX: </span>
                      {item.sfxCue}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono">AE Expression</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `expr-${item.id}`,
                          item.expressionCode,
                          `Expression transisi "${item.phrase}" disalin ke clipboard.`
                        )
                      }
                      className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold cursor-pointer"
                    >
                      {copiedId === `expr-${item.id}` ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      {copiedId === `expr-${item.id}` ? 'Tersalin' : 'Salin Expression'}
                    </button>
                  </div>
                  <pre className="p-3 rounded-lg bg-[#060C15] border border-white/5 text-[11px] font-mono text-sky-300 overflow-x-auto leading-relaxed">
                    <code>{item.expressionCode}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab C: Panduan Layer Brand Identity Logo DBS Foundation & Dicoding */}
        {aePresetTab === 'brand' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Diagram Visual Safe-Zone Kanvas 9:16 */}
            <div className="lg:col-span-5 bg-[#09111E] border border-white/10 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-100">
                  Skema Zona Aman Brand (1080 × 1920)
                </span>
                <span className="font-mono text-sky-400">Layer 02 (Locked)</span>
              </div>

              {/* Simulasi Kanvas 9:16 */}
              <div className="relative mx-auto w-[230px] aspect-[9/16] rounded-2xl bg-[#060C15] border border-white/15 overflow-hidden flex flex-col justify-between p-3 text-[10px] font-mono">
                {/* Zona Notch / Status Bar HP */}
                <div className="text-center text-[9px] text-slate-500 border-b border-dashed border-white/10 pb-1.5">
                  Top Status Bar (0–100px) · Hindari Logo
                </div>

                {/* Layer 02: Header Co-Branding Terkunci */}
                <div className="bg-[#091322] border border-sky-400/50 rounded-lg px-2.5 py-2 flex items-center justify-between gap-2">
                  <div className="flex-1 text-center font-bold text-slate-100 border border-dashed border-amber-400/40 rounded py-1">
                    DBS Foundation
                  </div>
                  <div className="w-px h-5 bg-white/30 shrink-0" />
                  <div className="flex-1 text-center font-bold text-sky-300 border border-dashed border-sky-400/40 rounded py-1">
                    Dicoding
                  </div>
                </div>

                {/* Zona Konten Utama & Transisi (Di Bawah Layer 03 ADJ) */}
                <div className="flex-1 my-2 border border-dashed border-amber-400/35 rounded-lg p-2.5 flex flex-col items-center justify-center text-center gap-2 bg-white/[0.015]">
                  <span className="text-[9px] text-slate-400">
                    Layer 05–10 · Safe Area Teks &amp; Transisi
                  </span>
                  <div className="text-xs font-extrabold text-amber-300">
                    100% GRATIS
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Konversi 20 SKS
                  </div>
                  <div className="text-[11px] font-bold text-sky-400">
                    Siap Kerja
                  </div>
                </div>

                {/* Zona UI TikTok/Reels & Legal */}
                <div className="border-t border-dashed border-white/15 pt-1.5 text-center space-y-1">
                  <div className="text-[9px] text-slate-400">
                    Layer 11: Link Referral · Layer 12: OJK / BI / LPS
                  </div>
                  <div className="text-[8px] text-rose-400/80">
                    Bottom UI TikTok/Reels (380px) · Bebas Teks Inti
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Aturan Penempatan Brand Identity */}
            <div className="lg:col-span-7 space-y-3">
              {AE_BRAND_IDENTITY_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="bg-[#09111E] border border-white/10 rounded-xl p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-slate-100">{rule.title}</h3>
                  <div className="text-[11px] font-mono text-emerald-400">
                    {rule.spec}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bagian 2: Kalkulator BPM ke Frame */}
      <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-50">
              Kalkulator Presisi BPM ke Frame
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Rumus: Frames Per Beat = (FPS × 60) / BPM. Pilih tempo kelipatan bersih untuk menghindari pergeseran marker.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Tempo (BPM)</span>
              <input
                type="number"
                min={60}
                max={200}
                value={bpm}
                onChange={(e) => setBpm(Math.max(60, Math.min(200, Number(e.target.value) || 120)))}
                className="w-20 px-2.5 py-1.5 rounded-lg bg-[#09111E] border border-white/15 font-mono tabular-nums text-amber-400 font-bold focus:outline-none focus:border-sky-400"
              />
            </label>

            <div className="flex items-center gap-1 p-1 bg-[#09111E] border border-white/10 rounded-lg">
              {([60, 30, 24] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setFps(rate)}
                  className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors cursor-pointer ${
                    fps === rate
                      ? 'bg-sky-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {rate} FPS
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">Subdivisi Ritme</th>
                <th className="py-2.5 px-4 font-semibold text-right">Durasi Frame</th>
                <th className="py-2.5 px-4 font-semibold text-right">Durasi Waktu</th>
                <th className="py-2.5 pl-4 font-semibold">Aksi Visual yang Disarankan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {subdivisions.map((row) => (
                <tr key={row.label} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-medium text-slate-100 whitespace-nowrap">
                    {row.label}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-sky-400 font-semibold whitespace-nowrap">
                    {row.frames.toFixed(1)} frame
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-300 whitespace-nowrap">
                    {row.ms.toFixed(0)} ms
                  </td>
                  <td className="py-3 pl-4 text-slate-300 text-xs sm:text-sm">
                    {row.usage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bagian 3: Alur Kerja 6 Langkah Sinkronisasi Musik & Ritme */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-50">
          Alur Kerja Sinkronisasi Musik, Voice-Over &amp; Ritme Visual
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RHYTHM_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#101B2E] border border-white/10 rounded-xl p-5 space-y-2"
            >
              <h3 className="text-sm font-bold text-amber-300">{item.step}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bagian 4: Peta Tech Stack AE Plugin Presisi vs Remotion */}
      <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-50">
            Tech Stack Motion Graphics Presisi: Adobe After Effects &amp; Remotion
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Pemetaan alat desktop After Effects beserta plugin spesialis dan padanan terinstalnya di ekosistem kode Remotion.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">Kebutuhan</th>
                <th className="py-2.5 px-4 font-semibold">Plugin / Alat After Effects</th>
                <th className="py-2.5 px-4 font-semibold">Padanan Remotion (Terpasang)</th>
                <th className="py-2.5 pl-4 font-semibold">Catatan Presisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {PLUGIN_STACK_COMPARISON.map((item) => (
                <tr key={item.category} className="align-top hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-semibold text-slate-100 whitespace-nowrap">
                    {item.category}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-amber-300">{item.aeTool}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.aeRole}</div>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-sky-400">
                    {item.remotionEquivalent}
                  </td>
                  <td className="py-3 pl-4 text-xs text-slate-300 leading-relaxed">
                    {item.precisionNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bagian 5: Script ExtendScript (.jsx) & AE Expressions Siap Pakai */}
      <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-50">
              Script Otomasi ExtendScript (`.jsx`) &amp; AE Expressions
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Unduh file `.jsx` lalu jalankan di After Effects melalui menu File &gt; Scripts &gt; Run Script File.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#09111E] border border-white/10 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveScriptTab('aicamp')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScriptTab === 'aicamp'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Setup_AICamp_9x16_Promo.jsx
            </button>
            <button
              type="button"
              onClick={() => setActiveScriptTab('setup')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScriptTab === 'setup'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Setup_LokaTech_Comp.jsx
            </button>
            <button
              type="button"
              onClick={() => setActiveScriptTab('matrix')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScriptTab === 'matrix'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              DotMatrix_200.jsx
            </button>
            <button
              type="button"
              onClick={() => setActiveScriptTab('expressions')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScriptTab === 'expressions'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              4 AE Expressions
            </button>
          </div>
        </div>

        {activeScriptTab === 'aicamp' && aiCampScript && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-300">{aiCampScript.summary}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(aiCampScript.id, aiCampScript.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09111E] border border-white/15 text-xs font-medium text-slate-200 hover:border-white/30 cursor-pointer"
                >
                  {copiedId === aiCampScript.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  Salin Kode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile('Setup_AICamp_9x16_Promo.jsx', aiCampScript.content);
                    toast.success('Ekspor Script Berhasil', 'Setup_AICamp_9x16_Promo.jsx berhasil diunduh.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh .jsx
                </button>
              </div>
            </div>
            <pre className="p-4 rounded-xl bg-[#09111E] border border-white/10 text-xs font-mono text-slate-200 overflow-x-auto max-h-96 leading-relaxed">
              <code>{aiCampScript.content}</code>
            </pre>
          </div>
        )}

        {activeScriptTab === 'setup' && setupScript && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-300">{setupScript.summary}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(setupScript.id, setupScript.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09111E] border border-white/15 text-xs font-medium text-slate-200 hover:border-white/30 cursor-pointer"
                >
                  {copiedId === setupScript.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  Salin Kode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile('Setup_LokaTech_Comp.jsx', setupScript.content);
                    toast.success('Ekspor Script Berhasil', 'Setup_LokaTech_Comp.jsx berhasil diunduh.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold hover:bg-sky-400 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh .jsx
                </button>
              </div>
            </div>
            <pre className="p-4 rounded-xl bg-[#09111E] border border-white/10 text-xs font-mono text-slate-200 overflow-x-auto max-h-96 leading-relaxed">
              <code>{setupScript.content}</code>
            </pre>
          </div>
        )}

        {activeScriptTab === 'matrix' && matrixScript && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-300">{matrixScript.summary}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(matrixScript.id, matrixScript.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09111E] border border-white/15 text-xs font-medium text-slate-200 hover:border-white/30 cursor-pointer"
                >
                  {copiedId === matrixScript.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  Salin Kode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile('DotMatrix_200_Generator.jsx', matrixScript.content);
                    toast.success('Ekspor Script Berhasil', 'DotMatrix_200_Generator.jsx berhasil diunduh.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold hover:bg-sky-400 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh .jsx
                </button>
              </div>
            </div>
            <pre className="p-4 rounded-xl bg-[#09111E] border border-white/10 text-xs font-mono text-slate-200 overflow-x-auto max-h-96 leading-relaxed">
              <code>{matrixScript.content}</code>
            </pre>
          </div>
        )}

        {activeScriptTab === 'expressions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AE_EXPRESSIONS.map((expr) => (
              <div
                key={expr.id}
                className="bg-[#09111E] border border-white/10 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">{expr.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{expr.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(expr.id, expr.code)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/15 text-xs text-slate-200 hover:border-sky-400/60 shrink-0 cursor-pointer"
                  >
                    {copiedId === expr.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    Salin
                  </button>
                </div>
                <pre className="p-3 rounded-lg bg-[#060C15] border border-white/5 text-xs font-mono text-sky-300 overflow-x-auto leading-relaxed">
                  <code>{expr.code}</code>
                </pre>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
