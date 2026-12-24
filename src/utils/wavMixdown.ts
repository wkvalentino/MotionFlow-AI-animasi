export function base64WavToBlobUrl(base64: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

export function base64WavToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function getWavDurationSecFromBase64(base64: string): number {
  const wavBytes = base64WavToBytes(base64);
  if (wavBytes.length <= 44) return 0;
  const headerView = new DataView(wavBytes.buffer, wavBytes.byteOffset, wavBytes.byteLength);
  const byteRate = headerView.getUint32(28, true) || 48000;

  let dataBytes = wavBytes.length - 44;
  for (let i = 12; i < Math.min(wavBytes.length - 8, 256); i++) {
    if (
      wavBytes[i] === 0x64 &&
      wavBytes[i + 1] === 0x61 &&
      wavBytes[i + 2] === 0x74 &&
      wavBytes[i + 3] === 0x61
    ) {
      const chunkLen = headerView.getUint32(i + 4, true);
      const remaining = wavBytes.length - (i + 8);
      dataBytes = chunkLen > 0 && chunkLen <= remaining ? chunkLen : remaining;
      break;
    }
  }

  return Math.max(0, dataBytes / byteRate);
}

/**
 * Menggabungkan beberapa klip WAV mono 24kHz 16-bit (output unary Gemini 3.8 TTS)
 * ke dalam satu file WAV utuh sesuai posisi waktu mulai (startSec) masing-masing babak.
 */
export function buildMergedTimelineWav(
  clips: { startSec: number; base64Wav: string }[],
  totalDurationSec: number
): Blob {
  const sampleRate = 24000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const totalSamples = Math.max(1, Math.ceil(totalDurationSec * sampleRate));
  const pcmData = new Int16Array(totalSamples);

  for (const clip of clips) {
    const wavBytes = base64WavToBytes(clip.base64Wav);
    if (wavBytes.length <= 44) continue;

    // Cari posisi chunk 'data' (umumnya di offset 44)
    let dataOffset = 44;
    for (let i = 12; i < Math.min(wavBytes.length - 8, 256); i++) {
      if (
        wavBytes[i] === 0x64 &&
        wavBytes[i + 1] === 0x61 &&
        wavBytes[i + 2] === 0x74 &&
        wavBytes[i + 3] === 0x61
      ) {
        dataOffset = i + 8;
        break;
      }
    }

    const startSample = Math.max(0, Math.floor(clip.startSec * sampleRate));
    const view = new DataView(
      wavBytes.buffer,
      wavBytes.byteOffset + dataOffset,
      wavBytes.byteLength - dataOffset
    );
    const clipSampleCount = Math.floor(view.byteLength / 2);

    for (let s = 0; s < clipSampleCount; s++) {
      const targetIdx = startSample + s;
      if (targetIdx >= totalSamples) break;
      const sample = view.getInt16(s * 2, true);
      const mixed = pcmData[targetIdx] + sample;
      pcmData[targetIdx] = Math.max(-32768, Math.min(32767, mixed));
    }
  }

  const dataByteLength = pcmData.length * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const header = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      header.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  header.setUint32(4, 36 + dataByteLength, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  header.setUint32(16, 16, true); // PCM chunk size
  header.setUint16(20, 1, true); // PCM format
  header.setUint16(22, numChannels, true);
  header.setUint32(24, sampleRate, true);
  header.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
  header.setUint16(32, numChannels * bytesPerSample, true);
  header.setUint16(34, bitsPerSample, true);
  writeStr(36, 'data');
  header.setUint32(40, dataByteLength, true);

  const outBytes = new Uint8Array(buffer);
  outBytes.set(new Uint8Array(pcmData.buffer), 44);

  return new Blob([outBytes], { type: 'audio/wav' });
}
