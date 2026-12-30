import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const DISPLAY_FONT: React.CSSProperties = {
  fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
};

const MONO_FONT: React.CSSProperties = {
  fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
};

const GOLD = '#FACC15';
const GOLD_SOFT = '#FEF08A';
const CYAN = '#38BDF8';
const EMERALD = '#10B981';
const CORAL = '#F43F5E';

const SAFE_CONTAINER: React.CSSProperties = {
  paddingTop: 148,
  paddingBottom: 438,
  paddingLeft: 76,
  paddingRight: 76,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

const Backdrop: React.FC<{
  accent: string;
  secondary?: string;
  beatPulse: number;
}> = ({ accent, secondary = CYAN, beatPulse }) => (
  <AbsoluteFill
    style={{
      background:
        'radial-gradient(circle at 50% 24%, #13213F 0%, #091224 58%, #040814 100%)',
    }}
  >
    {/* Subtle dot-grid */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'radial-gradient(rgba(148, 163, 184, 0.16) 1.5px, transparent 1.5px)',
        backgroundSize: '42px 42px',
      }}
    />
    {/* Primary ambient glow */}
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '28%',
        width: 820,
        height: 820,
        transform: `translate(-50%, -50%) scale(${1 + beatPulse * 0.08})`,
        borderRadius: 999,
        background: `radial-gradient(circle, ${accent}33 0%, ${accent}00 70%)`,
        pointerEvents: 'none',
      }}
    />
    {/* Secondary soft lower accent */}
    <div
      style={{
        position: 'absolute',
        right: -120,
        bottom: 180,
        width: 560,
        height: 560,
        borderRadius: 999,
        background: `radial-gradient(circle, ${secondary}22 0%, ${secondary}00 70%)`,
        pointerEvents: 'none',
      }}
    />
  </AbsoluteFill>
);

