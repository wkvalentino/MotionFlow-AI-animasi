import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #4: Halusinasi AI (9:16)
 * Area aman visual: padding top 140px, bottom 500px (ruang Maskot Waveno)
 * ------------------------------------------------------------------ */

/* ---------- BABAK 01: HOOK TANYA DULU -> PAPAN FAKTA NGAWUR -> HALUSINASI AI ---------- */
export const HallucinationSceneHook: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Disinkronkan ke audio ch01 baru (11.49s):
  // - 0.00–2.65s: "Pernah nggak sih AI ngasih jawaban ngawur?" -> Layar tanya utama
  // - 2.65–3.45s: "Fakta asli," -> Sorot kotak FAKTA ASLI?
  // - 3.45–4.85s: "atau cuma ngarang nih?" -> Sorot kotak ATAU NGARANG?
  // - 4.85–8.20s: "Lihat contoh ini: nadanya yakin banget seolah-olah fakta!" -> Papan fakta ngawur
  // - 8.20s+:     "Di dunia teknologi, fenomena ini disebut halusinasi AI." -> Reveal HALUSINASI AI!
  const isQuestionPhase = sec < 4.85;
  const isFactChoiceActive = sec >= 2.65;
  const isFakeChoiceActive = sec >= 3.45;
  const isRevealed = sec >= 8.2;

  const questionIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.68 },
  });

  const factChoicePop = spring({
    frame: Math.max(0, frame - Math.round(2.65 * fps)),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.62 },
  });

  const fakeChoicePop = spring({
    frame: Math.max(0, frame - Math.round(3.45 * fps)),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.62 },
  });

  const boardIn = spring({
    frame: Math.max(0, frame - Math.round(4.85 * fps)),
    fps,
    config: { damping: 13, stiffness: 215, mass: 0.68 },
  });

  const revealTagIn = spring({
    frame: Math.max(0, frame - Math.round(8.2 * fps)),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.62 },
  });

  const floatA = Math.sin(sec * 3.8) * 10;
  const floatB = Math.cos(sec * 3.2) * 12;

  return (
    <AbsoluteFill
      style={{
        padding: '140px 58px 500px 58px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Headline Dinamis 3 Tahap */}
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            color: isQuestionPhase ? '#38BDF8' : '#E2E8F0',
            lineHeight: 1.15,
            opacity: isQuestionPhase ? questionIn : 1,
          }}
        >
          {isQuestionPhase
            ? 'PERNAH NGGAK SIH...'
            : isRevealed
              ? 'FENOMENA INI DISEBUT'
              : 'NADANYA YAKIN BANGET'}
        </div>
        <div
          style={{
            fontSize: isQuestionPhase ? 68 : isRevealed ? 72 : 64,
            fontWeight: 800,
            color: isRevealed ? '#FB7185' : '#FACC15',
            lineHeight: 1.06,
            marginTop: 8,
            transform: `scale(${
              (isQuestionPhase ? interpolate(questionIn, [0, 1], [0.88, 1]) : 1) *
              (1 + beatPulse * 0.045)
            })`,
            textShadow: isRevealed
              ? '0 10px 30px rgba(244, 63, 94, 0.3)'
              : '0 10px 30px rgba(250, 204, 21, 0.22)',
          }}
        >
          {isQuestionPhase
            ? 'AI JAWAB NGAWUR?'
            : isRevealed
              ? 'HALUSINASI AI!'
              : 'SEOLAH-OLAH FAKTA?'}
        </div>
      </div>

      {isQuestionPhase ? (
        /* Fase 1 (0–2.18s): Kartu Pertanyaan Misteri untuk Memancing Rasa Penasaran */
        <div
          style={{
            width: '100%',
            backgroundColor: '#0B1220',
            border: '2.5px solid rgba(56, 189, 248, 0.6)',
            borderRadius: 28,
            padding: '38px 32px',
            boxShadow:
              '0 24px 65px rgba(14, 165, 233, 0.22), inset 0 0 40px rgba(56, 189, 248, 0.08)',
            opacity: questionIn,
            transform: `scale(${interpolate(questionIn, [0, 1], [0.88, 1])})`,
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          {/* Ikon Tanda Tanya Mengambang Halus */}
          <div
            style={{
              position: 'absolute',
              top: 22,
              left: 28,
              fontSize: 54,
              fontWeight: 900,
              color: 'rgba(56, 189, 248, 0.22)',
              transform: `translateY(${floatA}px) rotate(-14deg)`,
              pointerEvents: 'none',
            }}
          >
            ?
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 26,
              right: 28,
              fontSize: 64,
              fontWeight: 900,
              color: 'rgba(250, 204, 21, 0.22)',
              transform: `translateY(${floatB}px) rotate(12deg)`,
              pointerEvents: 'none',
            }}
          >
            ?
          </div>

          {/* Lingkaran Tanda Tanya Utama */}
          <div
            style={{
              width: 118,
              height: 118,
              borderRadius: 28,
              margin: '0 auto 24px auto',
              background:
                'linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(250, 204, 21, 0.2))',
              border: '3px solid #FACC15',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 72,
              fontWeight: 900,
              color: '#FACC15',
              boxShadow: '0 0 36px rgba(250, 204, 21, 0.3)',
              transform: `scale(${1 + beatPulse * 0.08}) rotate(${Math.sin(sec * 5) * 4}deg)`,
            }}
          >
            ?
          </div>

          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: '#F8FAFC',
              lineHeight: 1.32,
              marginBottom: 24,
            }}
          >
            Pernah dikasih jawaban{' '}
            <span style={{ color: '#FACC15' }}>ngawur</span> sama AI...
          </div>

          {/* Dua Pilihan Tebakan Cepat (Sinkron Kata VO) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              marginBottom: 22,
            }}
          >
            <div
              style={{
                backgroundColor: isFactChoiceActive
                  ? 'rgba(34, 197, 94, 0.2)'
                  : '#0F172A',
                border: `2px solid ${
                  isFactChoiceActive ? '#4ADE80' : 'rgba(34, 197, 94, 0.3)'
                }`,
                borderRadius: 16,
                padding: '16px 14px',
                fontSize: 24,
                fontWeight: 800,
                color: '#86EFAC',
                opacity: isFactChoiceActive ? 1 : 0.45,
                transform: `scale(${
                  isFactChoiceActive
                    ? interpolate(factChoicePop, [0, 1], [0.9, 1.05])
                    : 0.96
                })`,
                boxShadow: isFactChoiceActive
                  ? '0 0 24px rgba(34, 197, 94, 0.32)'
                  : 'none',
              }}
            >
              FAKTA ASLI?
            </div>
            <div
              style={{
                backgroundColor: isFakeChoiceActive
                  ? 'rgba(244, 63, 94, 0.2)'
                  : '#0F172A',
                border: `2px solid ${
                  isFakeChoiceActive ? '#FB7185' : 'rgba(244, 63, 94, 0.3)'
                }`,
                borderRadius: 16,
                padding: '16px 14px',
                fontSize: 24,
                fontWeight: 800,
                color: '#FDA4AF',
                opacity: isFakeChoiceActive ? 1 : 0.45,
                transform: `scale(${
                  isFakeChoiceActive
                    ? interpolate(fakeChoicePop, [0, 1], [0.9, 1.05])
                    : 0.96
                })`,
                boxShadow: isFakeChoiceActive
                  ? '0 0 24px rgba(244, 63, 94, 0.32)'
                  : 'none',
              }}
            >
              ATAU NGARANG?
            </div>
          </div>

          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 700,
              color: '#38BDF8',
              letterSpacing: '0.02em',
            }}
          >
            LIHAT CONTOHNYA ↓
          </div>
        </div>
      ) : (
        /* Fase 2 & 3 (2.18s+): Kartu Papan Jawaban Ngawur -> Stempel HALUSINASI AI */
        <div
          style={{
            width: '100%',
            backgroundColor: '#0B1220',
            border: `2.5px solid ${
              isRevealed ? 'rgba(244, 63, 94, 0.65)' : 'rgba(34, 197, 94, 0.6)'
            }`,
            borderRadius: 28,
            padding: '32px 30px',
            boxShadow: isRevealed
              ? '0 24px 60px rgba(244, 63, 94, 0.25)'
              : '0 24px 60px rgba(34, 197, 94, 0.18)',
            opacity: boardIn,
            transform: `scale(${interpolate(boardIn, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}
          >
            <span
              style={{
                padding: '8px 18px',
                borderRadius: 12,
                backgroundColor: 'rgba(34, 197, 94, 0.18)',
                border: '1.5px solid #22C55E',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 21,
                fontWeight: 800,
                color: '#4ADE80',
              }}
            >
              CONFIDENCE: 99.9%
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 20,
                color: '#94A3B8',
              }}
            >
              Papan Jawaban AI
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#0F172A',
              borderRadius: 20,
              padding: '26px 24px',
              border: '1.5px solid rgba(148, 163, 184, 0.2)',
              marginBottom: 22,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#38BDF8',
                marginBottom: 10,
              }}
            >
              &ldquo;Fakta Sejarah Hari Ini:&rdquo;
            </div>
            <div
              style={{
                fontSize: 33,
                fontWeight: 800,
                color: '#F8FAFC',
                lineHeight: 1.32,
              }}
            >
              Menara Eiffel selesai dibangun tahun{' '}
              <span style={{ color: '#FACC15' }}>1998</span> oleh insinyur{' '}
              <span style={{ color: '#4ADE80' }}>Budi Santoso</span>.
            </div>
          </div>

          {/* Stempel Halusinasi Muncul saat VO "...halusinasi AI" */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 22px',
              borderRadius: 16,
              backgroundColor: isRevealed
                ? 'rgba(244, 63, 94, 0.2)'
                : 'rgba(56, 189, 248, 0.1)',
              border: `2px solid ${isRevealed ? '#F43F5E' : 'rgba(56, 189, 248, 0.35)'}`,
              opacity: isRevealed ? revealTagIn : 0.85,
              transform: `scale(${
                isRevealed ? interpolate(revealTagIn, [0, 1], [0.88, 1]) : 1
              })`,
            }}
          >
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: isRevealed ? '#FECDD3' : '#CBD5E1',
              }}
            >
              {isRevealed ? 'NGARANG TAPI PERCAYA DIRI!' : 'Terdengar meyakinkan, kan?'}
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 800,
                color: isRevealed ? '#F43F5E' : '#38BDF8',
              }}
            >
              {isRevealed ? 'FAKTA NGAWUR' : 'CEK FAKTA?'}
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02: KETIK DAFTAR BUKU DI LAPTOP -> JADI TANDA TANYA MERAH ---------- */
export const HallucinationSceneFakeBooks: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Disinkronkan ke ch02 (11.76s): ketik (1.1-3.85s), buku (4.25s & 5.65s), "...padahal pas kamu cek" (9.0s)
  const fakeSwitchSec = 9.0;
  const isFakeRevealed = sec >= fakeSwitchSec;

  const promptText = 'Cariin referensi jurnal & daftar buku AI...';
  const typedLen = Math.min(
    promptText.length,
    Math.floor(
      interpolate(sec, [1.1, 3.85], [0, promptText.length], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );

  const books = [
    {
      title: 'Deep Neural Architectures in Practice',
      author: 'Prof. Dr. Hendra Kusuma',
      year: '2021 · Jurnal Informatika Nusantara',
      appearSec: 4.25,
    },
    {
      title: 'Foundations of Cognitive Machine Learning',
      author: 'Dr. Clara Wijaya & R. Pratama',
      year: '2022 · Penerbit Akademika Press',
      appearSec: 5.65,
    },
  ];

  const redPop = spring({
    frame: Math.max(0, frame - Math.round(fakeSwitchSec * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });
  const banner404Pop = spring({
    frame: Math.max(0, frame - Math.round(9.65 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });

  const shakeX =
    isFakeRevealed && sec < fakeSwitchSec + 0.6
      ? Math.sin(frame * 2.2) * 10
      : 0;

  return (
    <AbsoluteFill
      style={{
        padding: '140px 58px 500px 58px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: isFakeRevealed ? '#FB7185' : '#38BDF8',
          }}
        >
          {isFakeRevealed ? 'PAS KAMU CEK KE SUMBER ASLI...' : 'CONTOH PALING SERING'}
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: isFakeRevealed ? '#F43F5E' : '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          {isFakeRevealed ? 'BUKUNYA NGGAK ADA!' : 'MINTA REFERENSI BUKU'}
        </div>
      </div>

      {/* Laptop Mockup */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateX(${shakeX}px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            borderRadius: '26px 26px 10px 10px',
            backgroundColor: isFakeRevealed ? '#1B0912' : '#0B1220',
            border: `3px solid ${isFakeRevealed ? '#F43F5E' : '#38BDF8'}`,
            boxShadow: isFakeRevealed
              ? '0 24px 65px rgba(244, 63, 94, 0.35)'
              : '0 24px 60px rgba(15, 23, 42, 0.55)',
            padding: '24px 26px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Bar Prompt Laptop */}
          <div
            style={{
              backgroundColor: '#0F172A',
              borderRadius: 14,
              padding: '14px 18px',
              border: '1.5px solid rgba(56, 189, 248, 0.35)',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 21,
              color: '#E2E8F0',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>
              <span style={{ color: '#38BDF8', marginRight: 8 }}>&gt;</span>
              {promptText.slice(0, typedLen)}
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 20,
                  backgroundColor: '#FACC15',
                  marginLeft: 4,
                  verticalAlign: 'middle',
                  opacity: frame % 20 < 12 ? 1 : 0,
                }}
              />
            </span>
          </div>

          {/* Daftar Judul Buku & Penulis Tampak Resmi */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {books.map((book, i) => {
              const delayF = Math.round(book.appearSec * fps);
              const pop = spring({
                frame: Math.max(0, frame - delayF),
                fps,
                config: { damping: 14, stiffness: 230, mass: 0.65 },
              });
              const visible = frame >= delayF;
              return (
                <div
                  key={book.title}
                  style={{
                    backgroundColor: isFakeRevealed
                      ? 'rgba(42, 10, 20, 0.92)'
                      : 'rgba(15, 23, 42, 0.92)',
                    border: `2px solid ${
                      isFakeRevealed
                        ? '#F43F5E'
                        : visible
                          ? 'rgba(56, 189, 248, 0.45)'
                          : 'rgba(148,163,184,0.12)'
                    }`,
                    borderRadius: 18,
                    padding: '18px 20px',
                    opacity: visible ? pop : 0.15,
                    transform: `translateY(${
                      visible ? interpolate(pop, [0, 1], [18, 0]) : 12
                    }px)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 25,
                        fontWeight: 800,
                        color: isFakeRevealed ? '#FECDD3' : '#F8FAFC',
                        textDecoration: isFakeRevealed ? 'line-through' : 'none',
                      }}
                    >
                      {book.title}
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 600,
                        color: isFakeRevealed ? '#FDA4AF' : '#38BDF8',
                        marginTop: 4,
                      }}
                    >
                      {book.author}
                    </div>
                    <div
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 18,
                        color: '#94A3B8',
                        marginTop: 2,
                      }}
                    >
                      {book.year}
                    </div>
                  </div>

                  {/* Berubah jadi Tanda Tanya Merah Besar */}
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 16,
                      backgroundColor: isFakeRevealed
                        ? '#F43F5E'
                        : 'rgba(56, 189, 248, 0.18)',
                      border: `2px solid ${isFakeRevealed ? '#FECDD3' : '#38BDF8'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 38,
                      fontWeight: 900,
                      color: isFakeRevealed ? '#FFFFFF' : '#38BDF8',
                      flexShrink: 0,
                      transform: isFakeRevealed
                        ? `scale(${redPop * (1 + beatPulse * 0.08)}) rotate(${
                            (i === 0 ? -6 : 6) * Math.sin(frame * 0.25)
                          }deg)`
                        : 'scale(1)',
                      boxShadow: isFakeRevealed
                        ? '0 0 28px rgba(244, 63, 94, 0.6)'
                        : 'none',
                    }}
                  >
                    {isFakeRevealed ? '?' : '✓'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Overlay Banner Tanda Tanya Merah */}
          {sec >= 9.65 && (
            <div
              style={{
                marginTop: 18,
                padding: '14px 20px',
                borderRadius: 16,
                backgroundColor: '#F43F5E',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transform: `scale(${banner404Pop})`,
              }}
            >
              <span style={{ fontSize: 25, fontWeight: 800 }}>
                ? ? ? · REFERENSI FIKTIF (KARANGAN AI)
              </span>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                404 NOT FOUND
              </span>
            </div>
          )}
        </div>

        {/* Alas Laptop */}
        <div
          style={{
            width: '106%',
            height: 26,
            borderRadius: '0 0 20px 20px',
            backgroundColor: '#334155',
            borderTop: '2px solid #475569',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03: MESIN PUZZLE & KATA BERCAHAYA MELAYANG KE KEPALA ---------- */
export const HallucinationScenePuzzleMachine: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Disinkronkan ke ch03 (8.86s):
  // 0-2.0s "Kok bisa AI mengarang?", 2.8s token mulai masuk, 4.05s "bukan 'ensiklopedia fakta'", 7.05s "mesin penebak kata"
  const words = [
    { text: 'Menurut', x: -290, delay: 2.8, color: '#38BDF8' },
    { text: 'data', x: -120, delay: 3.6, color: '#4ADE80' },
    { text: 'riset', x: 60, delay: 4.4, color: '#FACC15' },
    { text: 'terbaru', x: 245, delay: 5.2, color: '#A78BFA' },
    { text: '2026...', x: -30, delay: 6.0, color: '#38BDF8' },
  ];

  const isNotEncyclopedia = sec >= 4.05;
  const isWordPredictor = sec >= 7.05;

  const notCardPop = spring({
    frame: Math.max(0, frame - Math.round(4.05 * fps)),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.65 },
  });
  const puzzleCardPop = spring({
    frame: Math.max(0, frame - Math.round(7.05 * fps)),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.65 },
  });
  const cardIn = spring({
    frame: Math.max(0, frame - Math.round(7.1 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '140px 58px 500px 58px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 36, fontWeight: 800, color: '#38BDF8' }}>
          KOK BISA AI MENGARANG?
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          MESIN PENEBAK KATA
        </div>
      </div>

      {/* Perbandingan: Bukan Ensiklopedia vs Mesin Puzzle */}
      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 18,
          marginBottom: 26,
        }}
      >
        <div
          style={{
            backgroundColor: '#1C0B13',
            border: `2px solid ${
              isNotEncyclopedia ? '#F43F5E' : 'rgba(244, 63, 94, 0.28)'
            }`,
            borderRadius: 20,
            padding: '18px 20px',
            textAlign: 'center',
            opacity: isNotEncyclopedia ? 1 : 0.3,
            transform: `scale(${
              isNotEncyclopedia ? interpolate(notCardPop, [0, 1], [0.9, 1]) : 0.96
            })`,
            boxShadow: isNotEncyclopedia
              ? '0 0 24px rgba(244, 63, 94, 0.28)'
              : 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 800,
              color: '#FB7185',
            }}
          >
            ✕ BUKAN INI
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#FECDD3', marginTop: 6 }}>
            Ensiklopedia Fakta
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#061A2B',
            border: `2px solid ${
              isWordPredictor ? '#38BDF8' : 'rgba(56, 189, 248, 0.25)'
            }`,
            borderRadius: 20,
            padding: '18px 20px',
            textAlign: 'center',
            opacity: isWordPredictor ? 1 : 0.3,
            transform: `scale(${
              isWordPredictor ? interpolate(puzzleCardPop, [0, 1], [0.9, 1.03]) : 0.96
            })`,
            boxShadow: isWordPredictor
              ? '0 0 32px rgba(56, 189, 248, 0.4)'
              : 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 800,
              color: '#38BDF8',
            }}
          >
            ✓ CARA KERJANYA
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#E0F2FE', marginTop: 6 }}>
            Mesin Puzzle Kata
          </div>
        </div>
      </div>

      {/* Area Kata-Kata Bercahaya Melayang Turun ke Kepala Maskot */}
      <div
        style={{
          width: '100%',
          height: 360,
          borderRadius: 28,
          backgroundColor: 'rgba(8, 17, 34, 0.9)',
          border: '2px solid rgba(56, 189, 248, 0.5)',
          boxShadow:
            '0 24px 60px rgba(0,0,0,0.45), inset 0 0 40px rgba(56, 189, 248, 0.12)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 26px',
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            fontWeight: 700,
            color: '#94A3B8',
          }}
        >
          TOKEN KATA MASUK KE MESIN PUZZLE ↓
        </div>

        {/* Chip Kata Bercahaya Melayang */}
        <div style={{ position: 'relative', width: '100%', height: 150 }}>
          {words.map((w, idx) => {
            const floatY =
              Math.sin(sec * 3 + idx * 1.4) * 14 +
              interpolate(sec - w.delay, [0, 3.5], [0, 48], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
            const appear = spring({
              frame: Math.max(0, frame - Math.round(w.delay * fps)),
              fps,
              config: { damping: 13, stiffness: 210, mass: 0.65 },
            });
            return (
              <div
                key={w.text}
                style={{
                  position: 'absolute',
                  left: `calc(50% + ${w.x}px)`,
                  top: 18,
                  transform: `translate(-50%, ${floatY}px) scale(${appear})`,
                  opacity: frame >= Math.round(w.delay * fps) ? appear : 0,
                  padding: '12px 22px',
                  borderRadius: 16,
                  backgroundColor: '#0F172A',
                  border: `2px solid ${w.color}`,
                  color: w.color,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 25,
                  fontWeight: 800,
                  boxShadow: `0 0 24px ${w.color}44`,
                  whiteSpace: 'nowrap',
                }}
              >
                [{w.text}]
              </div>
            );
          })}
        </div>

        {/* Rangkaian Kalimat Hasil Tebakan */}
        <div
          style={{
            width: '100%',
            padding: '16px 22px',
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: '2px solid #FACC15',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: cardIn,
            transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 700, color: '#F8FAFC' }}>
            &ldquo;Menurut data riset terbaru 2026...&rdquo;
          </span>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 800,
              color: '#FACC15',
              marginLeft: 12,
              flexShrink: 0,
            }}
          >
            AUTO-SAMBUNG
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: RAK BUKU KOSONG DITAMBAL POTONGAN KATA ACAK ---------- */
export const HallucinationSceneBookshelfGap: React.FC<{
  beatPulse: number;
}> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Disinkronkan ke ch04 (12.43s):
  // 7.4s "datanya kurang atau tidak ditemukan", 9.4s & 10.45s "AI tetap merangkai kalimat..."
  const patch1 = spring({
    frame: Math.max(0, frame - Math.round(9.4 * fps)),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.7 },
  });
  const patch2 = spring({
    frame: Math.max(0, frame - Math.round(10.45 * fps)),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.7 },
  });
  const summaryIn = spring({
    frame: Math.max(0, frame - Math.round(9.5 * fps)),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  const isMissingGapAlert = sec >= 7.4;
  const isPatched1 = sec >= 9.4;
  const isPatched2 = sec >= 10.45;

  return (
    <AbsoluteFill
      style={{
        padding: '140px 58px 500px 58px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 36, fontWeight: 800, color: '#38BDF8' }}>
          SAAT DATA LATIHAN KURANG
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          BAGIAN KOSONG DITAMBAL
        </div>
      </div>

      {/* Ilustrasi Rak Buku */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: '2.5px solid rgba(56, 189, 248, 0.5)',
          borderRadius: 28,
          padding: '28px 26px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Rak Baris 1 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 12,
            height: 185,
            padding: '0 14px 14px 14px',
            borderBottom: '10px solid #334155',
            marginBottom: 26,
          }}
        >
          {[
            { label: 'FAKTA', h: 150, color: '#2563EB' },
            { label: 'DATA', h: 162, color: '#0284C7' },
            { label: 'SEJARAH', h: 144, color: '#1D4ED8' },
          ].map((b) => (
            <div
              key={b.label}
              style={{
                flex: 1,
                height: b.h,
                borderRadius: 10,
                backgroundColor: b.color,
                border: '2px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 20,
                fontWeight: 800,
                color: '#E0F2FE',
              }}
            >
              {b.label}
            </div>
          ))}

          {/* Slot Kosong 1 Ditambal Potongan Kata Acak */}
          <div
            style={{
              flex: 1.25,
              height: 158,
              borderRadius: 10,
              border: isPatched1
                ? '2.5px solid #FACC15'
                : isMissingGapAlert
                  ? '3px dashed #F43F5E'
                  : '2.5px dashed rgba(244, 63, 94, 0.55)',
              backgroundColor: isPatched1
                ? '#F59E0B'
                : isMissingGapAlert
                  ? 'rgba(244, 63, 94, 0.22)'
                  : 'rgba(244, 63, 94, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: isPatched1
                ? `translate(${interpolate(patch1, [0, 1], [120, 0])}px, ${interpolate(
                    patch1,
                    [0, 1],
                    [-40, 0]
                  )}px)`
                : 'none',
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 800,
                color: isPatched1 ? '#091322' : '#FB7185',
                textAlign: 'center',
                padding: '0 6px',
              }}
            >
              {isPatched1 ? 'TEBAKAN MIRIP' : '[KOSONG]'}
            </span>
          </div>
        </div>

        {/* Rak Baris 2 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 12,
            height: 185,
            padding: '0 14px 14px 14px',
            borderBottom: '10px solid #334155',
            marginBottom: 22,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 152,
              borderRadius: 10,
              backgroundColor: '#0F766E',
              border: '2px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 800,
              color: '#CCFBF1',
            }}
          >
            POLA
          </div>

          {/* Slot Kosong 2 Ditambal Potongan Kata Acak */}
          <div
            style={{
              flex: 1.35,
              height: 152,
              borderRadius: 10,
              border: isPatched2
                ? '2.5px solid #38BDF8'
                : isMissingGapAlert
                  ? '3px dashed #F43F5E'
                  : '2.5px dashed rgba(244, 63, 94, 0.55)',
              backgroundColor: isPatched2
                ? '#0284C7'
                : isMissingGapAlert
                  ? 'rgba(244, 63, 94, 0.22)'
                  : 'rgba(244, 63, 94, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: isPatched2
                ? `translate(${interpolate(patch2, [0, 1], [-120, 0])}px, ${interpolate(
                    patch2,
                    [0, 1],
                    [-36, 0]
                  )}px)`
                : 'none',
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 800,
                color: isPatched2 ? '#F8FAFC' : '#FB7185',
                textAlign: 'center',
                padding: '0 6px',
              }}
            >
              {isPatched2 ? 'KATA ACAK RAPI' : '[TAK ADA DATA]'}
            </span>
          </div>

          {[
            { label: 'KALIMAT', h: 162, color: '#1E40AF' },
            { label: 'BAHASA', h: 146, color: '#2563EB' },
          ].map((b) => (
            <div
              key={b.label}
              style={{
                flex: 1,
                height: b.h,
                borderRadius: 10,
                backgroundColor: b.color,
                border: '2px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 800,
                color: '#E0F2FE',
              }}
            >
              {b.label}
            </div>
          ))}
        </div>

        {/* Kesimpulan Bawah Rak */}
        <div
          style={{
            padding: '16px 22px',
            borderRadius: 16,
            backgroundColor: 'rgba(250, 204, 21, 0.14)',
            border: '1.5px solid rgba(250, 204, 21, 0.5)',
            textAlign: 'center',
            fontSize: 25,
            fontWeight: 700,
            color: '#FEF08A',
            opacity: sec >= 9.5 ? summaryIn : 0.28,
            transform: `scale(${sec >= 9.5 ? interpolate(summaryIn, [0, 1], [0.94, 1]) : 0.98})`,
          }}
        >
          AI memilih tetap merangkai kata yang terlihat rapi ketimbang diam!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05: KACAMATA DETEKTIF + 3 IKON CENTANG HIJAU HOLOGRAM ---------- */
export const HallucinationSceneThreeTricks: React.FC<{
  beatPulse: number;
}> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Disinkronkan tepat ke ch05 (19.85s): Pertama (2.50s), Kedua (9.06s), Ketiga (15.44s)
  const tricks = [
    {
      num: '01',
      title: 'TAMBAH INSTRUKSI JUJUR',
      desc: '“Kalau nggak yakin atau datanya nggak ada, bilang tidak tahu.”',
      appearSec: 2.5,
    },
    {
      num: '02',
      title: 'PAKAI SUMBER ASLI',
      desc: 'Aktifkan Web Search atau unggah dokumen PDF sumbermu sendiri.',
      appearSec: 9.05,
    },
    {
      num: '03',
      title: 'CEK ULANG SEBELUM PAKAI',
      desc: 'Wajib verifikasi angka, tanggal, dan kutipan sebelum dipublikasi.',
      appearSec: 15.45,
    },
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
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: '#4ADE80',
            letterSpacing: '0.03em',
          }}
        >
          BIAR NGGAK GAMPANG KETIPU
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          3 TRIK ANTI HALUSINASI
        </div>
      </div>

      {/* Layar Hologram dengan 3 Ikon Centang Hijau */}
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: 'rgba(6, 22, 28, 0.9)',
          border: '2.5px solid rgba(74, 222, 128, 0.55)',
          boxShadow:
            '0 0 60px rgba(34, 197, 94, 0.2), inset 0 0 40px rgba(56, 189, 248, 0.1)',
          padding: '26px 24px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(180deg, rgba(74,222,128,0.04) 0px, rgba(74,222,128,0.04) 2px, transparent 2px, transparent 8px)',
            pointerEvents: 'none',
            borderRadius: 26,
          }}
        />

        {tricks.map((t, idx) => {
          const delayF = Math.round(t.appearSec * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayF),
            fps,
            config: { damping: 12, stiffness: 230, mass: 0.65 },
          });
          const isVisible = frame >= delayF;
          const nextAppear =
            idx < tricks.length - 1 ? tricks[idx + 1].appearSec : 999;
          const isCurrent = sec >= t.appearSec && sec < nextAppear;

          return (
            <div
              key={t.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '22px 22px',
                borderRadius: 22,
                backgroundColor: isCurrent
                  ? 'rgba(10, 32, 26, 0.96)'
                  : 'rgba(11, 18, 32, 0.85)',
                border: `2px solid ${
                  isVisible ? '#22C55E' : 'rgba(148, 163, 184, 0.16)'
                }`,
                boxShadow: isCurrent
                  ? '0 0 32px rgba(34, 197, 94, 0.32)'
                  : 'none',
                opacity: isVisible ? pop : 0.15,
                transform: `translateX(${
                  isVisible ? interpolate(pop, [0, 1], [-44, 0]) : -18
                }px) scale(${isCurrent ? 1.02 + beatPulse * 0.015 : 1})`,
              }}
            >
              {/* Ikon Centang Hijau */}
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  backgroundColor: isVisible
                    ? '#22C55E'
                    : 'rgba(34, 197, 94, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: isVisible
                    ? '0 0 24px rgba(34, 197, 94, 0.45)'
                    : 'none',
                }}
              >
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke={isVisible ? '#052E16' : '#4ADE80'}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 24,
                    fontWeight: 800,
                    color: '#4ADE80',
                  }}
                >
                  {t.num} · {t.title}
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    lineHeight: 1.35,
                    marginTop: 5,
                  }}
                >
                  {t.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
