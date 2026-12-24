import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  CheckCircle2,
  Download,
  FileText,
  Film,
  Loader2,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Shirt,
  SlidersHorizontal,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AiSafeJobsSatireComposition,
  AiSafeJobsSatireProps,
  SATIRE_TOTAL_DURATION_SEC,
} from '../remotion/AiSafeJobsSatireComposition';
import {
  AI_SAFE_JOBS_CHAPTERS,
  SATIRE_SAFE_JOBS_FPS,
} from '../data/aiSafeJobsSatire';
import {
  CHARACTER_ASSETS,
  OUTFIT_STYLE_OPTIONS,
  OutfitStyleOverride,
  PANTS_COLOR_PRESETS,
  SCENE_3D_ASSETS,
  TOP_COLOR_PRESETS,
} from '../data/characterAssets';
import {
  ClayOutfit,
} from '../remotion/SatireClayCharacter';
import { HeroCharacter3DViewer } from './HeroCharacter3DViewer';
import { useToast } from './ToastProvider';

type ChapterMode = 'all' | 'ch01' | 'ch02' | 'ch03' | 'ch04' | 'ch05' | 'ch06';

type ExportPresetId = 'tiktok' | 'reels' | 'draft' | 'master' | 'custom';
type ExportFps = 24 | 30 | 60;
type AudioBitrateKbps = 128 | 192 | 256 | 320;
type X264Preset = 'veryfast' | 'fast' | 'medium';

interface ExportPresetConfig {
  id: Exclude<ExportPresetId, 'custom'>;
  label: string;
  spec: string;
  width: number;
  fps: ExportFps;
  videoBitrateMbps: number;
  audioBitrateKbps: AudioBitrateKbps;
  x264Preset: X264Preset;
}

const EXPORT_PRESETS: ExportPresetConfig[] = [
  {
    id: 'tiktok',
    label: 'TikTok Optimal',
    spec: '1080×1920 · 30 FPS · 8 Mbps',
    width: 1080,
    fps: 30,
    videoBitrateMbps: 8,
    audioBitrateKbps: 192,
    x264Preset: 'fast',
  },
  {
    id: 'reels',
    label: 'IG Reels HD',
    spec: '1080×1920 · 30 FPS · 6 Mbps',
    width: 1080,
    fps: 30,
    videoBitrateMbps: 6,
    audioBitrateKbps: 192,
    x264Preset: 'fast',
  },
  {
    id: 'draft',
    label: 'Draft 720p Cepat',
    spec: '720×1280 · 24 FPS · 3.5 Mbps',
    width: 720,
    fps: 24,
    videoBitrateMbps: 3.5,
    audioBitrateKbps: 128,
    x264Preset: 'veryfast',
  },
  {
    id: 'master',
    label: '2K Ultra Master',
    spec: '1440×2560 · 60 FPS · 16 Mbps',
    width: 1440,
    fps: 60,
    videoBitrateMbps: 16,
    audioBitrateKbps: 320,
    x264Preset: 'medium',
  },
];

const RESOLUTION_PRESETS = [
  { label: '540p', width: 540 },
  { label: '720p', width: 720 },
  { label: '1080p', width: 1080 },
  { label: '1440p', width: 1440 },
];

function snapVerticalWidth(raw: number): number {
  const clamped = Math.max(540, Math.min(2160, raw));
  return Math.round(clamped / 18) * 18;
}

