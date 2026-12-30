import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  Activity,
  Bookmark,
  Check,
  Copy,
  Download,
  Film,
  Loader2,
  Lock,
  Mic,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Unlock,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  LokaComposition,
  LokaCompositionProps,
  PreviewSceneMode,
} from '../remotion/LokaComposition';
import {
  AI_CAMP_DBS_CHAPTERS,
  AI_CAMP_MAHASISWA_CHAPTERS,
  AI_CAMP_S1_CHAPTERS,
  AI_DICODING_CHAPTERS,
  AI_HALLUCINATION_CHAPTERS,
  AI_RESEARCH_TOOLS_CHAPTERS,
  AI_RTF_PROMPT_CHAPTERS,
  AI_STUDY_MODES_CHAPTERS,
  AI_VIBE_CODING_CHAPTERS,
  ChapterTimingOverride,
  DEFAULT_AI_CAMP_DBS_DUBBING_MP3,
  DEFAULT_AI_DICODING_DUBBING_MP3,
  DEFAULT_AI_HALLUCINATION_DUBBING_MP3,
  DEFAULT_AI_STUDY_MODES_DUBBING_MP3,
  DEFAULT_BACKSOUND_AI_CAMP_GROOVE,
  DEFAULT_BACKSOUND_LOFI,
  DEFAULT_BACKSOUND_TECH_SPARK,
  DEFAULT_BACKSOUND_UPBEAT,
  DEFAULT_USER_DUBBING_MP3,
  DubbingClip,
  EDITOR_BATTLE_CHAPTERS,
  FREE_TIER_RP0_CHAPTERS,
  GIT_COMMIT_EP13_CHAPTERS,
  GIT_RESCUE_CHAPTERS,
  PROGRAMMING_CHAPTERS,
  ProgrammingBasicsComposition,
  ProgrammingBasicsProps,
  ProgrammingChapterMode,
  TOTAL_AI_CAMP_DBS_DURATION_SEC,
  TOTAL_AI_CAMP_MAHASISWA_DURATION_SEC,
  TOTAL_AI_CAMP_S1_DURATION_SEC,
  TOTAL_AI_DICODING_DURATION_SEC,
  TOTAL_AI_HALLUCINATION_DURATION_SEC,
  TOTAL_AI_RESEARCH_TOOLS_DURATION_SEC,
  TOTAL_AI_RTF_PROMPT_DURATION_SEC,
  TOTAL_AI_STUDY_MODES_DURATION_SEC,
  TOTAL_AI_VIBE_CODING_DURATION_SEC,
  TOTAL_EDITOR_BATTLE_DURATION_SEC,
  TOTAL_FREE_TIER_RP0_DURATION_SEC,
  TOTAL_GIT_COMMIT_EP13_DURATION_SEC,
  TOTAL_GIT_RESCUE_DURATION_SEC,
  TOTAL_PROGRAMMING_DURATION_SEC,
} from '../remotion/ProgrammingBasicsComposition';
import {
  AI_CAMP_REFERRAL_STORAGE_KEY,
  DEFAULT_AI_CAMP_REFERRAL_LINK,
} from '../data/aiCampPromo';
import {
  DEFAULT_OUTRO_TEMPLATE,
  OutroTemplateConfig,
  OUTRO_TEMPLATE_UPDATED_EVENT,
  loadOutroTemplate,
  resetOutroTemplate,
  saveOutroTemplate,
} from '../data/outroTemplate';
import { MascotExpression } from '../remotion/MascotCube';
import {
  AudioAnalysisResult,
  analyzeAudioFile,
  playBeatClick,
} from '../utils/audioBeatAnalyzer';
import {
  base64WavToBlobUrl,
  buildMergedTimelineWav,
  getWavDurationSecFromBase64,
} from '../utils/wavMixdown';
import { useToast } from './ToastProvider';

export interface ExternalPresetPayload {
  preset:
    | 'programming'
    | 'ai-dicoding'
    | 'ai-camp-dbs'
    | 'ai-hallucination'
    | 'ai-study-modes'
    | 'ai-rtf-prompt'
    | 'ai-vibe-coding'
    | 'ai-research-tools'
    | 'editor-vs-agent'
    | 'free-tier-rp0'
    | 'git-rescue'
    | 'ai-camp-s1'
    | 'git-commit-ep13'
    | 'ai-camp-mahasiswa';
  top: string;
  main: string;
  accent: string;
  terminal: string;
  handle: string;
  chapterScripts?: Record<string, string>;
}

interface BeatSyncPreviewerViewProps {
  pendingPreset?: ExternalPresetPayload | null;
  onPresetApplied?: () => void;
  pendingVoiceSample?: { url: string; label: string } | null;
  onVoiceSampleApplied?: () => void;
}

type ProjectPreset = 'programming' | 'loka';
type BacksoundPreset =
  | 'tech-spark'
  | 'ai-camp-groove'
  | 'lofi'
  | 'upbeat'
  | 'custom'
  | 'none';
type DubbingVoice = 'Puck' | 'Kore' | 'Charon' | 'Fenrir' | 'Zephyr';

const VOICE_OPTIONS: { id: DubbingVoice; label: string }[] = [
  { id: 'Puck', label: 'Puck (Akrab & Energik · Pria)' },
  { id: 'Fenrir', label: 'Fenrir (Dinamis & Bersemangat · Pria)' },
  { id: 'Charon', label: 'Charon (Tegas & Berwibawa · Pria)' },
  { id: 'Kore', label: 'Kore (Hangat & Ekspresif · Wanita)' },
  { id: 'Zephyr', label: 'Zephyr (Santai & Natural · Netral)' },
];

const VOICE_STYLE_PRESETS: { label: string; style: string }[] = [
  {
    label: 'Pria Energik & Antusias',
    style:
      'Upbeat, energetic, charismatic Indonesian male tech creator speaking enthusiastically to young learners on Reels/TikTok. Punchy dynamic rhythm, lively smile in the voice, crisp emphasis on key benefits like 100% gratis and 20 SKS, never stiff or monotone',
  },
  {
    label: 'Natural & Akrab',
    style:
      'Authentic, warm, expressive Indonesian tech creator speaking naturally to a friend on Reels/TikTok. Relaxed conversational cadence, varied pitch melody, natural breaths at pauses, never stiff or rushed',
  },
  {
    label: 'Storytelling Santai',
    style:
      'Calm, thoughtful, engaging Indonesian storyteller with expressive curiosity in the hook, gentle reflective pauses, and warm inviting tone toward the end',
  },
];

const LOCKED_VO_VOICE: DubbingVoice = 'Puck';
const LOCKED_VO_STYLE = VOICE_STYLE_PRESETS[0].style;
const VO_STYLE_LOCK_STORAGE_KEY = 'loka-vo-style-lock-v1';
const EPISODE_LOCKS_STORAGE_KEY = 'motionforge-locked-episodes-v1';

type StoryPresetId =
  | 'programming'
  | 'ai-dicoding'
  | 'ai-camp-dbs'
  | 'ai-hallucination'
  | 'ai-study-modes'
  | 'ai-rtf-prompt'
  | 'ai-vibe-coding'
  | 'ai-research-tools'
  | 'editor-vs-agent'
  | 'free-tier-rp0'
  | 'git-rescue'
  | 'ai-camp-s1'
  | 'git-commit-ep13'
  | 'ai-camp-mahasiswa';

type EpisodeNavItem =
  | { id: StoryPresetId; kind: 'programming'; num: string; label: string }
  | { id: 'loka'; kind: 'loka'; num: string; label: string };

const EPISODE_NAV_ITEMS: EpisodeNavItem[] = [
  { id: 'programming', kind: 'programming', num: '01', label: 'Dasar Ngoding' },
  { id: 'ai-dicoding', kind: 'programming', num: '02', label: 'Waveno Prompt' },
  { id: 'ai-camp-dbs', kind: 'programming', num: '03', label: 'AI Camp × DBS' },
  { id: 'ai-hallucination', kind: 'programming', num: '04', label: 'Halusinasi AI' },
  { id: 'ai-study-modes', kind: 'programming', num: '05', label: '4 Mode Belajar' },
  { id: 'ai-rtf-prompt', kind: 'programming', num: '06', label: 'Rumus R-T-F' },
  { id: 'ai-vibe-coding', kind: 'programming', num: '07', label: 'Vibe Coding' },
  { id: 'ai-research-tools', kind: 'programming', num: '08', label: '3 AI Jurnal' },
  { id: 'editor-vs-agent', kind: 'programming', num: '09', label: 'Jadul vs Agent' },
  { id: 'free-tier-rp0', kind: 'programming', num: '10', label: 'Free Tier Rp0' },
  { id: 'git-rescue', kind: 'programming', num: '11', label: 'Git vs GitHub' },
  { id: 'ai-camp-s1', kind: 'programming', num: '12', label: '6 Perintah Git' },
  { id: 'git-commit-ep13', kind: 'programming', num: '13', label: '3 Salah Commit' },
  { id: 'ai-camp-mahasiswa', kind: 'programming', num: '14', label: 'AI Camp Mhs' },
  { id: 'loka', kind: 'loka', num: 'LV', label: 'Loka.Vista' },
];

const LOKA_SCENE_TABS: { id: PreviewSceneMode; label: string }[] = [
  { id: 'all', label: 'Semua Babak' },
  { id: 'hook', label: '01. Hook' },
  { id: 'matrix', label: '02. Matriks 200' },
  { id: 'terminal', label: '03. Terminal' },
  { id: 'barchart', label: '04. Grafik Naik' },
  { id: 'cta', label: '05. CTA' },
];

const EXPRESSION_OPTIONS: { id: MascotExpression | 'auto'; label: string }[] = [
  { id: 'auto', label: 'Otomatis per Babak' },
  { id: 'thinking', label: 'Berpikir' },
  { id: 'shocked', label: 'Kaget / Sedih' },
  { id: 'coding', label: 'Mengetik Laptop' },
  { id: 'thumbsup', label: 'Jempol Setuju' },
  { id: 'celebrate', label: 'Selebrasi' },
  { id: 'neutral', label: 'Netral' },
];

type GeneratedClipState = {
  chapterId: ProgrammingChapterMode;
  audioUrl: string;
  base64Wav: string;
  durationSec: number;
  sourceText: string;
};

const CUSTOM_SCRIPTS_STORAGE_KEY = 'motionforge_custom_scripts_v2';

type ScriptsByPresetMap = {
  programming: Record<string, string>;
  'ai-dicoding': Record<string, string>;
  'ai-camp-dbs': Record<string, string>;
  'ai-hallucination': Record<string, string>;
  'ai-study-modes': Record<string, string>;
  'ai-rtf-prompt': Record<string, string>;
  'ai-vibe-coding': Record<string, string>;
  'ai-research-tools': Record<string, string>;
  'editor-vs-agent': Record<string, string>;
  'free-tier-rp0': Record<string, string>;
  'git-rescue': Record<string, string>;
  'ai-camp-s1': Record<string, string>;
  'git-commit-ep13': Record<string, string>;
  'ai-camp-mahasiswa': Record<string, string>;
};

