import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import {
  AntigravityLogo,
  CursorLogo,
  KiroLogo,
  SublimeLogo,
  VimLogo,
  VsCodeLogo,
  WindsurfLogo,
} from './ToolLogos';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #9:
 * Editor Jadul vs AI Agent (6 Babak · 40 Detik · Seamless Loop)
 * Area aman visual: padding top 130px, bottom 500px (ruang Maskot & Takarir)
 * ------------------------------------------------------------------ */

const LightningDivider: React.FC<{
  glow?: number;
  width?: number;
  height?: number;
}> = ({ glow = 1, width = 120, height = 760 }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 120 760"
    fill="none"
    style={{
      overflow: 'visible',
      filter: `drop-shadow(0 0 ${16 * glow}px #FACC15) drop-shadow(0 0 ${30 * glow}px #FFFFFF)`,
    }}
  >
    <path
      d="M62 0 L42 150 L74 166 L36 330 L78 352 L32 528 L72 548 L56 760"
      stroke="#FEF08A"
      strokeWidth="12"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M62 0 L42 150 L74 166 L36 330 L78 352 L32 528 L72 548 L56 760"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- SCENE 1: HOOK — LIGHTNING SPLIT (0:00–0:05 · 5.0s) ---------- */
export const BattleSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const leftSlide = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });
  const rightSlide = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });
  const vsPop = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: { damping: 8, stiffness: 320, mass: 0.52 },
  });

  // Subtle camera shake on lightning impact (0.0 -> 0.5s)
  const shakeDecay = interpolate(sec, [0, 0.5], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(sec * 78) * 9 * shakeDecay;
  const shakeY = Math.cos(sec * 64) * 6 * shakeDecay;

  const boltGlow = 0.8 + Math.sin(sec * 18) * 0.25 + beatPulse * 0.3;

  return (
    <AbsoluteFill
      style={{
        padding: '130px 44px 500px 44px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 22,
          fontWeight: 900,
          color: '#FACC15',
          letterSpacing: '0.1em',
          marginBottom: 22,
          textAlign: 'center',
        }}
      >
        DUNIA CODING KEBELAH DUA
      </div>

      {/* Arena Split Kiri (Biru JADUL) vs Kanan (Hijau AI AGENT) */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 960,
          height: 620,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 18,
          alignItems: 'stretch',
        }}
      >
        {/* Kubu Kiri: JADUL (Electric Blue) */}
        <div
          style={{
            borderRadius: 34,
            background: 'linear-gradient(160deg, rgba(14, 116, 144, 0.42) 0%, rgba(15, 23, 42, 0.96) 100%)',
            border: '3.5px solid #38BDF8',
            boxShadow: '0 0 48px rgba(56, 189, 248, 0.32)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px 24px',
            transform: `translateX(${interpolate(leftSlide, [0, 1], [-180, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color: '#7DD3FC',
              letterSpacing: '0.1em',
              marginBottom: 18,
            }}
          >
            KUBU KIRI
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 26,
            }}
          >
            <VsCodeLogo size={62} />
            <SublimeLogo size={54} />
            <VimLogo size={54} />
          </div>
          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              color: '#38BDF8',
              lineHeight: 1,
              textShadow: '0 0 32px rgba(56, 189, 248, 0.65)',
              transform: `scale(${1 + beatPulse * 0.04})`,
            }}
          >
            JADUL
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 800,
              color: '#BAE6FD',
            }}
          >
            Editor Manual
          </div>
        </div>

        {/* Kubu Kanan: AI AGENT (Neon Green) */}
        <div
          style={{
            borderRadius: 34,
            background: 'linear-gradient(200deg, rgba(22, 163, 74, 0.36) 0%, rgba(15, 23, 42, 0.96) 100%)',
            border: '3.5px solid #4ADE80',
            boxShadow: '0 0 48px rgba(74, 222, 128, 0.32)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px 24px',
            transform: `translateX(${interpolate(rightSlide, [0, 1], [180, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color: '#86EFAC',
              letterSpacing: '0.1em',
              marginBottom: 18,
            }}
          >
            KUBU KANAN
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, auto)',
              gap: 10,
              marginBottom: 22,
            }}
          >
            <CursorLogo size={48} />
            <WindsurfLogo size={48} />
            <KiroLogo size={48} />
            <AntigravityLogo size={48} />
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: '#4ADE80',
              lineHeight: 1.02,
              textAlign: 'center',
              textShadow: '0 0 32px rgba(74, 222, 128, 0.65)',
              transform: `scale(${1 + beatPulse * 0.04})`,
            }}
          >
            AI AGENT
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 800,
              color: '#BBF7D0',
            }}
          >
            Auto Multi-File
          </div>
        </div>

        {/* Garis Petir Vertikal di Tengah */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        >
          <LightningDivider glow={boltGlow} height={680} />
        </div>

        {/* Badge VS */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 96,
            height: 96,
            borderRadius: 999,
            backgroundColor: '#091322',
            border: '4px solid #FACC15',
            boxShadow: '0 0 38px rgba(250, 204, 21, 0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 38,
            fontWeight: 900,
            color: '#FACC15',
            zIndex: 6,
            transform: `translate(-50%, -50%) scale(${interpolate(vsPop, [0, 1], [1.6, 1]) * (1 + beatPulse * 0.06)})`,
          }}
        >
          VS
        </div>
      </div>

      <div
        style={{
          marginTop: 28,
          fontSize: 32,
          fontWeight: 900,
          color: '#FFFFFF',
          textAlign: 'center',
        }}
      >
        Kamu masih bertahan di mana?
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2: KUBU JADUL TOOLS & BIAYA (0:05–0:12 · 7.0s) ---------- */
export const BattleSceneJadulTools: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const editors = [
    { name: 'VS Code', sub: 'Polos tanpa ekstensi AI', Logo: VsCodeLogo, at: 0.35 },
    { name: 'Sublime Text', sub: 'Super cepat & responsif', Logo: SublimeLogo, at: 1.55 },
    { name: 'Vim', sub: 'Full keyboard di terminal', Logo: VimLogo, at: 2.75 },
  ];

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(4.15 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.54 },
  });
  const showBadge = sec >= 4.15;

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
            color: '#38BDF8',
            letterSpacing: '0.1em',
          }}
        >
          KUBU 01 · ELECTRIC BLUE
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          Editor Jadul
        </div>
      </div>

      {/* 3 Kartu Biru Stacked Vertikal */}
      <div
        style={{
          width: '100%',
          maxWidth: 880,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          marginBottom: 30,
        }}
      >
        {editors.map((ed) => {
          const lit = sec >= ed.at;
          const Logo = ed.Logo;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(ed.at * fps)),
            fps,
            config: { damping: 11, stiffness: 280, mass: 0.56 },
          });
          return (
            <div
              key={ed.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '26px 32px',
                borderRadius: 26,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: `3px solid ${lit ? '#38BDF8' : 'rgba(148,163,184,0.16)'}`,
                boxShadow: lit ? '0 18px 46px rgba(56, 189, 248, 0.24)' : 'none',
                transform: `translateY(${lit ? interpolate(pop, [0, 1], [68, 0]) : 36}px) scale(${lit ? 1 + beatPulse * 0.025 : 0.96})`,
                opacity: lit ? 1 : 0.22,
              }}
            >
              <Logo size={72} />
              <div>
                <div style={{ fontSize: 40, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                  {ed.name}
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#7DD3FC',
                    marginTop: 6,
                  }}
                >
                  {ed.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lencana Hijau 100% GRATIS + RAM Chip RINGAN */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          transform: `scale(${showBadge ? interpolate(badgePop, [0, 1], [0.65, 1]) * (1 + beatPulse * 0.04) : 0.85})`,
          opacity: showBadge ? 1 : 0.2,
        }}
      >
        <div
          style={{
            padding: '16px 34px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #10B981 0%, #4ADE80 100%)',
            border: '3px solid #BBF7D0',
            color: '#052E16',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 30,
            fontWeight: 900,
            boxShadow: '0 0 36px rgba(74, 222, 128, 0.5)',
          }}
        >
          100% GRATIS
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '16px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(14, 116, 144, 0.35)',
            border: '2.5px solid #38BDF8',
            color: '#E0F2FE',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 25,
            fontWeight: 900,
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="7" width="16" height="10" rx="2" stroke="#38BDF8" strokeWidth="2.2" />
            <rect x="8" y="10" width="3" height="4" fill="#38BDF8" />
            <rect x="13" y="10" width="3" height="4" fill="#38BDF8" />
            <line x1="7" y1="17" x2="7" y2="20" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="17" x2="12" y2="20" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <line x1="17" y1="17" x2="17" y2="20" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
          RINGAN
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3: KUBU JADUL PLUS-MINUS (0:12–0:18 · 6.0s) ---------- */
export const BattleSceneJadulProsCons: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // 0..2.9s: Brain centered pulsing -> 2.9..3.6s: Brain slides left, Hourglass enters right spinning
  const shift = spring({
    frame: Math.max(0, frame - Math.round(2.9 * fps)),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.62 },
  });
  const showHourglass = sec >= 2.85;
  const spinDeg = Math.max(0, (sec - 2.9) * 115);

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
          PLUS &amp; MINUS KUBU JADUL
        </div>
        <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          Tajam Tapi Butuh Waktu
        </div>
      </div>

      {/* Arena Shift: Brain -> Left, Hourglass -> Right */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 920,
          height: 440,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Geometric Brain Icon Card */}
        <div
          style={{
            position: 'absolute',
            width: 400,
            height: 360,
            borderRadius: 34,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: '3px solid #38BDF8',
            boxShadow: '0 0 54px rgba(56, 189, 248, 0.32)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            transform: `translateX(${interpolate(shift, [0, 1], [0, -230])}px) scale(${1 + Math.sin(sec * 5) * 0.03 + beatPulse * 0.025})`,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color: '#34D399',
              letterSpacing: '0.08em',
            }}
          >
            + KELEBIHAN
          </div>
          <svg
            width="138"
            height="138"
            viewBox="0 0 24 24"
            fill="none"
            style={{ filter: 'drop-shadow(0 0 24px rgba(56, 189, 248, 0.72))' }}
          >
            <path
              d="M9.5 2A3.5 3.5 0 0 0 6 5.5c0 .3.04.58.11.86A3.5 3.5 0 0 0 4 9.5c0 .97.4 1.85 1.04 2.48A3.5 3.5 0 0 0 4 14.5 3.5 3.5 0 0 0 7.5 18c.18 0 .35-.02.52-.05A3.5 3.5 0 0 0 11.5 21V2h-2Z"
              stroke="#38BDF8"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M14.5 2A3.5 3.5 0 0 1 18 5.5c0 .3-.04.58-.11.86A3.5 3.5 0 0 1 20 9.5c0 .97-.4 1.85-1.04 2.48A3.5 3.5 0 0 1 20 14.5 3.5 3.5 0 0 1 16.5 18c-.18 0-.35-.02-.52-.05A3.5 3.5 0 0 1 12.5 21V2h2Z"
              stroke="#7DD3FC"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="8.5" cy="9.5" r="1.2" fill="#38BDF8" />
            <circle cx="15.5" cy="12.5" r="1.2" fill="#7DD3FC" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF', textAlign: 'center' }}>
            LOGIKA TAJAM
          </div>
        </div>

        {/* Hourglass Icon Card */}
        {showHourglass && (
          <div
            style={{
              position: 'absolute',
              width: 400,
              height: 360,
              borderRadius: 34,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '3px solid #F59E0B',
              boxShadow: '0 0 54px rgba(245, 158, 11, 0.32)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              transform: `translateX(${interpolate(shift, [0, 1], [340, 230])}px) scale(${interpolate(shift, [0, 1], [0.8, 1])})`,
              opacity: shift,
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 19,
                fontWeight: 900,
                color: '#FB7185',
                letterSpacing: '0.08em',
              }}
            >
              − KEKURANGAN
            </div>
            <svg
              width="132"
              height="132"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                transform: `rotate(${spinDeg}deg)`,
                filter: 'drop-shadow(0 0 22px rgba(250, 204, 21, 0.65))',
              }}
            >
              <path
                d="M6 2H18M6 22H18M7 2V6C7 9.5 12 12 12 12C12 12 17 9.5 17 6V2M7 22V18C7 14.5 12 12 12 12C12 12 17 14.5 17 18V22"
                stroke="#FACC15"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M9.5 19H14.5L12 15.5L9.5 19Z" fill="#FACC15" />
            </svg>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#FDE047' }}>
              LAMA
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 22,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 23,
          fontWeight: 800,
          color: '#CBD5E1',
          textAlign: 'center',
        }}
      >
        {showHourglass
          ? 'Makan waktu kalau harus bikin fitur berulang'
          : 'Ngetik manual bikin pondasi & logika kuat'}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4: KUBU AI AGENT TOOLS & BIAYA (0:18–0:26 · 8.0s) ---------- */
