import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { resolveMediaSrc } from './LokaComposition';

const POSTER_OPEN_URL = '/assets/aistudio/image_3393ff5c.png';

/* ------------------------------------------------------------------
 * Animasi Video #13: AI Camp × DBS Foundation (Versi Singkat · 36 Detik)
 * - 6 Babak padat & cepat untuk Reels/TikTok high-retention
 * - Mengikuti identitas visual Video #3 (obsidian + crimson + grid {/})
 * - Safe area: padding top 124px, bottom 460px
 * ------------------------------------------------------------------ */

const glassCard = (
  borderColor = 'rgba(255, 255, 255, 0.2)',
  glow = '0 24px 60px rgba(0, 0, 0, 0.52)'
): React.CSSProperties => ({
  background:
    'linear-gradient(155deg, rgba(255, 255, 255, 0.095) 0%, rgba(15, 23, 42, 0.55) 100%)',
  border: `1.8px solid ${borderColor}`,
  boxShadow: `${glow}, inset 0 1px 0 rgba(255, 255, 255, 0.24)`,
  backdropFilter: 'blur(18px)',
});

/* ---------- BABAK 01 (0–5s): HOOK CEPAT — BELAJAR AI 100% GRATIS? ---------- */
export const AiCampShortSceneHook: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const badgeIn = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.62 },
  });
  const titleIn = spring({
    frame: Math.max(0, frame - Math.round(0.28 * fps)),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.68 },
  });
  const pillsIn = spring({
    frame: Math.max(0, frame - Math.round(0.95 * fps)),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.6 },
  });
  const radar = (sec * 1.15) % 1;

  return (
    <AbsoluteFill
      style={{
        padding: '124px 52px 460px 52px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 34,
      }}
    >
      {/* Glowing Emblem + Radar Ring */}
      <div
        style={{
          position: 'relative',
          width: 240,
          height: 240,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${interpolate(badgeIn, [0, 1], [0.55, 1]) * (1 + beatPulse * 0.035)})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 170 + radar * 190,
            height: 170 + radar * 190,
            borderRadius: '50%',
            border: `2.5px solid rgba(250, 204, 21, ${(1 - radar) * 0.55})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 145 + ((radar + 0.5) % 1) * 165,
            height: 145 + ((radar + 0.5) % 1) * 165,
            borderRadius: '50%',
            border: `2.5px solid rgba(239, 68, 68, ${(1 - ((radar + 0.5) % 1)) * 0.6})`,
          }}
        />
        <div
          style={{
            width: 158,
            height: 158,
            borderRadius: 42,
            background: 'linear-gradient(135deg, #EF4444 0%, #991B1B 100%)',
            border: '3px solid rgba(254, 202, 202, 0.72)',
            boxShadow: '0 0 60px rgba(239, 68, 68, 0.62)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1,
            }}
          >
            AI
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: '#FDE047',
              marginTop: 6,
              letterSpacing: '0.08em',
            }}
          >
            Rp 0
          </span>
        </div>
      </div>

      {/* Main Kinetic Hook Headline */}
      <div
        style={{
          textAlign: 'center',
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [32, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 800,
            color: '#FCA5A5',
            letterSpacing: '0.16em',
            marginBottom: 14,
          }}
        >
          KHUSUS MAHASISWA · D3 / D4 / S1
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.05,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
          }}
        >
          BELAJAR AI
          <br />
          <span
            style={{
              color: '#FACC15',
              textShadow: '0 0 38px rgba(250, 204, 21, 0.5)',
            }}
          >
            100% GRATIS?
          </span>
        </div>
      </div>

      {/* 2 Track Highlights */}
      <div
        style={{
          display: 'flex',
          gap: 18,
          opacity: pillsIn,
          transform: `translateY(${interpolate(pillsIn, [0, 1], [22, 0])}px)`,
        }}
      >
        {[
          { label: 'AI Engineer', color: '#F87171', border: 'rgba(248, 113, 113, 0.65)' },
          { label: 'Data Science', color: '#38BDF8', border: 'rgba(56, 189, 248, 0.65)' },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              ...glassCard(item.border),
              padding: '16px 30px',
              borderRadius: 999,
              fontSize: 28,
              fontWeight: 900,
              color: item.color,
            }}
          >
            {item.label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02 (5–11s): AI CAMP × DBS × DICODING ---------- */
export const AiCampShortSceneProgram: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 215, mass: 0.68 },
  });

  const audiences = [
    { icon: '🏛️', title: 'Mahasiswa D3 / D4 / S1', desc: 'Terbuka semua jurusan', color: '#38BDF8', at: 0.9 },
    { icon: '🌱', title: 'Pemula Tanpa Dasar', desc: 'Belajar terarah dari nol', color: '#4ADE80', at: 1.45 },
    { icon: '💻', title: '100% Online Fleksibel', desc: 'Cocok bareng jadwal kuliah', color: '#FACC15', at: 2.0 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '124px 52px 460px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      {/* Program Identity Header + Poster Preview */}
      <div
        style={{
          ...glassCard('rgba(239, 68, 68, 0.62)', '0 0 54px rgba(220, 38, 38, 0.28)'),
          borderRadius: 34,
          padding: '28px 30px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1]) * (1 + beatPulse * 0.015)})`,
        }}
      >
        <div
          style={{
            width: 150,
            height: 188,
            borderRadius: 20,
            overflow: 'hidden',
            border: '2px solid rgba(255,255,255,0.28)',
            flexShrink: 0,
            boxShadow: '0 16px 34px rgba(0,0,0,0.5)',
          }}
        >
          <Img
            src={resolveMediaSrc(POSTER_OPEN_URL)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color: '#FACC15',
              letterSpacing: '0.1em',
            }}
          >
            RESMI & TERBUKA
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            AI Camp × DBS Foundation
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: '#CBD5E1' }}>
            Bareng <span style={{ color: '#FCA5A5' }}>Dicoding</span> · 100% Online
          </div>
        </div>
      </div>

      {/* 3 Audience Chips */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {audiences.map((a) => {
          const p = spring({
            frame: Math.max(0, frame - Math.round(a.at * fps)),
            fps,
            config: { damping: 11, stiffness: 230, mass: 0.6 },
          });
          return (
            <div
              key={a.title}
              style={{
                ...glassCard(`${a.color}66`),
                borderRadius: 26,
                padding: '22px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [-44, 0])}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <span style={{ fontSize: 44 }}>{a.icon}</span>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>
                    {a.title}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 600, color: '#CBD5E1' }}>
                    {a.desc}
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 20,
                  fontWeight: 900,
                  color: a.color,
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: `${a.color}22`,
                  border: `1.5px solid ${a.color}77`,
                }}
              >
                BISA
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03 (11–18s): 4 BENEFIT INTI ---------- */
export const AiCampShortSceneBenefits: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.65 },
  });

  const benefits = [
    { big: 'Rp 0', title: '100% Gratis', sub: 'Tanpa biaya kuliah', color: '#4ADE80', at: 0.35 },
    { big: '20 SKS', title: 'Konversi SKS', sub: 'Peluang diakui kampus', color: '#FACC15', at: 0.95 },
    { big: 'TEAM', title: 'Capstone Project', sub: 'Portofolio bareng mentor', color: '#38BDF8', at: 1.55 },
    { big: 'PRO', title: 'Sertifikat Resmi', sub: 'Bekal magang & kerja', color: '#F472B6', at: 2.15 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '124px 52px 460px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 32,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          opacity: headIn,
          transform: `translateY(${interpolate(headIn, [0, 1], [-22, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 800,
            color: '#FACC15',
            letterSpacing: '0.16em',
            marginBottom: 10,
          }}
        >
          KENAPA WAJIB IKUT?
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
          4 Benefit <span style={{ color: '#4ADE80' }}>Utama</span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 22,
        }}
      >
        {benefits.map((b) => {
          const p = spring({
            frame: Math.max(0, frame - Math.round(b.at * fps)),
            fps,
            config: { damping: 10, stiffness: 245, mass: 0.6 },
          });
          return (
            <div
              key={b.title}
              style={{
                ...glassCard(`${b.color}77`, `0 0 40px ${b.color}28`),
                borderRadius: 30,
                padding: '34px 26px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 12,
                opacity: p,
                transform: `scale(${interpolate(p, [0, 1], [0.78, 1]) * (1 + beatPulse * 0.015)})`,
              }}
            >
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 50,
                  fontWeight: 900,
                  color: b.color,
                  lineHeight: 1,
                  textShadow: `0 0 28px ${b.color}66`,
                }}
              >
                {b.big}
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>
                {b.title}
              </div>
              <div style={{ fontSize: 21, fontWeight: 600, color: '#CBD5E1' }}>
                {b.sub}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04 (18–24s): DEADLINE PENTING ---------- */
export const AiCampShortSceneDates: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.65 },
  });
  const cardIn = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: { damping: 10, stiffness: 225, mass: 0.65 },
  });
  const noteIn = spring({
    frame: Math.max(0, frame - Math.round(1.25 * fps)),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.6 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '124px 52px 460px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 34,
      }}
    >
      <div style={{ textAlign: 'center', opacity: headIn }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 800,
            color: '#6EE7B7',
            letterSpacing: '0.16em',
            marginBottom: 10,
          }}
        >
          DEADLINE MAHASISWA
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
          Ditutup <span style={{ color: '#34D399' }}>Segera!</span>
        </div>
      </div>

      {/* Single Focused Mahasiswa Deadline Hero Card */}
      <div
        style={{
          ...glassCard('rgba(52, 211, 153, 0.78)', '0 0 60px rgba(16, 185, 129, 0.34)'),
          width: '100%',
          borderRadius: 36,
          padding: '48px 38px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 14,
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.84, 1]) * (1 + beatPulse * 0.02)})`,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            color: '#A7F3D0',
            letterSpacing: '0.12em',
          }}
        >
          MAHASISWA · D3 / D4 / S1
        </div>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 78,
            fontWeight: 900,
            color: '#34D399',
            lineHeight: 1.02,
            textShadow: '0 0 38px rgba(52, 211, 153, 0.55)',
          }}
        >
          31 JAN
        </div>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 42,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.1em',
          }}
        >
          2027
        </div>
      </div>

      <div
        style={{
          ...glassCard('rgba(250, 204, 21, 0.55)'),
          padding: '16px 32px',
          borderRadius: 999,
          fontSize: 26,
          fontWeight: 800,
          color: '#FDE047',
          opacity: noteIn,
          transform: `translateY(${interpolate(noteIn, [0, 1], [20, 0])}px)`,
        }}
      >
        Daftar lebih awal sebelum kuota penuh
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05 (24–30s): LINK DAFTAR & MISI 1 ---------- */
export const AiCampShortSceneMission: React.FC<{
  referralLink: string;
  beatPulse: number;
}> = ({ referralLink, beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.65 },
  });
  const step1In = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.62 },
  });
  const step2In = spring({
    frame: Math.max(0, frame - Math.round(1.3 * fps)),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.62 },
  });

  const cleanLink = referralLink?.trim() || 'aicamp.dbsf.id';

  return (
    <AbsoluteFill
      style={{
        padding: '124px 52px 460px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      <div style={{ textAlign: 'center', opacity: headIn }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 800,
            color: '#4ADE80',
            letterSpacing: '0.16em',
            marginBottom: 10,
          }}
        >
          LANGKAH CEPAT
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
          Biar Pendaftaran <span style={{ color: '#4ADE80' }}>Langsung Aktif</span>
        </div>
      </div>

      {/* Step 1: Referral Link */}
      <div
        style={{
          ...glassCard('rgba(56, 189, 248, 0.72)'),
          borderRadius: 30,
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          opacity: step1In,
          transform: `translateY(${interpolate(step1In, [0, 1], [32, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              width: 48,
              height: 48,
              borderRadius: 999,
              backgroundColor: '#38BDF8',
              color: '#082F49',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 26,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            1
          </span>
          <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
            Daftar lewat link resmi
          </div>
        </div>
        <div
          style={{
            padding: '14px 20px',
            borderRadius: 16,
            backgroundColor: 'rgba(2, 6, 23, 0.72)',
            border: '1.5px solid rgba(56, 189, 248, 0.5)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 21,
            fontWeight: 800,
            color: '#7DD3FC',
            wordBreak: 'break-all',
          }}
        >
          {cleanLink}
        </div>
      </div>

      {/* Step 2: Mission 1 */}
      <div
        style={{
          ...glassCard('rgba(74, 222, 128, 0.72)', '0 0 46px rgba(16, 185, 129, 0.25)'),
          borderRadius: 30,
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: step2In,
          transform: `translateY(${interpolate(step2In, [0, 1], [32, 0])}px) scale(${1 + beatPulse * 0.015})`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              width: 48,
              height: 48,
              borderRadius: 999,
              backgroundColor: '#4ADE80',
              color: '#052E16',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 26,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            2
          </span>
          <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
            Tuntaskan Misi 1
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {['✓ Financial Literacy', '✓ Course Inspirational'].map((label) => (
            <span
              key={label}
              style={{
                padding: '12px 22px',
                borderRadius: 999,
                backgroundColor: 'rgba(16, 185, 129, 0.22)',
                border: '1.8px solid rgba(74, 222, 128, 0.75)',
                fontSize: 24,
                fontWeight: 800,
                color: '#BBF7D0',
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
