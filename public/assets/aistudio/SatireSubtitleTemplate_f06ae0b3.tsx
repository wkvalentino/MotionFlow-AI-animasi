import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface SatireSubtitleChunk {
  text: string;
  startSec: number;
  endSec: number;
  highlight?: string;
}

export interface SatireOverlayProps {
  /** URL render video 3D (MP4/WebM 1080×1920, 24 FPS) */
  videoSrc?: string;
  /** Teks banner disclaimer satir (muncul di 00:00–00:03) */
  disclaimerText?: string;
  /** Potongan subtitle cepat 2–4 kata */
  subtitles: SatireSubtitleChunk[];
}

export const SatireSubtitleTemplate: React.FC<SatireOverlayProps> = ({
  videoSrc,
  disclaimerText = 'Cerita ini fiktif belaka',
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Banner disclaimer kuning 0.0s – 3.2s
  const showDisclaimer = currentSec <= 3.2;
  const disclaimerOpacity = showDisclaimer
    ? interpolate(currentSec, [0, 0.2, 2.7, 3.2], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  // Cari potongan subtitle aktif
  const activeChunk = subtitles.find(
    (item) => currentSec >= item.startSec && currentSec < item.endSec
  );

  const chunkLocalFrame = activeChunk
    ? Math.max(0, Math.round((currentSec - activeChunk.startSec) * fps))
    : 0;

  const popScale = spring({
    frame: chunkLocalFrame,
    fps,
    config: { damping: 15, stiffness: 260, mass: 0.55 },
    from: 0.9,
    to: 1,
  });

  const renderHighlightedWords = (text: string, highlight?: string) => {
    if (!highlight) return text;
    const parts = text.split(new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return parts.map((part, idx) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={idx} style={{ color: '#FACC15' }}>
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#09111E',
        fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
      }}
    >
      {/* Layer 1: Hasil render animasi 3D clay/toy */}
      {videoSrc ? (
        <OffthreadVideo
          src={videoSrc}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            color: '#94A3B8',
            fontSize: 34,
            fontWeight: 600,
          }}
        >
          Letakkan render 3D (1080×1920, 24 FPS) di prop videoSrc
        </AbsoluteFill>
      )}

      {/* Layer 2: Banner Disclaimer Kuning (Parody Shield) */}
      {showDisclaimer && (
        <div
          style={{
            position: 'absolute',
            top: 190,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: disclaimerOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: '#F59E0B',
              color: '#0F172A',
              fontSize: 30,
              fontWeight: 700,
              padding: '10px 26px',
              borderRadius: 12,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
            }}
          >
            {disclaimerText}
          </div>
        </div>
      )}

      {/* Layer 3: Subtitle Cepat 2–4 Kata Kontras Tinggi */}
      {activeChunk && (
        <div
          style={{
            position: 'absolute',
            bottom: 540,
            left: 64,
            right: 120,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              transform: `scale(${popScale})`,
              backgroundColor: 'rgba(9, 17, 30, 0.68)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: 14,
              padding: '12px 24px',
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.15,
              textAlign: 'center',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.45)',
            }}
          >
            {renderHighlightedWords(activeChunk.text, activeChunk.highlight)}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
