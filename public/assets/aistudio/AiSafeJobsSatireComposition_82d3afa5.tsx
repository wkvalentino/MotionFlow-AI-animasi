import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AI_SAFE_JOBS_CHAPTERS,
  SATIRE_SAFE_JOBS_BACKSOUND,
  SATIRE_SAFE_JOBS_TOTAL_SEC,
} from '../data/aiSafeJobsSatire';
import { resolveMediaSrc } from './mediaSrc';
import { HtmlReferenceFilm } from './HtmlReferenceFilm';
import { OutfitStyleOverride } from '../data/characterAssets';

export type AiSafeJobsSatireProps = {
  chapterMode?: 'all' | 'ch01' | 'ch02' | 'ch03' | 'ch04' | 'ch05' | 'ch06';
  showDisclaimer?: boolean;
  showSubtitles?: boolean;
  backsoundVolume?: number;
  enableSfx?: boolean;
  disclaimerText?: string;
  exportFps?: number;
  outfitStyleOverride?: OutfitStyleOverride;
  outfitTopColor?: string;
  outfitPantsColor?: string;
};

export const AiSafeJobsSatireComposition: React.FC<AiSafeJobsSatireProps> = ({
  chapterMode = 'all',
  showDisclaimer = true,
  showSubtitles = true,
  backsoundVolume = 0.14,
  enableSfx = true,
  disclaimerText = 'Simulasi kocak, pelajarannya nyata!',
  outfitStyleOverride = 'auto',
  outfitTopColor = 'original',
  outfitPantsColor = 'original',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chaptersToRender =
    chapterMode === 'all'
      ? AI_SAFE_JOBS_CHAPTERS
      : AI_SAFE_JOBS_CHAPTERS.filter((c) => c.id === chapterMode);

  const chapterOffsetSec =
    chapterMode === 'all' ? 0 : chaptersToRender[0]?.startSec ?? 0;
  const rawGlobalSec = Math.max(0, chapterOffsetSec + frame / fps);
  const globalSec = Math.min(SATIRE_SAFE_JOBS_TOTAL_SEC, rawGlobalSec);

  // Sync subtitles word-for-word with the real Indonesian voice-over MP3 tracks
  const activeChapter =
    chaptersToRender.find(
      (c) => rawGlobalSec >= c.startSec && rawGlobalSec < c.endSec
    ) ?? chaptersToRender[chaptersToRender.length - 1];
  const localSec = Math.max(0, rawGlobalSec - activeChapter.startSec);
  const activeSub = activeChapter.subtitles.find(
    (s) => localSec >= s.startSec && localSec < s.endSec
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#111111' }}>
      {/* Exact 1:1 Video Port from the Attached HTML File with VO-synced subtitles */}
      <HtmlReferenceFilm
        t={globalSec}
        showDisclaimer={showDisclaimer}
        showSubtitles={showSubtitles}
        disclaimerText={disclaimerText}
        subtitleText={activeSub?.text ?? ''}
        subtitleHighlight={activeSub?.highlight}
        outfitStyleOverride={outfitStyleOverride}
        topColor={outfitTopColor}
        pantsColor={outfitPantsColor}
      />

      {/* Background Music Loop */}
      {backsoundVolume > 0 && (
        <Audio
          src={resolveMediaSrc(SATIRE_SAFE_JOBS_BACKSOUND)}
          volume={backsoundVolume}
          loop
        />
      )}

      {/* Synced Indonesian Voice-Over Tracks & SFX Cues */}
      {chaptersToRender.map((chapter) => {
        const fromFrame =
          chapterMode === 'all' ? Math.round(chapter.startSec * fps) : 0;
        const durationInFrames = Math.max(
          12,
          Math.round((chapter.endSec - chapter.startSec) * fps)
        );
        return (
          <Sequence
            key={chapter.id}
            from={fromFrame}
            durationInFrames={durationInFrames}
            name={`${chapter.index}_${chapter.label}`}
          >
            <Audio src={resolveMediaSrc(chapter.audioSrc)} volume={1.0} />
            {enableSfx &&
              chapter.sfxCues.map((cue, idx) => (
                <Sequence
                  key={`${chapter.id}-sfx-${idx}`}
                  from={Math.max(0, Math.round(cue.sec * fps))}
                  durationInFrames={Math.round(1.5 * fps)}
                >
                  <Audio src={resolveMediaSrc(cue.src)} volume={cue.volume} />
                </Sequence>
              ))}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const SATIRE_TOTAL_DURATION_SEC = SATIRE_SAFE_JOBS_TOTAL_SEC;