const buildDefaultScriptsByPreset = (): ScriptsByPresetMap => ({
  programming: Object.fromEntries(PROGRAMMING_CHAPTERS.map((ch) => [ch.id, ch.voScript])),
  'ai-dicoding': Object.fromEntries(AI_DICODING_CHAPTERS.map((ch) => [ch.id, ch.voScript])),
  'ai-camp-dbs': Object.fromEntries(AI_CAMP_DBS_CHAPTERS.map((ch) => [ch.id, ch.voScript])),
  'ai-hallucination': Object.fromEntries(
    AI_HALLUCINATION_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'ai-study-modes': Object.fromEntries(
    AI_STUDY_MODES_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'ai-rtf-prompt': Object.fromEntries(
    AI_RTF_PROMPT_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'ai-vibe-coding': Object.fromEntries(
    AI_VIBE_CODING_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'ai-research-tools': Object.fromEntries(
    AI_RESEARCH_TOOLS_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'editor-vs-agent': Object.fromEntries(
    EDITOR_BATTLE_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'free-tier-rp0': Object.fromEntries(
    FREE_TIER_RP0_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'git-rescue': Object.fromEntries(
    GIT_RESCUE_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'ai-camp-s1': Object.fromEntries(
    AI_CAMP_S1_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'git-commit-ep13': Object.fromEntries(
    GIT_COMMIT_EP13_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
  'ai-camp-mahasiswa': Object.fromEntries(
    AI_CAMP_MAHASISWA_CHAPTERS.map((ch) => [ch.id, ch.voScript])
  ),
});

const loadInitialScriptsByPreset = (): ScriptsByPresetMap => {
  const defaults = buildDefaultScriptsByPreset();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(CUSTOM_SCRIPTS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ScriptsByPresetMap>;
    const savedCamp = parsed['ai-camp-dbs'] || {};
    // Auto-refresh jika masih menyimpan versi skrip lama
    const isOldCampScript =
      !savedCamp.workflow ||
      !savedCamp.cta ||
      !savedCamp.confused ||
      savedCamp.hook?.includes('Eh, pernah kepikiran nggak') ||
      savedCamp.pillars?.includes('sering bikin bingung dan mahal') ||
      savedCamp.workflow.includes('buat akun Dicoding') ||
      savedCamp.problem?.includes('Hackathon') ||
      savedCamp.languages?.includes('lewat Bitt!') ||
      savedCamp.styling?.includes('catat tanggalnya ya...') ||
      savedCamp.cta?.includes('sudah saya taruh di caption') ||
      savedCamp.workflow?.includes('link referral') ||
      !savedCamp.workflow?.includes('Misi 1') ||
      savedCamp.framework?.includes('konversi konversi');

    const savedDicoding = parsed['ai-dicoding'] || {};
    const isOldDicodingScript =
      !savedDicoding.hook ||
      savedDicoding.styling !== undefined ||
      savedDicoding.hook.includes('bikin kode super cepat') ||
      savedDicoding.workflow?.includes('Save video ini dan bagikan ke temanmu');

    const savedHallucination = parsed['ai-hallucination'] || {};
    const isOldHallucinationScript =
      !savedHallucination.hook ||
      savedHallucination.hook.startsWith(
        'Pernah dikasih jawaban ngawur sama AI, tapi nadanya yakin banget'
      );

    const savedProgramming = parsed.programming || {};
    const isOldProgrammingScript =
      !savedProgramming.hook ||
      savedProgramming.hook.includes('Baru mulai ngoding... langsung pusing');

    const savedVibe = parsed['ai-vibe-coding'] || {};
    const isOldVibeScript =
      !savedVibe.hook ||
      !savedVibe.hook.includes('Nggak bisa ngoding?');

    const savedResearch = parsed['ai-research-tools'] || {};
    const isOldResearchScript =
      !savedResearch.hook ||
      !savedResearch.hook.includes('kadang sumbernya suka dikarang') ||
      !savedResearch.cta ||
      !savedResearch.cta.includes('save dan follow');

    const savedFreeTier = parsed['free-tier-rp0'] || {};
    const isOldFreeTierScript =
      !savedFreeTier.ftGrid ||
      !savedFreeTier.ftAuth ||
      savedFreeTier.ftTrap !== undefined ||
      savedFreeTier.hook?.includes('Stop bayar jutaan') ||
      !savedFreeTier.ftUi?.includes('tanpa Dev Mode');

    return {
      programming: isOldProgrammingScript
        ? defaults.programming
        : { ...defaults.programming, ...savedProgramming },
      'ai-dicoding': isOldDicodingScript
        ? defaults['ai-dicoding']
        : { ...defaults['ai-dicoding'], ...savedDicoding },
      'ai-camp-dbs': isOldCampScript
        ? defaults['ai-camp-dbs']
        : { ...defaults['ai-camp-dbs'], ...savedCamp },
      'ai-hallucination': isOldHallucinationScript
        ? defaults['ai-hallucination']
        : { ...defaults['ai-hallucination'], ...savedHallucination },
      'ai-study-modes': {
        ...defaults['ai-study-modes'],
        ...(parsed['ai-study-modes'] || {}),
      },
      'ai-rtf-prompt': {
        ...defaults['ai-rtf-prompt'],
        ...(parsed['ai-rtf-prompt'] || {}),
      },
      'ai-vibe-coding': isOldVibeScript
        ? defaults['ai-vibe-coding']
        : { ...defaults['ai-vibe-coding'], ...savedVibe },
      'ai-research-tools': isOldResearchScript
        ? defaults['ai-research-tools']
        : { ...defaults['ai-research-tools'], ...savedResearch },
      'editor-vs-agent': {
        ...defaults['editor-vs-agent'],
        ...(parsed['editor-vs-agent'] || {}),
      },
      'free-tier-rp0': isOldFreeTierScript
        ? defaults['free-tier-rp0']
        : { ...defaults['free-tier-rp0'], ...savedFreeTier },
      'git-rescue':
        !parsed['git-rescue']?.gitLocal ||
        !parsed['git-rescue']?.gitPurpose ||
        !parsed['git-rescue']?.gitSim ||
        !parsed['git-rescue']?.gitCloud ||
        !parsed['git-rescue']?.hook?.includes('Jujur deh') ||
        !parsed['git-rescue']?.cta?.includes('Selamat') ||
        parsed['git-rescue']?.gitStatus !== undefined
          ? defaults['git-rescue']
          : { ...defaults['git-rescue'], ...(parsed['git-rescue'] || {}) },
      'ai-camp-s1':
        !parsed['ai-camp-s1']?.g6Intro ||
        !parsed['ai-camp-s1']?.g6Commit ||
        !parsed['ai-camp-s1']?.g6Status?.includes('Selanjutnya') ||
        !parsed['ai-camp-s1']?.hook?.includes('Pernah nggak') ||
        !parsed['ai-camp-s1']?.cta?.includes('Selamat') ||
        parsed['ai-camp-s1']?.s1Paths !== undefined
          ? defaults['ai-camp-s1']
          : { ...defaults['ai-camp-s1'], ...(parsed['ai-camp-s1'] || {}) },
      'git-commit-ep13':
        !parsed['git-commit-ep13']?.errMsg ||
        !parsed['git-commit-ep13']?.twistGalau ||
        !parsed['git-commit-ep13']?.outroIkhlas
          ? defaults['git-commit-ep13']
          : { ...defaults['git-commit-ep13'], ...(parsed['git-commit-ep13'] || {}) },
      'ai-camp-mahasiswa':
        !parsed['ai-camp-mahasiswa']?.mhsHook ||
        !parsed['ai-camp-mahasiswa']?.mhsCta
          ? defaults['ai-camp-mahasiswa']
          : { ...defaults['ai-camp-mahasiswa'], ...(parsed['ai-camp-mahasiswa'] || {}) },
    };
  } catch {
    return defaults;
  }
};

const formatClockSec = (totalSec: number): string => {
  const safe = Math.max(0, Math.round(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const CHAPTER_EXPRESSIVE_CUES: Record<string, string> = {
  hook: 'Punchy, playful, relatable surprise in the opening question, dramatic pause on key warning, then warm reassuring energy',
  pillars: 'Bright, upbeat rhythm counting off the main pillars with lively rising inflection and a satisfying finish',
  confused: 'Empathetic, relatable beginner struggle tone turning reassuring at the end',
  languages: 'Confident mentor vibe with crisp emphasis on Tips and strong vocal separation across choices',
  problem: 'Expressive mock-shock and relatable humor, rising tension on Hasilnya?, short pause before a punchy dramatic reveal',
  framework: 'Excited breakthrough reveal tone, energetic punch on key numbers, steady motivating cadence on action steps',
  styling: 'Upbeat level-up enthusiasm, lively smile and brisk clear delivery highlighting speed and clean results',
  workflow: 'Fast energetic momentum, crisp punch on each tool, playful sharp warning on the contrast line',
  cta: 'Warm, inspiring, celebratory closing crescendo with crisp friendly call-to-action',
  vibeSolution: 'Bright upbeat tech creator tone introducing Figma and Google Stitch cleanly, energetic cadence on tampilan website responsif langsung kebentuk blok demi blok',
  vibeClaude: 'Focused hands-on builder vibe mentioning Antigravity and Cursor, crisp emphasis on Kerjakan Fitur #1 saja and sampai seratus persen',
  vibePrd: 'Clear confident rhythm highlighting Supabase database connection, smooth rising finish on Database Ready',
  vibeCursor: 'Crisp reassuring verification pace emphasizing nol error, then quick celebratory snap on simpan seluruh foldernya ke GitHub',
  vibeResult: 'Excited launch countdown energy, tactile emphasis on klik tombol Deploy, bright joyful lift on langsung aktif dan bisa dibuka siapa saja',
  resPerplexity: 'Upbeat tech mentor rhythm, crisp emphasis on Perplexity and link sumber asli, warm reassuring tone on freemium',
  resNotebook: 'Engaging academic discovery tone, clear cadence ticking off judul jurnal, metode, dan temuan, bright punch on basic gratis!',
  resChatgpt: 'Energetic reveal tone building excitement to YES 82 persen!, reassuring crisp note on gratis terbatas',
  resClaude: 'Smooth structured flowchart pacing across Perplexity, Elicit, and Consensus',
  resPrd: 'Serious yet friendly mentor reminder on opening the real PDF to verify and rewriting in your own words',
  resRecap: 'Fast punchy summary ticking cleanly across Perplexity, Elicit, and Consensus — semuanya freemium!',
  battleJadulTools: 'Fast energetic list calling out VS Code polos, Sublime Text, and Vim, bright upbeat punch on 100% gratis dan super ringan!',
  battleJadulProsCons: 'Warm approving cadence on logika tajam karena ngetik manual, playful contrast drop on minusnya makan waktu',
  battleAgentTools: 'High-energy modern tech reveal ticking across Cursor, Windsurf, Kiro, and Antigravity, clear crisp emphasis on freemium',
  battleAgentProsCons: 'Excited speed on edit banyak file sekaligus, sharp dramatic warning on gampang penuh bug tanpa dasar kuat',
  ftGrid: 'Energetic assembly cadence highlighting free tier stack for tugas, skripsi, and portfolio',
  ftUi: 'Bright energetic student-friendly pace introducing Figma and Stitch UI design',
  ftHost: 'Upbeat fast-paced deploy reveal for Vercel and Cloudflare',
  ftBackend: 'Clear confident delivery calling out Supabase database for clean project data',
  ftAuth: 'Upbeat bonus reveal tone highlighting built-in authentication and file storage',
  gitStatus: 'Clear calm rescue pacing for mantra pertama git status, emphasizing checking files before commit',
  gitBranch: 'Reassuring smart energy explaining git branch separation so main code stays 100% safe',
  gitStash: 'Relatable urgent cadence for git stash hiding half-finished work cleanly',
  gitLogRevert: 'Satisfying problem-solver energy pairing git log and git revert without erasing team history',
  s1Paths: 'Crisp inspiring tone comparing AI Engineer and Data Science for university students',
  s1Pain: 'Empathetic relatable student cadence calling out heavy theory, empty portfolio, and costly bootcamps',
  s1Solution: 'Excited breakthrough delivery announcing AI Camp x DBS Foundation 100% free for all S1/D3/D4 majors',
  s1Sks: 'High-energy punchy delivery celebrating konversi hingga 20 SKS, Capstone UMKM, and Bank DBS mentors',
  s1Timeline: 'Urgent friendly calendar reminder highlighting SMK closed Dec 31 while S1 stays open until Jan 31, 2027',
  s1Mission: 'Clear upbeat step-by-step cadence for registration link and completing Mission 1 Financial Literacy + Inspirational',
};

const PLAYER_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
};

export const BeatSyncPreviewerView: React.FC<BeatSyncPreviewerViewProps> = ({
  pendingPreset,
  onPresetApplied,
  pendingVoiceSample,
  onVoiceSampleApplied,
}) => {
  const { toast } = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const onPresetAppliedRef = useRef(onPresetApplied);
  onPresetAppliedRef.current = onPresetApplied;
  const onVoiceSampleAppliedRef = useRef(onVoiceSampleApplied);
  onVoiceSampleAppliedRef.current = onVoiceSampleApplied;
  const lastAppliedPresetRef = useRef<ExternalPresetPayload | null>(null);
  const lastAppliedVoiceRef = useRef<{ url: string; label: string } | null>(null);
  const playerRef = useRef<PlayerRef | null>(null);
  const tapTimesRef = useRef<number[]>([]);
  const lastBeatFiredRef = useRef<number>(-1);
  const lastSpokenChapterRef = useRef<number>(-1);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const previewTimerRef = useRef<number | null>(null);
  const previewPlayPromiseRef = useRef<Promise<void> | null>(null);

  const stopPreviewAudio = useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    const currentAudio = previewAudioRef.current;
    if (currentAudio) {
      const playPromise = previewPlayPromiseRef.current;
      if (playPromise) {
        playPromise
          .then(() => {
            try {
              currentAudio.pause();
            } catch {
              // Abaikan jika pemutar telah dijeda
            }
          })
          .catch(() => {
            // Abaikan AbortError pembatalan pemutaran
          });
      } else {
        try {
          currentAudio.pause();
        } catch {
          // Abaikan
        }
      }
      currentAudio.currentTime = 0;
      previewAudioRef.current = null;
      previewPlayPromiseRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  useEffect(() => {
    return () => {
      stopPreviewAudio();
    };
  }, [stopPreviewAudio]);

  const [projectPreset, setProjectPreset] = useState<ProjectPreset>('programming');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  // State Tempo, Backsound & Audio bersama
  const [bpm, setBpm] = useState(120);
  const [backsoundPreset, setBacksoundPreset] =
    useState<BacksoundPreset>('ai-camp-groove');
  const [backsoundVolume, setBacksoundVolume] = useState(0.24);
  const [plotTwistAudioUrl, setPlotTwistAudioUrl] = useState<string | null>(null);
  const [plotTwistAudioLabel, setPlotTwistAudioLabel] = useState<string>('');
  const [plotTwistAudioVolume, setPlotTwistAudioVolume] = useState(0.92);
  const [plotTwistStartSec, setPlotTwistStartSec] = useState(27.0);
  const [plotTwistOffsetSec, setPlotTwistOffsetSec] = useState(157);
  const [plotTwistDurationSec, setPlotTwistDurationSec] = useState(241);
  const [isSavingPlotTwist, setIsSavingPlotTwist] = useState(false);
  const plotTwistInputRef = useRef<HTMLInputElement | null>(null);
  const plotTwistPreviewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [enableSfx, setEnableSfx] = useState(true);
  const [mascotExpression, setMascotExpression] = useState<
    MascotExpression | 'auto'
  >('auto');
  useEffect(() => {
    let cancelled = false;
    fetch('/api/ep13-plot-twist-audio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { exists?: boolean; url?: string; fileName?: string } | null) => {
        if (cancelled || !data?.exists || !data.url) return;
        setPlotTwistAudioUrl(data.url);
        setPlotTwistAudioLabel(data.fileName || 'Audio Plot Twist');
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  const [showBeatHud, setShowBeatHud] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [metronomeEnabled, setMetronomeEnabled] = useState(false);
  const [audioAnalysis, setAudioAnalysis] = useState<AudioAnalysisResult | null>(
    null
  );
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isAnalyzingAudio, setIsAnalyzingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  // State Dubbing Transkrip & Sumber Audio per Preset
  const [storyPreset, setStoryPreset] = useState<
    | 'programming'
    | 'ai-dicoding'
    | 'ai-camp-dbs'
    | 'ai-hallucination'
    | 'ai-study-modes'
    | 'ai-rtf-prompt'
    | 'ai-vibe-coding'
    | 'ai-research-tools'
    | 'editor-vs-agent'
    | 'free-tier-rp0'
    | 'git-rescue'
    | 'ai-camp-s1'
    | 'git-commit-ep13'
    | 'ai-camp-mahasiswa'
  >('ai-camp-mahasiswa');
  const [scriptsByPreset, setScriptsByPreset] = useState<ScriptsByPresetMap>(
    loadInitialScriptsByPreset
  );
  const [isVoiceStyleLocked, setIsVoiceStyleLocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(VO_STYLE_LOCK_STORAGE_KEY) !== 'false';
  });
  const [dubbingVoice, setDubbingVoice] = useState<DubbingVoice>(LOCKED_VO_VOICE);
  const [dubbingStyle, setDubbingStyle] = useState(LOCKED_VO_STYLE);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        VO_STYLE_LOCK_STORAGE_KEY,
        isVoiceStyleLocked ? 'true' : 'false'
      );
    } catch {
      // Abaikan jika penyimpanan lokal penuh
    }
  }, [isVoiceStyleLocked]);

  // Sistem Kunci Episode (persistensi localStorage + server .uploads/episode-locks.json)
  const [lockedEpisodeIds, setLockedEpisodeIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(EPISODE_LOCKS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });
  const [episodeNavFilter, setEpisodeNavFilter] = useState<'all' | 'locked'>('all');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/episode-locks')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { lockedIds?: unknown } | null) => {
        if (cancelled || !data || !Array.isArray(data.lockedIds)) return;
        const clean = data.lockedIds.filter(
          (id): id is string => typeof id === 'string'
        );
        setLockedEpisodeIds(clean);
        try {
          window.localStorage.setItem(
            EPISODE_LOCKS_STORAGE_KEY,
            JSON.stringify(clean)
          );
        } catch {
          // Abaikan
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const activeEpisodeKey = projectPreset === 'loka' ? 'loka' : storyPreset;
  const isActiveEpisodeLocked = lockedEpisodeIds.includes(activeEpisodeKey);

  const toggleEpisodeLock = (episodeId: string = activeEpisodeKey) => {
    const item = EPISODE_NAV_ITEMS.find((ep) => ep.id === episodeId);
    const label = item ? `${item.num}. ${item.label}` : episodeId;
    setLockedEpisodeIds((prev) => {
      const exists = prev.includes(episodeId);
      const next = exists
        ? prev.filter((id) => id !== episodeId)
        : [...prev, episodeId];
      try {
        window.localStorage.setItem(
          EPISODE_LOCKS_STORAGE_KEY,
          JSON.stringify(next)
        );
      } catch {
        // Abaikan
      }
      void fetch('/api/episode-locks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lockedIds: next }),
      }).catch(() => {});
      if (exists) {
        toast.info(
          'Kunci Episode Dibuka',
          `${label} sekarang bisa diedit lagi jika diperlukan.`
        );
      } else {
        toast.success(
          'Episode Dikunci',
          `${label} terlindungi — teks, suara VO, dan audio eksternal tidak bisa berubah secara tidak sengaja.`
        );
      }
      return next;
    });
  };

  const handleToggleVoiceStyleLock = () => {
    setIsVoiceStyleLocked((prev) => {
      const next = !prev;
      if (next) {
        setDubbingVoice(LOCKED_VO_VOICE);
        setDubbingStyle(LOCKED_VO_STYLE);
      }
      return next;
    });
  };
  const [generatedClipsByPreset, setGeneratedClipsByPreset] = useState<{
    programming: Record<string, GeneratedClipState>;
    'ai-dicoding': Record<string, GeneratedClipState>;
    'ai-camp-dbs': Record<string, GeneratedClipState>;
    'ai-hallucination': Record<string, GeneratedClipState>;
    'ai-study-modes': Record<string, GeneratedClipState>;
    'ai-rtf-prompt': Record<string, GeneratedClipState>;
    'ai-vibe-coding': Record<string, GeneratedClipState>;
    'ai-research-tools': Record<string, GeneratedClipState>;
    'editor-vs-agent': Record<string, GeneratedClipState>;
    'free-tier-rp0': Record<string, GeneratedClipState>;
    'git-rescue': Record<string, GeneratedClipState>;
    'ai-camp-s1': Record<string, GeneratedClipState>;
    'git-commit-ep13': Record<string, GeneratedClipState>;
    'ai-camp-mahasiswa': Record<string, GeneratedClipState>;
  }>({
    programming: {},
    'ai-dicoding': {},
    'ai-camp-dbs': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-ai-camp-ch01.mp3',
        base64Wav: '',
        durationSec: 6.14,
        sourceText: AI_CAMP_DBS_CHAPTERS[0].voScript,
      },
      pillars: {
        chapterId: 'pillars',
        audioUrl: '/assets/clip-ai-camp-ch02.mp3',
        base64Wav: '',
        durationSec: 9.72,
        sourceText: AI_CAMP_DBS_CHAPTERS[1].voScript,
      },
      confused: {
        chapterId: 'confused',
        audioUrl: '/assets/clip-ai-camp-ch03.mp3',
        base64Wav: '',
        durationSec: 10.95,
        sourceText: AI_CAMP_DBS_CHAPTERS[2].voScript,
      },
      languages: {
        chapterId: 'languages',
        audioUrl: '/assets/clip-ai-camp-ch04.mp3',
        base64Wav: '',
        durationSec: 12.23,
        sourceText: AI_CAMP_DBS_CHAPTERS[3].voScript,
      },
      problem: {
        chapterId: 'problem',
        audioUrl: '/assets/clip-ai-camp-ch05.mp3',
        base64Wav: '',
        durationSec: 10.61,
        sourceText: AI_CAMP_DBS_CHAPTERS[4].voScript,
      },
      framework: {
        chapterId: 'framework',
        audioUrl: '/assets/clip-ai-camp-ch06.mp3',
        base64Wav: '',
        durationSec: 10.29,
        sourceText: AI_CAMP_DBS_CHAPTERS[5].voScript,
      },
      styling: {
        chapterId: 'styling',
        audioUrl: '/assets/clip-ai-camp-ch07.mp3',
        base64Wav: '',
        durationSec: 10.61,
        sourceText: AI_CAMP_DBS_CHAPTERS[6].voScript,
      },
      workflow: {
        chapterId: 'workflow',
        audioUrl: '/assets/clip-ai-camp-ch08.mp3',
        base64Wav: '',
        durationSec: 13.51,
        sourceText: AI_CAMP_DBS_CHAPTERS[7].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-ai-camp-ch09.mp3',
        base64Wav: '',
        durationSec: 9.69,
        sourceText: AI_CAMP_DBS_CHAPTERS[8].voScript,
      },
    },
    'ai-hallucination': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-hallucination-ch01.mp3',
        base64Wav: '',
        durationSec: 11.49,
        sourceText: AI_HALLUCINATION_CHAPTERS[0].voScript,
      },
      pillars: {
        chapterId: 'pillars',
        audioUrl: '/assets/clip-hallucination-ch02.mp3',
        base64Wav: '',
        durationSec: 11.76,
        sourceText: AI_HALLUCINATION_CHAPTERS[1].voScript,
      },
      languages: {
        chapterId: 'languages',
        audioUrl: '/assets/clip-hallucination-ch03.mp3',
        base64Wav: '',
        durationSec: 8.86,
        sourceText: AI_HALLUCINATION_CHAPTERS[2].voScript,
      },
      problem: {
        chapterId: 'problem',
        audioUrl: '/assets/clip-hallucination-ch04.mp3',
        base64Wav: '',
        durationSec: 12.43,
        sourceText: AI_HALLUCINATION_CHAPTERS[3].voScript,
      },
      framework: {
        chapterId: 'framework',
        audioUrl: '/assets/clip-hallucination-ch05.mp3',
        base64Wav: '',
        durationSec: 19.85,
        sourceText: AI_HALLUCINATION_CHAPTERS[4].voScript,
      },
      workflow: {
        chapterId: 'workflow',
        audioUrl: '/assets/clip-hallucination-ch06.mp3',
        base64Wav: '',
        durationSec: 9.61,
        sourceText: AI_HALLUCINATION_CHAPTERS[5].voScript,
      },
    },
    'ai-study-modes': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-study-modes-ch01.mp3',
        base64Wav: '',
        durationSec: 9.06,
        sourceText: AI_STUDY_MODES_CHAPTERS[0].voScript,
      },
      tutor: {
        chapterId: 'tutor',
        audioUrl: '/assets/clip-study-modes-ch02.mp3',
        base64Wav: '',
        durationSec: 10.55,
        sourceText: AI_STUDY_MODES_CHAPTERS[1].voScript,
      },
      quiz: {
        chapterId: 'quiz',
        audioUrl: '/assets/clip-study-modes-ch03.mp3',
        base64Wav: '',
        durationSec: 11.28,
        sourceText: AI_STUDY_MODES_CHAPTERS[2].voScript,
      },
      summary: {
        chapterId: 'summary',
        audioUrl: '/assets/clip-study-modes-ch04.mp3',
        base64Wav: '',
        durationSec: 12.3,
        sourceText: AI_STUDY_MODES_CHAPTERS[3].voScript,
      },
      debate: {
        chapterId: 'debate',
        audioUrl: '/assets/clip-study-modes-ch05.mp3',
        base64Wav: '',
        durationSec: 12.62,
        sourceText: AI_STUDY_MODES_CHAPTERS[4].voScript,
      },
      recap: {
        chapterId: 'recap',
        audioUrl: '/assets/clip-study-modes-ch06.mp3',
        base64Wav: '',
        durationSec: 12.83,
        sourceText: AI_STUDY_MODES_CHAPTERS[5].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-study-modes-ch07.mp3',
        base64Wav: '',
        durationSec: 8.33,
        sourceText: AI_STUDY_MODES_CHAPTERS[6].voScript,
      },
    },
    'ai-rtf-prompt': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-rtf-ch01.mp3',
        base64Wav: '',
        durationSec: 7.42,
        sourceText: AI_RTF_PROMPT_CHAPTERS[0].voScript,
      },
      rtfRole: {
        chapterId: 'rtfRole',
        audioUrl: '/assets/clip-rtf-ch02.mp3',
        base64Wav: '',
        durationSec: 6.61,
        sourceText: AI_RTF_PROMPT_CHAPTERS[1].voScript,
      },
      rtfTask: {
        chapterId: 'rtfTask',
        audioUrl: '/assets/clip-rtf-ch03.mp3',
        base64Wav: '',
        durationSec: 8.28,
        sourceText: AI_RTF_PROMPT_CHAPTERS[2].voScript,
      },
      rtfFormat: {
        chapterId: 'rtfFormat',
        audioUrl: '/assets/clip-rtf-ch04.mp3',
        base64Wav: '',
        durationSec: 6.61,
        sourceText: AI_RTF_PROMPT_CHAPTERS[3].voScript,
      },
      rtfBonus: {
        chapterId: 'rtfBonus',
        audioUrl: '/assets/clip-rtf-ch05.mp3',
        base64Wav: '',
        durationSec: 7.21,
        sourceText: AI_RTF_PROMPT_CHAPTERS[4].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-rtf-ch06.mp3',
        base64Wav: '',
        durationSec: 5.85,
        sourceText: AI_RTF_PROMPT_CHAPTERS[5].voScript,
      },
    },
    'ai-vibe-coding': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-vibecoding-v4-ch01.mp3',
        base64Wav: '',
        durationSec: 5.46,
        sourceText: AI_VIBE_CODING_CHAPTERS[0].voScript,
      },
      problem: {
        chapterId: 'problem',
        audioUrl: '/assets/clip-vibecoding-v4-ch02.mp3',
        base64Wav: '',
        durationSec: 8.83,
        sourceText: AI_VIBE_CODING_CHAPTERS[1].voScript,
      },
      vibeClaude: {
        chapterId: 'vibeClaude',
        audioUrl: '/assets/clip-vibecoding-v4-ch03.mp3',
        base64Wav: '',
        durationSec: 7.42,
        sourceText: AI_VIBE_CODING_CHAPTERS[2].voScript,
      },
      vibePrd: {
        chapterId: 'vibePrd',
        audioUrl: '/assets/clip-vibecoding-v4-ch04.mp3',
        base64Wav: '',
        durationSec: 6.16,
        sourceText: AI_VIBE_CODING_CHAPTERS[3].voScript,
      },
      vibeResult: {
        chapterId: 'vibeResult',
        audioUrl: '/assets/clip-vibecoding-v4-ch05.mp3',
        base64Wav: '',
        durationSec: 5.88,
        sourceText: AI_VIBE_CODING_CHAPTERS[4].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-vibecoding-v4-ch06.mp3',
        base64Wav: '',
        durationSec: 6.77,
        sourceText: AI_VIBE_CODING_CHAPTERS[5].voScript,
      },
    },
    'ai-research-tools': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-airesearch-v3-ch01.mp3',
        base64Wav: '',
        durationSec: 6.71,
        sourceText: AI_RESEARCH_TOOLS_CHAPTERS[0].voScript,
      },
      resPerplexity: {
        chapterId: 'resPerplexity',
        audioUrl: '/assets/clip-airesearch-v3-ch02.mp3',
        base64Wav: '',
        durationSec: 9.93,
        sourceText: AI_RESEARCH_TOOLS_CHAPTERS[1].voScript,
      },
      resNotebook: {
        chapterId: 'resNotebook',
        audioUrl: '/assets/clip-airesearch-v3-ch03.mp3',
        base64Wav: '',
        durationSec: 9.35,
        sourceText: AI_RESEARCH_TOOLS_CHAPTERS[2].voScript,
      },
      resChatgpt: {
        chapterId: 'resChatgpt',
        audioUrl: '/assets/clip-airesearch-v3-ch04.mp3',
        base64Wav: '',
        durationSec: 9.98,
        sourceText: AI_RESEARCH_TOOLS_CHAPTERS[3].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-airesearch-v4-ch05.mp3',
        base64Wav: '',
        durationSec: 3.66,
        sourceText: AI_RESEARCH_TOOLS_CHAPTERS[4].voScript,
      },
    },
    'editor-vs-agent': {},
    'free-tier-rp0': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-freetier-ch01.mp3',
        base64Wav: '',
        durationSec: 3.97,
        sourceText: FREE_TIER_RP0_CHAPTERS[0].voScript,
      },
      ftGrid: {
        chapterId: 'ftGrid',
        audioUrl: '/assets/clip-freetier-ch02.mp3',
        base64Wav: '',
        durationSec: 4.81,
        sourceText: FREE_TIER_RP0_CHAPTERS[1].voScript,
      },
      ftUi: {
        chapterId: 'ftUi',
        audioUrl: '/assets/clip-freetier-ch03.mp3?v=2',
        base64Wav: '',
        durationSec: 12.77,
        sourceText: FREE_TIER_RP0_CHAPTERS[2].voScript,
      },
      ftHost: {
        chapterId: 'ftHost',
        audioUrl: '/assets/clip-freetier-ch04.mp3?v=2',
        base64Wav: '',
        durationSec: 13.49,
        sourceText: FREE_TIER_RP0_CHAPTERS[3].voScript,
      },
      ftBackend: {
        chapterId: 'ftBackend',
        audioUrl: '/assets/clip-freetier-ch05.mp3?v=2',
        base64Wav: '',
        durationSec: 11.64,
        sourceText: FREE_TIER_RP0_CHAPTERS[4].voScript,
      },
      ftAuth: {
        chapterId: 'ftAuth',
        audioUrl: '/assets/clip-freetier-ch06.mp3?v=2',
        base64Wav: '',
        durationSec: 11.42,
        sourceText: FREE_TIER_RP0_CHAPTERS[5].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-freetier-ch07.mp3',
        base64Wav: '',
        durationSec: 5.59,
        sourceText: FREE_TIER_RP0_CHAPTERS[6].voScript,
      },
    },
    'git-rescue': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-git-ch01.mp3?v=2',
        base64Wav: '',
        durationSec: 9.05,
        sourceText: GIT_RESCUE_CHAPTERS[0].voScript,
      },
      gitLocal: {
        chapterId: 'gitLocal',
        audioUrl: '/assets/clip-git-ch02.mp3',
        base64Wav: '',
        durationSec: 8.4,
        sourceText: GIT_RESCUE_CHAPTERS[1].voScript,
      },
      gitPurpose: {
        chapterId: 'gitPurpose',
        audioUrl: '/assets/clip-git-ch03.mp3',
        base64Wav: '',
        durationSec: 9.79,
        sourceText: GIT_RESCUE_CHAPTERS[2].voScript,
      },
      gitSim: {
        chapterId: 'gitSim',
        audioUrl: '/assets/clip-git-ch04.mp3',
        base64Wav: '',
        durationSec: 15.53,
        sourceText: GIT_RESCUE_CHAPTERS[3].voScript,
      },
      gitCloud: {
        chapterId: 'gitCloud',
        audioUrl: '/assets/clip-git-ch05.mp3',
        base64Wav: '',
        durationSec: 10.37,
        sourceText: GIT_RESCUE_CHAPTERS[4].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-git-ch06.mp3?v=2',
        base64Wav: '',
        durationSec: 10.9,
        sourceText: GIT_RESCUE_CHAPTERS[5].voScript,
      },
    },
    'ai-camp-s1': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-git6-ch01.mp3?v=5',
        base64Wav: '',
        durationSec: 7.3,
        sourceText: AI_CAMP_S1_CHAPTERS[0].voScript,
      },
      g6Intro: {
        chapterId: 'g6Intro',
        audioUrl: '/assets/clip-git6-ch02.mp3?v=3',
        base64Wav: '',
        durationSec: 5.16,
        sourceText: AI_CAMP_S1_CHAPTERS[1].voScript,
      },
      g6Init: {
        chapterId: 'g6Init',
        audioUrl: '/assets/clip-git6-ch03.mp3?v=3',
        base64Wav: '',
        durationSec: 4.06,
        sourceText: AI_CAMP_S1_CHAPTERS[2].voScript,
      },
      g6Status: {
        chapterId: 'g6Status',
        audioUrl: '/assets/clip-git6-ch04.mp3?v=3',
        base64Wav: '',
        durationSec: 5.38,
        sourceText: AI_CAMP_S1_CHAPTERS[3].voScript,
      },
      g6Add: {
        chapterId: 'g6Add',
        audioUrl: '/assets/clip-git6-ch05.mp3?v=3',
        base64Wav: '',
        durationSec: 4.92,
        sourceText: AI_CAMP_S1_CHAPTERS[4].voScript,
      },
      g6Commit: {
        chapterId: 'g6Commit',
        audioUrl: '/assets/clip-git6-ch06.mp3?v=3',
        base64Wav: '',
        durationSec: 5.69,
        sourceText: AI_CAMP_S1_CHAPTERS[5].voScript,
      },
      g6Push: {
        chapterId: 'g6Push',
        audioUrl: '/assets/clip-git6-ch07.mp3?v=3',
        base64Wav: '',
        durationSec: 4.51,
        sourceText: AI_CAMP_S1_CHAPTERS[6].voScript,
      },
      g6Pull: {
        chapterId: 'g6Pull',
        audioUrl: '/assets/clip-git6-ch08.mp3?v=3',
        base64Wav: '',
        durationSec: 4.7,
        sourceText: AI_CAMP_S1_CHAPTERS[7].voScript,
      },
      cta: {
        chapterId: 'cta',
        audioUrl: '/assets/clip-git6-ch09.mp3?v=4',
        base64Wav: '',
        durationSec: 6.29,
        sourceText: AI_CAMP_S1_CHAPTERS[8].voScript,
      },
    },
    'git-commit-ep13': {
      hook: {
        chapterId: 'hook',
        audioUrl: '/assets/clip-ep13-ch01.mp3',
        base64Wav: '',
        durationSec: 5.69,
        sourceText: GIT_COMMIT_EP13_CHAPTERS[0].voScript,
      },
      errMsg: {
        chapterId: 'errMsg',
        audioUrl: '/assets/clip-ep13-ch02.mp3',
        base64Wav: '',
        durationSec: 5.81,
        sourceText: GIT_COMMIT_EP13_CHAPTERS[1].voScript,
      },
      errBig: {
        chapterId: 'errBig',
        audioUrl: '/assets/clip-ep13-ch03.mp3',
        base64Wav: '',
        durationSec: 6.29,
        sourceText: GIT_COMMIT_EP13_CHAPTERS[2].voScript,
      },
      errStatus: {
        chapterId: 'errStatus',
        audioUrl: '/assets/clip-ep13-ch04.mp3',
        base64Wav: '',
        durationSec: 6.62,
        sourceText: GIT_COMMIT_EP13_CHAPTERS[3].voScript,
      },
      twistGalau: {
        chapterId: 'twistGalau',
        audioUrl: '/assets/clip-ep13-ch05.mp3',
        base64Wav: '',
        durationSec: 13.34,
        sourceText: GIT_COMMIT_EP13_CHAPTERS[4].voScript,
      },
      outroIkhlas: {
        chapterId: 'outroIkhlas',
        audioUrl: '/assets/clip-ep13-ch06.mp3',
        base64Wav: '',
        durationSec: 12.53,
        sourceText: GIT_COMMIT_EP13_CHAPTERS[5].voScript,
      },
    },
    'ai-camp-mahasiswa': {
      mhsHook: {
        chapterId: 'mhsHook',
        audioUrl: '/assets/clip-mhs-ch01.mp3',
        base64Wav: '',
        durationSec: 7.54,
        sourceText: AI_CAMP_MAHASISWA_CHAPTERS[0].voScript,
      },
      mhsTrack: {
        chapterId: 'mhsTrack',
        audioUrl: '/assets/clip-mhs-ch02.mp3',
        base64Wav: '',
        durationSec: 7.85,
        sourceText: AI_CAMP_MAHASISWA_CHAPTERS[1].voScript,
      },
      mhsBenefit: {
        chapterId: 'mhsBenefit',
        audioUrl: '/assets/clip-mhs-ch03.mp3',
        base64Wav: '',
        durationSec: 8.98,
        sourceText: AI_CAMP_MAHASISWA_CHAPTERS[2].voScript,
      },
      mhsDeadline: {
        chapterId: 'mhsDeadline',
        audioUrl: '/assets/clip-mhs-ch04.mp3',
        base64Wav: '',
        durationSec: 11.71,
        sourceText: AI_CAMP_MAHASISWA_CHAPTERS[3].voScript,
      },
      mhsCta: {
        chapterId: 'mhsCta',
        audioUrl: '/assets/clip-mhs-ch05.mp3',
        base64Wav: '',
        durationSec: 7.97,
        sourceText: AI_CAMP_MAHASISWA_CHAPTERS[4].voScript,
      },
    },
  });
  const [generatingProgress, setGeneratingProgress] = useState<string | null>(
    null
  );
  const [dubbingError, setDubbingError] = useState<string | null>(null);
  const [browserSpeechEnabled, setBrowserSpeechEnabled] = useState(false);
  const [copiedTranscriptKey, setCopiedTranscriptKey] = useState<string | null>(null);
  const [dubbingSourceMode, setDubbingSourceMode] = useState<'mp3' | 'ai'>('ai');
  const [masterAudioByPreset, setMasterAudioByPreset] = useState<{
    programming: { url: string | null; label: string };
    'ai-dicoding': { url: string | null; label: string };
    'ai-camp-dbs': { url: string | null; label: string };
    'ai-hallucination': { url: string | null; label: string };
    'ai-study-modes': { url: string | null; label: string };
    'ai-rtf-prompt': { url: string | null; label: string };
    'ai-vibe-coding': { url: string | null; label: string };
    'ai-research-tools': { url: string | null; label: string };
    'editor-vs-agent': { url: string | null; label: string };
    'free-tier-rp0': { url: string | null; label: string };
    'git-rescue': { url: string | null; label: string };
    'ai-camp-s1': { url: string | null; label: string };
    'git-commit-ep13': { url: string | null; label: string };
    'ai-camp-mahasiswa': { url: string | null; label: string };
  }>({
    programming: {
      url: DEFAULT_USER_DUBBING_MP3,
      label: 'suara_2_ku (80.6d · Natural & Dinamis)',
    },
    'ai-dicoding': {
      url: DEFAULT_AI_DICODING_DUBBING_MP3,
      label: 'dubbing-ai-dicoding (57.6d · Waveno.ai)',
    },
    'ai-camp-dbs': {
      url: DEFAULT_AI_CAMP_DBS_DUBBING_MP3,
      label: 'dubbing-ai-camp-dbs (96.4d · Voice Over AI)',
    },
    'ai-hallucination': {
      url: DEFAULT_AI_HALLUCINATION_DUBBING_MP3,
      label: 'dubbing-ai-hallucination (76.9d · Waveno.ai)',
    },
    'ai-study-modes': {
      url: DEFAULT_AI_STUDY_MODES_DUBBING_MP3,
      label: 'dubbing-ai-study-modes (79.0d · Voice Over AI)',
    },
    'ai-rtf-prompt': {
      url: null,
      label: '6/6 klip VO AI siap (Puck · Gaya Terkunci)',
    },
    'ai-vibe-coding': {
      url: null,
      label: '6/6 klip VO cepat & padat (Puck · 43d · High Retention)',
    },
    'ai-research-tools': {
      url: null,
      label: '5/5 klip VO siap (Puck · 42d · Save & Follow)',
    },
    'editor-vs-agent': {
      url: null,
      label: 'Naskah 6 babak (40d) siap · Menunggu generate VO AI',
    },
    'free-tier-rp0': {
      url: null,
      label: '7/7 klip VO siap (Puck · Rp0 Stack)',
    },
    'git-rescue': {
      url: null,
      label: '6/6 klip VO siap (Puck · Git vs GitHub vs GitLab)',
    },
    'ai-camp-s1': {
      url: null,
      label: '9/9 klip VO siap (Puck · 6 Perintah Git Pemula)',
    },
    'git-commit-ep13': {
      url: null,
      label: '6/6 klip VO ekspresif siap (Puck · 65d · Sinkron)',
    },
    'ai-camp-mahasiswa': {
      url: null,
      label: '5/5 klip VO siap (Puck · 47d · Fokus Mahasiswa)',
    },
  });

  const chapterScripts = scriptsByPreset[storyPreset];
  const generatedClips = generatedClipsByPreset[storyPreset];
  const masterMp3Url = masterAudioByPreset[storyPreset].url;
  const masterMp3Label = masterAudioByPreset[storyPreset].label;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        CUSTOM_SCRIPTS_STORAGE_KEY,
        JSON.stringify(scriptsByPreset)
      );
    } catch {
      // Abaikan jika penyimpanan lokal penuh
    }
  }, [scriptsByPreset]);

  // State Ekspor Video MP4
  const [exportQuality, setExportQuality] = useState<'fast' | 'tiktok' | 'hd'>('tiktok');
  const [includeHudInExport, setIncludeHudInExport] = useState(false);
  const [renderJob, setRenderJob] = useState<{
    id: string;
    status: 'preparing' | 'bundling' | 'rendering' | 'done' | 'error';
    progress: number;
    renderedFrames?: number;
    totalFrames?: number;
    stageLabel: string;
    error?: string;
  } | null>(null);
  const [downloadBlobUrl, setDownloadBlobUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState<string>(
    'animasi-dasar-pemrograman.mp4'
  );
  const pollTimerRef = useRef<number | null>(null);
  const pollSessionRef = useRef(0);
  const audioUrlRef = useRef<string | null>(null);
  const downloadBlobUrlRef = useRef<string | null>(null);
  const masterAudioByPresetRef = useRef(masterAudioByPreset);
  const generatedClipsByPresetRef = useRef(generatedClipsByPreset);

  // State khusus Animasi Dasar Pemrograman (8 Babak) & AI Dicoding (7 Babak)
  const [progChapterMode, setProgChapterMode] =
    useState<ProgrammingChapterMode>('all');
  const [progTopText, setProgTopText] = useState('DASAR PEMROGRAMAN');
  const [progMainText, setProgMainText] = useState('BINGUNG MULAI');
  const [progAccentWord, setProgAccentWord] = useState('DARI MANA?');
  const [featuredLanguages, setFeaturedLanguages] = useState(
    'JavaScript, Python, Go, SQL'
  );
  const [featuredFrameworks, setFeaturedFrameworks] = useState(
    'React, Next.js, Vue, Laravel'
  );
  const [progTerminalCmd, setProgTerminalCmd] = useState(
    'Git  ·  Terminal  ·  DevTools'
  );
  const [progCtaHandle, setProgCtaHandle] = useState('@dev.pemula');

  const applyStoryPreset = (
    target:
      | 'programming'
      | 'ai-dicoding'
      | 'ai-camp-dbs'
      | 'ai-hallucination'
      | 'ai-study-modes'
      | 'ai-rtf-prompt'
      | 'ai-vibe-coding'
      | 'ai-research-tools'
      | 'editor-vs-agent'
      | 'free-tier-rp0'
      | 'git-rescue'
      | 'ai-camp-s1'
      | 'git-commit-ep13'
      | 'ai-camp-mahasiswa',
    override?: ExternalPresetPayload
  ) => {
    setProjectPreset('programming');
    setStoryPreset(target);
    setProgChapterMode('all');

    const savedReferral =
      typeof window !== 'undefined'
        ? window.localStorage.getItem(AI_CAMP_REFERRAL_STORAGE_KEY)?.trim() ||
          DEFAULT_AI_CAMP_REFERRAL_LINK
        : DEFAULT_AI_CAMP_REFERRAL_LINK;

    if (override) {
      setProgTopText(override.top);
      setProgMainText(override.main);
      setProgAccentWord(override.accent);
      setProgTerminalCmd(override.terminal);
      setProgCtaHandle(override.handle);
      if (override.chapterScripts) {
        setScriptsByPreset((prev) => ({
          ...prev,
          [target]: {
            ...prev[target],
            ...override.chapterScripts,
          },
        }));
      }
    } else if (target === 'ai-camp-dbs') {
      setProgTopText('WAWASAN KARIER & TEKNOLOGI 2026');
      setProgMainText('AI Engineer &');
      setProgAccentWord('Data Science');
      setProgTerminalCmd(savedReferral);
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'ai-dicoding') {
      setProgTopText('WAVENO.AI · AI CODING');
      setProgMainText('PAHAM LOGIKA');
      setProgAccentWord('ATAU COPY-PASTE?');
      setProgTerminalCmd('Role: Senior Dev · Konteks: Toko Online');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
    } else if (target === 'ai-hallucination') {
      setProgTopText('WAVENO.AI · LITERASI AI');
      setProgMainText('AWAS JEBAKAN');
      setProgAccentWord('HALUSINASI AI!');
      setProgTerminalCmd('Bilang Tidak Tahu · Cek Sumber · @waveno.ai');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'ai-study-modes') {
      setProgTopText('TIPS PENGGUNAAN AI');
      setProgMainText('4 MODE AI');
      setProgAccentWord('BELAJAR 3× CEPAT');
      setProgTerminalCmd('Tutor · Kuis · Ringkas · Debat');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'ai-rtf-prompt') {
      setProgTopText('RUMUS PROMPT R-T-F');
      setProgMainText('STOP PROMPT');
      setProgAccentWord('YANG KAKU!');
      setProgTerminalCmd('Role · Task · Format · Kritik Diri');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'ai-vibe-coding') {
      setProgTopText('VIBE CODING · IDE KE LIVE');
      setProgMainText('APAKAH KAMU TAHU');
      setProgAccentWord('VIBE CODING?');
      setProgTerminalCmd('Claude · ChatGPT · Figma · Stitch · Antigravity · Cursor · Supabase · GitHub · Vercel');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'ai-research-tools') {
      setProgTopText('RISET JURNAL · 3 AI TOOLS');
      setProgMainText('JANGAN ASAL');
      setProgAccentWord('CARI JURNAL');
      setProgTerminalCmd('Perplexity · Elicit · Consensus');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'editor-vs-agent') {
      setProgTopText('EDITOR JADUL VS AI AGENT');
      setProgMainText('KAMU BERTAHAN');
      setProgAccentWord('DI MANA?');
      setProgTerminalCmd('VS Code · Sublime · Vim vs Cursor · Windsurf · Kiro · Antigravity');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'free-tier-rp0') {
      setProgTopText('FREE TIER SAKTI · Rp 0');
      setProgMainText('STOP BAYAR');
      setProgAccentWord('JUTAAN!');
      setProgTerminalCmd('Figma · Stitch · Vercel · Cloudflare · Supabase · GitHub');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'git-rescue') {
      setProgTopText('GIT · GITHUB · GITLAB');
      setProgMainText('KENAL GIT');
      setProgAccentWord('DARI NOL');
      setProgTerminalCmd('Git (Lokal) → GitHub / GitLab (Cloud)');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    } else if (target === 'ai-camp-s1') {
      setProgTopText('PANDUAN GIT PEMULA');
      setProgMainText('6 PERINTAH GIT');
      setProgAccentWord('PALING PENTING');
      setProgTerminalCmd('init · status · add . · commit · push · pull');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(116);
      setBacksoundVolume((v) => (v < 0.16 ? 0.22 : v));
    } else if (target === 'git-commit-ep13') {
      setProgTopText('EPS 13 · GIT COMMIT');
      setProgMainText('3 KESALAHAN UMUM');
      setProgAccentWord('SAAT COMMIT');
      setProgTerminalCmd('git commit -m "ikhlas"');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('lofi');
      setBpm(110);
      setBacksoundVolume((v) => (v < 0.36 ? 0.36 : v));
    } else if (target === 'ai-camp-mahasiswa') {
      setProgTopText('AI CAMP · MAHASISWA');
      setProgMainText('BEASISWA AI');
      setProgAccentWord('100% GRATIS');
      setProgTerminalCmd('31 Jan 2027 · s/d 20 SKS');
      setProgCtaHandle(outroTemplate.handle || '@waveno.ai');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('ai-camp-groove');
      setBpm(120);
      setBacksoundVolume(0.24);
    } else {
      setProgTopText('DASAR PEMROGRAMAN');
      setProgMainText('BINGUNG MULAI');
      setProgAccentWord('DARI MANA?');
      setProgTerminalCmd('Git  ·  Terminal  ·  DevTools');
      setProgCtaHandle('@dev.pemula');
      setShowBeatHud(false);
      setShowSubtitles(false);
      setBacksoundPreset('tech-spark');
      setBpm(120);
      setBacksoundVolume((v) => (v < 0.2 ? 0.26 : v));
    }

    const hasAiForTarget =
      Object.keys(generatedClipsByPresetRef.current[target] || {}).length > 0;
    setDubbingSourceMode(
      hasAiForTarget ? 'ai' : masterAudioByPreset[target].url ? 'mp3' : 'ai'
    );
    setCurrentFrame(0);
    playerRef.current?.seekTo(0);
  };

  const storyPresetRef = useRef(storyPreset);
  storyPresetRef.current = storyPreset;
  const applyStoryPresetRef = useRef(applyStoryPreset);
  applyStoryPresetRef.current = applyStoryPreset;

  // Terapkan preset yang dikirim dari tab Ide Konten saat berpindah halaman
  useEffect(() => {
    if (!pendingPreset) {
      lastAppliedPresetRef.current = null;
      return;
    }
    if (lastAppliedPresetRef.current === pendingPreset) return;
    lastAppliedPresetRef.current = pendingPreset;
    applyStoryPresetRef.current(pendingPreset.preset, pendingPreset);
    onPresetAppliedRef.current?.();
  }, [pendingPreset]);

  // Terapkan sampel suara yang dikirim dari tab Voice Cloning
  useEffect(() => {
    if (!pendingVoiceSample) {
      lastAppliedVoiceRef.current = null;
      return;
    }
    if (lastAppliedVoiceRef.current === pendingVoiceSample) return;
    lastAppliedVoiceRef.current = pendingVoiceSample;
    const activeStory = storyPresetRef.current;
    setProjectPreset('programming');
    setMasterAudioByPreset((prev) => {
      const prevUrl = prev[activeStory].url;
      if (prevUrl && prevUrl.startsWith('blob:')) {
        URL.revokeObjectURL(prevUrl);
      }
      return {
        ...prev,
        [activeStory]: {
          url: pendingVoiceSample.url,
          label: pendingVoiceSample.label,
        },
      };
    });
    setDubbingSourceMode('mp3');
    setCurrentFrame(0);
    playerRef.current?.seekTo(0);
    toastRef.current.success(
      'Sampel Voice Cloning Aktif',
      `${pendingVoiceSample.label} dipasang ke timeline audio video.`
    );
    onVoiceSampleAppliedRef.current?.();
  }, [pendingVoiceSample]);

  const [outroTemplate, setOutroTemplate] = useState<OutroTemplateConfig>(() =>
    loadOutroTemplate()
  );

  const updateOutroTemplate = (patch: Partial<OutroTemplateConfig>) => {
    const next = { ...outroTemplate, ...patch };
    setOutroTemplate(next);
    saveOutroTemplate(next);
  };

  // Mendengarkan event load preset & update template penutup
  useEffect(() => {
    const handlePresetLoad = (e: Event) => {
      const customEvent = e as CustomEvent<ExternalPresetPayload>;
      if (customEvent.detail) {
        applyStoryPresetRef.current(customEvent.detail.preset, customEvent.detail);
      }
    };
    const handleOutroUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<OutroTemplateConfig>;
      if (customEvent.detail) {
        setOutroTemplate((prev) =>
          JSON.stringify(prev) === JSON.stringify(customEvent.detail)
            ? prev
            : customEvent.detail
        );
      }
    };
    window.addEventListener('motionforge-load-preset', handlePresetLoad);
    window.addEventListener(OUTRO_TEMPLATE_UPDATED_EVENT, handleOutroUpdate);
    return () => {
      window.removeEventListener('motionforge-load-preset', handlePresetLoad);
      window.removeEventListener(
        OUTRO_TEMPLATE_UPDATED_EVENT,
        handleOutroUpdate
      );
    };
  }, []);

  // State khusus Template Referensi Loka.Vista
  const [lokaSceneMode, setLokaSceneMode] = useState<PreviewSceneMode>('all');
  const [lokaTopText, setLokaTopText] = useState('WEBSITE BIKINAN AI');
  const [lokaMainText, setLokaMainText] = useState('YAKIN UDAH');
  const [lokaAccentWord, setLokaAccentWord] = useState('MODERN?');
  const [passPercent, setPassPercent] = useState(55);
  const [afterPercent, setAfterPercent] = useState(92);
  const [lokaTerminalCmd, setLokaTerminalCmd] = useState(
    'npx modern-web-guidance@latest install'
  );
  const [lokaCtaHandle, setLokaCtaHandle] = useState('@loka.vista');

  const fps = 60;
  const framesPerBeat = (fps * 60) / bpm;

  const lokaSceneSpan = Math.max(60, Math.round(framesPerBeat * 6));

  const baseChaptersList =
    storyPreset === 'ai-camp-dbs'
      ? AI_CAMP_DBS_CHAPTERS
      : storyPreset === 'ai-dicoding'
        ? AI_DICODING_CHAPTERS
        : storyPreset === 'ai-hallucination'
          ? AI_HALLUCINATION_CHAPTERS
          : storyPreset === 'ai-study-modes'
            ? AI_STUDY_MODES_CHAPTERS
            : storyPreset === 'ai-rtf-prompt'
              ? AI_RTF_PROMPT_CHAPTERS
              : storyPreset === 'ai-vibe-coding'
                ? AI_VIBE_CODING_CHAPTERS
                : storyPreset === 'ai-research-tools'
                  ? AI_RESEARCH_TOOLS_CHAPTERS
                  : storyPreset === 'editor-vs-agent'
                    ? EDITOR_BATTLE_CHAPTERS
                    : storyPreset === 'free-tier-rp0'
                      ? FREE_TIER_RP0_CHAPTERS
                      : storyPreset === 'git-rescue'
                        ? GIT_RESCUE_CHAPTERS
                        : storyPreset === 'ai-camp-s1'
                          ? AI_CAMP_S1_CHAPTERS
                          : storyPreset === 'git-commit-ep13'
                            ? GIT_COMMIT_EP13_CHAPTERS
                            : storyPreset === 'ai-camp-mahasiswa'
                              ? AI_CAMP_MAHASISWA_CHAPTERS
                              : PROGRAMMING_CHAPTERS;

  const hasGeneratedAiClips = Object.keys(generatedClips).length > 0;
  const useDynamicAiTiming = dubbingSourceMode === 'ai' && hasGeneratedAiClips;

  const activeChaptersList = useMemo(() => {
    // Ep 13 & AI Camp Mahasiswa mengunci timeline eksak agar sinkronisasi visual & VO presisi
    if (
      !useDynamicAiTiming ||
      storyPreset === 'git-commit-ep13' ||
      storyPreset === 'ai-camp-mahasiswa'
    ) {
      return baseChaptersList;
    }
    const isCompactSeries =
      storyPreset === 'ai-vibe-coding' ||
      storyPreset === 'ai-research-tools' ||
      storyPreset === 'editor-vs-agent' ||
      storyPreset === 'free-tier-rp0' ||
      storyPreset === 'git-rescue' ||
      storyPreset === 'ai-camp-s1';
    let cursor = 0;
    return baseChaptersList.map((ch, idx) => {
      const clip = generatedClips[ch.id];
      const baseSpan = Math.max(2.5, ch.endSec - ch.startSec);
      const speechDur = clip ? Math.max(2.0, clip.durationSec) : baseSpan;
      const pause = clip
        ? isCompactSeries
          ? idx === baseChaptersList.length - 1
            ? 0.55
            : storyPreset === 'ai-vibe-coding' ||
                storyPreset === 'ai-research-tools' ||
                storyPreset === 'free-tier-rp0' ||
                storyPreset === 'git-rescue' ||
                storyPreset === 'ai-camp-s1'
              ? 0.35
              : 0.1
          : idx === baseChaptersList.length - 1
            ? 0.9
            : ch.id === 'styling'
              ? 0.22
              : 0.45
        : 0;
      const startSec = Number(cursor.toFixed(2));
      const endSec = Number((cursor + speechDur + pause).toFixed(2));
      cursor = endSec;
      return {
        ...ch,
        startSec,
        endSec,
        timeRange: `${formatClockSec(startSec)} – ${formatClockSec(endSec)}`,
      };
    });
  }, [baseChaptersList, generatedClips, storyPreset, useDynamicAiTiming]);

  const chapterTimings: ChapterTimingOverride[] | undefined = useMemo(() => {
    if (!useDynamicAiTiming) return undefined;
    return activeChaptersList.map((ch) => ({
      id: ch.id,
      startSec: ch.startSec,
      endSec: ch.endSec,
    }));
  }, [activeChaptersList, useDynamicAiTiming]);

  const defaultTotalPresetDuration =
    storyPreset === 'ai-camp-dbs'
      ? TOTAL_AI_CAMP_DBS_DURATION_SEC
      : storyPreset === 'ai-dicoding'
        ? TOTAL_AI_DICODING_DURATION_SEC
        : storyPreset === 'ai-hallucination'
          ? TOTAL_AI_HALLUCINATION_DURATION_SEC
          : storyPreset === 'ai-study-modes'
            ? TOTAL_AI_STUDY_MODES_DURATION_SEC
            : storyPreset === 'ai-rtf-prompt'
              ? TOTAL_AI_RTF_PROMPT_DURATION_SEC
              : storyPreset === 'ai-vibe-coding'
                ? TOTAL_AI_VIBE_CODING_DURATION_SEC
                : storyPreset === 'ai-research-tools'
                  ? TOTAL_AI_RESEARCH_TOOLS_DURATION_SEC
                  : storyPreset === 'editor-vs-agent'
                    ? TOTAL_EDITOR_BATTLE_DURATION_SEC
                    : storyPreset === 'free-tier-rp0'
                      ? TOTAL_FREE_TIER_RP0_DURATION_SEC
                      : storyPreset === 'git-rescue'
                        ? TOTAL_GIT_RESCUE_DURATION_SEC
                        : storyPreset === 'ai-camp-s1'
                          ? TOTAL_AI_CAMP_S1_DURATION_SEC
                          : storyPreset === 'git-commit-ep13'
                            ? TOTAL_GIT_COMMIT_EP13_DURATION_SEC
                            : storyPreset === 'ai-camp-mahasiswa'
                              ? TOTAL_AI_CAMP_MAHASISWA_DURATION_SEC
                              : TOTAL_PROGRAMMING_DURATION_SEC;

  const totalPresetDuration =
    useDynamicAiTiming && activeChaptersList.length > 0
      ? activeChaptersList[activeChaptersList.length - 1].endSec
      : defaultTotalPresetDuration;

  const selectedProgChapter = activeChaptersList.find(
    (c) => c.id === progChapterMode
  );

  const durationInFrames =
    projectPreset === 'programming'
      ? progChapterMode === 'all'
        ? Math.round(totalPresetDuration * fps)
        : Math.max(
            60,
            Math.round(
              ((selectedProgChapter?.endSec ?? 8) -
                (selectedProgChapter?.startSec ?? 0)) *
                fps
            )
          )
      : lokaSceneMode === 'all'
        ? Math.max(300, lokaSceneSpan * 5)
        : 240;

  const dubbingClips: DubbingClip[] = useMemo(
    () =>
      Object.values(generatedClips).map((c) => ({
        chapterId: c.chapterId,
        audioUrl: c.audioUrl,
      })),
    [generatedClips]
  );

  const activeBacksoundUrl = useMemo(() => {
    if (backsoundPreset === 'tech-spark') return DEFAULT_BACKSOUND_TECH_SPARK;
    if (backsoundPreset === 'ai-camp-groove') return DEFAULT_BACKSOUND_AI_CAMP_GROOVE;
    if (backsoundPreset === 'lofi') return DEFAULT_BACKSOUND_LOFI;
    if (backsoundPreset === 'upbeat') return DEFAULT_BACKSOUND_UPBEAT;
    if (backsoundPreset === 'custom') return audioUrl;
    return null;
  }, [backsoundPreset, audioUrl]);

  const programmingInputProps: ProgrammingBasicsProps = useMemo(
    () => ({
      bpm,
      chapterMode: progChapterMode,
      storyPreset,
      hookTopText: progTopText,
      hookMainText: progMainText,
      hookAccentWord: progAccentWord,
      featuredLanguages,
      featuredFrameworks,
      terminalCommand: progTerminalCmd,
      ctaHandle: progCtaHandle,
      mascotExpressionOverride: mascotExpression,
      showBeatHud,
      showSubtitles,
      chapterScripts,
      chapterTimings,
      dubbingClips: dubbingSourceMode === 'ai' ? dubbingClips : [],
      masterDubbingUrl: dubbingSourceMode === 'mp3' ? masterMp3Url : null,
      backsoundUrl: activeBacksoundUrl,
      backsoundVolume,
      plotTwistAudioUrl,
      plotTwistAudioVolume,
      plotTwistStartSec,
      plotTwistOffsetSec,
      enableSfx,
      outroTemplate,
    }),
    [
      bpm,
      progChapterMode,
      storyPreset,
      progTopText,
      progMainText,
      progAccentWord,
      featuredLanguages,
      featuredFrameworks,
      progTerminalCmd,
      progCtaHandle,
      mascotExpression,
      showBeatHud,
      showSubtitles,
      chapterScripts,
      chapterTimings,
      dubbingClips,
      dubbingSourceMode,
      masterMp3Url,
      activeBacksoundUrl,
      backsoundVolume,
      plotTwistAudioUrl,
      plotTwistAudioVolume,
      plotTwistStartSec,
      plotTwistOffsetSec,
      enableSfx,
      outroTemplate,
    ]
  );

  const lokaInputProps: LokaCompositionProps = useMemo(
    () => ({
      bpm,
      sceneMode: lokaSceneMode,
      hookTopText: lokaTopText,
      hookMainText: lokaMainText,
      hookAccentWord: lokaAccentWord,
      passPercent,
      afterPercent,
      terminalCommand: lokaTerminalCmd,
      ctaHandle: lokaCtaHandle,
      mascotExpressionOverride: mascotExpression,
      showBeatHud,
      backsoundUrl: activeBacksoundUrl,
      backsoundVolume,
      enableSfx,
    }),
    [
      bpm,
      lokaSceneMode,
      lokaTopText,
      lokaMainText,
      lokaAccentWord,
      passPercent,
      afterPercent,
      lokaTerminalCmd,
      lokaCtaHandle,
      mascotExpression,
      showBeatHud,
      activeBacksoundUrl,
      backsoundVolume,
      enableSfx,
    ]
  );

  useEffect(() => {
    generatedClipsByPresetRef.current = generatedClipsByPreset;
  }, [generatedClipsByPreset]);

  useEffect(() => {
    audioUrlRef.current = audioUrl;
  }, [audioUrl]);

  useEffect(() => {
    downloadBlobUrlRef.current = downloadBlobUrl;
  }, [downloadBlobUrl]);

  useEffect(() => {
    masterAudioByPresetRef.current = masterAudioByPreset;
  }, [masterAudioByPreset]);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) {
        window.clearInterval(pollTimerRef.current);
      }
      if (downloadBlobUrlRef.current) URL.revokeObjectURL(downloadBlobUrlRef.current);
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      for (const entry of Object.values(masterAudioByPresetRef.current)) {
        if (entry.url && entry.url.startsWith('blob:')) {
          URL.revokeObjectURL(entry.url);
        }
      }
      for (const clipsMap of Object.values(generatedClipsByPresetRef.current)) {
        for (const clip of Object.values(clipsMap)) {
          if (clip.audioUrl.startsWith('blob:')) {
            URL.revokeObjectURL(clip.audioUrl);
          }
        }
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakBrowserText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/×/g, ' bareng ')
      .replace(/&/g, ' dan ')
      .replace(/%/g, ' persen');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'id-ID';
    const voices = window.speechSynthesis.getVoices();
    const idVoice =
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith('id') &&
          /ardi|male|pria|andika/i.test(v.name)
      ) ||
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith('id') &&
          /google|natural|online|neural/i.test(v.name)
      ) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    utterance.rate = 1.08;
    utterance.pitch = 0.84;
    window.speechSynthesis.speak(utterance);
  };

  const playerSyncStateRef = useRef({
    framesPerBeat,
    metronomeEnabled,
    projectPreset,
    browserSpeechEnabled,
    progChapterMode,
    chapterScripts,
    activeChaptersList,
    speakBrowserText,
  });
  playerSyncStateRef.current = {
    framesPerBeat,
    metronomeEnabled,
    projectPreset,
    browserSpeechEnabled,
    progChapterMode,
    chapterScripts,
    activeChaptersList,
    speakBrowserText,
  };

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    let frameUiTimer: number | null = null;
    let pendingUiFrame = -1;
    let lastUiUpdateMs = 0;

    const flushFrameToUi = (f: number) => {
      lastUiUpdateMs = performance.now();
      setCurrentFrame((prev) => (prev === f ? prev : f));
    };

    const scheduleFrameUi = (f: number) => {
      pendingUiFrame = f;
      const now = performance.now();
      const elapsed = now - lastUiUpdateMs;
      if (elapsed >= 180) {
        if (frameUiTimer !== null) {
          window.clearTimeout(frameUiTimer);
          frameUiTimer = null;
        }
        // Defer out of Remotion Player's useEffect to prevent React 19 nested update depth loops
        frameUiTimer = window.setTimeout(() => {
          frameUiTimer = null;
          flushFrameToUi(pendingUiFrame);
        }, 0);
      } else if (frameUiTimer === null) {
        frameUiTimer = window.setTimeout(() => {
          frameUiTimer = null;
          flushFrameToUi(pendingUiFrame);
        }, 180 - elapsed);
      }
    };

    const onPlay = () => {
      stopPreviewAudio();
      setIsPlaying(true);
      lastSpokenChapterRef.current = -1;
    };

    const onPause = () => {
      setIsPlaying(false);
      if (pendingUiFrame >= 0) {
        if (frameUiTimer !== null) {
          window.clearTimeout(frameUiTimer);
          frameUiTimer = null;
        }
        flushFrameToUi(pendingUiFrame);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };

    const onTimeUpdate = (e: { detail: { frame: number } }) => {
      scheduleFrameUi(e.detail.frame);
    };

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const f = e.detail.frame;
      scheduleFrameUi(f);
      const sync = playerSyncStateRef.current;
      const beatIdx = Math.floor(f / sync.framesPerBeat);
      if (beatIdx !== lastBeatFiredRef.current) {
        lastBeatFiredRef.current = beatIdx;
        if (sync.metronomeEnabled && player.isPlaying()) {
          playBeatClick(beatIdx % 4 === 0);
        }
      }

      // Sinkronkan Suara Browser Instan jika diaktifkan
      if (
        sync.projectPreset === 'programming' &&
        sync.browserSpeechEnabled &&
        player.isPlaying()
      ) {
        const secNow = f / fps;
        const chIdx =
          sync.progChapterMode === 'all'
            ? Math.max(
                0,
                sync.activeChaptersList.findIndex(
                  (c) => secNow >= c.startSec && secNow < c.endSec
                )
              )
            : Math.max(
                0,
                sync.activeChaptersList.findIndex(
                  (c) => c.id === sync.progChapterMode
                )
              );

        if (chIdx !== lastSpokenChapterRef.current) {
          lastSpokenChapterRef.current = chIdx;
          const ch = sync.activeChaptersList[chIdx];
          if (ch) {
            const text = sync.chapterScripts[ch.id] ?? ch.voScript;
            sync.speakBrowserText(text);
          }
        }
      }
    };

    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    player.addEventListener('timeupdate', onTimeUpdate);
    player.addEventListener('frameupdate', onFrameUpdate);

    return () => {
      if (frameUiTimer !== null) {
        window.clearTimeout(frameUiTimer);
        frameUiTimer = null;
      }
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
      player.removeEventListener('timeupdate', onTimeUpdate);
      player.removeEventListener('frameupdate', onFrameUpdate);
    };
  }, [projectPreset, stopPreviewAudio]);

  const togglePlay = () => {
    stopPreviewAudio();
    const player = playerRef.current;
    if (!player) return;
    try {
      if (player.isPlaying()) {
        player.pause();
      } else {
        player.play();
      }
    } catch {
      // Menghindari unhandled rejection saat peralihan status cepat
    }
  };

  const resetPlayer = () => {
    stopPreviewAudio();
    const player = playerRef.current;
    if (!player) return;
    try {
      player.pause();
      player.seekTo(0);
    } catch {
      // Abaikan jika seek atau pause sedang berjalan
    }
    lastBeatFiredRef.current = -1;
    lastSpokenChapterRef.current = -1;
    setCurrentFrame(0);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleTapTempo = () => {
    const now = performance.now();
    const recent = tapTimesRef.current.filter((t) => now - t < 2500);
    recent.push(now);
    tapTimesRef.current = recent;
    playBeatClick(true);

    if (recent.length >= 2) {
      let sum = 0;
      for (let i = 1; i < recent.length; i++) {
        sum += recent[i] - recent[i - 1];
      }
      const avgMs = sum / (recent.length - 1);
      const calculatedBpm = Math.round(60000 / avgMs);
      setBpm(Math.max(80, Math.min(165, calculatedBpm)));
    }
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzingAudio(true);
    setAudioError(null);
    try {
      const result = await analyzeAudioFile(file);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      const nextUrl = URL.createObjectURL(file);
      setAudioUrl(nextUrl);
      setAudioAnalysis(result);
      setBpm(result.estimatedBpm);
      setBacksoundPreset('custom');
      setMetronomeEnabled(false);
      toast.success(
        'Sinkronisasi Audio Berhasil',
        `Musik "${file.name}" disinkronkan pada ${result.estimatedBpm} BPM (${result.beatTimes.length} ketukan).`
      );
    } catch {
      const errMsg = 'Format audio tidak dapat didekode. Gunakan file MP3 atau WAV.';
      setAudioError(errMsg);
      toast.error('Gagal Sinkronisasi Audio', errMsg);
    } finally {
      setIsAnalyzingAudio(false);
    }
  };

  const generateSingleChapterDubbing = async (
    chapterId: ProgrammingChapterMode,
    targetPreset:
      | 'programming'
      | 'ai-dicoding'
      | 'ai-camp-dbs'
      | 'ai-hallucination'
      | 'ai-study-modes'
      | 'ai-rtf-prompt'
      | 'ai-vibe-coding'
      | 'ai-research-tools'
      | 'editor-vs-agent'
      | 'free-tier-rp0'
      | 'git-rescue'
      | 'ai-camp-s1'
      | 'git-commit-ep13'
      | 'ai-camp-mahasiswa' = storyPreset
  ): Promise<boolean> => {
    if (lockedEpisodeIds.includes(targetPreset)) {
      toast.info(
        'Episode Terkunci',
        'Buka kunci episode terlebih dahulu untuk membuat ulang suara VO.'
      );
      return false;
    }
    const text = (scriptsByPreset[targetPreset]?.[chapterId] ?? '').trim();
    if (!text) return false;

    const activeVoice = isVoiceStyleLocked ? LOCKED_VO_VOICE : dubbingVoice;
    const activeBaseStyle = isVoiceStyleLocked ? LOCKED_VO_STYLE : dubbingStyle;
    // Ep 13 menggunakan template suara VO persis apa adanya tanpa mengubah karakter/pengaturan
    const cue =
      targetPreset === 'git-commit-ep13'
        ? undefined
        : CHAPTER_EXPRESSIVE_CUES[chapterId];
    const effectiveStyle = cue ? `${activeBaseStyle}. ${cue}` : activeBaseStyle;

    setDubbingError(null);
    let data: { audioBase64?: string; error?: string } = {};
    let ok = false;

    for (let attempt = 1; attempt <= 3; attempt++) {
      const res = await fetch('/api/dubbing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voiceName: activeVoice,
          style: effectiveStyle,
          expressive: true,
        }),
      });

      data = (await res.json()) as {
        audioBase64?: string;
        error?: string;
      };

      if (res.ok && data.audioBase64) {
        ok = true;
        break;
      }

      if (res.status === 429) {
        const errBody = data.error || '';
        const isDailyLimit = /PerDay|FreeTier|exceeded your current quota/i.test(
          errBody
        );
        if (isDailyLimit) {
          throw new Error(
            'Kuota harian Gemini TTS gratis (10 permintaan/hari) sedang habis. Anda bisa mengaktifkan Suara Browser Instan, mengunggah file audio via "Ganti Audio", atau memakai audio bawaan yang sudah dimastering.'
          );
        }
        if (attempt < 3) {
          setGeneratingProgress('Menunggu jeda kuota TTS (22 detik)...');
          await new Promise((resolve) => setTimeout(resolve, 22000));
          continue;
        }
      }

      throw new Error(data.error || 'Gagal membuat dubbing audio.');
    }

    if (!ok || !data.audioBase64) {
      throw new Error(data.error || 'Gagal membuat dubbing audio.');
    }

    const blobUrl = base64WavToBlobUrl(data.audioBase64);
    const durationSec = Math.max(2.0, getWavDurationSecFromBase64(data.audioBase64));
    setGeneratedClipsByPreset((prev) => {
      const presetMap = prev[targetPreset];
      const existing = presetMap[chapterId];
      if (existing?.audioUrl) {
        URL.revokeObjectURL(existing.audioUrl);
      }
      return {
        ...prev,
        [targetPreset]: {
          ...presetMap,
          [chapterId]: {
            chapterId,
            audioUrl: blobUrl,
            base64Wav: data.audioBase64!,
            durationSec,
            sourceText: text,
          },
        },
      };
    });
    return true;
  };

  const editedChaptersInfo = useMemo(() => {
    const editedFromDefault: string[] = [];
    const needsAiSync: typeof baseChaptersList = [];

    for (const ch of baseChaptersList) {
      const currentText = (chapterScripts[ch.id] ?? ch.voScript).trim();
      if (currentText !== ch.voScript.trim()) {
        editedFromDefault.push(ch.id);
      }
      const clip = generatedClips[ch.id];
      if (!clip || clip.sourceText.trim() !== currentText) {
        needsAiSync.push(ch);
      }
    }

    return {
      editedFromDefaultCount: editedFromDefault.length,
      editedFromDefaultSet: new Set(editedFromDefault),
      needsAiSync,
    };
  }, [baseChaptersList, chapterScripts, generatedClips]);

  const handleGenerateAllDubbing = async () => {
    const targetPreset = storyPreset;
    if (lockedEpisodeIds.includes(targetPreset)) {
      toast.info(
        'Episode Terkunci',
        'Buka kunci episode terlebih dahulu untuk membuat ulang suara VO.'
      );
      return;
    }
    const chaptersToBuild =
      targetPreset === 'ai-camp-dbs'
        ? AI_CAMP_DBS_CHAPTERS
        : targetPreset === 'ai-dicoding'
          ? AI_DICODING_CHAPTERS
          : targetPreset === 'ai-hallucination'
            ? AI_HALLUCINATION_CHAPTERS
            : targetPreset === 'ai-study-modes'
              ? AI_STUDY_MODES_CHAPTERS
              : targetPreset === 'ai-rtf-prompt'
                ? AI_RTF_PROMPT_CHAPTERS
                : targetPreset === 'ai-vibe-coding'
                  ? AI_VIBE_CODING_CHAPTERS
                  : targetPreset === 'ai-research-tools'
                    ? AI_RESEARCH_TOOLS_CHAPTERS
                    : targetPreset === 'editor-vs-agent'
                      ? EDITOR_BATTLE_CHAPTERS
                      : targetPreset === 'free-tier-rp0'
                        ? FREE_TIER_RP0_CHAPTERS
                        : targetPreset === 'git-rescue'
                          ? GIT_RESCUE_CHAPTERS
                          : targetPreset === 'ai-camp-s1'
                            ? AI_CAMP_S1_CHAPTERS
                            : targetPreset === 'git-commit-ep13'
                              ? GIT_COMMIT_EP13_CHAPTERS
                              : targetPreset === 'ai-camp-mahasiswa'
                                ? AI_CAMP_MAHASISWA_CHAPTERS
                                : PROGRAMMING_CHAPTERS;
    setDubbingError(null);
    setBrowserSpeechEnabled(false);
    try {
      for (let i = 0; i < chaptersToBuild.length; i++) {
        const ch = chaptersToBuild[i];
        setGeneratingProgress(
          `Membuat suara Babak ${i + 1}/${chaptersToBuild.length} (${ch.label})...`
        );
        await generateSingleChapterDubbing(ch.id, targetPreset);
      }
      setDubbingSourceMode('ai');
      setGeneratingProgress(null);
      setCurrentFrame(0);
      playerRef.current?.seekTo(0);
      toast.success(
        'Voice Over dari Transkrip Aktif',
        `Seluruh ${chaptersToBuild.length} babak suara (${dubbingVoice}) berhasil dibuat dan disinkronkan dengan teks Anda.`
      );
    } catch (err: unknown) {
      setGeneratingProgress(null);
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Gagal membuat dubbing AI. Periksa koneksi atau API key.';
      setDubbingError(errMsg);
      toast.error('Gagal Sinkronisasi Dubbing AI', errMsg);
    }
  };

  const handleSyncEditedDubbing = async () => {
    const targetPreset = storyPreset;
    if (lockedEpisodeIds.includes(targetPreset)) {
      toast.info(
        'Episode Terkunci',
        'Buka kunci episode terlebih dahulu untuk memperbarui suara VO.'
      );
      return;
    }
    const chaptersToBuild =
      editedChaptersInfo.needsAiSync.length > 0
        ? editedChaptersInfo.needsAiSync
        : baseChaptersList;
    setDubbingError(null);
    setBrowserSpeechEnabled(false);
    try {
      for (let i = 0; i < chaptersToBuild.length; i++) {
        const ch = chaptersToBuild[i];
        setGeneratingProgress(
          `Menyinkronkan transkrip ${i + 1}/${chaptersToBuild.length} (${ch.label})...`
        );
        await generateSingleChapterDubbing(ch.id, targetPreset);
      }
      setDubbingSourceMode('ai');
      setGeneratingProgress(null);
      setCurrentFrame(0);
      playerRef.current?.seekTo(0);
      toast.success(
        'Voice Over Diperbarui dari Transkrip',
        `${chaptersToBuild.length} babak telah dirender ulang dengan gaya ekspresif dan durasi babak menyesuaikan otomatis.`
      );
    } catch (err: unknown) {
      setGeneratingProgress(null);
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Gagal membuat voice over dari transkrip.';
      setDubbingError(errMsg);
      toast.error('Gagal Sinkronisasi Transkrip', errMsg);
    }
  };

  const handleGenerateOne = async (chId: ProgrammingChapterMode, label: string) => {
    const targetPreset = storyPreset;
    if (lockedEpisodeIds.includes(targetPreset)) {
      toast.info(
        'Episode Terkunci',
        'Buka kunci episode terlebih dahulu untuk membuat ulang suara babak ini.'
      );
      return;
    }
    setDubbingError(null);
    setBrowserSpeechEnabled(false);
    setGeneratingProgress(`Membuat ulang suara ${label}...`);
    try {
      await generateSingleChapterDubbing(chId, targetPreset);
      setDubbingSourceMode('ai');
      toast.success(
        'Dubbing Babak Diperbarui',
        `Suara AI untuk "${label}" berhasil dibuat dari transkrip dan durasi disinkronkan.`
      );
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error ? err.message : 'Gagal membuat suara babak ini.';
      setDubbingError(errMsg);
      toast.error('Gagal Sinkronisasi Dubbing', errMsg);
    } finally {
      setGeneratingProgress(null);
    }
  };

  const handleResetDefaultScripts = () => {
    if (lockedEpisodeIds.includes(storyPreset)) {
      toast.info(
        'Episode Terkunci',
        'Buka kunci episode terlebih dahulu untuk mereset transkrip.'
      );
      return;
    }
    const defaults = buildDefaultScriptsByPreset()[storyPreset];
    setScriptsByPreset((prev) => ({
      ...prev,
      [storyPreset]: defaults,
    }));
    toast.info(
      'Transkrip Direset',
      'Teks narasi dikembalikan ke versi standar preset ini.'
    );
  };

  const handleDownloadMergedWav = () => {
    const timelineClips: { startSec: number; base64Wav: string }[] = [];

    activeChaptersList.forEach((ch) => {
      const clip = generatedClips[ch.id];
      if (clip?.base64Wav) {
        timelineClips.push({
          startSec: ch.startSec,
          base64Wav: clip.base64Wav,
        });
      }
    });

    if (timelineClips.length === 0) {
      toast.error(
        'Ekspor Dubbing Gagal',
        'Belum ada klip audio AI yang siap digabung dan diekspor.'
      );
      return;
    }

    const prefix =
      storyPreset === 'ai-camp-dbs'
        ? 'ai-camp-dbs'
        : storyPreset === 'ai-dicoding'
          ? 'ai-dicoding'
          : storyPreset === 'ai-hallucination'
            ? 'halusinasi-ai'
            : storyPreset === 'ai-study-modes'
              ? '4-mode-ai-belajar'
              : storyPreset === 'ai-rtf-prompt'
                ? 'rumus-prompt-rtf'
                : storyPreset === 'ai-vibe-coding'
                  ? 'vibe-coding-prd'
                  : storyPreset === 'ai-research-tools'
                    ? '3-ai-cari-jurnal'
                    : storyPreset === 'editor-vs-agent'
                      ? 'editor-jadul-vs-ai-agent'
                      : storyPreset === 'free-tier-rp0'
                        ? 'free-tier-rp0'
                        : storyPreset === 'git-rescue'
                          ? 'git-vs-github-vs-gitlab'
                          : storyPreset === 'ai-camp-s1'
                            ? '6-perintah-git-pemula'
                            : storyPreset === 'git-commit-ep13'
                              ? 'ep13-3-kesalahan-commit'
                              : storyPreset === 'ai-camp-mahasiswa'
                                ? 'ai-camp-mahasiswa'
                                : 'dasar-pemrograman';
    const fileName = `dubbing-${prefix}-${dubbingVoice.toLowerCase()}.wav`;
    const wavBlob = buildMergedTimelineWav(timelineClips, totalPresetDuration);
    const url = URL.createObjectURL(wavBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(
      'Ekspor Track Dubbing Berhasil',
      `File ${fileName} berhasil diunduh.`
    );
  };

  const playClipPreview = (chapterId: ProgrammingChapterMode) => {
    stopPreviewAudio();

    if (dubbingSourceMode === 'mp3' && masterMp3Url) {
      const ch = activeChaptersList.find((c) => c.id === chapterId);
      if (ch) {
        const audio = new Audio(masterMp3Url);
        previewAudioRef.current = audio;
        audio.currentTime = ch.startSec;
        const playPromise = audio.play();
        previewPlayPromiseRef.current = playPromise;
        if (playPromise !== undefined) {
          playPromise.catch((err: unknown) => {
            if (err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError') {
              return;
            }
            console.warn('Preview playback interrupted:', err);
          });
        }
        const ms = Math.max(1000, (ch.endSec - ch.startSec) * 1000);
        previewTimerRef.current = window.setTimeout(() => {
          if (previewAudioRef.current === audio) {
            stopPreviewAudio();
          }
        }, ms);
        return;
      }
    }
    const clip = generatedClips[chapterId];
    if (clip?.audioUrl) {
      const audio = new Audio(clip.audioUrl);
      previewAudioRef.current = audio;
      const playPromise = audio.play();
      previewPlayPromiseRef.current = playPromise;
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          if (err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError') {
            return;
          }
          console.warn('Preview playback interrupted:', err);
        });
      }
      return;
    }
    const text =
      chapterScripts[chapterId] ??
      activeChaptersList.find((c) => c.id === chapterId)?.voScript ??
      '';
    if (text) speakBrowserText(text);
  };

  const copyTranscript = (key: string, text: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedTranscriptKey(key);
    setTimeout(() => setCopiedTranscriptKey(null), 1600);
    toast.info(
      'Transkrip Disalin',
      key === 'all'
        ? `Seluruh transkrip ${activeChaptersList.length} babak disalin ke clipboard.`
        : 'Transkrip babak disalin ke clipboard.'
    );
  };

  const handleCopyAllTranscripts = () => {
    const fullText = activeChaptersList
      .map((ch) => (chapterScripts[ch.id] ?? ch.voScript).trim())
      .filter(Boolean)
      .join('\n\n');
    copyTranscript('all', fullText);
  };

  const handleMasterDubbingUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const targetPreset = storyPreset;
    const prevUrl = masterAudioByPreset[targetPreset].url;
    if (prevUrl && prevUrl.startsWith('blob:')) {
      URL.revokeObjectURL(prevUrl);
    }
    const url = URL.createObjectURL(file);
    setMasterAudioByPreset((prev) => ({
      ...prev,
      [targetPreset]: { url, label: file.name },
    }));
    setDubbingSourceMode('mp3');
    toast.success(
      'Audio Dubbing Disinkronkan',
      `File "${file.name}" aktif pada timeline dubbing.`
    );
  };

  const uploadBlobUrlIfNeeded = async (url?: string | null): Promise<string | null> => {
    if (!url) return null;
    if (!url.startsWith('blob:')) return url;
    const blob = await fetch(url).then((r) => r.blob());
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Gagal membaca file audio lokal.'));
      reader.readAsDataURL(blob);
    });
    const res = await fetch('/api/render-assets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base64, mimeType: blob.type || 'audio/wav' }),
    });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      throw new Error(data.error || 'Gagal mengunggah aset audio untuk render.');
    }
    return data.url;
  };

  const triggerBlobDownload = (blobUrl: string, fileName: string) => {
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const fetchAndSaveMp4 = async (jobId: string, fileName: string) => {
    setRenderJob((prev) =>
      prev
        ? { ...prev, stageLabel: 'Mengunduh file MP4 ke browser...' }
        : null
    );
    const res = await fetch(`/api/render-video/${jobId}/download`);
    if (!res.ok) {
      throw new Error('File MP4 gagal diambil dari server.');
    }
    const blob = await res.blob();
    const mp4Blob = new Blob([blob], { type: 'video/mp4' });
    const sizeMb = (mp4Blob.size / (1024 * 1024)).toFixed(1);
    const nextBlobUrl = URL.createObjectURL(mp4Blob);
    setDownloadBlobUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return nextBlobUrl;
    });
    setDownloadFileName(fileName);
    setRenderJob((prev) =>
      prev
        ? {
            ...prev,
            status: 'done',
            progress: 1,
            stageLabel: `Siap (${sizeMb} MB) · Klik "Simpan MP4" jika belum otomatis terunduh.`,
          }
        : null
    );
    triggerBlobDownload(nextBlobUrl, fileName);
    toast.success(
      'Ekspor Video MP4 Berhasil',
      `${fileName} (${sizeMb} MB) selesai dirender dan diunduh.`
    );
  };

  const stopPolling = () => {
    pollSessionRef.current += 1;
    if (pollTimerRef.current !== null) {
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  };

  const startPollingJob = (jobId: string, targetFileName: string) => {
    stopPolling();
    const sessionId = pollSessionRef.current;
    let consecutiveErrors = 0;

    const scheduleNext = (delayMs: number) => {
      if (pollSessionRef.current !== sessionId) return;
      pollTimerRef.current = window.setTimeout(pollOnce, delayMs);
    };

    const pollOnce = async () => {
      if (pollSessionRef.current !== sessionId) return;
      try {
        const pollRes = await fetch(`/api/render-video/${jobId}`, {
          cache: 'no-store',
        });
        if (pollSessionRef.current !== sessionId) return;

        if (!pollRes.ok) {
          if (pollRes.status === 404) {
            stopPolling();
            const errMsg =
              'Sesi render di server tidak ditemukan. Silakan klik Render ulang.';
            setRenderJob((prev) =>
              prev
                ? {
                    ...prev,
                    status: 'error',
                    stageLabel: 'Sesi render kedaluwarsa.',
                    error: errMsg,
                  }
                : null
            );
            toast.error('Sinkronisasi Render Terputus', errMsg);
            return;
          }
          consecutiveErrors += 1;
          if (consecutiveErrors >= 8) {
            stopPolling();
            const errMsg =
              'Koneksi ke server render terputus beberapa kali. Coba muat ulang atau pilih TikTok HD / 720p Cepat.';
            setRenderJob((prev) =>
              prev
                ? {
                    ...prev,
                    status: 'error',
                    stageLabel: 'Koneksi render terputus.',
                    error: errMsg,
                  }
                : null
            );
            toast.error('Koneksi Render Terputus', errMsg);
            return;
          }
          setRenderJob((prev) =>
            prev
              ? {
                  ...prev,
                  stageLabel: `Menyambung ulang ke server render (${consecutiveErrors}/8)...`,
                }
              : null
          );
          scheduleNext(2500);
          return;
        }

        consecutiveErrors = 0;
        const pollData = (await pollRes.json()) as {
          id: string;
          status: 'bundling' | 'rendering' | 'done' | 'error';
          progress: number;
          renderedFrames: number;
          totalFrames: number;
          stageLabel: string;
          downloadFilename?: string;
          error?: string;
        };
        if (pollSessionRef.current !== sessionId) return;

        const resolvedName = pollData.downloadFilename || targetFileName;
        if (pollData.downloadFilename) {
          setDownloadFileName(resolvedName);
        }

        if (pollData.status === 'done') {
          stopPolling();
          setRenderJob({
            id: pollData.id,
            status: 'done',
            progress: 1,
            renderedFrames: pollData.renderedFrames,
            totalFrames: pollData.totalFrames,
            stageLabel: 'Mengunduh file MP4 ke browser...',
          });
          try {
            await fetchAndSaveMp4(jobId, resolvedName);
          } catch (dlErr: unknown) {
            const dlMsg =
              dlErr instanceof Error
                ? dlErr.message
                : 'Gagal mengambil file MP4.';
            setRenderJob({
              id: jobId,
              status: 'error',
              progress: 1,
              stageLabel: 'Gagal mengambil MP4.',
              error: dlMsg,
            });
            toast.error('Gagal Mengunduh MP4', dlMsg);
          }
          return;
        }

        if (pollData.status === 'error') {
          stopPolling();
          setRenderJob({
            id: pollData.id,
            status: 'error',
            progress: pollData.progress,
            renderedFrames: pollData.renderedFrames,
            totalFrames: pollData.totalFrames,
            stageLabel: pollData.stageLabel,
            error: pollData.error,
          });
          toast.error(
            'Gagal Render & Ekspor MP4',
            pollData.error || 'Terjadi kesalahan saat merender video di server.'
          );
          return;
        }

        setRenderJob({
          id: pollData.id,
          status: pollData.status,
          progress: pollData.progress,
          renderedFrames: pollData.renderedFrames,
          totalFrames: pollData.totalFrames,
          stageLabel: pollData.stageLabel,
          error: pollData.error,
        });
        scheduleNext(1400);
      } catch {
        if (pollSessionRef.current !== sessionId) return;
        consecutiveErrors += 1;
        if (consecutiveErrors >= 8) {
          stopPolling();
          const errMsg =
            'Server render sedang sibuk atau restart. Silakan klik Render ulang.';
          setRenderJob((prev) =>
            prev
              ? {
                  ...prev,
                  status: 'error',
                  stageLabel: 'Koneksi render terputus.',
                  error: errMsg,
                }
              : null
          );
          toast.error('Koneksi Render Terputus', errMsg);
          return;
        }
        setRenderJob((prev) =>
          prev
            ? {
                ...prev,
                stageLabel: `Menunggu respons server render (${consecutiveErrors}/8)...`,
              }
            : null
        );
        scheduleNext(2500);
      }
    };

    scheduleNext(600);
  };

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch('/api/render-video/active', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          job?: {
            id: string;
            status: 'bundling' | 'rendering';
            progress: number;
            renderedFrames: number;
            totalFrames: number;
            stageLabel: string;
            downloadFilename?: string;
          } | null;
        };
        if (data.job && !cancelled) {
          const fname = data.job.downloadFilename || 'animasi-dasar-pemrograman.mp4';
          setDownloadFileName(fname);
          setRenderJob({
            id: data.job.id,
            status: data.job.status,
            progress: data.job.progress,
            renderedFrames: data.job.renderedFrames,
            totalFrames: data.job.totalFrames,
            stageLabel: data.job.stageLabel,
          });
          startPollingJob(data.job.id, fname);
        }
      } catch {
        // Abaikan jika server sedang restart
      }
    })();
    return () => {
      cancelled = true;
      stopPolling();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCancelRender = async () => {
    if (!renderJob?.id) return;
    stopPolling();
    try {
      await fetch(`/api/render-video/${renderJob.id}/cancel`, { method: 'POST' });
    } catch {
      // Abaikan error jaringan
    }
    setRenderJob({
      id: renderJob.id,
      status: 'error',
      progress: renderJob.progress,
      renderedFrames: renderJob.renderedFrames,
      totalFrames: renderJob.totalFrames,
      stageLabel: 'Render dibatalkan.',
      error: 'Render dibatalkan.',
    });
    toast.info('Render Dibatalkan', 'Proses ekspor video MP4 telah dihentikan.');
  };

  const handleExportMp4 = async () => {
    if (
      renderJob &&
      (renderJob.status === 'preparing' ||
        renderJob.status === 'bundling' ||
        renderJob.status === 'rendering')
    ) {
      return;
    }

    stopPolling();

    setDownloadBlobUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });

    const presetSlug =
      storyPreset === 'ai-camp-dbs'
        ? 'animasi-ai-camp-dbs'
        : storyPreset === 'ai-dicoding'
          ? 'animasi-ai-dicoding'
          : storyPreset === 'ai-hallucination'
            ? 'animasi-halusinasi-ai'
            : storyPreset === 'ai-study-modes'
              ? 'animasi-4-mode-ai-belajar'
              : storyPreset === 'ai-rtf-prompt'
                ? 'animasi-rumus-prompt-rtf'
                : storyPreset === 'ai-vibe-coding'
                  ? 'animasi-vibe-coding-prd'
                  : storyPreset === 'ai-research-tools'
                    ? 'animasi-3-ai-cari-jurnal'
                    : storyPreset === 'editor-vs-agent'
                      ? 'animasi-editor-jadul-vs-ai-agent'
                      : storyPreset === 'free-tier-rp0'
                        ? 'animasi-free-tier-rp0'
                        : storyPreset === 'git-rescue'
                          ? 'animasi-git-vs-github-vs-gitlab'
                          : storyPreset === 'ai-camp-s1'
                            ? 'animasi-6-perintah-git'
                            : storyPreset === 'git-commit-ep13'
                              ? 'ep13-3-kesalahan-commit'
                              : storyPreset === 'ai-camp-mahasiswa'
                                ? 'animasi-ai-camp-mahasiswa'
                                : 'animasi-dasar-pemrograman';
    const qualitySuffix =
      exportQuality === 'hd'
        ? '1080p-60fps'
        : exportQuality === 'tiktok'
          ? '1080p-30fps'
          : '720p-30fps';
    const targetFileName =
      projectPreset === 'programming'
        ? `${presetSlug}-${qualitySuffix}.mp4`
        : `animasi-loka-tech-${qualitySuffix}.mp4`;
    setDownloadFileName(targetFileName);

    setRenderJob({
      id: '',
      status: 'preparing',
      progress: 0.01,
      stageLabel: 'Menyiapkan aset audio & konfigurasi render...',
    });

    try {
      const compositionId =
        projectPreset === 'programming' ? 'DasarPemrograman' : 'LokaTechExplainer';

      let exportProps: Record<string, unknown>;
      if (projectPreset === 'programming') {
        const resolvedMaster = await uploadBlobUrlIfNeeded(
          programmingInputProps.masterDubbingUrl
        );
        const resolvedBacksound = await uploadBlobUrlIfNeeded(
          programmingInputProps.backsoundUrl
        );
        const resolvedPlotTwistAudio = await uploadBlobUrlIfNeeded(
          programmingInputProps.plotTwistAudioUrl
        );
        const resolvedClips = await Promise.all(
          (programmingInputProps.dubbingClips || []).map(async (clip) => ({
            chapterId: clip.chapterId,
            audioUrl: (await uploadBlobUrlIfNeeded(clip.audioUrl)) || clip.audioUrl,
          }))
        );
        exportProps = {
          ...programmingInputProps,
          showBeatHud: includeHudInExport,
          masterDubbingUrl: resolvedMaster,
          backsoundUrl: resolvedBacksound,
          plotTwistAudioUrl: resolvedPlotTwistAudio,
          dubbingClips: resolvedClips,
        };
      } else {
        const resolvedBacksound = await uploadBlobUrlIfNeeded(
          lokaInputProps.backsoundUrl
        );
        const resolvedUploaded = await uploadBlobUrlIfNeeded(
          lokaInputProps.uploadedDubbingUrl
        );
        exportProps = {
          ...lokaInputProps,
          showBeatHud: includeHudInExport,
          backsoundUrl: resolvedBacksound,
          uploadedDubbingUrl: resolvedUploaded || undefined,
        };
      }

      const startRes = await fetch('/api/render-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compositionId,
          inputProps: exportProps,
          quality: exportQuality,
        }),
      });

      const startData = (await startRes.json()) as {
        jobId?: string;
        downloadFilename?: string;
        error?: string;
      };
      if (startRes.status === 409 && startData.jobId) {
        const activeName = startData.downloadFilename || targetFileName;
        setDownloadFileName(activeName);
        setRenderJob({
          id: startData.jobId,
          status: 'rendering',
          progress: 0.05,
          stageLabel: 'Menyambungkan kembali ke proses render yang sedang berjalan...',
        });
        toast.info(
          'Menyambungkan Proses Render',
          'Sinkronisasi kembali ke antrean render yang masih berjalan di server.'
        );
        startPollingJob(startData.jobId, activeName);
        return;
      }
      if (!startRes.ok || !startData.jobId) {
        throw new Error(startData.error || 'Gagal memulai render video MP4.');
      }

      const jobId = startData.jobId;
      setRenderJob({
        id: jobId,
        status: 'bundling',
        progress: 0.03,
        stageLabel: 'Memulai proses render di server...',
      });

      startPollingJob(jobId, targetFileName);
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error ? err.message : 'Terjadi kesalahan saat ekspor MP4.';
      setRenderJob({
        id: '',
        status: 'error',
        progress: 0,
        stageLabel: 'Gagal memulai render.',
        error: errMsg,
      });
      toast.error('Gagal Memulai Ekspor MP4', errMsg);
    }
  };

  const currentSec = currentFrame / fps;

  const activeProgChapterIdx =
    progChapterMode === 'all'
      ? Math.max(
          0,
          activeChaptersList.findIndex(
            (c) => currentSec >= c.startSec && currentSec < c.endSec
          )
        )
      : Math.max(
          0,
          activeChaptersList.findIndex((c) => c.id === progChapterMode)
        );
  const activeProgChapter =
    activeChaptersList[activeProgChapterIdx] ?? activeChaptersList[0];

  const generatedCount = Object.keys(generatedClips).length;
  const currentBeatNumber = Math.floor(currentFrame / framesPerBeat) + 1;

  return (
    <div className="space-y-8">
      {/* Header & Navbar Episode Animasi */}
      <div className="space-y-4 pb-5 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-sky-400 tracking-wide mb-1.5">
              Engine Remotion 9:16 Langsung · 1080 × 1920 @ 60 FPS
            </p>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-slate-50 text-balance">
              {projectPreset === 'programming'
                ? storyPreset === 'ai-camp-dbs'
                  ? 'Animasi Video #3: AI Camp × DBS Foundation (AI Engineer & Data Science)'
                  : storyPreset === 'ai-dicoding'
                    ? 'Animasi Video #2: Waveno.ai — Rumus Prompt 4 Pilar (58 Detik)'
                    : storyPreset === 'ai-hallucination'
                      ? 'Animasi Video #4: Waveno.ai — Fenomena Halusinasi AI (77 Detik)'
                      : storyPreset === 'ai-study-modes'
                        ? 'Animasi Video #5: 4 Mode Belajar AI 3× Lebih Cepat (80 Detik)'
                        : storyPreset === 'ai-rtf-prompt'
                          ? 'Animasi Video #6: Rumus Prompt R-T-F (43 Detik)'
                          : storyPreset === 'ai-vibe-coding'
                            ? 'Animasi Video #7: Vibe Coding Cepat dari Nol ke Live (43 Detik · High Retention)'
                            : storyPreset === 'ai-research-tools'
                              ? 'Animasi Video #8: 3 AI Tools Cari Jurnal Asli (42 Detik · Padat)'
                              : storyPreset === 'editor-vs-agent'
                                ? 'Animasi Video #9: Editor Jadul vs AI Agent (40 Detik · Loop)'
                                : storyPreset === 'free-tier-rp0'
                                  ? 'Animasi Video #10: Bikin Aplikasi Rp0 Pakai Free Tier Sakti (40 Detik)'
                                  : storyPreset === 'git-rescue'
                                    ? 'Animasi Video #11: Git vs GitHub vs GitLab untuk Pemula (66 Detik · 6/6 VO Siap)'
                                    : storyPreset === 'ai-camp-s1'
                                      ? 'Animasi Video #12: 6 Perintah Git Paling Penting (48 Detik · 9/9 VO Siap)'
                                      : storyPreset === 'git-commit-ep13'
                                        ? 'Eps 13: 3 Kesalahan Umum Saat Commit · Plot Twist Galau (65 Detik · 6/6 VO Ekspresif)'
                                        : storyPreset === 'ai-camp-mahasiswa'
                                          ? 'Video #14: AI Camp × DBS Khusus Mahasiswa (47 Detik · 5/5 VO Siap)'
                                          : 'Animasi Video #1: Dasar Pemrograman (8 Babak · VO Asli Natural 81d)'
                : 'Previewer Beat-Sync & Template Referensi Loka.Vista'}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => toggleEpisodeLock(activeEpisodeKey)}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              isActiveEpisodeLocked
                ? 'bg-amber-400/15 border-amber-400/60 text-amber-200 hover:bg-amber-400/25 shadow-[0_0_20px_rgba(251,191,36,0.16)]'
                : 'bg-[#101B2E] border-white/15 text-slate-200 hover:border-amber-400/50 hover:text-amber-200'
            }`}
          >
            {isActiveEpisodeLocked ? (
              <>
                <Lock className="w-3.5 h-3.5 text-amber-300" />
                Terkunci · Buka Kunci
              </>
            ) : (
              <>
                <Unlock className="w-3.5 h-3.5 text-slate-400" />
                Kunci Episode Ini
              </>
            )}
          </button>
        </div>

        {/* Navbar Episode Adaptif (Grid ke bawah — semua episode langsung terlihat di semua layar) */}
        <div className="bg-[#0B1424] border border-white/10 rounded-2xl p-2.5 sm:p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1">
              Daftar Episode
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEpisodeNavFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  episodeNavFilter === 'all'
                    ? 'bg-white/12 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Semua ({EPISODE_NAV_ITEMS.length})
              </button>
              <button
                type="button"
                onClick={() => setEpisodeNavFilter('locked')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  episodeNavFilter === 'locked'
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40'
                    : 'text-slate-400 hover:text-amber-200'
                }`}
              >
                <Lock className="w-3 h-3" />
                Terkunci ({lockedEpisodeIds.length})
              </button>
            </div>
          </div>

          {(() => {
            const items =
              episodeNavFilter === 'locked'
                ? EPISODE_NAV_ITEMS.filter((ep) => lockedEpisodeIds.includes(ep.id))
                : EPISODE_NAV_ITEMS;
            if (items.length === 0) {
              return (
                <div className="px-3 py-4 text-center text-xs text-slate-400">
                  Belum ada episode terkunci. Klik <strong className="text-slate-200">&ldquo;Kunci Episode Ini&rdquo;</strong> di kanan atas untuk mengunci episode yang sudah selesai.
                </div>
              );
            }
            return (
              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1.5 sm:gap-2">
                {items.map((ep) => {
                  const isActive =
                    ep.kind === 'loka'
                      ? projectPreset === 'loka'
                      : projectPreset === 'programming' && storyPreset === ep.id;
                  const isLocked = lockedEpisodeIds.includes(ep.id);
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => {
                        if (ep.kind === 'loka') {
                          setProjectPreset('loka');
                          setCurrentFrame(0);
                          playerRef.current?.seekTo(0);
                        } else {
                          applyStoryPreset(ep.id);
                        }
                      }}
                      title={
                        isLocked
                          ? `${ep.num}. ${ep.label} (Terkunci)`
                          : `${ep.num}. ${ep.label}`
                      }
                      className={`w-full min-w-0 inline-flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl border text-xs transition-all cursor-pointer text-left ${
                        isActive
                          ? isLocked
                            ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-[0_0_16px_rgba(251,191,36,0.28)]'
                            : 'bg-sky-400 text-slate-950 border-sky-300 font-bold shadow-[0_0_16px_rgba(56,189,248,0.25)]'
                          : isLocked
                            ? 'bg-amber-400/10 text-amber-100 border-amber-400/35 hover:bg-amber-400/18 font-medium'
                            : 'bg-[#101B2E] text-slate-300 border-white/10 hover:text-white hover:border-white/25 font-medium'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 min-w-0 flex-1">
                        <span
                          className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                            isActive
                              ? 'bg-slate-950/20 text-slate-950'
                              : isLocked
                                ? 'bg-amber-400/20 text-amber-200'
                                : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {ep.num}
                        </span>
                        <span className="truncate">{ep.label}</span>
                      </span>
                      {isLocked && (
                        <Lock
                          className={`w-3 h-3 shrink-0 ${
                            isActive ? 'text-slate-950' : 'text-amber-300'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })()}
        </div>

        {isActiveEpisodeLocked && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-amber-400/10 border border-amber-400/35 text-xs text-amber-100">
            <span className="inline-flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                <strong>Episode ini terkunci</strong> agar teks, suara VO, dan audio tidak berubah lagi. Preview, putar, dan ekspor video tetap bisa dipakai.
              </span>
            </span>
            <button
              type="button"
              onClick={() => toggleEpisodeLock(activeEpisodeKey)}
              className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 text-amber-100 font-semibold whitespace-nowrap cursor-pointer"
            >
              Buka Kunci
            </button>
          </div>
        )}
      </div>

      {/* Filter Babak */}
      <div className="flex flex-wrap items-center gap-1.5">
        {projectPreset === 'programming' ? (
          <>
            <button
              type="button"
              onClick={() => {
                setProgChapterMode('all');
                setCurrentFrame(0);
                playerRef.current?.seekTo(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                progChapterMode === 'all'
                  ? 'bg-sky-500 text-slate-950 border-sky-400 font-semibold'
                  : 'bg-[#101B2E] text-slate-300 border-white/10 hover:text-white'
              }`}
            >
              Semua ({Math.round(totalPresetDuration)} Detik)
            </button>
            {activeChaptersList.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setProgChapterMode(ch.id);
                  setCurrentFrame(0);
                  playerRef.current?.seekTo(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  progChapterMode === ch.id
                    ? 'bg-sky-500 text-slate-950 border-sky-400 font-semibold'
                    : 'bg-[#101B2E] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {storyPreset === 'ai-dicoding' ||
                storyPreset === 'ai-camp-dbs' ||
                storyPreset === 'ai-hallucination' ||
                storyPreset === 'ai-study-modes' ||
                storyPreset === 'ai-rtf-prompt' ||
                storyPreset === 'ai-vibe-coding' ||
                storyPreset === 'ai-research-tools' ||
                storyPreset === 'editor-vs-agent' ||
                storyPreset === 'free-tier-rp0' ||
                storyPreset === 'git-rescue' ||
                storyPreset === 'ai-camp-s1' ||
                storyPreset === 'git-commit-ep13'
                  ? ch.label
                  : `${ch.index}. ${ch.label}`}
              </button>
            ))}
          </>
        ) : (
          LOKA_SCENE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setLokaSceneMode(tab.id);
                setCurrentFrame(0);
                playerRef.current?.seekTo(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lokaSceneMode === tab.id
                  ? 'bg-sky-500 text-slate-950 border-sky-400 font-semibold'
                  : 'bg-[#101B2E] text-slate-300 border-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))
        )}
      </div>

      {/* Layout 2 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Kanvas Remotion 9:16 */}
        <div className="lg:col-span-5 bg-[#101B2E] border border-white/10 rounded-xl p-5 flex flex-col items-center lg:sticky lg:top-24">
          <div className="w-full flex items-center justify-between mb-4">
            <div className="text-xs font-mono tabular-nums text-slate-300">
              Frame {currentFrame} / {durationInFrames} · {currentSec.toFixed(1)}d · Beat #{currentBeatNumber}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    Jeda
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Putar
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetPlayer}
                title="Ulang dari Frame 0"
                className="p-1.5 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[310px] aspect-[9/16] rounded-xl overflow-hidden border border-white/15 bg-[#091322] shadow-2xl">
            {projectPreset === 'programming' ? (
              <Player
                ref={playerRef}
                component={ProgrammingBasicsComposition}
                inputProps={programmingInputProps}
                durationInFrames={durationInFrames}
                compositionWidth={1080}
                compositionHeight={1920}
                fps={fps}
                loop
                controls
                style={PLAYER_STYLE}
              />
            ) : (
              <Player
                ref={playerRef}
                component={LokaComposition}
                inputProps={lokaInputProps}
                durationInFrames={durationInFrames}
                compositionWidth={1080}
                compositionHeight={1920}
                fps={fps}
                loop
                controls
                style={PLAYER_STYLE}
              />
            )}
          </div>

          <div className="w-full mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {projectPreset === 'programming' && (
                <span>
                  VO:{' '}
                  <strong className="text-emerald-400 font-mono tabular-nums">
                    {dubbingSourceMode === 'mp3' && masterMp3Url
                      ? storyPreset === 'programming'
                        ? 'VO Asli Natural (80.6d)'
                        : masterMp3Url === DEFAULT_AI_DICODING_DUBBING_MP3
                          ? 'Voice Over Standar (57.6d)'
                          : masterMp3Url === DEFAULT_AI_CAMP_DBS_DUBBING_MP3 ||
                              masterMp3Url === DEFAULT_AI_HALLUCINATION_DUBBING_MP3 ||
                              masterMp3Url === DEFAULT_AI_STUDY_MODES_DUBBING_MP3
                            ? `Voice Over Standar (${totalPresetDuration.toFixed(0)}d)`
                            : 'Audio Sendiri'
                      : `${generatedCount}/${activeChaptersList.length} AI Transkrip (${totalPresetDuration.toFixed(1)}d)`}
                  </strong>
                </span>
              )}
              <span>
                Backsound:{' '}
                <strong className="text-sky-400 font-mono tabular-nums">
                  {backsoundPreset === 'tech-spark'
                    ? 'Tech Spark'
                    : backsoundPreset === 'ai-camp-groove'
                      ? 'AI Camp Groove'
                      : backsoundPreset === 'lofi'
                        ? 'Lo-Fi Tech'
                        : backsoundPreset === 'upbeat'
                          ? 'Upbeat Synth'
                          : backsoundPreset === 'custom' && audioUrl
                            ? 'Musik Sendiri'
                            : 'Mati'}
                </strong>
                {activeBacksoundUrl
                  ? ` (${Math.round(backsoundVolume * 100)}%)`
                  : ''}
                {enableSfx ? ' + SFX' : ''}
              </span>
            </div>

            {projectPreset === 'programming' && (
              <div className="flex items-center gap-3">
                {storyPreset === 'git-commit-ep13' && (
                  <button
                    type="button"
                    disabled={isActiveEpisodeLocked}
                    onClick={() => plotTwistInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {plotTwistAudioUrl ? 'Audio Galau OK' : 'Unggah Audio Eksternal'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowSubtitles((v) => !v)}
                  className="text-sky-400 hover:text-sky-300 font-medium cursor-pointer whitespace-nowrap shrink-0"
                >
                  Takarir: {showSubtitles ? 'Tampil' : 'Mati'}
                </button>
              </div>
            )}
          </div>

          {/* Panel Ekspor Video MP4 */}
          <div className="w-full mt-4 pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-amber-400" />
                Ekspor Video (.mp4)
              </span>
              <button
                type="button"
                onClick={() => setIncludeHudInExport((v) => !v)}
                className="text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                HUD di Video: {includeHudInExport ? 'Tampil' : 'Bersih'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setExportQuality('fast')}
                className={`px-2 py-1.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                  exportQuality === 'fast'
                    ? 'bg-sky-500/15 border-sky-400/60 text-sky-300'
                    : 'bg-[#09111E] border-white/10 text-slate-400 hover:text-slate-200'
                }`}
              >
                720p Cepat
                <span className="block text-[10px] font-mono text-slate-400">
                  720p · 30fps
                </span>
              </button>
              <button
                type="button"
                onClick={() => setExportQuality('tiktok')}
                className={`px-2 py-1.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                  exportQuality === 'tiktok'
                    ? 'bg-amber-400/15 border-amber-400/60 text-amber-300'
                    : 'bg-[#09111E] border-white/10 text-slate-400 hover:text-slate-200'
                }`}
              >
                TikTok HD
                <span className="block text-[10px] font-mono text-slate-400">
                  1080p · 30fps
                </span>
              </button>
              <button
                type="button"
                onClick={() => setExportQuality('hd')}
                className={`px-2 py-1.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                  exportQuality === 'hd'
                    ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-300'
                    : 'bg-[#09111E] border-white/10 text-slate-400 hover:text-slate-200'
                }`}
              >
                Full HD 60
                <span className="block text-[10px] font-mono text-slate-400">
                  1080p · 60fps
                </span>
              </button>
            </div>
            {exportQuality === 'hd' && (
              <p className="text-[10px] text-amber-300/80 font-mono">
                1080p 60fps merender 2× lebih banyak frame & jauh lebih lama. Untuk TikTok, <strong>TikTok HD (1080p 30fps)</strong> tetap tajam dan selesai jauh lebih cepat.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportMp4}
                disabled={
                  renderJob?.status === 'preparing' ||
                  renderJob?.status === 'bundling' ||
                  renderJob?.status === 'rendering'
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {renderJob?.status === 'preparing' ||
                renderJob?.status === 'bundling' ||
                renderJob?.status === 'rendering' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Merender {Math.round((renderJob.progress || 0) * 100)}%
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Render & Unduh MP4
                  </>
                )}
              </button>

              {renderJob?.status === 'done' && downloadBlobUrl && (
                <a
                  href={downloadBlobUrl}
                  download={downloadFileName}
                  onClick={() =>
                    toast.success(
                      'Menyimpan Video MP4',
                      `File ${downloadFileName} diunduh ke perangkat Anda.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Simpan MP4
                </a>
              )}
            </div>

            {renderJob && (
              <div className="space-y-1.5">
                <div className="h-1.5 w-full bg-[#09111E] rounded-full overflow-hidden border border-white/10">
                  <div
                    className={`h-full transition-all duration-300 ${
                      renderJob.status === 'error'
                        ? 'bg-rose-500'
                        : renderJob.status === 'done'
                          ? 'bg-emerald-400'
                          : 'bg-sky-400'
                    }`}
                    style={{
                      width: `${Math.max(4, Math.round((renderJob.progress || 0) * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-[11px] font-mono tabular-nums break-words flex-1 ${
                      renderJob.status === 'error'
                        ? 'text-rose-400'
                        : renderJob.status === 'done'
                          ? 'text-emerald-400'
                          : 'text-slate-400'
                    }`}
                  >
                    {renderJob.status === 'error' ? renderJob.error : renderJob.stageLabel}
                  </p>
                  {(renderJob.status === 'bundling' || renderJob.status === 'rendering') &&
                    renderJob.id && (
                      <button
                        type="button"
                        onClick={handleCancelRender}
                        className="text-[11px] font-mono text-rose-400 hover:text-rose-300 shrink-0 cursor-pointer"
                      >
                        Batalkan
                      </button>
                    )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Kolom Kanan: Dubbing Studio, Tempo & Editor Konten */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Editor Link Pendaftaran Khusus AI Camp × DBS */}
          {projectPreset === 'programming' && storyPreset === 'ai-camp-dbs' && (
            <div className="bg-[#101B2E] border border-amber-400/35 rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-amber-300">
                    Link Pendaftaran AI Camp × DBS Foundation
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Tempel link pendaftaran Anda di sini agar langsung tampil menonjol di kartu ajakan video (Babak 08).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProgTerminalCmd(DEFAULT_AI_CAMP_REFERRAL_LINK);
                    if (typeof window !== 'undefined') {
                      window.localStorage.setItem(
                        AI_CAMP_REFERRAL_STORAGE_KEY,
                        DEFAULT_AI_CAMP_REFERRAL_LINK
                      );
                    }
                    toast.info(
                      'Link Pendaftaran Direset',
                      `Kembali ke link standar ${DEFAULT_AI_CAMP_REFERRAL_LINK}.`
                    );
                  }}
                  className="px-2.5 py-1 rounded-md border border-white/15 text-xs text-slate-300 hover:text-white hover:border-amber-400/50 cursor-pointer"
                >
                  Reset Standar
                </button>
              </div>
              <input
                type="text"
                value={progTerminalCmd}
                onChange={(e) => {
                  const val = e.target.value;
                  setProgTerminalCmd(val);
                  if (typeof window !== 'undefined') {
                    window.localStorage.setItem(AI_CAMP_REFERRAL_STORAGE_KEY, val);
                  }
                }}
                placeholder="Tempel link pendaftaran Anda (mis. s.id/aicamp-kamu)"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#09111E] border border-white/15 font-mono text-sm text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>
          )}

          {/* Panel Utama Episode 13: Unggah Audio Eksternal & Ekspresi Karakter */}
          {projectPreset === 'programming' && storyPreset === 'git-commit-ep13' && (
            <div className="bg-[#101B2E] border border-sky-400/35 rounded-xl p-6 space-y-5 shadow-lg shadow-sky-950/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
                    <Music className="w-4 h-4 text-sky-400" />
                    Unggah Audio Eksternal (Episode 13)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Masukkan lagu eksternal untuk plot twist (27.0–65.0d · default mulai menit 2:37 lagu) serta opsional backsound kustom (0–27.0d).
                  </p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 shrink-0 self-start sm:self-auto">
                  Transisi Halus 27.0d
                </span>
              </div>

              {/* Indikator Alur Audio */}
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                <div className="px-2.5 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-400/30 text-emerald-300 text-center">
                  0–27.0d · Lo-fi + Pop
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-rose-500/12 border border-rose-400/30 text-rose-300 text-center">
                  {plotTwistStartSec <= 27.05
                    ? '27.0d · Transisi Langsung'
                    : `27.0–${plotTwistStartSec.toFixed(1)}d · Hening`}
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-sky-500/12 border border-sky-400/30 text-sky-300 text-center">
                  {plotTwistStartSec.toFixed(1)}–65.0d · dari {formatClockSec(plotTwistOffsetSec)}
                </div>
              </div>

              <input
                ref={plotTwistInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => {
                  if (isActiveEpisodeLocked) {
                    e.target.value = '';
                    toast.info(
                      'Episode Terkunci',
                      'Buka kunci Episode 13 terlebih dahulu untuk mengganti lagu plot twist.'
                    );
                    return;
                  }
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (plotTwistAudioUrl?.startsWith('blob:')) {
                    URL.revokeObjectURL(plotTwistAudioUrl);
                  }
                  const nextUrl = URL.createObjectURL(file);
                  setPlotTwistAudioUrl(nextUrl);
                  setPlotTwistAudioLabel(file.name);
                  setPlotTwistStartSec(27.0);
                  toast.success(
                    'Audio Plot Twist Terpasang',
                    `${file.name} masuk tepat di detik 27.0 (mulai ${formatClockSec(plotTwistOffsetSec)} lagu) sampai 65.0d.`
                  );
                  // Simpan otomatis di server agar tidak hilang saat refresh/restart
                  setIsSavingPlotTwist(true);
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    fetch('/api/ep13-plot-twist-audio', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        base64: String(reader.result || ''),
                        mimeType: file.type || 'audio/mpeg',
                        fileName: file.name,
                      }),
                    })
                      .then((res) => (res.ok ? res.json() : null))
                      .then((saved: { url?: string; fileName?: string } | null) => {
                        if (saved?.url) {
                          URL.revokeObjectURL(nextUrl);
                          setPlotTwistAudioUrl(saved.url);
                          setPlotTwistAudioLabel(saved.fileName || file.name);
                        }
                      })
                      .catch(() => {})
                      .finally(() => setIsSavingPlotTwist(false));
                  };
                  reader.readAsDataURL(file);
                  e.target.value = '';
                }}
              />

              {/* Slot 1: Lagu Plot Twist Eksternal */}
              <div className="p-4 rounded-xl bg-[#09111E] border border-sky-400/25 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-sky-200">
                      1. Lagu Plot Twist · {plotTwistAudioLabel || 'Sisa Rasa - Mahalini (Cover By Rizky Febian).mp3'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Bisa unggah <strong className="text-slate-200">lagu full</strong> maupun yang <strong className="text-slate-200">sudah dipotong</strong>. Jika lagu full, cukup geser <em>Mulai dari detik lagu</em> ke awal reff!
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={isActiveEpisodeLocked}
                    onClick={() => plotTwistInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-4 h-4" />
                    {plotTwistAudioUrl
                      ? 'Ganti File Audio Plot Twist'
                      : 'Unggah Audio Plot Twist (MP3 / WAV / M4A)'}
                  </button>
                  {plotTwistAudioUrl && (
                    <button
                      type="button"
                      disabled={isActiveEpisodeLocked}
                      onClick={() => {
                        if (isActiveEpisodeLocked) return;
                        if (plotTwistAudioUrl.startsWith('blob:')) {
                          URL.revokeObjectURL(plotTwistAudioUrl);
                        }
                        setPlotTwistAudioUrl(null);
                        setPlotTwistAudioLabel('');
                        setPlotTwistOffsetSec(157);
                        void fetch('/api/ep13-plot-twist-audio', { method: 'DELETE' }).catch(() => {});
                      }}
                      className="px-3 py-2 rounded-lg bg-white/5 hover:bg-rose-500/20 border border-white/10 text-xs text-slate-300 hover:text-rose-200 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Hapus
                    </button>
                  )}
                </div>

                {plotTwistAudioUrl && (
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono text-emerald-300 truncate">
                        {isSavingPlotTwist ? 'Menyimpan permanen… ' : 'Terpasang: '}
                        {plotTwistAudioLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const el = plotTwistPreviewAudioRef.current;
                          if (!el) return;
                          el.currentTime = plotTwistOffsetSec;
                          void el.play().catch(() => {});
                        }}
                        className="px-2.5 py-1 rounded-md bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 font-semibold cursor-pointer shrink-0"
                      >
                        Uji dari {formatClockSec(plotTwistOffsetSec)}
                      </button>
                    </div>
                    <audio
                      ref={plotTwistPreviewAudioRef}
                      src={plotTwistAudioUrl}
                      controls
                      onLoadedMetadata={(e) => {
                        const dur = e.currentTarget.duration;
                        if (Number.isFinite(dur) && dur > 5) {
                          const maxDur = Math.floor(dur);
                          setPlotTwistDurationSec(maxDur);
                          if (plotTwistOffsetSec >= maxDur - 2) {
                            setPlotTwistOffsetSec(0);
                          }
                        }
                      }}
                      className="w-full h-9 rounded-lg"
                    />
                  </div>
                )}

                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-300">
                      Mulai dari detik lagu (trim untuk lagu full)
                    </span>
                    <span className="font-mono tabular-nums text-amber-300 font-semibold">
                      {formatClockSec(plotTwistOffsetSec)} ({plotTwistOffsetSec.toFixed(1)}d)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(10, Math.floor(plotTwistDurationSec - 5))}
                    step={0.5}
                    value={Math.min(
                      plotTwistOffsetSec,
                      Math.max(10, Math.floor(plotTwistDurationSec - 5))
                    )}
                    onChange={(e) => setPlotTwistOffsetSec(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>00:00 (pakai jika sudah dipotong)</span>
                    <span>{formatClockSec(Math.max(10, plotTwistDurationSec - 5))}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Masuk di Timeline Video</span>
                      <span className="font-mono tabular-nums text-sky-300 font-semibold">
                        {plotTwistStartSec.toFixed(1)}d
                      </span>
                    </div>
                    <input
                      type="range"
                      min={27}
                      max={32}
                      step={0.1}
                      value={plotTwistStartSec}
                      onChange={(e) => setPlotTwistStartSec(Number(e.target.value))}
                      className="w-full accent-sky-400 cursor-pointer"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Volume Puncak (fade to black)</span>
                      <span className="font-mono tabular-nums text-sky-300 font-semibold">
                        {Math.round(plotTwistAudioVolume * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={Math.round(plotTwistAudioVolume * 100)}
                      onChange={(e) =>
                        setPlotTwistAudioVolume(Number(e.target.value) / 100)
                      }
                      className="w-full accent-sky-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Slot 2: Backsound Utama 0-27d (Opsional Kustom) */}
              <div className="p-4 rounded-xl bg-[#09111E] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-slate-200">
                    2. Backsound Awal (0–27.0d · opsional ganti file)
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {audioAnalysis
                      ? `File kustom aktif: ${audioAnalysis.fileName} (${audioAnalysis.estimatedBpm} BPM)`
                      : 'Default memakai Lo-Fi Tech Minimalis bawaan & otomatis terpotong di 27.0d.'}
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-100 cursor-pointer transition-colors shrink-0">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  {isAnalyzingAudio ? 'Menganalisis...' : 'Unggah Backsound (MP3/WAV)'}
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Kontrol Ekspresi Karakter Mascot */}
              <div className="pt-2 border-t border-white/10 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-100">
                    Ekspresi Karakter di Video (7 Pose Aktif · Termasuk Galau)
                  </p>
                  <span className="text-[11px] font-mono text-amber-300">
                    {mascotExpression === 'auto'
                      ? 'Auto per adegan'
                      : `Kunci: ${mascotExpression}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'auto', label: 'Otomatis' },
                      { id: 'galau', label: 'Galau' },
                      { id: 'thumbsup', label: 'Jempol' },
                      { id: 'thinking', label: 'Mikir' },
                      { id: 'shocked', label: 'Kaget' },
                      { id: 'coding', label: 'Ngoding' },
                      { id: 'celebrate', label: 'Semangat' },
                      { id: 'neutral', label: 'Kalem' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMascotExpression(item.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                        mascotExpression === item.id
                          ? item.id === 'galau'
                            ? 'bg-sky-400 text-slate-950 border-sky-300'
                            : 'bg-amber-400 text-slate-950 border-amber-300'
                          : 'bg-[#09111E] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  Mode Otomatis: Jempol/Mikir/Kaget (Pembuka) → Kaget/Jempol (Kesalahan 1) → Kaget/Ngoding/Semangat (Kesalahan 2) → Detektif git status (Kesalahan 3) → Kaget → <strong className="text-sky-300">Galau berkaca-kaca</strong> (Plot Twist 27–41.8d) → <strong className="text-sky-300">Galau</strong> → Kalem fade out (Ikhlas).
                </p>
              </div>
            </div>
          )}

          {/* Blok Dubbing Suara dari Transkrip (Khusus Animasi Dasar Pemrograman) */}
          {projectPreset === 'programming' && (
            <div className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
                    <Mic className="w-4 h-4 text-amber-400" />
                    Dubbing Suara Tersinkron (Audio Pengguna & AI)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {storyPreset === 'ai-camp-dbs'
                      ? 'Alur 9 babak AI Camp × DBS dengan SFX dinamis, ajakan Link Pendaftaran & Misi 1 (Financial Literacy + Inspirational), serta penutup komen "MAU" (97 detik).'
                      : storyPreset === 'ai-dicoding'
                        ? 'Alur 6 babak Waveno.ai (Kode Hijau, Glitch Error, Hapus Prompt, 4 Pilar Hologram, Detektif Kode, Save Caption) mengalir utuh selama 58 detik (00:00 – 00:58).'
                        : storyPreset === 'ai-hallucination'
                          ? 'Alur 6 babak Halusinasi AI (Hook Tanya Dulu, Buku Fiktif, Mesin Puzzle Kata, Rak Buku Kosong, 3 Trik Detektif, Save & Follow Waveno.ai) mengalir utuh selama 77 detik.'
                          : storyPreset === 'ai-study-modes'
                            ? 'Alur 7 babak Tips Penggunaan AI (Hook 4 Mode, Tutor Pribadi, Pembuat Kuis, Ringkas Materi, Debat Balik, Ringkasan Checklist, Komen BELAJAR) mengalir utuh selama 80 detik.'
                            : storyPreset === 'ai-rtf-prompt'
                              ? 'Versi padat 6 babak dengan hook STOP penahan scroll (R Role, T Task, F Format, Bonus Kritik Diri, Komen PROMPT). 6 klip VO AI siap pakai dengan gaya Puck terkunci.'
                              : storyPreset === 'ai-vibe-coding'
                                ? 'Alur cepat 6 babak (43 detik · High Retention · 6/6 VO siap): Hook "Nggak Bisa Ngoding?" (glitch → wireframe LIVE), Ide → PRD.md → Figma/Google Stitch, AI Editor (Antigravity/Cursor), Pipeline Supabase → 0 Errors → GitHub, Klik Deploy Vercel, hingga Penutup Emas "SELAMAT!" + Save & Follow.'
                                : storyPreset === 'ai-research-tools'
                                  ? 'Alur padat 5 babak (42 detik · 5/5 VO siap): Hook Hati-Hati Cari Jurnal, Perplexity, Elicit (tabel 3 kolom), Consensus (YES 82%), lalu Ringkasan 3 Tools + Save & Follow.'
                                  : storyPreset === 'editor-vs-agent'
                                    ? 'Alur 6 babak (40 detik · seamless loop): Hook Split Petir (JADUL vs AI AGENT), Kubu Jadul Tools (VS Code, Sublime Text, Vim · 100% GRATIS & RINGAN), Plus-Minus Jadul (Logika Tajam → Lama), AI Agent Tools (Cursor, Windsurf, Kiro, Antigravity · FREEMIUM), Plus-Minus Agent (4 file panah → Glitch RAWAN BUG), Punchline OVERPOWER + Flash Loop.'
                                    : storyPreset === 'free-tier-rp0'
                                      ? 'Alur 7 babak (40 detik · Glassmorphism Dark UI): Hook shake-in Rp 2.000.000 dicoret merah jadi Rp 0, Zoom-out grid 4 slot Stack Gratis 2026, Kartu 1 Figma/Stitch (rotasi 3D + trim path UI), Kartu 2 Vercel/Cloudflare (kilat deploy), Kartu 3 Supabase Postgres (silinder 3D + garis data), Kartu 4 Auth & Storage (gembok & awan mengunci alur), ditutup stempel TOTAL: Rp 0/BULAN + bookmark berkedip.'
                                      : storyPreset === 'git-rescue'
                                        ? 'Alur 6 babak (62 detik · 6/6 VO siap · Dark-Mode UI Motion): Hook 3 file berantakan disapu jadi 1 folder rapi, Git di laptop (3 save point), Fungsi & Tujuan Git, Simulasi Tanpa Git vs Pakai Git (salah timpa vs balik aman), perbandingan GitHub vs GitLab, ditutup diagram pohon penuh + Save buat pemula!'
                                        : storyPreset === 'ai-camp-s1'
                                          ? 'Alur 9 babak (46 detik · 9/9 VO siap · Dark-Mode UI Motion): Hook freeze-frame laptop + file duplikat & Git breakout, transisi grafik cabang vertikal, 6 node berurutan (init, status, add ., commit -m save point, push, pull), ditutup perayaan konfeti + Save buat pemula!'
                                          : storyPreset === 'git-commit-ep13'
                                            ? 'Alur 6 babak (65 detik · 60fps · 6/6 VO ekspresif Puck siap · Dark-Mode Git Branch + Dot-Grid): 0–27d lo-fi tech minimalis & SFX snap/pop UI ringan pada 3 node kesalahan commit, transisi halus di 27.0d, lalu 27.0–65.0d (38 detik penuh) lagu plot twist mulai dari menit 2:37 (naik penuh saat tahan & fade to black panjang) bersama animasi branch terpisah "kamu" vs "dia" & terminal git commit -m "ikhlas".'
                                            : storyPreset === 'ai-camp-mahasiswa'
                                              ? 'Versi singkat & padat dari Ide 3 khusus Mahasiswa (47 detik · 5/5 VO Puck siap · tanpa SMK): Hook 100% Gratis DBS Foundation × Dicoding, 2 Track (AI Engineer & Data Science + Capstone), Benefit Rp 0 · s/d 20 SKS · Sertifikat, Deadline 31 Jan 2027 & Misi 1 (Financial Literacy + Inspirational), ditutup CTA komen "MAU" + Save & Follow.'
                                              : 'Durasi seluruh 8 babak telah dikunci tepat mengikuti jeda suara pada file WAV Anda (00:00 – 01:21).'}
                  </p>
                </div>
                {activeProgChapter && (
                  <span className="text-xs font-mono tabular-nums text-sky-400 shrink-0">
                    {storyPreset === 'ai-dicoding' ||
                    storyPreset === 'ai-camp-dbs' ||
                    storyPreset === 'ai-hallucination' ||
                    storyPreset === 'ai-study-modes' ||
                    storyPreset === 'ai-rtf-prompt' ||
                    storyPreset === 'ai-vibe-coding' ||
                    storyPreset === 'ai-research-tools' ||
                    storyPreset === 'editor-vs-agent' ||
                    storyPreset === 'free-tier-rp0' ||
                    storyPreset === 'git-rescue' ||
                    storyPreset === 'ai-camp-s1' ||
                    storyPreset === 'git-commit-ep13' ||
                    storyPreset === 'ai-camp-mahasiswa'
                      ? `Aktif: ${activeProgChapter.label} (${activeProgChapter.timeRange})`
                      : `Aktif: Babak ${activeProgChapter.index} (${activeProgChapter.timeRange})`}
                  </span>
                )}
              </div>

              {/* Pemilih Sumber Audio Dubbing */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#09111E] border border-white/10">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDubbingSourceMode('mp3')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      dubbingSourceMode === 'mp3'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    Audio Dubbing Anda
                  </button>
                  <button
                    type="button"
                    onClick={() => setDubbingSourceMode('ai')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      dubbingSourceMode === 'ai'
                        ? 'bg-sky-500 text-slate-950'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    Generate AI TTS
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono text-slate-400 truncate max-w-[230px]">
                    {masterMp3Label}
                  </span>
                  <label className="px-2.5 py-1 rounded-md border border-white/15 text-slate-200 hover:border-sky-400/50 cursor-pointer whitespace-nowrap">
                    Ganti Audio
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleMasterDubbingUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Pengaturan Suara & Tombol Generate */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-[#09111E] border border-white/10">
                <div className="flex items-center gap-2 text-xs">
                  {isVoiceStyleLocked ? (
                    <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <Unlock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                  <span className="font-semibold text-slate-100">
                    Gaya Suara VO: {isVoiceStyleLocked ? 'Puck · Pria Energik & Antusias' : `${dubbingVoice} · Kustom`}
                  </span>
                  <span
                    className={`text-[11px] font-mono ${
                      isVoiceStyleLocked ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {isVoiceStyleLocked ? 'Terkunci' : 'Bebas Diubah'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleVoiceStyleLock}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/15 bg-white/5 hover:border-sky-400/50 text-[11px] font-medium text-slate-200 transition-colors cursor-pointer"
                >
                  {isVoiceStyleLocked ? (
                    <>
                      <Unlock className="w-3 h-3" />
                      Buka Kunci
                    </>
                  ) : (
                    <>
                      <Lock className="w-3 h-3" />
                      Kunci Gaya Ini
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Karakter Suara AI</span>
                  <select
                    value={dubbingVoice}
                    disabled={isVoiceStyleLocked}
                    onChange={(e) => setDubbingVoice(e.target.value as DubbingVoice)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {VOICE_OPTIONS.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Arahan Gaya Bicara</span>
                  <input
                    type="text"
                    value={dubbingStyle}
                    disabled={isVoiceStyleLocked}
                    onChange={(e) => setDubbingStyle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400 disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-slate-400">Gaya Ekspresif:</span>
                {VOICE_STYLE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={isVoiceStyleLocked}
                    onClick={() => setDubbingStyle(preset.style)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
                      dubbingStyle === preset.style
                        ? 'bg-sky-500/20 border-sky-400/60 text-sky-200'
                        : 'bg-[#09111E] border-white/10 text-slate-300 hover:border-white/25 cursor-pointer'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSyncEditedDubbing}
                  disabled={Boolean(generatingProgress) || isActiveEpisodeLocked}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-4 h-4" />
                  {generatingProgress ||
                    (hasGeneratedAiClips && editedChaptersInfo.needsAiSync.length > 0 && editedChaptersInfo.needsAiSync.length < activeChaptersList.length
                      ? `Perbarui ${editedChaptersInfo.needsAiSync.length} Babak yang Diedit`
                      : `Buat Voice Over dari Transkrip (${activeChaptersList.length} Babak)`)}
                </button>

                {hasGeneratedAiClips && (
                  <button
                    type="button"
                    onClick={handleGenerateAllDubbing}
                    disabled={Boolean(generatingProgress) || isActiveEpisodeLocked}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#09111E] border border-white/15 hover:border-amber-400/50 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Buat Ulang Semua ({activeChaptersList.length})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setBrowserSpeechEnabled((v) => !v)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    browserSpeechEnabled
                      ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                      : 'bg-[#09111E] border-white/15 text-slate-300 hover:border-white/30'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  Suara Browser Instan: {browserSpeechEnabled ? 'Aktif' : 'Mati'}
                </button>

                <button
                  type="button"
                  onClick={handleCopyAllTranscripts}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#09111E] border border-white/15 hover:border-sky-400/50 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedTranscriptKey === 'all' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-sky-400" />
                  )}
                  {copiedTranscriptKey === 'all'
                    ? 'Transkrip Tersalin'
                    : 'Salin Semua Transkrip'}
                </button>

                {editedChaptersInfo.editedFromDefaultCount > 0 && !isActiveEpisodeLocked && (
                  <button
                    type="button"
                    onClick={handleResetDefaultScripts}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 hover:border-rose-400/50 text-xs text-slate-300 hover:text-rose-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Skrip Standar
                  </button>
                )}

                {generatedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleDownloadMergedWav}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Unduh Track Dubbing (.wav)
                  </button>
                )}
              </div>

              {(editedChaptersInfo.editedFromDefaultCount > 0 && dubbingSourceMode === 'mp3') && (
                <div className="p-3 rounded-lg bg-amber-400/10 border border-amber-400/35 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
                  <span>
                    Ada <strong>{editedChaptersInfo.editedFromDefaultCount} babak transkrip</strong> yang sudah Anda edit. Audio saat ini masih memakai rekaman standar—klik tombol kuning di atas untuk langsung membuat voice over sesuai teks baru Anda.
                  </span>
                </div>
              )}

              {dubbingSourceMode === 'ai' && hasGeneratedAiClips && editedChaptersInfo.needsAiSync.length > 0 && (
                <div className="p-3 rounded-lg bg-sky-500/10 border border-sky-400/35 flex flex-wrap items-center justify-between gap-2 text-xs text-sky-200">
                  <span>
                    <strong>{editedChaptersInfo.needsAiSync.length} babak</strong> berubah setelah audio terakhir dibuat. Klik <strong>Perbarui {editedChaptersInfo.needsAiSync.length} Babak yang Diedit</strong> agar suara dan durasi videonya ikut ter-update.
                  </span>
                </div>
              )}

              {dubbingError && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 leading-relaxed">
                  {dubbingError}
                </div>
              )}

              {/* Daftar Transkrip Babak yang Dapat Diedit */}
              <div className="space-y-2.5 pt-2 border-t border-white/10 max-h-[340px] overflow-y-auto pr-1">
                {activeChaptersList.map((ch, idx) => {
                  const isCurrent = idx === activeProgChapterIdx;
                  const clip = generatedClips[ch.id];
                  const hasWav = Boolean(clip);
                  const currentText = (chapterScripts[ch.id] ?? ch.voScript).trim();
                  const isStale = Boolean(clip && clip.sourceText.trim() !== currentText);
                  const isEditedFromDef = editedChaptersInfo.editedFromDefaultSet.has(ch.id);

                  return (
                    <div
                      key={ch.id}
                      className={`p-3 rounded-xl border transition-colors space-y-2 ${
                        isCurrent
                          ? 'bg-sky-500/10 border-sky-400/50'
                          : isStale || (isEditedFromDef && !hasWav)
                            ? 'bg-amber-400/5 border-amber-400/35'
                            : 'bg-[#09111E] border-white/10'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (progChapterMode === 'all') {
                              playerRef.current?.seekTo(Math.round(ch.startSec * fps));
                            } else {
                              setProgChapterMode(ch.id);
                              playerRef.current?.seekTo(0);
                            }
                          }}
                          className="text-xs font-semibold text-slate-100 hover:text-sky-400 transition-colors cursor-pointer"
                        >
                          {storyPreset !== 'ai-dicoding' &&
                            storyPreset !== 'ai-camp-dbs' &&
                            storyPreset !== 'ai-hallucination' &&
                            storyPreset !== 'ai-study-modes' &&
                            storyPreset !== 'ai-rtf-prompt' &&
                            storyPreset !== 'ai-vibe-coding' &&
                            storyPreset !== 'ai-research-tools' &&
                            storyPreset !== 'editor-vs-agent' &&
                            storyPreset !== 'free-tier-rp0' &&
                            storyPreset !== 'git-rescue' &&
                            storyPreset !== 'ai-camp-s1' &&
                            storyPreset !== 'git-commit-ep13' && (
                              <span className="font-mono text-amber-400 mr-1.5">
                                {ch.index}.
                              </span>
                            )}
                          {ch.label} ·{' '}
                          <span className="font-mono text-slate-400 font-normal">
                            {ch.timeRange}
                          </span>
                        </button>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-mono ${
                              isStale
                                ? 'text-amber-300'
                                : hasWav
                                  ? 'text-emerald-400'
                                  : isEditedFromDef
                                    ? 'text-amber-300'
                                    : 'text-slate-500'
                            }`}
                          >
                            {isStale
                              ? 'Teks Diubah · Perlu Update'
                              : hasWav
                                ? `AI ${clip.durationSec.toFixed(1)}d · Sinkron`
                                : isEditedFromDef
                                  ? 'Teks Diedit'
                                  : 'Audio Standar'}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyTranscript(
                                ch.id,
                                (chapterScripts[ch.id] ?? ch.voScript).trim()
                              )
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-white/15 text-[11px] text-slate-200 hover:border-sky-400/50 cursor-pointer"
                          >
                            {copiedTranscriptKey === ch.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                Tersalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                Salin
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => playClipPreview(ch.id)}
                            className="px-2 py-1 rounded-md border border-white/15 text-[11px] text-slate-200 hover:border-sky-400/50 cursor-pointer"
                          >
                            Dengar
                          </button>
                          <button
                            type="button"
                            disabled={Boolean(generatingProgress) || isActiveEpisodeLocked}
                            onClick={() => handleGenerateOne(ch.id, ch.label)}
                            className={`px-2 py-1 rounded-md border text-[11px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                              isStale || (isEditedFromDef && !hasWav)
                                ? 'bg-amber-400/20 border-amber-400/60 text-amber-200 font-semibold hover:bg-amber-400/30'
                                : 'bg-white/5 border-white/15 text-sky-300 hover:bg-sky-500/15'
                            }`}
                          >
                            {isStale ? 'Update AI' : 'Buat AI'}
                          </button>
                        </div>
                      </div>

                      <textarea
                        rows={2}
                        disabled={isActiveEpisodeLocked}
                        value={chapterScripts[ch.id] ?? ch.voScript}
                        onChange={(e) => {
                          if (isActiveEpisodeLocked) return;
                          const nextVal = e.target.value;
                          setScriptsByPreset((prev) => ({
                            ...prev,
                            [storyPreset]: {
                              ...prev[storyPreset],
                              [ch.id]: nextVal,
                            },
                          }));
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C15] border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-sky-400 resize-none leading-relaxed disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Blok Kontrol Backsound, SFX Transisi, Tempo & Web Audio Analyzer */}
          <div className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
                  <Music className="w-4 h-4 text-sky-400" />
                  Backsound Musik, SFX Transisi & Tempo (BPM)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Musik latar 120 BPM dengan auto-ducking di bawah suara dubbing dan efek whoosh/pop tiap pindah babak.
                </p>
              </div>
              <div className="text-right font-mono tabular-nums shrink-0">
                <span className="text-2xl font-bold text-amber-400">{bpm}</span>
                <span className="text-xs text-slate-400 ml-1.5">BPM</span>
              </div>
            </div>

            {/* Pemilih Trek Backsound & Pengaturan Volume Mixing */}
            <div className="p-4 rounded-xl bg-[#09111E] border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200">
                  Pilih Trek Backsound
                </span>
                <button
                  type="button"
                  onClick={() => setEnableSfx((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    enableSfx
                      ? 'bg-amber-400/15 border-amber-400/50 text-amber-300'
                      : 'bg-[#101B2E] border-white/15 text-slate-400'
                  }`}
                >
                  SFX Transisi Babak: {enableSfx ? 'Aktif' : 'Mati'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setBacksoundPreset('tech-spark');
                    setBpm(120);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                    backsoundPreset === 'tech-spark'
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-[#101B2E] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Tech Spark
                  <span
                    className={`block text-[11px] font-mono font-normal ${
                      backsoundPreset === 'tech-spark'
                        ? 'text-slate-900'
                        : 'text-slate-400'
                    }`}
                  >
                    120 BPM · Modern
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBacksoundPreset('ai-camp-groove');
                    setBpm(120);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                    backsoundPreset === 'ai-camp-groove'
                      ? 'bg-sky-500 text-slate-950 border-sky-400'
                      : 'bg-[#101B2E] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  AI Camp Groove
                  <span
                    className={`block text-[11px] font-mono font-normal ${
                      backsoundPreset === 'ai-camp-groove'
                        ? 'text-slate-900'
                        : 'text-slate-400'
                    }`}
                  >
                    120 BPM · Promo
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBacksoundPreset('lofi');
                    setBpm(120);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                    backsoundPreset === 'lofi'
                      ? 'bg-sky-500 text-slate-950 border-sky-400'
                      : 'bg-[#101B2E] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Lo-Fi Tech
                  <span
                    className={`block text-[11px] font-mono font-normal ${
                      backsoundPreset === 'lofi' ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    120 BPM · Hangat
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBacksoundPreset('upbeat');
                    setBpm(120);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                    backsoundPreset === 'upbeat'
                      ? 'bg-sky-500 text-slate-950 border-sky-400'
                      : 'bg-[#101B2E] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Upbeat Synth
                  <span
                    className={`block text-[11px] font-mono font-normal ${
                      backsoundPreset === 'upbeat' ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    120 BPM · Enerjik
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!audioUrl}
                  onClick={() => setBacksoundPreset('custom')}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    backsoundPreset === 'custom'
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-[#101B2E] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Musik Sendiri
                  <span
                    className={`block text-[11px] font-mono font-normal truncate ${
                      backsoundPreset === 'custom' ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {audioAnalysis ? `${audioAnalysis.estimatedBpm} BPM` : 'Unggah dulu'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setBacksoundPreset('none')}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                    backsoundPreset === 'none'
                      ? 'bg-rose-500 text-slate-950 border-rose-400'
                      : 'bg-[#101B2E] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Tanpa Musik
                  <span
                    className={`block text-[11px] font-mono font-normal ${
                      backsoundPreset === 'none' ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    Hanya Dubbing
                  </span>
                </button>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    Volume Backsound (otomatis mengecil di bawah suara dubbing)
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-sky-400">
                    {Math.round(backsoundVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={Math.round(backsoundVolume * 100)}
                  onChange={(e) => setBacksoundVolume(Number(e.target.value) / 100)}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              {storyPreset === 'git-commit-ep13' && (
                <p className="text-[11px] text-sky-300/90 pt-1">
                  Lagu plot twist &amp; kontrol masuknya (27.0–65.0d · mulai menit 2:37) tersedia di kartu <strong>Unggah Audio Eksternal</strong> di paling atas panel kanan.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <input
                type="range"
                min={80}
                max={160}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-xs font-mono tabular-nums text-slate-400">
                <span>80 BPM</span>
                <span>1 Beat = {framesPerBeat.toFixed(1)} frame @ 60fps</span>
                <span>160 BPM</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleTapTempo}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#09111E] border border-white/15 hover:border-sky-400/60 text-xs font-semibold text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Activity className="w-4 h-4 text-sky-400" />
                Tap Tempo Manual
              </button>

              <button
                type="button"
                onClick={() => setMetronomeEnabled((v) => !v)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  metronomeEnabled
                    ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                    : 'bg-[#09111E] border-white/15 text-slate-400'
                }`}
              >
                {metronomeEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                Metronome: {metronomeEnabled ? 'Aktif' : 'Mati'}
              </button>

              <button
                type="button"
                onClick={() => setShowBeatHud((v) => !v)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showBeatHud
                    ? 'bg-sky-500/15 border-sky-400/50 text-sky-300'
                    : 'bg-[#09111E] border-white/15 text-slate-400'
                }`}
              >
                HUD Ketukan: {showBeatHud ? 'Tampil' : 'Sembunyi'}
              </button>

              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                <Upload className="w-4 h-4" />
                {isAnalyzingAudio ? 'Menganalisis...' : 'Unggah Musik (MP3/WAV)'}
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleAudioUpload}
                  className="hidden"
                />
              </label>
            </div>

            {audioError && <p className="text-xs text-rose-400">{audioError}</p>}

            {audioAnalysis && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-200 font-medium">
                    <Music className="w-4 h-4 text-amber-400" />
                    <span className="truncate max-w-[240px]">
                      {audioAnalysis.fileName}
                    </span>
                  </div>
                  <div className="font-mono tabular-nums text-slate-400">
                    Durasi {audioAnalysis.durationSec.toFixed(1)}d · Terdeteksi{' '}
                    <span className="text-amber-400 font-semibold">
                      {audioAnalysis.estimatedBpm} BPM
                    </span>{' '}
                    · {audioAnalysis.beatTimes.length} transient
                  </div>
                </div>

                <div className="relative h-16 bg-[#09111E] rounded-lg border border-white/10 px-2 flex items-center gap-[2px] overflow-hidden">
                  {audioAnalysis.waveformPeaks.map((peak, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-sky-400/50 rounded-xs"
                      style={{ height: `${Math.max(8, peak * 92)}%` }}
                    />
                  ))}
                  {audioAnalysis.beatTimes.slice(0, 80).map((bt, idx) => {
                    const leftPct = (bt / audioAnalysis.durationSec) * 100;
                    return (
                      <div
                        key={idx}
                        style={{ left: `${leftPct}%` }}
                        className="absolute top-0 bottom-0 w-px bg-amber-400/70"
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Blok Editor Konten Real-Time */}
          <div className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-50">
              Kustomisasi Teks, Bahasa, Framework & Maskot
            </h2>

            {projectPreset === 'programming' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Subjudul Atas (Cyan)</span>
                  <input
                    type="text"
                    value={progTopText}
                    onChange={(e) => setProgTopText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Judul Tengah (Putih)</span>
                  <input
                    type="text"
                    value={progMainText}
                    onChange={(e) => setProgMainText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Kata Kunci Raksasa (Kuning)</span>
                  <input
                    type="text"
                    value={progAccentWord}
                    onChange={(e) => setProgAccentWord(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-amber-300 font-semibold focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Handle CTA Penutup</span>
                  <input
                    type="text"
                    value={progCtaHandle}
                    onChange={(e) => setProgCtaHandle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">4 Bahasa (Pisah Koma)</span>
                  <input
                    type="text"
                    value={featuredLanguages}
                    onChange={(e) => setFeaturedLanguages(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">4 Framework (Pisah Koma)</span>
                  <input
                    type="text"
                    value={featuredFrameworks}
                    onChange={(e) => setFeaturedFrameworks(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">
                    {storyPreset === 'ai-camp-dbs'
                      ? 'Link Pendaftaran AI Camp'
                      : 'Perintah Terminal'}
                  </span>
                  <input
                    type="text"
                    value={progTerminalCmd}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProgTerminalCmd(val);
                      if (storyPreset === 'ai-camp-dbs' && typeof window !== 'undefined') {
                        window.localStorage.setItem(AI_CAMP_REFERRAL_STORAGE_KEY, val);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-emerald-300 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Ekspresi Karakter</span>
                  <select
                    value={mascotExpression}
                    onChange={(e) =>
                      setMascotExpression(e.target.value as MascotExpression | 'auto')
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  >
                    {EXPRESSION_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Subjudul Atas (Cyan)</span>
                  <input
                    type="text"
                    value={lokaTopText}
                    onChange={(e) => setLokaTopText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Judul Tengah (Putih)</span>
                  <input
                    type="text"
                    value={lokaMainText}
                    onChange={(e) => setLokaMainText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Kata Kunci Raksasa (Kuning)</span>
                  <input
                    type="text"
                    value={lokaAccentWord}
                    onChange={(e) => setLokaAccentWord(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-amber-300 font-semibold focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Handle CTA Penutup</span>
                  <input
                    type="text"
                    value={lokaCtaHandle}
                    onChange={(e) => setLokaCtaHandle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Skor Sebelum (%)</span>
                  <input
                    type="number"
                    min={5}
                    max={95}
                    value={passPercent}
                    onChange={(e) => setPassPercent(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono tabular-nums text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Skor Sesudah (%)</span>
                  <input
                    type="number"
                    min={10}
                    max={100}
                    value={afterPercent}
                    onChange={(e) => setAfterPercent(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono tabular-nums text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Perintah Terminal</span>
                  <input
                    type="text"
                    value={lokaTerminalCmd}
                    onChange={(e) => setLokaTerminalCmd(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-emerald-300 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Ekspresi Karakter</span>
                  <select
                    value={mascotExpression}
                    onChange={(e) =>
                      setMascotExpression(e.target.value as MascotExpression | 'auto')
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  >
                    {EXPRESSION_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}
          </div>

          {/* Blok Template Penutup Konten Saya (Gaya Animasi #2) */}
          {projectPreset === 'programming' && (
            <div className="bg-[#101B2E] border border-amber-400/25 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-amber-400" />
                    Template Penutup Konten Saya (Save &amp; Follow)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Penutup bergaya Animasi #2 ini otomatis dipakai di Video #2, #3 &amp; #4 serta tersimpan sebagai template tetap konten Anda.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const targetChapter =
                        storyPreset === 'ai-dicoding' ||
                        storyPreset === 'ai-hallucination'
                          ? 'workflow'
                          : 'cta';
                      setProgChapterMode(targetChapter);
                      setCurrentFrame(0);
                      playerRef.current?.seekTo(0);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Pratinjau Penutup
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const reset = resetOutroTemplate();
                      setOutroTemplate(reset);
                      toast.info(
                        'Template Penutup Direset',
                        'Kembali ke standar Save & Follow @waveno.ai.'
                      );
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 text-xs text-slate-300 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-slate-400 font-medium">
                    Handle Follow Akun
                  </span>
                  <input
                    type="text"
                    value={outroTemplate.handle}
                    onChange={(e) =>
                      updateOutroTemplate({ handle: e.target.value })
                    }
                    placeholder="@waveno.ai"
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-slate-400 font-medium">
                    Judul Atas Penutup
                  </span>
                  <input
                    type="text"
                    value={outroTemplate.eyebrow}
                    onChange={(e) =>
                      updateOutroTemplate({ eyebrow: e.target.value })
                    }
                    placeholder={DEFAULT_OUTRO_TEMPLATE.eyebrow}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-slate-400 font-medium">
                    Headline Kuning Besar
                  </span>
                  <input
                    type="text"
                    value={outroTemplate.headline}
                    onChange={(e) =>
                      updateOutroTemplate({ headline: e.target.value })
                    }
                    placeholder="ADA DI CAPTION!"
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-amber-300 font-semibold focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-slate-400 font-medium">
                    Judul Tombol Save
                  </span>
                  <input
                    type="text"
                    value={outroTemplate.saveTitle}
                    onChange={(e) =>
                      updateOutroTemplate({ saveTitle: e.target.value })
                    }
                    placeholder="SAVE VIDEO INI"
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-slate-400 font-medium">
                    Subjudul Tombol Save
                  </span>
                  <input
                    type="text"
                    value={outroTemplate.saveSubtitle}
                    onChange={(e) =>
                      updateOutroTemplate({ saveSubtitle: e.target.value })
                    }
                    placeholder={DEFAULT_OUTRO_TEMPLATE.saveSubtitle}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-slate-400 font-medium">
                    Strip Tag Bawah
                  </span>
                  <input
                    type="text"
                    value={outroTemplate.tagStrip}
                    onChange={(e) =>
                      updateOutroTemplate({ tagStrip: e.target.value })
                    }
                    placeholder={DEFAULT_OUTRO_TEMPLATE.tagStrip}
                    className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-sky-300 focus:outline-none focus:border-sky-400"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="text-slate-400 font-medium">
                  Naskah Voice Over Penutup Template
                </span>
                <textarea
                  rows={2}
                  value={outroTemplate.voScript}
                  onChange={(e) =>
                    updateOutroTemplate({ voScript: e.target.value })
                  }
                  placeholder={DEFAULT_OUTRO_TEMPLATE.voScript}
                  className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-200 focus:outline-none focus:border-sky-400"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={outroTemplate.applyToVideo1}
                    onChange={(e) =>
                      updateOutroTemplate({ applyToVideo1: e.target.checked })
                    }
                    className="rounded border-white/20 bg-[#09111E] text-amber-400 focus:ring-amber-400"
                  />
                  Gunakan penutup template ini juga di Animasi #1
                </label>

                <button
                  type="button"
                  onClick={async () => {
                    if (isActiveEpisodeLocked) {
                      toast.info(
                        'Episode Terkunci',
                        'Buka kunci episode terlebih dahulu untuk mengubah penutup template.'
                      );
                      return;
                    }
                    const targetChapter: ProgrammingChapterMode =
                      storyPreset === 'ai-dicoding' ||
                      storyPreset === 'ai-hallucination'
                        ? 'workflow'
                        : 'cta';
                    const voText =
                      outroTemplate.voScript.trim() ||
                      DEFAULT_OUTRO_TEMPLATE.voScript;
                    setScriptsByPreset((prev) => ({
                      ...prev,
                      [storyPreset]: {
                        ...prev[storyPreset],
                        [targetChapter]: voText,
                      },
                    }));
                    setProgChapterMode(targetChapter);
                    playerRef.current?.seekTo(0);
                    try {
                      setGeneratingProgress(
                        'Membuat suara VO penutup template...'
                      );
                      await generateSingleChapterDubbing(
                        targetChapter,
                        storyPreset
                      );
                      setDubbingSourceMode('ai');
                      toast.success(
                        'VO Penutup Diperbarui',
                        'Naskah dan audio voice over penutup berhasil disinkronkan ke video.'
                      );
                    } catch (err: unknown) {
                      toast.error(
                        'Gagal Membuat Audio VO Baru',
                        err instanceof Error
                          ? err.message
                          : 'Naskah tersimpan, namun audio gagal dibuat.'
                      );
                    } finally {
                      setGeneratingProgress(null);
                    }
                  }}
                  disabled={Boolean(generatingProgress) || isActiveEpisodeLocked}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-bold hover:bg-sky-400 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Mic className="w-3.5 h-3.5" />
                  Terapkan &amp; Buat Suara VO Penutup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
