import React from 'react';
import { Composition } from 'remotion';
import { LokaComposition, LokaCompositionProps } from './LokaComposition';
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
  DEFAULT_BACKSOUND_LOFI,
  DEFAULT_BACKSOUND_UPBEAT,
  DEFAULT_USER_DUBBING_MP3,
  EDITOR_BATTLE_CHAPTERS,
  FREE_TIER_RP0_CHAPTERS,
  GIT_COMMIT_EP13_CHAPTERS,
  GIT_RESCUE_CHAPTERS,
  PROGRAMMING_CHAPTERS,
  ProgrammingBasicsComposition,
  ProgrammingBasicsProps,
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
} from './ProgrammingBasicsComposition';

const defaultProps: LokaCompositionProps = {
  bpm: 120,
  sceneMode: 'all',
  hookTopText: 'WEBSITE BIKINAN AI',
  hookMainText: 'YAKIN UDAH',
  hookAccentWord: 'MODERN?',
  passPercent: 55,
  afterPercent: 92,
  terminalCommand: 'npx modern-web-guidance@latest install',
  ctaHandle: '@loka.vista',
  mascotExpressionOverride: 'auto',
  showBeatHud: false,
  backsoundUrl: DEFAULT_BACKSOUND_UPBEAT,
  backsoundVolume: 0.26,
  enableSfx: true,
};

