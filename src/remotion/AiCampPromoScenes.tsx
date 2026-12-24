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
const POSTER_CALENDAR_URL = '/assets/aistudio/image_b46d77d2.png';

/* ------------------------------------------------------------------
 * Template Visual AI Camp × DBS Foundation (9:16) — 9 Babak
 * - Background seragam bernuansa poster resmi: obsidian + pendar crimson + grid + {/}
 * - Tanpa header badge pil di atas agar visual bersih & lega
 * - Adegan "AI Engineer & Data Science" dan "Bingung Mulai dari Mana?" dipisah penuh
 * ------------------------------------------------------------------ */

export const AiCampBackdrop: React.FC<{
  beatPulse: number;
}> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 60) * 14;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#060508',
        backgroundImage: `
          radial-gradient(ellipse 96% 52% at 50% 100%, rgba(185, 28, 28, ${0.54 + beatPulse * 0.1}), rgba(127, 29, 29, 0.24) 52%, transparent 84%),
          radial-gradient(circle at ${82 - drift * 0.2}% 22%, rgba(220, 38, 38, ${0.22 + beatPulse * 0.06}), transparent 44%),
          radial-gradient(circle at ${18 + drift * 0.2}% 52%, rgba(153, 27, 27, ${0.18 + beatPulse * 0.05}), transparent 48%),
          radial-gradient(rgba(255, 255, 255, 0.085) 1.2px, transparent 1.2px)
        `,
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 26px 26px',
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        <g stroke="rgba(220, 38, 38, 0.15)" strokeWidth="1.2">
          <path d="M0 980 Q540 940 1080 980" />
          <path d="M0 1120 Q540 1070 1080 1120" />
          <path d="M0 1280 Q540 1220 1080 1280" />
          <path d="M0 1460 Q540 1390 1080 1460" />
          <path d="M0 1660 Q540 1580 1080 1660" />
          <line x1="120" y1="880" x2="-40" y2="1920" />
          <line x1="320" y1="860" x2="210" y2="1920" />
          <line x1="540" y1="850" x2="540" y2="1920" />
          <line x1="760" y1="860" x2="870" y2="1920" />
          <line x1="960" y1="880" x2="1120" y2="1920" />
        </g>

        <g
          transform={`translate(540, 820) scale(${1 + beatPulse * 0.015})`}
          opacity="0.065"
        >
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fill="#EF4444"
            fontSize="430"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            {'{/}'}
          </text>
          <rect x="-85" y="65" width="170" height="22" rx="11" fill="#EF4444" />
          <rect x="-65" y="102" width="130" height="20" rx="10" fill="#EF4444" />
          <rect x="-42" y="137" width="84" height="18" rx="9" fill="#EF4444" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 01: HOOK — PERTANYAAN & REBUTAN TALENTA ---------- */
