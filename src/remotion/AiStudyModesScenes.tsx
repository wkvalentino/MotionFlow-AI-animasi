import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #5: 4 Mode Belajar AI 3× Lebih Cepat (9:16)
 * Area aman visual: padding top 140px, bottom 500px (ruang Maskot & Takarir)
 * Tanpa badge pill di bagian atas layar.
 * ------------------------------------------------------------------ */

const STUDY_MODES_META = [
  { key: 'tutor', num: '01', label: 'Tutor', color: '#38BDF8', bg: 'rgba(56,189,248,0.16)' },
  { key: 'quiz', num: '02', label: 'Kuis', color: '#FACC15', bg: 'rgba(250,204,21,0.16)' },
  { key: 'summary', num: '03', label: 'Ringkas', color: '#34D399', bg: 'rgba(52,211,153,0.16)' },
  { key: 'debate', num: '04', label: 'Debat', color: '#C084FC', bg: 'rgba(192,132,252,0.16)' },
] as const;

/* Panel tombol 4 mode menyala sesuai babak aktif */
const ModeControlBar: React.FC<{
  activeIndex: number; // -1 = none, 0..3 = single mode, 4 = all lit
  beatPulse: number;
}> = ({ activeIndex, beatPulse }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 14,
        width: '100%',
        maxWidth: 940,
        marginBottom: 28,
        padding: 12,
        borderRadius: 24,
        backgroundColor: 'rgba(15, 23, 42, 0.88)',
        border: '1.5px solid rgba(148, 163, 184, 0.2)',
        boxShadow: '0 14px 36px rgba(0,0,0,0.38)',
      }}
    >
      {STUDY_MODES_META.map((m, idx) => {
        const isLit = activeIndex === 4 || activeIndex === idx;
        return (
          <div
            key={m.key}
            style={{
              padding: '14px 10px',
              borderRadius: 16,
              backgroundColor: isLit ? m.bg : 'rgba(9, 17, 30, 0.72)',
              border: `2px solid ${isLit ? m.color : 'rgba(148,163,184,0.14)'}`,
              textAlign: 'center',
              transform: `scale(${isLit ? 1 + beatPulse * 0.035 : 0.97})`,
              boxShadow: isLit ? `0 0 26px ${m.color}44` : 'none',
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 20,
                fontWeight: 800,
                color: isLit ? m.color : '#64748B',
              }}
            >
              {m.num}
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: isLit ? '#F8FAFC' : '#64748B',
                marginTop: 2,
              }}
            >
              {m.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- BABAK 01: HOOK — BUKAN CUMA MINTA JAWABAN JADI ---------- */
export const StudyModeSceneHook: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Disinkronkan ke ch01 (9.06s):
  // 0.0–3.2s: "Selama ini kamu pakai AI cuma buat minta jawaban jadi?"
  // 3.2–4.8s: "Rugi banget!"
  // 4.8s+:    "Padahal ada empat mode rahasia yang bikin belajarmu tiga kali lebih cepat."
  const showPanel = sec >= 4.4;
  const showRugi = sec >= 2.85;

  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.7 },
  });
  const rugiPop = spring({
    frame: Math.max(0, frame - Math.round(2.85 * fps)),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });
  const panelPop = spring({
    frame: Math.max(0, frame - Math.round(4.4 * fps)),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.68 },
  });

  const cycleIdx = showPanel ? Math.min(4, Math.floor((sec - 4.4) * 1.4)) : -1;

  return (
    <AbsoluteFill
      style={{
        padding: '140px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            color: showPanel ? '#38BDF8' : '#E2E8F0',
            opacity: enter,
          }}
        >
          {showPanel ? 'PAKAI 4 MODE INI' : 'CUMA BUAT MINTA'}
        </div>
        <div
          style={{
            fontSize: showPanel ? 76 : 70,
            fontWeight: 800,
            color: showPanel ? '#FACC15' : '#FB7185',
            lineHeight: 1.05,
            marginTop: 8,
            transform: `scale(${1 + beatPulse * 0.04})`,
            textShadow: showPanel
              ? '0 10px 30px rgba(250,204,21,0.28)'
              : '0 10px 30px rgba(251,113,133,0.25)',
          }}
        >
          {showPanel ? 'BELAJAR 3× CEPAT!' : 'JAWABAN JADI?'}
        </div>
      </div>

      {!showPanel ? (
        <div
          style={{
            width: '100%',
            maxWidth: 900,
            padding: '44px 40px',
            borderRadius: 32,
            backgroundColor: 'rgba(16, 27, 46, 0.94)',
            border: `2px solid ${showRugi ? '#FB7185' : 'rgba(148,163,184,0.25)'}`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 26,
              color: '#94A3B8',
              marginBottom: 18,
            }}
          >
            Chat AI · Kebiasaan Lama
          </div>
          <div
            style={{
              padding: '24px 28px',
              borderRadius: 20,
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              fontSize: 34,
              fontWeight: 700,
              color: showRugi ? '#94A3B8' : '#F8FAFC',
              textDecoration: showRugi ? 'line-through' : 'none',
            }}
          >
            &ldquo;Kerjain tugas ini dong, langsung jawabannya ya!&rdquo;
          </div>
          {showRugi && (
            <div
              style={{
                marginTop: 30,
                padding: '20px 28px',
                borderRadius: 20,
                backgroundColor: 'rgba(244, 63, 94, 0.16)',
                border: '2px solid #FB7185',
                textAlign: 'center',
                fontSize: 44,
                fontWeight: 900,
                color: '#FDA4AF',
                transform: `scale(${interpolate(rugiPop, [0, 1], [0.75, 1])})`,
              }}
            >
              RUGI BANGET!
            </div>
          )}
        </div>
      ) : (
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            transform: `scale(${interpolate(panelPop, [0, 1], [0.88, 1])})`,
            opacity: panelPop,
          }}
        >
          <ModeControlBar activeIndex={cycleIdx} beatPulse={beatPulse} />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 20,
              marginTop: 10,
            }}
          >
            {STUDY_MODES_META.map((m, i) => {
              const revealed = sec >= 4.7 + i * 0.45;
              const desc = [
                'Tutor Pribadi',
                'Pembuat Kuis',
                'Ringkas Materi',
                'Debat Balik',
              ][i];
              return (
                <div
                  key={m.key}
                  style={{
                    padding: '28px 26px',
                    borderRadius: 24,
                    backgroundColor: 'rgba(16, 27, 46, 0.94)',
                    border: `2px solid ${revealed ? m.color : 'rgba(148,163,184,0.16)'}`,
                    opacity: revealed ? 1 : 0.35,
                    boxShadow: revealed ? `0 12px 34px ${m.color}26` : 'none',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 24,
                      fontWeight: 800,
                      color: m.color,
                    }}
                  >
                    MODE {m.num}
                  </div>
                  <div
                    style={{
                      fontSize: 36,
                      fontWeight: 800,
                      color: '#F8FAFC',
                      marginTop: 6,
                    }}
                  >
                    {desc}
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

/* ---------- BABAK 02: MODE 1 — TUTOR PRIBADI ---------- */
export const StudyModeSceneTutor: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const isAnalogy = sec >= 4.6;
  const cardIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 205, mass: 0.7 },
  });
  const analogyIn = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.65 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '140px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ModeControlBar activeIndex={0} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 26,
            fontWeight: 800,
            color: '#38BDF8',
          }}
        >
          MODE 01 / 04
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: '#F8FAFC',
            marginTop: 6,
          }}
        >
          Tutor Pribadi
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '30px 32px',
          borderRadius: 28,
          backgroundColor: 'rgba(16, 27, 46, 0.94)',
          border: '2px solid rgba(56, 189, 248, 0.5)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.42)',
          transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            color: '#38BDF8',
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          PROMPT RAHASIA
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#F8FAFC',
            lineHeight: 1.35,
          }}
        >
          &ldquo;Jelaskan konsep ini pakai bahasa santai kayak ke anak SMP + kasih analogi sehari-hari!&rdquo;
        </div>
      </div>

      {/* Sebelum vs Sesudah */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          width: '100%',
          maxWidth: 920,
        }}
      >
        <div
          style={{
            padding: '24px 28px',
            borderRadius: 22,
            backgroundColor: 'rgba(30, 41, 59, 0.65)',
            border: '1.5px solid rgba(148, 163, 184, 0.25)',
            opacity: isAnalogy ? 0.45 : 1,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              color: '#FB7185',
              fontWeight: 800,
              marginBottom: 6,
            }}
          >
            ✕ CARA LAMA (RIBET)
          </div>
          <div style={{ fontSize: 28, color: '#CBD5E1', lineHeight: 1.35 }}>
            &ldquo;Entropi adalah ukuran ketidakteraturan sistem dalam proses termodinamika irreversibel...&rdquo;
          </div>
        </div>

        <div
          style={{
            padding: '28px 30px',
            borderRadius: 24,
            backgroundColor: 'rgba(14, 165, 233, 0.14)',
            border: `2.5px solid ${isAnalogy ? '#38BDF8' : 'rgba(56,189,248,0.2)'}`,
            transform: `scale(${
              isAnalogy ? interpolate(analogyIn, [0, 1], [0.92, 1]) * (1 + beatPulse * 0.025) : 0.96
            })`,
            opacity: isAnalogy ? 1 : 0.3,
            boxShadow: isAnalogy ? '0 16px 40px rgba(56,189,248,0.22)' : 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              color: '#34D399',
              fontWeight: 800,
              marginBottom: 8,
            }}
          >
            ✓ MODE TUTOR PRIBADI (LANGSUNG PAHAM)
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F8FAFC',
              lineHeight: 1.35,
            }}
          >
            &ldquo;Kayak kamar tidur: kalau nggak dirapiin, makin lama makin berantakan!&rdquo;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03: MODE 2 — PEMBUAT KUIS ---------- */
