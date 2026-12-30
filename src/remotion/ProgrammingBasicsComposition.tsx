import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MascotCube, MascotExpression } from './MascotCube';
import { resolveMediaSrc, useBeatSync } from './LokaComposition';
import {
  AiCampBackdrop,
  AiCampSceneBenefits,
  AiCampSceneBitt,
  AiCampSceneConfused,
  AiCampSceneHook,
  AiCampSceneImpact,
  AiCampScenePaths,
  AiCampSceneReferral,
  AiCampSceneTimeline,
} from './AiCampPromoScenes';
import {
  DEFAULT_OUTRO_TEMPLATE,
  OutroTemplateConfig,
} from '../data/outroTemplate';
import {
  MhsSceneBenefits,
  MhsSceneCta,
  MhsSceneDeadline,
  MhsSceneHook,
  MhsSceneTracks,
} from './AiCampMahasiswaScenes';
import {
  WavenoSceneBugGlitch,
  WavenoSceneErasePrompt,
  WavenoSceneFourPillars,
  WavenoSceneHook,
  WavenoSceneSaveCta,
  WavenoSceneVerifiedCode,
} from './WavenoPromptScenes';
import {
  HallucinationSceneBookshelfGap,
  HallucinationSceneFakeBooks,
  HallucinationSceneHook,
  HallucinationScenePuzzleMachine,
  HallucinationSceneThreeTricks,
} from './HallucinationScenes';
import {
  StudyModeSceneDebate,
  StudyModeSceneHook,
  StudyModeSceneQuiz,
  StudyModeSceneRecap,
  StudyModeSceneSummary,
  StudyModeSceneTutor,
} from './AiStudyModesScenes';
import {
  RtfSceneBonus,
  RtfSceneFormat,
  RtfSceneHook,
  RtfSceneRole,
  RtfSceneTask,
} from './RtfPromptScenes';
import {
  VibeSceneClaude,
  VibeSceneCta,
  VibeSceneCursor,
  VibeSceneHook,
  VibeScenePrd,
  VibeSceneProblem,
  VibeSceneResult,
  VibeSceneSolution,
} from './VibeCodingScenes';
import {
  ResearchSceneChatgpt,
  ResearchSceneClaude,
  ResearchSceneCta,
  ResearchSceneHook,
  ResearchSceneNotebook,
  ResearchScenePerplexity,
  ResearchScenePrd,
  ResearchSceneRecap,
} from './AiResearchScenes';
import {
  BattleSceneAgentProsCons,
  BattleSceneAgentTools,
  BattleSceneHook,
  BattleSceneJadulProsCons,
  BattleSceneJadulTools,
  BattleScenePunchlineLoop,
} from './EditorBattleScenes';
import {
  FreeTierSceneAuth,
  FreeTierSceneBackend,
  FreeTierSceneCta,
  FreeTierSceneGrid,
  FreeTierSceneHook,
  FreeTierSceneHosting,
  FreeTierSceneUi,
} from './FreeTierRp0Scenes';
import {
  GitVsHubCloudScene,
  GitVsHubFlowScene,
  GitVsHubHookScene,
  GitVsHubLocalScene,
  GitVsHubPurposeScene,
  GitVsHubSimulationScene,
} from './GitRescueScenes';
import {
  Git6SceneAdd,
  Git6SceneCommit,
  Git6SceneEnd,
  Git6SceneHook,
  Git6SceneInit,
  Git6SceneIntro,
  Git6ScenePull,
  Git6ScenePush,
  Git6SceneStatus,
} from './AiCampS1Scenes';
import {
  Ep13SceneBadMessage,
  Ep13SceneBigCommit,
  Ep13SceneForgetStatus,
  Ep13SceneHook,
  Ep13SceneOutroIkhlas,
  Ep13ScenePlotTwist,
} from './GitCommitEp13Scenes';

export const DEFAULT_USER_DUBBING_MP3 = '/assets/dubbing-suara-2-expressive.mp3';
export const DEFAULT_AI_DICODING_DUBBING_MP3 = '/assets/dubbing-ai-dicoding.mp3';
export const DEFAULT_AI_CAMP_DBS_DUBBING_MP3 = '/assets/dubbing-ai-camp-dbs.mp3';
export const DEFAULT_AI_HALLUCINATION_DUBBING_MP3 = '/assets/dubbing-ai-hallucination.mp3';
export const DEFAULT_AI_STUDY_MODES_DUBBING_MP3 = '/assets/dubbing-ai-study-modes.mp3';

export const DEFAULT_BACKSOUND_LOFI = '/assets/backsound-lofi-tech-120bpm.mp3';
export const DEFAULT_BACKSOUND_UPBEAT = '/assets/backsound-upbeat-synth-120bpm.mp3';
export const DEFAULT_BACKSOUND_AI_CAMP_GROOVE = '/assets/backsound-ai-camp-groove-120bpm.mp3';
export const DEFAULT_BACKSOUND_TECH_SPARK = '/assets/backsound-tech-spark-120bpm.mp3';
export const SFX_TRANSITION_URL = '/assets/sfx-whoosh-pop.mp3';
export const SFX_POP_SPARK_URL = '/assets/sfx-pop-spark.mp3';
export const SFX_CHIME_REVEAL_URL = '/assets/sfx-chime-reveal.mp3';
export const SFX_IMPACT_BOOM_URL = '/assets/sfx-impact-boom.mp3';
export const SFX_GLITCH_OOPS_URL = '/assets/sfx-glitch-oops.mp3';
export const SFX_CLICK_TAP_URL = '/assets/sfx-click-tap.mp3';

type SfxCueItem = {
  offsetSec: number;
  src: string;
  volume: number;
  durationFrames?: number;
};

const AI_CAMP_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 1.45, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.62, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.79, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 3.1, src: SFX_CHIME_REVEAL_URL, volume: 0.22, durationFrames: 55 },
  ],
  pillars: [
    { offsetSec: 1.25, src: SFX_POP_SPARK_URL, volume: 0.26 },
    { offsetSec: 5.45, src: SFX_POP_SPARK_URL, volume: 0.28 },
  ],
  confused: [
    { offsetSec: 1.4, src: SFX_IMPACT_BOOM_URL, volume: 0.3, durationFrames: 32 },
    { offsetSec: 5.35, src: SFX_GLITCH_OOPS_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 7.55, src: SFX_GLITCH_OOPS_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 9.05, src: SFX_GLITCH_OOPS_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 9.7, src: SFX_CHIME_REVEAL_URL, volume: 0.22, durationFrames: 55 },
  ],
  languages: [
    { offsetSec: 2.8, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 55 },
    { offsetSec: 7.1, src: SFX_POP_SPARK_URL, volume: 0.26 },
    { offsetSec: 9.4, src: SFX_POP_SPARK_URL, volume: 0.26 },
  ],
  problem: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 2.45, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.15, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 7.6, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 55 },
  ],
  framework: [
    { offsetSec: 2.05, src: SFX_IMPACT_BOOM_URL, volume: 0.32, durationFrames: 32 },
    { offsetSec: 4.35, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 55 },
    { offsetSec: 7.05, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 55 },
  ],
  styling: [
    { offsetSec: 2.25, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 5.8, src: SFX_POP_SPARK_URL, volume: 0.28 },
  ],
  workflow: [
    { offsetSec: 3.7, src: SFX_CLICK_TAP_URL, volume: 0.32, durationFrames: 28 },
    { offsetSec: 5.75, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 7.85, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 9.65, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 11.55, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 55 },
  ],
  cta: [
    { offsetSec: 1.35, src: SFX_CLICK_TAP_URL, volume: 0.32, durationFrames: 28 },
    { offsetSec: 4.45, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 6.5, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 55 },
  ],
};

const AI_STUDY_MODES_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 2.85, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 30 },
    { offsetSec: 4.4, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 50 },
    { offsetSec: 4.75, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.2, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.65, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 6.1, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  tutor: [
    { offsetSec: 0.1, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 4.6, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 50 },
  ],
  quiz: [
    { offsetSec: 0.1, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 3.2, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 5.2, src: SFX_IMPACT_BOOM_URL, volume: 0.26, durationFrames: 28 },
  ],
  summary: [
    { offsetSec: 0.1, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 4.6, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.8, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 8.8, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 50 },
  ],
  debate: [
    { offsetSec: 0.1, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 4.5, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.8, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 8.8, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 50 },
  ],
  recap: [
    { offsetSec: 3.4, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.0, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 6.5, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 8.1, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 50 },
  ],
  cta: [
    { offsetSec: 1.5, src: SFX_CLICK_TAP_URL, volume: 0.28, durationFrames: 24 },
    { offsetSec: 3.8, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 50 },
  ],
};

const AI_RTF_PROMPT_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.05, src: SFX_IMPACT_BOOM_URL, volume: 0.34, durationFrames: 28 },
    { offsetSec: 2.1, src: SFX_GLITCH_OOPS_URL, volume: 0.24, durationFrames: 22 },
    { offsetSec: 4.2, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 48 },
    { offsetSec: 4.55, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.0, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.45, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  rtfRole: [
    { offsetSec: 0.08, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 22 },
    { offsetSec: 2.8, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 44 },
  ],
  rtfTask: [
    { offsetSec: 0.08, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 22 },
    { offsetSec: 3.3, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 44 },
    { offsetSec: 4.5, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.4, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 6.2, src: SFX_POP_SPARK_URL, volume: 0.22 },
  ],
  rtfFormat: [
    { offsetSec: 2.0, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 3.1, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.2, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 44 },
  ],
  rtfBonus: [
    { offsetSec: 0.4, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 28 },
    { offsetSec: 3.4, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 48 },
  ],
  cta: [
    { offsetSec: 0.8, src: SFX_CLICK_TAP_URL, volume: 0.28, durationFrames: 22 },
    { offsetSec: 2.4, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 48 },
  ],
};

const AI_VIBE_CODING_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.05, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 26 },
    { offsetSec: 1.25, src: SFX_TRANSITION_URL, volume: 0.24, durationFrames: 22 },
    { offsetSec: 1.45, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 42 },
    { offsetSec: 2.55, src: SFX_POP_SPARK_URL, volume: 0.26 },
  ],
  problem: [
    { offsetSec: 0.1, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 1.4, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 42 },
    { offsetSec: 3.1, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.1, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.65, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.2, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  vibeClaude: [
    { offsetSec: 0.5, src: SFX_CLICK_TAP_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 2.75, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 3.45, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.15, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.35, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 42 },
  ],
  vibePrd: [
    { offsetSec: 0.25, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 0.9, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 38 },
    { offsetSec: 1.9, src: SFX_CLICK_TAP_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 2.55, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 38 },
    { offsetSec: 3.45, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.1, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 42 },
  ],
  vibeResult: [
    { offsetSec: 1.5, src: SFX_CLICK_TAP_URL, volume: 0.28, durationFrames: 22 },
    { offsetSec: 1.85, src: SFX_CHIME_REVEAL_URL, volume: 0.32, durationFrames: 46 },
  ],
  cta: [
    { offsetSec: 0.2, src: SFX_CHIME_REVEAL_URL, volume: 0.34, durationFrames: 50 },
    { offsetSec: 1.1, src: SFX_POP_SPARK_URL, volume: 0.28 },
  ],
};

const AI_RESEARCH_TOOLS_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.08, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 26 },
    { offsetSec: 1.65, src: SFX_GLITCH_OOPS_URL, volume: 0.26, durationFrames: 22 },
    { offsetSec: 3.1, src: SFX_TRANSITION_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 3.65, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.15, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.65, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  resPerplexity: [
    { offsetSec: 0.9, src: SFX_CLICK_TAP_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 3.3, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.1, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.9, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 5.6, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  resNotebook: [
    { offsetSec: 2.0, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 3.6, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 5.2, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.6, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  resChatgpt: [
    { offsetSec: 1.5, src: SFX_CLICK_TAP_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 2.5, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 3.5, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.1, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 44 },
    { offsetSec: 5.4, src: SFX_POP_SPARK_URL, volume: 0.26 },
  ],
  resClaude: [
    { offsetSec: 0.4, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 2.5, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.6, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  resPrd: [
    { offsetSec: 0.5, src: SFX_CLICK_TAP_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 2.8, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 48 },
    { offsetSec: 4.0, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  resRecap: [
    { offsetSec: 0.45, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 1.65, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 2.85, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  cta: [
    { offsetSec: 0.18, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 1.1, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 46 },
    { offsetSec: 2.1, src: SFX_POP_SPARK_URL, volume: 0.26 },
  ],
};

const EDITOR_BATTLE_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.05, src: SFX_IMPACT_BOOM_URL, volume: 0.32, durationFrames: 30 },
    { offsetSec: 0.35, src: SFX_POP_SPARK_URL, volume: 0.26 },
  ],
  battleJadulTools: [
    { offsetSec: 0.35, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.55, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 2.75, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 4.15, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 46 },
  ],
  battleJadulProsCons: [
    { offsetSec: 0.3, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 2.9, src: SFX_CLICK_TAP_URL, volume: 0.26, durationFrames: 24 },
  ],
  battleAgentTools: [
    { offsetSec: 0.35, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.55, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 2.75, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 3.95, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 5.3, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 46 },
  ],
  battleAgentProsCons: [
    { offsetSec: 0.95, src: SFX_POP_SPARK_URL, volume: 0.26 },
    { offsetSec: 3.7, src: SFX_GLITCH_OOPS_URL, volume: 0.34, durationFrames: 38 },
  ],
  cta: [
    { offsetSec: 0.15, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 28 },
    { offsetSec: 1.1, src: SFX_CHIME_REVEAL_URL, volume: 0.34, durationFrames: 50 },
    { offsetSec: 5.65, src: SFX_TRANSITION_URL, volume: 0.3, durationFrames: 30 },
  ],
};

const FREE_TIER_RP0_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.08, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 26 },
    { offsetSec: 1.75, src: SFX_CHIME_REVEAL_URL, volume: 0.34, durationFrames: 48 },
  ],
  ftGrid: [
    { offsetSec: 0.1, src: SFX_TRANSITION_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 0.85, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.55, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 2.25, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 2.95, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  ftUi: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 1.4, src: SFX_CLICK_TAP_URL, volume: 0.24, durationFrames: 22 },
  ],
  ftHost: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 1.2, src: SFX_TRANSITION_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 1.6, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 40 },
  ],
  ftBackend: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 1.6, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 44 },
  ],
  ftAuth: [
    { offsetSec: 0.2, src: SFX_CLICK_TAP_URL, volume: 0.3, durationFrames: 24 },
    { offsetSec: 1.35, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 42 },
  ],
  cta: [
    { offsetSec: 0.9, src: SFX_IMPACT_BOOM_URL, volume: 0.34, durationFrames: 28 },
    { offsetSec: 1.25, src: SFX_CHIME_REVEAL_URL, volume: 0.32, durationFrames: 48 },
  ],
};

const GIT_RESCUE_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.25, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 0.65, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.05, src: SFX_GLITCH_OOPS_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 3.25, src: SFX_TRANSITION_URL, volume: 0.3, durationFrames: 28 },
    { offsetSec: 3.85, src: SFX_CHIME_REVEAL_URL, volume: 0.32, durationFrames: 44 },
  ],
  gitLocal: [
    { offsetSec: 0.15, src: SFX_TRANSITION_URL, volume: 0.22, durationFrames: 24 },
    { offsetSec: 1.75, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 2.85, src: SFX_POP_SPARK_URL, volume: 0.26 },
    { offsetSec: 3.95, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 42 },
  ],
  gitPurpose: [
    { offsetSec: 0.55, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 2.05, src: SFX_POP_SPARK_URL, volume: 0.26 },
    { offsetSec: 3.55, src: SFX_POP_SPARK_URL, volume: 0.28 },
    { offsetSec: 4.95, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 42 },
  ],
  gitSim: [
    { offsetSec: 0.9, src: SFX_POP_SPARK_URL, volume: 0.2 },
    { offsetSec: 1.75, src: SFX_POP_SPARK_URL, volume: 0.2 },
    { offsetSec: 2.6, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 3.6, src: SFX_GLITCH_OOPS_URL, volume: 0.28, durationFrames: 26 },
    { offsetSec: 5.3, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.45, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 7.75, src: SFX_TRANSITION_URL, volume: 0.26, durationFrames: 24 },
    { offsetSec: 8.2, src: SFX_CHIME_REVEAL_URL, volume: 0.32, durationFrames: 44 },
  ],
  gitCloud: [
    { offsetSec: 0.45, src: SFX_TRANSITION_URL, volume: 0.24, durationFrames: 26 },
    { offsetSec: 1.25, src: SFX_POP_SPARK_URL, volume: 0.26 },
    { offsetSec: 1.65, src: SFX_POP_SPARK_URL, volume: 0.26 },
  ],
  cta: [
    { offsetSec: 0.2, src: SFX_CHIME_REVEAL_URL, volume: 0.32, durationFrames: 48 },
    { offsetSec: 1.1, src: SFX_CLICK_TAP_URL, volume: 0.2 },
  ],
};