export const BattleSceneAgentTools: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const agents = [
    { name: 'Cursor', tag: 'Agent IDE', Logo: CursorLogo, color: '#94A3B8', at: 0.35 },
    { name: 'Windsurf', tag: 'Cascade Flow', Logo: WindsurfLogo, color: '#4ADE80', at: 1.55 },
    { name: 'Kiro', tag: 'Spec-Driven', Logo: KiroLogo, color: '#C084FC', at: 2.75 },
    { name: 'Antigravity', tag: 'Multi-Agent', Logo: AntigravityLogo, color: '#38BDF8', at: 3.95 },
  ];

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(5.3 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.54 },
  });
  const showBadge = sec >= 5.3;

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
          KUBU 02 · NEON GREEN
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          AI Agent IDE
        </div>
      </div>

      {/* Grid 2x2: 4 Kartu Hijau dengan Logo Resmi */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 22,
          marginBottom: 30,
        }}
      >
        {agents.map((ag) => {
          const lit = sec >= ag.at;
          const Logo = ag.Logo;
          const pop = spring({
            frame: Math.max(0, frame - Math.round(ag.at * fps)),
            fps,
            config: { damping: 10, stiffness: 280, mass: 0.56 },
          });
          return (
            <div
              key={ag.name}
              style={{
                padding: '32px 26px',
                borderRadius: 28,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: `3px solid ${lit ? '#4ADE80' : 'rgba(148,163,184,0.16)'}`,
                boxShadow: lit ? '0 18px 46px rgba(74, 222, 128, 0.24)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 16,
                transform: `scale(${lit ? interpolate(pop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.025) : 0.9})`,
                opacity: lit ? 1 : 0.2,
              }}
            >
              <Logo size={82} />
              <div>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                  {ag.name}
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 19,
                    fontWeight: 800,
                    color: '#86EFAC',
                    marginTop: 6,
                  }}
                >
                  {ag.tag}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lencana Kuning FREEMIUM */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${showBadge ? interpolate(badgePop, [0, 1], [0.65, 1]) * (1 + beatPulse * 0.04) : 0.85})`,
          opacity: showBadge ? 1 : 0.2,
        }}
      >
        <div
          style={{
            padding: '16px 40px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #F59E0B 0%, #FACC15 100%)',
            border: '3px solid #FEF08A',
            color: '#091322',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: '0.07em',
            boxShadow: '0 0 38px rgba(250, 204, 21, 0.5)',
          }}
        >
          FREEMIUM
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            fontWeight: 800,
            color: '#FDE68A',
          }}
        >
          Coba gratis · Mode ngebut berbayar
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 5: KUBU AI AGENT PLUS-MINUS (0:26–0:33 · 7.0s) ---------- */
export const BattleSceneAgentProsCons: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const promptPop = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 250, mass: 0.6 },
  });
  const arrowGrow = interpolate(sec, [0.95, 2.3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Red warning glitch flashes from 3.7s onward
  const isGlitch = sec >= 3.7;
  const flashOn = isGlitch && Math.floor((sec - 3.7) * 9) % 2 === 0;
  const glitchJitter = isGlitch ? Math.sin(sec * 70) * 6 : 0;

  const files = ['App.tsx', 'auth.ts', 'schema.sql', 'api.ts'];

  return (
    <AbsoluteFill
      style={{
        padding: '130px 52px 500px 52px',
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
            color: isGlitch ? '#FB7185' : '#4ADE80',
            letterSpacing: '0.1em',
          }}
        >
          {isGlitch ? '− WASPADA EFEK SAMPING' : '+ SEKALI PERINTAH LANGSUNG JALAN'}
        </div>
        <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
          {isGlitch ? 'Cepat Tapi Rawan Bug' : 'Edit 4 File Sekaligus'}
        </div>
      </div>

      {/* Prompt Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: 880,
          padding: '24px 30px',
          borderRadius: 24,
          backgroundColor: 'rgba(15, 23, 42, 0.96)',
          border: `3px solid ${isGlitch ? '#F43F5E' : '#4ADE80'}`,
          boxShadow: isGlitch
            ? '0 0 42px rgba(244, 63, 94, 0.35)'
            : '0 0 42px rgba(74, 222, 128, 0.35)',
          transform: `scale(${interpolate(promptPop, [0, 1], [0.85, 1])})`,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 18,
            fontWeight: 900,
            color: '#4ADE80',
            marginBottom: 6,
          }}
        >
          &gt; 1 PROMPT AGENT
        </div>
        <div style={{ fontSize: 29, fontWeight: 800, color: '#F8FAFC' }}>
          &ldquo;Bikin login + database + API sekarang!&rdquo;
        </div>
      </div>

      {/* 4 Panah Hijau Menembak ke Bawah */}
      <svg
        width="880"
        height="130"
        viewBox="0 0 880 130"
        fill="none"
        style={{ maxWidth: '100%' }}
      >
        {[110, 330, 550, 770].map((targetX) => {
          const strokeColor = isGlitch && flashOn ? '#F43F5E' : '#4ADE80';
          return (
            <g key={targetX}>
              <path
                d={`M440 0 Q ${440 + (targetX - 440) * 0.45} 62 ${targetX} ${12 + arrowGrow * 102}`}
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                style={{
                  filter: `drop-shadow(0 0 12px ${strokeColor})`,
                  opacity: arrowGrow > 0 ? 1 : 0.15,
                }}
              />
              {arrowGrow >= 0.85 && (
                <path
                  d={`M${targetX - 11} 102 L${targetX} 120 L${targetX + 11} 102`}
                  stroke={strokeColor}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* 4 File Cards */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 880,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
          marginTop: 6,
          transform: `translateX(${flashOn ? glitchJitter : 0}px)`,
        }}
      >
        {files.map((fname, idx) => {
          const lit = arrowGrow >= 0.8;
          return (
            <div
              key={fname}
              style={{
                padding: '28px 14px',
                borderRadius: 22,
                backgroundColor: isGlitch && flashOn
                  ? 'rgba(136, 19, 55, 0.86)'
                  : 'rgba(15, 23, 42, 0.96)',
                border: `3px solid ${
                  isGlitch
                    ? '#F43F5E'
                    : lit
                      ? '#4ADE80'
                      : 'rgba(148,163,184,0.22)'
                }`,
                boxShadow: isGlitch
                  ? '0 0 32px rgba(244, 63, 94, 0.48)'
                  : lit
                    ? '0 0 28px rgba(74, 222, 128, 0.25)'
                    : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                transform: `scale(${lit ? 1 + beatPulse * 0.025 : 0.94})`,
              }}
            >
              <svg width="42" height="48" viewBox="0 0 24 28" fill="none">
                <path
                  d="M4 2H15L20 7V25C20 26.1 19.1 27 18 27H4C2.9 27 2 26.1 2 25V4C2 2.9 2.9 2 4 2Z"
                  stroke={isGlitch ? '#FB7185' : '#4ADE80'}
                  strokeWidth="2.1"
                />
                <line x1="6" y1="12" x2="16" y2="12" stroke={isGlitch ? '#FDA4AF' : '#86EFAC'} strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="17" x2="14" y2="17" stroke={isGlitch ? '#FDA4AF' : '#86EFAC'} strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 19,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                {fname}
              </div>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 14,
                  fontWeight: 900,
                  color: isGlitch ? '#FFE4E6' : '#4ADE80',
                }}
              >
                {isGlitch ? (idx % 2 === 0 ? 'ERR!' : 'BUG!') : 'EDITED ✓'}
              </div>
            </div>
          );
        })}

        {/* Stempel Glitch RAWAN BUG */}
        {isGlitch && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              padding: '16px 40px',
              borderRadius: 18,
              backgroundColor: 'rgba(225, 29, 72, 0.96)',
              border: '4px solid #FEF08A',
              color: '#FFFFFF',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 46,
              fontWeight: 900,
              letterSpacing: '0.1em',
              boxShadow: '0 0 54px rgba(244, 63, 94, 0.85)',
              transform: `translate(-50%, -50%) rotate(-5deg) scale(${1 + beatPulse * 0.05})`,
              whiteSpace: 'nowrap',
            }}
          >
            ⚠ RAWAN BUG
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6: PUNCHLINE & SEAMLESS LOOP (0:33–0:40 · 7.0s) ---------- */
export const BattleScenePunchlineLoop: React.FC<{ handle?: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Blue & Green slam inward (0.0 -> 1.1s)
  const slam = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });
  const merged = sec >= 1.1;
  const goldPop = spring({
    frame: Math.max(0, frame - Math.round(1.1 * fps)),
    fps,
    config: { damping: 9, stiffness: 280, mass: 0.56 },
  });

  // Seamless Loop White Zoom-Flash at 5.65 -> 6.35 -> 7.0 revealing blank lightning split
  const flashOpacity = interpolate(sec, [5.65, 6.15, 6.65], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const showLoopSplit = sec >= 6.15;
  const zoomScale = interpolate(sec, [5.65, 6.15], [1, 1.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: '130px 52px 500px 52px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {!showLoopSplit ? (
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 920,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${zoomScale})`,
          }}
        >
          {/* Blue & Green Slam Inward */}
          {!merged && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
                height: 360,
              }}
            >
              <div
                style={{
                  width: 340,
                  height: 300,
                  borderRadius: 30,
                  backgroundColor: 'rgba(14, 116, 144, 0.55)',
                  border: '4px solid #38BDF8',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transform: `translateX(${interpolate(slam, [0, 1], [-180, 75])}px)`,
                }}
              >
                <VsCodeLogo size={68} />
                <div style={{ fontSize: 38, fontWeight: 900, color: '#38BDF8' }}>LOGIKA</div>
              </div>
              <div
                style={{
                  width: 340,
                  height: 300,
                  borderRadius: 30,
                  backgroundColor: 'rgba(22, 163, 74, 0.5)',
                  border: '4px solid #4ADE80',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transform: `translateX(${interpolate(slam, [0, 1], [180, -75])}px)`,
                }}
              >
                <CursorLogo size={68} />
                <div style={{ fontSize: 38, fontWeight: 900, color: '#4ADE80' }}>AI AGENT</div>
              </div>
            </div>
          )}

          {/* Merged Gold-Bordered Card: OVERPOWER */}
          {merged && (
            <>
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 23,
                  fontWeight: 900,
                  color: '#FDE047',
                  letterSpacing: '0.1em',
                  marginBottom: 18,
                }}
              >
                PEMENANGNYA ADALAH...
              </div>
              <div
                style={{
                  width: '100%',
                  padding: '44px 36px',
                  borderRadius: 36,
                  background: 'linear-gradient(145deg, rgba(120, 53, 15, 0.52) 0%, rgba(15, 23, 42, 0.98) 55%, rgba(6, 78, 59, 0.45) 100%)',
                  border: '4px solid #FACC15',
                  boxShadow: '0 0 72px rgba(250, 204, 21, 0.48)',
                  textAlign: 'center',
                  marginBottom: 24,
                  transform: `scale(${interpolate(goldPop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.04)})`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                    marginBottom: 22,
                  }}
                >
                  <VsCodeLogo size={54} />
                  <span style={{ fontSize: 40, fontWeight: 900, color: '#FACC15' }}>+</span>
                  <CursorLogo size={54} />
                  <WindsurfLogo size={46} />
                  <KiroLogo size={46} />
                  <AntigravityLogo size={46} />
                </div>
                <div
                  style={{
                    fontSize: 92,
                    fontWeight: 900,
                    color: '#FACC15',
                    lineHeight: 1,
                    letterSpacing: '0.04em',
                    textShadow: '0 0 46px rgba(250, 204, 21, 0.72)',
                  }}
                >
                  OVERPOWER
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#F8FAFC',
                  }}
                >
                  Logika Manual + Kecepatan AI Agent
                </div>
              </div>

              {/* Ajakan Komen Template */}
              <div
                style={{
                  width: '100%',
                  padding: '22px 30px',
                  borderRadius: 24,
                  backgroundColor: '#FACC15',
                  border: '3.5px solid #FEF08A',
                  boxShadow: '0 18px 46px rgba(250, 204, 21, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  transform: 'rotate(-1deg)',
                }}
              >
                <div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: '#091322' }}>
                    Tulis di Komen: Kamu Tim Mana?
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#1E293B', marginTop: 2 }}>
                    Tim Jadul · Tim AI Agent · Atau Gabungan?
                  </div>
                </div>
                <div
                  style={{
                    padding: '10px 18px',
                    borderRadius: 14,
                    backgroundColor: '#091322',
                    color: '#FACC15',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 20,
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  {handle || '@waveno.ai'}
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        /* Blank Lightning Split for Seamless Loop back to Scene 1 */
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 960,
            height: 620,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
          }}
        >
          <div
            style={{
              borderRadius: 34,
              background: 'linear-gradient(160deg, rgba(14, 116, 144, 0.42) 0%, rgba(15, 23, 42, 0.96) 100%)',
              border: '3.5px solid #38BDF8',
            }}
          />
          <div
            style={{
              borderRadius: 34,
              background: 'linear-gradient(200deg, rgba(22, 163, 74, 0.36) 0%, rgba(15, 23, 42, 0.96) 100%)',
              border: '3.5px solid #4ADE80',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <LightningDivider glow={1.2} height={680} />
          </div>
        </div>
      )}

      {/* White Zoom-Flash Overlay */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
