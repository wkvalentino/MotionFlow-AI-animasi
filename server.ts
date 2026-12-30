import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_VOICES = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'] as const;
type AllowedVoice = (typeof ALLOWED_VOICES)[number];

const ALLOWED_COMPOSITIONS = [
  'DasarPemrograman',
  'LokaTechExplainer',
] as const;
type AllowedComposition = (typeof ALLOWED_COMPOSITIONS)[number];

const MIME_TO_EXT: Record<string, string> = {
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/wave': 'wav',
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/ogg': 'ogg',
  'audio/webm': 'webm',
  'audio/mp4': 'm4a',
  'audio/aac': 'm4a',
};

const RENDER_OUT_DIR = path.join(os.tmpdir(), 'motionforge-renders');
const TEMP_ASSET_DIR = path.join(os.tmpdir(), 'motionforge-assets');
const PERSIST_UPLOAD_DIR = path.join(process.cwd(), '.uploads');
const EP13_META_FILE = path.join(PERSIST_UPLOAD_DIR, 'ep13-plot-twist.json');
fs.mkdirSync(RENDER_OUT_DIR, { recursive: true });
fs.mkdirSync(TEMP_ASSET_DIR, { recursive: true });
fs.mkdirSync(PERSIST_UPLOAD_DIR, { recursive: true });

type RenderJob = {
  id: string;
  compositionId: AllowedComposition;
  status: 'bundling' | 'rendering' | 'done' | 'error';
  progress: number;
  renderedFrames: number;
  totalFrames: number;
  stageLabel: string;
  outputPath: string;
  downloadFilename: string;
  error?: string;
  createdAt: number;
  lastProgressAt: number;
  renderStartedAt?: number;
  cancel?: () => void;
};

const RENDER_STALE_TIMEOUT_MS = 5 * 60 * 1000;
const RENDER_CONCURRENCY = Math.max(1, Math.min(2, Math.floor(os.cpus().length / 2)));

const renderJobs = new Map<string, RenderJob>();
let activeRenderJobId: string | null = null;
let cachedBundlePromise: Promise<string> | null = null;
let activeBundleProgressHandler: ((progress: number) => void) | null = null;

function cleanupOldFiles(dir: string, maxAgeMs: number) {
  try {
    const now = Date.now();
    for (const entry of fs.readdirSync(dir)) {
      const fullPath = path.join(dir, entry);
      const stat = fs.statSync(fullPath);
      if (now - stat.mtimeMs > maxAgeMs) {
        fs.rmSync(fullPath, { force: true });
      }
    }
  } catch {
    // Abaikan error pembersihan sementara
  }
}

function expireJobIfStale(job: RenderJob): boolean {
  if (
    (job.status === 'bundling' || job.status === 'rendering') &&
    Date.now() - job.lastProgressAt > RENDER_STALE_TIMEOUT_MS
  ) {
    try {
      job.cancel?.();
    } catch {
      // Abaikan error pembatalan
    }
    job.cancel = undefined;
    job.status = 'error';
    job.error =
      'Proses render tidak merespons terlalu lama dan dihentikan otomatis. Coba preset TikTok HD (1080p 30fps) atau 720p Cepat.';
    job.stageLabel = 'Render terhenti otomatis (timeout).';
    if (activeRenderJobId === job.id) {
      activeRenderJobId = null;
    }
    return true;
  }
  return false;
}

async function getRemotionServeUrl(
  onProgress?: (progress: number) => void
): Promise<string> {
  if (onProgress) {
    activeBundleProgressHandler = onProgress;
  }
  if (!cachedBundlePromise) {
    cachedBundlePromise = (async () => {
      const { bundle } = await import('@remotion/bundler');
      const entryPoint = path.resolve(__dirname, 'src/remotion/index.ts');
      const publicDir = path.resolve(__dirname, 'public');
      return bundle({
        entryPoint,
        publicDir,
        onProgress: (p) => {
          activeBundleProgressHandler?.(p);
        },
      });
    })()
      .catch((err) => {
        cachedBundlePromise = null;
        throw err;
      })
      .finally(() => {
        activeBundleProgressHandler = null;
      });
  }
  return cachedBundlePromise;
}

const geminiApiKey = process.env.GEMINI_API_KEY;
const ttsAi =
  geminiApiKey && geminiApiKey !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: geminiApiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