const AI_CAMP_S1_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.15, src: SFX_GLITCH_OOPS_URL, volume: 0.24, durationFrames: 26 },
    { offsetSec: 1.45, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 26 },
    { offsetSec: 1.6, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 42 },
  ],
  g6Intro: [
    { offsetSec: 0.2, src: SFX_TRANSITION_URL, volume: 0.26, durationFrames: 28 },
    { offsetSec: 0.7, src: SFX_POP_SPARK_URL, volume: 0.18 },
    { offsetSec: 1.2, src: SFX_POP_SPARK_URL, volume: 0.18 },
    { offsetSec: 1.7, src: SFX_POP_SPARK_URL, volume: 0.2 },
  ],
  g6Init: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 1.1, src: SFX_CLICK_TAP_URL, volume: 0.28 },
  ],
  g6Status: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 0.7, src: SFX_CLICK_TAP_URL, volume: 0.2 },
    { offsetSec: 1.55, src: SFX_CLICK_TAP_URL, volume: 0.22 },
  ],
  g6Add: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 0.65, src: SFX_TRANSITION_URL, volume: 0.2, durationFrames: 18 },
    { offsetSec: 1.35, src: SFX_TRANSITION_URL, volume: 0.22, durationFrames: 18 },
  ],
  g6Commit: [
    { offsetSec: 0.15, src: SFX_IMPACT_BOOM_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 1.4, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 44 },
  ],
  g6Push: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 0.6, src: SFX_TRANSITION_URL, volume: 0.28, durationFrames: 24 },
  ],
  g6Pull: [
    { offsetSec: 0.15, src: SFX_POP_SPARK_URL, volume: 0.22 },
    { offsetSec: 1.4, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 40 },
  ],
  cta: [
    { offsetSec: 0.35, src: SFX_IMPACT_BOOM_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 0.45, src: SFX_CHIME_REVEAL_URL, volume: 0.36, durationFrames: 56 },
  ],
};

// SFX snap/pop UI ringan khusus Episode 13 (0-28 detik saja; 28-44 detik sengaja hening/galau)
const GIT_COMMIT_EP13_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.12, src: SFX_CLICK_TAP_URL, volume: 0.2, durationFrames: 18 },
    { offsetSec: 1.5, src: SFX_POP_SPARK_URL, volume: 0.16, durationFrames: 16 },
    { offsetSec: 1.9, src: SFX_POP_SPARK_URL, volume: 0.16, durationFrames: 16 },
    { offsetSec: 2.3, src: SFX_POP_SPARK_URL, volume: 0.18, durationFrames: 16 },
  ],
  errMsg: [
    { offsetSec: 0.35, src: SFX_CLICK_TAP_URL, volume: 0.18, durationFrames: 16 },
    { offsetSec: 0.85, src: SFX_CLICK_TAP_URL, volume: 0.18, durationFrames: 16 },
    { offsetSec: 1.35, src: SFX_CLICK_TAP_URL, volume: 0.18, durationFrames: 16 },
    { offsetSec: 3.4, src: SFX_CHIME_REVEAL_URL, volume: 0.24, durationFrames: 42 },
  ],
  errBig: [
    { offsetSec: 0.36, src: SFX_IMPACT_BOOM_URL, volume: 0.2, durationFrames: 22 },
    { offsetSec: 3.6, src: SFX_POP_SPARK_URL, volume: 0.2, durationFrames: 16 },
    { offsetSec: 4.05, src: SFX_POP_SPARK_URL, volume: 0.2, durationFrames: 16 },
    { offsetSec: 4.5, src: SFX_CHIME_REVEAL_URL, volume: 0.24, durationFrames: 42 },
  ],
  errStatus: [
    { offsetSec: 0.45, src: SFX_CLICK_TAP_URL, volume: 0.18, durationFrames: 16 },
    { offsetSec: 0.95, src: SFX_GLITCH_OOPS_URL, volume: 0.18, durationFrames: 20 },
    { offsetSec: 3.3, src: SFX_POP_SPARK_URL, volume: 0.18, durationFrames: 16 },
    { offsetSec: 4.05, src: SFX_POP_SPARK_URL, volume: 0.18, durationFrames: 16 },
    { offsetSec: 4.95, src: SFX_CHIME_REVEAL_URL, volume: 0.24, durationFrames: 42 },
  ],
  twistGalau: [],
  outroIkhlas: [],
};

const AI_CAMP_MAHASISWA_SFX_CUES: Record<string, SfxCueItem[]> = {
  mhsHook: [
    { offsetSec: 0.1, src: SFX_IMPACT_BOOM_URL, volume: 0.24, durationFrames: 24 },
    { offsetSec: 1.05, src: SFX_POP_SPARK_URL, volume: 0.22, durationFrames: 18 },
    { offsetSec: 2.3, src: SFX_CHIME_REVEAL_URL, volume: 0.24, durationFrames: 38 },
  ],
  mhsTrack: [
    { offsetSec: 0.75, src: SFX_POP_SPARK_URL, volume: 0.22, durationFrames: 16 },
    { offsetSec: 1.9, src: SFX_POP_SPARK_URL, volume: 0.22, durationFrames: 16 },
    { offsetSec: 4.1, src: SFX_CHIME_REVEAL_URL, volume: 0.22, durationFrames: 38 },
  ],
  mhsBenefit: [
    { offsetSec: 1.2, src: SFX_POP_SPARK_URL, volume: 0.22, durationFrames: 16 },
    { offsetSec: 3.1, src: SFX_POP_SPARK_URL, volume: 0.24, durationFrames: 16 },
    { offsetSec: 5.7, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 40 },
  ],
  mhsDeadline: [
    { offsetSec: 0.12, src: SFX_IMPACT_BOOM_URL, volume: 0.2, durationFrames: 20 },
    { offsetSec: 6.7, src: SFX_POP_SPARK_URL, volume: 0.2, durationFrames: 16 },
    { offsetSec: 8.4, src: SFX_POP_SPARK_URL, volume: 0.2, durationFrames: 16 },
    { offsetSec: 9.7, src: SFX_CHIME_REVEAL_URL, volume: 0.26, durationFrames: 42 },
  ],
  mhsCta: [
    { offsetSec: 1.4, src: SFX_IMPACT_BOOM_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 4.0, src: SFX_POP_SPARK_URL, volume: 0.2, durationFrames: 16 },
    { offsetSec: 4.6, src: SFX_CHIME_REVEAL_URL, volume: 0.24, durationFrames: 40 },
  ],
};

const PROGRAMMING_SFX_CUES: Record<string, SfxCueItem[]> = {
  hook: [
    { offsetSec: 0.08, src: SFX_IMPACT_BOOM_URL, volume: 0.28, durationFrames: 28 },
    { offsetSec: 4.4, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  pillars: [
    { offsetSec: 3.8, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.0, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 8.0, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  languages: [
    { offsetSec: 1.9, src: SFX_CLICK_TAP_URL, volume: 0.24, durationFrames: 22 },
    { offsetSec: 4.2, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.1, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 7.8, src: SFX_POP_SPARK_URL, volume: 0.24 },
  ],
  problem: [
    { offsetSec: 0.3, src: SFX_CLICK_TAP_URL, volume: 0.22, durationFrames: 22 },
    { offsetSec: 4.4, src: SFX_GLITCH_OOPS_URL, volume: 0.25, durationFrames: 24 },
    { offsetSec: 4.6, src: SFX_IMPACT_BOOM_URL, volume: 0.3, durationFrames: 28 },
  ],
  framework: [
    { offsetSec: 3.0, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.6, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 5.8, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 6.8, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 9.2, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  styling: [
    { offsetSec: 1.2, src: SFX_CLICK_TAP_URL, volume: 0.24, durationFrames: 22 },
    { offsetSec: 4.4, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  workflow: [
    { offsetSec: 0.8, src: SFX_CLICK_TAP_URL, volume: 0.24, durationFrames: 22 },
    { offsetSec: 4.2, src: SFX_CHIME_REVEAL_URL, volume: 0.28, durationFrames: 46 },
  ],
  cta: [
    { offsetSec: 1.1, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 2.9, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 4.5, src: SFX_POP_SPARK_URL, volume: 0.24 },
    { offsetSec: 7.8, src: SFX_CHIME_REVEAL_URL, volume: 0.3, durationFrames: 48 },
  ],
};

export type ProgrammingChapterMode =
  | 'all'
  | 'hook'
  | 'pillars'
  | 'confused'
  | 'languages'
  | 'problem'
  | 'framework'
  | 'styling'
  | 'workflow'
  | 'cta'
  | 'tutor'
  | 'quiz'
  | 'summary'
  | 'debate'
  | 'recap'
  | 'rtfRole'
  | 'rtfTask'
  | 'rtfFormat'
  | 'rtfBonus'
  | 'vibeSolution'
  | 'vibeClaude'
  | 'vibePrd'
  | 'vibeCursor'
  | 'vibeResult'
  | 'resPerplexity'
  | 'resNotebook'
  | 'resChatgpt'
  | 'resClaude'
  | 'resPrd'
  | 'resRecap'
  | 'battleJadulTools'
  | 'battleJadulProsCons'
  | 'battleAgentTools'
  | 'battleAgentProsCons'
  | 'ftGrid'
  | 'ftUi'
  | 'ftHost'
  | 'ftBackend'
  | 'ftAuth'
  | 'gitLocal'
  | 'gitPurpose'
  | 'gitSim'
  | 'gitCloud'
  | 'g6Intro'
  | 'g6Init'
  | 'g6Status'
  | 'g6Add'
  | 'g6Commit'
  | 'g6Push'
  | 'g6Pull'
  | 'errMsg'
  | 'errBig'
  | 'errStatus'
  | 'twistGalau'
  | 'outroIkhlas'
  | 'mhsHook'
  | 'mhsTrack'
  | 'mhsBenefit'
  | 'mhsDeadline'
  | 'mhsCta';

export type DubbingClip = {
  chapterId: ProgrammingChapterMode;
  audioUrl: string;
};

export type ChapterTimingOverride = {
  id: ProgrammingChapterMode;
  startSec: number;
  endSec: number;
};

export type ProgrammingBasicsProps = {
  bpm: number;
  chapterMode: ProgrammingChapterMode;
  storyPreset?:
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
  hookTopText: string;
  hookMainText: string;
  hookAccentWord: string;
  featuredLanguages: string;
  featuredFrameworks: string;
  terminalCommand: string;
  ctaHandle: string;
  mascotExpressionOverride: MascotExpression | 'auto';
  showBeatHud: boolean;
  showSubtitles: boolean;
  chapterScripts?: Record<string, string>;
  chapterTimings?: ChapterTimingOverride[];
  dubbingClips?: DubbingClip[];
  masterDubbingUrl?: string | null;
  backsoundUrl?: string | null;
  backsoundVolume?: number;
  plotTwistAudioUrl?: string | null;
  plotTwistAudioVolume?: number;
  plotTwistStartSec?: number;
  plotTwistOffsetSec?: number;
  enableSfx?: boolean;
  exportFps?: number;
  outroTemplate?: Partial<OutroTemplateConfig>;
};

export type ProgrammingChapterDef = {
  id: ProgrammingChapterMode;
  index: string;
  label: string;
  startSec: number;
  endSec: number;
  timeRange: string;
  voScript: string;
  expression: MascotExpression;
};

export const PROGRAMMING_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Peta Lengkap',
    startSec: 0,
    endSec: 6.8,
    timeRange: '00:00 – 00:07',
    voScript:
      'Mau belajar ngoding, tapi bingung harus mulai dari mana? Tenang, ini peta lengkapnya.',
    expression: 'thinking',
  },
  {
    id: 'pillars',
    index: '02',
    label: '3 Pilar Web',
    startSec: 6.8,
    endSec: 17.7,
    timeRange: '00:07 – 00:18',
    voScript:
      'Semua website modern berdiri di atas 3 pilar utama: HTML untuk struktur, CSS untuk tampilan, dan JavaScript untuk logika.',
    expression: 'neutral',
  },
  {
    id: 'languages',
    index: '03',
    label: 'Pilih Bahasa',
    startSec: 17.7,
    endSec: 28.5,
    timeRange: '00:18 – 00:29',
    voScript:
      'Setelah paham dasar, pilih bahasa sesuai tujuan: JavaScript buat web, Python buat AI, Go buat backend cepat, dan SQL buat database.',
    expression: 'coding',
  },
  {
    id: 'problem',
    index: '04',
    label: 'Masalah: Dari Nol',
    startSec: 28.5,
    endSec: 37.6,
    timeRange: '00:29 – 00:38',
    voScript:
      'Masalahnya, kalau semua komponen ditulis manual dari nol, kamu bisa habis ratusan baris kode cuma buat satu tombol interaktif.',
    expression: 'shocked',
  },
  {
    id: 'framework',
    index: '05',
    label: 'Framework 10× Cepat',
    startSec: 37.6,
    endSec: 53.6,
    timeRange: '00:38 – 00:54',
    voScript:
      'Di sinilah framework bekerja. Pakai React, Next.js, Vue, atau Laravel biar struktur kode lebih rapi dan 10 kali lebih cepat jadi.',
    expression: 'thumbsup',
  },
  {
    id: 'styling',
    index: '06',
    label: 'Styling: Tailwind CSS',
    startSec: 53.6,
    endSec: 62.5,
    timeRange: '00:54 – 01:03',
    voScript:
      'Untuk desain UI, nggak perlu bolak-balik file CSS panjang. Cukup pakai utility style seperti Tailwind CSS langsung di komponen.',
    expression: 'celebrate',
  },
  {
    id: 'workflow',
    index: '07',
    label: 'Workflow +90%',
    startSec: 62.5,
    endSec: 71.5,
    timeRange: '01:03 – 01:12',
    voScript:
      'Lengkapi workflow dengan Git, terminal, dan DevTools. Belajar terstruktur bikin progresmu melonjak hingga 90 persen.',
    expression: 'coding',
  },
  {
    id: 'cta',
    index: '08',
    label: 'Roadmap & Save',
    startSec: 71.5,
    endSec: 81.0,
    timeRange: '01:12 – 01:21',
    voScript:
      'Kuncinya: kuasai satu bahasa dulu, pahami satu framework, lalu langsung bangun proyek pertamamu. Save video ini!',
    expression: 'celebrate',
  },
];

export const TOTAL_PROGRAMMING_DURATION_SEC = 81.0;

export const AI_DICODING_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Kode Hijau & Hook',
    startSec: 0,
    endSec: 7.4,
    timeRange: '00:00 – 00:07',
    voScript:
      'AI sekarang bisa bikin kode dalam hitungan detik. Tapi jujur... kamu beneran paham logikanya, atau cuma asal copy-paste?',
    expression: 'coding',
  },
  {
    id: 'pillars',
    index: '02',
    label: 'Error & Glitch',
    startSec: 7.4,
    endSec: 14.9,
    timeRange: '00:07 – 00:15',
    voScript:
      'Kelihatan cepat di awal, tapi pas ketemu satu bug aja, aplikasimu bisa langsung berantakan karena kamu nggak tahu alurnya.',
    expression: 'shocked',
  },
  {
    id: 'languages',
    index: '03',
    label: 'Hapus Prompt',
    startSec: 14.9,
    endSec: 23.4,
    timeRange: '00:15 – 00:23',
    voScript:
      "Misalnya mau bikin cek email di website, jangan cuma ketik: 'Buatin kode cek email pakai JavaScript.' Hasilnya sering mentah.",
    expression: 'thinking',
  },
  {
    id: 'problem',
    index: '04',
    label: '4 Pilar Prompt',
    startSec: 23.4,
    endSec: 42.6,
    timeRange: '00:23 – 00:43',
    voScript:
      'Pakai rumus prompt 4 pilar biar AI jadi co-pilot-mu: Pertama, kasih peran—‘Jadi Senior Developer.’ Kedua, konteks—‘Buat form daftar toko online.’ Ketiga, batasan—‘Tanpa library luar dan tangani kalau input kosong.’ Keempat, format—‘Kasih kode rapi plus penjelasan alurnya.’',
    expression: 'coding',
  },
  {
    id: 'framework',
    index: '05',
    label: 'Detektif Kode',
    startSec: 42.6,
    endSec: 50.3,
    timeRange: '00:43 – 00:50',
    voScript:
      'Hasilnya? Kode lebih aman dari error, dan kamu langsung paham logika di balik setiap barisnya sebelum ditempel.',
    expression: 'thumbsup',
  },
  {
    id: 'workflow',
    index: '06',
    label: 'Save & Waveno.ai',
    startSec: 50.3,
    endSec: 57.6,
    timeRange: '00:50 – 00:58',
    voScript:
      'Template prompt-nya sudah saya taruh di caption. Save video ini biar gampang dipakai lagi, dan follow Waveno.ai!',
    expression: 'celebrate',
  },
];

export const TOTAL_AI_DICODING_DURATION_SEC = 57.6;

export const AI_CAMP_DBS_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Rebutan Talenta AI',
    startSec: 0,
    endSec: 6.52,
    timeRange: '00:00 – 00:07',
    voScript:
      'Pernah nggak sih kamu mikir... kenapa sekarang hampir semua industri lagi rebutan talenta AI Engineer dan Data Science?',
    expression: 'thinking',
  },
  {
    id: 'pillars',
    index: '02',
    label: 'AI Engineer vs Data Science',
    startSec: 6.52,
    endSec: 16.62,
    timeRange: '00:07 – 00:17',
    voScript:
      'Gampangnya gini: AI Engineer itu yang bikin sistem pintar dan asisten otomatis. Sementara Data Science yang baca pola data biar keputusan bisnis makin tepat.',
    expression: 'coding',
  },
  {
    id: 'confused',
    index: '03',
    label: 'Bingung Mulai dari Mana?',
    startSec: 16.62,
    endSec: 27.94,
    timeRange: '00:17 – 00:28',
    voScript:
      'Keren banget kan? Tapi jujur... pasti banyak dari kita yang bingung mulai dari mana. Materinya kelihatan rumit, alurnya nggak jelas, terus takut biayanya mahal.',
    expression: 'thinking',
  },
  {
    id: 'languages',
    index: '04',
    label: 'Solusi: AI Camp × DBS',
    startSec: 27.94,
    endSec: 40.55,
    timeRange: '00:28 – 00:41',
    voScript:
      'Kabar baiknya, kamu nggak perlu jalan sendiri! Sekarang ada AI Camp powered by DBS Foundation bareng Dicoding — beasiswa 100% gratis, dan pemula bisa mulai beneran dari nol!',
    expression: 'celebrate',
  },
  {
    id: 'problem',
    index: '05',
    label: 'Terbuka Untuk Semua',
    startSec: 40.55,
    endSec: 51.53,
    timeRange: '00:41 – 00:52',
    voScript:
      'Entah kamu umum atau pemula, murid SMK semua jurusan, sampai mahasiswa — semuanya diajak gabung, lengkap dengan Capstone Project seru bareng tim!',
    expression: 'neutral',
  },
  {
    id: 'framework',
    index: '06',
    label: 'Gratis · 20 SKS · Siap Kerja',
    startSec: 51.53,
    endSec: 62.2,
    timeRange: '00:52 – 01:02',
    voScript:
      'Benefitnya sayang banget kalau dilewatkan: 100% gratis tanpa biaya, peluang konversi hingga 20 SKS buat mahasiswa, PKL buat SMK, plus sertifikat siap kerja!',
    expression: 'thumbsup',
  },
  {
    id: 'styling',
    index: '07',
    label: 'Mark Your Calendar',
    startSec: 62.2,
    endSec: 73.19,
    timeRange: '01:02 – 01:13',
    voScript:
      'Catat tanggal pentingnya biar nggak kelewatan ya! Intensif SMK tutup 31 Desember 2026, sedangkan umum dan mahasiswa dibuka sampai 31 Januari 2027.',
    expression: 'celebrate',
  },
  {
    id: 'workflow',
    index: '08',
    label: 'Link Daftar & Misi 1',
    startSec: 73.19,
    endSec: 87.08,
    timeRange: '01:13 – 01:27',
    voScript:
      'Kesempatan kayak gini sayang kalau cuma lewat di FYP. Yuk daftar lewat link pendaftaran ini, lalu tuntaskan Misi 1: cukup satu course Financial Literacy dan satu course Inspirational, biar pendaftaranmu langsung aktif dan valid!',
    expression: 'celebrate',
  },
  {
    id: 'cta',
    index: '09',
    label: 'Komen MAU & Follow',
    startSec: 87.08,
    endSec: 96.85,
    timeRange: '01:27 – 01:37',
    voScript:
      "Mau link pendaftarannya? Tulis aja 'MAU' di kolom komentar, nanti langsung saya kirim! Save video ini biar nggak lupa tanggalnya, dan follow Waveno.ai untuk peluang AI lainnya!",
    expression: 'thumbsup',
  },
];

export const TOTAL_AI_CAMP_DBS_DURATION_SEC = 96.85;

export const AI_HALLUCINATION_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Tanya Dulu',
    startSec: 0,
    endSec: 11.88,
    timeRange: '00:00 – 00:12',
    voScript:
      'Pernah nggak sih AI ngasih jawaban ngawur? Fakta asli, atau cuma ngarang nih? Lihat contoh ini: nadanya yakin banget seolah-olah fakta! Di dunia teknologi, fenomena ini disebut halusinasi AI.',
    expression: 'thinking',
  },
  {
    id: 'pillars',
    index: '02',
    label: 'Referensi Fiktif',
    startSec: 11.88,
    endSec: 24.02,
    timeRange: '00:12 – 00:24',
    voScript:
      'Contoh paling seringnya: kamu minta AI cariin referensi jurnal atau kutipan buku. Dia langsung ngasih judul, nama penulis, dan tahun terbit yang terdengar sangat meyakinkan—padahal pas kamu cek, bukunya nggak pernah ada.',
    expression: 'coding',
  },
  {
    id: 'languages',
    index: '03',
    label: 'Mesin Puzzle Kata',
    startSec: 24.02,
    endSec: 33.27,
    timeRange: '00:24 – 00:33',
    voScript:
      "Kok bisa AI mengarang seperti itu? Karena pada dasarnya, kebanyakan AI bahasa bukan 'ensiklopedia fakta', melainkan mesin penebak kata.",
    expression: 'thinking',
  },
  {
    id: 'problem',
    index: '04',
    label: 'Tambal Rak Kosong',
    startSec: 33.27,
    endSec: 46.12,
    timeRange: '00:33 – 00:46',
    voScript:
      'Cara kerjanya adalah memprediksi kata apa yang paling masuk akal muncul setelah kata sebelumnya berdasarkan pola latihan. Jadi saat datanya kurang atau tidak ditemukan, AI tetap merangkai kalimat yang terdengar meyakinkan ketimbang diam.',
    expression: 'thinking',
  },
  {
    id: 'framework',
    index: '05',
    label: '3 Trik Detektif',
    startSec: 46.12,
    endSec: 66.37,
    timeRange: '00:46 – 01:06',
    voScript:
      "Biar nggak gampang ketipu, pakai tiga trik ini: Pertama, selalu tambah instruksi 'Kalau nggak yakin atau datanya nggak ada, bilang tidak tahu.' Kedua, aktifkan fitur pencarian web atau unggah dokumen PDF sumbermu sendiri supaya AI membaca dari bahan asli. Ketiga, wajib cek ulang angka, tanggal, dan kutipan sebelum dipakai.",
    expression: 'thumbsup',
  },
  {
    id: 'workflow',
    index: '06',
    label: 'Save & Follow Waveno.ai',
    startSec: 66.37,
    endSec: 76.95,
    timeRange: '01:06 – 01:17',
    voScript:
      'Ingat, AI itu asisten yang super cepat, tapi kitalah yang tetap jadi editor utamanya. Save video ini biar nggak kecolongan lagi, dan follow Waveno.ai untuk kupas tuntas AI berikutnya!',
    expression: 'thumbsup',
  },
];

