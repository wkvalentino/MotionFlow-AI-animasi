import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  FigmaLogo,
  StitchLogo,
  SupabaseLogo,
  VercelLogo,
} from './ToolLogos';

/* ------------------------------------------------------------------
 * Animasi Video #10: Bikin Aplikasi Rp0 Pakai Free Tier Sakti
 * Arah Motion:
 * - Latar gelap elegan (#070A11 dark UI + dot matrix & radial spotlight)
 * - 1 kartu fokus utama glassmorphism putih/abu tipis per adegan (tanpa kartu kecil dobel)
 * - Motion besar, tegas & terbaca: shake-in coret merah ke Rp 0, zoom-out papan perakitan,
 *   3D snap + trim-path UI canvas + kursor, deploy beam kilat, silinder DB 3D + paket data,
 *   gembok awan menutup + sirkuit pengunci, serta stempel TOTAL Rp 0/BULAN + 3-frame shake
 * Safe area: padding top 120px, bottom 490px (ruang Maskot & Takarir)
 * ------------------------------------------------------------------ */

const CloudflareLogo: React.FC<{ size?: number }> = ({ size = 60 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#2A1808',
      border: '2px solid #F97316',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none">
      <path
        d="M16.5 17.5H6.2C4.1 17.5 2.5 15.9 2.5 13.9c0-1.8 1.3-3.3 3.1-3.6C6.4 7.7 8.8 6 11.6 6c3.1 0 5.6 2.2 6.1 5.1 2.2.2 3.8 1.8 3.8 3.7 0 1.6-1.4 2.7-3 2.7h-2Z"
        fill="#F97316"
      />
      <path
        d="M17.8 17.5h-6.6l1.3-3.1h5.8c1.1 0 1.9.7 1.9 1.6 0 .9-.8 1.5-2.4 1.5Z"
        fill="#FDBA74"
      />
    </svg>
  </div>
);

const ElegantDarkBackdrop: React.FC<{
  accent?: 'red' | 'green' | 'cyan' | 'amber' | 'neutral';
  pulse?: number;
}> = ({ accent = 'neutral', pulse = 0 }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.7) % 40;

  const topGlow =
    accent === 'green'
      ? 'rgba(34, 197, 94, 0.24)'
      : accent === 'red'
        ? 'rgba(239, 68, 68, 0.22)'
        : accent === 'amber'
          ? 'rgba(250, 204, 21, 0.2)'
          : accent === 'cyan'
            ? 'rgba(56, 189, 248, 0.22)'
            : 'rgba(148, 163, 184, 0.14)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070A11',
        backgroundImage: `
          radial-gradient(circle at 50% 35%, ${topGlow} 0%, rgba(7, 10, 17, 0) 62%),
          radial-gradient(rgba(255, 255, 255, 0.085) 1.2px, transparent 1.2px)
        `,
        backgroundSize: '100% 100%, 40px 40px',
        backgroundPosition: `0 0, 0 ${drift}px`,
        opacity: 0.96 + pulse * 0.04,
        pointerEvents: 'none',
      }}
    />
  );
};

const glassCardStyle = (borderColor = 'rgba(255, 255, 255, 0.24)'): React.CSSProperties => ({
  background:
    'linear-gradient(155deg, rgba(255, 255, 255, 0.115) 0%, rgba(148, 163, 184, 0.05) 100%)',
  border: `2px solid ${borderColor}`,
  boxShadow:
    '0 28px 70px rgba(0, 0, 0, 0.5), inset 0 1.5px 0 rgba(255, 255, 255, 0.28)',
  backdropFilter: 'blur(18px)',
});

const Rp0Pill: React.FC<{ large?: boolean }> = ({ large }) => (
  <div
    style={{
      padding: large ? '10px 24px' : '7px 16px',
      borderRadius: 999,
      backgroundColor: 'rgba(34, 197, 94, 0.2)',
      border: '2.5px solid #4ADE80',
      boxShadow: '0 0 24px rgba(74, 222, 128, 0.38)',
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: large ? 24 : 18,
      fontWeight: 900,
      color: '#4ADE80',
      letterSpacing: '0.04em',
      flexShrink: 0,
    }}
  >
    Rp 0
  </div>
);

interface LimitItem {
  tool: string;
  limit: string;
  accent: string;
  warn?: string;
}

