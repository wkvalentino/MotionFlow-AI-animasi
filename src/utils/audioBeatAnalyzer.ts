export interface AudioAnalysisResult {
  fileName: string;
  durationSec: number;
  estimatedBpm: number;
  beatTimes: number[];
  waveformPeaks: number[];
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

/**
 * Menghasilkan bunyi metronome Web Audio API tanpa membutuhkan file eksternal.
 * Downbeat (ketukan 1) berfrekuensi lebih tinggi & tajam agar terdengar jelas.
 */
export function playBeatClick(isDownbeat: boolean): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = isDownbeat ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(isDownbeat ? 1120 : 660, now);
  osc.frequency.exponentialRampToValueAtTime(isDownbeat ? 380 : 240, now + 0.045);

  gain.gain.setValueAtTime(isDownbeat ? 0.22 : 0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.06);
}

/**
 * Menganalisis file audio lokal (MP3/WAV/OGG) menggunakan Web Audio API
 * untuk mengekstrak waveform peaks, puncak transient ketukan, dan estimasi BPM.
 */
export async function analyzeAudioFile(file: File): Promise<AudioAnalysisResult> {
  const ctx = getAudioContext();
  if (!ctx) {
    throw new Error('Browser tidak mendukung Web Audio API.');
  }

  const arrayBuffer = await file.arrayBuffer();
  const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
  const channelData = audioBuffer.getChannelData(0);
  const sampleRate = audioBuffer.sampleRate;
  const durationSec = audioBuffer.duration;

  // 1. Ekstrak 120 bar waveform untuk visualisasi timeline
  const numBars = 120;
  const samplesPerBar = Math.max(1, Math.floor(channelData.length / numBars));
  const waveformPeaks: number[] = [];

  for (let i = 0; i < numBars; i++) {
    let maxVal = 0;
    const start = i * samplesPerBar;
    const end = Math.min(channelData.length, start + samplesPerBar);
    for (let j = start; j < end; j += 16) {
      const abs = Math.abs(channelData[j]);
      if (abs > maxVal) maxVal = abs;
    }
    waveformPeaks.push(Math.min(1, maxVal));
  }

  // 2. Deteksi energi per jendela 20ms untuk mencari onset/transient ketukan
  const windowSize = Math.floor(sampleRate * 0.02);
  const energies: number[] = [];
  for (let i = 0; i < channelData.length; i += windowSize) {
    let sum = 0;
    const end = Math.min(channelData.length, i + windowSize);
    for (let j = i; j < end; j++) {
      sum += channelData[j] * channelData[j];
    }
    energies.push(sum / (end - i));
  }

  const beatTimes: number[] = [];
  const lookback = 18; // ~360ms rata-rata lokal
  let lastBeatTime = -0.3;

  for (let i = lookback; i < energies.length; i++) {
    let avg = 0;
    for (let k = i - lookback; k < i; k++) {
      avg += energies[k];
    }
    avg /= lookback;

    const currentTime = (i * windowSize) / sampleRate;
    if (energies[i] > avg * 1.65 && energies[i] > 0.004 && currentTime - lastBeatTime >= 0.28) {
      beatTimes.push(Number(currentTime.toFixed(3)));
      lastBeatTime = currentTime;
    }
  }

  // 3. Estimasi BPM dari histogram interval antar ketukan
  const bpmBuckets: Record<number, number> = {};
  for (let i = 1; i < beatTimes.length; i++) {
    const delta = beatTimes[i] - beatTimes[i - 1];
    if (delta > 0.25 && delta < 1.2) {
      let bpm = 60 / delta;
      while (bpm < 85) bpm *= 2;
      while (bpm > 165) bpm /= 2;
      const rounded = Math.round(bpm);
      bpmBuckets[rounded] = (bpmBuckets[rounded] || 0) + 1;
    }
  }

  let estimatedBpm = 120;
  let bestCount = 0;
  for (const [bpmStr, count] of Object.entries(bpmBuckets)) {
    if (count > bestCount) {
      bestCount = count;
      estimatedBpm = Number(bpmStr);
    }
  }

  return {
    fileName: file.name,
    durationSec,
    estimatedBpm,
    beatTimes,
    waveformPeaks,
  };
}