export const TOTAL_AI_HALLUCINATION_DURATION_SEC = 76.95;

export const AI_STUDY_MODES_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: 4 Mode AI',
    startSec: 0,
    endSec: 9.44,
    timeRange: '00:00 – 00:09',
    voScript:
      'Selama ini kamu pakai AI cuma buat minta jawaban jadi? Rugi banget! Padahal ada empat mode rahasia yang bikin belajarmu tiga kali lebih cepat.',
    expression: 'thinking',
  },
  {
    id: 'tutor',
    index: '02',
    label: '01 Tutor Pribadi',
    startSec: 9.44,
    endSec: 20.38,
    timeRange: '00:09 – 00:20',
    voScript:
      'Pertama, mode Tutor Pribadi. Jangan cuma tanya artinya... suruh AI jelaskan konsep yang rumit pakai bahasa santai seolah lagi ngobrol sama anak SMP, lengkap dengan analogi sehari-hari.',
    expression: 'coding',
  },
  {
    id: 'quiz',
    index: '03',
    label: '02 Pembuat Kuis',
    startSec: 20.38,
    endSec: 32.04,
    timeRange: '00:20 – 00:32',
    voScript:
      'Kedua, mode Pembuat Kuis. Setelah baca materi, minta AI buatkan lima soal jebakan pilihan ganda — tapi tahan dulu jawabannya! Biar otakmu benar-benar mikir dan hafal lebih lama.',
    expression: 'thinking',
  },
  {
    id: 'summary',
    index: '04',
    label: '03 Ringkas Materi',
    startSec: 32.04,
    endSec: 44.73,
    timeRange: '00:32 – 00:45',
    voScript:
      'Ketiga, mode Ringkas Materi. Punya modul atau PDF puluhan halaman? Tempel materinya, lalu minta AI peras jadi lima poin inti, satu rumus penting, dan kesalahan yang sering keluar di ujian.',
    expression: 'coding',
  },
  {
    id: 'debate',
    index: '05',
    label: '04 Debat Balik',
    startSec: 44.73,
    endSec: 57.72,
    timeRange: '00:45 – 00:58',
    voScript:
      'Keempat, mode Debat Balik. Ini yang paling jarang dipakai! Tulis pendapat atau kesimpulanmu, lalu suruh AI cari celah logikanya dan uji kamu kayak dosen penguji. Pemahamanmu langsung naik level!',
    expression: 'thinking',
  },
  {
    id: 'recap',
    index: '06',
    label: 'Ringkasan 4 Mode',
    startSec: 57.72,
    endSec: 70.93,
    timeRange: '00:58 – 01:11',
    voScript:
      'Jadi mulai hari ini, jangan cuma nanya jawaban jadi. Kombinasikan empat mode ini: Tutor Pribadi, Pembuat Kuis, Ringkas Materi, dan Debat Balik — belajar jadi jauh lebih cepat dan nggak gampang lupa.',
    expression: 'thumbsup',
  },
  {
    id: 'cta',
    index: '07',
    label: 'Komen BELAJAR',
    startSec: 70.93,
    endSec: 79.71,
    timeRange: '01:11 – 01:20',
    voScript:
      'Mau daftar contoh prompt siap pakai untuk keempat mode tadi? Save video ini dan komen BELAJAR di bawah, nanti aku kirimkan langsung biar belajar kamu makin sat-set!',
    expression: 'thumbsup',
  },
];

export const TOTAL_AI_STUDY_MODES_DURATION_SEC = 79.71;

export const AI_RTF_PROMPT_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: STOP Prompt Kaku',
    startSec: 0,
    endSec: 7.6,
    timeRange: '00:00 – 00:08',
    voScript:
      'Stop ngetik prompt AI kayak gini! Makanya hasilnya kaku banget. Ganti pakai tiga huruf ini: R, T, F.',
    expression: 'shocked',
  },
  {
    id: 'rtfRole',
    index: '02',
    label: 'R · Role (Peran)',
    startSec: 7.6,
    endSec: 14.39,
    timeRange: '00:08 – 00:14',
    voScript:
      'Pertama, R, Role. Kasih AI peran ahli. Contoh: kamu copywriter senior yang jago bikin hook viral.',
    expression: 'coding',
  },
  {
    id: 'rtfTask',
    index: '03',
    label: 'T · Task (Tugas)',
    startSec: 14.39,
    endSec: 22.85,
    timeRange: '00:14 – 00:23',
    voScript:
      'Kedua, T, Task. Sebut tugas spesifik plus targetnya. Bukan sekadar minta caption, tapi caption produk kopi untuk anak muda.',
    expression: 'thinking',
  },
  {
    id: 'rtfFormat',
    index: '04',
    label: 'F · Format (Bentuk)',
    startSec: 22.85,
    endSec: 29.64,
    timeRange: '00:23 – 00:30',
    voScript:
      'Ketiga, F, Format. Kunci bentuk hasilnya. Mau tiga opsi, tabel, atau maksimal lima puluh kata? Langsung tulis!',
    expression: 'coding',
  },
  {
    id: 'rtfBonus',
    index: '05',
    label: 'Bonus: Kritik Diri',
    startSec: 29.64,
    endSec: 37.03,
    timeRange: '00:30 – 00:37',
    voScript:
      'Trik bonus biar makin tajam: tambah satu kalimat, kritik jawabanmu sendiri, lalu perbaiki bagian yang masih klise!',
    expression: 'celebrate',
  },
  {
    id: 'cta',
    index: '06',
    label: 'Komen PROMPT',
    startSec: 37.03,
    endSec: 43.06,
    timeRange: '00:37 – 00:43',
    voScript:
      'Save video ini sebelum lupa! Komen PROMPT di bawah, aku kirim template R-T-F siap copas.',
    expression: 'thumbsup',
  },
];

export const TOTAL_AI_RTF_PROMPT_DURATION_SEC = 43.06;

export const AI_VIBE_CODING_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Nggak Bisa Ngoding?',
    startSec: 0,
    endSec: 5.81,
    timeRange: '00:00 – 00:06',
    voScript:
      'Nggak bisa ngoding? Tenang, pakai vibe coding kamu tetap bisa bikin website sendiri!',
    expression: 'shocked',
  },
  {
    id: 'problem',
    index: '02',
    label: '1. Ide, PRD.md & UI',
    startSec: 5.81,
    endSec: 14.99,
    timeRange: '00:06 – 00:15',
    voScript:
      'Pertama, matengin ide di Claude atau ChatGPT sampai jadi PRD.md. Lanjut lempar ke Figma atau Google Stitch biar desainnya langsung jadi.',
    expression: 'thumbsup',
  },
  {
    id: 'vibeClaude',
    index: '03',
    label: '2. Rakit di AI Editor',
    startSec: 14.99,
    endSec: 22.76,
    timeRange: '00:15 – 00:23',
    voScript:
      'Kedua, rakit kodenya di Antigravity atau Cursor. Suruh AI fokus satu fitur dulu biar rapi dan minim bug.',
    expression: 'coding',
  },
  {
    id: 'vibePrd',
    index: '04',
    label: '3. Data, Cek & GitHub',
    startSec: 22.76,
    endSec: 29.27,
    timeRange: '00:23 – 00:29',
    voScript:
      'Ketiga, sambungin data ke Supabase, cek sampai nol error, lalu amanin semua filenya di GitHub.',
    expression: 'coding',
  },
  {
    id: 'vibeResult',
    index: '05',
    label: '4. Deploy Live Vercel',
    startSec: 29.27,
    endSec: 35.5,
    timeRange: '00:29 – 00:36',
    voScript:
      'Keempat, buka Vercel, klik Deploy sekali, dan link website kamu langsung aktif!',
    expression: 'celebrate',
  },
  {
    id: 'cta',
    index: '06',
    label: 'Selamat + Save & Follow',
    startSec: 35.5,
    endSec: 42.82,
    timeRange: '00:36 – 00:43',
    voScript:
      'Selamat, website pertamamu resmi live! Save video ini dan follow buat tips AI selanjutnya ya.',
    expression: 'celebrate',
  },
];

export const TOTAL_AI_VIBE_CODING_DURATION_SEC = 42.82;

export const AI_RESEARCH_TOOLS_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Hati-Hati Cari Jurnal',
    startSec: 0,
    endSec: 7.11,
    timeRange: '00:00 – 00:07',
    voScript:
      'Mau cari jurnal tapi masih pakai AI biasa? Hati-hati, kadang sumbernya suka dikarang lho. Mending coba tiga tools khusus riset ini.',
    expression: 'shocked',
  },
  {
    id: 'resPerplexity',
    index: '02',
    label: '1. Perplexity (Riset Awal)',
    startSec: 7.11,
    endSec: 17.44,
    timeRange: '00:07 – 00:17',
    voScript:
      'Pertama, Perplexity. Enak banget buat nyari gambaran awal, karena selalu ada link sumber asli. Versi dasarnya gratis kok.',
    expression: 'coding',
  },
  {
    id: 'resNotebook',
    index: '03',
    label: '2. Elicit (Paper Asli)',
    startSec: 17.44,
    endSec: 27.19,
    timeRange: '00:17 – 00:27',
    voScript:
      'Kedua, Elicit. Dia ngumpulin paper asli jadi tabel rapi berisi judul, metode, dan temuannya. Paket basic-nya gratis.',
    expression: 'thumbsup',
  },
  {
    id: 'resChatgpt',
    index: '04',
    label: '3. Consensus (Cek Fakta)',
    startSec: 27.19,
    endSec: 37.57,
    timeRange: '00:27 – 00:38',
    voScript:
      'Ketiga, Consensus. Tinggal tanya, langsung muncul persen jurnal yang setuju—misalnya delapan puluh dua persen. Gratis dicoba juga.',
    expression: 'celebrate',
  },
  {
    id: 'cta',
    index: '05',
    label: 'Save & Follow',
    startSec: 37.57,
    endSec: 41.78,
    timeRange: '00:38 – 00:42',
    voScript:
      'Biar nggak lupa pas ngerjain tugas atau skripsi, langsung save dan follow ya!',
    expression: 'thumbsup',
  },
];

