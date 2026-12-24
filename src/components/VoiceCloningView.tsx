import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Download,
  Film,
  Mic,
  Pause,
  Pencil,
  Play,
  Sliders,
  Square,
  Trash2,
  Upload,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import {
  ClonedVoiceProfile,
  StoredVoiceSample,
  deleteVoiceSample,
  extractAudioPeaks,
  formatBytes,
  formatDuration,
  listVoiceSamples,
  saveVoiceSample,
} from '../utils/voiceSampleStorage';
import { useToast } from './ToastProvider';

interface VoiceCloningViewProps {
  onUseInPreviewer?: (payload: { url: string; label: string }) => void;
}

const TELEPROMPTER_SCRIPTS = [
  {
    id: 'ai-dicoding',
    title: 'Naskah Waveno.ai — Prompt 4 Pilar',
    text: 'AI sekarang bisa bikin kode dalam hitungan detik. Tapi jujur... kamu beneran paham logikanya, atau cuma asal copy-paste? Pakai rumus prompt 4 pilar biar AI jadi co-pilot-mu!',
  },
  {
    id: 'dasar-prog',
    title: 'Naskah Dasar Pemrograman',
    text: 'Mau belajar ngoding tapi bingung mulai dari mana? Kuasai satu bahasa dulu, pahami satu framework, lalu langsung bangun proyek pertamamu.',
  },
];

const CLONE_STAGES = [
  {
    id: 'extract',
    label: 'Ekstraksi fitur akustik dan noise floor',
    minPct: 0,
    maxPct: 26,
  },
  {
    id: 'formant',
    label: 'Pemetaan pitch contour dan formant vokal',
    minPct: 26,
    maxPct: 58,
  },
  {
    id: 'timbre',
    label: 'Sintesis profil timbre suara lokal',
    minPct: 58,
    maxPct: 86,
  },
  {
    id: 'verify',
    label: 'Kalibrasi dan verifikasi output audio',
    minPct: 86,
    maxPct: 100,
  },
] as const;

type PresetMode = ClonedVoiceProfile['presetMode'];

const PRESET_MODES: {
  id: PresetMode;
  label: string;
  desc: string;
  rate: number;
  lowGainDb: number;
  highGainDb: number;
}[] = [
  {
    id: 'natural',
    label: 'Natural Asli',
    desc: 'Karakter vokal murni sesuai rekaman',
    rate: 1.0,
    lowGainDb: 0,
    highGainDb: 1,
  },
  {
    id: 'warm-studio',
    label: 'Studio Hangat',
    desc: 'Frekuensi rendah lebih penuh seperti mic kondensor',
    rate: 0.98,
    lowGainDb: 5,
    highGainDb: 2.5,
  },
  {
    id: 'energetic-creator',
    label: 'Creator Energik',
    desc: 'Lebih cerah dan sedikit lebih cepat untuk video pendek',
    rate: 1.05,
    lowGainDb: 1.5,
    highGainDb: 5.5,
  },
];

function getSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return '';
}

function getFileExtension(mimeType: string): string {
  if (mimeType.includes('wav')) return 'wav';
  if (mimeType.includes('mpeg') || mimeType.includes('mp3')) return 'mp3';
  if (mimeType.includes('mp4') || mimeType.includes('m4a')) return 'm4a';
  if (mimeType.includes('ogg')) return 'ogg';
  return 'webm';
}