const GLASS_CARD: React.CSSProperties = {
  backgroundColor: 'rgba(12, 22, 44, 0.78)',
  border: '1.5px solid rgba(148, 163, 184, 0.2)',
  borderRadius: 28,
  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
  backdropFilter: 'blur(12px)',
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: HOOK MAHASISWA (0.0 – 8.0s)                                       */
/* -------------------------------------------------------------------------- */
export const MhsSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const badgeIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.72 },
  });
  const titleIn = spring({
    frame: Math.max(0, frame - Math.round(0.28 * fps)),
    fps,
    config: { damping: 15, stiffness: 165, mass: 0.8 },
  });
  const cardIn = spring({
    frame: Math.max(0, frame - Math.round(1.05 * fps)),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.78 },
  });
  const dateIn = spring({
    frame: Math.max(0, frame - Math.round(2.3 * fps)),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.75 },
  });

  const stampScale = 1 + (sec > 1.2 && sec < 1.65 ? beatPulse * 0.08 : beatPulse * 0.025);

  return (
    <AbsoluteFill>
      <Backdrop accent={GOLD} secondary={CORAL} beatPulse={beatPulse} />
      <AbsoluteFill style={{ ...SAFE_CONTAINER, gap: 36 }}>
        {/* Partner badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 28px',
            borderRadius: 999,
            backgroundColor: 'rgba(250, 204, 21, 0.14)',
            border: '1.5px solid rgba(250, 204, 21, 0.45)',
            opacity: badgeIn,
            transform: `translateY(${(1 - badgeIn) * -18}px)`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: GOLD,
              boxShadow: `0 0 14px ${GOLD}`,
            }}
          />
          <span
            style={{
              ...MONO_FONT,
              fontSize: 24,
              fontWeight: 700,
              color: GOLD_SOFT,
              letterSpacing: '0.06em',
            }}
          >
            DBS FOUNDATION × DICODING
          </span>
        </div>

        {/* Main Hook Headline */}
        <div
          style={{
            textAlign: 'center',
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 28}px)`,
          }}
        >
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 48,
              fontWeight: 700,
              color: '#E2E8F0',
              letterSpacing: '0.02em',
              marginBottom: 8,
            }}
          >
            KHUSUS MAHASISWA
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 82,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            BEASISWA AI
          </div>
        </div>

        {/* Hero 100% GRATIS Glass Card */}
        <div
          style={{
            ...GLASS_CARD,
            borderColor: 'rgba(250, 204, 21, 0.5)',
            padding: '38px 58px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: cardIn,
            transform: `scale(${(0.75 + cardIn * 0.25) * stampScale})`,
            boxShadow: `0 28px 80px rgba(250, 204, 21, 0.16)`,
          }}
        >
          <span
            style={{
              ...DISPLAY_FONT,
              fontSize: 92,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              color: GOLD,
              lineHeight: 1,
            }}
          >
            100% GRATIS
          </span>
          <span
            style={{
              ...DISPLAY_FONT,
              fontSize: 29,
              fontWeight: 600,
              color: '#CBD5E1',
            }}
          >
            AI Camp · Masih Buka Buat Kamu!
          </span>
        </div>

        {/* Status ribbon */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '16px 32px',
            borderRadius: 18,
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            border: '1.5px solid rgba(16, 185, 129, 0.45)',
            opacity: dateIn,
            transform: `translateY(${(1 - dateIn) * 20}px)`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: EMERALD,
              boxShadow: `0 0 14px ${EMERALD}`,
            }}
          />
          <span
            style={{
              ...MONO_FONT,
              fontSize: 26,
              fontWeight: 700,
              color: '#A7F3D0',
            }}
          >
            Daftar s/d 31 Jan 2027
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: AI ENGINEER & DATA SCIENCE (8.0 – 16.3s)                          */
/* -------------------------------------------------------------------------- */
export const MhsSceneTracks: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.72 },
  });
  const card1 = spring({
    frame: Math.max(0, frame - Math.round(0.75 * fps)),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.75 },
  });
  const card2 = spring({
    frame: Math.max(0, frame - Math.round(1.9 * fps)),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.75 },
  });
  const bottomStrip = spring({
    frame: Math.max(0, frame - Math.round(4.1 * fps)),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.78 },
  });

  const tracks = [
    {
      title: 'AI Engineer',
      desc: 'Bikin sistem pintar & asisten otomatis berbasis AI.',
      accent: CYAN,
      p: card1,
      icon: (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={CYAN} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 9h6M9 13h6M9 17h4" />
        </svg>
      ),
    },
    {
      title: 'Data Science',
      desc: 'Baca pola data nyata untuk keputusan bisnis tepat.',
      accent: GOLD,
      p: card2,
      icon: (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 3 3 5-6" />
        </svg>
      ),
    },
  ];

  return (
    <AbsoluteFill>
      <Backdrop accent={CYAN} secondary={GOLD} beatPulse={beatPulse} />
      <AbsoluteFill style={{ ...SAFE_CONTAINER, gap: 34 }}>
        <div
          style={{
            textAlign: 'center',
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 20}px)`,
          }}
        >
          <div
            style={{
              ...MONO_FONT,
              fontSize: 25,
              fontWeight: 700,
              color: CYAN,
              letterSpacing: '0.08em',
              marginBottom: 12,
            }}
          >
            PILIH JALUR BELAJARMU
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 64,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
            }}
          >
            2 Track Masa Depan
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, width: '100%' }}>
          {tracks.map((t) => (
            <div
              key={t.title}
              style={{
                ...GLASS_CARD,
                borderColor: `${t.accent}55`,
                padding: '34px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                opacity: t.p,
                transform: `translateX(${(1 - t.p) * -42}px) scale(${0.94 + t.p * 0.06})`,
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 24,
                  backgroundColor: `${t.accent}1A`,
                  border: `1.5px solid ${t.accent}55`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {t.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div
                  style={{
                    ...DISPLAY_FONT,
                    fontSize: 42,
                    fontWeight: 800,
                    color: '#F8FAFC',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {t.title}
                </div>
                <div
                  style={{
                    ...DISPLAY_FONT,
                    fontSize: 27,
                    fontWeight: 500,
                    color: '#CBD5E1',
                    lineHeight: 1.35,
                  }}
                >
                  {t.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Zero to Capstone pill */}
        <div
          style={{
            width: '100%',
            padding: '22px 30px',
            borderRadius: 22,
            backgroundColor: 'rgba(16, 185, 129, 0.14)',
            border: '1.5px solid rgba(16, 185, 129, 0.4)',
            textAlign: 'center',
            opacity: bottomStrip,
            transform: `translateY(${(1 - bottomStrip) * 24}px)`,
          }}
        >
          <span
            style={{
              ...DISPLAY_FONT,
              fontSize: 30,
              fontWeight: 700,
              color: '#A7F3D0',
            }}
          >
            Mulai dari nol · Capstone Project bareng tim
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: BENEFIT MAHASISWA — 100% GRATIS · 20 SKS · SERTIFIKAT (16.3–25.8s)*/
/* -------------------------------------------------------------------------- */
export const MhsSceneBenefits: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.72 },
  });

  const items = [
    {
      big: 'Rp 0',
      label: '100% Gratis Tanpa Biaya',
      sub: 'Beasiswa penuh DBS × Dicoding',
      color: EMERALD,
      delay: 1.2,
    },
    {
      big: 's/d 20 SKS',
      label: 'Peluang Konversi Kuliah',
      sub: 'Ringankan semester aktifmu',
      color: GOLD,
      delay: 3.1,
    },
    {
      big: 'Sertifikat',
      label: 'Siap Kerja & Portofolio',
      sub: 'Bekal magang & karier AI',
      color: CYAN,
      delay: 5.7,
    },
  ];

  return (
    <AbsoluteFill>
      <Backdrop accent={GOLD} secondary={EMERALD} beatPulse={beatPulse} />
      <AbsoluteFill style={{ ...SAFE_CONTAINER, gap: 32 }}>
        <div
          style={{
            textAlign: 'center',
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 20}px)`,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 64,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
            }}
          >
            Benefit Mahasiswa
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 30,
              fontWeight: 500,
              color: '#94A3B8',
              marginTop: 10,
            }}
          >
            Sayang banget kalau dilewatkan
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
          {items.map((item) => {
            const p = spring({
              frame: Math.max(0, frame - Math.round(item.delay * fps)),
              fps,
              config: { damping: 13, stiffness: 175, mass: 0.74 },
            });
            return (
              <div
                key={item.big}
                style={{
                  ...GLASS_CARD,
                  borderColor: `${item.color}66`,
                  padding: '30px 38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 32}px) scale(${0.92 + p * 0.08 + beatPulse * 0.015})`,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div
                    style={{
                      ...DISPLAY_FONT,
                      fontSize: 34,
                      fontWeight: 800,
                      color: '#F8FAFC',
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      ...DISPLAY_FONT,
                      fontSize: 25,
                      fontWeight: 500,
                      color: '#94A3B8',
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
                <div
                  style={{
                    ...MONO_FONT,
                    fontSize: item.big.length > 8 ? 30 : 38,
                    fontWeight: 800,
                    color: item.color,
                    padding: '14px 24px',
                    borderRadius: 18,
                    backgroundColor: `${item.color}18`,
                    border: `1.5px solid ${item.color}55`,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {item.big}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: DEADLINE 31 JAN 2027 & MISI 1 (25.8 – 38.0s)                      */
/* -------------------------------------------------------------------------- */
export const MhsSceneDeadline: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const calIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.75 },
  });
  const missionIn = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.78 },
  });
  const check1 = interpolate(sec, [6.7, 7.25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const check2 = interpolate(sec, [8.4, 8.95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeBadge = spring({
    frame: Math.max(0, frame - Math.round(9.7 * fps)),
    fps,
    config: { damping: 13, stiffness: 190, mass: 0.7 },
  });

  const CheckCircle: React.FC<{ done: number }> = ({ done }) => (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 999,
        border: `2.5px solid ${done > 0.3 ? EMERALD : '#64748B'}`,
        backgroundColor: done > 0.3 ? `rgba(16, 185, 129, ${0.22 * done})` : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {done > 0.1 && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={EMERALD} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </div>
  );

  return (
    <AbsoluteFill>
      <Backdrop accent={GOLD} secondary={EMERALD} beatPulse={beatPulse} />
      <AbsoluteFill style={{ ...SAFE_CONTAINER, gap: 30 }}>
        {/* Calendar deadline card */}
        <div
          style={{
            ...GLASS_CARD,
            borderColor: 'rgba(250, 204, 21, 0.55)',
            padding: '34px 44px',
            width: '100%',
            textAlign: 'center',
            opacity: calIn,
            transform: `scale(${0.86 + calIn * 0.14})`,
          }}
        >
          <div
            style={{
              ...MONO_FONT,
              fontSize: 24,
              fontWeight: 700,
              color: GOLD_SOFT,
              letterSpacing: '0.08em',
              marginBottom: 10,
            }}
          >
            BATAS PENDAFTARAN MAHASISWA
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 78,
              fontWeight: 900,
              color: GOLD,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
            }}
          >
            31 JAN 2027
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 27,
              fontWeight: 500,
              color: '#CBD5E1',
              marginTop: 10,
            }}
          >
            Jadwal Program: Feb – Jul 2027
          </div>
        </div>

        {/* Misi 1 card */}
        <div
          style={{
            ...GLASS_CARD,
            borderColor: 'rgba(56, 189, 248, 0.45)',
            padding: '32px 36px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            opacity: missionIn,
            transform: `translateY(${(1 - missionIn) * 32}px)`,
          }}
        >
          <div
            style={{
              ...MONO_FONT,
              fontSize: 24,
              fontWeight: 700,
              color: CYAN,
              letterSpacing: '0.06em',
            }}
          >
            LANGKAH MISI 1 AGAR AKTIF
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <CheckCircle done={check1} />
            <span
              style={{
                ...DISPLAY_FONT,
                fontSize: 32,
                fontWeight: 700,
                color: check1 > 0.3 ? '#A7F3D0' : '#F8FAFC',
              }}
            >
              1 Course Financial Literacy
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <CheckCircle done={check2} />
            <span
              style={{
                ...DISPLAY_FONT,
                fontSize: 32,
                fontWeight: 700,
                color: check2 > 0.3 ? '#A7F3D0' : '#F8FAFC',
              }}
            >
              1 Course Inspirational
            </span>
          </div>
        </div>

        {/* Active valid confirmation */}
        <div
          style={{
            padding: '16px 34px',
            borderRadius: 999,
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            border: '1.5px solid rgba(16, 185, 129, 0.6)',
            opacity: activeBadge,
            transform: `scale(${0.8 + activeBadge * 0.2})`,
          }}
        >
          <span
            style={{
              ...DISPLAY_FONT,
              fontSize: 29,
              fontWeight: 800,
              color: '#A7F3D0',
            }}
          >
            Pendaftaran Langsung Aktif & Valid
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: CTA KOMEN "MAU" + SAVE & FOLLOW (38.0 – 47.0s)                    */
/* -------------------------------------------------------------------------- */
export const MhsSceneCta: React.FC<{
  beatPulse: number;
  ctaHandle?: string;
}> = ({ beatPulse, ctaHandle = '@waveno.ai' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const titleIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.72 },
  });
  const mauIn = spring({
    frame: Math.max(0, frame - Math.round(1.4 * fps)),
    fps,
    config: { damping: 12, stiffness: 185, mass: 0.74 },
  });
  const saveIn = spring({
    frame: Math.max(0, frame - Math.round(4.0 * fps)),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.75 },
  });
  const followIn = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.75 },
  });
  const bookmarkFill = interpolate(sec, [4.6, 5.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.5 + 0.5 * Math.sin(sec * 3.4);

  return (
    <AbsoluteFill>
      <Backdrop accent={GOLD} secondary={CYAN} beatPulse={beatPulse} />
      <AbsoluteFill style={{ ...SAFE_CONTAINER, gap: 36 }}>
        <div
          style={{
            textAlign: 'center',
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 20}px)`,
          }}
        >
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 42,
              fontWeight: 700,
              color: '#E2E8F0',
            }}
          >
            Mau Link Pendaftarannya?
          </div>
        </div>

        {/* Big MAU comment badge */}
        <div
          style={{
            ...GLASS_CARD,
            borderColor: `rgba(250, 204, 21, ${0.55 + pulse * 0.3})`,
            backgroundColor: 'rgba(250, 204, 21, 0.14)',
            padding: '38px 66px',
            textAlign: 'center',
            opacity: mauIn,
            transform: `scale(${(0.75 + mauIn * 0.25) * (1 + pulse * 0.03 + beatPulse * 0.02)})`,
            boxShadow: `0 22px 70px rgba(250, 204, 21, ${0.18 + pulse * 0.14})`,
          }}
        >
          <div
            style={{
              ...MONO_FONT,
              fontSize: 25,
              fontWeight: 700,
              color: GOLD_SOFT,
              letterSpacing: '0.08em',
              marginBottom: 8,
            }}
          >
            KOMEN DI BAWAH
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 88,
              fontWeight: 900,
              color: GOLD,
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            &ldquo;MAU&rdquo;
          </div>
          <div
            style={{
              ...DISPLAY_FONT,
              fontSize: 27,
              fontWeight: 600,
              color: '#FEF9C3',
              marginTop: 12,
            }}
          >
            Nanti langsung saya kirim link-nya!
          </div>
        </div>

        {/* Save & Follow strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '22px 38px',
              borderRadius: 22,
              backgroundColor:
                bookmarkFill > 0.2
                  ? 'rgba(250, 204, 21, 0.18)'
                  : 'rgba(15, 23, 42, 0.78)',
              border: `2px solid ${
                bookmarkFill > 0.2 ? 'rgba(250, 204, 21, 0.65)' : 'rgba(148, 163, 184, 0.28)'
              }`,
              opacity: saveIn,
              transform: `translateY(${(1 - saveIn) * 20}px)`,
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill={bookmarkFill > 0.5 ? GOLD : 'none'}
              stroke={bookmarkFill > 0.2 ? GOLD : '#E2E8F0'}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span
              style={{
                ...DISPLAY_FONT,
                fontSize: 31,
                fontWeight: 700,
                color: bookmarkFill > 0.2 ? GOLD_SOFT : '#F8FAFC',
              }}
            >
              Save
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '22px 38px',
              borderRadius: 22,
              backgroundColor: 'rgba(56, 189, 248, 0.16)',
              border: '2px solid rgba(56, 189, 248, 0.6)',
              opacity: followIn,
              transform: `translateY(${(1 - followIn) * 20}px)`,
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            <span
              style={{
                ...DISPLAY_FONT,
                fontSize: 31,
                fontWeight: 700,
                color: '#E0F2FE',
              }}
            >
              Follow
            </span>
          </div>
        </div>

        <div
          style={{
            ...MONO_FONT,
            fontSize: 26,
            fontWeight: 600,
            color: 'rgba(186, 230, 253, 0.85)',
            opacity: followIn,
            letterSpacing: '0.04em',
          }}
        >
          {ctaHandle}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
