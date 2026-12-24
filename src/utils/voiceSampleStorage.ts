export interface ClonedVoiceProfile {
  profileName: string;
  presetMode: 'natural' | 'warm-studio' | 'energetic-creator';
  pitchShift: number;
  clonedAt: string;
}

export interface StoredVoiceSample {
  id: string;
  name: string;
  createdAt: string;
  durationSec: number;
  mimeType: string;
  sizeBytes: number;
  peaks: number[];
  blob: Blob;
  clonedProfile?: ClonedVoiceProfile;
}

const DB_NAME = 'motionforge_voice_cloning_db';
const DB_VERSION = 1;
const STORE_NAME = 'voice_samples';

function openVoiceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('Browser tidak mendukung penyimpanan IndexedDB lokal.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Gagal membuka database suara lokal.'));
  });
}

export async function listVoiceSamples(): Promise<StoredVoiceSample[]> {
  const db = await openVoiceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => {
      const items = (req.result as StoredVoiceSample[]) || [];
      items.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      resolve(items);
    };
    req.onerror = () =>
      reject(req.error ?? new Error('Gagal memuat daftar sampel suara lokal.'));
  });
}

export async function saveVoiceSample(sample: StoredVoiceSample): Promise<void> {
  const db = await openVoiceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(sample);
    tx.oncomplete = () => resolve();
    tx.onerror = () =>
      reject(tx.error ?? new Error('Gagal menyimpan sampel suara ke browser.'));
  });
}

export async function deleteVoiceSample(id: string): Promise<void> {
  const db = await openVoiceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () =>
      reject(tx.error ?? new Error('Gagal menghapus sampel suara lokal.'));
  });
}

export async function extractAudioPeaks(
  blob: Blob,
  barCount = 48
): Promise<{ peaks: number[]; durationSec: number }> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) {
    return {
      peaks: Array.from({ length: barCount }, () => 0.35),
      durationSec: 0,
    };
  }

  const ctx = new AudioCtx();
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
    const channelData = audioBuffer.getChannelData(0);
    const step = Math.max(1, Math.floor(channelData.length / barCount));
    const peaks: number[] = [];

    for (let i = 0; i < barCount; i++) {
      const start = i * step;
      const end = Math.min(channelData.length, start + step);
      let maxVal = 0;
      for (let j = start; j < end; j++) {
        const abs = Math.abs(channelData[j]);
        if (abs > maxVal) maxVal = abs;
      }
      peaks.push(Math.min(1, Math.max(0.08, maxVal)));
    }

    return {
      peaks,
      durationSec: audioBuffer.duration,
    };
  } finally {
    await ctx.close();
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const tenths = Math.floor((safe % 1) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}