const FreeTierLimitBar: React.FC<{
  items: LimitItem[];
  appearAtSec?: number;
}> = ({ items, appearAtSec = 0.85 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barIn = spring({
    frame: Math.max(0, frame - Math.round(appearAtSec * fps)),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.65 },
  });
  const isVisible = frame >= Math.round(appearAtSec * fps);

  return (
    <div
      style={{
        marginTop: 22,
        borderRadius: 22,
        backgroundColor: 'rgba(15, 23, 42, 0.78)',
        border: '1.5px solid rgba(255, 255, 255, 0.14)',
        padding: '18px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        opacity: isVisible ? barIn : 0,
        transform: `translateY(${isVisible ? interpolate(barIn, [0, 1], [18, 0]) : 18}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
          paddingBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            fontWeight: 900,
            color: '#94A3B8',
            letterSpacing: '0.12em',
          }}
        >
          BATASAN PAKET GRATIS
        </span>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 15,
            fontWeight: 800,
            color: '#4ADE80',
          }}
        >
          TANPA KARTU KREDIT
        </span>
      </div>

      {items.map((item) => (
        <div
          key={item.tool}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: item.accent,
                boxShadow: `0 0 10px ${item.accent}`,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 900,
                color: '#F8FAFC',
              }}
            >
              {item.tool}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 18,
                fontWeight: 800,
                color: item.accent,
              }}
            >
              {item.limit}
            </span>
            {item.warn && (
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#FDE047',
                  backgroundColor: 'rgba(250, 204, 21, 0.12)',
                  border: '1px solid rgba(250, 204, 21, 0.38)',
                  borderRadius: 8,
                  padding: '3px 9px',
                }}
              >
                {item.warn}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------- SCENE 1: HOOK — SHAKE-IN Rp 2.000.000 -> CORET MERAH -> Rp 0 ---------- */
export const FreeTierSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const priceIn = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 280, mass: 0.6 },
  });
  const shakeDecay = interpolate(sec, [0, 0.45], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 1.95) * 16 * shakeDecay;
  const shakeY = Math.cos(frame * 2.5) * 7 * shakeDecay;

  const strikePct = interpolate(sec, [1.0, 1.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dropProgress = spring({
    frame: Math.max(0, frame - Math.round(1.58 * fps)),
    fps,
    config: { damping: 9.5, stiffness: 240, mass: 0.62 },
  });
  const isDropped = sec >= 1.58;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <ElegantDarkBackdrop accent={isDropped ? 'green' : 'red'} pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 52px 490px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            ...glassCardStyle(isDropped ? 'rgba(74, 222, 128, 0.55)' : 'rgba(239, 68, 68, 0.5)'),
            width: '100%',
            maxWidth: 880,
            borderRadius: 38,
            padding: '58px 44px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 24,
              fontWeight: 900,
              color: '#CBD5E1',
              letterSpacing: '0.14em',
              marginBottom: 28,
            }}
          >
            DEPLOY PROJECT MAHASISWA
          </div>

          {/* Harga Rp 2.000.000 shake-in + coret merah + merosot */}
          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              transform: `translate(${shakeX}px, ${
                shakeY + (isDropped ? interpolate(dropProgress, [0, 1], [0, 48]) : 0)
              }px) scale(${
                interpolate(priceIn, [0, 1], [0.75, 1]) *
                (isDropped ? interpolate(dropProgress, [0, 1], [1, 0.62]) : 1)
              })`,
              opacity: isDropped ? interpolate(dropProgress, [0, 1], [1, 0.34]) : 1,
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 86,
                fontWeight: 900,
                color: '#F87171',
                lineHeight: 1.04,
                letterSpacing: '-0.02em',
              }}
            >
              Rp 2.000.000
            </div>

            {strikePct > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: -16,
                  right: -16,
                  top: '50%',
                  height: 12,
                  borderRadius: 99,
                  backgroundColor: '#EF4444',
                  boxShadow: '0 0 26px rgba(239, 68, 68, 0.8)',
                  transform: `translateY(-50%) rotate(-4deg) scaleX(${strikePct})`,
                  transformOrigin: 'left center',
                }}
              />
            )}
          </div>

          {/* Drop ke Rp 0 Hijau Neon */}
          <div
            style={{
              marginTop: isDropped ? 8 : 0,
              height: isDropped ? 156 : 0,
              overflow: 'visible',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: isDropped ? dropProgress : 0,
              transform: `translateY(${isDropped ? interpolate(dropProgress, [0, 1], [-52, 0]) : -30}px) scale(${
                isDropped ? interpolate(dropProgress, [0, 1], [0.64, 1]) * (1 + beatPulse * 0.035) : 0.7
              })`,
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 132,
                fontWeight: 900,
                color: '#4ADE80',
                lineHeight: 1,
                textShadow: '0 0 48px rgba(74, 222, 128, 0.6)',
              }}
            >
              Rp 0
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 28,
              fontWeight: 800,
              color: isDropped ? '#86EFAC' : '#E2E8F0',
            }}
          >
            {isDropped
              ? 'Nggak Perlu Modal Jutaan Buat Project Beneran!'
              : 'Biaya Server, Database & Tools Bulanan'}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2: ZOOM-OUT KE GRID KOSONG 4 SLOT PAPAN PERAKITAN ---------- */
export const FreeTierSceneGrid: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const zoomOut = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.8 },
  });

  const slots = [
    { num: '01', name: 'DESAIN UI', at: 0.65, color: '#38BDF8' },
    { num: '02', name: 'HOSTING', at: 1.3, color: '#4ADE80' },
    { num: '03', name: 'DATABASE', at: 1.95, color: '#3ECF8E' },
    { num: '04', name: 'LOGIN & FILE', at: 2.6, color: '#FACC15' },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <ElegantDarkBackdrop accent="cyan" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 52px 490px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${interpolate(zoomOut, [0, 1], [1.26, 1])})`,
          opacity: zoomOut,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#94A3B8',
            letterSpacing: '0.14em',
            marginBottom: 8,
          }}
        >
          PAPAN PERAKITAN PROJECT
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 900,
            color: '#F8FAFC',
            lineHeight: 1.08,
            textAlign: 'center',
            marginBottom: 32,
          }}
        >
          STACK GRATIS <span style={{ color: '#4ADE80' }}>2026</span>
        </div>

        {/* 4 Kotak Slot Garis Putus-Putus Menyala Berurutan */}
        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 22,
            width: '100%',
            maxWidth: 880,
          }}
        >
          {slots.map((slot) => {
            const lit = sec >= slot.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(slot.at * fps)),
              fps,
              config: { damping: 10, stiffness: 260, mass: 0.58 },
            });
            return (
              <div
                key={slot.num}
                style={{
                  height: 220,
                  borderRadius: 30,
                  background: lit
                    ? 'linear-gradient(155deg, rgba(255, 255, 255, 0.1) 0%, rgba(148, 163, 184, 0.04) 100%)'
                    : 'rgba(255, 255, 255, 0.02)',
                  border: `3px dashed ${lit ? slot.color : 'rgba(148, 163, 184, 0.22)'}`,
                  boxShadow: lit ? `0 0 38px ${slot.color}30` : 'none',
                  padding: '28px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: `scale(${lit ? interpolate(pop, [0, 1], [0.88, 1]) : 0.95})`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 22,
                      fontWeight: 900,
                      color: lit ? slot.color : '#64748B',
                    }}
                  >
                    SLOT {slot.num}
                  </span>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 99,
                      backgroundColor: lit ? slot.color : '#334155',
                      boxShadow: lit ? `0 0 16px ${slot.color}` : 'none',
                    }}
                  />
                </div>
                <div style={{ fontSize: 32, fontWeight: 900, color: lit ? '#F8FAFC' : '#64748B' }}>
                  {slot.name}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3: KARTU 1 SNAP DARI KIRI (ROTASI 3D + TRIM PATH UI + KURSOR) ---------- */
