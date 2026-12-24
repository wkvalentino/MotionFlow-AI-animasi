import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import {
  CursorLogo,
  PrdDocLogo,
} from './ToolLogos';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #7 (Standalone):
 * 4 Langkah Wajib Sebelum Vibe Coding Supaya Bebas Error & Misfungsi
 * Area aman visual: padding top 130px, bottom 500px (ruang Maskot & Takarir)
 * ------------------------------------------------------------------ */

const PRE_VIBE_STEPS = [
  { key: '01', label: 'ALUR', sub: 'User Flow', color: '#38BDF8' },
  { key: '02', label: 'BATASAN', sub: 'Data & Edge', color: '#F59E0B' },
  { key: '03', label: 'PRD.md', sub: 'Cetak Biru', color: '#34D399' },
  { key: '04', label: '1 FITUR', sub: 'Chat & Tes', color: '#A78BFA' },
] as const;

const PreVibeProgressBar: React.FC<{
  activeIndex: number; // 0..3
  beatPulse: number;
}> = ({ activeIndex, beatPulse }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 10,
        width: '100%',
        maxWidth: 940,
        marginBottom: 22,
        padding: 10,
        borderRadius: 20,
        backgroundColor: 'rgba(15, 23, 42, 0.94)',
        border: '1.5px solid rgba(148, 163, 184, 0.24)',
        boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
      }}
    >
      {PRE_VIBE_STEPS.map((item, idx) => {
        const isLit = idx === activeIndex;
        const isDone = idx < activeIndex;
        return (
          <div
            key={item.key}
            style={{
              padding: '10px 10px',
              borderRadius: 14,
              backgroundColor: isLit
                ? `${item.color}24`
                : isDone
                  ? 'rgba(52, 211, 153, 0.12)'
                  : 'rgba(9, 17, 30, 0.78)',
              border: `2px solid ${
                isLit
                  ? item.color
                  : isDone
                    ? 'rgba(52, 211, 153, 0.45)'
                    : 'rgba(148,163,184,0.14)'
              }`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              transform: `scale(${isLit ? 1 + beatPulse * 0.035 : 0.97})`,
              boxShadow: isLit ? `0 0 22px ${item.color}40` : 'none',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                backgroundColor: isLit
                  ? item.color
                  : isDone
                    ? '#34D399'
                    : 'rgba(30, 41, 59, 0.9)',
                color: isLit || isDone ? '#091322' : '#64748B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 18,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              {isDone ? '✓' : item.key}
            </div>
            <div style={{ textAlign: 'left', minWidth: 0 }}>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 18,
                  fontWeight: 900,
                  lineHeight: 1.05,
                  color: isLit ? item.color : isDone ? '#34D399' : '#64748B',
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: isLit ? '#F8FAFC' : '#64748B',
                  marginTop: 2,
                }}
              >
                {item.sub}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- BABAK 01: HOOK — KAMU TAU NGGAK VIBE CODING? + PENJELASAN + JEBAKAN (6.00s) ---------- */
export const VibeSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const isQuestionPhase = sec < 1.75;
  const showAiOutput = sec >= 3.55;
  const showCaution = sec >= 4.9;

  const qPop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.56 },
  });
  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.5 },
  });
  const explainPop = spring({
    frame: Math.max(0, frame - Math.round(1.75 * fps)),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.58 },
  });
  const aiPop = spring({
    frame: Math.max(0, frame - Math.round(3.55 * fps)),
    fps,
    config: { damping: 10, stiffness: 290, mass: 0.54 },
  });
  const cautionPop = spring({
    frame: Math.max(0, frame - Math.round(4.9 * fps)),
    fps,
    config: { damping: 9, stiffness: 310, mass: 0.54 },
  });

  const humanPrompt = 'Buatin app kasir buat toko kopiku!';
  const typedLen = Math.min(
    humanPrompt.length,
    Math.floor(
      interpolate(sec, [1.85, 3.25], [0, humanPrompt.length], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );

  const arrowDraw = interpolate(sec, [3.2, 3.6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const codeLine1 = 'const total = items.reduce((s,i) => s + i.harga, 0);';
  const codeLine2 = 'function bayar() { cetakStruk(); updateStok(); }';
  const codeProgress = interpolate(sec, [3.6, 4.7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shakeX =
    sec >= 4.9 && sec < 5.25 ? Math.sin(sec * 76) * 9 : 0;
  const flashOpacity =
    sec >= 1.72 && sec < 1.94
      ? interpolate(sec, [1.72, 1.94], [0.2, 0], { extrapolateRight: 'clamp' })
      : sec >= 4.9 && sec < 5.18
        ? interpolate(sec, [4.9, 5.18], [0.24, 0], { extrapolateRight: 'clamp' })
        : 0;

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translateX(${shakeX}px)`,
      }}
    >
      {flashOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: showCaution ? '#F43F5E' : '#38BDF8',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      {isQuestionPhase ? (
        /* FASE 1: PERTANYAAN PEMBUKA (0.00s - 1.75s) */
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            borderRadius: 34,
            overflow: 'hidden',
            border: '3px solid #38BDF8',
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            boxShadow: '0 28px 70px rgba(56, 189, 248, 0.28)',
            transform: `scale(${interpolate(qPop, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            style={{
              padding: '22px 34px',
              background: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 100%)',
              borderBottom: '2px solid rgba(255,255,255,0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 900,
                color: '#E0F2FE',
                letterSpacing: '0.06em',
              }}
            >
              ❓ TANYA DULU NIH
            </span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 10,
                backgroundColor: '#FACC15',
                color: '#091322',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              QUICK CHECK
            </span>
          </div>

          <div
            style={{
              padding: '58px 40px',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: '#CBD5E1',
                marginBottom: 14,
              }}
            >
              Kamu tau nggak sih...
            </div>
            <div
              style={{
                display: 'inline-block',
                padding: '18px 34px',
                borderRadius: 26,
                backgroundColor: 'rgba(250, 204, 21, 0.14)',
                border: '3.5px solid #FACC15',
                boxShadow: '0 0 42px rgba(250, 204, 21, 0.3)',
                transform: `rotate(-1.5deg) scale(${interpolate(badgePop, [0, 1], [0.76, 1]) * (1 + beatPulse * 0.04)})`,
              }}
            >
              <span
                style={{
                  fontSize: 78,
                  fontWeight: 900,
                  lineHeight: 1,
                  color: '#FACC15',
                  letterSpacing: '0.01em',
                }}
              >
                VIBE CODING?
              </span>
            </div>
            <div
              style={{
                marginTop: 34,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 999,
                backgroundColor: 'rgba(56, 189, 248, 0.16)',
                border: '1.5px solid rgba(56, 189, 248, 0.45)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 21,
                fontWeight: 800,
                color: '#BAE6FD',
              }}
            >
              <span>Bukan sekadar ngetik kode biasa</span>
              <span>→</span>
            </div>
          </div>
        </div>
      ) : (
        /* FASE 2 & 3: PENJELASAN VISUAL (1.75s - 4.90s) + JEBAKAN BRIDGE (4.90s - 6.00s) */
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 940,
            borderRadius: 32,
            overflow: 'hidden',
            border: `3px solid ${showCaution ? '#F43F5E' : '#34D399'}`,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            boxShadow: showCaution
              ? '0 26px 66px rgba(244, 63, 94, 0.34)'
              : '0 26px 66px rgba(52, 211, 153, 0.24)',
            transform: `scale(${interpolate(explainPop, [0, 1], [0.92, 1])})`,
          }}
        >
          {/* Header Definisi */}
          <div
            style={{
              padding: '20px 32px',
              background: showCaution
                ? 'linear-gradient(135deg, #9F1239 0%, #E11D48 100%)'
                : 'linear-gradient(135deg, #065F46 0%, #059669 100%)',
              borderBottom: '2px solid rgba(255,255,255,0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 19,
                  fontWeight: 900,
                  color: showCaution ? '#FFE4E6' : '#D1FAE5',
                  letterSpacing: '0.07em',
                }}
              >
                {showCaution ? '⚠ TAPI TUNGGU DULU...' : '💡 DEFINISI SIMPEL VIBE CODING'}
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#FFFFFF', marginTop: 2 }}>
                {showCaution
                  ? 'Hati-hati ada jebakannya!'
                  : 'Cerita Pakai Bahasa Sehari-hari → Jadi App!'}
              </div>
            </div>
            <div
              style={{
                padding: '8px 16px',
                borderRadius: 12,
                backgroundColor: 'rgba(9, 17, 30, 0.55)',
                border: '1.5px solid rgba(255,255,255,0.35)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 18,
                fontWeight: 900,
                color: '#FACC15',
              }}
            >
              {showCaution ? 'WASPADA' : 'NO SYNTAX'}
            </div>
          </div>

          {/* Body Visual: Human Prompt -> Arrow -> AI Code + Mini App UI */}
          <div
            style={{
              padding: '26px 32px 28px 32px',
              backgroundColor: '#09111E',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {/* 1. Bubble Bahasa Sehari-hari */}
            <div
              style={{
                padding: '18px 24px',
                borderRadius: 22,
                backgroundColor: 'rgba(56, 189, 248, 0.14)',
                border: '2.5px solid #38BDF8',
                opacity: showCaution ? 0.55 : 1,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 18,
                    fontWeight: 900,
                    color: '#38BDF8',
                  }}
                >
                  💬 KAMU (BAHASA SEHARI-HARI)
                </span>
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 16,
                    fontWeight: 800,
                    color: '#BAE6FD',
                  }}
                >
                  0% Hafal Sintaks
                </span>
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  color: '#F8FAFC',
                  minHeight: 42,
                }}
              >
                &ldquo;{humanPrompt.slice(0, typedLen)}
                <span
                  style={{
                    color: '#FACC15',
                    opacity: Math.floor(sec * 5) % 2 === 0 ? 1 : 0,
                  }}
                >
                  |
                </span>
                &rdquo;
              </div>
            </div>

            {/* Panah Mengalir */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                height: 36,
                opacity: arrowDraw,
              }}
            >
              <div
                style={{
                  padding: '4px 18px',
                  borderRadius: 999,
                  backgroundColor: '#FACC15',
                  color: '#091322',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 17,
                  fontWeight: 900,
                  transform: `scale(${0.85 + arrowDraw * 0.15})`,
                }}
              >
                ↓ AI LANGSUNG NULIS KODENYA ↓
              </div>
            </div>

            {/* 2. Split: AI Code Engine + Mini UI Kasir Jadi */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.25fr 0.75fr',
                gap: 16,
                transform: `scale(${showAiOutput ? interpolate(aiPop, [0, 1], [0.9, 1]) : 0.95})`,
                opacity: showAiOutput ? (showCaution ? 0.5 : 1) : 0.25,
              }}
            >
              {/* AI Code Editor */}
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: 20,
                  backgroundColor: '#0F172A',
                  border: '2px solid #A78BFA',
                  boxShadow: showAiOutput ? '0 14px 34px rgba(167,139,250,0.22)' : 'none',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <CursorLogo size={28} />
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 18,
                      fontWeight: 900,
                      color: '#C4B5FD',
                    }}
                  >
                    AI MENULIS KODE...
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 19,
                    lineHeight: 1.55,
                    color: '#E2E8F0',
                  }}
                >
                  <div style={{ color: '#38BDF8', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                    {codeLine1.slice(0, Math.floor(codeLine1.length * codeProgress))}
                  </div>
                  <div style={{ color: '#34D399', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                    {codeLine2.slice(0, Math.floor(codeLine2.length * codeProgress))}
                  </div>
                </div>
              </div>

              {/* Mini Preview UI Jadi */}
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(52, 211, 153, 0.14)',
                  border: '2.5px solid #34D399',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 17,
                    fontWeight: 900,
                    color: '#34D399',
                  }}
                >
                  APP KASIR JADI ✓
                </div>
                <div style={{ fontSize: 21, fontWeight: 800, color: '#F8FAFC', margin: '8px 0' }}>
                  Kopi ×2 · Rp 36rb
                </div>
                <div
                  style={{
                    padding: '8px 12px',
                    borderRadius: 10,
                    backgroundColor: '#34D399',
                    color: '#052E16',
                    textAlign: 'center',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 17,
                    fontWeight: 900,
                  }}
                >
                  BAYAR
                </div>
              </div>
            </div>

            {/* 3. Caution Bridge Banner ke Babak 02 (Jebakan!) */}
            {showCaution && (
              <div
                style={{
                  marginTop: 4,
                  padding: '18px 24px',
                  borderRadius: 18,
                  backgroundColor: '#E11D48',
                  border: '3px solid #FACC15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 16px 38px rgba(225, 29, 72, 0.6)',
                  transform: `scale(${interpolate(cautionPop, [0, 1], [0.88, 1]) * (1 + beatPulse * 0.035)})`,
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF' }}>
                  ⚠ Tapi hati-hati jebakannya kalau asal nyuruh!
                </div>
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 10,
                    backgroundColor: '#FACC15',
                    color: '#091322',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 18,
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  CEK →
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02: MASALAH — AI NEBAK LOGIKA -> DOMINO MISFUNGSI (5.55s) ---------- */
export const VibeSceneProblem: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const fullPrompt = 'buatin app kasir lengkap sama stok & login!';
  const typedLen = Math.min(
    fullPrompt.length,
    Math.floor(interpolate(sec, [0.15, 1.3], [0, fullPrompt.length], { extrapolateRight: 'clamp' }))
  );

  const wireProgress = interpolate(sec, [1.35, 3.7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodes = [
    { label: 'AI Nebak Logika', x: 58, y: 248, at: 1.55, rot: -3 },
    { label: 'Data & UI Nyasar', x: 500, y: 242, at: 2.25, rot: 3 },
    { label: 'Fitur Tabrakan!', x: 86, y: 128, at: 3.0, rot: 2 },
    { label: 'Fix 1 Bug = 2 Bug Baru!', x: 356, y: 112, at: 3.75, rot: -2 },
  ];

  const showWarning = sec >= 4.4;
  const warnPop = spring({
    frame: Math.max(0, frame - Math.round(4.4 * fps)),
    fps,
    config: { damping: 10, stiffness: 290, mass: 0.56 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Prompt Pendek */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '22px 26px',
          borderRadius: 24,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '2px solid rgba(56, 189, 248, 0.48)',
          boxShadow: '0 18px 46px rgba(0,0,0,0.45)',
          marginBottom: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <CursorLogo size={28} />
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 21,
                fontWeight: 900,
                color: '#38BDF8',
              }}
            >
              PROMPT PENDEK TANPA KONTEKS
            </span>
          </div>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 800,
              color: '#FB7185',
            }}
          >
            RAWAN NEBAK
          </span>
        </div>
        <div
          style={{
            padding: '16px 20px',
            borderRadius: 16,
            backgroundColor: '#09111E',
            border: '1.5px solid rgba(148,163,184,0.22)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 27,
            fontWeight: 700,
            color: '#F8FAFC',
            minHeight: 72,
          }}
        >
          &gt; {fullPrompt.slice(0, typedLen)}
          <span style={{ color: '#FACC15', opacity: Math.floor(sec * 4) % 2 === 0 ? 1 : 0 }}>
            |
          </span>
        </div>
      </div>

      {/* Kabel Kusut & Domino Misfungsi */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 920,
          height: 390,
          borderRadius: 28,
          backgroundColor: 'rgba(24, 12, 22, 0.94)',
          border: '2.5px solid rgba(244, 63, 94, 0.6)',
          overflow: 'hidden',
          boxShadow: '0 22px 54px rgba(190, 18, 60, 0.3)',
        }}
      >
        <svg
          viewBox="0 0 920 390"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          <path
            d="M460 390 C 440 310, 190 320, 200 265 C 210 210, 690 280, 670 250 C 640 190, 250 210, 260 145"
            fill="none"
            stroke="#F43F5E"
            strokeWidth={5}
            strokeDasharray="950"
            strokeDashoffset={950 * (1 - wireProgress)}
            opacity={0.82}
          />
          <path
            d="M460 390 C 510 300, 740 315, 700 255 C 650 185, 220 220, 280 145 C 330 95, 590 120, 610 130"
            fill="none"
            stroke="#FB7185"
            strokeWidth={4}
            strokeDasharray="950"
            strokeDashoffset={950 * (1 - wireProgress)}
            opacity={0.72}
          />
          <path
            d="M210 265 C 400 210, 560 195, 640 135"
            fill="none"
            stroke="#FACC15"
            strokeWidth={3}
            strokeDasharray="8 8"
            opacity={wireProgress * 0.7}
          />
        </svg>

        {nodes.map((n) => {
          const active = sec >= n.at;
          const nPop = spring({
            frame: Math.max(0, frame - Math.round(n.at * fps)),
            fps,
            config: { damping: 10, stiffness: 280, mass: 0.55 },
          });
          if (!active) return null;
          return (
            <div
              key={n.label}
              style={{
                position: 'absolute',
                left: n.x,
                top: n.y,
                padding: '12px 22px',
                borderRadius: 16,
                backgroundColor: 'rgba(136, 19, 55, 0.94)',
                border: '2.5px solid #FB7185',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 23,
                fontWeight: 900,
                color: '#FFFFFF',
                boxShadow: '0 10px 26px rgba(0,0,0,0.48)',
                transform: `rotate(${n.rot}deg) scale(${interpolate(nPop, [0, 1], [0.55, 1])})`,
              }}
            >
              ✕ {n.label}
            </div>
          );
        })}

        {showWarning && (
          <div
            style={{
              position: 'absolute',
              left: 90,
              right: 90,
              top: 18,
              padding: '14px 24px',
              borderRadius: 16,
              backgroundColor: '#E11D48',
              border: '3px solid #FACC15',
              textAlign: 'center',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              boxShadow: '0 16px 40px rgba(225,29,72,0.72)',
              transform: `scale(${interpolate(warnPop, [0, 1], [0.8, 1]) * (1 + beatPulse * 0.04)})`,
            }}
          >
            ⚠ EFEK DOMINO: MISFUNGSI BERANTAI!
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03: LANGKAH 1 — KUNCI ALUR PENGGUNA (USER FLOW) (5.63s) ---------- */
export const VibeSceneSolution: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const steps = [
    { num: '01', title: 'Pilih Barang', sub: 'Cari menu & masuk keranjang', color: '#38BDF8', at: 2.05 },
    { num: '02', title: 'Hitung Total', sub: 'Harga × qty + diskon otomatis', color: '#22D3EE', at: 2.7 },
    { num: '03', title: 'Bayar', sub: 'Pilih tunai / QRIS & validasi', color: '#FACC15', at: 3.3 },
    { num: '04', title: 'Struk Keluar ✓', sub: 'Simpan transaksi & potong stok', color: '#34D399', at: 3.85 },
  ];

  // Sinyal cahaya berjalan sepanjang pipeline (2.05s -> 4.10s)
  const signalRatio = interpolate(sec, [2.05, 4.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bottomReady = sec >= 4.45;
  const bottomPop = spring({
    frame: Math.max(0, frame - Math.round(4.45 * fps)),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.58 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <PreVibeProgressBar activeIndex={0} beatPulse={beatPulse} />

      <div
        style={{
          width: '100%',
          maxWidth: 940,
          padding: '28px 30px',
          borderRadius: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #38BDF8',
          boxShadow: '0 24px 62px rgba(56, 189, 248, 0.24)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 900,
                color: '#38BDF8',
              }}
            >
              LANGKAH 01 · KUNCI USER FLOW
            </div>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.1 }}>
              Peta Alur Dari Awal Sampai Akhir
            </div>
          </div>
          <div
            style={{
              padding: '10px 16px',
              borderRadius: 14,
              backgroundColor: 'rgba(56, 189, 248, 0.16)',
              border: '1.5px solid #38BDF8',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 800,
              color: '#BAE6FD',
            }}
          >
            CONTOH: KASIR
          </div>
        </div>

        {/* Jalur Alur Beranimasi */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            marginBottom: 20,
          }}
        >
          {/* Garis Jalur Vertikal Kiri dengan Sinyal Cahaya */}
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 28,
              bottom: 28,
              width: 6,
              borderRadius: 99,
              backgroundColor: 'rgba(148, 163, 184, 0.2)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: `${signalRatio * 100}%`,
                borderRadius: 99,
                background: 'linear-gradient(180deg, #38BDF8, #34D399)',
                boxShadow: '0 0 18px rgba(56, 189, 248, 0.8)',
              }}
            />
          </div>

          {steps.map((s) => {
            const lit = sec >= s.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(s.at * fps)),
              fps,
              config: { damping: 11, stiffness: 270, mass: 0.56 },
            });
            return (
              <div
                key={s.num}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  padding: '16px 22px',
                  borderRadius: 20,
                  backgroundColor: lit ? `${s.color}18` : 'rgba(9, 17, 30, 0.72)',
                  border: `2.5px solid ${lit ? s.color : 'rgba(148,163,184,0.16)'}`,
                  transform: `translateX(${lit ? interpolate(pop, [0, 1], [-18, 0]) : -6}px) scale(${lit ? 1 + beatPulse * 0.015 : 0.98})`,
                  opacity: lit ? 1 : 0.35,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 999,
                    backgroundColor: lit ? s.color : '#1E293B',
                    color: '#091322',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 22,
                    fontWeight: 900,
                    flexShrink: 0,
                    boxShadow: lit ? `0 0 20px ${s.color}70` : 'none',
                  }}
                >
                  {s.num}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 31, fontWeight: 900, color: '#F8FAFC' }}>{s.title}</div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: '#CBD5E1' }}>{s.sub}</div>
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    color: lit ? s.color : '#475569',
                  }}
                >
                  {lit ? 'TERKUNCI ✓' : 'MENUNGGU'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Insight */}
        <div
          style={{
            padding: '16px 24px',
            borderRadius: 18,
            backgroundColor: bottomReady ? 'rgba(52, 211, 153, 0.18)' : 'rgba(9, 17, 30, 0.7)',
            border: `2.5px solid ${bottomReady ? '#34D399' : 'rgba(148,163,184,0.16)'}`,
            textAlign: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 24,
            fontWeight: 900,
            color: bottomReady ? '#34D399' : '#64748B',
            transform: `scale(${bottomReady ? interpolate(bottomPop, [0, 1], [0.92, 1]) * (1 + beatPulse * 0.025) : 0.98})`,
          }}
        >
          ALUR JELAS = AI NGGAK NEBAK URUTAN LOGIKA!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: LANGKAH 2 — DATA & BATASAN ANTI-MISFUNGSI (7.12s) ---------- */