const defaultProgrammingProps: ProgrammingBasicsProps = {
  bpm: 120,
  chapterMode: 'all',
  storyPreset: 'programming',
  hookTopText: 'DASAR PEMROGRAMAN',
  hookMainText: 'BINGUNG MULAI',
  hookAccentWord: 'DARI MANA?',
  featuredLanguages: 'JavaScript, Python, Go, SQL',
  featuredFrameworks: 'React, Next.js, Vue, Laravel',
  terminalCommand: 'Git  ·  Terminal  ·  DevTools',
  ctaHandle: '@dev.pemula',
  mascotExpressionOverride: 'auto',
  showBeatHud: false,
  showSubtitles: false,
  masterDubbingUrl: DEFAULT_USER_DUBBING_MP3,
  backsoundUrl: DEFAULT_BACKSOUND_LOFI,
  backsoundVolume: 0.22,
  enableSfx: true,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DasarPemrograman"
        component={
          ProgrammingBasicsComposition as unknown as React.ComponentType<
            Record<string, unknown>
          >
        }
        durationInFrames={Math.round(TOTAL_PROGRAMMING_DURATION_SEC * 60)}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={defaultProgrammingProps as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const typed = props as unknown as ProgrammingBasicsProps;
          const targetFps = typed.exportFps === 30 ? 30 : 60;
          const isAiCamp = typed.storyPreset === 'ai-camp-dbs';
          const isDicoding = typed.storyPreset === 'ai-dicoding';
          const isHallucination = typed.storyPreset === 'ai-hallucination';
          const isStudyModes = typed.storyPreset === 'ai-study-modes';
          const isRtfPrompt = typed.storyPreset === 'ai-rtf-prompt';
          const isVibeCoding = typed.storyPreset === 'ai-vibe-coding';
          const isResearchTools = typed.storyPreset === 'ai-research-tools';
          const isEditorBattle = typed.storyPreset === 'editor-vs-agent';
          const isFreeTierRp0 = typed.storyPreset === 'free-tier-rp0';
          const isGitRescue = typed.storyPreset === 'git-rescue';
          const isAiCampS1 = typed.storyPreset === 'ai-camp-s1';
          const isGitCommitEp13 = typed.storyPreset === 'git-commit-ep13';
          const isAiCampMahasiswa = typed.storyPreset === 'ai-camp-mahasiswa';
          const baseChapters = isAiCamp
            ? AI_CAMP_DBS_CHAPTERS
            : isDicoding
              ? AI_DICODING_CHAPTERS
              : isHallucination
                ? AI_HALLUCINATION_CHAPTERS
                : isStudyModes
                  ? AI_STUDY_MODES_CHAPTERS
                  : isRtfPrompt
                    ? AI_RTF_PROMPT_CHAPTERS
                    : isVibeCoding
                      ? AI_VIBE_CODING_CHAPTERS
                      : isResearchTools
                        ? AI_RESEARCH_TOOLS_CHAPTERS
                        : isEditorBattle
                          ? EDITOR_BATTLE_CHAPTERS
                          : isFreeTierRp0
                            ? FREE_TIER_RP0_CHAPTERS
                            : isGitRescue
                              ? GIT_RESCUE_CHAPTERS
                              : isAiCampS1
                                ? AI_CAMP_S1_CHAPTERS
                                : isGitCommitEp13
                                  ? GIT_COMMIT_EP13_CHAPTERS
                                  : isAiCampMahasiswa
                                    ? AI_CAMP_MAHASISWA_CHAPTERS
                                    : PROGRAMMING_CHAPTERS;

          const resolvedChapters =
            typed.chapterTimings && typed.chapterTimings.length > 0
              ? baseChapters.map((ch) => {
                  const ov = typed.chapterTimings!.find((t) => t.id === ch.id);
                  return ov ? { ...ch, startSec: ov.startSec, endSec: ov.endSec } : ch;
                })
              : baseChapters;

          const totalDuration =
            typed.chapterTimings && typed.chapterTimings.length > 0
              ? Math.max(...resolvedChapters.map((c) => c.endSec))
              : isAiCamp
                ? TOTAL_AI_CAMP_DBS_DURATION_SEC
                : isDicoding
                  ? TOTAL_AI_DICODING_DURATION_SEC
                  : isHallucination
                    ? TOTAL_AI_HALLUCINATION_DURATION_SEC
                    : isStudyModes
                      ? TOTAL_AI_STUDY_MODES_DURATION_SEC
                      : isRtfPrompt
                        ? TOTAL_AI_RTF_PROMPT_DURATION_SEC
                        : isVibeCoding
                          ? TOTAL_AI_VIBE_CODING_DURATION_SEC
                          : isResearchTools
                            ? TOTAL_AI_RESEARCH_TOOLS_DURATION_SEC
                            : isEditorBattle
                              ? TOTAL_EDITOR_BATTLE_DURATION_SEC
                              : isFreeTierRp0
                                ? TOTAL_FREE_TIER_RP0_DURATION_SEC
                                : isGitRescue
                                  ? TOTAL_GIT_RESCUE_DURATION_SEC
                                  : isAiCampS1
                                    ? TOTAL_AI_CAMP_S1_DURATION_SEC
                                    : isGitCommitEp13
                                      ? TOTAL_GIT_COMMIT_EP13_DURATION_SEC
                                      : isAiCampMahasiswa
                                        ? TOTAL_AI_CAMP_MAHASISWA_DURATION_SEC
                                        : TOTAL_PROGRAMMING_DURATION_SEC;

          if (!typed.chapterMode || typed.chapterMode === 'all') {
            return {
              fps: targetFps,
              durationInFrames: Math.round(totalDuration * targetFps),
            };
          }
          const ch = resolvedChapters.find((c) => c.id === typed.chapterMode);
          const spanSec = ch ? ch.endSec - ch.startSec : 8;
          return {
            fps: targetFps,
            durationInFrames: Math.max(30, Math.round(spanSec * targetFps)),
          };
        }}
      />
      <Composition
        id="LokaTechExplainer"
        component={
          LokaComposition as unknown as React.ComponentType<Record<string, unknown>>
        }
        durationInFrames={900}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={defaultProps as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const typed = props as unknown as LokaCompositionProps;
          const targetFps = typed.exportFps === 30 ? 30 : 60;
          const safeBpm = Math.max(60, Math.min(200, typed.bpm || 120));
          const framesPerBeat = (targetFps * 60) / safeBpm;
          const sceneSpan = Math.max(30, Math.round(framesPerBeat * 6));
          return {
            fps: targetFps,
            durationInFrames:
              !typed.sceneMode || typed.sceneMode === 'all'
                ? Math.max(150, sceneSpan * 5)
                : Math.round(4 * targetFps),
          };
        }}
      />
    </>
  );
};