export const FreeTierSceneUi: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Snap tegas dari kiri dengan rotasi 3D + spring overshoot
  const cardIn = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 210, mass: 0.7 },
  });

  // Kanvas UI menggambar garis sendiri (trim path berurutan)
  const frameDraw = interpolate(sec, [0.4, 1.4], [1400, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const block1Draw = interpolate(sec, [1.2, 2.0], [700, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const block2Draw = interpolate(sec, [1.8, 2.7], [700, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fillIn = interpolate(sec, [2.5, 3.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Kursor bergerak menggambar di kanvas
  const cursorX = interpolate(sec, [0.4, 1.4, 2.2, 3.0], [60, 680, 260, 620], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(sec, [0.4, 1.4, 2.2, 3.0], [40, 80, 220, 290], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <ElegantDarkBackdrop accent="cyan" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            borderRadius: 38,
            padding: '32px 36px',
            ...glassCardStyle('rgba(56, 189, 248, 0.45)'),
            transform: `perspective(1100px) translateX(${interpolate(cardIn, [0, 1], [-720, 0])}px) rotateY(${interpolate(cardIn, [0, 1], [26, 0])}deg) scale(${interpolate(cardIn, [0, 1], [0.88, 1])})`,
          }}
        >
          {/* Header Kartu 1 + Badge Rp 0 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <FigmaLogo size={64} />
              <StitchLogo size={64} />
              <div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 19,
                    fontWeight: 900,
                    color: '#38BDF8',
                    letterSpacing: '0.1em',
                  }}
                >
                  01 · UI DESIGN
                </div>
                <div style={{ fontSize: 40, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.08 }}>
                  Figma / Stitch
                </div>
              </div>
            </div>
            <Rp0Pill large />
          </div>

          {/* Kanvas UI Besar Menggambar Garis Sendiri */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: 'rgba(7, 10, 17, 0.88)',
              border: '2px solid rgba(255, 255, 255, 0.16)',
              padding: '18px 22px',
            }}
          >
            <svg width="100%" height="285" viewBox="0 0 740 340" fill="none">
              {/* Bingkai Website */}
              <rect
                x="14"
                y="14"
                width="712"
                height="312"
                rx="20"
                stroke="#38BDF8"
                strokeWidth="4"
                strokeDasharray="1400"
                strokeDashoffset={frameDraw}
              />
              {/* Navbar */}
              <line
                x1="14"
                y1="72"
                x2="726"
                y2="72"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="3"
                strokeDasharray="800"
                strokeDashoffset={frameDraw}
              />
              {/* Sidebar */}
              <rect
                x="38"
                y="96"
                width="175"
                height="204"
                rx="14"
                fill={`rgba(162, 89, 255, ${0.14 * fillIn})`}
                stroke="#A259FF"
                strokeWidth="3.5"
                strokeDasharray="700"
                strokeDashoffset={block1Draw}
              />
              {/* Hero Card */}
              <rect
                x="236"
                y="96"
                width="464"
                height="112"
                rx="14"
                fill={`rgba(74, 222, 128, ${0.15 * fillIn})`}
                stroke="#4ADE80"
                strokeWidth="3.5"
                strokeDasharray="700"
                strokeDashoffset={block1Draw}
              />
              {/* 2 Feature Cards */}
              <rect
                x="236"
                y="228"
                width="220"
                height="72"
                rx="14"
                fill={`rgba(250, 204, 21, ${0.14 * fillIn})`}
                stroke="#FACC15"
                strokeWidth="3.5"
                strokeDasharray="700"
                strokeDashoffset={block2Draw}
              />
              <rect
                x="480"
                y="228"
                width="220"
                height="72"
                rx="14"
                fill={`rgba(56, 189, 248, ${0.14 * fillIn})`}
                stroke="#38BDF8"
                strokeWidth="3.5"
                strokeDasharray="700"
                strokeDashoffset={block2Draw}
              />

              {/* Kursor Gambar Aktif */}
              {sec >= 0.35 && sec <= 3.3 && (
                <g transform={`translate(${cursorX}, ${cursorY})`}>
                  <path
                    d="M0 0 L18 10 L10 13 L7 21 Z"
                    fill="#FACC15"
                    stroke="#070A11"
                    strokeWidth="2"
                  />
                </g>
              )}
            </svg>
          </div>

          <FreeTierLimitBar
            appearAtSec={0.85}
            items={[
              {
                tool: 'Figma Gratis',
                limit: '3 file tim · Draft pribadi bebas',
                accent: '#A259FF',
                warn: 'Tanpa Dev Mode',
              },
              {
                tool: 'Google Stitch',
                limit: 'Kredit gratis · Reset setiap hari',
                accent: '#38BDF8',
              },
            ]}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4: KARTU 2 SNAP DARI KANAN + KILAT DEPLOY KILAT (TANPA KARTU DOBEL) ---------- */
export const FreeTierSceneHosting: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Kartu 2 snap tegas dari kanan dengan rotasi 3D ringan
  const card2In = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 225, mass: 0.65 },
  });

  // Progress bar deploy cepat (0.45s -> 1.35s)
  const deployPct = interpolate(sec, [0.45, 1.35], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Efek kilat menyapu kartu saat deploy selesai (1.3s -> 1.95s)
  const boltSweep = interpolate(sec, [1.3, 1.95], [-260, 1020], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const deployedLit = sec >= 1.45;
  const livePop = spring({
    frame: Math.max(0, frame - Math.round(1.45 * fps)),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <ElegantDarkBackdrop accent="green" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            width: '100%',
            maxWidth: 880,
            borderRadius: 38,
            padding: '40px 42px',
            ...glassCardStyle(deployedLit ? 'rgba(74, 222, 128, 0.62)' : 'rgba(255, 255, 255, 0.28)'),
            transform: `perspective(1100px) translateX(${interpolate(card2In, [0, 1], [740, 0])}px) rotateY(${interpolate(card2In, [0, 1], [-24, 0])}deg) scale(${interpolate(card2In, [0, 1], [0.88, 1])})`,
          }}
        >
          {/* Kilatan cahaya cepat diagonal */}
          {sec >= 1.25 && sec <= 2.05 && (
            <div
              style={{
                position: 'absolute',
                top: -50,
                bottom: -50,
                left: boltSweep,
                width: 170,
                background:
                  'linear-gradient(90deg, transparent, rgba(74, 222, 128, 0.5), rgba(255,255,255,0.75), transparent)',
                transform: 'skewX(-18deg)',
                pointerEvents: 'none',
              }}
            />
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <VercelLogo size={68} />
              <CloudflareLogo size={68} />
              <div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    color: '#4ADE80',
                    letterSpacing: '0.1em',
                  }}
                >
                  02 · HOSTING &amp; DEPLOY
                </div>
                <div style={{ fontSize: 42, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.08 }}>
                  Vercel / Cloudflare
                </div>
              </div>
            </div>
            <Rp0Pill large />
          </div>

          {/* Visual Deploy Pipeline & Live URL */}
          <div
            style={{
              borderRadius: 26,
              backgroundColor: 'rgba(7, 10, 17, 0.88)',
              border: `2px solid ${deployedLit ? 'rgba(74, 222, 128, 0.55)' : 'rgba(255, 255, 255, 0.14)'}`,
              padding: '30px 32px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 26,
                  fontWeight: 900,
                  color: deployedLit ? '#4ADE80' : '#FACC15',
                }}
              >
                {deployedLit ? '⚡ LIVE IN 0.8s' : '▸ DEPLOYING BUILD...'}
              </span>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 28,
                  fontWeight: 900,
                  color: '#F8FAFC',
                }}
              >
                {Math.round(deployPct)}%
              </span>
            </div>

            {/* Progress Bar Kilat */}
            <div
              style={{
                height: 22,
                borderRadius: 999,
                backgroundColor: '#1E293B',
                overflow: 'hidden',
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${deployPct}%`,
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #38BDF8, #4ADE80)',
                  boxShadow: '0 0 22px rgba(74, 222, 128, 0.6)',
                }}
              />
            </div>

            {/* Bar URL Online + SSL */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '18px 24px',
                borderRadius: 18,
                backgroundColor: deployedLit ? 'rgba(34, 197, 94, 0.16)' : 'rgba(255,255,255,0.04)',
                border: `2px solid ${deployedLit ? '#4ADE80' : 'rgba(255,255,255,0.1)'}`,
                transform: `scale(${deployedLit ? interpolate(livePop, [0, 1], [0.92, 1]) : 1})`,
              }}
            >
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 23, fontWeight: 800, color: '#E2E8F0' }}>
                🔒 https://project-kamu.vercel.app
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 900, color: '#4ADE80' }}>
                AMAN &amp; GRATIS ✓
              </div>
            </div>
          </div>

          <FreeTierLimitBar
            appearAtSec={1.0}
            items={[
              {
                tool: 'Vercel Gratis',
                limit: '100 GB kuota akses per bulan',
                accent: '#E2E8F0',
                warn: 'Non-Komersial',
              },
              {
                tool: 'Cloudflare Pages',
                limit: 'Akses tanpa batas · 500 build per bulan',
                accent: '#FB923C',
              },
            ]}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 5: KARTU 3 SNAP DARI BAWAH + SILINDER DB 3D MEMANTUL + GARIS DATA ---------- */
export const FreeTierSceneBackend: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const card3In = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 220, mass: 0.68 },
  });
  const disc1 = spring({
    frame: Math.max(0, frame - Math.round(0.3 * fps)),
    fps,
    config: { damping: 7, stiffness: 260, mass: 0.6 },
  });
  const disc2 = spring({
    frame: Math.max(0, frame - Math.round(0.55 * fps)),
    fps,
    config: { damping: 7, stiffness: 260, mass: 0.6 },
  });
  const disc3 = spring({
    frame: Math.max(0, frame - Math.round(0.8 * fps)),
    fps,
    config: { damping: 7, stiffness: 260, mass: 0.6 },
  });

  // Garis data tersambung ke aplikasi & mengalirkan paket data
  const wireDraw = interpolate(sec, [0.9, 1.8], [320, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pkt = (sec * 1.15) % 1;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <ElegantDarkBackdrop accent="green" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            borderRadius: 38,
            padding: '40px 42px',
            ...glassCardStyle('rgba(62, 207, 142, 0.55)'),
            transform: `translateY(${interpolate(card3In, [0, 1], [620, 0])}px) scale(${interpolate(card3In, [0, 1], [0.88, 1])})`,
          }}
        >
          {/* Header Kartu 3 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <SupabaseLogo size={68} />
              <div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    color: '#3ECF8E',
                    letterSpacing: '0.1em',
                  }}
                >
                  03 · DATABASE
                </div>
                <div style={{ fontSize: 42, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.08 }}>
                  Supabase Postgres
                </div>
              </div>
            </div>
            <Rp0Pill large />
          </div>

          {/* Visual Besar: App Node -> Kabel Data Mengalir -> Silinder Database 3D Memantul */}
          <div
            style={{
              borderRadius: 26,
              backgroundColor: 'rgba(7, 10, 17, 0.88)',
              border: '2px solid rgba(62, 207, 142, 0.35)',
              padding: '34px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            {/* Node Aplikasi */}
            <div
              style={{
                width: 210,
                padding: '24px 18px',
                borderRadius: 22,
                backgroundColor: 'rgba(56, 189, 248, 0.14)',
                border: '2.5px solid #38BDF8',
                textAlign: 'center',
                flexShrink: 0,
              }}
            >
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 900, color: '#38BDF8' }}>
                WEB APP
              </div>
              <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 6 }}>
                Vercel / Hosting
              </div>
            </div>

            {/* Pipa Garis Data Bercahaya */}
            <svg width="240" height="70" viewBox="0 0 240 70" fill="none" style={{ flex: 1 }}>
              <line
                x1="8"
                y1="35"
                x2="232"
                y2="35"
                stroke="#3ECF8E"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="320"
                strokeDashoffset={wireDraw}
              />
              {sec >= 1.5 && (
                <>
                  <circle cx={14 + pkt * 212} cy="35" r="9" fill="#4ADE80" />
                  <circle cx={14 + ((pkt + 0.5) % 1) * 212} cy="35" r="7" fill="#FACC15" />
                </>
              )}
            </svg>

            {/* Silinder Database 3D 3-Tier Memantul Masuk */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <svg width="160" height="175" viewBox="0 0 160 175" fill="none">
                {/* Tier Bawah */}
                <g transform={`translate(0, ${interpolate(disc1, [0, 1], [35, 0])}) scale(${interpolate(disc1, [0, 1], [0.6, 1])})`} style={{ transformOrigin: '80px 135px' }}>
                  <path d="M22 108 V142 C22 155 138 155 138 142 V108" fill="rgba(16, 185, 129, 0.25)" stroke="#3ECF8E" strokeWidth="4" />
                  <ellipse cx="80" cy="108" rx="58" ry="18" fill="#0D2920" stroke="#3ECF8E" strokeWidth="4" />
                </g>
                {/* Tier Tengah */}
                <g transform={`translate(0, ${interpolate(disc2, [0, 1], [35, 0])}) scale(${interpolate(disc2, [0, 1], [0.6, 1])})`} style={{ transformOrigin: '80px 92px' }}>
                  <path d="M22 68 V100 C22 113 138 113 138 100 V68" fill="rgba(16, 185, 129, 0.3)" stroke="#3ECF8E" strokeWidth="4" />
                  <ellipse cx="80" cy="68" rx="58" ry="18" fill="#0F3529" stroke="#4ADE80" strokeWidth="4" />
                </g>
                {/* Tier Atas */}
                <g transform={`translate(0, ${interpolate(disc3, [0, 1], [35, 0])}) scale(${interpolate(disc3, [0, 1], [0.6, 1])})`} style={{ transformOrigin: '80px 44px' }}>
                  <path d="M22 28 V60 C22 73 138 73 138 60 V28" fill="rgba(74, 222, 128, 0.35)" stroke="#4ADE80" strokeWidth="4" />
                  <ellipse cx="80" cy="28" rx="58" ry="18" fill="#144434" stroke="#86EFAC" strokeWidth="4" />
                </g>
              </svg>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 900, color: '#4ADE80' }}>
                500 MB DATABASE
              </div>
            </div>
          </div>

          <FreeTierLimitBar
            appearAtSec={0.85}
            items={[
              {
                tool: 'Ruang Data',
                limit: '500 MB data · 5 GB transfer per bulan',
                accent: '#3ECF8E',
              },
              {
                tool: 'Proyek Aktif',
                limit: 'Maksimal 2 proyek gratis',
                accent: '#4ADE80',
                warn: 'Jeda jika 7 hari sepi',
              },
            ]}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6: KARTU 4 SNAP DARI ATAS + GEMBOK & AWAN MENGUNCI ALUR UTUH ---------- */
export const FreeTierSceneAuth: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const card4In = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 230, mass: 0.65 },
  });
  const spinIn = spring({
    frame: Math.max(0, frame - Math.round(0.2 * fps)),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.65 },
  });
  const shackleClose = interpolate(sec, [0.9, 1.2], [-14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ringDraw = interpolate(sec, [1.0, 2.0], [1100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const locked = sec >= 1.2;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <ElegantDarkBackdrop accent="amber" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            borderRadius: 38,
            padding: '40px 42px',
            ...glassCardStyle(locked ? 'rgba(250, 204, 21, 0.65)' : 'rgba(255, 255, 255, 0.25)'),
            transform: `translateY(${interpolate(card4In, [0, 1], [-520, 0])}px) scale(${interpolate(card4In, [0, 1], [0.88, 1])})`,
          }}
        >
          {/* Header Kartu 4 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 }}>
            <div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#FACC15',
                  letterSpacing: '0.1em',
                }}
              >
                04 · LOGIN &amp; PENYIMPANAN
              </div>
              <div style={{ fontSize: 42, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.08 }}>
                Bawaan Supabase
              </div>
            </div>
            <Rp0Pill large />
          </div>

          {/* Mekanisme Besar: Gembok + Awan Berputar Mengunci 4 Node Alur */}
          <div
            style={{
              borderRadius: 26,
              backgroundColor: 'rgba(7, 10, 17, 0.88)',
              border: `2px solid ${locked ? 'rgba(250, 204, 21, 0.5)' : 'rgba(255,255,255,0.14)'}`,
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {/* Gembok & Awan Berputar Masuk */}
            <div
              style={{
                width: 146,
                height: 146,
                borderRadius: 999,
                backgroundColor: locked ? 'rgba(250, 204, 21, 0.16)' : 'rgba(56, 189, 248, 0.12)',
                border: `3.5px solid ${locked ? '#FACC15' : '#38BDF8'}`,
                boxShadow: locked ? '0 0 42px rgba(250, 204, 21, 0.4)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `rotate(${interpolate(spinIn, [0, 1], [-180, 0])}deg) scale(${interpolate(spinIn, [0, 1], [0.55, 1])})`,
              }}
            >
              <svg width="96" height="96" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 17.5h12a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 8.2 9.1 3.5 3.5 0 0 0 6 17.5Z"
                  stroke="#38BDF8"
                  strokeWidth="1.9"
                />
                {/* Shackle Gembok Menutup */}
                <path
                  d="M9.8 13.5V11.2a2.2 2.2 0 0 1 4.4 0v2.3"
                  stroke="#FACC15"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  transform={`translate(0, ${shackleClose})`}
                />
                <rect x="8.8" y="13.5" width="6.4" height="5" rx="1.2" fill="#FACC15" />
              </svg>
            </div>

            {/* Sirkuit Garis Alur Mengunci 4 Tahap */}
            <svg width="100%" height="84" viewBox="0 0 740 84" fill="none">
              <line
                x1="74"
                y1="42"
                x2="666"
                y2="42"
                stroke="#4ADE80"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="1100"
                strokeDashoffset={ringDraw}
              />
              {[
                { x: 74, label: 'DESAIN', color: '#38BDF8' },
                { x: 271, label: 'HOSTING', color: '#4ADE80' },
                { x: 468, label: 'DATA', color: '#3ECF8E' },
                { x: 666, label: 'LOGIN', color: '#FACC15' },
              ].map((n) => (
                <g key={n.label}>
                  <circle
                    cx={n.x}
                    cy="42"
                    r="36"
                    fill="#0B1220"
                    stroke={locked ? n.color : '#475569'}
                    strokeWidth="3.5"
                  />
                  <text
                    x={n.x}
                    y="47"
                    textAnchor="middle"
                    fill={locked ? n.color : '#94A3B8'}
                    fontSize="13"
                    fontWeight="900"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <FreeTierLimitBar
            appearAtSec={0.95}
            items={[
              {
                tool: 'Fitur Login',
                limit: '50.000 pengguna aktif per bulan',
                accent: '#FACC15',
              },
              {
                tool: 'Simpan File',
                limit: '1 GB total · 50 MB per file',
                accent: '#38BDF8',
              },
            ]}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 7: GRID KOMPAK + STEMPEL HIJAU HANTAM LAYAR (3 FRAME GETAR) + BOOKMARK ---------- */
export const FreeTierSceneCta: React.FC<{ handle: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const compactIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  // Stempel hijau menghantam layar (scale 2.5 -> 1.0)
  const impactStartSec = 0.6;
  const impactEndSec = 0.88;
  const stampHitFrame = Math.round(impactEndSec * fps);

  const stampScale = interpolate(
    sec,
    [impactStartSec, impactEndSec],
    [2.5, 1.0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const stampOpacity = interpolate(
    sec,
    [impactStartSec - 0.05, impactStartSec + 0.05],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Efek getar tepat 3 frame saat stempel menghantam layar
  const framesAfterHit = frame - stampHitFrame;
  const shakeX =
    framesAfterHit === 0 ? -14 : framesAfterHit === 1 ? 11 : framesAfterHit === 2 ? -6 : 0;
  const shakeY =
    framesAfterHit === 0 ? 11 : framesAfterHit === 1 ? -9 : framesAfterHit === 2 ? 5 : 0;

  const bookmarkBlink = sec >= 1.3 ? 0.45 + 0.55 * Math.sin(sec * 9) : 0;
  const ctaIn = spring({
    frame: Math.max(0, frame - Math.round(1.2 * fps)),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.65 },
  });

  const logos = [
    { label: 'DESAIN UI', icon: <FigmaLogo size={54} /> },
    { label: 'HOSTING', icon: <VercelLogo size={54} /> },
    { label: 'DATABASE', icon: <SupabaseLogo size={54} /> },
    { label: 'LOGIN & FILE', icon: <StitchLogo size={54} /> },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', transform: `translate(${shakeX}px, ${shakeY}px)` }}>
      <ElegantDarkBackdrop accent="green" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '120px 52px 490px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* 4 Ikon Logo Mengecil ke Tengah Di Balik Stempel */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 780,
            transform: `scale(${interpolate(compactIn, [0, 1], [1.14, 0.92])})`,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 18,
              opacity: 0.48,
            }}
          >
            {logos.map((s) => (
              <div
                key={s.label}
                style={{
                  ...glassCardStyle('rgba(255, 255, 255, 0.16)'),
                  borderRadius: 24,
                  padding: '24px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                }}
              >
                {s.icon}
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    color: '#E2E8F0',
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Stempel Hijau Menghantam Layar */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              opacity: stampOpacity,
              transform: `rotate(-5deg) scale(${stampScale})`,
            }}
          >
            <div
              style={{
                padding: '24px 44px',
                borderRadius: 26,
                backgroundColor: 'rgba(6, 32, 20, 0.94)',
                border: '6px solid #4ADE80',
                boxShadow: '0 0 64px rgba(74, 222, 128, 0.7)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 54,
                  fontWeight: 900,
                  color: '#4ADE80',
                  letterSpacing: '0.04em',
                  lineHeight: 1.05,
                }}
              >
                TOTAL: Rp 0/BULAN
              </div>
            </div>
          </div>
        </div>

        {/* CTA Save + Bookmark Berkedip */}
        <div
          style={{
            marginTop: 34,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '20px 38px',
            borderRadius: 999,
            backgroundColor: '#22C55E',
            color: '#051B11',
            boxShadow: '0 0 46px rgba(34, 197, 94, 0.5)',
            opacity: sec >= 1.15 ? ctaIn : 0,
            transform: `scale(${sec >= 1.15 ? interpolate(ctaIn, [0, 1], [0.85, 1]) * (1 + beatPulse * 0.03) : 0.9})`,
          }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill={bookmarkBlink > 0.5 ? '#051B11' : 'none'}
            stroke="#051B11"
            strokeWidth="2.6"
            style={{ opacity: 0.6 + bookmarkBlink * 0.4 }}
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span style={{ fontSize: 32, fontWeight: 900 }}>
            Save biar nggak lupa!
          </span>
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 800,
            color: '#86EFAC',
            opacity: sec >= 1.35 ? ctaIn : 0,
          }}
        >
          Follow {handle || '@waveno.ai'} · Mulai Project Barumu
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
