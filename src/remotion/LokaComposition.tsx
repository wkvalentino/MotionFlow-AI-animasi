import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  getRemotionEnvironment,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MascotCube, MascotExpression } from './MascotCube';

export function resolveMediaSrc(src: string): string {
  if (!src) return src;
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('blob:') ||
    src.startsWith('data:')
  ) {
    return src;
  }
  const clean = src.replace(/^\/+/, '');
  const env = getRemotionEnvironment();
  if ((env.isRendering || env.isStudio) && !clean.startsWith('public/')) {
    return staticFile(clean);
  }
  return src;
}

export type PreviewSceneMode = 'all' | 'hook' | 'matrix' | 'terminal' | 'barchart' | 'cta';

export type LokaCompositionProps = {
  bpm: number;
  sceneMode: PreviewSceneMode;
  hookTopText: string;
  hookMainText: string;
  hookAccentWord: string;
  passPercent: number;
  afterPercent: number;
  terminalCommand: string;
  ctaHandle: string;
  mascotExpressionOverride: MascotExpression | 'auto';
  showBeatHud: boolean;
  uploadedDubbingUrl?: string;
  dubbingVolume?: number;
  backsoundUrl?: string | null;
  backsoundVolume?: number;
  enableSfx?: boolean;
  exportFps?: number;
};

export function useBeatSync(bpm: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const safeBpm = Math.max(60, Math.min(200, bpm));
  const framesPerBeat = (fps * 60) / safeBpm;
  const exactBeat = frame / framesPerBeat;
  const beatIndex = Math.floor(exactBeat);
  const beatProgress = exactBeat - beatIndex;
  const beatPulse = Math.exp(-beatProgress * 6.5);
  const isDownbeat = beatIndex % 4 === 0;

  return {
    frame,
    fps,
    framesPerBeat,
    beatIndex,
    beatProgress,
    beatPulse,
    isDownbeat,
  };
}