export const StudyModeSceneQuiz: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const lockActive = sec >= 5.2;
  const activeSlot = Math.min(4, Math.floor(sec * 0.75));

  const lockPop = spring({
    frame: Math.max(0, frame - Math.round(5.2 * fps)),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });

  const options = [
    { key: 'A', label: 'Hafalin catatan tanpa latihan', trap: true },
    { key: 'B', label: 'Uji otak dengan soal jebakan', trap: false },
    { key: 'C', label: 'Langsung buka kunci jawaban', trap: true },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '140px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ModeControlBar activeIndex={1} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 26,
            fontWeight: 800,
            color: '#FACC15',
          }}
        >
          MODE 02 / 04
        </div>
        <div style={{ fontSize: 66, fontWeight: 800, color: '#F8FAFC', marginTop: 6 }}>
          Pembuat Kuis
        </div>
      </div>

      {/* 5 Slot Soal */}
      <div
        style={{
          display: 'flex',
          gap: 14,
          marginBottom: 24,
        }}
      >
        {[1, 2, 3, 4, 5].map((num, idx) => {
          const isActive = idx <= activeSlot;
          return (
            <div
              key={num}
              style={{
                width: 112,
                padding: '14px 0',
                borderRadius: 16,
                backgroundColor: isActive
                  ? 'rgba(250, 204, 21, 0.2)'
                  : 'rgba(15, 23, 42, 0.8)',
                border: `2px solid ${isActive ? '#FACC15' : 'rgba(148,163,184,0.2)'}`,
                textAlign: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 26,
                fontWeight: 800,
                color: isActive ? '#FACC15' : '#64748B',
              }}
            >
              Q{num}
            </div>
          );
        })}
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 920,
          padding: '32px 32px',
          borderRadius: 28,
          backgroundColor: 'rgba(16, 27, 46, 0.94)',
          border: '2px solid rgba(250, 204, 21, 0.45)',
          boxShadow: '0 22px 54px rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: '#F8FAFC',
            marginBottom: 22,
            lineHeight: 1.32,
          }}
        >
          &ldquo;Buatkan 5 soal jebakan pilihan ganda dari materi ini...&rdquo;
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {options.map((opt) => {
            const highlight = !opt.trap && sec >= 3.2;
            return (
              <div
                key={opt.key}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '18px 22px',
                  borderRadius: 18,
                  backgroundColor: highlight
                    ? 'rgba(52, 211, 153, 0.16)'
                    : 'rgba(9, 17, 30, 0.8)',
                  border: `2px solid ${
                    highlight ? '#34D399' : 'rgba(148,163,184,0.18)'
                  }`,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: highlight ? '#34D399' : '#1E293B',
                    color: highlight ? '#091322' : '#CBD5E1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  {opt.key}
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: '#F8FAFC' }}>
                  {opt.label}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 26,
            padding: '18px 24px',
            borderRadius: 18,
            backgroundColor: lockActive
              ? 'rgba(250, 204, 21, 0.2)'
              : 'rgba(15, 23, 42, 0.7)',
            border: `2px solid ${lockActive ? '#FACC15' : 'rgba(148,163,184,0.2)'}`,
            textAlign: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 26,
            fontWeight: 800,
            color: lockActive ? '#FACC15' : '#94A3B8',
            transform: `scale(${
              lockActive ? interpolate(lockPop, [0, 1], [0.85, 1]) * (1 + beatPulse * 0.03) : 1
            })`,
          }}
        >
          🔒 KUNCI JAWABAN DITAHAN DULU!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: MODE 3 — RINGKAS MATERI ---------- */