export const VoiceCloningView: React.FC<VoiceCloningViewProps> = ({
  onUseInPreviewer,
}) => {
  const { toast } = useToast();

  // Sampel lokal (IndexedDB)
  const [samples, setSamples] = useState<StoredVoiceSample[]>([]);
  const [isLoadingSamples, setIsLoadingSamples] = useState(true);
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);

  // State rekaman mikrofon
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const [activePromptId, setActivePromptId] = useState(TELEPROMPTER_SCRIPTS[0].id);

  // State pemutaran sampel & hasil DSP
  const [playingSampleId, setPlayingSampleId] = useState<string | null>(null);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [isPlayingClonedPreview, setIsPlayingClonedPreview] = useState(false);

  // State edit nama
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  // State simulasi Clone Voice
  const [profileName, setProfileName] = useState('Suara Kreator Saya');
  const [presetMode, setPresetMode] = useState<PresetMode>('warm-studio');
  const [isCloning, setIsCloning] = useState(false);
  const [cloneProgress, setCloneProgress] = useState(0);

  // Refs untuk media & animasi
  const liveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cloneCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordStartTimeRef = useRef<number>(0);
  const recordTimerRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micAudioCtxRef = useRef<AudioContext | null>(null);
  const micRafRef = useRef<number | null>(null);
  const cloneTimerRef = useRef<number | null>(null);
  const cloneRafRef = useRef<number | null>(null);

  const playerAudioRef = useRef<HTMLAudioElement | null>(null);
  const playerObjectUrlRef = useRef<string | null>(null);
  const dspCtxRef = useRef<AudioContext | null>(null);
  const dspSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const selectedSample = useMemo(
    () => samples.find((s) => s.id === selectedSampleId) ?? samples[0] ?? null,
    [samples, selectedSampleId]
  );

  // Sinkronkan form profil saat berpindah sampel terpilih
  useEffect(() => {
    if (!selectedSample) return;
    if (selectedSample.clonedProfile) {
      setProfileName(selectedSample.clonedProfile.profileName);
      setPresetMode(selectedSample.clonedProfile.presetMode);
    } else {
      setProfileName(`${selectedSample.name} (Clone)`);
    }
  }, [selectedSample?.id]);

  // Muat sampel tersimpan dari IndexedDB saat komponen dipasang
  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const loaded = await listVoiceSamples();
        if (!active) return;
        setSamples(loaded);
        if (loaded.length > 0) {
          setSelectedSampleId(loaded[0].id);
        }
      } catch (err: unknown) {
        if (!active) return;
        toast.error(
          'Gagal Memuat Sampel Lokal',
          err instanceof Error
            ? err.message
            : 'Penyimpanan suara lokal tidak dapat diakses.'
        );
      } finally {
        if (active) setIsLoadingSamples(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [toast]);

  const stopAllPlayback = useCallback(() => {
    if (playerAudioRef.current) {
      const audio = playerAudioRef.current;
      playerAudioRef.current = null;
      try {
        audio.pause();
      } catch {
        // Abaikan jika sudah terjeda
      }
      audio.onended = null;
      audio.ontimeupdate = null;
    }
    if (playerObjectUrlRef.current) {
      URL.revokeObjectURL(playerObjectUrlRef.current);
      playerObjectUrlRef.current = null;
    }
    if (dspSourceRef.current) {
      try {
        dspSourceRef.current.stop();
      } catch {
        // Sumber sudah berhenti
      }
      dspSourceRef.current.disconnect();
      dspSourceRef.current = null;
    }
    if (dspCtxRef.current) {
      void dspCtxRef.current.close();
      dspCtxRef.current = null;
    }
    setPlayingSampleId(null);
    setPlaybackProgress(0);
    setIsPlayingClonedPreview(false);
  }, []);

  const stopMicResources = useCallback(() => {
    if (recordTimerRef.current) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (micRafRef.current) {
      window.cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (micAudioCtxRef.current) {
      void micAudioCtxRef.current.close();
      micAudioCtxRef.current = null;
    }
    analyserRef.current = null;
  }, []);

  // Bersihkan seluruh resource saat unmount
  useEffect(() => {
    return () => {
      stopAllPlayback();
      stopMicResources();
      if (cloneTimerRef.current) window.clearInterval(cloneTimerRef.current);
      if (cloneRafRef.current) window.cancelAnimationFrame(cloneRafRef.current);
    };
  }, [stopAllPlayback, stopMicResources]);

  // Gambar canvas waveform diam saat tidak merekam
  const drawIdleLiveCanvas = useCallback(() => {
    const canvas = liveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    const bars = 44;
    const gap = width / bars;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
    for (let i = 0; i < bars; i++) {
      const h = 8 + Math.sin(i * 0.45) * 4;
      ctx.fillRect(i * gap + gap * 0.25, height / 2 - h / 2, gap * 0.5, h);
    }
  }, []);

  useEffect(() => {
    if (!isRecording) {
      drawIdleLiveCanvas();
    }
  }, [isRecording, drawIdleLiveCanvas]);

  // Animasi waveform mikrofon langsung saat merekam
  useEffect(() => {
    if (!isRecording || !analyserRef.current) return;

    const canvas = liveCanvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const renderFrame = () => {
      if (!isRecording) return;
      analyser.getByteTimeDomainData(dataArray);

      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Garis tengah halus
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Gelombang suara real-time
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      const sliceWidth = width / dataArray.length;
      let x = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      if (!reducedMotion) {
        micRafRef.current = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      if (micRafRef.current) {
        window.cancelAnimationFrame(micRafRef.current);
        micRafRef.current = null;
      }
    };
  }, [isRecording]);

  // Animasi spektrum neural simulasi 'Clone Voice'
  useEffect(() => {
    const canvas = cloneCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let phase = 0;

    const drawNeuralCanvas = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Grid latar halus
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < width; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }

      const activeAmplitude = isCloning
        ? 0.68 + Math.sin(phase * 1.9) * 0.24
        : selectedSample?.clonedProfile
          ? 0.36
          : 0.14;

      const curves = [
        { color: '#38BDF8', freq: 0.028, speed: 0.09, amp: 28 * activeAmplitude },
        { color: '#FACC15', freq: 0.045, speed: -0.06, amp: 20 * activeAmplitude },
        { color: '#22C55E', freq: 0.019, speed: 0.045, amp: 34 * activeAmplitude },
      ];

      curves.forEach((curve, idx) => {
        ctx.strokeStyle = curve.color;
        ctx.globalAlpha = isCloning ? 0.9 : 0.45;
        ctx.lineWidth = isCloning ? 2.4 : 1.6;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 3) {
          const envelope = Math.sin((x / width) * Math.PI);
          const y =
            height / 2 +
            Math.sin(x * curve.freq + phase * (1 + idx * 0.35)) *
              curve.amp *
              envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      if (isCloning && !reducedMotion) {
        phase += 0.14;
        cloneRafRef.current = window.requestAnimationFrame(drawNeuralCanvas);
      }
    };

    drawNeuralCanvas();
    return () => {
      if (cloneRafRef.current) {
        window.cancelAnimationFrame(cloneRafRef.current);
        cloneRafRef.current = null;
      }
    };
  }, [isCloning, cloneProgress, selectedSample]);

  const persistAudioBlob = async (
    blob: Blob,
    customName?: string,
    fallbackDurationSec = 0
  ) => {
    try {
      const extracted = await extractAudioPeaks(blob, 48).catch(() => ({
        peaks: Array.from({ length: 48 }, () => 0.35),
        durationSec: fallbackDurationSec,
      }));
      const duration =
        extracted.durationSec > 0 ? extracted.durationSec : fallbackDurationSec;
      const nextIndex = samples.length + 1;
      const newSample: StoredVoiceSample = {
        id: `voice-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: customName || `Rekaman Suara #${nextIndex}`,
        createdAt: new Date().toISOString(),
        durationSec: duration,
        mimeType: blob.type || 'audio/webm',
        sizeBytes: blob.size,
        peaks: extracted.peaks,
        blob,
      };
      await saveVoiceSample(newSample);
      setSamples((prev) => [newSample, ...prev]);
      setSelectedSampleId(newSample.id);
      toast.success(
        'Sampel Suara Tersimpan Lokal',
        `"${newSample.name}" (${formatDuration(duration)}) disimpan di browser Anda.`
      );
    } catch (err: unknown) {
      toast.error(
        'Gagal Menyimpan Rekaman',
        err instanceof Error
          ? err.message
          : 'Tidak dapat menyimpan sampel suara ke penyimpanan lokal.'
      );
    }
  };

  const handleStartRecording = async () => {
    setMicError(null);
    stopAllPlayback();

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      const msg =
        'Browser Anda tidak mendukung akses mikrofon. Gunakan fitur unggah file audio di bawah.';
      setMicError(msg);
      toast.error('Mikrofon Tidak Didukung', msg);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const audioCtx = new AudioCtx();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 1024;
        source.connect(analyser);
        micAudioCtxRef.current = audioCtx;
        analyserRef.current = analyser;
      }

      const mimeType = getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const elapsed = Math.max(
          0.4,
          (performance.now() - recordStartTimeRef.current) / 1000
        );
        const finalMime = recorder.mimeType || mimeType || 'audio/webm';
        const recordedBlob = new Blob(audioChunksRef.current, {
          type: finalMime,
        });
        stopMicResources();
        setIsRecording(false);
        setRecordingSec(0);
        if (recordedBlob.size > 0) {
          void persistAudioBlob(recordedBlob, undefined, elapsed);
        }
      };

      mediaRecorderRef.current = recorder;
      recordStartTimeRef.current = performance.now();
      setRecordingSec(0);
      setIsRecording(true);
      recorder.start(150);

      recordTimerRef.current = window.setInterval(() => {
        setRecordingSec((performance.now() - recordStartTimeRef.current) / 1000);
      }, 100);
    } catch (err: unknown) {
      stopMicResources();
      setIsRecording(false);
      const errMsg =
        err instanceof DOMException && err.name === 'NotAllowedError'
          ? 'Izin mikrofon ditolak. Aktifkan izin mikrofon di pengaturan browser atau unggah file audio.'
          : 'Mikrofon tidak terdeteksi atau sedang dipakai aplikasi lain.';
      setMicError(errMsg);
      toast.error('Gagal Mengakses Mikrofon', errMsg);
    }
  };

  const handleStopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
    } else {
      stopMicResources();
      setIsRecording(false);
    }
  };

  const handleUploadSample = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    stopAllPlayback();
    const baseName = file.name.replace(/\.[^/.]+$/, '');
    await persistAudioBlob(file, baseName, 0);
  };

  const handleTogglePlaySample = (sample: StoredVoiceSample) => {
    if (playingSampleId === sample.id && playerAudioRef.current) {
      stopAllPlayback();
      return;
    }

    stopAllPlayback();
    const url = URL.createObjectURL(sample.blob);
    playerObjectUrlRef.current = url;
    const audio = new Audio(url);
    playerAudioRef.current = audio;
    setPlayingSampleId(sample.id);
    setPlaybackProgress(0);

    audio.ontimeupdate = () => {
      const dur =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.duration
          : sample.durationSec;
      if (dur > 0) {
        setPlaybackProgress(Math.min(1, audio.currentTime / dur));
      }
    };
    audio.onended = () => {
      stopAllPlayback();
    };
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: unknown) => {
        if (err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError') {
          return;
        }
        stopAllPlayback();
        toast.error(
          'Gagal Memutar Audio',
          'Format audio tidak didukung oleh pemutar browser.'
        );
      });
    }
  };

  const handleDeleteSample = async (sample: StoredVoiceSample) => {
    if (playingSampleId === sample.id) stopAllPlayback();
    try {
      await deleteVoiceSample(sample.id);
      setSamples((prev) => {
        const next = prev.filter((item) => item.id !== sample.id);
        if (selectedSampleId === sample.id) {
          setSelectedSampleId(next[0]?.id ?? null);
        }
        return next;
      });
      toast.info(
        'Sampel Dihapus',
        `"${sample.name}" dihapus dari penyimpanan lokal.`
      );
    } catch {
      toast.error(
        'Gagal Menghapus Sampel',
        'Terjadi kesalahan saat menghapus data dari browser.'
      );
    }
  };

  const handleSaveRename = async (sample: StoredVoiceSample) => {
    const trimmed = editingName.trim();
    if (!trimmed) {
      setEditingId(null);
      return;
    }
    const updated: StoredVoiceSample = { ...sample, name: trimmed };
    try {
      await saveVoiceSample(updated);
      setSamples((prev) =>
        prev.map((item) => (item.id === sample.id ? updated : item))
      );
      setEditingId(null);
      toast.success('Nama Diperbarui', `Sampel diubah menjadi "${trimmed}".`);
    } catch {
      toast.error('Gagal Mengubah Nama', 'Tidak dapat memperbarui sampel.');
    }
  };

  const handleDownloadSample = (sample: StoredVoiceSample) => {
    const ext = getFileExtension(sample.mimeType);
    const safeName = sample.name
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-|-$/g, '');
    const filename = `${safeName || 'sampel-suara'}.${ext}`;
    const url = URL.createObjectURL(sample.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Sampel Diunduh', `File ${filename} disimpan ke perangkat Anda.`);
  };

  const handleStartCloneVoice = () => {
    if (!selectedSample || isCloning) return;
    stopAllPlayback();
    setIsCloning(true);
    setCloneProgress(4);

    if (cloneTimerRef.current) {
      window.clearInterval(cloneTimerRef.current);
    }

    const startedAt = performance.now();
    const totalMs = 4200;

    cloneTimerRef.current = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setCloneProgress(pct);

      if (pct >= 100) {
        if (cloneTimerRef.current) {
          window.clearInterval(cloneTimerRef.current);
          cloneTimerRef.current = null;
        }
        setIsCloning(false);

        const nextProfile: ClonedVoiceProfile = {
          profileName: profileName.trim() || `${selectedSample.name} (Clone)`,
          presetMode,
          pitchShift: presetMode === 'energetic-creator' ? 1.05 : presetMode === 'warm-studio' ? 0.98 : 1.0,
          clonedAt: new Date().toISOString(),
        };

        const updatedSample: StoredVoiceSample = {
          ...selectedSample,
          clonedProfile: nextProfile,
        };

        void saveVoiceSample(updatedSample)
          .then(() => {
            setSamples((prev) =>
              prev.map((item) =>
                item.id === selectedSample.id ? updatedSample : item
              )
            );
            toast.success(
              'Simulasi Clone Voice Selesai',
              `Profil "${nextProfile.profileName}" siap diputar dan dipakai ke Previewer.`
            );
          })
          .catch(() => {
            toast.error(
              'Gagal Menyimpan Profil Clone',
              'Profil suara gagal disimpan ke IndexedDB.'
            );
          });
      }
    }, 60);
  };

  const handleCancelCloneVoice = () => {
    if (cloneTimerRef.current) {
      window.clearInterval(cloneTimerRef.current);
      cloneTimerRef.current = null;
    }
    setIsCloning(false);
    setCloneProgress(0);
    toast.info('Proses Dibatalkan', 'Simulasi Clone Voice dihentikan.');
  };

  const handlePlayClonedDemo = async () => {
    if (!selectedSample) return;
    if (isPlayingClonedPreview) {
      stopAllPlayback();
      return;
    }

    stopAllPlayback();
    const presetConfig =
      PRESET_MODES.find((p) => p.id === presetMode) ?? PRESET_MODES[0];

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      dspCtxRef.current = ctx;

      const rawBuffer = await selectedSample.blob.arrayBuffer();
      const decoded = await ctx.decodeAudioData(rawBuffer.slice(0));

      const source = ctx.createBufferSource();
      source.buffer = decoded;
      source.playbackRate.value = presetConfig.rate;

      const lowShelf = ctx.createBiquadFilter();
      lowShelf.type = 'lowshelf';
      lowShelf.frequency.value = 180;
      lowShelf.gain.value = presetConfig.lowGainDb;

      const highShelf = ctx.createBiquadFilter();
      highShelf.type = 'highshelf';
      highShelf.frequency.value = 3400;
      highShelf.gain.value = presetConfig.highGainDb;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.ratio.value = 3.5;

      source.connect(lowShelf);
      lowShelf.connect(highShelf);
      highShelf.connect(compressor);
      compressor.connect(ctx.destination);

      dspSourceRef.current = source;
      setIsPlayingClonedPreview(true);
      source.onended = () => {
        stopAllPlayback();
      };
      source.start(0);
    } catch {
      stopAllPlayback();
      toast.error(
        'Gagal Memutar Pratinjau Clone',
        'Audio tidak dapat diproses oleh Web Audio API.'
      );
    }
  };

  const handleSendToPreviewer = () => {
    if (!selectedSample || !onUseInPreviewer) return;
    const blobUrl = URL.createObjectURL(selectedSample.blob);
    const labelName =
      selectedSample.clonedProfile?.profileName || selectedSample.name;
    onUseInPreviewer({
      url: blobUrl,
      label: `${labelName} (${selectedSample.durationSec.toFixed(1)}d · Rekaman Lokal)`,
    });
  };

  const activeCloneStageIdx = useMemo(() => {
    if (!isCloning) return -1;
    const idx = CLONE_STAGES.findIndex(
      (st) => cloneProgress >= st.minPct && cloneProgress < st.maxPct
    );
    return idx >= 0 ? idx : CLONE_STAGES.length - 1;
  }, [isCloning, cloneProgress]);

  const activePrompt =
    TELEPROMPTER_SCRIPTS.find((s) => s.id === activePromptId) ??
    TELEPROMPTER_SCRIPTS[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-sky-400 tracking-wide">
            Studio Sampel Vokal Lokal · Penyimpanan Browser Terenkapsulasi
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 text-balance">
            Voice Cloning &amp; Perekaman Suara Sendiri
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Rekam sampel suara Anda lewat mikrofon, simpan otomatis di browser, lalu jalankan simulasi proses Clone Voice untuk melihat alur pemetaan vokal dan menerapkannya ke video Previewer.
          </p>
        </div>

        <div className="text-xs text-slate-400 font-mono tabular-nums shrink-0">
          {samples.length} sampel tersimpan lokal
        </div>
      </div>

      {/* Layout 2 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Perekam Mikrofon & Teleprompter */}
        <section className="lg:col-span-5 bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
                <Mic className="w-4 h-4 text-amber-400" />
                Perekam Suara Mikrofon
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Rekam 5–15 detik suara jelas untuk hasil pemetaan karakter terbaik.
              </p>
            </div>
            <span
              className={`font-mono tabular-nums text-sm font-bold ${
                isRecording ? 'text-rose-400' : 'text-slate-300'
              }`}
            >
              {formatDuration(recordingSec)}
            </span>
          </div>

          {/* Teleprompter Naskah Uji */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-300">
                Panduan Naskah Baca
              </span>
              <div className="flex items-center gap-1 p-0.5 bg-[#09111E] border border-white/10 rounded-lg">
                {TELEPROMPTER_SCRIPTS.map((script) => (
                  <button
                    key={script.id}
                    type="button"
                    onClick={() => setActivePromptId(script.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePromptId === script.id
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {script.title}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed bg-[#09111E] border border-white/10 rounded-lg p-3.5">
              &ldquo;{activePrompt.text}&rdquo;
            </p>
          </div>

          {/* Kanvas Gelombang Mikrofon Langsung */}
          <div className="bg-[#09111E] border border-white/10 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>
                {isRecording
                  ? 'Merekam input mikrofon aktif'
                  : 'Monitor input mikrofon siap'}
              </span>
              <span className="font-mono tabular-nums">
                {isRecording ? 'LIVE · 48 kHz' : 'STANDBY'}
              </span>
            </div>
            <canvas
              ref={liveCanvasRef}
              width={460}
              height={88}
              className="w-full h-[88px] block"
            />
          </div>

          {micError && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 leading-relaxed">
              {micError}
            </div>
          )}

          {/* Tombol Rekam & Unggah Alternatif */}
          <div className="flex flex-wrap items-center gap-3">
            {isRecording ? (
              <button
                type="button"
                onClick={handleStopRecording}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-rose-400"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                Hentikan &amp; Simpan Rekaman
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStartRecording}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-300"
              >
                <Mic className="w-4 h-4" />
                Mulai Rekam Suara
              </button>
            )}

            <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#09111E] border border-white/15 hover:border-sky-400/50 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              <Upload className="w-4 h-4 text-sky-400" />
              Unggah Audio
              <input
                type="file"
                accept="audio/*"
                onChange={handleUploadSample}
                className="hidden"
              />
            </label>
          </div>
        </section>

        {/* Kolom Kanan: Simulasi Clone Voice & Pustaka Sampel Lokal */}
        <div className="lg:col-span-7 space-y-6">
          {/* Panel Simulasi Clone Voice */}
          <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-sky-400" />
                  Simulasi Pemrosesan Clone Voice
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Demonstrasi alur ekstraksi timbre lokal berbasis sampel rekaman Anda.
                </p>
              </div>
              {selectedSample && (
                <div className="text-xs text-slate-400 font-mono tabular-nums">
                  {selectedSample.name} · {formatDuration(selectedSample.durationSec)}
                </div>
              )}
            </div>

            {!selectedSample ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm font-medium text-slate-300">
                  Belum ada sampel suara yang dipilih
                </p>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                  Rekam suara Anda melalui panel mikrofon di sebelah kiri atau unggah file rekaman MP3/WAV untuk mencoba simulasi Clone Voice.
                </p>
              </div>
            ) : (
              <>
                {/* Pengaturan Profil Clone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="space-y-1.5 text-xs">
                    <span className="text-slate-400 font-medium">
                      Nama Profil Suara
                    </span>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      disabled={isCloning}
                      placeholder="Contoh: Suara Narator Saya"
                      className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400 disabled:opacity-60"
                    />
                  </label>

                  <div className="space-y-1.5 text-xs">
                    <span className="text-slate-400 font-medium flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-sky-400" />
                      Karakter Akustik Target
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {PRESET_MODES.map((mode) => {
                        const active = presetMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            disabled={isCloning}
                            onClick={() => setPresetMode(mode.id)}
                            className={`px-2 py-2 rounded-lg border text-[11px] font-medium transition-colors whitespace-nowrap truncate cursor-pointer disabled:opacity-60 ${
                              active
                                ? 'bg-sky-500 text-slate-950 border-sky-400 font-semibold'
                                : 'bg-[#09111E] text-slate-300 border-white/10 hover:border-white/25'
                            }`}
                            title={mode.desc}
                          >
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Kanvas Animasi Pemrosesan Neural */}
                <div className="bg-[#09111E] border border-white/10 rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">
                      {isCloning
                        ? CLONE_STAGES[activeCloneStageIdx]?.label
                        : selectedSample.clonedProfile
                          ? `Profil aktif: ${selectedSample.clonedProfile.profileName}`
                          : 'Siap menjalankan simulasi analisis vokal'}
                    </span>
                    <span className="font-mono tabular-nums text-sky-400 font-semibold">
                      {isCloning
                        ? `${cloneProgress}%`
                        : selectedSample.clonedProfile
                          ? '100% Terkalibrasi'
                          : '0%'}
                    </span>
                  </div>

                  <canvas
                    ref={cloneCanvasRef}
                    width={640}
                    height={104}
                    className="w-full h-[104px] block rounded-md bg-[#060C15]"
                  />

                  {/* Progress Bar & Tahapan */}
                  <div className="space-y-3">
                    <div className="h-1.5 w-full bg-[#060C15] rounded-full overflow-hidden border border-white/10">
                      <div
                        className={`h-full transition-[width] duration-150 ${
                          isCloning
                            ? 'bg-sky-400'
                            : selectedSample.clonedProfile
                              ? 'bg-emerald-400'
                              : 'bg-slate-700'
                        }`}
                        style={{
                          width: `${
                            isCloning
                              ? cloneProgress
                              : selectedSample.clonedProfile
                                ? 100
                                : 0
                          }%`,
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                      {CLONE_STAGES.map((stage, idx) => {
                        const completed =
                          (!isCloning && Boolean(selectedSample.clonedProfile)) ||
                          (isCloning && cloneProgress >= stage.maxPct);
                        const running = isCloning && idx === activeCloneStageIdx;
                        return (
                          <div
                            key={stage.id}
                            className={`flex items-center justify-between gap-2 py-1 ${
                              running
                                ? 'text-sky-300 font-medium'
                                : completed
                                  ? 'text-emerald-400'
                                  : 'text-slate-500'
                            }`}
                          >
                            <span className="truncate">{stage.label}</span>
                            <span className="font-mono tabular-nums text-[11px] shrink-0">
                              {completed ? 'Selesai' : running ? 'Proses' : 'Menunggu'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Kontrol Aksi Clone & Uji Coba */}
                <div className="flex flex-wrap items-center gap-3">
                  {isCloning ? (
                    <button
                      type="button"
                      onClick={handleCancelCloneVoice}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold hover:bg-rose-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      Batalkan Proses
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStartCloneVoice}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Wand2 className="w-4 h-4" />
                      {selectedSample.clonedProfile
                        ? 'Clone Voice Ulang'
                        : 'Clone Voice'}
                    </button>
                  )}

                  {selectedSample.clonedProfile && !isCloning && (
                    <>
                      <button
                        type="button"
                        onClick={handlePlayClonedDemo}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#09111E] border border-white/15 hover:border-sky-400/50 text-xs font-semibold text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isPlayingClonedPreview ? (
                          <>
                            <Square className="w-3.5 h-3.5 text-rose-400 fill-current" />
                            Hentikan Pratinjau
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4 text-sky-400" />
                            Putar Hasil Simulasi
                          </>
                        )}
                      </button>

                      {onUseInPreviewer && (
                        <button
                          type="button"
                          onClick={handleSendToPreviewer}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Film className="w-4 h-4" />
                          Pakai di Previewer Video
                        </button>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </section>

          {/* Pustaka Sampel Suara Tersimpan Lokal */}
          <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div>
                <h2 className="text-base font-bold text-slate-50">
                  Sampel Suara Tersimpan Lokal
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Tersimpan persisten di IndexedDB browser Anda dan tidak dikirim ke server eksternal.
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                {samples.length} item
              </span>
            </div>

            {isLoadingSamples ? (
              <div className="space-y-3 py-2">
                <div className="h-14 rounded-lg bg-[#09111E] border border-white/10" />
                <div className="h-14 rounded-lg bg-[#09111E] border border-white/10" />
              </div>
            ) : samples.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm font-medium text-slate-300">
                  Belum ada rekaman suara tersimpan
                </p>
                <p className="text-xs text-slate-400">
                  Klik Mulai Rekam Suara di panel kiri untuk menyimpan sampel pertama Anda.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {samples.map((sample) => {
                  const isSelected = selectedSample?.id === sample.id;
                  const isPlaying = playingSampleId === sample.id;
                  const isEditing = editingId === sample.id;

                  return (
                    <div
                      key={sample.id}
                      className={`py-3.5 first:pt-1 last:pb-1 transition-colors ${
                        isSelected ? 'bg-sky-500/[0.06] -mx-3 px-3 rounded-lg' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        {/* Info & Waveform */}
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => handleTogglePlaySample(sample)}
                            aria-label={isPlaying ? 'Jeda sampel' : 'Putar sampel'}
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                              isPlaying
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-[#09111E] border border-white/15 text-sky-400 hover:border-sky-400/50'
                            }`}
                          >
                            {isPlaying ? (
                              <Pause className="w-4 h-4 fill-current" />
                            ) : (
                              <Play className="w-4 h-4 fill-current" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1 space-y-1">
                            {isEditing ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={editingName}
                                  onChange={(e) => setEditingName(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      void handleSaveRename(sample);
                                    } else if (e.key === 'Escape') {
                                      setEditingId(null);
                                    }
                                  }}
                                  autoFocus
                                  className="px-2 py-1 rounded bg-[#09111E] border border-sky-400 text-xs text-slate-100 focus:outline-none w-full max-w-[220px]"
                                />
                                <button
                                  type="button"
                                  onClick={() => void handleSaveRename(sample)}
                                  className="p-1 text-emerald-400 hover:text-emerald-300 cursor-pointer"
                                  aria-label="Simpan nama"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setSelectedSampleId(sample.id)}
                                  className="text-xs font-semibold text-slate-100 hover:text-sky-400 truncate text-left cursor-pointer"
                                >
                                  {sample.name}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingId(sample.id);
                                    setEditingName(sample.name);
                                  }}
                                  aria-label="Ubah nama sampel"
                                  className="text-slate-500 hover:text-slate-300 cursor-pointer shrink-0"
                                >
                                  <Pencil className="w-3 h-3" />
                                </button>
                              </div>
                            )}

                            {/* Metadata tanpa pill */}
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 font-mono tabular-nums">
                              <span>{formatDuration(sample.durationSec)}</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatBytes(sample.sizeBytes)}</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  sample.clonedProfile
                                    ? 'text-emerald-400'
                                    : 'text-slate-400'
                                }
                              >
                                {sample.clonedProfile
                                  ? `Clone siap (${sample.clonedProfile.profileName})`
                                  : 'Belum di-clone'}
                              </span>
                            </div>

                            {/* Mini Waveform + Progres Putar */}
                            <div className="flex items-center gap-[2px] h-4 pt-0.5">
                              {sample.peaks.slice(0, 36).map((pk, idx) => {
                                const played =
                                  isPlaying &&
                                  idx / 36 <= playbackProgress;
                                return (
                                  <span
                                    key={idx}
                                    className={`w-1 rounded-xs ${
                                      played
                                        ? 'bg-amber-400'
                                        : isSelected
                                          ? 'bg-sky-400/65'
                                          : 'bg-slate-600/60'
                                    }`}
                                    style={{
                                      height: `${Math.max(20, Math.round(pk * 100))}%`,
                                    }}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Aksi Sampel */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setSelectedSampleId(sample.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-sky-500 text-slate-950 font-semibold'
                                : 'bg-[#09111E] border border-white/15 text-slate-200 hover:border-sky-400/50'
                            }`}
                          >
                            {isSelected ? 'Dipilih' : 'Pilih'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDownloadSample(sample)}
                            title="Unduh sampel suara"
                            aria-label="Unduh sampel suara"
                            className="p-2 rounded-lg bg-[#09111E] border border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleDeleteSample(sample)}
                            title="Hapus sampel suara"
                            aria-label="Hapus sampel suara"
                            className="p-2 rounded-lg bg-[#09111E] border border-white/10 text-slate-400 hover:text-rose-400 hover:border-rose-400/40 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