export const TOTAL_AI_RESEARCH_TOOLS_DURATION_SEC = 41.78;

export const EDITOR_BATTLE_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Split Petir',
    startSec: 0.0,
    endSec: 5.0,
    timeRange: '00:00 – 00:05',
    voScript:
      'Dunia coding sekarang kebelah dua: Editor Jadul lawan AI Agent. Kamu masih bertahan di mana?',
    expression: 'shocked',
  },
  {
    id: 'battleJadulTools',
    index: '02',
    label: 'Kubu Jadul: Tools',
    startSec: 5.0,
    endSec: 12.0,
    timeRange: '00:05 – 00:12',
    voScript:
      'Di kubu jadul ada VS Code polos, Sublime Text, dan Vim. Semuanya 100% gratis dan super ringan di laptop kentang.',
    expression: 'coding',
  },
  {
    id: 'battleJadulProsCons',
    index: '03',
    label: 'Kubu Jadul: Plus-Minus',
    startSec: 12.0,
    endSec: 18.0,
    timeRange: '00:12 – 00:18',
    voScript:
      'Enaknya logikamu tajam karena ngetik manual. Tapi minusnya, makan waktu kalau bikin fitur berulang.',
    expression: 'thinking',
  },
  {
    id: 'battleAgentTools',
    index: '04',
    label: 'AI Agent: Tools',
    startSec: 18.0,
    endSec: 26.0,
    timeRange: '00:18 – 00:26',
    voScript:
      'Pindah ke kubu AI Agent: Cursor, Windsurf, Kiro, dan Antigravity. Statusnya freemium—bisa coba gratis, ngebutnya berbayar.',
    expression: 'celebrate',
  },
  {
    id: 'battleAgentProsCons',
    index: '05',
    label: 'AI Agent: Plus-Minus',
    startSec: 26.0,
    endSec: 33.0,
    timeRange: '00:26 – 00:33',
    voScript:
      'Cukup satu perintah, AI langsung edit banyak file sekaligus. Tapi hati-hati, tanpa dasar kuat kodemu gampang penuh bug.',
    expression: 'shocked',
  },
  {
    id: 'cta',
    index: '06',
    label: 'Punchline & Loop',
    startSec: 33.0,
    endSec: 40.0,
    timeRange: '00:33 – 00:40',
    voScript:
      'Pemenangnya? Gabungin logika manual sama kecepatan AI Agent. Tulis di komen, kamu tim mana?',
    expression: 'thumbsup',
  },
];

export const TOTAL_EDITOR_BATTLE_DURATION_SEC = 40.0;

export const FREE_TIER_RP0_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Rp 2 Juta → Rp 0',
    startSec: 0.0,
    endSec: 4.0,
    timeRange: '00:00 – 00:04',
    voScript:
      'Mahasiswa nggak perlu modal jutaan buat deploy project beneran.',
    expression: 'shocked',
  },
  {
    id: 'ftGrid',
    index: '02',
    label: 'Stack Gratis 2026',
    startSec: 4.0,
    endSec: 9.0,
    timeRange: '00:04 – 00:09',
    voScript:
      'Pakai kombinasi free tier ini buat tugas, skripsi, sampai portfolio.',
    expression: 'thinking',
  },
  {
    id: 'ftUi',
    index: '03',
    label: '1. Desain: Figma / Stitch',
    startSec: 9.0,
    endSec: 17.5,
    timeRange: '00:09 – 00:17',
    voScript:
      'Pertama, rancang tampilan di Figma atau Stitch. Di Figma gratis, ruang tim dibatasi tiga file tapi draft pribadi bebas, tanpa Dev Mode. Sedangkan Google Stitch pakai kredit harian yang direset setiap hari.',
    expression: 'coding',
  },
  {
    id: 'ftHost',
    index: '04',
    label: '2. Hosting: Vercel / Cloudflare',
    startSec: 17.5,
    endSec: 26.5,
    timeRange: '00:17 – 00:26',
    voScript:
      'Kedua, deploy kilat pakai Vercel atau Cloudflare. Vercel gratis kasih seratus gigabyte kuota akses per bulan khusus proyek non-komersial. Kalau Cloudflare Pages, aksesnya tanpa batas dengan lima ratus kali build per bulan.',
    expression: 'celebrate',
  },
  {
    id: 'ftBackend',
    index: '05',
    label: '3. Database: Supabase',
    startSec: 26.5,
    endSec: 35.0,
    timeRange: '00:26 – 00:35',
    voScript:
      'Ketiga, simpan data rapi dengan Supabase. Paket gratisnya cukup lima ratus megabyte untuk maksimal dua proyek aktif, tapi ingat, proyek otomatis dijeda kalau tidak dipakai selama tujuh hari.',
    expression: 'coding',
  },
  {
    id: 'ftAuth',
    index: '06',
    label: '4. Login & Penyimpanan',
    startSec: 35.0,
    endSec: 43.0,
    timeRange: '00:35 – 00:43',
    voScript:
      'Bonusnya, fitur login dan penyimpanan file sudah ikut di dalamnya. Gratis hingga lima puluh ribu pengguna aktif per bulan, plus satu gigabyte penyimpanan dengan batas lima puluh megabyte per file.',
    expression: 'thumbsup',
  },
  {
    id: 'cta',
    index: '07',
    label: 'Total Rp0 & Save',
    startSec: 43.0,
    endSec: 49.0,
    timeRange: '00:43 – 00:49',
    voScript:
      'Totalnya nol rupiah per bulan. Simpan video ini sebelum mulai project barumu!',
    expression: 'celebrate',
  },
];

export const TOTAL_FREE_TIER_RP0_DURATION_SEC = 49.0;

export const GIT_RESCUE_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Jujur Deh, Masih Gini?',
    startSec: 0.0,
    endSec: 9.0,
    timeRange: '00:00 – 00:09',
    voScript:
      'Jujur deh... di laptop kamu masih ada file Tugas Final, Revisi dua, sampai Fix Banget nggak? Kenapa nggak cukup satu folder aja? Yuk kenalan sama Git dari nol!',
    expression: 'shocked',
  },
  {
    id: 'gitLocal',
    index: '02',
    label: 'Git = Alat di Laptop',
    startSec: 8.0,
    endSec: 18.0,
    timeRange: '00:08 – 00:18',
    voScript:
      'Git itu alat yang dipasang di laptopmu dan bisa dipakai offline. Satu folder saja, tapi kamu bisa bikin banyak save point kapan pun.',
    expression: 'coding',
  },
  {
    id: 'gitPurpose',
    index: '03',
    label: 'Fungsi & Tujuan Git',
    startSec: 18.0,
    endSec: 28.0,
    timeRange: '00:18 – 00:28',
    voScript:
      'Tujuan pakai Git itu ada tiga: bisa balik ke versi lama kalau kode rusak, bebas coba fitur baru tanpa takut ngerusak kode utama, dan bikin kerja tim nggak saling bentrok.',
    expression: 'thumbsup',
  },
  {
    id: 'gitSim',
    index: '04',
    label: 'Simulasi: Tanpa vs Pakai Git',
    startSec: 28.0,
    endSec: 40.0,
    timeRange: '00:28 – 00:40',
    voScript:
      'Bedanya kelihatan jelas saat simulasi! Tanpa Git, file numpuk terus, sekali salah timpa langsung panik dan susah balik. Pakai Git, cukup simpan titik aman tiap selesai kerja, dan kalau ada error, satu perintah langsung balik rapi!',
    expression: 'coding',
  },
  {
    id: 'gitCloud',
    index: '05',
    label: 'GitHub vs GitLab',
    startSec: 40.0,
    endSec: 52.0,
    timeRange: '00:40 – 00:52',
    voScript:
      'Kalau mau simpan di cloud online, ada dua pilihan. GitHub paling populer buat pemula dan portofolio, sedangkan GitLab cocok buat tim, perusahaan, dan bisa dipasang di server sendiri.',
    expression: 'thinking',
  },
  {
    id: 'cta',
    index: '06',
    label: 'Selamat & Save!',
    startSec: 52.0,
    endSec: 63.0,
    timeRange: '00:52 – 01:03',
    voScript:
      'Selamat! Sekarang kamu udah paham bedanya Git, GitHub, dan GitLab. Intinya simpel: Git itu alatnya, GitHub dan GitLab itu cloud-nya. Simpan video ini ya!',
    expression: 'celebrate',
  },
];

export const TOTAL_GIT_RESCUE_DURATION_SEC = 62.0;

export const AI_CAMP_S1_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Hook: Pernah Kodingan Hilang?',
    startSec: 0.0,
    endSec: 7.3,
    timeRange: '00:00 – 00:07',
    voScript:
      'Pernah nggak... kodingan semalaman tiba-tiba hilang gara-gara laptop error? Tenang, kamu cuma butuh satu penyelamat ini!',
    expression: 'shocked',
  },
  {
    id: 'g6Intro',
    index: '02',
    label: '6 Perintah Git Penting',
    startSec: 5.0,
    endSec: 10.0,
    timeRange: '00:05 – 00:10',
    voScript:
      'Namanya Git. Tenang aja, nggak perlu hafal banyak kok, cukup enam perintah ini aja.',
    expression: 'coding',
  },
  {
    id: 'g6Init',
    index: '03',
    label: '1. git init',
    startSec: 10.0,
    endSec: 15.0,
    timeRange: '00:10 – 00:15',
    voScript:
      'Pertama, git init. Ini buat nyalain Git di folder proyekmu.',
    expression: 'coding',
  },
  {
    id: 'g6Status',
    index: '04',
    label: '2. git status',
    startSec: 15.0,
    endSec: 20.0,
    timeRange: '00:15 – 00:20',
    voScript:
      'Selanjutnya, git status. Pakai ini buat ngintip file mana aja yang udah berubah.',
    expression: 'thinking',
  },
  {
    id: 'g6Add',
    index: '05',
    label: '3. git add .',
    startSec: 20.0,
    endSec: 25.0,
    timeRange: '00:20 – 00:25',
    voScript:
      'Lanjut lagi, git add titik, buat milih semua file yang siap kamu simpan.',
    expression: 'coding',
  },
  {
    id: 'g6Commit',
    index: '06',
    label: '4. git commit -m',
    startSec: 25.0,
    endSec: 31.0,
    timeRange: '00:25 – 00:31',
    voScript:
      'Nah, berikutnya, git commit. Ini yang ngunci titik aman lengkap sama catatan singkatnya.',
    expression: 'thumbsup',
  },
  {
    id: 'g6Push',
    index: '07',
    label: '5. git push',
    startSec: 31.0,
    endSec: 36.0,
    timeRange: '00:31 – 00:36',
    voScript:
      'Terus, git push, buat ngirim cadangannya biar aman di online.',
    expression: 'coding',
  },
  {
    id: 'g6Pull',
    index: '08',
    label: '6. git pull',
    startSec: 36.0,
    endSec: 41.0,
    timeRange: '00:36 – 00:41',
    voScript:
      'Terakhir, git pull, buat ngambil update terbaru dari temen atau tim kamu.',
    expression: 'thumbsup',
  },
  {
    id: 'cta',
    index: '09',
    label: 'Selamat & Save!',
    startSec: 41.0,
    endSec: 47.3,
    timeRange: '00:41 – 00:47',
    voScript:
      'Selamat! Kamu udah resmi paham enam perintah dasar Git! Jangan lupa save video ini biar nggak lupa, ya!',
    expression: 'celebrate',
  },
];

export const TOTAL_AI_CAMP_S1_DURATION_SEC = 46.0;

export const GIT_COMMIT_EP13_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'hook',
    index: '01',
    label: 'Pembuka Normal',
    startSec: 0.0,
    endSec: 6.0,
    timeRange: '00:00 – 00:06',
    voScript:
      'Apa kamu tahu? Tiga kesalahan kecil saat melakukan git commit ini sering bikin proyekmu berantakan.',
    expression: 'neutral',
  },
  {
    id: 'errMsg',
    index: '02',
    label: '1. Pesan Nggak Jelas',
    startSec: 6.0,
    endSec: 12.5,
    timeRange: '00:06 – 00:13',
    voScript:
      "Pertama, pesan commit yang nggak jelas kayak 'fix' atau 'update'. Biasakan tulis singkat tapi pasti.",
    expression: 'thinking',
  },
  {
    id: 'errBig',
    index: '03',
    label: '2. Menumpuk Perubahan',
    startSec: 12.5,
    endSec: 19.5,
    timeRange: '00:13 – 00:20',
    voScript:
      'Kedua, menumpuk terlalu banyak perubahan dalam satu commit. Pecah jadi kecil biar gampang diperbaiki.',
    expression: 'coding',
  },
  {
    id: 'errStatus',
    index: '04',
    label: '3. Lupa Cek File',
    startSec: 19.5,
    endSec: 27.0,
    timeRange: '00:20 – 00:27',
    voScript:
      'Ketiga, lupa mengecek git status sebelum commit, akhirnya hal yang seharusnya dibuang malah ikut tersimpan.',
    expression: 'shocked',
  },
  {
    id: 'twistGalau',
    index: '05',
    label: 'Plot Twist Galau',
    startSec: 27.0,
    endSec: 41.8,
    timeRange: '00:27 – 00:42',
    voScript:
      'Sama kayak hubunganmu yang kemarin, kan? Sudah kasih pesan commit yang jelas, sudah commit tiap hari, bahkan sudah siap commit selamanya… tapi ternyata dia malah pindah ke branch orang lain.',
    expression: 'galau',
  },
  {
    id: 'outroIkhlas',
    index: '06',
    label: 'Penutup: Ikhlas',
    startSec: 41.8,
    endSec: 65.0,
    timeRange: '00:42 – 01:05',
    voScript:
      'Kalau di Git… kamu masih bisa revert. Kalau di hati… nggak ada tombol kembali. Paling mentok ya cuma bisa… git commit… ikhlas.',
    expression: 'galau',
  },
];

export const TOTAL_GIT_COMMIT_EP13_DURATION_SEC = 65.0;

export const AI_CAMP_MAHASISWA_CHAPTERS: ProgrammingChapterDef[] = [
  {
    id: 'mhsHook',
    index: '01',
    label: 'Hook Mahasiswa',
    startSec: 0.0,
    endSec: 8.0,
    timeRange: '00:00 – 00:08',
    voScript:
      'Mahasiswa, jangan scroll dulu! Ada beasiswa AI seratus persen gratis dari DBS Foundation bareng Dicoding yang masih buka buat kamu!',
    expression: 'shocked',
  },
  {
    id: 'mhsTrack',
    index: '02',
    label: 'AI Engineer & Data Science',
    startSec: 8.0,
    endSec: 16.3,
    timeRange: '00:08 – 00:16',
    voScript:
      'Kamu bisa pilih jalur AI Engineer atau Data Science — mulai beneran dari nol, lengkap dengan Capstone Project seru bareng tim!',
    expression: 'coding',
  },
  {
    id: 'mhsBenefit',
    index: '03',
    label: 'Gratis · 20 SKS · Sertifikat',
    startSec: 16.3,
    endSec: 25.8,
    timeRange: '00:16 – 00:26',
    voScript:
      'Benefitnya sayang banget dilewatkan: seratus persen gratis, peluang konversi sampai dua puluh SKS buat kuliahmu, plus sertifikat siap kerja!',
    expression: 'thumbsup',
  },
  {
    id: 'mhsDeadline',
    index: '04',
    label: 'Deadline & Misi 1',
    startSec: 25.8,
    endSec: 38.0,
    timeRange: '00:26 – 00:38',
    voScript:
      'Pendaftaran mahasiswa dibuka sampai tiga puluh satu Januari dua ribu dua puluh tujuh. Daftar lewat link-nya, lalu beresin Misi satu: satu course Financial Literacy dan satu Inspirational biar langsung aktif!',
    expression: 'thinking',
  },
  {
    id: 'mhsCta',
    index: '05',
    label: 'Komen MAU & Follow',
    startSec: 38.0,
    endSec: 47.0,
    timeRange: '00:38 – 00:47',
    voScript:
      "Mau link pendaftarannya? Tulis aja MAU di komentar, nanti langsung saya kirim. Save biar nggak lupa tanggalnya, dan follow Waveno.ai!",
    expression: 'celebrate',
  },
];

