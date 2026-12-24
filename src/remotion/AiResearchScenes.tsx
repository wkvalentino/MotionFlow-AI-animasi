import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { ConsensusLogo, ElicitLogo, PerplexityLogo } from './ToolLogos';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #8:
 * 3 AI Tools Cari Jurnal Asli (Perplexity · Elicit · Consensus)
 * Durasi total: 62 detik (0:00 – 1:02)
 * Area aman visual: padding top 130px, bottom 500px (ruang Maskot & Takarir)
 * ------------------------------------------------------------------ */

const FreemiumBadge: React.FC<{
  subtitle: string;
  progress: number; // 0..1
  slideFromRight?: boolean;
  beatPulse: number;
}> = ({ subtitle, progress, slideFromRight = false, beatPulse }) => {
  const tx = slideFromRight ? interpolate(progress, [0, 1], [120, 0]) : 0;
  const scale = slideFromRight
    ? interpolate(progress, [0, 1], [0.9, 1])
    : interpolate(progress, [0, 1], [0.65, 1]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `translateX(${tx}px) scale(${scale * (1 + beatPulse * 0.03)})`,
        opacity: Math.min(1, progress * 1.4),
      }}
    >
      <div
        style={{
          padding: '10px 26px',
          borderRadius: 999,
          background: 'linear-gradient(135deg, #F59E0B 0%, #FACC15 100%)',
          border: '2.5px solid #FEF08A',
          color: '#091322',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: '0.07em',
          boxShadow: '0 10px 28px rgba(250, 204, 21, 0.42)',
        }}
      >
        FREEMIUM
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 16,
          fontWeight: 800,
          color: '#FDE68A',
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

