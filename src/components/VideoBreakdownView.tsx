import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { COLOR_TOKENS, REFERENCE_VIDEO_META, VIDEO_SCENES } from '../data/videoAnalysis';
import { useToast } from './ToastProvider';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VideoBreakdownView: React.FC = () => {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedSceneId, setSelectedSceneId] = useState<string>(VIDEO_SCENES[0].id);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeScene =
    VIDEO_SCENES.find((s) => s.id === selectedSceneId) ?? VIDEO_SCENES[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const t = video.currentTime;
      setCurrentTime(t);
      const matched = VIDEO_SCENES.find((s) => t >= s.startSec && t < s.endSec);
      if (matched) {
        setSelectedSceneId((prev) => (prev === matched.id ? prev : matched.id));
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

  const jumpToScene = (startSec: number, id: string) => {
    setSelectedSceneId(id);
    if (videoRef.current) {
      videoRef.current.currentTime = startSec;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          if (err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError') {
            return;
          }
          console.warn('Video playback interrupted:', err);
        });
      }
    }
  };

  const resetVideo = () => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // Abaikan jika video sudah dalam status jeda
      }
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      setSelectedSceneId(VIDEO_SCENES[0].id);
    }
  };

  const copyColor = (hex: string) => {
    void navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
    toast.info('Kode Warna Disalin', `Token warna ${hex} berhasil disalin ke clipboard.`);
  };

  return (
    <div className="space-y-10">
      {/* Header Pengantar Bagian */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-medium text-sky-400 tracking-wide mb-2">
            Analisis Gaya Video Referensi · {REFERENCE_VIDEO_META.creator}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 text-balance">
            Bedah Struktur 8-Babak & Sistem Visual Tech-Explainer
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
          <span>{REFERENCE_VIDEO_META.resolution}</span>
          <span aria-hidden="true">·</span>
          <span>Target {REFERENCE_VIDEO_META.targetFps} FPS</span>
          <span aria-hidden="true">·</span>
          <span>Estimasi {REFERENCE_VIDEO_META.estimatedBpm} BPM</span>
          <span aria-hidden="true">·</span>
          <span>{REFERENCE_VIDEO_META.pacingMetric}</span>
        </div>
      </div>

      {/* Grid Utama: Pemutar Video Referensi + Inspektor Babak */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Video Player Referensi Asli */}
        <div className="lg:col-span-4 flex flex-col items-center bg-[#101B2E] border border-white/10 rounded-xl p-5">
          <div className="w-full flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-slate-100">
              Video Referensi Asli
            </span>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tabular-nums text-sky-400">
                {formatTime(currentTime)} / {formatTime(REFERENCE_VIDEO_META.durationSec)}
              </span>
              <button
                type="button"
                onClick={resetVideo}
                title="Reset ke detik 00:00"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[290px] aspect-[9/16] rounded-xl overflow-hidden bg-black border border-white/10">
            <video
              ref={videoRef}
              src={REFERENCE_VIDEO_META.src}
              controls
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mt-4 text-xs text-slate-400 text-center leading-relaxed">
            Klik babak mana saja di sebelah kanan untuk melompat langsung ke detik terkait dan melihat bedah fisika geraknya.
          </p>
        </div>

        {/* Kolom Kanan: Peta 8-Babak & Detail Inspektor */}
        <div className="lg:col-span-8 space-y-6">
          {/* Pemilih Babak Horizontal / Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {VIDEO_SCENES.map((scene) => {
              const isSelected = scene.id === activeScene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => jumpToScene(scene.startSec, scene.id)}
                  className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500/15 border-sky-400/60 text-slate-50'
                      : 'bg-[#101B2E] border-white/10 text-slate-300 hover:border-white/25 hover:bg-[#14223A]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums mb-1">
                    <span className={isSelected ? 'text-sky-400 font-semibold' : 'text-slate-400'}>
                      Babak {scene.index}
                    </span>
                    <span className="text-slate-500">{scene.timeRange}</span>
                  </div>
                  <div className="text-xs font-semibold leading-snug line-clamp-2">
                    {scene.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Inspektor Babak Aktif */}
          <div className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono tabular-nums mb-1">
                  <span className="text-amber-400 font-semibold">Babak {activeScene.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeScene.timeRange}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-50">
                  {activeScene.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => jumpToScene(activeScene.startSec, activeScene.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-xs hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Putar Babak Ini
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Peran Narasi & Retensi
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  {activeScene.narrativePurpose}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Sinkronisasi Ketukan (Beat Role)
                </h3>
                <p className="text-amber-300/95 leading-relaxed">
                  {activeScene.beatRole}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Tipografi Kinetik
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  {activeScene.typographyStyle}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Fisika Gerak & Kurva Easing
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  {activeScene.motionPhysics}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10 text-sm">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Komponen UI pada Frame
                </h3>
                <ul className="space-y-1.5 text-slate-200">
                  {activeScene.uiComponents.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-sky-400 mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Koreografi Maskot Chibi
                </h3>
                <p className="text-slate-200 leading-relaxed mb-3">
                  {activeScene.mascotAction}
                </p>
                <div className="flex items-center gap-3 pt-1">
                  {activeScene.palette.map((color) => (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => copyColor(color.hex)}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#09111E] border border-white/10 hover:border-white/25 text-xs font-mono text-slate-200 cursor-pointer"
                    >
                      <span
                        className="w-3 h-3 rounded-sm border border-white/20"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.label}</span>
                      <span className="text-slate-400">{color.hex}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sistem Palet Warna Lengkap */}
      <section className="space-y-4 pt-4 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-50">
            Sistem Token Warna Semantik (Klik untuk Salin Hex)
          </h2>
          {copiedHex && (
            <span className="text-xs font-mono text-emerald-400">
              Tersalin: {copiedHex}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {COLOR_TOKENS.map((item) => (
            <button
              key={item.token}
              type="button"
              onClick={() => copyColor(item.hex)}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-[#101B2E] border border-white/10 hover:border-white/25 text-left transition-colors cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-lg border border-white/15 shrink-0"
                style={{ backgroundColor: item.hex }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-100 truncate">
                    {item.name}
                  </span>
                  {copiedHex === item.hex ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  )}
                </div>
                <div className="text-xs font-mono text-sky-400 mt-0.5">
                  {item.hex}
                </div>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {item.usage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