export const LokaComposition: React.FC<LokaCompositionProps> = ({
  bpm,
  sceneMode,
  hookTopText,
  hookMainText,
  hookAccentWord,
  passPercent,
  afterPercent,
  terminalCommand,
  ctaHandle,
  mascotExpressionOverride,
  showBeatHud,
  uploadedDubbingUrl,
  dubbingVolume = 1,
  backsoundUrl,
  backsoundVolume = 0.26,
  enableSfx = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { framesPerBeat, beatIndex, beatPulse, isDownbeat } = useBeatSync(bpm);

  const breathOffset = Math.sin((frame / fps) * 5.4) * 7;

  // Hitung durasi tiap babak berdasarkan 6 beat (atau total frame jika mode tunggal)
  const sceneSpan = Math.max(60, Math.round(framesPerBeat * 6));

  const getAutoExpression = (): MascotExpression => {
    if (mascotExpressionOverride !== 'auto') return mascotExpressionOverride;
    if (sceneMode === 'hook') return 'thinking';
    if (sceneMode === 'matrix') return 'shocked';
    if (sceneMode === 'terminal') return 'coding';
    if (sceneMode === 'barchart') return 'celebrate';
    if (sceneMode === 'cta') return 'thumbsup';

    const idx = Math.floor(frame / sceneSpan);
    if (idx === 0) return 'thinking';
    if (idx === 1) return 'shocked';
    if (idx === 2) return 'coding';
    if (idx === 3) return 'celebrate';
    return 'thumbsup';
  };

  const activeExpression = getAutoExpression();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#091322',
        backgroundImage: `radial-gradient(circle at 50% 18%, rgba(56, 189, 248, ${0.12 + beatPulse * 0.08}), transparent 55%), linear-gradient(to right, rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.06) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        color: '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      {/* Indikator Ketukan HUD opsional untuk verifikasi sinkronisasi */}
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
            BPM {bpm} · BEAT {(beatIndex % 4) + 1}/4 {isDownbeat ? '[DOWNBEAT]' : ''}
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

      {backsoundUrl && (
        <Audio
          src={resolveMediaSrc(backsoundUrl)}
          loop
          volume={(f) => {
            const base = Math.max(0, Math.min(0.8, backsoundVolume));
            const sec = f / fps;
            const totalSec = durationInFrames / fps;
            const fadeIn = interpolate(sec, [0, 0.3], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const fadeOut = interpolate(
              sec,
              [Math.max(0, totalSec - 0.8), totalSec],
              [1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return base * fadeIn * fadeOut;
          }}
        />
      )}

      {enableSfx &&
        (sceneMode === 'all' ? (
          [0, 1, 2, 3, 4].map((idx) => (
            <Sequence
              key={`loka-sfx-${idx}`}
              from={idx * sceneSpan}
              durationInFrames={30}
            >
              <Audio
                src={resolveMediaSrc('/assets/sfx-whoosh-pop.mp3')}
                volume={idx === 0 ? 0.24 : 0.34}
              />
            </Sequence>
          ))
        ) : (
          <Sequence from={0} durationInFrames={30}>
            <Audio src={resolveMediaSrc('/assets/sfx-whoosh-pop.mp3')} volume={0.28} />
          </Sequence>
        ))}

      {uploadedDubbingUrl && (
        <Audio src={resolveMediaSrc(uploadedDubbingUrl)} volume={dubbingVolume} />
      )}

      {/* Konten Adegan */}
      {sceneMode === 'all' ? (
        <>
          <Sequence from={0} durationInFrames={sceneSpan}>
            <HookScene
              topText={hookTopText}
              mainText={hookMainText}
              accentWord={hookAccentWord}
              beatPulse={beatPulse}
            />
          </Sequence>
          <Sequence from={sceneSpan} durationInFrames={sceneSpan}>
            <MatrixScene passPercent={passPercent} beatPulse={beatPulse} />
          </Sequence>
          <Sequence from={sceneSpan * 2} durationInFrames={sceneSpan}>
            <TerminalScene command={terminalCommand} beatPulse={beatPulse} />
          </Sequence>
          <Sequence from={sceneSpan * 3} durationInFrames={sceneSpan}>
            <BarChartScene
              beforePercent={passPercent}
              afterPercent={afterPercent}
              beatPulse={beatPulse}
            />
          </Sequence>
          <Sequence from={sceneSpan * 4} durationInFrames={Math.max(60, durationInFrames - sceneSpan * 4)}>
            <CtaScene handle={ctaHandle} beatPulse={beatPulse} />
          </Sequence>
        </>
      ) : sceneMode === 'hook' ? (
        <HookScene
          topText={hookTopText}
          mainText={hookMainText}
          accentWord={hookAccentWord}
          beatPulse={beatPulse}
        />
      ) : sceneMode === 'matrix' ? (
        <MatrixScene passPercent={passPercent} beatPulse={beatPulse} />
      ) : sceneMode === 'terminal' ? (
        <TerminalScene command={terminalCommand} beatPulse={beatPulse} />
      ) : sceneMode === 'barchart' ? (
        <BarChartScene
          beforePercent={passPercent}
          afterPercent={afterPercent}
          beatPulse={beatPulse}
        />
      ) : (
        <CtaScene handle={ctaHandle} beatPulse={beatPulse} />
      )}

      {/* Maskot Chibi Foreground di Zona Aman Bawah */}
      <div
        style={{
          position: 'absolute',
          bottom: 42,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <MascotCube
          expression={activeExpression}
          beatPulse={beatPulse}
          breathOffset={breathOffset}
          size={440}
        />
      </div>

      {/* Garis Halus Progress Timeline di Bawah */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 8,
          width: `${Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100)}%`,
          backgroundColor: '#38BDF8',
          zIndex: 40,
        }}
      />
    </AbsoluteFill>
  );
};

const HookScene: React.FC<{
  topText: string;
  mainText: string;
  accentWord: string;
  beatPulse: number;
}> = ({ topText, mainText, accentWord, beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.7 },
  });

  const textSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '220px 64px 520px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: '0.04em',
          color: '#38BDF8',
          marginBottom: 42,
          opacity: cardSpring,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [24, 0])}px)`,
        }}
      >
        {topText}
      </div>

      {/* Dua Ikon Kartu Mengambang Miring ±6 deg */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          marginBottom: 56,
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.75, 1])})`,
          opacity: cardSpring,
        }}
      >
        <div
          style={{
            width: 196,
            height: 196,
            borderRadius: 34,
            backgroundColor: '#F5EDE4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${-6 + beatPulse * 1.5}deg)`,
            boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
            color: '#EA580C',
            fontWeight: 800,
            fontSize: 46,
          }}
        >
          AI-1
        </div>
        <span style={{ fontSize: 56, fontWeight: 700, color: '#F97316' }}>/</span>
        <div
          style={{
            width: 196,
            height: 196,
            borderRadius: 34,
            backgroundColor: '#F8FAFC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${6 - beatPulse * 1.5}deg)`,
            boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
            color: '#0F172A',
            fontWeight: 800,
            fontSize: 46,
          }}
        >
          CODE
        </div>
      </div>

      <div
        style={{
          fontSize: 82,
          fontWeight: 800,
          lineHeight: 1.06,
          opacity: textSpring,
          transform: `scale(${interpolate(textSpring, [0, 1], [0.85, 1])})`,
        }}
      >
        {mainText}
      </div>
      <div
        style={{
          fontSize: 122,
          fontWeight: 800,
          lineHeight: 1.02,
          color: '#FACC15',
          transform: `scale(${1 + beatPulse * 0.05})`,
          textShadow: '0 12px 36px rgba(250, 204, 21, 0.25)',
        }}
      >
        {accentWord}
      </div>
    </AbsoluteFill>
  );
};