export const StudyModeSceneSummary: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const compressProgress = interpolate(sec, [1.5, 4.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const outputs = [
    { label: '5 Poin Inti', sub: 'Ringkasan padat siap baca', color: '#34D399', at: 4.6 },
    { label: '1 Rumus Utama', sub: 'Konsep wajib nempel', color: '#38BDF8', at: 6.8 },
    { label: 'Jebakan Ujian', sub: 'Kesalahan yang sering keluar', color: '#FACC15', at: 8.8 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '140px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ModeControlBar activeIndex={2} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 26,
            fontWeight: 800,
            color: '#34D399',
          }}
        >
          MODE 03 / 04
        </div>
        <div style={{ fontSize: 66, fontWeight: 800, color: '#F8FAFC', marginTop: 6 }}>
          Ringkas Materi
        </div>
      </div>

      {/* Ilustrasi PDF 40 halaman diperas */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          width: '100%',
          maxWidth: 920,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            padding: '26px 34px',
            borderRadius: 24,
            backgroundColor: 'rgba(244, 63, 94, 0.14)',
            border: '2px solid rgba(251, 113, 133, 0.5)',
            textAlign: 'center',
            minWidth: 280,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 48,
              fontWeight: 900,
              color: '#FDA4AF',
            }}
          >
            40+ HAL
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#CBD5E1', marginTop: 4 }}>
            Modul / PDF Tebal
          </div>
        </div>

        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: '#34D399',
            transform: `translateX(${Math.sin(sec * 6) * 6}px)`,
          }}
        >
          →
        </div>

        <div
          style={{
            padding: '26px 34px',
            borderRadius: 24,
            backgroundColor: 'rgba(52, 211, 153, 0.16)',
            border: '2.5px solid #34D399',
            textAlign: 'center',
            minWidth: 280,
            transform: `scale(${0.92 + compressProgress * 0.08 + beatPulse * 0.03})`,
            boxShadow: '0 14px 36px rgba(52,211,153,0.25)',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 48,
              fontWeight: 900,
              color: '#34D399',
            }}
          >
            1 MENIT
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#F8FAFC', marginTop: 4 }}>
            Siap Dipelajari
          </div>
        </div>
      </div>

      {/* 3 Kartu Output */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          width: '100%',
          maxWidth: 920,
        }}
      >
        {outputs.map((item, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - Math.round(item.at * fps)),
            fps,
            config: { damping: 12, stiffness: 230, mass: 0.65 },
          });
          const visible = sec >= item.at;
          return (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '26px 30px',
                borderRadius: 24,
                backgroundColor: 'rgba(16, 27, 46, 0.94)',
                border: `2px solid ${visible ? item.color : 'rgba(148,163,184,0.16)'}`,
                opacity: visible ? 1 : 0.28,
                transform: `translateX(${visible ? interpolate(pop, [0, 1], [-30, 0]) : -18}px)`,
                boxShadow: visible ? `0 14px 34px ${item.color}22` : 'none',
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  backgroundColor: `${item.color}22`,
                  border: `2px solid ${item.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 30,
                  fontWeight: 900,
                  color: item.color,
                  flexShrink: 0,
                }}
              >
                0{idx + 1}
              </div>
              <div>
                <div style={{ fontSize: 38, fontWeight: 800, color: '#F8FAFC' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#94A3B8', marginTop: 2 }}>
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

/* ---------- BABAK 05: MODE 4 — DEBAT BALIK ---------- */
export const StudyModeSceneDebate: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const levelPct = interpolate(sec, [1.0, 10.5], [22, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const attacks = [
    { text: '"Apa bukti kuatnya?"', at: 4.5 },
    { text: '"Kalau kasusnya dibalik?"', at: 6.8 },
    { text: '"Celah logikamu di mana?"', at: 8.8 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '140px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ModeControlBar activeIndex={3} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 26,
            fontWeight: 800,
            color: '#C084FC',
          }}
        >
          MODE 04 / 04 · PALING JARANG DIPAKAI
        </div>
        <div style={{ fontSize: 66, fontWeight: 800, color: '#F8FAFC', marginTop: 6 }}>
          Debat Balik
        </div>
      </div>

      {/* Arena Pendapat vs AI Penguji */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          width: '100%',
          maxWidth: 940,
          marginBottom: 26,
        }}
      >
        <div
          style={{
            padding: '28px 24px',
            borderRadius: 24,
            backgroundColor: 'rgba(16, 27, 46, 0.94)',
            border: '2px solid rgba(56, 189, 248, 0.5)',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 800,
              color: '#38BDF8',
              marginBottom: 12,
            }}
          >
            PENDAPAT KAMU
          </div>
          <div style={{ fontSize: 29, fontWeight: 700, color: '#F8FAFC', lineHeight: 1.35 }}>
            &ldquo;Menurutku strategi ini paling efektif karena hemat biaya.&rdquo;
          </div>
        </div>

        <div
          style={{
            padding: '28px 24px',
            borderRadius: 24,
            backgroundColor: 'rgba(192, 132, 252, 0.14)',
            border: '2.5px solid #C084FC',
            boxShadow: '0 14px 36px rgba(192,132,252,0.22)',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 800,
              color: '#C084FC',
              marginBottom: 12,
            }}
          >
            AI DOSEN PENGUJI
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {attacks.map((a) => {
              const show = sec >= a.at;
              return (
                <div
                  key={a.text}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    backgroundColor: show
                      ? 'rgba(15, 23, 42, 0.85)'
                      : 'rgba(15, 23, 42, 0.3)',
                    border: `1.5px solid ${show ? '#E879F9' : 'transparent'}`,
                    fontSize: 24,
                    fontWeight: 800,
                    color: show ? '#F5D0FE' : '#64748B',
                    opacity: show ? 1 : 0.35,
                  }}
                >
                  {a.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bar Pemahaman Naik Level */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          padding: '24px 30px',
          borderRadius: 24,
          backgroundColor: 'rgba(16, 27, 46, 0.94)',
          border: '2px solid rgba(52, 211, 153, 0.45)',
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
            LEVEL PEMAHAMAN
          </span>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 28,
              fontWeight: 900,
              color: levelPct >= 95 ? '#FACC15' : '#34D399',
              transform: `scale(${1 + beatPulse * 0.05})`,
            }}
          >
            {levelPct >= 95 ? 'NAIK LEVEL!' : `${Math.round(levelPct)}%`}
          </span>
        </div>
        <div
          style={{
            height: 24,
            borderRadius: 999,
            backgroundColor: '#0F172A',
            overflow: 'hidden',
            border: '1.5px solid rgba(148,163,184,0.2)',
          }}
        >
          <div
            style={{
              width: `${levelPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #C084FC, #38BDF8, #34D399, #FACC15)',
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 06: CHECKLIST 4 MODE (RINGKASAN) ---------- */
export const StudyModeSceneRecap: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const cards = [
    { num: '01', title: 'Tutor Pribadi', desc: 'Analogi santai', color: '#38BDF8', at: 3.4 },
    { num: '02', title: 'Pembuat Kuis', desc: '5 soal jebakan', color: '#FACC15', at: 5.0 },
    { num: '03', title: 'Ringkas Materi', desc: 'PDF jadi 5 poin', color: '#34D399', at: 6.5 },
    { num: '04', title: 'Debat Balik', desc: 'Cari celah logika', color: '#C084FC', at: 8.1 },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '140px 56px 500px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ModeControlBar activeIndex={4} beatPulse={beatPulse} />

      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 38, fontWeight: 800, color: '#38BDF8' }}>
          KOMBINASIKAN SEMUANYA
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: '#FACC15',
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.03})`,
          }}
        >
          4 Mode Belajar AI
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          width: '100%',
          maxWidth: 940,
          marginBottom: 26,
        }}
      >
        {cards.map((c) => {
          const lit = sec >= c.at;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(c.at * fps)),
            fps,
            config: { damping: 12, stiffness: 230, mass: 0.65 },
          });
          return (
            <div
              key={c.num}
              style={{
                padding: '30px 26px',
                borderRadius: 26,
                backgroundColor: lit ? `${c.color}1A` : 'rgba(16, 27, 46, 0.85)',
                border: `2.5px solid ${lit ? c.color : 'rgba(148,163,184,0.2)'}`,
                transform: `scale(${lit ? interpolate(pop, [0, 1], [0.9, 1]) : 0.96})`,
                boxShadow: lit ? `0 16px 38px ${c.color}28` : 'none',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 26,
                    fontWeight: 900,
                    color: c.color,
                  }}
                >
                  {c.num}
                </span>
                {lit && (
                  <span style={{ fontSize: 28, fontWeight: 900, color: '#34D399' }}>
                    ✓
                  </span>
                )}
              </div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#F8FAFC',
                  marginTop: 10,
                }}
              >
                {c.title}
              </div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#CBD5E1',
                  marginTop: 4,
                }}
              >
                {c.desc}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          padding: '20px 34px',
          borderRadius: 22,
          backgroundColor: 'rgba(52, 211, 153, 0.16)',
          border: '2px solid #34D399',
          fontSize: 32,
          fontWeight: 800,
          color: '#A7F3D0',
          textAlign: 'center',
        }}
      >
        3× Lebih Cepat · Nggak Gampang Lupa!
      </div>
    </AbsoluteFill>
  );
};
