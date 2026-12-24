import React from 'react';
import { Composition } from 'remotion';
import {
  AiSafeJobsSatireComposition,
  AiSafeJobsSatireProps,
  SATIRE_TOTAL_DURATION_SEC,
} from './AiSafeJobsSatireComposition';
import {
  AI_SAFE_JOBS_CHAPTERS,
  SATIRE_SAFE_JOBS_FPS,
} from '../data/aiSafeJobsSatire';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AiSafeJobsSatire"
      component={
        AiSafeJobsSatireComposition as unknown as React.ComponentType<
          Record<string, unknown>
        >
      }
      durationInFrames={Math.round(SATIRE_TOTAL_DURATION_SEC * SATIRE_SAFE_JOBS_FPS)}
      fps={SATIRE_SAFE_JOBS_FPS}
      width={1080}
      height={1920}
      defaultProps={{
        chapterMode: 'all',
        showDisclaimer: true,
        showSubtitles: true,
        backsoundVolume: 0.14,
        enableSfx: true,
        disclaimerText: 'Simulasi kocak, pelajarannya nyata!',
        outfitStyleOverride: 'auto',
        outfitTopColor: 'original',
        outfitPantsColor: 'original',
      }}
      calculateMetadata={({ props }) => {
        const typed = props as unknown as AiSafeJobsSatireProps;
        const targetFps =
          typed.exportFps === 24 || typed.exportFps === 30 || typed.exportFps === 60
            ? typed.exportFps
            : SATIRE_SAFE_JOBS_FPS;
        if (!typed.chapterMode || typed.chapterMode === 'all') {
          return {
            fps: targetFps,
            durationInFrames: Math.round(SATIRE_TOTAL_DURATION_SEC * targetFps),
          };
        }
        const ch = AI_SAFE_JOBS_CHAPTERS.find((c) => c.id === typed.chapterMode);
        const spanSec = ch ? ch.endSec - ch.startSec : 8;
        return {
          fps: targetFps,
          durationInFrames: Math.max(targetFps, Math.round(spanSec * targetFps)),
        };
      }}
    />
  );
};