export const TOTAL_AI_CAMP_MAHASISWA_DURATION_SEC = 47.0;

export const ProgrammingBasicsComposition: React.FC<ProgrammingBasicsProps> = ({
  bpm,
  chapterMode,
  storyPreset = 'programming',
  hookTopText,
  hookMainText,
  hookAccentWord,
  featuredLanguages,
  featuredFrameworks,
  terminalCommand,
  ctaHandle,
  mascotExpressionOverride,
  showBeatHud,
  showSubtitles,
  chapterScripts,
  chapterTimings,
  dubbingClips,
  masterDubbingUrl,
  backsoundUrl,
  backsoundVolume = 0.16,
  plotTwistAudioUrl,
  plotTwistAudioVolume = 0.92,
  plotTwistStartSec = 27.0,
  plotTwistOffsetSec = 157,
  enableSfx = true,
  outroTemplate,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { beatIndex, beatPulse, isDownbeat } = useBeatSync(bpm);

  const baseChapters =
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

  const activeChapters = React.useMemo(() => {
    if (!chapterTimings || chapterTimings.length === 0) return baseChapters;
    return baseChapters.map((ch) => {
      const ov = chapterTimings.find((t) => t.id === ch.id);
      return ov ? { ...ch, startSec: ov.startSec, endSec: ov.endSec } : ch;
    });
  }, [baseChapters, chapterTimings]);

  const isAiCamp = storyPreset === 'ai-camp-dbs';
  const isAiCampS1 = storyPreset === 'ai-camp-s1';
  const isGitCommitEp13 = storyPreset === 'git-commit-ep13';
  const isAiCampMahasiswa = storyPreset === 'ai-camp-mahasiswa';
  const isWavenoPrompt = storyPreset === 'ai-dicoding';
  const isHallucination = storyPreset === 'ai-hallucination';
  const isStudyModes = storyPreset === 'ai-study-modes';
  const isRtfPrompt = storyPreset === 'ai-rtf-prompt';
  const isVibeCoding = storyPreset === 'ai-vibe-coding';
  const isResearchTools = storyPreset === 'ai-research-tools';
  const isEditorBattle = storyPreset === 'editor-vs-agent';
  const isFreeTierRp0 = storyPreset === 'free-tier-rp0';
  const isGitRescue = storyPreset === 'git-rescue';

  const resolvedOutroHandle =
    outroTemplate?.handle?.trim() ||
    (isWavenoPrompt ||
    isHallucination ||
    isStudyModes ||
    isRtfPrompt ||
    isVibeCoding ||
    isResearchTools ||
    isEditorBattle ||
    isFreeTierRp0 ||
    isGitRescue ||
    isAiCampS1
      ? ctaHandle
      : DEFAULT_OUTRO_TEMPLATE.handle);
  const customEyebrow =
    outroTemplate?.eyebrow &&
    outroTemplate.eyebrow.trim() !== DEFAULT_OUTRO_TEMPLATE.eyebrow
      ? outroTemplate.eyebrow
      : undefined;
  const customHeadline =
    outroTemplate?.headline &&
    outroTemplate.headline.trim() !== DEFAULT_OUTRO_TEMPLATE.headline
      ? outroTemplate.headline
      : undefined;
  const customSaveTitle = outroTemplate?.saveTitle?.trim() || undefined;
  const customSaveSubtitle =
    outroTemplate?.saveSubtitle &&
    outroTemplate.saveSubtitle.trim() !== DEFAULT_OUTRO_TEMPLATE.saveSubtitle
      ? outroTemplate.saveSubtitle
      : undefined;
  const customTagStrip =
    outroTemplate?.tagStrip &&
    outroTemplate.tagStrip.trim() !== DEFAULT_OUTRO_TEMPLATE.tagStrip
      ? outroTemplate.tagStrip
      : undefined;

  const breathOffset = Math.sin((frame / fps) * 4.8) * 7;
  const currentSec = frame / fps;

  const getActiveChapterIndex = (): number => {
    if (chapterMode !== 'all') {
      return Math.max(
        0,
        activeChapters.findIndex((c) => c.id === chapterMode)
      );
    }
    const idx = activeChapters.findIndex(
      (c) => currentSec >= c.startSec && currentSec < c.endSec
    );
    return idx >= 0 ? idx : activeChapters.length - 1;
  };

  const activeChapterIdx = getActiveChapterIndex();
  const activeChapter = activeChapters[activeChapterIdx];

  const chapterElapsedSec =
    chapterMode === 'all' ? currentSec - (activeChapter?.startSec ?? 0) : currentSec;

  const getActiveExpression = (): MascotExpression => {
    if (mascotExpressionOverride !== 'auto') return mascotExpressionOverride;
    if (isWavenoPrompt && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 2.7 ? 'coding' : 'thinking';
    }
    if (isAiCamp && activeChapter?.id === 'confused') {
      return chapterElapsedSec < 5.35 ? 'thinking' : 'shocked';
    }
    if (isHallucination && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 4.85 ? 'thinking' : 'celebrate';
    }
    if (isHallucination && activeChapter?.id === 'pillars') {
      return chapterElapsedSec < 9.0 ? 'coding' : 'shocked';
    }
    if (isRtfPrompt && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 4.2 ? 'shocked' : 'thinking';
    }
    if (storyPreset === 'ai-vibe-coding' && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 1.45 ? 'shocked' : 'celebrate';
    }
    if (storyPreset === 'ai-research-tools' && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 3.1 ? 'shocked' : 'thinking';
    }
    if (storyPreset === 'editor-vs-agent' && activeChapter?.id === 'battleJadulProsCons') {
      return chapterElapsedSec < 2.9 ? 'celebrate' : 'thinking';
    }
    if (storyPreset === 'editor-vs-agent' && activeChapter?.id === 'battleAgentProsCons') {
      return chapterElapsedSec < 3.7 ? 'coding' : 'shocked';
    }
    if (storyPreset === 'free-tier-rp0' && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 1.72 ? 'shocked' : 'celebrate';
    }
    if (storyPreset === 'free-tier-rp0' && activeChapter?.id === 'cta') {
      return chapterElapsedSec < 0.9 ? 'thinking' : 'celebrate';
    }
    if (storyPreset === 'git-rescue' && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 3.65 ? 'shocked' : 'thumbsup';
    }
    if (storyPreset === 'ai-camp-s1' && activeChapter?.id === 'hook') {
      return chapterElapsedSec < 1.45 ? 'shocked' : 'celebrate';
    }
    if (storyPreset === 'git-commit-ep13') {
      switch (activeChapter?.id) {
        case 'hook':
          return chapterElapsedSec < 1.8
            ? 'thumbsup'
            : chapterElapsedSec < 3.6
              ? 'thinking'
              : 'shocked';
        case 'errMsg':
          return chapterElapsedSec < 3.35 ? 'shocked' : 'thumbsup';
        case 'errBig':
          return chapterElapsedSec < 3.55
            ? 'shocked'
            : chapterElapsedSec < 5.3
              ? 'coding'
              : 'celebrate';
        case 'errStatus':
          return chapterElapsedSec < 2.2
            ? 'shocked'
            : chapterElapsedSec < 4.9
              ? 'coding'
              : 'thumbsup';
        case 'twistGalau':
          return 'galau';
        case 'outroIkhlas':
          return chapterElapsedSec < 15.4
            ? 'galau'
            : chapterElapsedSec < 19.2
              ? 'neutral'
              : 'thumbsup';
        default:
          return 'neutral';
      }
    }
    if (isAiCampMahasiswa) {
      switch (activeChapter?.id) {
        case 'mhsHook':
          return chapterElapsedSec < 1.8 ? 'shocked' : 'celebrate';
        case 'mhsTrack':
          return 'coding';
        case 'mhsBenefit':
          return 'thumbsup';
        case 'mhsDeadline':
          return chapterElapsedSec < 6.5 ? 'thinking' : 'celebrate';
        case 'mhsCta':
          return 'thumbsup';
        default:
          return 'neutral';
      }
    }
    return activeChapter?.expression ?? 'neutral';
  };

  const langItems = (featuredLanguages || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  const fwItems = (featuredFrameworks || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  const hasMasterAudio = Boolean(masterDubbingUrl);

  const renderChapterScene = (chapterId: ProgrammingChapterMode) => {
    if (isAiCamp) {
      switch (chapterId) {
        case 'hook':
          return (
            <AiCampSceneHook
              topText={hookTopText}
              mainText={hookMainText}
              accentWord={hookAccentWord}
              beatPulse={beatPulse}
            />
          );
        case 'pillars':
          return <AiCampScenePaths beatPulse={beatPulse} />;
        case 'confused':
          return <AiCampSceneConfused beatPulse={beatPulse} />;
        case 'languages':
          return <AiCampSceneBitt beatPulse={beatPulse} />;
        case 'problem':
          return <AiCampSceneImpact beatPulse={beatPulse} />;
        case 'framework':
          return <AiCampSceneBenefits beatPulse={beatPulse} />;
        case 'styling':
          return <AiCampSceneTimeline beatPulse={beatPulse} />;
        case 'workflow':
          return (
            <AiCampSceneReferral
              referralLink={terminalCommand}
              beatPulse={beatPulse}
            />
          );
        case 'cta':
        default:
          return (
            <WavenoSceneSaveCta
              variant="aicamp"
              handle={resolvedOutroHandle}
              eyebrow={customEyebrow ?? 'MAU LINK PENDAFTARANNYA?'}
              headline={customHeadline ?? 'KOMEN "MAU" SEKARANG!'}
              saveTitle={customSaveTitle}
              saveSubtitle={customSaveSubtitle ?? 'Biar nggak lupa tanggal & info-nya'}
              tagStrip={customTagStrip ?? 'Komen "MAU" · Saya Kirim Link-nya'}
              saveDelaySec={4.45}
              ctaDelaySec={6.5}
              beatPulse={beatPulse}
            />
          );
      }
    }

    if (isWavenoPrompt) {
      switch (chapterId) {
        case 'hook':
          return <WavenoSceneHook beatPulse={beatPulse} />;
        case 'pillars':
          return <WavenoSceneBugGlitch beatPulse={beatPulse} />;
        case 'languages':
          return <WavenoSceneErasePrompt beatPulse={beatPulse} />;
        case 'problem':
          return <WavenoSceneFourPillars beatPulse={beatPulse} />;
        case 'framework':
          return <WavenoSceneVerifiedCode beatPulse={beatPulse} />;
        case 'workflow':
        default:
          return (
            <WavenoSceneSaveCta
              variant="waveno"
              handle={resolvedOutroHandle}
              eyebrow={customEyebrow}
              headline={customHeadline}
              saveTitle={customSaveTitle}
              saveSubtitle={customSaveSubtitle}
              tagStrip={customTagStrip}
              beatPulse={beatPulse}
            />
          );
      }
    }

    if (isHallucination) {
      switch (chapterId) {
        case 'hook':
          return <HallucinationSceneHook beatPulse={beatPulse} />;
        case 'pillars':
          return <HallucinationSceneFakeBooks beatPulse={beatPulse} />;
        case 'languages':
          return <HallucinationScenePuzzleMachine beatPulse={beatPulse} />;
        case 'problem':
          return <HallucinationSceneBookshelfGap beatPulse={beatPulse} />;
        case 'framework':
          return <HallucinationSceneThreeTricks beatPulse={beatPulse} />;
        case 'workflow':
        default:
          return (
            <WavenoSceneSaveCta
              variant="waveno"
              handle={resolvedOutroHandle}
              eyebrow={customEyebrow ?? 'KAMU EDITOR UTAMANYA'}
              headline={customHeadline ?? 'CEK SEBELUM PAKAI!'}
              saveTitle={customSaveTitle}
              saveSubtitle={customSaveSubtitle ?? 'Biar nggak kecolongan AI lagi'}
              tagStrip={
                customTagStrip ?? 'Bilang Tidak Tahu · Cek Sumber · @waveno.ai'
              }
              saveDelaySec={4.65}
              ctaDelaySec={6.45}
              beatPulse={beatPulse}
            />
          );
      }
    }

    if (isStudyModes) {
      switch (chapterId) {
        case 'hook':
          return <StudyModeSceneHook beatPulse={beatPulse} />;
        case 'tutor':
          return <StudyModeSceneTutor beatPulse={beatPulse} />;
        case 'quiz':
          return <StudyModeSceneQuiz beatPulse={beatPulse} />;
        case 'summary':
          return <StudyModeSceneSummary beatPulse={beatPulse} />;
        case 'debate':
          return <StudyModeSceneDebate beatPulse={beatPulse} />;
        case 'recap':
          return <StudyModeSceneRecap beatPulse={beatPulse} />;
        case 'cta':
        default:
          return (
            <WavenoSceneSaveCta
              variant="waveno"
              handle={resolvedOutroHandle}
              eyebrow={customEyebrow ?? 'PROMPT SIAP PAKAI'}
              headline={customHeadline ?? 'KOMEN "BELAJAR"!'}
              saveTitle={customSaveTitle ?? 'SAVE VIDEO INI'}
              saveSubtitle={customSaveSubtitle ?? 'Biar nggak lupa 4 mode belajar AI'}
              tagStrip={customTagStrip ?? 'Tutor · Kuis · Ringkas · Debat'}
              saveDelaySec={2.4}
              ctaDelaySec={4.2}
              beatPulse={beatPulse}
            />
          );
      }
    }

    if (isRtfPrompt) {
      switch (chapterId) {
        case 'hook':
          return <RtfSceneHook beatPulse={beatPulse} />;
        case 'rtfRole':
          return <RtfSceneRole beatPulse={beatPulse} />;
        case 'rtfTask':
          return <RtfSceneTask beatPulse={beatPulse} />;
        case 'rtfFormat':
          return <RtfSceneFormat beatPulse={beatPulse} />;
        case 'rtfBonus':
          return <RtfSceneBonus beatPulse={beatPulse} />;
        case 'cta':
        default:
          return (
            <WavenoSceneSaveCta
              variant="waveno"
              handle={resolvedOutroHandle}
              eyebrow={customEyebrow ?? 'TEMPLATE R-T-F SIAP COPAS'}
              headline={customHeadline ?? 'KOMEN "PROMPT"!'}
              saveTitle={customSaveTitle ?? 'SAVE VIDEO INI'}
              saveSubtitle={customSaveSubtitle ?? 'Biar nggak lupa rumus Role · Task · Format'}
              tagStrip={customTagStrip ?? 'Role · Task · Format · Kritik Diri'}
              saveDelaySec={0.8}
              ctaDelaySec={2.1}
              beatPulse={beatPulse}
            />
          );
      }
    }

    if (isVibeCoding) {
      switch (chapterId) {
        case 'hook':
          return <VibeSceneHook beatPulse={beatPulse} />;
        case 'problem':
          return <VibeSceneProblem beatPulse={beatPulse} />;
        case 'vibeSolution':
          return <VibeSceneSolution beatPulse={beatPulse} />;
        case 'vibeClaude':
          return <VibeSceneClaude beatPulse={beatPulse} />;
        case 'vibePrd':
          return <VibeScenePrd beatPulse={beatPulse} />;
        case 'vibeCursor':
          return <VibeSceneCursor beatPulse={beatPulse} />;
        case 'vibeResult':
          return <VibeSceneResult beatPulse={beatPulse} />;
        case 'cta':
        default:
          return <VibeSceneCta handle={resolvedOutroHandle} beatPulse={beatPulse} />;
      }
    }

    if (isResearchTools) {
      switch (chapterId) {
        case 'hook':
          return <ResearchSceneHook beatPulse={beatPulse} />;
        case 'resPerplexity':
          return <ResearchScenePerplexity beatPulse={beatPulse} />;
        case 'resNotebook':
          return <ResearchSceneNotebook beatPulse={beatPulse} />;
        case 'resChatgpt':
          return <ResearchSceneChatgpt beatPulse={beatPulse} />;
        case 'resClaude':
          return <ResearchSceneClaude beatPulse={beatPulse} />;
        case 'resPrd':
          return <ResearchScenePrd beatPulse={beatPulse} />;
        case 'resRecap':
          return <ResearchSceneRecap beatPulse={beatPulse} />;
        case 'cta':
        default:
          return <ResearchSceneCta handle={resolvedOutroHandle} beatPulse={beatPulse} />;
      }
    }

    if (isEditorBattle) {
      switch (chapterId) {
        case 'hook':
          return <BattleSceneHook beatPulse={beatPulse} />;
        case 'battleJadulTools':
          return <BattleSceneJadulTools beatPulse={beatPulse} />;
        case 'battleJadulProsCons':
          return <BattleSceneJadulProsCons beatPulse={beatPulse} />;
        case 'battleAgentTools':
          return <BattleSceneAgentTools beatPulse={beatPulse} />;
        case 'battleAgentProsCons':
          return <BattleSceneAgentProsCons beatPulse={beatPulse} />;
        case 'cta':
        default:
          return <BattleScenePunchlineLoop handle={resolvedOutroHandle} beatPulse={beatPulse} />;
      }
    }

    if (isFreeTierRp0) {
      switch (chapterId) {
        case 'hook':
          return <FreeTierSceneHook beatPulse={beatPulse} />;
        case 'ftGrid':
          return <FreeTierSceneGrid beatPulse={beatPulse} />;
        case 'ftUi':
          return <FreeTierSceneUi beatPulse={beatPulse} />;
        case 'ftHost':
          return <FreeTierSceneHosting beatPulse={beatPulse} />;
        case 'ftBackend':
          return <FreeTierSceneBackend beatPulse={beatPulse} />;
        case 'ftAuth':
          return <FreeTierSceneAuth beatPulse={beatPulse} />;
        case 'cta':
        default:
          return <FreeTierSceneCta handle={resolvedOutroHandle} beatPulse={beatPulse} />;
      }
    }

    if (isGitRescue) {
      switch (chapterId) {
        case 'hook':
          return <GitVsHubHookScene beatPulse={beatPulse} />;
        case 'gitLocal':
          return <GitVsHubLocalScene beatPulse={beatPulse} />;
        case 'gitPurpose':
          return <GitVsHubPurposeScene beatPulse={beatPulse} />;
        case 'gitSim':
          return <GitVsHubSimulationScene beatPulse={beatPulse} />;
        case 'gitCloud':
          return <GitVsHubCloudScene beatPulse={beatPulse} />;
        case 'cta':
        default:
          return <GitVsHubFlowScene handle={resolvedOutroHandle} beatPulse={beatPulse} />;
      }
    }

    if (isAiCampS1) {
      switch (chapterId) {
        case 'hook':
          return <Git6SceneHook beatPulse={beatPulse} />;
        case 'g6Intro':
          return <Git6SceneIntro beatPulse={beatPulse} />;
        case 'g6Init':
          return <Git6SceneInit beatPulse={beatPulse} />;
        case 'g6Status':
          return <Git6SceneStatus beatPulse={beatPulse} />;
        case 'g6Add':
          return <Git6SceneAdd beatPulse={beatPulse} />;
        case 'g6Commit':
          return <Git6SceneCommit beatPulse={beatPulse} />;
        case 'g6Push':
          return <Git6ScenePush beatPulse={beatPulse} />;
        case 'g6Pull':
          return <Git6ScenePull beatPulse={beatPulse} />;
        case 'cta':
        default:
          return <Git6SceneEnd handle={resolvedOutroHandle} beatPulse={beatPulse} />;
      }
    }

    if (isGitCommitEp13) {
      switch (chapterId) {
        case 'hook':
          return <Ep13SceneHook beatPulse={beatPulse} />;
        case 'errMsg':
          return <Ep13SceneBadMessage beatPulse={beatPulse} />;
        case 'errBig':
          return <Ep13SceneBigCommit beatPulse={beatPulse} />;
        case 'errStatus':
          return <Ep13SceneForgetStatus beatPulse={beatPulse} />;
        case 'twistGalau':
          return <Ep13ScenePlotTwist />;
        case 'outroIkhlas':
        default:
          return (
            <Ep13SceneOutroIkhlas
              ctaHandle={outroTemplate?.handle || '@waveno.ai'}
            />
          );
      }
    }

    if (isAiCampMahasiswa) {
      switch (chapterId) {
        case 'mhsHook':
          return <MhsSceneHook beatPulse={beatPulse} />;
        case 'mhsTrack':
          return <MhsSceneTracks beatPulse={beatPulse} />;
        case 'mhsBenefit':
          return <MhsSceneBenefits beatPulse={beatPulse} />;
        case 'mhsDeadline':
          return <MhsSceneDeadline beatPulse={beatPulse} />;
        case 'mhsCta':
        default:
          return (
            <MhsSceneCta
              beatPulse={beatPulse}
              ctaHandle={outroTemplate?.handle || '@waveno.ai'}
            />
          );
      }
    }

    switch (chapterId) {
      case 'hook':
        return (
          <ChapterHook
            topText={hookTopText}
            mainText={hookMainText}
            accentWord={hookAccentWord}
            beatPulse={beatPulse}
          />
        );
      case 'pillars':
        return <ChapterPillars beatPulse={beatPulse} />;
      case 'languages':
        return <ChapterLanguages items={langItems} beatPulse={beatPulse} />;
      case 'problem':
        return <ChapterProblem beatPulse={beatPulse} />;
      case 'framework':
        return <ChapterFramework items={fwItems} beatPulse={beatPulse} />;
      case 'styling':
        return <ChapterStyling beatPulse={beatPulse} />;
      case 'workflow':
        return <ChapterWorkflow command={terminalCommand} beatPulse={beatPulse} />;
      default:
        return outroTemplate?.applyToVideo1 ? (
          <WavenoSceneSaveCta
            variant="waveno"
            handle={resolvedOutroHandle}
            eyebrow={customEyebrow}
            headline={customHeadline}
            saveTitle={customSaveTitle}
            saveSubtitle={customSaveSubtitle}
            tagStrip={customTagStrip}
            beatPulse={beatPulse}
          />
        ) : (
          <ChapterCta handle={ctaHandle} beatPulse={beatPulse} />
        );
    }
  };

  const useCrimsonBackdrop = isAiCamp;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: useCrimsonBackdrop ? '#060508' : '#091322',
        backgroundImage: useCrimsonBackdrop
          ? undefined
          : `radial-gradient(circle at 50% 18%, rgba(56, 189, 248, ${
              0.12 + beatPulse * 0.08
            }), transparent 55%), linear-gradient(to right, rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.06) 1px, transparent 1px)`,
        backgroundSize: useCrimsonBackdrop ? undefined : '100% 100%, 48px 48px, 48px 48px',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        color: '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      {useCrimsonBackdrop && <AiCampBackdrop beatPulse={beatPulse} />}

      {showBeatHud && (
        <div
          style={{
            position: 'absolute',
            top: 44,
            left: 48,
            right: 48,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            color: '#94A3B8',
            zIndex: 30,
          }}
        >
          <span>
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
              ? activeChapter.label.toUpperCase()
              : `BABAK ${activeChapter.index}/0${activeChapters.length}`}{' '}
            · {currentSec.toFixed(1)}s · BPM {bpm} · BEAT {(beatIndex % 4) + 1}/4
          </span>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 999,
              backgroundColor: isDownbeat ? '#FACC15' : '#38BDF8',
              transform: `scale(${0.7 + beatPulse * 0.6})`,
              opacity: 0.4 + beatPulse * 0.6,
            }}
          />
        </div>
      )}

      {/* Adegan Sinkron Waktu MP3 Dubbing */}
      {chapterMode === 'all' ? (
        activeChapters.map((ch) => {
          const fromFrame = Math.round(ch.startSec * fps);
          const durFrames = Math.max(30, Math.round((ch.endSec - ch.startSec) * fps));
          return (
            <Sequence key={ch.id} from={fromFrame} durationInFrames={durFrames}>
              {renderChapterScene(ch.id)}
            </Sequence>
          );
        })
      ) : (
        renderChapterScene(chapterMode)
      )}

      {/* Lapisan Backsound Musik dengan Auto-Ducking Dinamis (Hard Cut di 28d untuk Ep 13) */}
      {backsoundUrl && (
        <Audio
          src={resolveMediaSrc(backsoundUrl)}
          loop
          volume={(f) => {
            const base = Math.max(0, Math.min(0.8, backsoundVolume));
            const sec = f / fps;
            const absSec =
              chapterMode === 'all' ? sec : activeChapter.startSec + sec;
            const totalSec = durationInFrames / fps;

            // Ep 13: turunkan musik lo-fi dengan halus menuju Plot Twist (27.0d)
            if (isGitCommitEp13) {
              const hardCutSec =
                activeChapters.find((c) => c.id === 'twistGalau')?.startSec ?? 27.0;
              if (absSec >= hardCutSec) return 0;
              const smoothFadeOutRaw =
                absSec > hardCutSec - 0.9
                  ? interpolate(absSec, [hardCutSec - 0.9, hardCutSec], [1, 0], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })
                  : 1;
              const cutAntiClick =
                smoothFadeOutRaw * smoothFadeOutRaw * (3 - 2 * smoothFadeOutRaw);
              const ep13FadeIn = interpolate(absSec, [0, 0.35], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const hasVoice =
                hasMasterAudio || Boolean(dubbingClips && dubbingClips.length > 0);
              const duck = hasVoice ? 0.68 : 1.0;
              return Math.min(0.95, base * ep13FadeIn * cutAntiClick * duck);
            }

            const fadeIn = interpolate(sec, [0, 0.45], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const fadeOut = interpolate(
              sec,
              [Math.max(0, totalSec - 1.2), totalSec],
              [1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            const hasVoiceLayer =
              hasMasterAudio || Boolean(dubbingClips && dubbingClips.length > 0);
            let duckGain = 1.0;

            if (hasVoiceLayer) {
              const chNow =
                activeChapters.find(
                  (c) => absSec >= c.startSec && absSec < c.endSec
                ) ?? activeChapter;

              if (chNow) {
                const intoCh = absSec - chNow.startSec;
                const beforeEnd = chNow.endSec - absSec;
                const enterDuck = interpolate(intoCh, [0, 0.25], [1.14, 0.62], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const exitSwell = interpolate(beforeEnd, [0, 0.52], [1.16, 0.62], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                duckGain = Math.max(enterDuck, exitSwell);
              } else {
                duckGain = 1.12;
              }
            }

            return Math.min(0.85, base * fadeIn * fadeOut * duckGain);
          }}
        />
      )}

      {/* Slot Audio Eksternal Ep 13: Lagu Plot Twist (mulai menit 2:37 / 157d lewat plotTwistOffsetSec) */}
      {isGitCommitEp13 && plotTwistAudioUrl && chapterMode === 'all' && (() => {
        const hardCutSec =
          activeChapters.find((c) => c.id === 'twistGalau')?.startSec ?? 27.0;
        const effectiveStart = Math.max(hardCutSec, plotTwistStartSec);
        const startFrame = Math.round(effectiveStart * fps);
        const durFrames = Math.max(30, durationInFrames - startFrame);
        const trimStartFrame = Math.round(Math.max(0, plotTwistOffsetSec) * fps);
        const totalVideoSec = durationInFrames / fps;
        return (
          <Sequence from={startFrame} durationInFrames={durFrames}>
            <Audio
              src={resolveMediaSrc(plotTwistAudioUrl)}
              startFrom={trimStartFrame}
              volume={(localFrame) => {
                const base = Math.max(0, Math.min(1.0, plotTwistAudioVolume));
                const absSec = effectiveStart + localFrame / fps;
                const fadeInRaw = interpolate(localFrame / fps, [0, 1.2], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const fadeIn = fadeInRaw * fadeInRaw * (3 - 2 * fadeInRaw);
                // Terdengar kuat & emosional di bawah VO, lalu naik penuh saat masuk chorus & fade to black panjang
                const swellStart = Math.max(effectiveStart, totalVideoSec - 10.8);
                const swellPeak = Math.max(swellStart + 0.5, totalVideoSec - 8.0);
                const swell = interpolate(
                  absSec,
                  [swellStart, swellPeak],
                  [0.72, 1.0],
                  {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }
                );
                const endTaper = interpolate(
                  absSec,
                  [Math.max(swellPeak, totalVideoSec - 1.6), totalVideoSec],
                  [1, 0],
                  {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }
                );
                return Math.min(1.0, base * fadeIn * swell * endTaper);
              }}
            />
          </Sequence>
        );
      })()}

      {/* Lapisan SFX Transisi Antar Babak (Whoosh + Pop) */}
      {enableSfx &&
        (chapterMode === 'all' ? (
          activeChapters.map((ch) => {
            // Ep 13: matikan whoosh transisi di detik 28 (hard cut hening) & 38 (fade galau)
            if (
              isGitCommitEp13 &&
              (ch.id === 'twistGalau' || ch.id === 'outroIkhlas')
            ) {
              return null;
            }
            const fromFrame = Math.round(ch.startSec * fps);
            return (
              <Sequence key={`sfx-${ch.id}`} from={fromFrame} durationInFrames={30}>
                <Audio
                  src={resolveMediaSrc(SFX_TRANSITION_URL)}
                  volume={
                    isGitCommitEp13
                      ? ch.id === 'hook'
                        ? 0.14
                        : 0.18
                      : ch.id === 'hook'
                        ? 0.18
                        : 0.26
                  }
                />
              </Sequence>
            );
          })
        ) : (
          !(
            isGitCommitEp13 &&
            (chapterMode === 'twistGalau' || chapterMode === 'outroIkhlas')
          ) && (
            <Sequence from={0} durationInFrames={30}>
              <Audio src={resolveMediaSrc(SFX_TRANSITION_URL)} volume={0.22} />
            </Sequence>
          )
        ))}

      {/* Lapisan SFX Aksen Dinamis Khusus Video #1, #3, #5–#13 */}
      {enableSfx &&
        (storyPreset === 'programming' ||
          isAiCamp ||
          isStudyModes ||
          isRtfPrompt ||
          isVibeCoding ||
          isResearchTools ||
          isEditorBattle ||
          isFreeTierRp0 ||
          isGitRescue ||
          isAiCampS1 ||
          isGitCommitEp13 ||
          isAiCampMahasiswa) &&
        (() => {
          const cuesMap =
            storyPreset === 'programming'
              ? PROGRAMMING_SFX_CUES
              : isAiCamp
                ? AI_CAMP_SFX_CUES
                : isRtfPrompt
                  ? AI_RTF_PROMPT_SFX_CUES
                  : isVibeCoding
                    ? AI_VIBE_CODING_SFX_CUES
                    : isResearchTools
                      ? AI_RESEARCH_TOOLS_SFX_CUES
                      : isEditorBattle
                        ? EDITOR_BATTLE_SFX_CUES
                        : isFreeTierRp0
                          ? FREE_TIER_RP0_SFX_CUES
                          : isGitRescue
                            ? GIT_RESCUE_SFX_CUES
                            : isAiCampS1
                              ? AI_CAMP_S1_SFX_CUES
                              : isGitCommitEp13
                                ? GIT_COMMIT_EP13_SFX_CUES
                                : isAiCampMahasiswa
                                  ? AI_CAMP_MAHASISWA_SFX_CUES
                                  : AI_STUDY_MODES_SFX_CUES;
          const prefix =
            storyPreset === 'programming'
              ? 'prog-sfx'
              : isAiCamp
                ? 'aicamp-sfx'
                : isRtfPrompt
                  ? 'rtf-sfx'
                  : isVibeCoding
                    ? 'vibe-sfx'
                    : isResearchTools
                      ? 'research-sfx'
                      : isEditorBattle
                        ? 'battle-sfx'
                        : isFreeTierRp0
                          ? 'freetier-sfx'
                          : isGitRescue
                            ? 'gitrescue-sfx'
                            : isAiCampS1
                              ? 'aicamps1-sfx'
                              : isGitCommitEp13
                                ? 'ep13-sfx'
                                : isAiCampMahasiswa
                                  ? 'mhs-sfx'
                                  : 'study-sfx';
          return chapterMode === 'all'
            ? activeChapters.flatMap((ch) =>
                (cuesMap[ch.id] || []).map((cue, idx) => (
                  <Sequence
                    key={`${prefix}-${ch.id}-${idx}`}
                    from={Math.round((ch.startSec + cue.offsetSec) * fps)}
                    durationInFrames={cue.durationFrames ?? 22}
                  >
                    <Audio src={resolveMediaSrc(cue.src)} volume={cue.volume} />
                  </Sequence>
                ))
              )
            : (cuesMap[chapterMode] || []).map((cue, idx) => (
                <Sequence
                  key={`${prefix}-single-${chapterMode}-${idx}`}
                  from={Math.round(cue.offsetSec * fps)}
                  durationInFrames={cue.durationFrames ?? 22}
                >
                  <Audio src={resolveMediaSrc(cue.src)} volume={cue.volume} />
                </Sequence>
              ));
        })()}

      {/* Lapisan Audio Utama: Master MP3 Dubbing Pengguna ATAU Klip TTS per Babak */}
      {hasMasterAudio && masterDubbingUrl ? (
        chapterMode === 'all' ? (
          <Audio src={resolveMediaSrc(masterDubbingUrl)} volume={1} />
        ) : (
          <Audio
            src={resolveMediaSrc(masterDubbingUrl)}
            startFrom={Math.round(activeChapter.startSec * fps)}
            endAt={Math.max(
              Math.round(activeChapter.startSec * fps) + 30,
              Math.round(activeChapter.endSec * fps)
            )}
            volume={1}
          />
        )
      ) : (
        dubbingClips &&
        dubbingClips.length > 0 &&
        (chapterMode === 'all' ? (
          activeChapters.map((ch) => {
            const clip = dubbingClips.find((c) => c.chapterId === ch.id);
            if (!clip?.audioUrl) return null;
            // Ep 13 Scene 5 (twistGalau): beri jeda hening ±0.8 detik setelah hard cut detik 28
            const voDelaySec =
              isGitCommitEp13 && ch.id === 'twistGalau' ? 0.8 : 0;
            const fromFrame = Math.round((ch.startSec + voDelaySec) * fps);
            const durFrames = Math.max(
              30,
              Math.round((ch.endSec - ch.startSec - voDelaySec) * fps)
            );
            const voVolume =
              isGitCommitEp13 &&
              (ch.id === 'twistGalau' || ch.id === 'outroIkhlas')
                ? 1.25
                : 1;
            return (
              <Sequence key={ch.id} from={fromFrame} durationInFrames={durFrames}>
                <Audio src={resolveMediaSrc(clip.audioUrl)} volume={voVolume} />
              </Sequence>
            );
          })
        ) : (
          (() => {
            const singleClip = dubbingClips.find((c) => c.chapterId === chapterMode);
            if (!singleClip?.audioUrl) return null;
            const voDelayFrames =
              isGitCommitEp13 && chapterMode === 'twistGalau'
                ? Math.round(0.8 * fps)
                : 0;
            const voVolume =
              isGitCommitEp13 &&
              (chapterMode === 'twistGalau' || chapterMode === 'outroIkhlas')
                ? 1.25
                : 1;
            return voDelayFrames > 0 ? (
              <Sequence from={voDelayFrames}>
                <Audio src={resolveMediaSrc(singleClip.audioUrl)} volume={voVolume} />
              </Sequence>
            ) : (
              <Audio src={resolveMediaSrc(singleClip.audioUrl)} volume={voVolume} />
            );
          })()
        ))
      )}

      {/* Takarir / Subtitle Transkrip Aktif */}
      {showSubtitles && activeChapter && (
        <div
          style={{
            position: 'absolute',
            bottom: isAiCamp ? 86 : 472,
            left: isAiCamp ? 48 : 56,
            right: isAiCamp ? 420 : 56,
            display: 'flex',
            justifyContent: isAiCamp ? 'flex-start' : 'center',
            pointerEvents: 'none',
            zIndex: 25,
          }}
        >
          <div
            style={{
              backgroundColor: isAiCamp
                ? 'rgba(7, 11, 20, 0.92)'
                : 'rgba(9, 17, 30, 0.88)',
              border: isAiCamp
                ? '1.5px solid rgba(250, 204, 21, 0.4)'
                : '1px solid rgba(56, 189, 248, 0.35)',
              borderRadius: 20,
              padding: isAiCamp ? '18px 24px' : '18px 28px',
              textAlign: isAiCamp ? 'left' : 'center',
              fontSize: isAiCamp ? 26 : 30,
              fontWeight: 700,
              lineHeight: 1.38,
              color: '#F8FAFC',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
            }}
          >
            {chapterScripts?.[activeChapter.id] ?? activeChapter.voScript}
          </div>
        </div>
      )}

      {/* Maskot Presenter (aktif juga di Ep 13 dengan ekspresi dinamis + efek melankolis di Scene 5–6) */}
      {(() => {
        const isEp13OutroFinale =
          isGitCommitEp13 && activeChapter?.id === 'outroIkhlas';
        const finaleRaw = isEp13OutroFinale
          ? interpolate(chapterElapsedSec, [15.0, 16.8], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 0;
        const finaleProgress = finaleRaw * finaleRaw * (3 - 2 * finaleRaw);
        const isEp13Galau =
          isGitCommitEp13 &&
          (activeChapter?.id === 'twistGalau' ||
            (activeChapter?.id === 'outroIkhlas' && chapterElapsedSec < 15.4));
        const ep13Fade =
          isGitCommitEp13 && activeChapter?.id === 'outroIkhlas'
            ? interpolate(chapterElapsedSec, [0, 0.85], [0.28, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : isGitCommitEp13 && activeChapter?.id === 'errStatus'
              ? interpolate(chapterElapsedSec, [6.5, 7.5], [1, 0.12], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : isGitCommitEp13 && activeChapter?.id === 'twistGalau'
                ? interpolate(chapterElapsedSec, [0, 1.15, 13.85, 14.8], [0.12, 1, 1, 0.28], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                : 1;
        const ep13Size = isEp13OutroFinale
          ? 320 + finaleProgress * 110
          : isEp13Galau
            ? 320
            : 365;
        const ep13Bottom = isEp13OutroFinale ? 28 + finaleProgress * 740 : 28;
        const ep13OpacityBase = isEp13OutroFinale
          ? 0.78 + finaleProgress * 0.22
          : isEp13Galau
            ? 0.78
            : 0.96;
        const ep13Filter = isEp13OutroFinale
          ? `saturate(${(0.68 + finaleProgress * 0.32).toFixed(2)}) brightness(${(
              0.82 +
              finaleProgress * 0.18
            ).toFixed(2)})`
          : isEp13Galau
            ? 'saturate(0.68) brightness(0.82)'
            : undefined;
        return (
          <div
            style={{
              position: 'absolute',
              bottom: isAiCamp ? 24 : isGitCommitEp13 ? ep13Bottom : 40,
              left: isAiCamp ? undefined : 0,
              right: isAiCamp ? 32 : 0,
              display: 'flex',
              justifyContent: isAiCamp ? 'flex-end' : 'center',
              pointerEvents: 'none',
              zIndex: 20,
              opacity: isGitCommitEp13 ? ep13OpacityBase * ep13Fade : 1,
              filter: ep13Filter,
            }}
          >
            <MascotCube
              expression={getActiveExpression()}
              beatPulse={isEp13Galau ? beatPulse * 0.2 : beatPulse}
              breathOffset={isEp13Galau ? breathOffset * 0.45 : breathOffset}
              size={isAiCamp ? 360 : isGitCommitEp13 ? ep13Size : 430}
              frame={frame}
              accessory={
                isHallucination
                  ? activeChapter?.id === 'languages'
                    ? 'puzzle'
                    : activeChapter?.id === 'framework'
                      ? 'detective'
                      : 'none'
                  : isWavenoPrompt && activeChapter?.id === 'framework'
                    ? 'detective'
                    : isRtfPrompt && activeChapter?.id === 'rtfBonus'
                      ? 'detective'
                      : isGitCommitEp13 &&
                          activeChapter?.id === 'errStatus' &&
                          chapterElapsedSec >= 2.4 &&
                          chapterElapsedSec < 5.2
                        ? 'detective'
                        : 'none'
              }
              holdingFactBoard={
                isHallucination &&
                activeChapter?.id === 'hook' &&
                chapterElapsedSec >= 4.85
              }
            />
          </div>
        );
      })()}

    </AbsoluteFill>
  );
};

/* ---------- BABAK 01: HOOK ---------- */
const ChapterHook: React.FC<{
  topText: string;
  mainText: string;
  accentWord: string;
  beatPulse: number;
  isAiCamp?: boolean;
}> = ({ topText, mainText, accentWord, beatPulse, isAiCamp }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;

  const badgeIn = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.65 },
  });
  const textIn = spring({
    frame: Math.max(0, frame - Math.round(1.8 * fps)),
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.65 },
  });
  const roadmapReady = localSec >= 4.4;
  const subCtaIn = spring({
    frame: Math.max(0, frame - Math.round(4.4 * fps)),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.65 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '190px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontSize: 40,
          fontWeight: 800,
          color: '#38BDF8',
          letterSpacing: '0.04em',
          marginBottom: 38,
          opacity: badgeIn,
          transform: `translateY(${interpolate(badgeIn, [0, 1], [24, 0])}px)`,
        }}
      >
        {topText}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          marginBottom: 48,
          opacity: badgeIn,
          transform: `scale(${interpolate(badgeIn, [0, 1], [0.75, 1])})`,
        }}
      >
        <div
          style={{
            width: isAiCamp ? 236 : 192,
            height: 192,
            borderRadius: 34,
            backgroundColor: '#0F172A',
            border: '3px solid rgba(56, 189, 248, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: isAiCamp ? 38 : 56,
            fontWeight: 800,
            color: '#38BDF8',
            lineHeight: 1.15,
            padding: '0 14px',
            transform: `rotate(${-6 + beatPulse * 1.6}deg)`,
            boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
          }}
        >
          {isAiCamp ? 'AI\nENG' : '</>'}
        </div>
        <span style={{ fontSize: 58, fontWeight: 800, color: '#F97316' }}>
          {isAiCamp ? '+' : '/'}
        </span>
        <div
          style={{
            width: isAiCamp ? 236 : 192,
            height: 192,
            borderRadius: 34,
            backgroundColor: '#F8FAFC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: isAiCamp ? 38 : 56,
            fontWeight: 800,
            color: '#0F172A',
            lineHeight: 1.15,
            padding: '0 14px',
            transform: `rotate(${6 - beatPulse * 1.6}deg)`,
            boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
          }}
        >
          {isAiCamp ? 'DATA\nSCI' : '{ }'}
        </div>
      </div>

      <div
        style={{
          fontSize: 74,
          fontWeight: 800,
          lineHeight: 1.08,
          opacity: textIn,
          transform: `scale(${interpolate(textIn, [0, 1], [0.85, 1])})`,
        }}
      >
        {mainText}
      </div>
      <div
        style={{
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.04,
          color: '#FACC15',
          transform: `scale(${1 + beatPulse * 0.045})`,
        }}
      >
        {accentWord}
      </div>

      <div
        style={{
          marginTop: 28,
          fontSize: 32,
          fontWeight: 700,
          color: '#22C55E',
          opacity: roadmapReady ? subCtaIn : 0,
          transform: `translateY(${interpolate(subCtaIn, [0, 1], [18, 0])}px)`,
        }}
      >
        {isAiCamp ? 'AI CAMP · DBS FOUNDATION × DICODING' : 'INI PETA LENGKAPNYA →'}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02: PILAR / 2 LEARNING PATH ---------- */
const ChapterPillars: React.FC<{ beatPulse: number; isAiCamp?: boolean }> = ({
  beatPulse,
  isAiCamp,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillars = isAiCamp
    ? [
        {
          tag: 'AI',
          role: 'AI Engineer Path',
          sub: 'Bangun model & produk AI (RAM 8–16 GB)',
          color: '#38BDF8',
          appearSec: 1.2,
        },
        {
          tag: 'DATA',
          role: 'Data Science Path',
          sub: 'Analisis data & insight bisnis (RAM 4+ GB)',
          color: '#22C55E',
          appearSec: 3.6,
        },
        {
          tag: '246K+',
          role: 'Kurikulum Dicoding Academy',
          sub: '246.000+ talenta digital terbantu sejak 2023',
          color: '#FACC15',
          appearSec: 6.0,
        },
      ]
    : [
        {
          tag: 'HTML',
          role: 'Struktur & Kerangka',
          sub: 'Judul, paragraf, gambar, tombol & form',
          color: '#F97316',
          appearSec: 3.8,
        },
        {
          tag: 'CSS',
          role: 'Tampilan & Gaya',
          sub: 'Warna, tata letak rapi, responsif di HP',
          color: '#38BDF8',
          appearSec: 6.0,
        },
        {
          tag: 'JS',
          role: 'Logika & Interaksi',
          sub: 'Klik tombol, hitung data & validasi',
          color: '#FACC15',
          appearSec: 8.0,
        },
      ];

  const headerIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '190px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 42, opacity: headerIn }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: '#CBD5E1' }}>
          {isAiCamp ? 'TERSEDIA 2 LEARNING PATH' : 'WEBSITE MODERN BERDIRI DI ATAS'}
        </div>
        <div
          style={{
            fontSize: isAiCamp ? 60 : 82,
            fontWeight: 800,
            color: '#38BDF8',
            lineHeight: 1.08,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          {isAiCamp ? 'AI Engineer & Data Science' : '3 PILAR UTAMA'}
        </div>
      </div>

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
        {pillars.map((p) => {
          const delayFrames = Math.round(p.appearSec * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayFrames),
            fps,
            config: { damping: 13, stiffness: 240, mass: 0.65 },
          });
          const isActive = frame >= delayFrames;
          return (
            <div
              key={p.tag}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                padding: '26px 32px',
                borderRadius: 24,
                backgroundColor: '#0D1829',
                border: `2px solid ${isActive ? p.color : 'rgba(148,163,184,0.15)'}`,
                opacity: isActive ? pop : 0.18,
                transform: `translateY(${
                  isActive ? interpolate(pop, [0, 1], [32, 0]) : 0
                }px) scale(${isActive ? interpolate(pop, [0, 1], [0.9, 1]) : 0.96})`,
              }}
            >
              <div
                style={{
                  width: 146,
                  height: 92,
                  borderRadius: 18,
                  backgroundColor: `${p.color}22`,
                  border: `2px solid ${p.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 32,
                  fontWeight: 800,
                  color: p.color,
                  flexShrink: 0,
                }}
              >
                {p.tag}
              </div>
              <div>
                <div style={{ fontSize: 34, fontWeight: 800, color: '#F8FAFC' }}>
                  {p.role}
                </div>
                <div style={{ fontSize: 24, color: '#94A3B8', marginTop: 4 }}>
                  {p.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!isAiCamp && (
        <div
          style={{
            marginTop: 28,
            padding: '14px 26px',
            borderRadius: 16,
            backgroundColor: 'rgba(34, 197, 94, 0.14)',
            border: '1.5px solid rgba(34, 197, 94, 0.45)',
            fontSize: 24,
            fontWeight: 700,
            color: '#86EFAC',
            textAlign: 'center',
          }}
        >
          Tips: Pelajari urut — HTML dulu, lalu CSS, baru JavaScript
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03: BAHASA / BITT & 3 JALUR BEASISWA ---------- */
const ChapterLanguages: React.FC<{
  items: string[];
  beatPulse: number;
  isAiCamp?: boolean;
}> = ({ items, beatPulse, isAiCamp }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const defaults = isAiCamp
    ? [
        {
          name: 'Umum & Pemula Welcome',
          use: 'Terbuka untuk siapa saja tanpa harus punya background IT',
          color: '#38BDF8',
          appearSec: 1.2,
        },
        {
          name: 'Mulai di Bitt by Dicoding',
          use: 'Materi singkat: Intro to AI, Financial Literacy & Soft Skill',
          color: '#22C55E',
          appearSec: 3.6,
        },
        {
          name: 'Progresif hingga Intensif',
          use: 'Kumpulkan badges dari Misi 1 (2 kelas) hingga Misi 2 (4 kelas)',
          color: '#FACC15',
          appearSec: 6.0,
        },
      ]
    : [
        { name: 'JavaScript', use: 'Web & Aplikasi', color: '#FACC15', appearSec: 1.9 },
        { name: 'Python', use: 'AI, Data & Otomasi', color: '#38BDF8', appearSec: 4.2 },
        { name: 'Go', use: 'Backend Cepat', color: '#22C55E', appearSec: 6.1 },
        { name: 'SQL', use: 'Database & Query', color: '#C084FC', appearSec: 7.8 },
      ];

  return (
    <AbsoluteFill
      style={{
        padding: '190px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 42 }}>
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: isAiCamp ? '#38BDF8' : '#22C55E',
          }}
        >
          {isAiCamp ? 'UMUM & PEMULA BISA IKUT' : 'SETELAH PAHAM DASAR'}
        </div>
        <div
          style={{
            fontSize: isAiCamp ? 64 : 68,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            transform: `scale(${1 + beatPulse * 0.03})`,
          }}
        >
          {isAiCamp ? 'MULAI DARI BITT' : 'PILIH SESUAI TUJUAN'}
        </div>
      </div>

      <div
        style={{
          display: isAiCamp ? 'flex' : 'grid',
          flexDirection: isAiCamp ? 'column' : undefined,
          gridTemplateColumns: isAiCamp ? undefined : '1fr 1fr',
          gap: 22,
          width: '100%',
        }}
      >
        {defaults.map((lang) => {
          const delayFrames = Math.round(lang.appearSec * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayFrames),
            fps,
            config: { damping: 13, stiffness: 240, mass: 0.65 },
          });
          const active = frame >= delayFrames;
          return (
            <div
              key={lang.name}
              style={{
                backgroundColor: '#0D1829',
                border: `2px solid ${active ? lang.color : 'rgba(148,163,184,0.15)'}`,
                borderRadius: 24,
                padding: '28px 26px',
                opacity: active ? pop : 0.2,
                transform: `scale(${active ? interpolate(pop, [0, 1], [0.82, 1]) : 0.95})`,
                boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
                textAlign: isAiCamp ? 'left' : 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 34,
                  fontWeight: 800,
                  color: lang.color,
                  marginBottom: 8,
                }}
              >
                {lang.name}
              </div>
              <div style={{ fontSize: 25, fontWeight: 600, color: '#E2E8F0', lineHeight: 1.35 }}>
                {lang.use}
              </div>
            </div>
          );
        })}
      </div>

      {!isAiCamp && (
        <div
          style={{
            marginTop: 30,
            padding: '14px 26px',
            borderRadius: 16,
            backgroundColor: 'rgba(250, 204, 21, 0.14)',
            border: '1.5px solid rgba(250, 204, 21, 0.45)',
            fontSize: 24,
            fontWeight: 700,
            color: '#FDE047',
            textAlign: 'center',
          }}
        >
          Tips: Cukup pilih 1 bahasa utama dulu, jangan lompat-lompat!
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: MASALAH / CAPSTONE & HACKATHON ---------- */
const ChapterProblem: React.FC<{ beatPulse: number; isAiCamp?: boolean }> = ({
  beatPulse,
  isAiCamp,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const badgeIn = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.65 },
  });

  const scrollY = interpolate(frame, [Math.round(0.33 * fps), Math.round(6.0 * fps)], [0, -120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const legacyLines = isAiCamp
    ? [
        'def build_ai_camp_impact(path):',
        '  # Pilih: AI Engineer atau Data Science',
        '  mentors = ["Praktisi IT", "Tim Bank DBS"]',
        '  project = capstone_umkm(path, mentors)',
        '  join_hackathon(project)',
        '  return "Future-Ready & Impact-Driven"',
      ]
    : [
        'const btn = document.createElement("button");',
        'btn.style.padding = "12px 24px";',
        'btn.style.borderRadius = "10px";',
        'btn.addEventListener("mouseenter", () => {});',
        'btn.addEventListener("focus", () => {});',
        'btn.addEventListener("click", handleRipple);',
        '// ...masih lanjut sampai 180+ baris!',
      ];

  return (
    <AbsoluteFill
      style={{
        padding: '190px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontSize: 42, fontWeight: 800, color: isAiCamp ? '#38BDF8' : '#FB7185' }}>
          {isAiCamp ? 'BUKAN CUMA TEORI' : 'MASALAHNYA KALAU'}
        </div>
        <div style={{ fontSize: isAiCamp ? 62 : 68, fontWeight: 800, lineHeight: 1.08 }}>
          {isAiCamp ? (
            <>
              CAPSTONE UMKM &amp; <span style={{ color: '#22C55E' }}>HACKATHON</span>
            </>
          ) : (
            <>
              TULIS MANUAL <span style={{ color: '#F43F5E' }}>DARI NOL</span>
            </>
          )}
        </div>
      </div>

      <div
        style={{
          width: '100%',
          position: 'relative',
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: '#0B1220',
            border: isAiCamp ? '2px solid rgba(56, 189, 248, 0.45)' : '2px solid rgba(244, 63, 94, 0.5)',
            borderRadius: 26,
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '20px 26px',
              backgroundColor: '#0F172A',
              borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
            }}
          >
            <span style={{ width: 15, height: 15, borderRadius: 99, backgroundColor: '#EF4444' }} />
            <span style={{ width: 15, height: 15, borderRadius: 99, backgroundColor: '#F59E0B' }} />
            <span style={{ width: 15, height: 15, borderRadius: 99, backgroundColor: '#22C55E' }} />
            <span style={{ marginLeft: 12, fontFamily: 'JetBrains Mono, monospace', fontSize: 22, color: '#94A3B8' }}>
              {isAiCamp
                ? 'capstone-umkm.py · bimbingan expert'
                : 'tombol-manual.js · 180+ baris'}
            </span>
          </div>

          <div
            style={{
              padding: '28px 32px',
              height: 320,
              overflow: 'hidden',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 23,
              lineHeight: 1.75,
              color: '#CBD5E1',
            }}
          >
            <div style={{ transform: `translateY(${scrollY}px)` }}>
              {legacyLines.map((line, i) => (
                <div key={i} style={{ display: 'flex', gap: 18 }}>
                  <span style={{ color: '#475569', width: 32, textAlign: 'right' }}>{i + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: -12,
            top: 80,
            backgroundColor: isAiCamp ? '#22C55E' : '#F43F5E',
            color: isAiCamp ? '#091322' : '#FFFFFF',
            padding: '18px 28px',
            borderRadius: 18,
            fontWeight: 800,
            fontSize: 30,
            opacity: badgeIn,
            transform: `rotate(4deg) scale(${badgeIn * (1 + beatPulse * 0.05)})`,
            boxShadow: isAiCamp
              ? '0 16px 32px rgba(34, 197, 94, 0.35)'
              : '0 16px 32px rgba(244, 63, 94, 0.4)',
          }}
        >
          {isAiCamp ? '100% GRATIS' : '180+ BARIS!'}
        </div>
      </div>

      {!isAiCamp && (
        <div
          style={{
            marginTop: 28,
            padding: '14px 26px',
            borderRadius: 16,
            backgroundColor: 'rgba(244, 63, 94, 0.14)',
            border: '1.5px solid rgba(244, 63, 94, 0.45)',
            fontSize: 24,
            fontWeight: 700,
            color: '#FDA4AF',
            textAlign: 'center',
          }}
        >
          Tips: Jangan bikin ulang komponen standar dari nol
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05: FRAMEWORK / BENEFIT & SKS ---------- */
const ChapterFramework: React.FC<{
  items: string[];
  beatPulse: number;
  isAiCamp?: boolean;
}> = ({ items, beatPulse, isAiCamp }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fws = isAiCamp
    ? [
        { name: 'Mahasiswa: s/d 20 SKS', appearSec: 1.2 },
        { name: 'SMK: Konversi PKL', appearSec: 3.0 },
        { name: 'Sertifikat Global', appearSec: 4.8 },
        { name: 'Umum · SMK · Kuliah', appearSec: 6.5 },
      ]
    : [
        { name: 'React', appearSec: 3.0 },
        { name: 'Next.js', appearSec: 4.6 },
        { name: 'Vue', appearSec: 5.8 },
        { name: 'Laravel', appearSec: 6.8 },
      ];

  const barGrow = spring({
    frame: Math.max(0, frame - Math.round((isAiCamp ? 6.0 : 8.8) * fps)),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '190px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontSize: 42, fontWeight: 800, color: '#22C55E' }}>
          {isAiCamp ? 'UMUM · SMK · MAHASISWA' : 'DI SINILAH SOLUSINYA'}
        </div>
        <div style={{ fontSize: isAiCamp ? 58 : 74, fontWeight: 800, lineHeight: 1.08, color: '#38BDF8' }}>
          {isAiCamp ? 'KONVERSI PKL & 20 SKS' : 'FRAMEWORK BEKERJA'}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          width: '100%',
          marginBottom: 40,
        }}
      >
        {fws.map((fw) => {
          const delayFrames = Math.round(fw.appearSec * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayFrames),
            fps,
            config: { damping: 13, stiffness: 250, mass: 0.6 },
          });
          const active = frame >= delayFrames;
          return (
            <div
              key={fw.name}
              style={{
                padding: '26px 22px',
                borderRadius: 20,
                backgroundColor: '#0D1829',
                border: `2px solid ${active ? 'rgba(56, 189, 248, 0.55)' : 'rgba(148,163,184,0.15)'}`,
                textAlign: 'center',
                fontSize: 32,
                fontWeight: 800,
                color: '#F8FAFC',
                opacity: active ? pop : 0.2,
                transform: `scale(${active ? interpolate(pop, [0, 1], [0.82, 1]) : 0.95})`,
              }}
            >
              {fw.name}
            </div>
          );
        })}
      </div>

      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          borderRadius: 24,
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
            <span style={{ color: '#86EFAC' }}>
              {isAiCamp ? 'BEASISWA PENUH' : 'KECEPATAN BIKIN FITUR'}
            </span>
            <span
              style={{
                color: '#22C55E',
                fontFamily: 'JetBrains Mono, monospace',
                transform: `scale(${1 + beatPulse * 0.04})`,
              }}
            >
              {isAiCamp ? '100% GRATIS' : '10× LEBIH CEPAT'}
            </span>
          </div>
          <div style={{ height: 24, borderRadius: 12, backgroundColor: '#1E293B', overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: `${Math.max(4, 96 * barGrow)}%`, height: '100%', backgroundColor: '#22C55E', borderRadius: 12 }} />
          </div>
        </div>
        {!isAiCamp && (
          <div style={{ fontSize: 22, color: '#94A3B8', fontWeight: 600, textAlign: 'center' }}>
            Tips: Pilih 1 framework dulu sesuai target kerja/proyekmu
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 06: STYLING / TIMELINE ---------- */
const ChapterStyling: React.FC<{ beatPulse: number; isAiCamp?: boolean }> = ({
  beatPulse,
  isAiCamp,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const btnIn = spring({
    frame: Math.max(0, frame - Math.round(3.4 * fps)),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '190px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 42 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: '#38BDF8' }}>
          {isAiCamp ? 'CATAT JADWAL PENDAFTARAN' : 'DESAIN UI TANPA RIBET'}
        </div>
        <div
          style={{
            fontSize: isAiCamp ? 62 : 74,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          {isAiCamp ? '20 NOV 2026 – 31 JAN 2027' : 'TAILWIND CSS'}
        </div>
      </div>

      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: '2px solid rgba(250, 204, 21, 0.45)',
          borderRadius: 26,
          padding: 36,
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.88, 1])})`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          textAlign: 'center',
        }}
      >
        {!isAiCamp && (
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              color: '#FB7185',
              textDecoration: 'line-through',
              marginBottom: 14,
              opacity: 0.78,
            }}
          >
            styles.css · 400+ baris terpisah
          </div>
        )}
        <div
          style={{
            fontFamily: isAiCamp ? undefined : 'JetBrains Mono, monospace',
            fontSize: isAiCamp ? 32 : 26,
            fontWeight: 800,
            color: '#38BDF8',
            marginBottom: 18,
            wordBreak: 'break-word',
          }}
        >
          {isAiCamp
            ? 'SMK Tutup 31 Des 2026 (Jan–Mei) · Univ s/d 31 Jan 2027'
            : 'class="px-5 py-3 rounded-xl bg-sky-500 font-bold"'}
        </div>
        <p style={{ fontSize: 26, color: '#CBD5E1', lineHeight: 1.5, marginBottom: 32 }}>
          {isAiCamp
            ? 'Umum & Mahasiswa buka 20 Nov 2026 – 31 Jan 2027 (Univ: Feb–Jul 2027). Khusus Intensif SMK tutup 31 Des 2026!'
            : 'Styling utility langsung di komponen — nggak perlu bolak-balik file CSS panjang.'}
        </p>

        <div
          style={{
            backgroundColor: '#FACC15',
            color: '#091322',
            padding: '22px 40px',
            borderRadius: 18,
            fontSize: 32,
            fontWeight: 800,
            opacity: btnIn,
            transform: `scale(${btnIn * (1 + beatPulse * 0.04)})`,
            boxShadow: '0 14px 36px rgba(250, 204, 21, 0.35)',
            display: 'inline-block',
          }}
        >
          {isAiCamp ? 'Jangan Sampai Kelewatan!' : 'Cepat, Rapi & Konsisten!'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 07: WORKFLOW / LINK REFERRAL ---------- */
const ChapterWorkflow: React.FC<{
  command: string;
  beatPulse: number;
  isAiCamp?: boolean;
}> = ({ command, beatPulse, isAiCamp }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barGrow = spring({
    frame: Math.max(0, frame - Math.round(3.2 * fps)),
    fps,
    config: { damping: 16, stiffness: 135, mass: 0.85 },
  });

  const displayLink = isAiCamp
    ? command?.trim() || 'go.dbs.com/dbsfaicamp'
    : command?.trim() || 'Git  ·  Terminal  ·  DevTools';

  return (
    <AbsoluteFill
      style={{
        padding: '185px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: '#22C55E' }}>
          {isAiCamp ? 'DAFTAR GRATIS SEKARANG' : 'LENGKAPI WORKFLOW'}
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, color: '#FACC15', lineHeight: 1.08, marginTop: 6 }}>
          {isAiCamp ? 'KLIK LINK PENDAFTARAN INI' : 'PROGRES +90% TERSTRUKTUR'}
        </div>
      </div>

      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: '2px solid rgba(56, 189, 248, 0.45)',
          borderRadius: 20,
          padding: '28px 30px',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 30,
          textAlign: 'center',
          color: '#38BDF8',
          marginBottom: 40,
          wordBreak: 'break-all',
        }}
      >
        <span>{displayLink}</span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 64,
          height: 320,
          width: '100%',
          borderBottom: '3px solid rgba(148, 163, 184, 0.3)',
          paddingBottom: 18,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 52, fontWeight: 800, color: '#F43F5E', fontVariantNumeric: 'tabular-nums' }}>
            {Math.round(30 * barGrow)}%
          </div>
          <div
            style={{
              width: 190,
              height: Math.max(20, barGrow * 110),
              borderRadius: '18px 18px 0 0',
              background: 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)',
            }}
          />
        </div>

        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: '#22C55E',
            alignSelf: 'center',
            transform: `scale(${1 + beatPulse * 0.06})`,
          }}
        >
          VS
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 52, fontWeight: 800, color: '#22C55E', fontVariantNumeric: 'tabular-nums' }}>
            {Math.round(90 * barGrow)}%
          </div>
          <div
            style={{
              width: 190,
              height: Math.max(20, barGrow * 265),
              borderRadius: '18px 18px 0 0',
              background: 'linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)',
              boxShadow: '0 0 36px rgba(34, 197, 94, 0.25)',
            }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', width: '82%', marginTop: 18, fontSize: 22, fontWeight: 700, color: '#CBD5E1' }}>
        <span>{isAiCamp ? 'BELAJAR SENDIRI' : 'BELAJAR ACAK'}</span>
        <span>{isAiCamp ? 'GABUNG AI CAMP' : 'TERSTRUKTUR'}</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 08 / ROADMAP & SAVE CTA ---------- */
const ChapterCta: React.FC<{ handle: string; beatPulse: number }> = ({ handle, beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaIn = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  const saveIn = spring({
    frame: Math.max(0, frame - Math.round(7.6 * fps)),
    fps,
    config: { damping: 11, stiffness: 250, mass: 0.6 },
  });

  const steps = [
    { wk: '01', label: 'Kuasai 1 Bahasa Dulu', color: '#38BDF8', at: 1.1 },
    { wk: '02', label: 'Pahami 1 Framework', color: '#FACC15', at: 2.9 },
    { wk: '03', label: 'Bangun Proyek Pertamamu', color: '#22C55E', at: 4.5 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '175px 64px 510px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 30,
          fontWeight: 800,
          color: '#38BDF8',
          marginBottom: 12,
          opacity: ctaIn,
        }}
      >
        {handle} · ROADMAP PEMULA
      </div>

      <div
        style={{
          fontSize: 66,
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: 30,
          opacity: ctaIn,
          transform: `scale(${interpolate(ctaIn, [0, 1], [0.88, 1])})`,
        }}
      >
        KUNCINYA CUMA 3 LANGKAH
      </div>

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 34 }}>
        {steps.map((s) => {
          const delayFrames = Math.round(s.at * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayFrames),
            fps,
            config: { damping: 13, stiffness: 240, mass: 0.65 },
          });
          const lit = frame >= delayFrames;
          return (
            <div
              key={s.wk}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '20px 28px',
                borderRadius: 20,
                backgroundColor: '#0D1829',
                border: `2px solid ${lit ? s.color : 'rgba(148,163,184,0.18)'}`,
                opacity: lit ? pop : 0.28,
                transform: `scale(${lit ? interpolate(pop, [0, 1], [0.9, 1]) : 0.96})`,
              }}
            >
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#091322',
                  backgroundColor: s.color,
                  borderRadius: 12,
                  padding: '8px 18px',
                }}
              >
                {s.wk}
              </span>
              <span style={{ fontSize: 32, fontWeight: 800, color: '#F8FAFC' }}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          backgroundColor: '#FACC15',
          color: '#091322',
          padding: '24px 52px',
          borderRadius: 24,
          fontSize: 42,
          fontWeight: 800,
          opacity: frame >= Math.round(7.4 * fps) ? saveIn : 0.45,
          transform: `scale(${(frame >= Math.round(7.4 * fps) ? interpolate(saveIn, [0, 1], [0.85, 1]) : 0.95) * (1 + beatPulse * 0.055)})`,
          boxShadow: '0 20px 50px rgba(250, 204, 21, 0.4)',
        }}
      >
        Save Video Ini!
      </div>
    </AbsoluteFill>
  );
};