export const VibeSceneClaude: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const schemaFields = [
    { name: 'produk', detail: 'id, nama, harga', at: 0.85 },
    { name: 'stok', detail: 'qty_tersedia >= 0', at: 1.4 },
    { name: 'transaksi', detail: 'items, total, status', at: 1.95 },
  ];

  const guardrails = [
    { rule: 'Stok = 0 → Dilarang Checkout!', at: 2.55, color: '#34D399' },
    { rule: 'Harga < 0 → Tolak Input!', at: 3.55, color: '#38BDF8' },
    { rule: 'Keranjang Kosong → Nonaktif Bayar', at: 4.55, color: '#FACC15' },
  ];

  const warningVisible = sec >= 5.25;

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <PreVibeProgressBar activeIndex={1} beatPulse={beatPulse} />

      <div
        style={{
          width: '100%',
          maxWidth: 940,
          padding: '28px 30px',
          borderRadius: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #F59E0B',
          boxShadow: '0 24px 62px rgba(245, 158, 11, 0.24)',
        }}
      >
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 900,
              color: '#FBBF24',
            }}
          >
            LANGKAH 02 · DATA &amp; BATASAN (EDGE CASES)
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.1 }}>
            Kunci Struktur Data &amp; Aturan Anti-Rusak
          </div>
        </div>

        {/* 2 Panel Blueprint Berdampingan */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.92fr 1.18fr',
            gap: 18,
            marginBottom: 18,
          }}
        >
          {/* Kiri: Struktur Data */}
          <div
            style={{
              padding: '20px 20px',
              borderRadius: 22,
              backgroundColor: '#09111E',
              border: '2px solid rgba(56, 189, 248, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 900,
                color: '#38BDF8',
              }}
            >
              🗄 STRUKTUR DATA
            </div>
            {schemaFields.map((f) => {
              const lit = sec >= f.at;
              return (
                <div
                  key={f.name}
                  style={{
                    padding: '13px 16px',
                    borderRadius: 14,
                    backgroundColor: lit ? 'rgba(56, 189, 248, 0.14)' : 'rgba(15, 23, 42, 0.6)',
                    border: `1.5px solid ${lit ? '#38BDF8' : 'rgba(148,163,184,0.16)'}`,
                    opacity: lit ? 1 : 0.35,
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 22,
                      fontWeight: 900,
                      color: '#F8FAFC',
                    }}
                  >
                    {f.name}
                  </div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 17,
                      color: '#94A3B8',
                      marginTop: 2,
                    }}
                  >
                    {f.detail}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Kanan: Guardrails Anti-Misfungsi */}
          <div
            style={{
              padding: '20px 20px',
              borderRadius: 22,
              backgroundColor: '#09111E',
              border: '2px solid rgba(245, 158, 11, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 900,
                color: '#FBBF24',
              }}
            >
              🛡 BATASAN ANTI-MISFUNGSI
            </div>
            {guardrails.map((g) => {
              const lit = sec >= g.at;
              const pop = spring({
                frame: Math.max(0, frame - Math.round(g.at * fps)),
                fps,
                config: { damping: 11, stiffness: 280, mass: 0.56 },
              });
              return (
                <div
                  key={g.rule}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 14,
                    backgroundColor: lit ? `${g.color}1C` : 'rgba(15, 23, 42, 0.6)',
                    border: `2px solid ${lit ? g.color : 'rgba(148,163,184,0.16)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    transform: `scale(${lit ? interpolate(pop, [0, 1], [0.9, 1]) : 0.97})`,
                    opacity: lit ? 1 : 0.35,
                  }}
                >
                  <span style={{ fontSize: 22, fontWeight: 800, color: '#F8FAFC' }}>{g.rule}</span>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 8,
                      backgroundColor: lit ? g.color : '#1E293B',
                      color: '#091322',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 15,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {lit ? 'GUARD ON' : 'OFF'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Warning Kontras Bawah */}
        <div
          style={{
            padding: '15px 22px',
            borderRadius: 18,
            backgroundColor: warningVisible ? 'rgba(244, 63, 94, 0.2)' : 'rgba(9, 17, 30, 0.65)',
            border: `2px solid ${warningVisible ? '#FB7185' : 'rgba(148,163,184,0.16)'}`,
            textAlign: 'center',
            fontSize: 24,
            fontWeight: 900,
            color: warningVisible ? '#FDA4AF' : '#64748B',
            transform: `scale(${warningVisible ? 1 + beatPulse * 0.025 : 0.98})`,
          }}
        >
          Tanpa aturan ini: UI kelihatan jadi → PAS DITES LANGSUNG RUSAK!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05: LANGKAH 3 — BUNGKUS JADI PRD.md + ATURAN MAIN AI (6.60s) ---------- */
export const VibeScenePrd: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const floatY = Math.sin(sec * 2.8) * 6;
  const cardPop = spring({
    frame: Math.max(0, frame - Math.round(0.15 * fps)),
    fps,
    config: { damping: 11, stiffness: 250, mass: 0.6 },
  });

  const checks = [
    { label: 'Alur & Fitur Utama', at: 1.15, sub: 'User flow kasir dari awal sampai struk' },
    { label: 'Struktur Data & Batasan', at: 2.25, sub: 'Skema produk, stok >= 0, anti-input minus' },
  ];

  const rulesShow = sec >= 3.4;
  const ruleItems = [
    { text: '✓ Tech Stack Terkunci (React / TS / DB)', at: 3.8 },
    { text: '✕ Dilarang Ubah File Lain Sembarangan!', at: 4.7 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <PreVibeProgressBar activeIndex={2} beatPulse={beatPulse} />

      {/* Kartu Utama PRD.md + AI Rules */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          borderRadius: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.97)',
          border: '3px solid #34D399',
          boxShadow: '0 28px 68px rgba(52, 211, 153, 0.28)',
          padding: '28px 32px',
          transform: `translateY(${floatY}px) scale(${interpolate(cardPop, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 16,
            marginBottom: 18,
            borderBottom: '2px solid rgba(52, 211, 153, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <PrdDocLogo size={58} />
            <div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#34D399',
                  lineHeight: 1,
                }}
              >
                PRD.md
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#CBD5E1', marginTop: 4 }}>
                Cetak Biru Tunggal Biar AI Nggak Amnesia
              </div>
            </div>
          </div>
          <div
            style={{
              padding: '8px 14px',
              borderRadius: 12,
              backgroundColor: 'rgba(250, 204, 21, 0.16)',
              border: '1.5px solid #FACC15',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color: '#FACC15',
            }}
          >
            LANGKAH 03
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
          {checks.map((c) => {
            const done = sec >= c.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(c.at * fps)),
              fps,
              config: { damping: 11, stiffness: 270, mass: 0.58 },
            });
            return (
              <div
                key={c.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '16px 22px',
                  borderRadius: 18,
                  backgroundColor: done ? 'rgba(52, 211, 153, 0.15)' : 'rgba(9, 17, 30, 0.72)',
                  border: `2px solid ${done ? '#34D399' : 'rgba(148,163,184,0.18)'}`,
                  transform: `scale(${done ? interpolate(pop, [0, 1], [0.92, 1]) : 0.98})`,
                  opacity: done ? 1 : 0.38,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: done ? '#34D399' : '#1E293B',
                    color: done ? '#091322' : '#64748B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 24,
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  {done ? '✓' : ' '}
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 900, color: '#F8FAFC' }}>
                    [x] {c.label}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: '#CBD5E1', marginTop: 2 }}>
                    {c.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seksi Aturan Main AI (.cursorrules) */}
        <div
          style={{
            padding: '18px 22px',
            borderRadius: 20,
            backgroundColor: rulesShow ? 'rgba(56, 189, 248, 0.14)' : 'rgba(9, 17, 30, 0.7)',
            border: `2.5px solid ${rulesShow ? '#38BDF8' : 'rgba(148,163,184,0.18)'}`,
            opacity: rulesShow ? 1 : 0.35,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 20,
                fontWeight: 900,
                color: '#38BDF8',
              }}
            >
              ⚙ ATURAN MAIN AI (.cursorrules / System Rules)
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 17,
                fontWeight: 800,
                color: '#FACC15',
              }}
            >
              WAJIB ADA
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ruleItems.map((r) => {
              const lit = sec >= r.at;
              return (
                <div
                  key={r.text}
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 22,
                    fontWeight: 800,
                    color: lit ? '#F8FAFC' : '#64748B',
                    opacity: lit ? 1 : 0.4,
                  }}
                >
                  {r.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 06: LANGKAH 4 — PECAH TUGAS KECIL: 1 FITUR = 1 CHAT + TES (6.36s) ---------- */
export const VibeSceneCursor: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const tasks = [
    {
      chat: 'CHAT #1',
      prompt: '@PRD.md Kerjakan Keranjang & Hitung Total',
      at: 1.85,
      testAt: 2.65,
    },
    {
      chat: 'CHAT #2',
      prompt: '@PRD.md Tambah Validasi Stok & Bayar',
      at: 3.15,
      testAt: 3.9,
    },
    {
      chat: 'CHAT #3',
      prompt: '@PRD.md Buat Cetak Struk Transaksi',
      at: 4.4,
      testAt: 5.1,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <PreVibeProgressBar activeIndex={3} beatPulse={beatPulse} />

      <div
        style={{
          width: '100%',
          maxWidth: 940,
          padding: '28px 30px',
          borderRadius: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #A78BFA',
          boxShadow: '0 24px 62px rgba(167, 139, 250, 0.25)',
        }}
      >
        {/* Header + Anti-Pattern */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 900,
                color: '#C4B5FD',
              }}
            >
              LANGKAH 04 · EKSEKUSI BERTAHAP
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.1 }}>
              1 Fitur = 1 Chat, Langsung Tes!
            </div>
          </div>
          <CursorLogo size={54} />
        </div>

        {/* Larangan Sekaligus */}
        <div
          style={{
            padding: '12px 20px',
            borderRadius: 14,
            backgroundColor: 'rgba(244, 63, 94, 0.16)',
            border: '2px solid rgba(251, 113, 133, 0.55)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#FDA4AF',
            textDecoration: 'line-through',
            marginBottom: 18,
            textAlign: 'center',
          }}
        >
          ✕ JANGAN MINTA SEMUA FITUR SEKALIGUS DALAM 1 CHAT!
        </div>

        {/* 3 Tugas Kecil Berurutan + Tes Pass */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {tasks.map((t) => {
            const lit = sec >= t.at;
            const tested = sec >= t.testAt;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(t.at * fps)),
              fps,
              config: { damping: 11, stiffness: 270, mass: 0.56 },
            });
            const testPop = spring({
              frame: Math.max(0, frame - Math.round(t.testAt * fps)),
              fps,
              config: { damping: 10, stiffness: 300, mass: 0.52 },
            });
            return (
              <div
                key={t.chat}
                style={{
                  padding: '18px 22px',
                  borderRadius: 20,
                  backgroundColor: lit ? 'rgba(30, 41, 59, 0.94)' : 'rgba(9, 17, 30, 0.65)',
                  border: `2.5px solid ${tested ? '#34D399' : lit ? '#A78BFA' : 'rgba(148,163,184,0.16)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  transform: `translateX(${lit ? interpolate(pop, [0, 1], [-18, 0]) : -6}px)`,
                  opacity: lit ? 1 : 0.35,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 18,
                      fontWeight: 900,
                      color: '#C4B5FD',
                      marginBottom: 4,
                    }}
                  >
                    {t.chat} · MODE AGENT
                  </div>
                  <div style={{ fontSize: 25, fontWeight: 800, color: '#F8FAFC' }}>
                    {t.prompt}
                  </div>
                </div>
                <div
                  style={{
                    padding: '10px 16px',
                    borderRadius: 12,
                    backgroundColor: tested ? '#34D399' : '#1E293B',
                    color: tested ? '#052E16' : '#64748B',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    flexShrink: 0,
                    transform: `scale(${tested ? interpolate(testPop, [0, 1], [0.75, 1]) * (1 + beatPulse * 0.03) : 0.95})`,
                  }}
                >
                  {tested ? 'TES PASS ✓' : 'PROSES...'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 07: HASIL — KODE BERSIH, NOL MISFUNGSI & UI KERJA (5.87s) ---------- */
export const VibeSceneResult: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const doneItems = [
    { label: 'Kode Bersih & Rapi', at: 0.7 },
    { label: '0 Misfungsi Fitur', at: 1.6 },
    { label: 'Titik Bug Jelas Dilacak', at: 2.5 },
  ];
  const uiReady = sec >= 3.3;
  const uiPop = spring({
    frame: Math.max(0, frame - Math.round(3.3 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.58 },
  });
  const bannerShow = sec >= 4.15;

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 22 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 25,
            fontWeight: 900,
            color: '#34D399',
          }}
        >
          HASILNYA SETELAH 4 LANGKAH TADI
        </div>
        <div style={{ fontSize: 58, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>
          Nol Misfungsi &amp; Terkendali!
        </div>
      </div>

      {/* Kode Bersih */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '20px 26px',
          borderRadius: 24,
          backgroundColor: 'rgba(9, 17, 30, 0.96)',
          border: '2px solid rgba(52, 211, 153, 0.45)',
          marginBottom: 18,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 21,
          lineHeight: 1.5,
          color: '#94A3B8',
        }}
      >
        <div>
          <span style={{ color: '#C084FC' }}>if</span> (item.stok &lt; qty){' '}
          <span style={{ color: '#38BDF8' }}>throw</span>{' '}
          <span style={{ color: '#34D399' }}>&apos;Stok tidak cukup!&apos;</span>;
        </div>
        <div>
          <span style={{ color: '#C084FC' }}>return</span> hitungTotal(items);{' '}
          <span style={{ color: '#34D399' }}>// 4/4 Flow Tests Passed ✓</span>
        </div>
      </div>

      {/* Checklist Hijau + Preview UI Kasir Normal */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 18,
          marginBottom: 18,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {doneItems.map((item) => {
            const lit = sec >= item.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(item.at * fps)),
              fps,
              config: { damping: 11, stiffness: 280, mass: 0.55 },
            });
            return (
              <div
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '16px 20px',
                  borderRadius: 18,
                  backgroundColor: lit ? 'rgba(52, 211, 153, 0.16)' : 'rgba(15,23,42,0.75)',
                  border: `2.5px solid ${lit ? '#34D399' : 'rgba(148,163,184,0.18)'}`,
                  transform: `scale(${lit ? interpolate(pop, [0, 1], [0.88, 1]) * (1 + beatPulse * 0.025) : 0.96})`,
                  opacity: lit ? 1 : 0.35,
                }}
              >
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 26,
                    fontWeight: 900,
                    color: '#34D399',
                  }}
                >
                  ✓
                </span>
                <span style={{ fontSize: 26, fontWeight: 900, color: '#F8FAFC' }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '22px 24px',
            borderRadius: 24,
            backgroundColor: 'rgba(16, 27, 46, 0.96)',
            border: `2.5px solid ${uiReady ? '#38BDF8' : 'rgba(148,163,184,0.2)'}`,
            boxShadow: uiReady ? '0 20px 48px rgba(56,189,248,0.24)' : 'none',
            transform: `scale(${uiReady ? interpolate(uiPop, [0, 1], [0.9, 1]) : 0.96})`,
            opacity: uiReady ? 1 : 0.35,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 800,
                color: '#38BDF8',
                marginBottom: 10,
              }}
            >
              UI KASIR NORMAL · 0 BUG
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 22,
                fontWeight: 700,
                color: '#E2E8F0',
                paddingBottom: 8,
                borderBottom: '1px solid rgba(148,163,184,0.2)',
              }}
            >
              <span>Kopi Susu ×2 (Stok 12 ✓)</span>
              <span>Rp 36.000</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 26,
                fontWeight: 900,
                color: '#34D399',
                marginTop: 10,
              }}
            >
              <span>Total Valid</span>
              <span>Rp 36.000</span>
            </div>
          </div>
          <div
            style={{
              marginTop: 14,
              padding: '12px 16px',
              borderRadius: 14,
              backgroundColor: '#34D399',
              color: '#052E16',
              textAlign: 'center',
              fontSize: 23,
              fontWeight: 900,
            }}
          >
            BAYAR BERHASIL ✓
          </div>
        </div>
      </div>

      {/* Bottom Punch */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '14px 24px',
          borderRadius: 16,
          backgroundColor: bannerShow ? 'rgba(250, 204, 21, 0.18)' : 'rgba(15, 23, 42, 0.6)',
          border: `2px solid ${bannerShow ? '#FACC15' : 'rgba(148,163,184,0.16)'}`,
          textAlign: 'center',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 23,
          fontWeight: 900,
          color: bannerShow ? '#FACC15' : '#64748B',
        }}
      >
        HEMAT WAKTU · TIDAK MUTER-MUTER BENERIN ERROR!
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 08: STANDALONE CTA — SAVE & KOMEN "PRD" (6.73s) ---------- */
export const VibeSceneCta: React.FC<{ handle?: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const stickerPop = spring({
    frame: Math.max(0, frame - Math.round(1.9 * fps)),
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.58 },
  });
  const saveCardPop = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });

  const showSticker = sec >= 1.9;
  const showSaveCard = sec >= 3.6;

  const checklist = [
    { key: '01', title: 'Kunci User Flow', color: '#38BDF8', at: 0.15 },
    { key: '02', title: 'Data & Batasan', color: '#F59E0B', at: 0.45 },
    { key: '03', title: 'PRD.md + AI Rules', color: '#34D399', at: 0.75 },
    { key: '04', title: '1 Fitur = 1 Chat', color: '#A78BFA', at: 1.05 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 24,
          fontWeight: 900,
          color: '#38BDF8',
          marginBottom: 14,
        }}
      >
        CEKLIST WAJIB PRA-VIBE CODING
      </div>

      {/* Ringkasan 4 Langkah */}
      <div
        style={{
          width: '100%',
          maxWidth: 900,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {checklist.map((item) => {
          const lit = sec >= item.at;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(item.at * fps)),
            fps,
            config: { damping: 12, stiffness: 270, mass: 0.58 },
          });
          return (
            <div
              key={item.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '16px 20px',
                borderRadius: 20,
                backgroundColor: `${item.color}1C`,
                border: `2.5px solid ${item.color}`,
                transform: `scale(${lit ? interpolate(pop, [0, 1], [0.88, 1]) : 0.94})`,
                opacity: lit ? 1 : 0.35,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: item.color,
                  color: '#091322',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 22,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {item.key}
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#F8FAFC' }}>{item.title}</div>
            </div>
          );
        })}
      </div>

      {/* Stiker Besar: SAVE & KOMEN "PRD" */}
      <div
        style={{
          width: '100%',
          maxWidth: 900,
          padding: '24px 36px',
          borderRadius: 26,
          backgroundColor: '#FACC15',
          border: '4px solid #FEF08A',
          boxShadow: '0 22px 54px rgba(250, 204, 21, 0.4)',
          textAlign: 'center',
          marginBottom: 20,
          transform: `rotate(-1.5deg) scale(${
            showSticker
              ? interpolate(stickerPop, [0, 1], [0.78, 1]) * (1 + beatPulse * 0.04)
              : 0.88
          })`,
          opacity: showSticker ? 1 : 0.35,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: '#091322',
            lineHeight: 1.05,
            letterSpacing: '0.02em',
          }}
        >
          KOMEN &ldquo;PRD&rdquo;
        </div>
        <div
          style={{
            fontSize: 23,
            fontWeight: 800,
            color: '#1E293B',
            marginTop: 6,
          }}
        >
          Save Video &amp; Ambil Template Ceklis + Prompt-nya!
        </div>
      </div>

      {/* Kartu Penutup Standalone: Save Video + Follow Handle */}
      <div
        style={{
          width: '100%',
          maxWidth: 900,
          padding: '20px 28px',
          borderRadius: 22,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: `2.5px solid ${showSaveCard ? '#34D399' : 'rgba(148,163,184,0.22)'}`,
          boxShadow: showSaveCard ? '0 16px 42px rgba(52, 211, 153, 0.28)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          transform: `scale(${showSaveCard ? interpolate(saveCardPop, [0, 1], [0.9, 1]) * (1 + beatPulse * 0.025) : 0.96})`,
          opacity: showSaveCard ? 1 : 0.3,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color: '#34D399',
            }}
          >
            🔖 SIMPAN SEBELUM NGODING LAGI
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#F8FAFC', marginTop: 2 }}>
            Biar Proyek Berikutnya Bebas Error &amp; Misfungsi!
          </div>
        </div>
        <div
          style={{
            padding: '10px 18px',
            borderRadius: 14,
            backgroundColor: 'rgba(56, 189, 248, 0.16)',
            border: '2px solid #38BDF8',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 21,
            fontWeight: 900,
            color: '#BAE6FD',
            flexShrink: 0,
          }}
        >
          {handle || '@waveno.ai'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
