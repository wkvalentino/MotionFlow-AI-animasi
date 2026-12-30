import React from 'react';
import { getRemotionEnvironment, staticFile } from 'remotion';

export type MascotExpression =
  | 'neutral'
  | 'thinking'
  | 'shocked'
  | 'coding'
  | 'thumbsup'
  | 'celebrate'
  | 'galau';

export type MascotAccessory = 'none' | 'detective' | 'puzzle';

interface MascotCubeProps {
  expression: MascotExpression;
  beatPulse?: number;
  breathOffset?: number;
  size?: number;
  frame?: number;
  accessory?: MascotAccessory;
  holdingFactBoard?: boolean;
}

const MASCOT_SPRITES: Record<MascotExpression, string> = {
  neutral: '/assets/mascot-neutral.png',
  thinking: '/assets/mascot-thinking.png',
  shocked: '/assets/mascot-shocked.png',
  coding: '/assets/mascot-coding.png',
  thumbsup: '/assets/mascot-thumbsup.png',
  celebrate: '/assets/mascot-celebrate.png',
  galau: '/assets/mascot-galau.png',
};

function resolveMascotSrc(src: string): string {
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

export const MascotCube: React.FC<MascotCubeProps> = ({
  expression,
  beatPulse = 0,
  breathOffset = 0,
  size = 420,
  frame = 0,
  accessory = 'none',
  holdingFactBoard = false,
}) => {
  const scaleY = 1 + beatPulse * 0.05;
  const scaleX = 1 - beatPulse * 0.02;
  const wavePhase = Math.sin(frame * 0.14);
  const tiltDeg =
    expression === 'thinking'
      ? -2.2 + wavePhase * 1.4
      : expression === 'celebrate'
        ? wavePhase * 2.8 + (beatPulse - 0.25) * 2.2
        : expression === 'shocked'
          ? -1.6 - beatPulse * 1.8
          : expression === 'thumbsup'
            ? 1.5 + beatPulse * 1.2
            : expression === 'coding'
              ? 0.8 + wavePhase * 0.8
              : expression === 'galau'
                ? -1.4 + Math.sin(frame * 0.06) * 0.9
                : wavePhase * 1.1;

  // Sesuaikan baseline sprite agar ke-6 ekspresi menapak rata
  const baselineShiftPct = expression === 'thinking' ? 1.5 : 0;
  const spriteUrl = resolveMascotSrc(MASCOT_SPRITES[expression] || MASCOT_SPRITES.neutral);

  // Koordinat mata (viewBox 360x360) per ekspresi untuk kacamata detektif
  const glassesY = expression === 'coding' ? 128 : expression === 'thinking' ? 120 : 122;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        transform: `translateY(${breathOffset}px) scale(${scaleX}, ${scaleY})`,
        transformOrigin: 'bottom center',
        userSelect: 'none',
      }}
    >
      {/* Bayangan lantai lembut */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <ellipse cx="180" cy="348" rx="96" ry="12" fill="rgba(2, 6, 23, 0.55)" />
      </svg>

      {/* Karakter Chibi Transparan Sesuai Referensi (6 Ekspresi) */}
      <img
        src={spriteUrl}
        alt={`Karakter presenter ekspresi ${expression}`}
        referrerPolicy="no-referrer"
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center bottom',
          transform: `translateY(${baselineShiftPct}%) rotate(${tiltDeg}deg)`,
          transformOrigin: '50% 92%',
          filter:
            expression === 'coding'
              ? 'drop-shadow(0 10px 24px rgba(56, 189, 248, 0.2))'
              : 'drop-shadow(0 10px 20px rgba(2, 6, 23, 0.35))',
        }}
      />

      {/* Lapisan Aksen & Aksesori Ekspresif */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        {expression === 'neutral' && (
          <path
            d={`M298 ${132 + wavePhase * 4 - beatPulse * 5} L301 140 L309 143 L301 146 L298 154 L295 146 L287 143 L295 140 Z`}
            fill="#38BDF8"
          />
        )}

        {expression === 'thinking' && (
          <g transform={`translate(252, ${42 - beatPulse * 7})`}>
            <circle cx="26" cy="26" r="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
            <text
              x="26"
              y="34"
              textAnchor="middle"
              fill="#FACC15"
              fontSize="26"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              ?
            </text>
            <path d="M54 6 L57 -2 L60 6 L68 9 L60 12 L57 20 L54 12 L46 9 Z" fill="#FACC15" />
          </g>
        )}

        {expression === 'shocked' && (
          <g transform={`translate(258, ${50 - beatPulse * 8})`}>
            <text
              x="0"
              y="28"
              fill="#F43F5E"
              fontSize="40"
              fontWeight="900"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              !!
            </text>
            <path d="M-212 10 L-198 -6 L-204 12 L-190 14 L-208 32 L-202 15 Z" fill="#FACC15" />
          </g>
        )}

        {expression === 'coding' && (
          <g transform={`translate(274, ${192 - beatPulse * 6})`}>
            <rect x="0" y="0" width="46" height="28" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
            <text
              x="23"
              y="19"
              textAnchor="middle"
              fill="#38BDF8"
              fontSize="14"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              AI
            </text>
          </g>
        )}

        {expression === 'thumbsup' && (
          <g transform={`translate(56, ${138 - beatPulse * 9})`}>
            <path d="M14 0 L17 9 L26 12 L17 15 L14 24 L11 15 L2 12 L11 9 Z" fill="#22C55E" />
          </g>
        )}

        {expression === 'celebrate' && (
          <g transform={`translate(0, ${-beatPulse * 9})`}>
            <path d="M34 62 L39 50 L44 62 L56 67 L44 72 L39 84 L34 72 L22 67 Z" fill="#FACC15" />
            <path d="M312 58 L316 48 L320 58 L330 62 L320 66 L316 76 L312 66 L302 62 Z" fill="#38BDF8" />
            <circle cx="96" cy="40" r="5.5" fill="#22C55E" />
            <circle cx="268" cy="36" r="5.5" fill="#FACC15" />
            <circle cx="182" cy="18" r="5" fill="#F43F5E" />
          </g>
        )}

        {/* Kacamata Detektif Opsional */}
        {accessory === 'detective' && (
          <g transform={`rotate(${tiltDeg} 180 330)`}>
            <circle
              cx="148"
              cy={glassesY}
              r="26"
              fill="rgba(56, 189, 248, 0.14)"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <circle
              cx="216"
              cy={glassesY}
              r="26"
              fill="rgba(56, 189, 248, 0.14)"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <path
              d={`M174 ${glassesY} Q182 ${glassesY - 6} 190 ${glassesY}`}
              stroke="#FACC15"
              strokeWidth="3.8"
              fill="none"
            />
            <path
              d={`M136 ${glassesY - 12} L148 ${glassesY - 16}`}
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d={`M204 ${glassesY - 12} L216 ${glassesY - 16}`}
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>
        )}

        {/* Mode Mesin Puzzle di Kepala Maskot */}
        {accessory === 'puzzle' && (
          <g transform={`rotate(${tiltDeg} 180 330)`}>
            <line x1="184" y1="30" x2="184" y2="8" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="184" cy="4" r={7 + beatPulse * 2} fill="#FACC15" stroke="#38BDF8" strokeWidth="2.4" />
          </g>
        )}

        {/* Papan Jawaban "Fakta Ngawur" yang Dipegang Maskot */}
        {holdingFactBoard && (
          <g transform={`translate(-8, ${188 - beatPulse * 5}) rotate(-5)`}>
            <rect
              x="0"
              y="0"
              width="160"
              height="96"
              rx="14"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="3.2"
            />
            <rect x="10" y="10" width="140" height="24" rx="6" fill="#22C55E" />
            <text
              x="80"
              y="26"
              textAnchor="middle"
              fill="#052E16"
              fontSize="13.5"
              fontWeight="900"
              fontFamily="JetBrains Mono, monospace"
            >
              100% FAKTA VALID!
            </text>
            <text
              x="80"
              y="55"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="13"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              “Eiffel dibangun”
            </text>
            <text
              x="80"
              y="74"
              textAnchor="middle"
              fill="#FACC15"
              fontSize="13"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              tahun 1998! 😉
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
