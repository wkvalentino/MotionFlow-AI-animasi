import JSZip from 'jszip';
import skillMdRaw from '../../skills/loka-tech-motion/SKILL.md?raw';
import visualSpecRaw from '../../skills/loka-tech-motion/references/spesifikasi-gaya-visual.md?raw';
import rhythmGuideRaw from '../../skills/loka-tech-motion/references/panduan-sinkronisasi-ritme.md?raw';
import aeStackRaw from '../../skills/loka-tech-motion/references/stack-after-effects-plugin.md?raw';
import setupCompJsxRaw from '../../skills/loka-tech-motion/scripts/Setup_LokaTech_Comp.jsx?raw';
import setupAiCampJsxRaw from '../../skills/loka-tech-motion/scripts/Setup_AICamp_9x16_Promo.jsx?raw';
import dotMatrixJsxRaw from '../../skills/loka-tech-motion/scripts/DotMatrix_200_Generator.jsx?raw';
import remotionTemplateRaw from '../../skills/loka-tech-motion/templates/LokaMotionTemplate.tsx?raw';

export interface SkillFileItem {
  id: string;
  path: string;
  folder: 'root' | 'references' | 'scripts' | 'templates';
  title: string;
  language: 'markdown' | 'javascript' | 'typescript';
  summary: string;
  content: string;
}

export const SKILL_FILES: SkillFileItem[] = [
  {
    id: 'skill-md',
    path: 'SKILL.md',
    folder: 'root',
    title: 'SKILL.md (Instruksi Utama AI)',
    language: 'markdown',
    summary:
      'File inti skill yang dibaca AI agent untuk menerapkan gaya Loka Tech-Explainer 9:16 secara otomatis.',
    content: skillMdRaw,
  },
  {
    id: 'ref-visual',
    path: 'references/spesifikasi-gaya-visual.md',
    folder: 'references',
    title: 'Spesifikasi Gaya Visual',
    language: 'markdown',
    summary:
      'Token warna hex, skala tipografi 1080×1920, kurva spring, dan katalog 6 komponen UI khas.',
    content: visualSpecRaw,
  },
  {
    id: 'ref-rhythm',
    path: 'references/panduan-sinkronisasi-ritme.md',
    folder: 'references',
    title: 'Panduan Sinkronisasi Ritme & Musik',
    language: 'markdown',
    summary:
      'Matematika BPM-ke-frame, hierarki Downbeat/Backbeat, teknik pre-roll 2 frame, dan alur sidechain ducking.',
    content: rhythmGuideRaw,
  },
  {
    id: 'ref-ae',
    path: 'references/stack-after-effects-plugin.md',
    folder: 'references',
    title: 'Stack After Effects & Plugin Presisi',
    language: 'markdown',
    summary:
      'Daftar plugin AE (Motion 4, Flow, Overlord, BeatEdit, Duik, Deep Glow), padanan Remotion, dan AE Expressions.',
    content: aeStackRaw,
  },
  {
    id: 'script-setup',
    path: 'scripts/Setup_LokaTech_Comp.jsx',
    folder: 'scripts',
    title: 'Setup_LokaTech_Comp.jsx (ExtendScript AE)',
    language: 'javascript',
    summary:
      'Script otomasi AE untuk membuat komposisi 1080×1920 60fps, latar navy grid 48px, safe zone, dan marker BPM.',
    content: setupCompJsxRaw,
  },
  {
    id: 'script-aicamp-ae',
    path: 'scripts/Setup_AICamp_9x16_Promo.jsx',
    folder: 'scripts',
    title: 'Setup_AICamp_9x16_Promo.jsx (Preset AE AI Camp 9:16)',
    language: 'javascript',
    summary:
      'Preset AE 9:16 lengkap dengan struktur folder, Pre-Comp Brand Header DBS Foundation & Dicoding terkunci di Layer 02, serta transisi teks 100% GRATIS, Konversi 20 SKS, dan Siap Kerja.',
    content: setupAiCampJsxRaw,
  },
  {
    id: 'script-matrix',
    path: 'scripts/DotMatrix_200_Generator.jsx',
    folder: 'scripts',
    title: 'DotMatrix_200_Generator.jsx (ExtendScript AE)',
    language: 'javascript',
    summary:
      'Script otomasi AE untuk membangun grid matriks 200 kotak dengan slider Persentase Lulus hijau/merah.',
    content: dotMatrixJsxRaw,
  },
  {
    id: 'template-remotion',
    path: 'templates/LokaMotionTemplate.tsx',
    folder: 'templates',
    title: 'LokaMotionTemplate.tsx (Remotion Starter)',
    language: 'typescript',
    summary:
      'Template React/Remotion 9:16 siap pakai dengan hook useBeatSync(bpm), matriks 200-kotak, dan terminal typing.',
    content: remotionTemplateRaw,
  },
];

export const AI_INVOCATION_PROMPT = `Gunakan skill \`loka-tech-motion\` (SKILL.md dan seluruh referensi di dalamnya) untuk membuat video motion graphics vertikal 9:16 (1080×1920, 60fps) bergaya tech-explainer modern.

Topik Video: [Tulis topik Anda, misal: "Kenapa Website React Lambat di Mobile & Cara Memperbaikinya"]
Tempo Musik: 120 BPM (sinkronkan semua transisi babak ke Downbeat, kata sorotan ke Backbeat, dan animasi matriks/terminal ke subdivisi 1/8 - 1/16 dengan anticipation pre-roll 2 frame).
Target Output:
1. Naskah Voice-Over 8-babak berdurasi ~40 detik lengkap dengan jeda napas 0.2s.
2. Komposisi Remotion siap render menggunakan hook useBeatSync(120) dan komponen maskot ekspresif.
3. Daftar marker ketukan dan catatan penyesuaian jika dieksekusi di Adobe After Effects menggunakan Setup_LokaTech_Comp.jsx.`;

export async function downloadSkillZip(): Promise<void> {
  const zip = new JSZip();
  const rootFolder = zip.folder('loka-tech-motion');
  if (!rootFolder) {
    throw new Error('Gagal menyiapkan folder arsip ZIP.');
  }

  for (const file of SKILL_FILES) {
    rootFolder.file(file.path, file.content);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'loka-tech-motion-skill.zip';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