const MatrixScene: React.FC<{ passPercent: number; beatPulse: number }> = ({
  passPercent,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const filledCount = Math.min(200, Math.floor((frame / fps) * 204));
  const currentPercent = Math.round((filledCount / 200) * passPercent);

  return (
    <AbsoluteFill
      style={{
        padding: '200px 64px 520px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 46, fontWeight: 800, marginBottom: 14, opacity: enter }}>
        TANPA <span style={{ color: '#F43F5E' }}>PANDUAN</span>
      </div>
      <div style={{ fontSize: 42, fontWeight: 700, marginBottom: 42, opacity: enter }}>
        AI CODING CUMA LULUS
      </div>

      {/* Matriks 20 x 10 = 200 Kotak */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(20, 36px)',
          gap: 8,
          marginBottom: 44,
          transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        }}
      >
        {Array.from({ length: 200 }).map((_, idx) => {
          const isFilled = idx < filledCount;
          const isPass = (idx * 7) % 100 < passPercent;
          return (
            <div
              key={idx}
              style={{
                width: 36,
                height: 36,
                borderRadius: 6,
                backgroundColor: !isFilled
                  ? '#1E293B'
                  : isPass
                    ? '#22C55E'
                    : '#F43F5E',
              }}
            />
          );
        })}
      </div>

      <div
        style={{
          fontSize: 128,
          fontWeight: 800,
          color: '#FACC15',
          fontVariantNumeric: 'tabular-nums',
          lineHeight: 1,
          transform: `scale(${1 + beatPulse * 0.04})`,
        }}
      >
        {currentPercent}%
      </div>
      <div
        style={{
          display: 'flex',
          gap: 36,
          marginTop: 22,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        <span style={{ color: '#22C55E' }}>■ LULUS</span>
        <span style={{ color: '#F43F5E' }}>■ GAGAL</span>
      </div>
    </AbsoluteFill>
  );
};

const TerminalScene: React.FC<{ command: string; beatPulse: number }> = ({
  command,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const typedChars = Math.min(
    command.length,
    Math.floor(Math.max(0, frame / fps - 0.2) * 45)
  );
  const doneTyping = typedChars >= command.length;
  const cursorVisible = Math.floor((frame / fps) * 4.3) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        padding: '220px 64px 520px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          fontSize: 64,
          fontWeight: 800,
          color: '#38BDF8',
          marginBottom: 48,
          transform: `scale(${1 + beatPulse * 0.03})`,
        }}
      >
        JALANIN
      </div>

      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: '2px solid rgba(148, 163, 184, 0.25)',
          borderRadius: 28,
          overflow: 'hidden',
          boxShadow: '0 28px 60px rgba(0,0,0,0.55)',
          transform: `scale(${interpolate(cardIn, [0, 1], [0.88, 1])})`,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '22px 28px',
            borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
            backgroundColor: '#0F172A',
          }}
        >
          <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: '#EF4444' }} />
          <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: '#F59E0B' }} />
          <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: '#22C55E' }} />
          <span
            style={{
              marginLeft: 14,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              color: '#94A3B8',
            }}
          >
            TERMINAL · projek-lo
          </span>
        </div>

        <div
          style={{
            padding: '44px 36px',
            minHeight: 280,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 30,
            lineHeight: 1.6,
          }}
        >
          <div>
            <span style={{ color: '#22C55E' }}>$ </span>
            <span style={{ color: '#F8FAFC' }}>{command.slice(0, typedChars)}</span>
            {!doneTyping && (
              <span style={{ color: '#38BDF8', opacity: cursorVisible ? 1 : 0 }}>▌</span>
            )}
          </div>
          {doneTyping && (
            <div style={{ marginTop: 26, color: '#22C55E', fontWeight: 700 }}>
              ✓ skills terpasang & siap dipakai
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BarChartScene: React.FC<{
  beforePercent: number;
  afterPercent: number;
  beatPulse: number;
}> = ({ beforePercent, afterPercent, beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barGrow = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.9 },
  });

  const leftVal = Math.round(beforePercent * barGrow);
  const rightVal = Math.round(afterPercent * barGrow);
  const delta = afterPercent - beforePercent;

  return (
    <AbsoluteFill
      style={{
        padding: '200px 64px 520px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 64, fontWeight: 800, color: '#FACC15', marginBottom: 10 }}>
        HASILNYA
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, marginBottom: 70 }}>
        TINGKAT LULUS <span style={{ color: '#38BDF8' }}>NAIK</span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 64,
          height: 520,
          width: '100%',
          borderBottom: '3px solid rgba(148, 163, 184, 0.35)',
          paddingBottom: 24,
          position: 'relative',
        }}
      >
        {/* Kolom Kiri */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: '#F43F5E',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {leftVal}%
          </div>
          <div
            style={{
              width: 220,
              height: Math.max(20, (leftVal / 100) * 400),
              borderRadius: '20px 20px 0 0',
              background: 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)',
            }}
          />
        </div>

        {/* Delta Tengah */}
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            color: '#22C55E',
            alignSelf: 'center',
            transform: `scale(${1 + beatPulse * 0.07})`,
            opacity: barGrow,
          }}
        >
          +{delta}
        </div>

        {/* Kolom Kanan */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: '#22C55E',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {rightVal}%
          </div>
          <div
            style={{
              width: 220,
              height: Math.max(20, (rightVal / 100) * 420),
              borderRadius: '20px 20px 0 0',
              background: 'linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)',
              boxShadow: '0 0 42px rgba(34, 197, 94, 0.28)',
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          width: '80%',
          marginTop: 22,
          fontSize: 24,
          fontWeight: 700,
          color: '#CBD5E1',
        }}
      >
        <span>TANPA PANDUAN</span>
        <span>DENGAN PANDUAN</span>
      </div>
    </AbsoluteFill>
  );
};

const CtaScene: React.FC<{ handle: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '220px 64px 520px 64px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: 999,
          backgroundColor: '#F8FAFC',
          color: '#091322',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 44,
          fontWeight: 800,
          marginBottom: 42,
          transform: `scale(${pop})`,
        }}
      >
        MF
      </div>

      <div
        style={{
          fontSize: 130,
          fontWeight: 800,
          letterSpacing: '0.02em',
          marginBottom: 24,
          transform: `scale(${1 + beatPulse * 0.05})`,
        }}
      >
        FOLLOW
      </div>

      <div
        style={{
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.3,
          marginBottom: 42,
        }}
      >
        BIAR <span style={{ color: '#38BDF8' }}>NGODING</span> PAKE AI LU
        <br />
        NGGAK <span style={{ color: '#FACC15' }}>KETINGGALAN JAMAN</span>
      </div>

      <div
        style={{
          padding: '16px 36px',
          borderRadius: 18,
          backgroundColor: '#1E293B',
          border: '2px solid rgba(148, 163, 184, 0.35)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {handle}
      </div>
    </AbsoluteFill>
  );
};
