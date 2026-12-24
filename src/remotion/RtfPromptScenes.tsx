import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #6: Rumus Prompt R-T-F (Padat 40 Detik, 9:16)
 * Area aman visual: padding top 130px, bottom 500px (ruang Maskot & Takarir)
 * Tanpa badge pill di bagian atas layar.
 * ------------------------------------------------------------------ */

const RTF_LETTERS = [
  { key: 'R', title: 'ROLE', sub: 'Peran Ahli', color: '#38BDF8', bg: 'rgba(56,189,248,0.16)' },
  { key: 'T', title: 'TASK', sub: 'Tugas & Target', color: '#FACC15', bg: 'rgba(250,204,21,0.16)' },
  { key: 'F', title: 'FORMAT', sub: 'Bentuk Hasil', color: '#34D399', bg: 'rgba(52,211,153,0.16)' },
] as const;

const RtfProgressBar: React.FC<{
  activeIndex: number; // -1 none, 0 R, 1 T, 2 F, 3 all
  beatPulse: number;
}> = ({ activeIndex, beatPulse }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 16,
        width: '100%',
        maxWidth: 920,
        marginBottom: 28,
        padding: 12,
        borderRadius: 24,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        border: '1.5px solid rgba(148, 163, 184, 0.22)',
        boxShadow: '0 14px 36px rgba(0,0,0,0.4)',
      }}
    >
      {RTF_LETTERS.map((item, idx) => {
        const isLit = activeIndex === 3 || activeIndex === idx;
        return (
          <div
            key={item.key}
            style={{
              padding: '14px 12px',
              borderRadius: 16,
              backgroundColor: isLit ? item.bg : 'rgba(9, 17, 30, 0.75)',
              border: `2.5px solid ${isLit ? item.color : 'rgba(148,163,184,0.14)'}`,
              textAlign: 'center',
              transform: `scale(${isLit ? 1 + beatPulse * 0.04 : 0.97})`,
              boxShadow: isLit ? `0 0 28px ${item.color}44` : 'none',
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 38,
                fontWeight: 900,
                lineHeight: 1,
                color: isLit ? item.color : '#475569',
              }}
            >
              {item.key}
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: '0.06em',
                color: isLit ? '#F8FAFC' : '#64748B',
                marginTop: 6,
              }}
            >
              {item.title}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- BABAK 01: HOOK PENAHAN SCROLL (7.60s) ---------- */
export const RtfSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // 0.0–2.4s: "Stop ngetik prompt AI kayak gini!"
  // 2.4–4.2s: "Makanya hasilnya kaku banget."
  // 4.2s+:    "Ganti pakai tiga huruf ini: R, T, F."
  const isRobotic = sec >= 2.1;
  const showRtf = sec >= 4.2;

  const stopSlam = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 320, mass: 0.6 },
  });
  const rtfPop = spring({
    frame: Math.max(0, frame - Math.round(4.2 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.62 },
  });

  // Getaran mikro agresif di 0.0–0.65s untuk menahan scroll seketika
  const shakeX =
    sec < 0.65 ? Math.sin(sec * 70) * (1 - sec / 0.65) * 16 : 0;
  const shakeY =
    sec < 0.65 ? Math.cos(sec * 82) * (1 - sec / 0.65) * 8 : 0;

  // Blink merah tipis di 0.0–0.4s
  const flashOpacity =
    sec < 0.4 ? interpolate(sec, [0, 0.4], [0.32, 0], { extrapolateRight: 'clamp' }) : 0;

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Kilat peringatan frame awal */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F43F5E',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      {!showRtf ? (
        <>
          {/* Stempel STOP! besar pemotong scroll */}
          <div
            style={{
              padding: '12px 44px',
              borderRadius: 20,
              backgroundColor: '#E11D48',
              border: '3px solid #FDA4AF',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              marginBottom: 44,
              transform: `rotate(-3deg) scale(${interpolate(stopSlam, [0, 1], [1.24, 1]) * (1 + beatPulse * 0.04)})`,
              boxShadow: '0 18px 48px rgba(225, 29, 72, 0.55)',
            }}
          >
            STOP!
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: '#F8FAFC',
              textAlign: 'center',
              lineHeight: 1.08,
              marginBottom: 32,
            }}
          >
            NGETIK PROMPT
            <span style={{ color: '#FB7185', display: 'block' }}>
              KAYAK GINI!
            </span>
          </div>

          {/* Kartu prompt asal + stempel hasil kaku */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 920,
              padding: '34px 36px',
              borderRadius: 28,
              backgroundColor: 'rgba(16, 27, 46, 0.96)',
              border: '2.5px solid #FB7185',
              boxShadow: '0 24px 60px rgba(0,0,0,0.52)',
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 700,
                color: '#FDA4AF',
                marginBottom: 14,
              }}
            >
              ✕ PROMPT ASAL
            </div>
            <div
              style={{
                padding: '22px 26px',
                borderRadius: 18,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                fontSize: 38,
                fontWeight: 800,
                color: '#94A3B8',
                textDecoration: 'line-through',
                textDecorationColor: '#F43F5E',
                textDecorationThickness: 5,
              }}
            >
              &ldquo;Buatkan caption Instagram.&rdquo;
            </div>

            {isRobotic && (
              <div
                style={{
                  marginTop: 24,
                  padding: '22px 26px',
                  borderRadius: 18,
                  backgroundColor: 'rgba(244, 63, 94, 0.14)',
                  border: '2px dashed #FB7185',
                }}
              >
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 21,
                    fontWeight: 800,
                    color: '#FB7185',
                    marginBottom: 8,
                  }}
                >
                  HASIL KAKU &amp; ROBOTIK:
                </div>
                <div style={{ fontSize: 29, color: '#CBD5E1', lineHeight: 1.35 }}>
                  &ldquo;Di era digital saat ini yang serba cepat, kopi hadir sebagai solusi...&rdquo;
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${interpolate(rtfPop, [0, 1], [0.85, 1])})`,
            opacity: rtfPop,
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: '#38BDF8',
              letterSpacing: '0.04em',
              marginBottom: 10,
            }}
          >
            GANTI PAKAI 3 HURUF INI
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: '#FACC15',
              lineHeight: 1,
              marginBottom: 38,
              textShadow: '0 12px 34px rgba(250,204,21,0.35)',
              transform: `scale(${1 + beatPulse * 0.04})`,
            }}
          >
            R · T · F
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
              width: '100%',
            }}
          >
            {RTF_LETTERS.map((item, idx) => {
              const showAt = 4.55 + idx * 0.45;
              const lit = sec >= showAt;
              const tilePop = spring({
                frame: Math.max(0, frame - Math.round(showAt * fps)),
                fps,
                config: { damping: 10, stiffness: 280, mass: 0.58 },
              });
              return (
                <div
                  key={item.key}
                  style={{
                    padding: '34px 20px',
                    borderRadius: 28,
                    backgroundColor: lit ? item.bg : 'rgba(16, 27, 46, 0.85)',
                    border: `3px solid ${lit ? item.color : 'rgba(148,163,184,0.2)'}`,
                    textAlign: 'center',
                    transform: `scale(${lit ? interpolate(tilePop, [0, 1], [0.78, 1]) : 0.92})`,
                    opacity: lit ? 1 : 0.3,
                    boxShadow: lit ? `0 18px 42px ${item.color}33` : 'none',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 78,
                      fontWeight: 900,
                      lineHeight: 1,
                      color: item.color,
                    }}
                  >
                    {item.key}
                  </div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 900,
                      color: '#F8FAFC',
                      marginTop: 14,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#CBD5E1',
                      marginTop: 6,
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02: R · ROLE (6.79s) ---------- */
export const RtfSceneRole: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const isExample = sec >= 2.8;
  const popIn = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.62 },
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
      <RtfProgressBar activeIndex={0} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 28,
            fontWeight: 800,
            color: '#38BDF8',
          }}
        >
          LANGKAH 01 / 03
        </div>
        <div style={{ fontSize: 68, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>
          R = Role (Peran)
        </div>
      </div>

      {/* Bandingkan Tanpa Peran vs Copywriter Senior */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          width: '100%',
          maxWidth: 920,
        }}
      >
        <div
          style={{
            padding: '26px 32px',
            borderRadius: 24,
            backgroundColor: 'rgba(30, 41, 59, 0.7)',
            border: '2px solid rgba(244, 63, 94, 0.45)',
            opacity: isExample ? 0.48 : 1,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 800,
              color: '#FB7185',
              marginBottom: 8,
            }}
          >
            ✕ TANPA ROLE
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: '#CBD5E1' }}>
            AI menjawab sebagai bot umum yang datar.
          </div>
        </div>

        <div
          style={{
            padding: '34px 36px',
            borderRadius: 28,
            backgroundColor: 'rgba(14, 165, 233, 0.16)',
            border: '3px solid #38BDF8',
            boxShadow: '0 20px 50px rgba(56, 189, 248, 0.25)',
            transform: `scale(${
              isExample ? interpolate(popIn, [0, 1], [0.9, 1]) * (1 + beatPulse * 0.025) : 0.96
            })`,
            opacity: isExample ? 1 : 0.35,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 24,
              fontWeight: 800,
              color: '#38BDF8',
              marginBottom: 12,
            }}
          >
            ✓ CONTOH ROLE
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.3 }}>
            &ldquo;Kamu <span style={{ color: '#FACC15' }}>copywriter senior</span> yang jago bikin hook viral!&rdquo;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03: T · TASK (8.46s) ---------- */
export const RtfSceneTask: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const isSharp = sec >= 3.3;
  const popIn = spring({
    frame: Math.max(0, frame - Math.round(3.3 * fps)),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.62 },
  });

  const tags = [
    { label: 'Produk: Kopi Susu', at: 4.5, color: '#FACC15' },
    { label: 'Target: Anak Muda', at: 5.4, color: '#38BDF8' },
    { label: 'Gaya: Santai & Punchy', at: 6.2, color: '#34D399' },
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
      <RtfProgressBar activeIndex={1} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 28,
            fontWeight: 800,
            color: '#FACC15',
          }}
        >
          LANGKAH 02 / 03
        </div>
        <div style={{ fontSize: 68, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>
          T = Task (Tugas)
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 920,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            padding: '24px 30px',
            borderRadius: 22,
            backgroundColor: 'rgba(30, 41, 59, 0.72)',
            border: '2px solid rgba(251, 113, 133, 0.45)',
            opacity: isSharp ? 0.45 : 1,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 800,
              color: '#FB7185',
              marginBottom: 8,
            }}
          >
            ✕ TERLALU KABUR
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: '#94A3B8',
              textDecoration: isSharp ? 'line-through' : 'none',
            }}
          >
            &ldquo;Buatkan caption jualan.&rdquo;
          </div>
        </div>

        <div
          style={{
            padding: '32px 34px',
            borderRadius: 28,
            backgroundColor: 'rgba(250, 204, 21, 0.14)',
            border: '3px solid #FACC15',
            boxShadow: '0 20px 50px rgba(250, 204, 21, 0.22)',
            transform: `scale(${
              isSharp ? interpolate(popIn, [0, 1], [0.9, 1]) * (1 + beatPulse * 0.025) : 0.96
            })`,
            opacity: isSharp ? 1 : 0.35,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 24,
              fontWeight: 800,
              color: '#FACC15',
              marginBottom: 12,
            }}
          >
            ✓ SPESIFIK + TARGET JELAS
          </div>
          <div style={{ fontSize: 36, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.32 }}>
            &ldquo;Tulis caption promo kopi susu buat anak muda yang suka lembur.&rdquo;
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 22,
            }}
          >
            {tags.map((t) => {
              const show = sec >= t.at;
              return (
                <div
                  key={t.label}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 12,
                    backgroundColor: show ? 'rgba(9, 17, 30, 0.9)' : 'rgba(9,17,30,0.4)',
                    border: `2px solid ${show ? t.color : 'transparent'}`,
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 22,
                    fontWeight: 800,
                    color: show ? t.color : '#64748B',
                    opacity: show ? 1 : 0.35,
                  }}
                >
                  {t.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: F · FORMAT (6.79s) ---------- */
export const RtfSceneFormat: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const formats = [
    { num: '01', title: '3 Opsi Hook', sub: 'Langsung pilih yang terbaik', color: '#34D399', at: 2.0 },
    { num: '02', title: 'Bentuk Tabel', sub: 'Rapi untuk perbandingan', color: '#38BDF8', at: 3.1 },
    { num: '03', title: 'Maks. 50 Kata', sub: 'Padat, anti bertele-tele', color: '#FACC15', at: 4.2 },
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
      <RtfProgressBar activeIndex={2} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 28,
            fontWeight: 800,
            color: '#34D399',
          }}
        >
          LANGKAH 03 / 03
        </div>
        <div style={{ fontSize: 68, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>
          F = Format (Bentuk)
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 920,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {formats.map((item) => {
          const lit = sec >= item.at;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(item.at * fps)),
            fps,
            config: { damping: 11, stiffness: 260, mass: 0.6 },
          });
          return (
            <div
              key={item.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '28px 32px',
                borderRadius: 24,
                backgroundColor: lit ? `${item.color}1C` : 'rgba(16, 27, 46, 0.86)',
                border: `2.5px solid ${lit ? item.color : 'rgba(148,163,184,0.18)'}`,
                transform: `translateX(${lit ? interpolate(pop, [0, 1], [-28, 0]) : -14}px) scale(${lit ? 1 + beatPulse * 0.02 : 0.98})`,
                opacity: lit ? 1 : 0.35,
                boxShadow: lit ? `0 16px 38px ${item.color}28` : 'none',
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  backgroundColor: lit ? item.color : '#1E293B',
                  color: lit ? '#091322' : '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 30,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <div>
                <div style={{ fontSize: 40, fontWeight: 900, color: '#F8FAFC' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 25, fontWeight: 600, color: '#CBD5E1', marginTop: 2 }}>
                  {item.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05: BONUS — KRITIK DIRI (5.60s) ---------- */
export const RtfSceneBonus: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const qualityPct = interpolate(sec, [0.9, 3.6], [58, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const upgraded = sec >= 3.4;

  const pop = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: { damping: 11, stiffness: 250, mass: 0.6 },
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
      <RtfProgressBar activeIndex={3} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 28,
            fontWeight: 800,
            color: '#C084FC',
          }}
        >
          TRIK BONUS · 1 KALIMAT
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>
          Suruh AI Kritik Diri!
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '34px 36px',
          borderRadius: 28,
          backgroundColor: 'rgba(192, 132, 252, 0.14)',
          border: '3px solid #C084FC',
          boxShadow: '0 22px 54px rgba(192,132,252,0.25)',
          transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
          marginBottom: 26,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 23,
            fontWeight: 800,
            color: '#E879F9',
            marginBottom: 12,
          }}
        >
          + TAMBAHKAN DI AKHIR PROMPT:
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 900,
            color: '#F8FAFC',
            lineHeight: 1.32,
          }}
        >
          &ldquo;Kritik jawabanmu sendiri, lalu perbaiki bagian yang masih klise!&rdquo;
        </div>
      </div>

      {/* Meteran Kualitas Jawaban */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '28px 34px',
          borderRadius: 24,
          backgroundColor: 'rgba(16, 27, 46, 0.94)',
          border: `2.5px solid ${upgraded ? '#34D399' : 'rgba(148,163,184,0.25)'}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 24,
              fontWeight: 800,
              color: '#94A3B8',
            }}
          >
            KUALITAS JAWABAN AI
          </span>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 34,
              fontWeight: 900,
              color: upgraded ? '#34D399' : '#FB7185',
              transform: `scale(${1 + beatPulse * 0.05})`,
            }}
          >
            {Math.round(qualityPct)}% {upgraded ? 'TAJAM!' : 'KAKU'}
          </span>
        </div>
        <div
          style={{
            height: 28,
            borderRadius: 999,
            backgroundColor: '#0F172A',
            overflow: 'hidden',
            border: '1.5px solid rgba(148,163,184,0.2)',
          }}
        >
          <div
            style={{
              width: `${qualityPct}%`,
              height: '100%',
              borderRadius: 999,
              background: upgraded
                ? 'linear-gradient(90deg, #38BDF8, #34D399, #FACC15)'
                : 'linear-gradient(90deg, #F43F5E, #FB923C)',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