/* ---------- SCENE 1: HOOK (0:00–0:06 · 6.0s) ---------- */
export const ResearchSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const titlePop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.56 },
  });
  const cardPop = spring({
    frame: Math.max(0, frame - Math.round(0.8 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.58 },
  });
  const stampPop = spring({
    frame: Math.max(0, frame - Math.round(1.65 * fps)),
    fps,
    config: { damping: 8, stiffness: 320, mass: 0.52 },
  });

  // Stamp shake while active (1.7s -> 3.05s)
  const stampShake =
    sec >= 1.7 && sec < 3.05 ? Math.sin(sec * 62) * 5.5 : 0;

  // Horizontal wipe away fake citation card (3.05s -> 3.65s)
  const wipeProgress = interpolate(sec, [3.05, 3.65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const showSlots = sec >= 3.35;

  const slots = [
    { num: '1', label: 'SLOT TOOL #1', color: '#22D3EE', at: 3.65 },
    { num: '2', label: 'SLOT TOOL #2', color: '#34D399', at: 4.15 },
    { num: '3', label: 'SLOT TOOL #3', color: '#4ADE80', at: 4.65 },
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
      {/* Judul Tebal Putih */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 34,
          transform: `scale(${interpolate(titlePop, [0, 1], [0.84, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#38BDF8',
            letterSpacing: '0.1em',
            marginBottom: 10,
          }}
        >
          RISET SKRIPSI &amp; KARYA ILMIAH
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.04,
            color: '#FFFFFF',
            textShadow: '0 8px 34px rgba(56, 189, 248, 0.25)',
          }}
        >
          JANGAN ASAL
          <span style={{ display: 'block', color: '#FACC15' }}>CARI JURNAL</span>
        </div>
      </div>

      {/* Area Animasi: Fake Citation Card (wipe horizontal) -> 3 Glowing Numbered Slots */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 920,
          height: 360,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* 3 Slot Nomor Kosong Bercahaya (terungkap setelah wipe) */}
        {showSlots && (
          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
            }}
          >
            {slots.map((s) => {
              const sPop = spring({
                frame: Math.max(0, frame - Math.round(s.at * fps)),
                fps,
                config: { damping: 10, stiffness: 270, mass: 0.56 },
              });
              const active = sec >= s.at;
              return (
                <div
                  key={s.num}
                  style={{
                    height: 260,
                    borderRadius: 28,
                    backgroundColor: 'rgba(15, 23, 42, 0.94)',
                    border: `3px dashed ${active ? s.color : 'rgba(148,163,184,0.28)'}`,
                    boxShadow: active ? `0 0 36px ${s.color}38` : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                    transform: `scale(${active ? interpolate(sPop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.03) : 0.92})`,
                    opacity: active ? 1 : 0.25,
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 92,
                      fontWeight: 900,
                      lineHeight: 1,
                      color: s.color,
                      textShadow: `0 0 28px ${s.color}70`,
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 18,
                      fontWeight: 800,
                      color: '#94A3B8',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Kartu Sitasi Palsu + Stempel Merah FIKTIF (disapu horizontal) */}
        {wipeProgress < 1 && (
          <div
            style={{
              position: 'absolute',
              width: '100%',
              maxWidth: 880,
              padding: '34px 38px',
              borderRadius: 28,
              backgroundColor: 'rgba(15, 23, 42, 0.98)',
              border: '2.5px solid rgba(244, 63, 94, 0.65)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
              transform: `translateX(${interpolate(wipeProgress, [0, 1], [0, -1080]) + stampShake}px) scale(${interpolate(cardPop, [0, 1], [0.85, 1])})`,
              opacity: interpolate(cardPop, [0, 0.2], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 800,
                color: '#94A3B8',
                marginBottom: 14,
              }}
            >
              📄 SITASI HASIL NGAWUR AI
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: '#F8FAFC',
                lineHeight: 1.35,
                marginBottom: 12,
              }}
            >
              &ldquo;Deep Learning Impact on Coffee Productivity&rdquo;
            </div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                color: '#CBD5E1',
                marginBottom: 18,
              }}
            >
              R. Pratama &amp; A. Wijaya (2024) · Vol. 18, hal. 42–59
            </div>
            <div
              style={{
                height: 4,
                width: '68%',
                borderRadius: 99,
                backgroundColor: 'rgba(148, 163, 184, 0.22)',
              }}
            />

            {/* Stempel Merah "FIKTIF" */}
            {sec >= 1.65 && (
              <div
                style={{
                  position: 'absolute',
                  right: 36,
                  top: '48%',
                  padding: '14px 30px',
                  borderRadius: 16,
                  border: '5px solid #F43F5E',
                  backgroundColor: 'rgba(136, 19, 55, 0.92)',
                  color: '#FFE4E6',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 48,
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  boxShadow: '0 0 36px rgba(244, 63, 94, 0.65)',
                  transform: `translateY(-50%) rotate(-12deg) scale(${interpolate(stampPop, [0, 1], [1.45, 1])}) translateX(${stampShake}px)`,
                }}
              >
                FIKTIF
              </div>
            )}
          </div>
        )}
      </div>

      {/* Caption Halus Bawah */}
      <div
        style={{
          marginTop: 22,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 22,
          fontWeight: 800,
          color: showSlots ? '#34D399' : '#FDA4AF',
          textAlign: 'center',
        }}
      >
        {showSlots
          ? 'Pakai 3 AI Tools Khusus Riset Ini ✓'
          : 'Judul meyakinkan, tapi pas dicari nggak ada!'}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2: PERPLEXITY (0:06–0:15 · 9.0s) ---------- */
export const ResearchScenePerplexity: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const expandPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.64 },
  });

  const query = 'Riset awal + link sumber';
  const typedLen = Math.min(
    query.length,
    Math.floor(interpolate(sec, [0.9, 3.0], [0, query.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  const links = [
    { domain: 'scholar.google.com', title: 'Meta-analysis productivity study (2023)', at: 3.3 },
    { domain: 'sciencedirect.com', title: 'Peer-reviewed survey dataset · 1.240 sampel', at: 4.1 },
    { domain: 'arxiv.org/abs', title: 'Open access preprint + PDF resmi', at: 4.9 },
  ];

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(5.6 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.58 },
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
      {/* Card Slot 1 Expands into Perplexity */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          borderRadius: 34,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #22D3EE',
          padding: '34px 36px',
          boxShadow: '0 28px 70px rgba(34, 211, 238, 0.24)',
          transform: `scale(${interpolate(expandPop, [0, 1], [0.76, 1])})`,
        }}
      >
        {/* Header Card */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 26,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <PerplexityLogo size={68} />
            <div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 19,
                  fontWeight: 900,
                  color: '#22D3EE',
                  letterSpacing: '0.08em',
                }}
              >
                SLOT 01 / 03
              </div>
              <div style={{ fontSize: 50, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                Perplexity
              </div>
            </div>
          </div>

          <FreemiumBadge
            subtitle="Dasar Gratis / Pro opsional"
            progress={badgePop}
            slideFromRight
            beatPulse={beatPulse}
          />
        </div>

        {/* Minimalist Search Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '20px 24px',
            borderRadius: 20,
            backgroundColor: '#09111E',
            border: '2px solid rgba(34, 211, 238, 0.55)',
            boxShadow: '0 0 24px rgba(34, 211, 238, 0.16)',
            marginBottom: 24,
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#22D3EE" strokeWidth="2.5" />
            <path d="M20 20L16.2 16.2" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 28,
              fontWeight: 700,
              color: '#F8FAFC',
            }}
          >
            {query.slice(0, typedLen)}
            <span
              style={{
                color: '#22D3EE',
                opacity: Math.floor(sec * 4) % 2 === 0 ? 1 : 0,
              }}
            >
              |
            </span>
          </div>
        </div>

        {/* Glowing Blue Link Icons Popping Out */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {links.map((item, idx) => {
            const lit = sec >= item.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(item.at * fps)),
              fps,
              config: { damping: 10, stiffness: 280, mass: 0.56 },
            });
            return (
              <div
                key={item.domain}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '18px 22px',
                  borderRadius: 18,
                  backgroundColor: lit ? 'rgba(56, 189, 248, 0.14)' : 'rgba(9, 17, 30, 0.55)',
                  border: `2px solid ${lit ? '#38BDF8' : 'rgba(148,163,184,0.14)'}`,
                  boxShadow: lit ? '0 0 24px rgba(56, 189, 248, 0.22)' : 'none',
                  transform: `translateY(${lit ? interpolate(pop, [0, 1], [16, 0]) : 8}px) scale(${lit ? interpolate(pop, [0, 1], [0.94, 1]) : 0.96})`,
                  opacity: lit ? 1 : 0.25,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    backgroundColor: '#0284C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: lit ? '0 0 18px rgba(56, 189, 248, 0.65)' : 'none',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.8 5.13"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M14 11a5 5 0 0 0-7.07 0L4.8 13.12a5 5 0 0 0 7.07 7.07l1.3-1.3"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 19,
                      fontWeight: 900,
                      color: '#38BDF8',
                    }}
                  >
                    [{idx + 1}] {item.domain}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#E2E8F0', marginTop: 2 }}>
                    {item.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3: ELICIT (0:15–0:25 · 10.0s) ---------- */
export const ResearchSceneNotebook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const slideY = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  const rows = [
    {
      title: 'AI Tutoring Effects',
      method: 'RCT · n=420',
      finding: 'Skor naik +18%',
      at: 2.0,
    },
    {
      title: 'LLM Literature Review',
      method: 'Survei · n=190',
      finding: 'Hemat waktu 3×',
      at: 3.6,
    },
    {
      title: 'Citation Accuracy Audit',
      method: 'Eksperimen',
      finding: 'DOI valid 96%',
      at: 5.2,
    },
  ];

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(6.6 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.54 },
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
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          borderRadius: 34,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #34D399',
          padding: '34px 34px',
          boxShadow: '0 28px 70px rgba(52, 211, 153, 0.24)',
          transform: `translateY(${interpolate(slideY, [0, 1], [140, 0])}px)`,
        }}
      >
        {/* Header Card */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 26,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <ElicitLogo size={68} />
            <div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 19,
                  fontWeight: 900,
                  color: '#34D399',
                  letterSpacing: '0.08em',
                }}
              >
                SLOT 02 / 03
              </div>
              <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                Elicit
              </div>
            </div>
          </div>

          <FreemiumBadge
            subtitle="Basic Gratis"
            progress={badgePop}
            beatPulse={beatPulse}
          />
        </div>

        {/* Clean Minimalist 3-Column Table */}
        <div
          style={{
            borderRadius: 22,
            overflow: 'hidden',
            border: '2px solid rgba(52, 211, 153, 0.4)',
            backgroundColor: '#09111E',
          }}
        >
          {/* Table Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.35fr 0.95fr 1fr',
              padding: '18px 22px',
              backgroundColor: 'rgba(52, 211, 153, 0.16)',
              borderBottom: '2px solid rgba(52, 211, 153, 0.3)',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 900,
              color: '#6EE7B7',
            }}
          >
            <span>Judul Jurnal</span>
            <span>Metode</span>
            <span>Temuan</span>
          </div>

          {/* Rows */}
          {rows.map((r, i) => {
            const lit = sec >= r.at;
            const rPop = spring({
              frame: Math.max(0, frame - Math.round(r.at * fps)),
              fps,
              config: { damping: 12, stiffness: 260, mass: 0.56 },
            });
            return (
              <div
                key={r.title}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.35fr 0.95fr 1fr',
                  alignItems: 'center',
                  padding: '24px 22px',
                  borderBottom: i < rows.length - 1 ? '1px solid rgba(148,163,184,0.16)' : 'none',
                  backgroundColor: lit ? 'rgba(15, 23, 42, 0.7)' : 'transparent',
                  transform: `translateX(${lit ? interpolate(rPop, [0, 1], [-28, 0]) : -10}px)`,
                  opacity: lit ? 1 : 0.16,
                }}
              >
                <span style={{ fontSize: 23, fontWeight: 800, color: '#F8FAFC', paddingRight: 10 }}>
                  {r.title}
                </span>
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#93C5FD',
                  }}
                >
                  {r.method}
                </span>
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    color: '#34D399',
                  }}
                >
                  {r.finding}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 22,
            textAlign: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 21,
            fontWeight: 800,
            color: '#A7F3D0',
          }}
        >
          Otomatis ekstrak paper asli jadi tabel perbandingan rapi ✓
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4: CONSENSUS (0:25–0:34 · 9.0s) ---------- */
export const ResearchSceneChatgpt: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const slideY = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  const fillProgress = interpolate(sec, [1.5, 4.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const yesPercent = Math.round(fillProgress * 82);

  const papers = [
    { label: 'Paper A', agree: true, at: 2.0 },
    { label: 'Paper B', agree: true, at: 2.5 },
    { label: 'Paper C', agree: true, at: 3.0 },
    { label: 'Paper D', agree: true, at: 3.5 },
    { label: 'Paper E', agree: false, at: 4.0 },
  ];

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.58 },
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
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          borderRadius: 34,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #4ADE80',
          padding: '34px 36px',
          boxShadow: '0 28px 70px rgba(74, 222, 128, 0.25)',
          transform: `translateY(${interpolate(slideY, [0, 1], [140, 0])}px)`,
        }}
      >
        {/* Header Card */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 26,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <ConsensusLogo size={68} />
            <div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 19,
                  fontWeight: 900,
                  color: '#4ADE80',
                  letterSpacing: '0.08em',
                }}
              >
                SLOT 03 / 03
              </div>
              <div style={{ fontSize: 50, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                Consensus
              </div>
            </div>
          </div>

          <FreemiumBadge
            subtitle="Gratis terbatas"
            progress={badgePop}
            slideFromRight
            beatPulse={beatPulse}
          />
        </div>

        {/* Consensus Meter Card */}
        <div
          style={{
            padding: '28px 30px',
            borderRadius: 24,
            backgroundColor: '#09111E',
            border: '2px solid rgba(74, 222, 128, 0.35)',
            marginBottom: 26,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 800,
                color: '#CBD5E1',
              }}
            >
              CONSENSUS METER
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 48,
                fontWeight: 900,
                color: '#4ADE80',
                textShadow: '0 0 26px rgba(74, 222, 128, 0.6)',
              }}
            >
              YES: {yesPercent}%
            </span>
          </div>

          {/* Neon Green Horizontal Progress Bar */}
          <div
            style={{
              width: '100%',
              height: 44,
              borderRadius: 999,
              backgroundColor: 'rgba(30, 41, 59, 0.9)',
              border: '2px solid rgba(148, 163, 184, 0.22)',
              overflow: 'hidden',
              padding: 4,
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${yesPercent}%`,
                borderRadius: 999,
                background: 'linear-gradient(90deg, #10B981 0%, #4ADE80 100%)',
                boxShadow: '0 0 26px rgba(74, 222, 128, 0.72)',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 10,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 17,
              fontWeight: 800,
              color: '#94A3B8',
            }}
          >
            <span>Dari puluhan jurnal peer-reviewed</span>
            <span>NO: {Math.max(0, 100 - yesPercent)}%</span>
          </div>
        </div>

        {/* Minimalist Academic Paper Icons */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 14,
          }}
        >
          {papers.map((p) => {
            const lit = sec >= p.at;
            return (
              <div
                key={p.label}
                style={{
                  padding: '18px 10px',
                  borderRadius: 18,
                  backgroundColor: lit
                    ? p.agree
                      ? 'rgba(74, 222, 128, 0.16)'
                      : 'rgba(148, 163, 184, 0.12)'
                    : 'rgba(9, 17, 30, 0.6)',
                  border: `2px solid ${
                    lit
                      ? p.agree
                        ? '#4ADE80'
                        : '#64748B'
                      : 'rgba(148,163,184,0.16)'
                  }`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                  opacity: lit ? 1 : 0.3,
                  transform: `scale(${lit ? 1 + (p.agree ? beatPulse * 0.025 : 0) : 0.94})`,
                }}
              >
                <svg width="36" height="42" viewBox="0 0 24 28" fill="none">
                  <path
                    d="M4 2H15L20 7V25C20 26.1 19.1 27 18 27H4C2.9 27 2 26.1 2 25V4C2 2.9 2.9 2 4 2Z"
                    stroke={lit && p.agree ? '#4ADE80' : '#94A3B8'}
                    strokeWidth="2"
                  />
                  <line x1="6" y1="12" x2="16" y2="12" stroke={lit && p.agree ? '#86EFAC' : '#64748B'} strokeWidth="2" strokeLinecap="round" />
                  <line x1="6" y1="17" x2="16" y2="17" stroke={lit && p.agree ? '#86EFAC' : '#64748B'} strokeWidth="2" strokeLinecap="round" />
                  <line x1="6" y1="22" x2="12" y2="22" stroke={lit && p.agree ? '#86EFAC' : '#64748B'} strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 15,
                    fontWeight: 900,
                    color: lit && p.agree ? '#4ADE80' : '#94A3B8',
                  }}
                >
                  {p.agree ? 'SETUJU' : 'RAGU'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 5: ALUR PEMAKAIAN (0:34–0:42 · 8.0s) ---------- */
export const ResearchSceneClaude: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const nodes = [
    {
      title: 'Perplexity',
      sub: '(Ide Awal)',
      color: '#22D3EE',
      Logo: PerplexityLogo,
      at: 0.4,
    },
    {
      title: 'Elicit',
      sub: '(Kumpul Jurnal)',
      color: '#34D399',
      Logo: ElicitLogo,
      at: 2.5,
    },
    {
      title: 'Consensus',
      sub: '(Cek Fakta)',
      color: '#4ADE80',
      Logo: ConsensusLogo,
      at: 4.6,
    },
  ];

  const arrow1 = interpolate(sec, [1.5, 2.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const arrow2 = interpolate(sec, [3.6, 4.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#4ADE80',
            letterSpacing: '0.1em',
          }}
        >
          WORKFLOW RISET ANTI-HOAKS
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          Alur Pemakaian
        </div>
      </div>

      {/* 3 Kotak Vertikal Berurutan + Panah Neon Hijau Mengalir */}
      <div
        style={{
          width: '100%',
          maxWidth: 820,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {nodes.map((n, idx) => {
          const lit = sec >= n.at;
          const Logo = n.Logo;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(n.at * fps)),
            fps,
            config: { damping: 11, stiffness: 260, mass: 0.58 },
          });
          const arrowVal = idx === 0 ? arrow1 : arrow2;
          return (
            <React.Fragment key={n.title}>
              <div
                style={{
                  width: '100%',
                  padding: '28px 34px',
                  borderRadius: 26,
                  backgroundColor: 'rgba(15, 23, 42, 0.96)',
                  border: `3px solid ${lit ? n.color : 'rgba(148,163,184,0.18)'}`,
                  boxShadow: lit ? `0 0 38px ${n.color}30` : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transform: `scale(${lit ? interpolate(pop, [0, 1], [0.88, 1]) * (1 + beatPulse * 0.025) : 0.95})`,
                  opacity: lit ? 1 : 0.25,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                  <Logo size={64} />
                  <div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                      {n.title}
                    </div>
                    <div
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 25,
                        fontWeight: 800,
                        color: n.color,
                        marginTop: 4,
                      }}
                    >
                      {n.sub}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 30,
                    fontWeight: 900,
                    color: n.color,
                  }}
                >
                  0{idx + 1}
                </div>
              </div>

              {idx < 2 && (
                <div
                  style={{
                    height: 68,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: arrowVal > 0 ? 1 : 0.2,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: `${Math.max(12, arrowVal * 46)}px`,
                      borderRadius: 99,
                      background: 'linear-gradient(180deg, #34D399, #4ADE80)',
                      boxShadow: '0 0 18px rgba(74, 222, 128, 0.85)',
                    }}
                  />
                  <svg
                    width="28"
                    height="18"
                    viewBox="0 0 28 18"
                    fill="none"
                    style={{
                      marginTop: -4,
                      transform: `scale(${0.6 + arrowVal * 0.4})`,
                    }}
                  >
                    <path
                      d="M4 3L14 14L24 3"
                      stroke="#4ADE80"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6: ETIKA AKADEMIK (0:42–0:49 · 7.0s) ---------- */
export const ResearchScenePrd: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Magnifying glass glides over PDF page (0.4s -> 3.0s)
  const glassX = interpolate(sec, [0.4, 1.8, 3.0], [-140, 120, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glassY = interpolate(sec, [0.4, 1.8, 3.0], [-50, 20, -10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const verifiedShow = sec >= 2.8;
  const verifiedPop = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.54 },
  });

  const writeProgress = interpolate(sec, [3.9, 5.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#4ADE80',
            letterSpacing: '0.1em',
          }}
        >
          ATURAN WAJIB MAHASISWA
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          Etika Akademik
        </div>
      </div>

      {/* Minimalist PDF Journal Page + Gliding Magnifying Glass + VERIFIED */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 780,
          height: 360,
          borderRadius: 28,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: `3px solid ${verifiedShow ? '#4ADE80' : 'rgba(56, 189, 248, 0.45)'}`,
          padding: '32px 38px',
          boxShadow: verifiedShow
            ? '0 0 46px rgba(74, 222, 128, 0.25)'
            : '0 22px 54px rgba(0, 0, 0, 0.5)',
          overflow: 'hidden',
          marginBottom: 28,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 22,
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
            PDF · DOI: 10.1016/j.ai.2024
          </span>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 18,
              fontWeight: 800,
              color: '#94A3B8',
            }}
          >
            PAPER ASLI
          </span>
        </div>

        {/* Dummy clean journal text lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ height: 22, width: '78%', borderRadius: 8, backgroundColor: 'rgba(248, 250, 252, 0.28)' }} />
          <div style={{ height: 16, width: '96%', borderRadius: 8, backgroundColor: 'rgba(148, 163, 184, 0.2)' }} />
          <div style={{ height: 16, width: '90%', borderRadius: 8, backgroundColor: 'rgba(148, 163, 184, 0.2)' }} />
          <div style={{ height: 16, width: '68%', borderRadius: 8, backgroundColor: 'rgba(74, 222, 128, 0.26)' }} />
          <div style={{ height: 16, width: '88%', borderRadius: 8, backgroundColor: 'rgba(148, 163, 184, 0.18)' }} />
        </div>

        {/* Magnifying Glass */}
        <div
          style={{
            position: 'absolute',
            left: '48%',
            top: '50%',
            transform: `translate(calc(-50% + ${glassX}px), calc(-50% + ${glassY}px))`,
            filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.7))',
          }}
        >
          <svg width="118" height="118" viewBox="0 0 24 24" fill="none">
            <circle cx="10.5" cy="10.5" r="7" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth="2.2" />
            <path d="M16 16L21.5 21.5" stroke="#F8FAFC" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        </div>

        {/* Stamp VERIFIED */}
        {verifiedShow && (
          <div
            style={{
              position: 'absolute',
              right: 30,
              bottom: 26,
              padding: '12px 26px',
              borderRadius: 16,
              backgroundColor: 'rgba(6, 78, 59, 0.96)',
              border: '3px solid #4ADE80',
              color: '#4ADE80',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: '0.08em',
              boxShadow: '0 0 34px rgba(74, 222, 128, 0.55)',
              transform: `rotate(-6deg) scale(${interpolate(verifiedPop, [0, 1], [1.35, 1]) * (1 + beatPulse * 0.03)})`,
            }}
          >
            ✓ VERIFIED
          </div>
        )}
      </div>

      {/* Pen Icon Animates Writing Beside "Tulis Ulang Sendiri" */}
      <div
        style={{
          width: '100%',
          maxWidth: 780,
          padding: '24px 30px',
          borderRadius: 24,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: '2.5px solid rgba(74, 222, 128, 0.55)',
          display: 'flex',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 16,
            backgroundColor: 'rgba(74, 222, 128, 0.16)',
            border: '2px solid #4ADE80',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transform: `translateX(${writeProgress * 12}px) rotate(${writeProgress > 0 && writeProgress < 1 ? Math.sin(sec * 24) * 6 : 0}deg)`,
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20H21M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"
              stroke="#4ADE80"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF', marginBottom: 10 }}>
            Tulis Ulang Sendiri
          </div>
          <div
            style={{
              height: 8,
              borderRadius: 99,
              backgroundColor: 'rgba(148, 163, 184, 0.18)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${writeProgress * 100}%`,
                borderRadius: 99,
                background: 'linear-gradient(90deg, #34D399, #4ADE80)',
                boxShadow: '0 0 16px rgba(74, 222, 128, 0.85)',
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 7: REKAP CEPAT (0:49–0:55 · 6.0s) ---------- */
export const ResearchSceneRecap: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const rows = [
    { Logo: PerplexityLogo, name: 'Perplexity', role: 'Riset Awal', color: '#22D3EE', at: 0.45 },
    { Logo: ElicitLogo, name: 'Elicit', role: 'Paper Asli', color: '#34D399', at: 1.65 },
    { Logo: ConsensusLogo, name: 'Consensus', role: 'Cek Fakta', color: '#4ADE80', at: 2.85 },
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
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#38BDF8',
            letterSpacing: '0.1em',
          }}
        >
          RINGKASAN 3 AI TOOLS
        </div>
        <div style={{ fontSize: 58, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          Rekap Cepat
        </div>
      </div>

      {/* 3 Horizontal Summary Rows Snapping In */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {rows.map((r) => {
          const lit = sec >= r.at;
          const Logo = r.Logo;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(r.at * fps)),
            fps,
            config: { damping: 10, stiffness: 280, mass: 0.56 },
          });
          return (
            <div
              key={r.name}
              style={{
                padding: '26px 30px',
                borderRadius: 24,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: `2.5px solid ${lit ? r.color : 'rgba(148,163,184,0.16)'}`,
                boxShadow: lit ? `0 0 32px ${r.color}28` : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 18,
                transform: `translateX(${lit ? interpolate(pop, [0, 1], [-40, 0]) : -18}px) scale(${lit ? 1 + beatPulse * 0.025 : 0.95})`,
                opacity: lit ? 1 : 0.2,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <Logo size={56} />
                <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
                  {r.name}{' '}
                  <span style={{ color: '#64748B', fontWeight: 700 }}>—</span>{' '}
                  <span style={{ color: r.color }}>{r.role}</span>
                </div>
              </div>
              <div
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #F59E0B 0%, #FACC15 100%)',
                  color: '#091322',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 19,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                [FREEMIUM]
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 8: CTA / PENUTUP (0:55–1:02 · 7.0s) — Template Video Sebelumnya ---------- */
export const ResearchSceneCta: React.FC<{ handle?: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const stickerPop = spring({
    frame: Math.max(0, frame - Math.round(1.7 * fps)),
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.58 },
  });
  const saveCardPop = spring({
    frame: Math.max(0, frame - Math.round(3.4 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });

  const showSticker = sec >= 1.7;
  const showSaveCard = sec >= 3.4;

  const tools = [
    {
      key: '01',
      name: 'Perplexity',
      role: 'Riset Awal',
      color: '#20B8CD',
      Logo: PerplexityLogo,
      at: 0.15,
    },
    {
      key: '02',
      name: 'Elicit',
      role: 'Paper Asli',
      color: '#34D399',
      Logo: ElicitLogo,
      at: 0.5,
    },
    {
      key: '03',
      name: 'Consensus',
      role: 'Cek Fakta',
      color: '#068EF1',
      Logo: ConsensusLogo,
      at: 0.85,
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
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 24,
          fontWeight: 900,
          color: '#38BDF8',
          letterSpacing: '0.06em',
          marginBottom: 16,
        }}
      >
        CEKLIST 3 AI CARI JURNAL ASLI
      </div>

      {/* Ringkasan 3 Tools Resmi */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 14,
          marginBottom: 24,
        }}
      >
        {tools.map((item) => {
          const lit = sec >= item.at;
          const Logo = item.Logo;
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
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 12,
                padding: '20px 14px',
                borderRadius: 22,
                backgroundColor: 'rgba(15, 23, 42, 0.94)',
                border: `2.5px solid ${item.color}`,
                boxShadow: lit ? `0 12px 30px ${item.color}28` : 'none',
                transform: `scale(${lit ? interpolate(pop, [0, 1], [0.86, 1]) : 0.94})`,
                opacity: lit ? 1 : 0.35,
              }}
            >
              <Logo size={60} />
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.1 }}>
                  {item.name}
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 17,
                    fontWeight: 800,
                    color: item.color,
                    marginTop: 4,
                  }}
                >
                  {item.key} · {item.role}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stiker Besar: KOMEN "JURNAL" */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '26px 36px',
          borderRadius: 26,
          backgroundColor: '#FACC15',
          border: '4px solid #FEF08A',
          boxShadow: '0 22px 54px rgba(250, 204, 21, 0.42)',
          textAlign: 'center',
          marginBottom: 22,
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
            fontSize: 56,
            fontWeight: 900,
            color: '#091322',
            lineHeight: 1.05,
            letterSpacing: '0.02em',
          }}
        >
          KOMEN &ldquo;JURNAL&rdquo;
        </div>
        <div
          style={{
            fontSize: 23,
            fontWeight: 800,
            color: '#1E293B',
            marginTop: 6,
          }}
        >
          Tulis di Komen Topik Skripsimu Biar Aku Bantu Carikan!
        </div>
      </div>

      {/* Kartu Penutup Standalone: Save Video + Follow Handle */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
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
            🔖 SIMPAN SEBELUM RISET LAGI
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#F8FAFC', marginTop: 2 }}>
            Biar Sitasi &amp; Daftar Pustakamu 100% Asli!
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