function prepareExpressiveIndonesianTtsText(rawText: string): string {
  return rawText
    .trim()
    .replace(/\bPRD\.md\b/gi, 'PRD dot md')
    .replace(/#\s*(\d+)/g, '$1')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s*(\.{3}|…)\s*/g, ', ')
    .replace(/(\d+)\s*[×xX]\b/g, '$1 kali')
    .replace(/\s*×\s*/g, ' bareng ')
    .replace(/\s*&\s*/g, ' dan ')
    .replace(/(\d+(?:[.,]\d+)?)\s*%/g, '$1 persen')
    .replace(/\bs\/d\b|\bs\.d\./gi, 'sampai')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.post('/api/dubbing', express.json({ limit: '2mb' }), async (req, res) => {
    if (!ttsAi) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY belum terpasang di Settings > Secrets. Anda tetap dapat memakai Mode Suara Browser sementara.',
      });
      return;
    }

    const body = req.body as {
      text?: unknown;
      voiceName?: unknown;
      style?: unknown;
      expressive?: unknown;
    };

    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Teks transkrip untuk dubbing tidak boleh kosong.' });
      return;
    }
    if (rawText.length > 1200) {
      res.status(400).json({ error: 'Teks transkrip terlalu panjang (maksimal 1200 karakter per babak).' });
      return;
    }

    const spokenText = prepareExpressiveIndonesianTtsText(rawText);

    const requestedVoice = typeof body.voiceName === 'string' ? body.voiceName : 'Puck';
    const voiceName: AllowedVoice = (ALLOWED_VOICES as readonly string[]).includes(requestedVoice)
      ? (requestedVoice as AllowedVoice)
      : 'Puck';

    const style =
      typeof body.style === 'string' && body.style.trim()
        ? body.style.trim()
        : 'Upbeat, energetic, charismatic Indonesian male tech creator speaking enthusiastically to young learners on Reels/TikTok. Punchy dynamic rhythm, lively smile in the voice, crisp emphasis on key benefits like 100% gratis and 20 SKS, never stiff or monotone';
    const preferExpressive = body.expressive !== false;

    const requestSpeech = async (model: string) =>
      ttsAi.interactions.create({
        model,
        input: [
          {
            type: 'text',
            text: spokenText,
            annotations: [
              {
                type: 'speech_metadata',
                style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              voice: voiceName,
            },
          ],
        },
        store: false,
      });

    try {
      const primaryModel = preferExpressive ? 'gemini-3.8-flash-tts' : 'gemini-3.8-flash-lite-tts';
      const fallbackModel = preferExpressive ? 'gemini-3.8-flash-lite-tts' : 'gemini-3.8-flash-tts';
      let interaction;
      try {
        interaction = await requestSpeech(primaryModel);
      } catch (primaryErr: unknown) {
        const primaryMsg = primaryErr instanceof Error ? primaryErr.message : '';
        if (primaryMsg.includes('429') || primaryMsg.includes('RESOURCE_EXHAUSTED')) {
          interaction = await requestSpeech(fallbackModel);
        } else {
          throw primaryErr;
        }
      }

      const base64Audio = interaction.output_audio?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'Model TTS tidak mengembalikan data audio. Silakan coba lagi.',
        });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voiceName,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal membuat audio dubbing.';
      const status =
        msg.includes('403') || msg.includes('PERMISSION_DENIED')
          ? 403
          : msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      res.status(status).json({ error: msg });
    }
  });

  // Upload aset audio sementara (untuk file lokal / hasil AI TTS blob yang akan dirender ke MP4)
  app.post('/api/render-assets', express.json({ limit: '50mb' }), (req, res) => {
    cleanupOldFiles(TEMP_ASSET_DIR, 30 * 60 * 1000);
    const body = req.body as { base64?: unknown; mimeType?: unknown };
    const rawBase64 = typeof body.base64 === 'string' ? body.base64 : '';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.split(';')[0].trim().toLowerCase() : 'audio/wav';
    const ext = MIME_TO_EXT[mimeType] || 'wav';

    const cleanBase64 = rawBase64.includes(',') ? rawBase64.split(',')[1] : rawBase64;
    if (!cleanBase64) {
      res.status(400).json({ error: 'Data audio tidak valid.' });
      return;
    }

    const buffer = Buffer.from(cleanBase64, 'base64');
    const filename = `${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(TEMP_ASSET_DIR, filename), buffer);
    res.json({ url: `http://127.0.0.1:${port}/api/render-assets/${filename}` });
  });

  app.get('/api/render-assets/:filename', (req, res) => {
    const filename = req.params.filename;
    if (!/^[a-zA-Z0-9_-]+\.(wav|mp3|ogg|webm|m4a)$/.test(filename)) {
      res.status(400).json({ error: 'Nama file tidak valid.' });
      return;
    }
    const target = path.join(TEMP_ASSET_DIR, filename);
    if (!fs.existsSync(target)) {
      res.status(404).json({ error: 'File audio sementara tidak ditemukan.' });
      return;
    }
    res.sendFile(target);
  });

  // Penyimpanan persisten audio plot twist Episode 13 agar tidak hilang saat refresh/restart
  const readEp13AudioMeta = () => {
    try {
      if (!fs.existsSync(EP13_META_FILE)) return null;
      const meta = JSON.parse(fs.readFileSync(EP13_META_FILE, 'utf8')) as {
        fileName?: string;
        mimeType?: string;
        ext?: string;
        updatedAt?: number;
      };
      if (!meta.ext || !/^(wav|mp3|ogg|webm|m4a)$/.test(meta.ext)) return null;
      const audioPath = path.join(PERSIST_UPLOAD_DIR, `ep13-plot-twist.${meta.ext}`);
      if (!fs.existsSync(audioPath)) return null;
      return { ...meta, ext: meta.ext, audioPath };
    } catch {
      return null;
    }
  };

  app.get('/api/ep13-plot-twist-audio', (_req, res) => {
    const meta = readEp13AudioMeta();
    if (!meta) {
      res.json({ exists: false });
      return;
    }
    res.json({
      exists: true,
      url: `/api/ep13-plot-twist-audio/file?v=${meta.updatedAt || Date.now()}`,
      fileName: meta.fileName || `audio.${meta.ext}`,
      mimeType: meta.mimeType || 'audio/mpeg',
    });
  });

  app.get('/api/ep13-plot-twist-audio/file', (_req, res) => {
    const meta = readEp13AudioMeta();
    if (!meta) {
      res.status(404).json({ error: 'Audio plot twist belum diunggah.' });
      return;
    }
    if (meta.mimeType) res.setHeader('Content-Type', meta.mimeType);
    res.sendFile(meta.audioPath);
  });

  app.post('/api/ep13-plot-twist-audio', express.json({ limit: '50mb' }), (req, res) => {
    try {
      const body = req.body as { base64?: unknown; mimeType?: unknown; fileName?: unknown };
      const rawBase64 = typeof body.base64 === 'string' ? body.base64 : '';
      const mimeType =
        typeof body.mimeType === 'string'
          ? body.mimeType.split(';')[0].trim().toLowerCase()
          : 'audio/mpeg';
      const ext = MIME_TO_EXT[mimeType] || 'mp3';
      const cleanBase64 = rawBase64.includes(',') ? rawBase64.split(',')[1] : rawBase64;
      if (!cleanBase64) {
        res.status(400).json({ error: 'Data audio tidak valid.' });
        return;
      }
      const safeName =
        typeof body.fileName === 'string' && body.fileName.trim()
          ? path.basename(body.fileName.trim()).slice(0, 140)
          : `plot-twist.${ext}`;

      for (const oldExt of ['wav', 'mp3', 'ogg', 'webm', 'm4a']) {
        const oldPath = path.join(PERSIST_UPLOAD_DIR, `ep13-plot-twist.${oldExt}`);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }

      const buffer = Buffer.from(cleanBase64, 'base64');
      fs.writeFileSync(path.join(PERSIST_UPLOAD_DIR, `ep13-plot-twist.${ext}`), buffer);
      const updatedAt = Date.now();
      fs.writeFileSync(
        EP13_META_FILE,
        JSON.stringify({ fileName: safeName, mimeType, ext, updatedAt }),
        'utf8'
      );
      res.json({
        exists: true,
        url: `/api/ep13-plot-twist-audio/file?v=${updatedAt}`,
        fileName: safeName,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan audio plot twist.';
      res.status(500).json({ error: msg });
    }
  });

  app.delete('/api/ep13-plot-twist-audio', (_req, res) => {
    for (const oldExt of ['wav', 'mp3', 'ogg', 'webm', 'm4a']) {
      const oldPath = path.join(PERSIST_UPLOAD_DIR, `ep13-plot-twist.${oldExt}`);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    if (fs.existsSync(EP13_META_FILE)) fs.unlinkSync(EP13_META_FILE);
    res.json({ deleted: true });
  });

  // Persistensi kunci episode animasi yang sudah selesai
  const EPISODE_LOCKS_FILE = path.join(PERSIST_UPLOAD_DIR, 'episode-locks.json');
  const readEpisodeLocks = (): string[] => {
    try {
      if (!fs.existsSync(EPISODE_LOCKS_FILE)) return [];
      const parsed = JSON.parse(fs.readFileSync(EPISODE_LOCKS_FILE, 'utf8')) as {
        lockedIds?: unknown;
      };
      if (!Array.isArray(parsed.lockedIds)) return [];
      return parsed.lockedIds
        .filter((id): id is string => typeof id === 'string' && /^[a-z0-9-]+$/i.test(id))
        .slice(0, 64);
    } catch {
      return [];
    }
  };

  app.get('/api/episode-locks', (_req, res) => {
    res.json({ lockedIds: readEpisodeLocks() });
  });

  app.post('/api/episode-locks', express.json({ limit: '64kb' }), (req, res) => {
    try {
      const body = req.body as { lockedIds?: unknown };
      if (!Array.isArray(body.lockedIds)) {
        res.status(400).json({ error: 'Daftar lockedIds tidak valid.' });
        return;
      }
      const unique = Array.from(
        new Set(
          body.lockedIds.filter(
            (id): id is string => typeof id === 'string' && /^[a-z0-9-]+$/i.test(id)
          )
        )
      ).slice(0, 64);
      fs.writeFileSync(
        EPISODE_LOCKS_FILE,
        JSON.stringify({ lockedIds: unique, updatedAt: Date.now() }, null, 2),
        'utf8'
      );
      res.json({ lockedIds: unique });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan status kunci episode.';
      res.status(500).json({ error: msg });
    }
  });

  // Mulai pekerjaan render video MP4 di server
  app.post('/api/render-video', express.json({ limit: '5mb' }), (req, res) => {
    cleanupOldFiles(RENDER_OUT_DIR, 30 * 60 * 1000);

    if (activeRenderJobId) {
      const current = renderJobs.get(activeRenderJobId);
      if (current && !expireJobIfStale(current) && (current.status === 'bundling' || current.status === 'rendering')) {
        res.status(409).json({
          error: 'Proses render video lain sedang berjalan. Tunggu hingga selesai atau batalkan dulu.',
          jobId: activeRenderJobId,
          downloadFilename: current.downloadFilename,
        });
        return;
      }
      activeRenderJobId = null;
    }

    const body = req.body as {
      compositionId?: unknown;
      inputProps?: unknown;
      quality?: unknown;
    };

    const compId = typeof body.compositionId === 'string' ? body.compositionId : '';
    if (!(ALLOWED_COMPOSITIONS as readonly string[]).includes(compId)) {
      res.status(400).json({ error: 'Komposisi video tidak dikenali.' });
      return;
    }

    const compositionId = compId as AllowedComposition;
    const qualityMode =
      body.quality === 'hd' ? 'hd' : body.quality === 'tiktok' ? 'tiktok' : 'fast';
    const isFast = qualityMode === 'fast';
    const targetFps = qualityMode === 'hd' ? 60 : 30;
    const scale = isFast ? 2 / 3 : 1;
    const qualitySuffix =
      qualityMode === 'hd'
        ? '1080p-60fps'
        : qualityMode === 'tiktok'
          ? '1080p-30fps'
          : '720p-30fps';

    const rawProps: Record<string, unknown> =
      body.inputProps && typeof body.inputProps === 'object' && !Array.isArray(body.inputProps)
        ? { ...(body.inputProps as Record<string, unknown>), exportFps: targetFps }
        : { exportFps: targetFps };
    if (typeof rawProps.plotTwistAudioUrl === 'string' && rawProps.plotTwistAudioUrl.startsWith('/api/')) {
      rawProps.plotTwistAudioUrl = `http://127.0.0.1:${port}${rawProps.plotTwistAudioUrl}`;
    }

    const jobId = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    const outputPath = path.join(RENDER_OUT_DIR, `${jobId}.mp4`);
    const presetSlug =
      rawProps.storyPreset === 'ai-camp-dbs'
        ? 'animasi-ai-camp-dbs'
        : rawProps.storyPreset === 'ai-dicoding'
          ? 'animasi-ai-dicoding'
          : rawProps.storyPreset === 'ai-hallucination'
            ? 'animasi-halusinasi-ai'
            : rawProps.storyPreset === 'ai-study-modes'
              ? 'animasi-4-mode-ai-belajar'
              : rawProps.storyPreset === 'ai-rtf-prompt'
                ? 'animasi-rumus-prompt-rtf'
                : rawProps.storyPreset === 'ai-vibe-coding'
                  ? 'animasi-vibe-coding-prd'
                  : rawProps.storyPreset === 'ai-research-tools'
                    ? 'animasi-3-ai-cari-jurnal'
                    : rawProps.storyPreset === 'editor-vs-agent'
                      ? 'animasi-editor-jadul-vs-ai-agent'
                      : rawProps.storyPreset === 'git-commit-ep13'
                        ? 'ep13-3-kesalahan-commit'
                        : rawProps.storyPreset === 'ai-camp-mahasiswa'
                          ? 'animasi-ai-camp-mahasiswa'
                          : 'animasi-dasar-pemrograman';
    const downloadFilename =
      compositionId === 'DasarPemrograman'
        ? `${presetSlug}-${qualitySuffix}.mp4`
        : `animasi-loka-tech-${qualitySuffix}.mp4`;

    const now = Date.now();
    const job: RenderJob = {
      id: jobId,
      compositionId,
      status: 'bundling',
      progress: 0.02,
      renderedFrames: 0,
      totalFrames: 0,
      stageLabel: 'Memastikan browser render siap...',
      outputPath,
      downloadFilename,
      createdAt: now,
      lastProgressAt: now,
    };

    renderJobs.set(jobId, job);
    activeRenderJobId = jobId;

    void (async () => {
      let lastUpdateLogMs = 0;
      const touchJob = () => {
        job.lastProgressAt = Date.now();
      };
      const isStopped = () => job.status === 'error';

      try {
        const [{ ensureBrowser, makeCancelSignal, renderMedia, selectComposition }] =
          await Promise.all([import('@remotion/renderer')]);

        const { cancelSignal, cancel } = makeCancelSignal();
        job.cancel = cancel;

        await ensureBrowser();
        if (isStopped()) return;
        touchJob();
        job.stageLabel = 'Membundle komposisi Remotion...';
        job.progress = 0.04;

        const serveUrl = await getRemotionServeUrl((bundlePct) => {
          if (job.status !== 'bundling') return;
          touchJob();
          const safePct = Math.max(0, Math.min(100, Math.round(bundlePct)));
          job.progress = 0.04 + (safePct / 100) * 0.04;
          job.stageLabel = `Membundle komposisi Remotion (${safePct}%)...`;
        });
        if (isStopped()) return;

        touchJob();
        job.stageLabel = 'Menghitung komposisi & durasi video...';
        job.progress = 0.08;

        const composition = await selectComposition({
          serveUrl,
          id: compositionId,
          inputProps: rawProps,
          timeoutInMilliseconds: 60000,
        });
        if (isStopped()) return;

        touchJob();
        job.status = 'rendering';
        job.totalFrames = composition.durationInFrames;
        job.renderStartedAt = Date.now();
        job.stageLabel = `Merender 0 / ${composition.durationInFrames} frame (${qualitySuffix}, ${RENDER_CONCURRENCY} worker)...`;

        await renderMedia({
          composition,
          serveUrl,
          codec: 'h264',
          x264Preset: 'veryfast',
          imageFormat: 'jpeg',
          jpegQuality: isFast ? 78 : 84,
          outputLocation: outputPath,
          inputProps: rawProps,
          scale,
          concurrency: RENDER_CONCURRENCY,
          timeoutInMilliseconds: 60000,
          cancelSignal,
          onProgress: ({ progress, renderedFrames, encodedFrames, stitchStage }) => {
            if (isStopped()) return;
            touchJob();
            const pct = Math.min(0.99, Math.max(0.08, 0.08 + progress * 0.91));
            job.progress = pct;
            job.renderedFrames = renderedFrames;
            if (stitchStage === 'muxing') {
              job.stageLabel = 'Menggabungkan video & track audio ke MP4...';
            } else {
              let etaText = '';
              if (job.renderStartedAt && renderedFrames >= 15 && renderedFrames < composition.durationInFrames) {
                const elapsedSec = (Date.now() - job.renderStartedAt) / 1000;
                const fpsRate = renderedFrames / Math.max(0.5, elapsedSec);
                const remSec = Math.max(
                  1,
                  Math.round((composition.durationInFrames - renderedFrames) / Math.max(0.2, fpsRate))
                );
                const mins = Math.floor(remSec / 60);
                const secs = remSec % 60;
                etaText = mins > 0 ? ` · ~${mins}m ${secs}d lagi` : ` · ~${secs}d lagi`;
              }
              job.stageLabel = `Merender ${renderedFrames} / ${composition.durationInFrames} frame (encode ${encodedFrames}${etaText})...`;
            }

            const nowMs = Date.now();
            if (nowMs - lastUpdateLogMs > 15000) {
              lastUpdateLogMs = nowMs;
              console.log(
                `[render ${jobId}] ${Math.round(pct * 100)}% (${renderedFrames}/${composition.durationInFrames}, ${stitchStage})`
              );
            }
          },
        });

        if (isStopped()) return;
        touchJob();
        job.status = 'done';
        job.progress = 1;
        job.renderedFrames = composition.durationInFrames;
        job.stageLabel = 'Video MP4 siap disimpan!';
        console.log(`[render ${jobId}] done -> ${downloadFilename}`);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Gagal merender video MP4.';
        const wasCancelled = msg.toLowerCase().includes('cancel');
        job.status = 'error';
        job.error = wasCancelled ? 'Render dibatalkan.' : msg;
        job.stageLabel = wasCancelled ? 'Render dibatalkan.' : 'Proses render gagal.';
        console.error(`[render ${jobId}] failed:`, msg);
      } finally {
        job.cancel = undefined;
        if (activeRenderJobId === jobId) {
          activeRenderJobId = null;
        }
      }
    })();

    res.status(202).json({ jobId, downloadFilename });
  });

  app.get('/api/render-video/active', (_req, res) => {
    if (!activeRenderJobId) {
      res.json({ job: null });
      return;
    }
    const job = renderJobs.get(activeRenderJobId);
    if (!job || expireJobIfStale(job) || (job.status !== 'bundling' && job.status !== 'rendering')) {
      activeRenderJobId = null;
      res.json({ job: null });
      return;
    }
    res.json({
      job: {
        id: job.id,
        status: job.status,
        progress: job.progress,
        renderedFrames: job.renderedFrames,
        totalFrames: job.totalFrames,
        stageLabel: job.stageLabel,
        downloadFilename: job.downloadFilename,
        error: job.error,
      },
    });
  });

  app.post('/api/render-video/:jobId/cancel', (req, res) => {
    const jobId = req.params.jobId;
    if (!/^[a-zA-Z0-9_-]+$/.test(jobId)) {
      res.status(400).json({ error: 'ID render tidak valid.' });
      return;
    }
    const job = renderJobs.get(jobId);
    if (!job) {
      res.status(404).json({ error: 'Pekerjaan render tidak ditemukan.' });
      return;
    }
    if (job.status === 'bundling' || job.status === 'rendering') {
      job.status = 'error';
      job.error = 'Render dibatalkan.';
      job.stageLabel = 'Render dibatalkan.';
      job.cancel?.();
      job.cancel = undefined;
      if (activeRenderJobId === jobId) {
        activeRenderJobId = null;
      }
    }
    res.json({ ok: true });
  });

  app.get('/api/render-video/:jobId', (req, res) => {
    const jobId = req.params.jobId;
    if (!/^[a-zA-Z0-9_-]+$/.test(jobId)) {
      res.status(400).json({ error: 'ID render tidak valid.' });
      return;
    }
    const job = renderJobs.get(jobId);
    if (!job) {
      res.status(404).json({ error: 'Pekerjaan render tidak ditemukan.' });
      return;
    }
    expireJobIfStale(job);
    res.json({
      id: job.id,
      status: job.status,
      progress: job.progress,
      renderedFrames: job.renderedFrames,
      totalFrames: job.totalFrames,
      stageLabel: job.stageLabel,
      downloadFilename: job.downloadFilename,
      error: job.error,
    });
  });

  app.get('/api/render-video/:jobId/download', (req, res) => {
    const jobId = req.params.jobId;
    if (!/^[a-zA-Z0-9_-]+$/.test(jobId)) {
      res.status(400).json({ error: 'ID render tidak valid.' });
      return;
    }
    const job = renderJobs.get(jobId);
    if (!job || job.status !== 'done' || !fs.existsSync(job.outputPath)) {
      res.status(404).json({ error: 'File MP4 belum tersedia.' });
      return;
    }
    res.download(job.outputPath, job.downloadFilename);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`MotionForge server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
