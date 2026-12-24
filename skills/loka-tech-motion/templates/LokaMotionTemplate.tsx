import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Hook Sinkronisasi Ketukan Musik (Beat-Sync Engine)
 * Mengonversi frame saat ini menjadi detak BPM akurat beserta pre-roll dan pulse.
 */
export function useBeatSync(bpm: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const framesPerBeat = (fps * 60) / bpm;
  const exactBeat = frame / framesPerBeat;
  const beatIndex = Math.floor(exactBeat);
  const beatProgress = exactBeat - beatIndex;

  // Denyut eksponensial cepat setiap kali jatuh di ketukan baru
  const beatPulse = Math.exp(-beatProgress * 6);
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

interface LokaTemplateProps {
  bpm?: number;
  hookTop?: string;
  hookHighlight?: string;
  passPercent?: number;
  terminalCmd?: string;
}

export const LokaMotionTemplate: React.FC<LokaTemplateProps> = ({
  bpm = 120,
  hookTop = 'WEBSITE BIKINAN AI',
  hookHighlight = 'MODERN?',
  passPercent = 55,
  terminalCmd = 'npx modern-web-guidance@latest install',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { framesPerBeat, beatPulse } = useBeatSync(bpm);

  const popScale = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.65 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#091322',
        backgroundImage:
          'radial-gradient(circle at 50% 18%, rgba(56, 189, 248, 0.14), transparent 55%), linear-gradient(to right, rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.06) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        color: '#F8FAFC',
      }}
    >
      {/* Babak 1: Hook Sinkron 4 Beat Pertama */}
      <Sequence from={0} durationInFrames={Math.round(framesPerBeat * 6)}>
        <AbsoluteFill className="flex flex-col items-center justify-center px-12 text-center">
          <p
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: '#38BDF8',
              transform: `scale(${interpolate(popScale, [0, 1], [0.85, 1])})`,
              opacity: popScale,
            }}
          >
            {hookTop}
          </p>
          <h1
            style={{
              fontSize: 124,
              fontWeight: 800,
              color: '#FACC15',
              lineHeight: 1.05,
              transform: `scale(${1 + beatPulse * 0.04})`,
            }}
          >
            {hookHighlight}
          </h1>
        </AbsoluteFill>
      </Sequence>

      {/* Babak 2: Matriks 200 Kotak */}
      <Sequence
        from={Math.round(framesPerBeat * 6)}
        durationInFrames={Math.round(framesPerBeat * 6)}
      >
        <MatrixBeatScene passPercent={passPercent} />
      </Sequence>

      {/* Babak 3: Terminal Typing */}
      <Sequence
        from={Math.round(framesPerBeat * 12)}
        durationInFrames={Math.round(framesPerBeat * 6)}
      >
        <TerminalBeatScene command={terminalCmd} />
      </Sequence>
    </AbsoluteFill>
  );
};

const MatrixBeatScene: React.FC<{ passPercent: number }> = ({ passPercent }) => {
  const frame = useCurrentFrame();
  const filled = Math.min(200, Math.floor(frame * 3.5));
  const currentPct = Math.round((filled / 200) * passPercent);

  return (
    <AbsoluteFill className="flex flex-col items-center justify-center px-10">
      <div className="grid grid-cols-20 gap-1.5 mb-10">
        {Array.from({ length: 200 }).map((_, idx) => {
          const isFilled = idx < filled;
          const isPass = (idx * 7) % 100 < passPercent;
          return (
            <div
              key={idx}
              style={{
                width: 34,
                height: 34,
                borderRadius: 5,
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
          fontSize: 112,
          fontWeight: 800,
          color: '#FACC15',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {currentPct}%
      </div>
    </AbsoluteFill>
  );
};

const TerminalBeatScene: React.FC<{ command: string }> = ({ command }) => {
  const frame = useCurrentFrame();
  const visibleChars = Math.min(command.length, Math.floor(frame * 0.8));

  return (
    <AbsoluteFill className="flex flex-col items-center justify-center px-12">
      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          borderRadius: 24,
          padding: 36,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 30,
        }}
      >
        <div className="flex gap-2 mb-6">
          <span className="w-4 h-4 rounded-full bg-rose-500" />
          <span className="w-4 h-4 rounded-full bg-amber-400" />
          <span className="w-4 h-4 rounded-full bg-emerald-500" />
        </div>
        <div>
          <span style={{ color: '#22C55E' }}>$ </span>
          <span>{command.slice(0, visibleChars)}</span>
          <span style={{ opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0 }}>
            ▌
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