export const AiCampSceneHook: React.FC<{
  topText: string;
  mainText: string;
  accentWord: string;
  beatPulse: number;
}> = ({ mainText, accentWord, beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const hookIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const radarPulse = (sec * 0.85) % 1;
  const industryStart = Math.round(1.45 * fps);
  const industryIn = spring({
    frame: Math.max(0, frame - industryStart),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });
  const careersStart = Math.round(3.1 * fps);
  const careersIn = spring({
    frame: Math.max(0, frame - careersStart),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.65 },
  });

  const floatY = Math.sin(frame / 18) * 7;

  return (
    <AbsoluteFill
      style={{
        padding: '120px 56px 400px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Radar Pulsa Permintaan Industri */}
      <div
        style={{
          position: 'relative',
          height: 250,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
          opacity: hookIn,
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 190 + radarPulse * 240,
            height: 190 + radarPulse * 240,
            borderRadius: '50%',
            border: `2px solid rgba(250, 204, 21, ${(1 - radarPulse) * 0.45})`,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 140 + ((radarPulse + 0.5) % 1) * 200,
            height: 140 + ((radarPulse + 0.5) % 1) * 200,
            borderRadius: '50%',
            border: `2px solid rgba(239, 68, 68, ${(1 - ((radarPulse + 0.5) % 1)) * 0.55})`,
            pointerEvents: 'none',
          }}
        />

        {/* Tiga Sektor Industri */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            width: '100%',
            transform: `translateY(${floatY}px)`,
          }}
        >
          {[
            { label: 'Perbankan', color: '#F87171', delay: 0 },
            { label: 'E-Commerce', color: '#FACC15', delay: 0.16 },
            { label: 'Startup Tech', color: '#38BDF8', delay: 0.32 },
          ].map((ind) => {
            const p = spring({
              frame: Math.max(0, frame - Math.round((1.45 + ind.delay) * fps)),
              fps,
              config: { damping: 13, stiffness: 230, mass: 0.6 },
            });
            return (
              <div
                key={ind.label}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(18, 9, 13, 0.92)',
                  border: `2px solid ${ind.color}88`,
                  borderRadius: 22,
                  padding: '22px 14px',
                  textAlign: 'center',
                  opacity: sec >= 1.35 ? p : 0.2,
                  transform: `scale(${sec >= 1.35 ? interpolate(p, [0, 1], [0.8, 1]) : 0.9})`,
                  boxShadow: `0 16px 36px ${ind.color}22`,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: ind.color,
                    margin: '0 auto 12px',
                    boxShadow: `0 0 12px ${ind.color}`,
                  }}
                />
                <div
                  style={{
                    fontSize: 27,
                    fontWeight: 800,
                    color: '#F8FAFC',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {ind.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pertanyaan Pembuka */}
      <div
        style={{
          fontSize: 36,
          fontWeight: 800,
          color: '#FCA5A5',
          marginBottom: 14,
          opacity: hookIn,
          transform: `translateY(${interpolate(hookIn, [0, 1], [18, 0])}px)`,
        }}
      >
        Pernah nggak sih kamu mikir...
      </div>

      <div
        style={{
          borderLeft: '8px solid #EF4444',
          paddingLeft: 28,
          opacity: hookIn,
          transform: `translateX(${interpolate(hookIn, [0, 1], [-30, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.2,
            color: '#F8FAFC',
            marginBottom: 14,
          }}
        >
          Kenapa semua industri lagi rebutan
        </div>
        <div
          style={{
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.04,
            color: '#F8FAFC',
            opacity: sec >= 2.9 ? careersIn : 0.35,
            transform: `translateY(${sec >= 2.9 ? interpolate(careersIn, [0, 1], [22, 0]) : 16}px)`,
          }}
        >
          {mainText}
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.04,
            color: '#FACC15',
            opacity: sec >= 3.1 ? careersIn : 0.35,
            transform: `scale(${1 + beatPulse * 0.035})`,
            transformOrigin: 'left center',
          }}
        >
          {accentWord}?
        </div>
      </div>

      {/* Aksen Sub-hook */}
      <div
        style={{
          marginTop: 40,
          backgroundColor: 'rgba(20, 10, 14, 0.92)',
          border: '2px solid rgba(250, 204, 21, 0.45)',
          borderRadius: 24,
          padding: '24px 30px',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          opacity: industryIn,
          transform: `translateY(${interpolate(industryIn, [0, 1], [22, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            backgroundColor: '#FACC15',
            boxShadow: '0 0 18px #FACC15',
            flexShrink: 0,
          }}
        />
        <div style={{ fontSize: 31, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.3 }}>
          Dan kamu juga punya peluang masuk ke sana!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02: MURNI BEDA AI ENGINEER & DATA SCIENCE (TERPISAH) ---------- */
export const AiCampScenePaths: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke jeda VO clip-02:
  // 1.40s: "AI Engineer itu yang bikin sistem pintar dan asisten otomatis."
  // 5.63s: "Sementara Data Science yang baca pola data biar keputusan bisnis makin tepat."
  const titleIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const aiIn = spring({
    frame: Math.max(0, frame - Math.round(1.25 * fps)),
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });
  const dsIn = spring({
    frame: Math.max(0, frame - Math.round(5.45 * fps)),
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });

  const isAiActive = sec >= 1.25 && sec < 5.5;
  const isDsActive = sec >= 5.45;

  const barGrow = spring({
    frame: Math.max(0, frame - Math.round(5.6 * fps)),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

  const trendDraw = interpolate(sec, [5.8, 7.6], [300, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulsePos = (sec * 1.4) % 1;

  return (
    <AbsoluteFill
      style={{
        padding: '125px 54px 400px 54px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: '#FCA5A5',
            marginBottom: 8,
            letterSpacing: '0.03em',
          }}
        >
          Gampangnya Gini Bedanya
        </div>
        <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.08 }}>
          AI Engineer <span style={{ color: '#94A3B8' }}>vs</span>{' '}
          <span style={{ color: '#FACC15' }}>Data Science</span>
        </div>
      </div>

      {/* Kartu 1: AI Engineer */}
      <div
        style={{
          backgroundColor: isAiActive ? 'rgba(38, 12, 18, 0.96)' : 'rgba(18, 9, 13, 0.86)',
          border: isAiActive
            ? '3px solid #EF4444'
            : '2px solid rgba(239, 68, 68, 0.35)',
          borderRadius: 30,
          padding: '30px 32px',
          opacity: sec >= 1.1 ? aiIn : 0.25,
          transform: `translateX(${interpolate(aiIn, [0, 1], [-44, 0])}px) scale(${isAiActive ? 1.02 + beatPulse * 0.015 : 0.98})`,
          boxShadow: isAiActive
            ? '0 24px 60px rgba(220, 38, 38, 0.35)'
            : '0 14px 32px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <svg width="210" height="140" viewBox="0 0 210 140" fill="none" style={{ flexShrink: 0 }}>
          <line x1="34" y1="36" x2="105" y2="70" stroke="#FCA5A5" strokeWidth="4" opacity="0.55" />
          <line x1="34" y1="104" x2="105" y2="70" stroke="#FCA5A5" strokeWidth="4" opacity="0.55" />
          <line x1="105" y1="70" x2="176" y2="36" stroke="#38BDF8" strokeWidth="4" opacity="0.55" />
          <line x1="105" y1="70" x2="176" y2="104" stroke="#38BDF8" strokeWidth="4" opacity="0.55" />

          {/* Pulsa Sinyal Mengalir */}
          <circle
            cx={34 + (105 - 34) * pulsePos}
            cy={36 + (70 - 36) * pulsePos}
            r="6"
            fill="#FACC15"
          />
          <circle
            cx={105 + (176 - 105) * pulsePos}
            cy={70 + (36 - 70) * pulsePos}
            r="6"
            fill="#4ADE80"
          />

          <circle cx="34" cy="36" r="14" fill="#EF4444" />
          <circle cx="34" cy="104" r="14" fill="#EF4444" />
          <circle
            cx="105"
            cy="70"
            r="22"
            fill="#FACC15"
            transform={`scale(${isAiActive ? 1 + beatPulse * 0.1 : 1})`}
            style={{ transformOrigin: '105px 70px' }}
          />
          <circle cx="176" cy="36" r="14" fill="#38BDF8" />
          <circle cx="176" cy="104" r="14" fill="#38BDF8" />
        </svg>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: '#F87171', lineHeight: 1.1 }}>
            AI Engineer
          </div>
          <div
            style={{
              fontSize: 29,
              fontWeight: 700,
              color: '#F1F5F9',
              lineHeight: 1.32,
              marginTop: 10,
            }}
          >
            Bikin sistem pintar &amp; asisten otomatis
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 700,
              color: '#FCA5A5',
              marginTop: 14,
            }}
          >
            Chatbot · Prediksi · Otomasi
          </div>
        </div>
      </div>

      {/* Kartu 2: Data Science */}
      <div
        style={{
          backgroundColor: isDsActive ? 'rgba(34, 26, 8, 0.96)' : 'rgba(18, 9, 13, 0.86)',
          border: isDsActive
            ? '3px solid #FACC15'
            : '2px solid rgba(250, 204, 21, 0.35)',
          borderRadius: 30,
          padding: '30px 32px',
          opacity: sec >= 5.2 ? dsIn : 0.25,
          transform: `translateX(${sec >= 5.2 ? interpolate(dsIn, [0, 1], [44, 0]) : 36}px) scale(${isDsActive ? 1.02 + beatPulse * 0.015 : 0.98})`,
          boxShadow: isDsActive
            ? '0 24px 60px rgba(250, 204, 21, 0.26)'
            : '0 14px 32px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <svg width="210" height="140" viewBox="0 0 210 140" fill="none" style={{ flexShrink: 0 }}>
          <rect x="20" y={124 - 44 * barGrow} width="28" height={44 * barGrow} rx="8" fill="#EF4444" />
          <rect x="64" y={124 - 72 * barGrow} width="28" height={72 * barGrow} rx="8" fill="#FB7185" />
          <rect x="108" y={124 - 58 * barGrow} width="28" height={58 * barGrow} rx="8" fill="#F87171" />
          <rect x="152" y={124 - 100 * barGrow} width="28" height={100 * barGrow} rx="8" fill="#FACC15" />
          <path
            d="M28 70 L78 40 L122 54 L166 16"
            stroke="#F8FAFC"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="300"
            strokeDashoffset={trendDraw}
          />
          {isDsActive && (
            <circle
              cx="166"
              cy="16"
              r={7 + beatPulse * 3}
              fill="#FACC15"
              stroke="#060508"
              strokeWidth="3"
            />
          )}
        </svg>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: '#FACC15', lineHeight: 1.1 }}>
            Data Science
          </div>
          <div
            style={{
              fontSize: 29,
              fontWeight: 700,
              color: '#F1F5F9',
              lineHeight: 1.32,
              marginTop: 10,
            }}
          >
            Baca pola data jadi keputusan bisnis tepat
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 700,
              color: '#FDE047',
              marginTop: 14,
            }}
          >
            Pola · Insight · Strategi
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03 (BARU & TERPISAH): BINGUNG MULAI DARI MANA? ---------- */
export const AiCampSceneConfused: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke jeda VO clip-03:
  // 0.00–1.25s: "Keren banget kan?"
  // 1.80s: "pasti banyak dari kita yang bingung mulai dari mana."
  // 5.37s: "Materinya kelihatan rumit,"
  // 7.65s: "alurnya nggak jelas,"
  // 9.12s: "terus takut biayanya mahal."
  const headIn = spring({
    frame: Math.max(0, frame - Math.round(1.4 * fps)),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.65 },
  });

  const mazeDraw = interpolate(sec, [1.8, 5.1], [900, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wobble = Math.sin(sec * 3.8) * 8;

  const painItems = [
    {
      num: '01',
      title: 'Materi Kelihatan Rumit',
      sub: 'Python? Math? Deep Learning?',
      color: '#F87171',
      at: 5.35,
    },
    {
      num: '02',
      title: 'Alur Belajar Nggak Jelas',
      sub: 'Belajar loncat-loncat tanpa roadmap',
      color: '#FACC15',
      at: 7.55,
    },
    {
      num: '03',
      title: 'Takut Biayanya Mahal',
      sub: 'Bootcamp & kursus bikin ragu mulai',
      color: '#FB923C',
      at: 9.05,
    },
  ];

  const hopeIn = spring({
    frame: Math.max(0, frame - Math.round(9.7 * fps)),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '115px 54px 400px 54px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Tanda Tanya Melayang */}
      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          marginBottom: 24,
        }}
      >
        <span
          style={{
            position: 'absolute',
            left: 16,
            top: -10,
            fontSize: 66,
            fontWeight: 900,
            color: '#EF4444',
            opacity: sec >= 1.4 ? 0.55 : 0,
            transform: `rotate(${-18 + wobble}deg)`,
          }}
        >
          ?
        </span>
        <span
          style={{
            position: 'absolute',
            right: 18,
            top: 4,
            fontSize: 58,
            fontWeight: 900,
            color: '#FACC15',
            opacity: sec >= 1.4 ? 0.65 : 0,
            transform: `rotate(${16 - wobble}deg)`,
          }}
        >
          ?
        </span>

        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: sec < 1.6 ? '#4ADE80' : '#FCA5A5',
            marginBottom: 8,
          }}
        >
          {sec < 1.6 ? 'Keren Banget, Kan?' : 'Tapi Jujur Aja...'}
        </div>

        <div
          style={{
            opacity: sec >= 1.35 ? headIn : 0.12,
            transform: `scale(${sec >= 1.35 ? interpolate(headIn, [0, 1], [0.85, 1]) * (1 + beatPulse * 0.025) : 0.92})`,
          }}
        >
          <div style={{ fontSize: 68, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.04 }}>
            BINGUNG MULAI
          </div>
          <div style={{ fontSize: 74, fontWeight: 900, color: '#FACC15', lineHeight: 1.04 }}>
            DARI MANA?
          </div>
        </div>
      </div>

      {/* Labirin Roadmap Kusut (Vektor Dinamis) */}
      <div
        style={{
          backgroundColor: 'rgba(18, 9, 13, 0.9)',
          border: '2px solid rgba(239, 68, 68, 0.45)',
          borderRadius: 28,
          padding: '18px 20px',
          marginBottom: 24,
        }}
      >
        <svg width="100%" height="155" viewBox="0 0 920 155" fill="none">
          <circle cx="52" cy="78" r="18" fill="#FACC15" />
          <text x="52" y="128" textAnchor="middle" fill="#F8FAFC" fontSize="22" fontWeight="800">
            KAMU
          </text>

          {/* Tiga jalur kusut menuju jalan buntu */}
          <path
            d="M72 78 C 190 12, 260 142, 410 42 S 610 120, 740 30"
            stroke="#F87171"
            strokeWidth="5"
            strokeDasharray="900"
            strokeDashoffset={mazeDraw}
            strokeLinecap="round"
          />
          <path
            d="M72 78 C 210 142, 340 16, 480 88 S 650 18, 770 86"
            stroke="#FACC15"
            strokeWidth="5"
            strokeDasharray="900"
            strokeDashoffset={mazeDraw}
            strokeLinecap="round"
          />
          <path
            d="M72 78 C 220 78, 300 146, 510 128 S 690 140, 795 124"
            stroke="#FB923C"
            strokeWidth="5"
            strokeDasharray="900"
            strokeDashoffset={mazeDraw}
            strokeLinecap="round"
          />

          {/* Simpul X Jalan Buntu */}
          <g opacity={sec >= 5.2 ? 1 : 0.2}>
            <circle cx="755" cy="30" r="16" fill="#450A0A" stroke="#F87171" strokeWidth="3.5" />
            <path d="M748 23 L762 37 M762 23 L748 37" stroke="#F87171" strokeWidth="3.5" strokeLinecap="round" />
            <text x="840" y="37" textAnchor="middle" fill="#FCA5A5" fontSize="22" fontWeight="800">
              RUMIT
            </text>
          </g>
          <g opacity={sec >= 7.4 ? 1 : 0.2}>
            <circle cx="775" cy="86" r="16" fill="#422006" stroke="#FACC15" strokeWidth="3.5" />
            <path d="M768 79 L782 93 M782 79 L768 93" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
            <text x="852" y="93" textAnchor="middle" fill="#FDE047" fontSize="22" fontWeight="800">
              NYASAR
            </text>
          </g>
          <g opacity={sec >= 8.9 ? 1 : 0.2}>
            <circle cx="798" cy="124" r="16" fill="#431407" stroke="#FB923C" strokeWidth="3.5" />
            <path d="M791 117 L805 131 M805 117 L791 131" stroke="#FB923C" strokeWidth="3.5" strokeLinecap="round" />
            <text x="866" y="131" textAnchor="middle" fill="#FDBA74" fontSize="22" fontWeight="800">
              MAHAL
            </text>
          </g>
        </svg>
      </div>

      {/* Tiga Kartu Empati Tersinkron Suara */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {painItems.map((item) => {
          const active = sec >= item.at;
          const p = spring({
            frame: Math.max(0, frame - Math.round(item.at * fps)),
            fps,
            config: { damping: 13, stiffness: 230, mass: 0.65 },
          });
          return (
            <div
              key={item.num}
              style={{
                backgroundColor: active ? 'rgba(28, 12, 16, 0.96)' : 'rgba(18, 9, 13, 0.6)',
                border: active ? `2.5px solid ${item.color}` : '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: 22,
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                opacity: active ? p : 0.2,
                transform: `translateX(${active ? interpolate(p, [0, 1], [-36, 0]) : -18}px)`,
                boxShadow: active ? `0 14px 36px ${item.color}28` : 'none',
              }}
            >
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 28,
                  fontWeight: 900,
                  color: item.color,
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  backgroundColor: `${item.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.15 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#CBD5E1', marginTop: 3 }}>
                  {item.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Jembatan Harapan di Akhir Adegan */}
      {sec >= 9.65 && (
        <div
          style={{
            marginTop: 22,
            backgroundColor: 'rgba(250, 204, 21, 0.16)',
            border: '2px solid #FACC15',
            borderRadius: 20,
            padding: '16px 26px',
            textAlign: 'center',
            opacity: hopeIn,
            transform: `scale(${interpolate(hopeIn, [0, 1], [0.9, 1])})`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: '#FACC15' }}>
            Tenang, kamu nggak harus jalan sendiri →
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: SOLUSI AI CAMP + POSTER RESMI #1 ---------- */
export const AiCampSceneBitt: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke clip-04:
  // 2.97s: "AI Camp powered by DBS Foundation bareng Dicoding"
  // 7.26s: "beasiswa 100% gratis,"
  // 9.59s: "dan pemula bisa mulai beneran dari nol!"
  const posterIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.75 },
  });
  const card1In = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });
  const card2In = spring({
    frame: Math.max(0, frame - Math.round(7.1 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });
  const card3In = spring({
    frame: Math.max(0, frame - Math.round(9.4 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: '130px 52px 400px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#4ADE80', marginBottom: 6 }}>
          Kabar Baiknya, Kamu Nggak Jalan Sendiri!
        </div>
        <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08 }}>
          AI Camp × <span style={{ color: '#FACC15' }}>DBS Foundation</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          opacity: posterIn,
          transform: `scale(${interpolate(posterIn, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            width: 500,
            borderRadius: 26,
            overflow: 'hidden',
            border: '2.5px solid rgba(239, 68, 68, 0.78)',
            boxShadow: `0 24px 60px rgba(220, 38, 38, ${0.28 + beatPulse * 0.12})`,
            flexShrink: 0,
          }}
        >
          <Img
            src={resolveMediaSrc(POSTER_OPEN_URL)}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(18, 9, 13, 0.92)',
              borderLeft: '6px solid #EF4444',
              borderRadius: 20,
              padding: '24px 24px',
              opacity: sec >= 2.7 ? card1In : 0.25,
              transform: `translateX(${sec >= 2.7 ? interpolate(card1In, [0, 1], [28, 0]) : 18}px)`,
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.25 }}>
              AI Engineer &amp; Data Science
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: '#FCA5A5', marginTop: 6 }}>
              DBS Foundation × Dicoding
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(18, 9, 13, 0.92)',
              borderLeft: '6px solid #4ADE80',
              borderRadius: 20,
              padding: '24px 24px',
              opacity: sec >= 7.0 ? card2In : 0.25,
              transform: `translateX(${sec >= 7.0 ? interpolate(card2In, [0, 1], [28, 0]) : 18}px) scale(${sec >= 7.0 && sec < 9.3 ? 1.03 + beatPulse * 0.02 : 1})`,
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 800, color: '#4ADE80', lineHeight: 1.25 }}>
              Beasiswa 100% Gratis
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: '#E2E8F0', marginTop: 6 }}>
              Tanpa biaya pendaftaran
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(18, 9, 13, 0.92)',
              borderLeft: '6px solid #FACC15',
              borderRadius: 20,
              padding: '24px 24px',
              opacity: sec >= 9.3 ? card3In : 0.25,
              transform: `translateX(${sec >= 9.3 ? interpolate(card3In, [0, 1], [28, 0]) : 18}px) scale(${sec >= 9.3 ? 1.03 + beatPulse * 0.02 : 1})`,
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 800, color: '#FACC15', lineHeight: 1.25 }}>
              Mulai Dari Nol!
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: '#E2E8F0', marginTop: 6 }}>
              Ramah banget buat pemula
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05: TERBUKA UNTUK KAMU SEMUA + CAPSTONE TIM ---------- */
export const AiCampSceneImpact: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke clip-05:
  // 0.00s: Umum & Pemula
  // 2.55s: Murid SMK semua jurusan
  // 4.20s: Mahasiswa
  // 7.80s: Capstone Project seru bareng tim
  const bannerIn = spring({
    frame: Math.max(0, frame - Math.round(7.6 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const groups = [
    {
      title: 'Umum & Pemula',
      desc: 'Terbuka tanpa latar belakang IT',
      color: '#F87171',
      at: 0.15,
      until: 2.55,
      icon: (
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
          <rect x="10" y="14" width="48" height="32" rx="6" fill="#2A0B12" stroke="#F87171" strokeWidth="3.5" />
          <path d="M6 52 H62" stroke="#F87171" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="34" cy="30" r="7" fill="#FACC15" />
        </svg>
      ),
    },
    {
      title: 'Murid SMK',
      desc: 'Semua jurusan · Peluang Konversi PKL',
      color: '#FACC15',
      at: 2.45,
      until: 4.25,
      icon: (
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
          <path d="M12 28 L34 14 L56 28 V54 H12 Z" fill="#2A220A" stroke="#FACC15" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="27" y="38" width="14" height="16" rx="3" fill="#FACC15" />
        </svg>
      ),
    },
    {
      title: 'Mahasiswa',
      desc: 'D3 / D4 / S1 · Peluang Konversi hingga 20 SKS',
      color: '#4ADE80',
      at: 4.15,
      until: 6.2,
      icon: (
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
          <path d="M8 26 L34 14 L60 26 L34 38 Z" fill="#0C291B" stroke="#4ADE80" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M18 33 V46 C18 52, 50 52, 50 46 V33" stroke="#4ADE80" strokeWidth="3.5" />
          <path d="M56 28 V46" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '130px 56px 400px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 6 }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#FCA5A5', marginBottom: 6 }}>
          Siapa Aja Bisa Ikutan?
        </div>
        <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08 }}>
          Terbuka Untuk <span style={{ color: '#FACC15' }}>Kamu Semua</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {groups.map((item) => {
          const anim = spring({
            frame: Math.max(0, frame - Math.round(item.at * fps)),
            fps,
            config: { damping: 14, stiffness: 220, mass: 0.7 },
          });
          const isLit = sec >= item.at && sec < item.until;
          const visible = sec >= item.at - 0.1;

          return (
            <div
              key={item.title}
              style={{
                backgroundColor: isLit ? 'rgba(30, 16, 20, 0.96)' : 'rgba(18, 9, 13, 0.9)',
                border: isLit ? `3px solid ${item.color}` : `2px solid ${item.color}55`,
                borderRadius: 24,
                padding: '24px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: visible ? anim : 0.2,
                transform: `translateX(${visible ? interpolate(anim, [0, 1], [-44, 0]) : -20}px) scale(${isLit ? 1.02 + beatPulse * 0.015 : 1})`,
                boxShadow: isLit ? `0 20px 48px ${item.color}30` : '0 14px 32px rgba(0,0,0,0.45)',
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 22,
                  backgroundColor: `${item.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 800, color: item.color, lineHeight: 1.15 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#F1F5F9', marginTop: 4 }}>
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Capstone Project Seru Bareng Tim */}
      <div
        style={{
          backgroundColor: '#DC2626',
          border: '2px solid rgba(254, 202, 202, 0.5)',
          borderRadius: 24,
          padding: '24px 30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          opacity: sec >= 7.5 ? bannerIn : 0.2,
          transform: `scale(${sec >= 7.5 ? interpolate(bannerIn, [0, 1], [0.88, 1]) * (1 + beatPulse * 0.03) : 0.94})`,
          boxShadow: '0 20px 48px rgba(220, 38, 38, 0.38)',
        }}
      >
        <svg width="56" height="46" viewBox="0 0 56 46" fill="none">
          <line x1="16" y1="18" x2="40" y2="18" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="4 4" />
          <circle cx="16" cy="18" r="8" fill="#FACC15" />
          <circle cx="40" cy="18" r="8" fill="#FACC15" />
          <path d="M5 38 C5 30, 27 30, 27 38 Z" fill="#FACC15" />
          <path d="M29 38 C29 30, 51 30, 51 38 Z" fill="#FACC15" opacity={0.9} />
        </svg>
        <div style={{ fontSize: 31, fontWeight: 800, color: '#FFFFFF' }}>
          Capstone Project Seru Bareng Tim!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 06: BENEFIT SPESIAL (TERSINKRON SUARA) ---------- */
export const AiCampSceneBenefits: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke clip-06:
  // 2.17s: "100% gratis tanpa biaya,"
  // 4.48s: "peluang konversi hingga 20 SKS buat mahasiswa, PKL buat SMK,"
  // 7.16s: "plus sertifikat siap kerja!"
  const slam1 = spring({
    frame: Math.max(0, frame - Math.round(2.05 * fps)),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.6 },
  });
  const whip2 = spring({
    frame: Math.max(0, frame - Math.round(4.35 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });
  const flip3 = spring({
    frame: Math.max(0, frame - Math.round(7.05 * fps)),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.65 },
  });

  const sksNum = Math.round(
    interpolate(sec, [4.5, 5.8], [0, 20], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const underlinePct = interpolate(sec, [7.2, 8.2], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: '130px 58px 400px 58px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#FCA5A5' }}>
          Sayang Banget Kalau Dilewatkan
        </div>
        <div style={{ fontSize: 54, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.1 }}>
          Benefit Buat <span style={{ color: '#FACC15' }}>Kamu</span>
        </div>
      </div>

      {/* 1. 100% GRATIS */}
      <div
        style={{
          backgroundColor: '#DC2626',
          color: '#FFFFFF',
          border: '2px solid rgba(254, 226, 226, 0.45)',
          borderRadius: 28,
          padding: '32px 34px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: sec >= 1.95 ? slam1 : 0.2,
          transform: `scale(${sec >= 1.95 ? interpolate(slam1, [0, 1], [1.2, 1]) * (1 + beatPulse * 0.03) : 0.94})`,
          boxShadow: '0 22px 48px rgba(220, 38, 38, 0.38)',
        }}
      >
        <svg width="78" height="78" viewBox="0 0 78 78" fill="none" style={{ flexShrink: 0 }}>
          <circle cx="39" cy="39" r="35" fill="#07050A" />
          <path d="M39 14 L45 31 L63 31 L48 41 L54 58 L39 48 L24 58 L30 41 L15 31 L33 31 Z" fill="#FACC15" />
        </svg>
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.02 }}>
          100% GRATIS
        </div>
      </div>

      {/* 2. KONVERSI 20 SKS & PKL SMK */}
      <div
        style={{
          backgroundColor: 'rgba(18, 9, 13, 0.92)',
          border: '2.5px solid #22C55E',
          borderRadius: 28,
          padding: '32px 34px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: sec >= 4.25 ? whip2 : 0.2,
          transform: `translateX(${sec >= 4.25 ? interpolate(whip2, [0, 1], [-120, 0]) : -40}px)`,
        }}
      >
        <svg width="78" height="78" viewBox="0 0 78 78" fill="none" style={{ flexShrink: 0 }}>
          <rect x="6" y="6" width="66" height="66" rx="20" fill="#102C1E" stroke="#22C55E" strokeWidth="3.5" />
          <path d="M22 40 L34 52 L58 26" stroke="#4ADE80" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <div style={{ fontSize: 56, fontWeight: 800, color: '#4ADE80', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }}>
            KONVERSI {sksNum} SKS
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: '#FACC15', marginTop: 6 }}>
            &amp; Peluang PKL SMK
          </div>
        </div>
      </div>

      {/* 3. SIAP KERJA */}
      <div
        style={{
          backgroundColor: 'rgba(18, 9, 13, 0.92)',
          border: '2.5px solid #FACC15',
          borderRadius: 28,
          padding: '32px 34px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: sec >= 6.95 ? flip3 : 0.2,
          transform: `translateY(${sec >= 6.95 ? interpolate(flip3, [0, 1], [54, 0]) : 30}px)`,
        }}
      >
        <svg width="78" height="78" viewBox="0 0 78 78" fill="none" style={{ flexShrink: 0 }}>
          <rect x="12" y="24" width="54" height="40" rx="10" fill="#2A1F0A" stroke="#FACC15" strokeWidth="3.5" />
          <path d="M28 24 V16 H50 V24" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <path d="M12 40 H66" stroke="#EF4444" strokeWidth="4" />
        </svg>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 60, fontWeight: 800, color: '#FACC15', lineHeight: 1.05 }}>
            SIAP KERJA
          </div>
          <div
            style={{
              height: 7,
              width: `${underlinePct}%`,
              backgroundColor: '#FACC15',
              borderRadius: 99,
              marginTop: 10,
            }}
          />
          <div style={{ fontSize: 28, fontWeight: 700, color: '#F8FAFC', marginTop: 10 }}>
            Sertifikat Standar Global
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 07: MARK YOUR CALENDAR + POSTER RESMI #2 ---------- */
export const AiCampSceneTimeline: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke clip-07:
  // 2.38s: "Intensif SMK tutup 31 Desember 2026,"
  // 5.96s: "sedangkan umum dan mahasiswa dibuka sampai 31 Januari 2027."
  const posterIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });
  const smkIn = spring({
    frame: Math.max(0, frame - Math.round(2.25 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });
  const uniIn = spring({
    frame: Math.max(0, frame - Math.round(5.8 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const isSmkLit = sec >= 2.25 && sec < 5.9;
  const isUniLit = sec >= 5.8;

  return (
    <AbsoluteFill
      style={{
        padding: '130px 52px 400px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#FCA5A5', marginBottom: 6 }}>
          Biar Nggak Kelewatan Kuota
        </div>
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08 }}>
          Mark Your <span style={{ color: '#FACC15' }}>Calendar!</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: posterIn,
          transform: `scale(${interpolate(posterIn, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            width: 500,
            borderRadius: 26,
            overflow: 'hidden',
            border: '2.5px solid rgba(239, 68, 68, 0.7)',
            boxShadow: '0 24px 60px rgba(220, 38, 38, 0.28)',
            flexShrink: 0,
          }}
        >
          <Img
            src={resolveMediaSrc(POSTER_CALENDAR_URL)}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          <div
            style={{
              backgroundColor: isSmkLit ? 'rgba(42, 12, 16, 0.96)' : 'rgba(18, 9, 13, 0.88)',
              border: isSmkLit ? '3px solid #EF4444' : '2px solid rgba(239, 68, 68, 0.45)',
              borderRadius: 22,
              padding: 26,
              opacity: sec >= 2.1 ? smkIn : 0.25,
              transform: `translateX(${sec >= 2.1 ? interpolate(smkIn, [0, 1], [28, 0]) : 16}px) scale(${isSmkLit ? 1.03 + beatPulse * 0.025 : 1})`,
              boxShadow: isSmkLit ? '0 18px 42px rgba(239, 68, 68, 0.3)' : 'none',
            }}
          >
            <div style={{ fontSize: 25, fontWeight: 800, color: '#F87171' }}>
              Murid SMK
            </div>
            <div style={{ fontSize: 38, fontWeight: 800, color: '#F8FAFC', marginTop: 6, lineHeight: 1.15 }}>
              Tutup 31 Des 2026
            </div>
          </div>

          <div
            style={{
              backgroundColor: isUniLit ? 'rgba(38, 28, 8, 0.96)' : 'rgba(18, 9, 13, 0.88)',
              border: isUniLit ? '3px solid #FACC15' : '2px solid rgba(250, 204, 21, 0.45)',
              borderRadius: 22,
              padding: 26,
              opacity: sec >= 5.7 ? uniIn : 0.25,
              transform: `translateX(${sec >= 5.7 ? interpolate(uniIn, [0, 1], [28, 0]) : 16}px) scale(${isUniLit ? 1.03 + beatPulse * 0.025 : 1})`,
              boxShadow: isUniLit ? '0 18px 42px rgba(250, 204, 21, 0.24)' : 'none',
            }}
          >
            <div style={{ fontSize: 25, fontWeight: 800, color: '#FACC15' }}>
              Umum &amp; Mahasiswa
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#F8FAFC', marginTop: 6, lineHeight: 1.15 }}>
              Tutup 31 Jan 2027
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 08: AJAKAN LINK PENDAFTARAN + MISI 1 (VALID) ---------- */
export const AiCampSceneReferral: React.FC<{
  referralLink: string;
  beatPulse: number;
}> = ({ referralLink, beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Tersinkron ke clip-ai-camp-ch08.mp3 (13.51s):
  // 3.47s: "Yuk daftar lewat link pendaftaran ini"
  // 5.78s: "lalu tuntaskan Misi 1:"
  // 7.87s: "cukup 1 course Financial Literacy"
  // 9.70s: "dan 1 course Inspirational"
  // 11.63s: "biar pendaftaranmu langsung aktif dan valid!"
  const cardIn = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const linkIn = spring({
    frame: Math.max(0, frame - Math.round(3.4 * fps)),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.65 },
  });
  const missionBoxIn = spring({
    frame: Math.max(0, frame - Math.round(5.7 * fps)),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.68 },
  });
  const course1In = spring({
    frame: Math.max(0, frame - Math.round(7.85 * fps)),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.6 },
  });
  const course2In = spring({
    frame: Math.max(0, frame - Math.round(9.65 * fps)),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.6 },
  });
  const validIn = spring({
    frame: Math.max(0, frame - Math.round(11.55 * fps)),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.6 },
  });

  const isLinkPhase = sec >= 3.45 && sec < 5.75;
  const ripple = ((sec - 3.65) * 1.1) % 1;
  const bounce = Math.sin(sec * 6.5) * 5;

  const rawLink = (referralLink || '').trim();
  const cleanLink =
    !rawLink || rawLink.startsWith('npm ') || rawLink.startsWith('npx ')
      ? 'go.dbs.com/dbsfaicamp'
      : rawLink.replace(/^https?:\/\//i, '');

  const linkFontSize =
    cleanLink.length > 38 ? 24 : cleanLink.length > 26 ? 32 : 40;

  return (
    <AbsoluteFill
      style={{
        padding: '108px 50px 395px 50px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: '#FCA5A5',
          marginBottom: 6,
          opacity: cardIn,
        }}
      >
        Jangan Cuma Lewat di FYP
      </div>

      <div
        style={{
          fontSize: 58,
          fontWeight: 900,
          lineHeight: 1.06,
          color: '#F8FAFC',
          marginBottom: 24,
          opacity: cardIn,
        }}
      >
        Daftar &amp; Tuntaskan <span style={{ color: '#FACC15' }}>Misi 1!</span>
      </div>

      {/* LANGKAH 1: KARTU SPOTLIGHT LINK PENDAFTARAN */}
      <div style={{ position: 'relative', marginBottom: 28 }}>
        {isLinkPhase && (
          <div
            style={{
              position: 'absolute',
              inset: -8 - ripple * 22,
              borderRadius: 36,
              border: `3.5px solid rgba(250, 204, 21, ${(1 - ripple) * 0.7})`,
              pointerEvents: 'none',
            }}
          />
        )}
        <div
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #FACC15 0%, #F59E0B 100%)',
            color: '#070508',
            borderRadius: 28,
            padding: '22px 28px 26px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            opacity: sec >= 3.3 ? Math.max(0.75, linkIn) : 0.72,
            transform: `scale(${isLinkPhase ? 1.02 + beatPulse * 0.045 : 1 + beatPulse * 0.015})`,
            boxShadow: isLinkPhase
              ? '0 26px 70px rgba(250, 204, 21, 0.5)'
              : '0 16px 40px rgba(250, 204, 21, 0.25)',
            border: '3px solid #FEF08A',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: '0.14em',
              color: '#451A03',
              backgroundColor: 'rgba(255, 255, 255, 0.44)',
              padding: '5px 16px',
              borderRadius: 999,
            }}
          >
            1 · LINK PENDAFTARAN
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              width: '100%',
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <path
                d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                stroke="#070508"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                stroke="#070508"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: linkFontSize,
                fontWeight: 900,
                overflowWrap: 'anywhere',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              {cleanLink}
            </span>
          </div>

          {isLinkPhase && (
            <div
              style={{
                position: 'absolute',
                right: 20,
                bottom: -19 + bounce,
                backgroundColor: '#070508',
                color: '#FACC15',
                border: '2.5px solid #FACC15',
                borderRadius: 12,
                padding: '5px 14px',
                fontSize: 20,
                fontWeight: 900,
                boxShadow: '0 10px 24px rgba(0,0,0,0.55)',
              }}
            >
              ↑ KLIK LINK
            </div>
          )}
        </div>
      </div>

      {/* LANGKAH 2: CHECKLIST MISI 1 WAJIB BIAR VALID */}
      <div
        style={{
          backgroundColor: 'rgba(18, 9, 13, 0.94)',
          border: sec >= 5.7 ? '3px solid #4ADE80' : '2px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 28,
          padding: '24px 26px',
          textAlign: 'left',
          opacity: sec >= 5.55 ? missionBoxIn : 0.25,
          transform: `translateY(${sec >= 5.55 ? interpolate(missionBoxIn, [0, 1], [24, 0]) : 16}px)`,
          boxShadow: sec >= 5.7 ? '0 22px 54px rgba(34, 197, 94, 0.2)' : 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 21,
              fontWeight: 900,
              color: '#FACC15',
              letterSpacing: '0.06em',
            }}
          >
            2 · SELESAIKAN MISI 1
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: '#86EFAC',
              backgroundColor: 'rgba(34, 197, 94, 0.18)',
              border: '1.5px solid rgba(74, 222, 128, 0.5)',
              padding: '4px 12px',
              borderRadius: 999,
            }}
          >
            Wajib Biar Valid
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            {
              title: 'Minimal 1 Course Financial Literacy',
              active: sec >= 7.8,
              anim: course1In,
              accent: '#4ADE80',
            },
            {
              title: 'Minimal 1 Course Inspirational',
              active: sec >= 9.6,
              anim: course2In,
              accent: '#38BDF8',
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                backgroundColor: item.active ? 'rgba(30, 41, 59, 0.9)' : 'rgba(15, 23, 42, 0.55)',
                border: item.active ? `2px solid ${item.accent}` : '1.5px solid rgba(255,255,255,0.1)',
                borderRadius: 18,
                padding: '16px 20px',
                opacity: item.active ? item.anim : 0.3,
                transform: `translateX(${item.active ? interpolate(item.anim, [0, 1], [-26, 0]) : -12}px)`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: item.active ? item.accent : 'rgba(255,255,255,0.12)',
                  color: '#060508',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {item.active ? '✓' : '·'}
              </div>
              <div style={{ fontSize: 27, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.25 }}>
                {item.title}
              </div>
            </div>
          ))}
        </div>

        {/* Badge Konfirmasi Valid */}
        <div
          style={{
            marginTop: 18,
            backgroundColor: sec >= 11.55 ? '#16A34A' : 'rgba(22, 163, 74, 0.14)',
            border: '2px solid #4ADE80',
            borderRadius: 16,
            padding: '14px 20px',
            textAlign: 'center',
            opacity: sec >= 11.5 ? validIn : 0.22,
            transform: `scale(${sec >= 11.5 ? interpolate(validIn, [0, 1], [0.9, 1]) * (1 + beatPulse * 0.035) : 0.96})`,
            boxShadow: sec >= 11.55 ? '0 14px 36px rgba(34, 197, 94, 0.4)' : 'none',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.02em' }}>
            ✓ Pendaftaranmu Langsung Aktif &amp; Valid!
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