export const SatirePreviewPanel: React.FC = () => {
  const { toast } = useToast();
  const playerRef = useRef<PlayerRef | null>(null);
  const [chapterMode, setChapterMode] = useState<ChapterMode>('all');
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [enableSfx, setEnableSfx] = useState(true);
  const [backsoundVolume, setBacksoundVolume] = useState(0.14);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  // Character Outfit & Color Customization State
  const [outfitStyle, setOutfitStyle] = useState<OutfitStyleOverride>('auto');
  const [topColor, setTopColor] = useState<string>('original');
  const [pantsColor, setPantsColor] = useState<string>('original');

  // TikTok & Reels Server MP4 Render State
  const [exportPreset, setExportPreset] = useState<ExportPresetId>('tiktok');
  const [exportWidth, setExportWidth] = useState<number>(1080);
  const [exportFps, setExportFps] = useState<ExportFps>(30);
  const [videoBitrateMbps, setVideoBitrateMbps] = useState<number>(8);
  const [audioBitrateKbps, setAudioBitrateKbps] = useState<AudioBitrateKbps>(192);
  const [x264Preset, setX264Preset] = useState<X264Preset>('fast');
  const [showAdvancedExport, setShowAdvancedExport] = useState<boolean>(true);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [renderStage, setRenderStage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [renderedMeta, setRenderedMeta] = useState<{
    filename: string;
    sizeMb: string;
    spec: string;
  } | null>(null);
  const pollRef = useRef<number | null>(null);

  const selectedChapter = useMemo(
    () =>
      chapterMode === 'all'
        ? null
        : AI_SAFE_JOBS_CHAPTERS.find((c) => c.id === chapterMode) ?? null,
    [chapterMode]
  );

  const durationInFrames = useMemo(() => {
    if (!selectedChapter) {
      return Math.round(SATIRE_TOTAL_DURATION_SEC * SATIRE_SAFE_JOBS_FPS);
    }
    return Math.max(
      24,
      Math.round(
        (selectedChapter.endSec - selectedChapter.startSec) *
          SATIRE_SAFE_JOBS_FPS
      )
    );
  }, [selectedChapter]);

  const inputProps: AiSafeJobsSatireProps = useMemo(
    () => ({
      chapterMode,
      showDisclaimer,
      showSubtitles,
      backsoundVolume,
      enableSfx,
      disclaimerText: 'Simulasi kocak, pelajarannya nyata!',
      outfitStyleOverride: outfitStyle,
      outfitTopColor: topColor,
      outfitPantsColor: pantsColor,
    }),
    [
      chapterMode,
      showDisclaimer,
      showSubtitles,
      backsoundVolume,
      enableSfx,
      outfitStyle,
      topColor,
      pantsColor,
    ]
  );

  const isCustomized =
    outfitStyle !== 'auto' ||
    topColor !== 'original' ||
    pantsColor !== 'original';

  const handleResetCustomization = () => {
    setOutfitStyle('auto');
    setTopColor('original');
    setPantsColor('original');
  };

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const onFrame = (e: { detail: { frame: number } }) => {
      setCurrentFrame(e.detail.frame);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    player.addEventListener('frameupdate', onFrame);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    return () => {
      player.removeEventListener('frameupdate', onFrame);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
    };
  }, [chapterMode]);

  useEffect(() => {
    return () => {
      if (pollRef.current !== null) {
        window.clearInterval(pollRef.current);
      }
    };
  }, []);

  const currentSec = currentFrame / SATIRE_SAFE_JOBS_FPS;
  const activeChapterInTimeline =
    selectedChapter ??
    AI_SAFE_JOBS_CHAPTERS.find(
      (c) => currentSec >= c.startSec && currentSec < c.endSec
    ) ??
    AI_SAFE_JOBS_CHAPTERS[0];

  const previewChapterOutfit: ClayOutfit =
    activeChapterInTimeline.id === 'ch02'
      ? 'parking'
      : activeChapterInTimeline.id === 'ch03'
        ? 'barista'
        : activeChapterInTimeline.id === 'ch05' ||
            activeChapterInTimeline.id === 'ch06'
          ? 'chief'
          : 'casual';
  const previewOutfit: ClayOutfit =
    outfitStyle === 'auto' ? previewChapterOutfit : outfitStyle;
  const previewOutfitLabel =
    previewOutfit === 'parking'
      ? 'Rompi Parkir'
      : previewOutfit === 'barista'
        ? 'Apron Barista'
        : previewOutfit === 'chief'
          ? 'Blazer Pengawas'
          : 'Kemeja Santai';

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  };

  const handleJumpChapter = (chId: ChapterMode, startSec: number) => {
    if (chapterMode !== 'all') {
      setChapterMode(chId);
      setCurrentFrame(0);
      window.setTimeout(() => playerRef.current?.seekTo(0), 30);
      return;
    }
    const targetFrame = Math.round(startSec * SATIRE_SAFE_JOBS_FPS);
    playerRef.current?.seekTo(targetFrame);
    setCurrentFrame(targetFrame);
  };

  const exportHeight = Math.round((exportWidth * 16) / 9);
  const exportDurationSec = selectedChapter
    ? selectedChapter.endSec - selectedChapter.startSec
    : SATIRE_TOTAL_DURATION_SEC;
  const estimatedSizeMb =
    ((videoBitrateMbps + audioBitrateKbps / 1000) * exportDurationSec) / 8;

  const stopPolling = () => {
    if (pollRef.current !== null) {
      window.clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  const startJobPolling = (jobId: string) => {
    stopPolling();
    setActiveJobId(jobId);
    pollRef.current = window.setInterval(async () => {
      try {
        const statusRes = await fetch(`/api/render-video/${jobId}`);
        if (!statusRes.ok) {
          stopPolling();
          setIsRendering(false);
          setActiveJobId(null);
          return;
        }
        const job = (await statusRes.json()) as {
          status: 'bundling' | 'rendering' | 'done' | 'error';
          progress: number;
          stageLabel: string;
          downloadFilename?: string;
          width?: number;
          height?: number;
          fps?: number;
          videoBitrateMbps?: number;
          audioBitrateKbps?: number;
          fileSizeBytes?: number;
          error?: string;
        };
        setRenderProgress(job.progress ?? 0);
        setRenderStage(job.stageLabel || 'Merender video...');

        if (job.status === 'done') {
          stopPolling();
          setIsRendering(false);
          setActiveJobId(null);
          const url = `/api/render-video/${jobId}/download`;
          setDownloadUrl(url);
          const sizeMb =
            typeof job.fileSizeBytes === 'number'
              ? (job.fileSizeBytes / (1024 * 1024)).toFixed(1)
              : estimatedSizeMb.toFixed(1);
          const w = job.width ?? exportWidth;
          const h = job.height ?? exportHeight;
          const f = job.fps ?? exportFps;
          const vb = job.videoBitrateMbps ?? videoBitrateMbps;
          const ab = job.audioBitrateKbps ?? audioBitrateKbps;
          setRenderedMeta({
            filename: job.downloadFilename ?? `pekerjaan-aman-ai-${w}x${h}.mp4`,
            sizeMb,
            spec: `${w}×${h} · ${f} FPS · ${vb} Mbps + ${ab}k AAC`,
          });
          toast.success(
            'Video MP4 Siap Diunduh',
            `Render ${w}×${h} (${sizeMb} MB) siap diunggah ke TikTok / Reels.`
          );
        } else if (job.status === 'error') {
          stopPolling();
          setIsRendering(false);
          setActiveJobId(null);
          toast.error('Render Gagal', job.error || 'Terjadi kesalahan render.');
        }
      } catch {
        stopPolling();
        setIsRendering(false);
        setActiveJobId(null);
      }
    }, 1200);
  };

  useEffect(() => {
    let mounted = true;
    void (async () => {
      try {
        const res = await fetch('/api/render-video/active');
        if (!res.ok || !mounted) return;
        const data = (await res.json()) as {
          job: {
            id: string;
            progress: number;
            stageLabel: string;
            width?: number;
            height?: number;
            fps?: number;
            videoBitrateMbps?: number;
            audioBitrateKbps?: number;
          } | null;
        };
        if (data.job && mounted) {
          setIsRendering(true);
          setRenderProgress(data.job.progress ?? 0.05);
          setRenderStage(data.job.stageLabel || 'Melanjutkan render MP4...');
          if (data.job.width) setExportWidth(data.job.width);
          if (data.job.fps === 24 || data.job.fps === 30 || data.job.fps === 60) {
            setExportFps(data.job.fps);
          }
          if (data.job.videoBitrateMbps) setVideoBitrateMbps(data.job.videoBitrateMbps);
          startJobPolling(data.job.id);
        }
      } catch {
        // Abaikan jika server sedang restart
      }
    })();
    return () => {
      mounted = false;
      stopPolling();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectExportPreset = (preset: ExportPresetConfig) => {
    setExportPreset(preset.id);
    setExportWidth(preset.width);
    setExportFps(preset.fps);
    setVideoBitrateMbps(preset.videoBitrateMbps);
    setAudioBitrateKbps(preset.audioBitrateKbps);
    setX264Preset(preset.x264Preset);
  };

  const handleExportMp4 = async () => {
    if (isRendering) return;
    const cleanWidth = snapVerticalWidth(exportWidth);
    const cleanHeight = Math.round((cleanWidth * 16) / 9);
    setExportWidth(cleanWidth);
    setIsRendering(true);
    setDownloadUrl(null);
    setRenderedMeta(null);
    setRenderProgress(0.03);
    setRenderStage(
      `Menyiapkan render ${cleanWidth}×${cleanHeight} · ${exportFps} FPS · ${videoBitrateMbps} Mbps...`
    );

    try {
      const res = await fetch('/api/render-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compositionId: 'AiSafeJobsSatire',
          platformPreset: exportPreset,
          width: cleanWidth,
          fps: exportFps,
          videoBitrateMbps,
          audioBitrateKbps,
          x264Preset,
          inputProps,
        }),
      });
      const data = (await res.json()) as { jobId?: string; error?: string };
      if (!res.ok || !data.jobId) {
        throw new Error(data.error || 'Gagal memulai proses render video.');
      }
      startJobPolling(data.jobId);
    } catch (err: unknown) {
      setIsRendering(false);
      toast.error(
        'Gagal Memulai Render',
        err instanceof Error ? err.message : 'Server render tidak merespons.'
      );
    }
  };

  const handleCancelRender = async () => {
    if (!activeJobId) return;
    try {
      await fetch(`/api/render-video/${activeJobId}/cancel`, { method: 'POST' });
    } finally {
      stopPolling();
      setIsRendering(false);
      setActiveJobId(null);
      setRenderStage('Render dibatalkan.');
      toast.info('Render Dibatalkan', 'Proses ekspor MP4 dihentikan.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Kolom Kiri: Remotion Player 9:16 @ 24 FPS */}
      <div className="lg:col-span-5 flex flex-col items-center bg-[#101B2E] border border-white/10 rounded-xl p-5 space-y-4">
        <div className="w-full flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-100">
            Preview 9:16 · 24 FPS (Versi HTML)
          </span>
          <span className="font-mono tabular-nums text-sky-400">
            {currentSec.toFixed(1)}s /{' '}
            {(durationInFrames / SATIRE_SAFE_JOBS_FPS).toFixed(1)}s
          </span>
        </div>

        <div className="w-full max-w-[330px] aspect-[9/16] rounded-xl overflow-hidden bg-[#09111E] border border-white/10">
          <Player
            ref={playerRef}
            component={AiSafeJobsSatireComposition}
            inputProps={inputProps}
            durationInFrames={durationInFrames}
            fps={SATIRE_SAFE_JOBS_FPS}
            compositionWidth={1080}
            compositionHeight={1920}
            style={{ width: '100%', height: '100%' }}
            controls
            loop
          />
        </div>

        <div className="w-full flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 text-slate-950 text-xs font-bold hover:bg-sky-400 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            {isPlaying ? 'Jeda Video' : 'Putar dengan Suara'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playerRef.current?.seekTo(0);
                setCurrentFrame(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#09111E] border border-white/10 text-xs font-medium text-slate-200 hover:border-white/25 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Awal
            </button>
            <a
              href="/assets/aistudio/Pekerjaan_yang_Katanya_Aman_dari_AI_dc6a429f.html"
              download="Pekerjaan_yang_Katanya_Aman_dari_AI.html"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#09111E] border border-white/10 text-xs font-medium text-amber-300 hover:border-amber-400/50 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              HTML
            </a>
          </div>
        </div>
      </div>

      {/* Kolom Kanan: Kontrol Babak, Audio, Naskah & Ekspor MP4 */}
      <div className="lg:col-span-7 space-y-6">
        {/* Ringkasan Produksi */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-amber-400">
                Episode Edukasi AI · Human-in-the-Loop
              </p>
              <h2 className="text-xl font-bold text-slate-50 mt-1">
                Pekerjaan yang Katanya Aman dari AI
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                6 babak animasi sebab-akibat · 77,3 detik · 24 FPS · Dubbing suara AI Indonesia &amp; SFX komedi terpasang
              </p>
            </div>
          </div>

          {/* Pemilih Mode Tonton */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setChapterMode('all');
                setCurrentFrame(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                chapterMode === 'all'
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-[#09111E] border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              Semua (77d)
            </button>
            {AI_SAFE_JOBS_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJumpChapter(ch.id, ch.startSec)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  activeChapterInTimeline.id === ch.id
                    ? 'bg-sky-500/20 border border-sky-400/60 text-sky-200'
                    : 'bg-[#09111E] border border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {ch.index}. {ch.label}
              </button>
            ))}
          </div>

          {/* Detail Babak Aktif */}
          <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-400 font-mono tabular-nums">
              <span className="text-amber-300 font-semibold">
                Babak {activeChapterInTimeline.index}: {activeChapterInTimeline.title}
              </span>
              <span>{activeChapterInTimeline.timeRange}</span>
            </div>
            <p className="text-sm text-slate-100 leading-relaxed">
              &ldquo;{activeChapterInTimeline.voScript}&rdquo;
            </p>
            <div className="flex flex-wrap items-center gap-3 text-slate-400 pt-1">
              <span>Kostum: {activeChapterInTimeline.outfitStage}</span>
              <span aria-hidden="true">·</span>
              <span>Properti: {activeChapterInTimeline.diegeticProp}</span>
            </div>
          </div>
        </section>

        {/* Pengaturan Tampilan & Audio */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-100">
            Pengaturan Overlay &amp; Mixing Audio
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-white/10 text-xs text-slate-200 cursor-pointer">
              <span>Tag Pembuka</span>
              <input
                type="checkbox"
                checked={showDisclaimer}
                onChange={(e) => setShowDisclaimer(e.target.checked)}
                className="accent-amber-400"
              />
            </label>
            <label className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-white/10 text-xs text-slate-200 cursor-pointer">
              <span>Subtitle Sorot</span>
              <input
                type="checkbox"
                checked={showSubtitles}
                onChange={(e) => setShowSubtitles(e.target.checked)}
                className="accent-sky-400"
              />
            </label>
            <label className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-white/10 text-xs text-slate-200 cursor-pointer">
              <span>SFX Komedi</span>
              <input
                type="checkbox"
                checked={enableSfx}
                onChange={(e) => setEnableSfx(e.target.checked)}
                className="accent-emerald-400"
              />
            </label>
          </div>

          <div className="flex items-center gap-3 pt-1">
            {backsoundVolume > 0 ? (
              <Volume2 className="w-4 h-4 text-sky-400 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500 shrink-0" />
            )}
            <span className="text-xs text-slate-300 whitespace-nowrap">
              Volume BGM (Ducking):
            </span>
            <input
              type="range"
              min={0}
              max={0.4}
              step={0.02}
              value={backsoundVolume}
              onChange={(e) => setBacksoundVolume(Number(e.target.value))}
              className="flex-1 accent-sky-400"
            />
            <span className="text-xs font-mono tabular-nums text-sky-400 w-10 text-right">
              {Math.round(backsoundVolume * 100)}%
            </span>
          </div>
        </section>

        {/* Kustomisasi Gaya & Warna Pakaian Karakter */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Shirt className="w-4 h-4 text-amber-400" />
                Kustomisasi Gaya &amp; Warna Pakaian Karakter
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Perubahan langsung tampil di preview video dan ikut tersimpan saat ekspor MP4. Wajah, kulit, rambut, dan sepatu tetap alami.
              </p>
            </div>
            {isCustomized && (
              <button
                type="button"
                onClick={handleResetCustomization}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09111E] border border-white/10 text-xs font-medium text-slate-200 hover:border-amber-400/50 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset ke Asli
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Live Interactive 3D Clay Preview */}
            <div className="md:col-span-4 rounded-xl bg-[#09111E] border border-white/10 p-3.5 flex flex-col items-center justify-between gap-2.5">
              <div className="w-full flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-semibold text-slate-200">
                  Karakter 3D
                </span>
                <span className="text-sky-400 truncate max-w-[115px]">
                  {previewOutfitLabel}
                </span>
              </div>

              <HeroCharacter3DViewer
                outfit={previewOutfit}
                topColor={topColor}
                pantsColor={pantsColor}
                onOutfitChange={(next) => setOutfitStyle(next)}
              />

              <p className="text-[11px] text-slate-400 text-center">
                {outfitStyle === 'auto'
                  ? 'Seret untuk putar 360° · kostum ikuti babak'
                  : 'Seret untuk putar 360° · gaya dikunci'}
              </p>
            </div>

            {/* Kontrol Gaya & Warna */}
            <div className="md:col-span-8 space-y-4">
              {/* Gaya Pakaian */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-200">
                  Gaya Pakaian
                </div>
                <div className="flex flex-wrap gap-2">
                  {OUTFIT_STYLE_OPTIONS.map((opt) => {
                    const active = outfitStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOutfitStyle(opt.id)}
                        title={opt.desc}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                          active
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : 'bg-[#09111E] border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Warna Atasan */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    Warna Atasan (Kemeja / Rompi / Apron / Blazer)
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {topColor === 'original' ? 'Asli' : topColor.toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {TOP_COLOR_PRESETS.map((preset) => {
                    const active = topColor.toLowerCase() === preset.value.toLowerCase();
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setTopColor(preset.value)}
                        title={preset.label}
                        aria-label={`Warna atasan ${preset.label}`}
                        className={`h-8 w-8 rounded-lg border-2 transition-transform cursor-pointer ${
                          active
                            ? 'border-amber-400 scale-110 ring-2 ring-amber-400/35'
                            : 'border-white/20 hover:border-white/60'
                        }`}
                        style={{ background: preset.swatch }}
                      />
                    );
                  })}
                  <label
                    className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-[#09111E] border border-white/15 text-[11px] font-medium text-slate-200 hover:border-sky-400/50 cursor-pointer"
                    title="Pilih warna kustom atasan"
                  >
                    <Palette className="w-3.5 h-3.5 text-sky-400" />
                    <span>Kustom</span>
                    <input
                      type="color"
                      value={topColor === 'original' ? '#0EA5E9' : topColor}
                      onChange={(e) => setTopColor(e.target.value)}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              {/* Warna Celana */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    Warna Celana
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {pantsColor === 'original'
                      ? 'Asli'
                      : pantsColor.toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {PANTS_COLOR_PRESETS.map((preset) => {
                    const active =
                      pantsColor.toLowerCase() === preset.value.toLowerCase();
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setPantsColor(preset.value)}
                        title={preset.label}
                        aria-label={`Warna celana ${preset.label}`}
                        className={`h-8 w-8 rounded-lg border-2 transition-transform cursor-pointer ${
                          active
                            ? 'border-sky-400 scale-110 ring-2 ring-sky-400/35'
                            : 'border-white/20 hover:border-white/60'
                        }`}
                        style={{ background: preset.swatch }}
                      />
                    );
                  })}
                  <label
                    className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-[#09111E] border border-white/15 text-[11px] font-medium text-slate-200 hover:border-sky-400/50 cursor-pointer"
                    title="Pilih warna kustom celana"
                  >
                    <Palette className="w-3.5 h-3.5 text-sky-400" />
                    <span>Kustom</span>
                    <input
                      type="color"
                      value={pantsColor === 'original' ? '#1E293B' : pantsColor}
                      onChange={(e) => setPantsColor(e.target.value)}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ekspor Video MP4 TikTok & Reels */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Film className="w-4 h-4 text-amber-400" />
                Renderer Ekspor MP4 · TikTok &amp; IG Reels (9:16)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                H.264 (yuv420p · BT.709) + AAC Stereo ter-mux penuh dengan suara dubbing, BGM, dan SFX.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAdvancedExport((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09111E] border border-white/10 text-xs font-medium text-slate-200 hover:border-sky-400/50 transition-colors cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
              {showAdvancedExport ? 'Sembunyikan Kustom' : 'Atur Resolusi & Bitrate'}
            </button>
          </div>

          {/* Preset Siap Upload TikTok / Reels */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-200">
                Preset Platform Vertikal 9:16
              </span>
              <span className="font-mono text-[11px] text-amber-300">
                {selectedChapter
                  ? `Ekspor Babak ${selectedChapter.index} (${exportDurationSec.toFixed(1)}d)`
                  : `Ekspor Full (${exportDurationSec.toFixed(1)}d)`}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {EXPORT_PRESETS.map((preset) => {
                const active = exportPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={isRendering}
                    onClick={() => handleSelectExportPreset(preset)}
                    className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer disabled:opacity-60 ${
                      active
                        ? 'bg-amber-400/15 border-amber-400 text-slate-50'
                        : 'bg-[#09111E] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center justify-between gap-1">
                      <span>{preset.label}</span>
                      {preset.id === 'tiktok' && (
                        <span className="text-[10px] font-mono text-amber-300">
                          REKOM
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 mt-1">
                      {preset.spec}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kontrol Resolusi, FPS, dan Bitrate Kustom */}
          {showAdvancedExport && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-[#09111E] border border-white/10">
              {/* Resolusi 9:16 & Frame Rate */}
              <div className="space-y-3.5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">
                      Resolusi Vertikal (9:16)
                    </span>
                    <span className="font-mono text-sky-400 font-semibold">
                      {exportWidth} × {exportHeight} px
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {RESOLUTION_PRESETS.map((resOpt) => {
                      const active = exportWidth === resOpt.width;
                      return (
                        <button
                          key={resOpt.width}
                          type="button"
                          disabled={isRendering}
                          onClick={() => {
                            setExportWidth(resOpt.width);
                            setExportPreset('custom');
                          }}
                          className={`py-1.5 rounded-md text-xs font-semibold border cursor-pointer disabled:opacity-60 ${
                            active
                              ? 'bg-sky-500 text-slate-950 border-sky-400'
                              : 'bg-[#101B2E] border-white/10 text-slate-300 hover:text-white'
                          }`}
                        >
                          {resOpt.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <input
                      type="range"
                      min={540}
                      max={2160}
                      step={18}
                      disabled={isRendering}
                      value={exportWidth}
                      onChange={(e) => {
                        setExportWidth(snapVerticalWidth(Number(e.target.value)));
                        setExportPreset('custom');
                      }}
                      className="flex-1 accent-sky-400"
                    />
                    <input
                      type="number"
                      min={540}
                      max={2160}
                      step={18}
                      disabled={isRendering}
                      value={exportWidth}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) {
                          setExportWidth(val);
                          setExportPreset('custom');
                        }
                      }}
                      onBlur={() => setExportWidth((w) => snapVerticalWidth(w))}
                      aria-label="Lebar video kustom"
                      className="w-20 px-2 py-1 rounded-md bg-[#101B2E] border border-white/15 text-xs font-mono text-slate-100 text-right"
                    />
                  </div>
                </div>

                {/* Frame Rate */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">Frame Rate</span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {exportFps === 30
                        ? 'Standar TikTok & Reels'
                        : exportFps === 60
                          ? 'Gerak ekstra halus'
                          : 'Asli film 24 FPS'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([24, 30, 60] as ExportFps[]).map((fpsVal) => (
                      <button
                        key={fpsVal}
                        type="button"
                        disabled={isRendering}
                        onClick={() => {
                          setExportFps(fpsVal);
                          setExportPreset('custom');
                        }}
                        className={`py-1.5 rounded-md text-xs font-semibold border cursor-pointer disabled:opacity-60 ${
                          exportFps === fpsVal
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : 'bg-[#101B2E] border-white/10 text-slate-300 hover:text-white'
                        }`}
                      >
                        {fpsVal} FPS
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bitrate Video, Audio & Preset x264 */}
              <div className="space-y-3.5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">
                      Bitrate Video (H.264)
                    </span>
                    <span className="font-mono text-amber-300 font-semibold">
                      {videoBitrateMbps} Mbps
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[4, 6, 8, 12].map((mbps) => (
                      <button
                        key={mbps}
                        type="button"
                        disabled={isRendering}
                        onClick={() => {
                          setVideoBitrateMbps(mbps);
                          setExportPreset('custom');
                        }}
                        className={`py-1.5 rounded-md text-xs font-semibold border cursor-pointer disabled:opacity-60 ${
                          videoBitrateMbps === mbps
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : 'bg-[#101B2E] border-white/10 text-slate-300 hover:text-white'
                        }`}
                      >
                        {mbps} Mbps
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <input
                      type="range"
                      min={2}
                      max={25}
                      step={0.5}
                      disabled={isRendering}
                      value={videoBitrateMbps}
                      onChange={(e) => {
                        setVideoBitrateMbps(Number(e.target.value));
                        setExportPreset('custom');
                      }}
                      className="flex-1 accent-amber-400"
                    />
                    <input
                      type="number"
                      min={1.5}
                      max={30}
                      step={0.5}
                      disabled={isRendering}
                      value={videoBitrateMbps}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        if (Number.isFinite(v)) {
                          setVideoBitrateMbps(Math.max(1.5, Math.min(30, v)));
                          setExportPreset('custom');
                        }
                      }}
                      aria-label="Bitrate video kustom Mbps"
                      className="w-20 px-2 py-1 rounded-md bg-[#101B2E] border border-white/15 text-xs font-mono text-slate-100 text-right"
                    />
                  </div>
                </div>

                {/* Audio Bitrate & Kecepatan Encode */}
                <div className="grid grid-cols-2 gap-2.5">
                  <label className="space-y-1 text-xs">
                    <span className="font-semibold text-slate-200 block">
                      Audio AAC
                    </span>
                    <select
                      disabled={isRendering}
                      value={audioBitrateKbps}
                      onChange={(e) => {
                        setAudioBitrateKbps(Number(e.target.value) as AudioBitrateKbps);
                        setExportPreset('custom');
                      }}
                      className="w-full px-2.5 py-1.5 rounded-md bg-[#101B2E] border border-white/15 text-xs font-mono text-slate-100"
                    >
                      <option value={128}>128 kbps</option>
                      <option value={192}>192 kbps (Reels/TikTok)</option>
                      <option value={256}>256 kbps</option>
                      <option value={320}>320 kbps</option>
                    </select>
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="font-semibold text-slate-200 block">
                      Kompresi x264
                    </span>
                    <select
                      disabled={isRendering}
                      value={x264Preset}
                      onChange={(e) => {
                        setX264Preset(e.target.value as X264Preset);
                        setExportPreset('custom');
                      }}
                      className="w-full px-2.5 py-1.5 rounded-md bg-[#101B2E] border border-white/15 text-xs font-mono text-slate-100"
                    >
                      <option value="veryfast">Veryfast (Cepat)</option>
                      <option value="fast">Fast (Seimbang)</option>
                      <option value="medium">Medium (Tajam)</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Ringkasan Spesifikasi & Estimasi Ukuran File */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-white/10 text-xs">
            <span className="text-slate-300">
              {exportWidth >= 1080 && videoBitrateMbps >= 6 && videoBitrateMbps <= 14
                ? 'Cocok untuk TikTok & Reels: lolos re-kompresi dengan teks dan tepi 3D tetap tajam.'
                : videoBitrateMbps < 4
                  ? 'Bitrate rendah cocok untuk pratinjau cepat; gunakan 6–10 Mbps untuk upload final TikTok/Reels.'
                  : 'Bitrate tinggi menjaga detail maksimum saat diarsipkan atau diunggah ke TikTok/Reels.'}
            </span>
            <span className="font-mono text-sky-400 shrink-0">
              Estimasi: ~{estimatedSizeMb.toFixed(1)} MB
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportMp4}
              disabled={isRendering}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isRendering ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isRendering
                ? 'Merender MP4...'
                : `Render MP4 (${exportWidth}×${exportHeight} · ${videoBitrateMbps}M)`}
            </button>

            {isRendering && activeJobId && (
              <button
                type="button"
                onClick={handleCancelRender}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-red-400/40 text-xs font-semibold text-red-300 hover:bg-red-500/15 transition-colors cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                Batalkan Render
              </button>
            )}

            {downloadUrl && (
              <a
                href={downloadUrl}
                download={renderedMeta?.filename}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Simpan File MP4
                {renderedMeta ? ` (${renderedMeta.sizeMb} MB)` : ''}
              </a>
            )}
          </div>

          {renderedMeta && !isRendering && (
            <div className="text-xs font-mono text-emerald-300">
              Siap diunduh: {renderedMeta.filename} · {renderedMeta.spec} · {renderedMeta.sizeMb} MB
            </div>
          )}

          {isRendering && (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs text-slate-300 font-mono tabular-nums">
                <span>{renderStage}</span>
                <span>{Math.round(renderProgress * 100)}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#09111E] overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-300"
                  style={{ width: `${Math.max(3, Math.round(renderProgress * 100))}%` }}
                />
              </div>
            </div>
          )}
        </section>

        {/* Galeri 6 Adegan 3D Sinematik */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100">
              Aset Adegan 3D (6 Scene 9:16)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Adegan 3D bergaya miniatur clay dengan karakter 3D yang mengikuti foto referensi Anda. Digunakan bersama gerak kamera, radar scan, hujan, koin berputar, dan papan interaktif di dalam video.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SCENE_3D_ASSETS.map((scene) => (
              <div
                key={scene.id}
                className="bg-[#09111E] border border-white/10 rounded-lg p-3 flex flex-col gap-2.5"
              >
                <div className="aspect-[9/16] w-full rounded-md bg-slate-900 border border-white/5 overflow-hidden">
                  <img
                    src={scene.src}
                    alt={scene.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-100 truncate">
                    {scene.label}
                  </p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {scene.desc}
                  </p>
                </div>
                <a
                  href={scene.src}
                  download={scene.filename}
                  className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-medium text-amber-300 hover:bg-amber-400/15 hover:border-amber-400/40 transition-colors"
                >
                  <Download className="w-3 h-3" />
                  Unduh JPG
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Paket Aset Karakter (PNG Transparan Siap Pakai) */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Aset Karakter 3D PNG Transparan (6 Pose)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Sprite potongan bersih untuk dipakai ulang di proyek video berikutnya (CapCut, After Effects, atau Remotion).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CHARACTER_ASSETS.map((asset) => (
              <div
                key={asset.id}
                className="bg-[#09111E] border border-white/10 rounded-lg p-3 flex flex-col gap-2.5"
              >
                <div className="h-36 w-full rounded-md bg-slate-900/90 border border-white/5 flex items-end justify-center p-2 overflow-hidden">
                  <img
                    src={asset.src}
                    alt={`${asset.label} — ${asset.mood}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-100 truncate">
                    {asset.label}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {asset.mood}
                  </p>
                </div>
                <a
                  href={asset.src}
                  download={asset.filename}
                  className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-medium text-sky-300 hover:bg-sky-500/15 hover:border-sky-400/40 transition-colors"
                >
                  <Download className="w-3 h-3" />
                  Unduh PNG
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Akses Unduh File Skill & Referensi */}
        <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                File Skill &amp; Referensi (dunia-ngonten-satire-3d)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Berisi panduan lengkap termasuk pembaruan analisis gerak, balon dialog, overlay, dan ritme audio dari referensi @prompters.id.
              </p>
            </div>
            <a
              href="/assets/skills/skill-dunia-ngonten-satire-3d.zip"
              download="skill-dunia-ngonten-satire-3d.zip"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh Semua (.ZIP)
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              {
                name: 'SKILL.md',
                desc: 'Panduan utama & checklist lengkap',
                href: '/assets/skills/dunia-ngonten-satire-3d/SKILL.md',
                size: '12 KB',
              },
              {
                name: 'pola-gerak-dan-visual-prompters.md',
                desc: 'Analisis gerak kontinu & overlay @prompters.id',
                href: '/assets/skills/dunia-ngonten-satire-3d/references/pola-gerak-dan-visual-prompters.md',
                size: '7 KB',
              },
              {
                name: 'alur-pacing-kamera-audio.md',
                desc: 'Pacing kamera, transisi & standar loudness',
                href: '/assets/skills/dunia-ngonten-satire-3d/references/alur-pacing-kamera-audio.md',
                size: '6 KB',
              },
              {
                name: 'formula-naskah-satir.md',
                desc: 'Rumus cerita Escalating & Contrast Loop',
                href: '/assets/skills/dunia-ngonten-satire-3d/references/formula-naskah-satir.md',
                size: '6 KB',
              },
              {
                name: 'spesifikasi-gaya-3d-clay.md',
                desc: 'Gaya visual 3D clay & spesifikasi overlay',
                href: '/assets/skills/dunia-ngonten-satire-3d/references/spesifikasi-gaya-3d-clay.md',
                size: '8 KB',
              },
            ].map((file) => (
              <a
                key={file.name}
                href={file.href}
                download={file.name}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-white/10 hover:border-sky-400/45 hover:bg-sky-500/10 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-4 h-4 text-sky-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-100 truncate">
                      {file.name}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {file.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-sky-300 shrink-0">
                  <span>{file.size}</span>
                  <Download className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
