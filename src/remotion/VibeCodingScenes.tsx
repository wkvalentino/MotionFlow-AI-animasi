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
  ChatGptLogo,
  ClaudeLogo,
  CursorLogo,
  FigmaLogo,
  GithubLogo,
  PrdDocLogo,
  StitchLogo,
  SupabaseLogo,
  VercelLogo,
} from './ToolLogos';

/* ------------------------------------------------------------------
 * Animasi Video #7 (High-Retention Edition · 6 Babak Cepat & Padat)
 * Vibe Coding: Dari Nol Sampai Website Live (~38–44 Detik)
 * Master Style: #0B0F19 navy-black blueprint, #38BDF8 cyan grid,
 * #22C55E neon green success/live/deploy, #FACC15 warm gold (Scene 6)
 * Area aman visual: padding top 130px, bottom 500px (ruang Maskot & Takarir)
 * ------------------------------------------------------------------ */

const BlueprintBackdrop: React.FC<{ gold?: boolean; pulse?: number }> = ({
  gold = false,
  pulse = 0,
}) => {
  const frame = useCurrentFrame();
  const drift = (frame * 1.15) % 64;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0F19',
        backgroundImage: gold
          ? 'radial-gradient(circle at 50% 42%, rgba(250, 204, 21, 0.28) 0%, rgba(11, 15, 25, 0) 62%), linear-gradient(rgba(250, 204, 21, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(250, 204, 21, 0.09) 1px, transparent 1px)'
          : 'radial-gradient(circle at 50% 38%, rgba(56, 189, 248, 0.18) 0%, rgba(11, 15, 25, 0) 60%), linear-gradient(rgba(56, 189, 248, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.1) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        backgroundPosition: `0 0, 0 ${drift}px, ${drift * 0.5}px 0`,
        opacity: 0.94 + pulse * 0.06,
        pointerEvents: 'none',
      }}
    />
  );
};

const StepChip: React.FC<{ text: string; color?: string }> = ({
  text,
  color = '#38BDF8',
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 22px',
      borderRadius: 999,
      backgroundColor: `${color}22`,
      border: `2px solid ${color}`,
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 19,
      fontWeight: 900,
      color,
      letterSpacing: '0.09em',
      marginBottom: 14,
      boxShadow: `0 0 22px ${color}33`,
    }}
  >
    <span
      style={{
        width: 9,
        height: 9,
        borderRadius: 99,
        backgroundColor: color,
        boxShadow: `0 0 12px ${color}`,
      }}
    />
    {text}
  </div>
);

/* ---------- SCENE 1: HOOK PATTERN INTERRUPT (0:00–0:05.5) ---------- */
export const VibeSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const titleSlam = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.55 },
  });

  // Fast kinetic flash on opening impact
  const impactFlash = interpolate(sec, [0, 0.25], [0.42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Red error lines whip & shatter quickly at 1.25s -> 1.85s
  const redOpacity = interpolate(sec, [1.25, 1.85], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wireProgress = spring({
    frame: Math.max(0, frame - Math.round(1.45 * fps)),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.58 },
  });
  const showWire = sec >= 1.45;
  const liveBadgePop = spring({
    frame: Math.max(0, frame - Math.round(2.55 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.5 },
  });

  const camZoom = interpolate(sec, [0, 5.5], [0.97, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scanY = ((sec * 240) % 340) + 12;

  const redLines = [
    'SyntaxError: Unexpected token }',
    'TypeError: undefined is not a function',
    'FATAL: build failed in 4.2s',
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '130px 52px 500px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${camZoom})`,
        }}
      >
        <div
          style={{
            textAlign: 'center',
            marginBottom: 34,
            transform: `scale(${interpolate(titleSlam, [0, 1], [1.22, 1])})`,
          }}
        >
          <StepChip text="VIBE CODING · 4 LANGKAH CEPAT" color="#38BDF8" />
          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.04,
              color: '#FFFFFF',
              textShadow: '0 8px 36px rgba(56, 189, 248, 0.4)',
            }}
          >
            {showWire ? (
              <>
                BIKIN WEBSITE
                <span style={{ display: 'block', color: '#22C55E', marginTop: 6 }}>
                  SENDIRI!
                </span>
              </>
            ) : (
              <>
                NGGAK BISA
                <span style={{ display: 'block', color: '#FB7185', marginTop: 6 }}>
                  NGODING?
                </span>
              </>
            )}
          </div>
        </div>

        {/* Fast Morph Stage */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 900,
            height: 390,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Glitching Red Error Lines */}
          {redOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 20,
                opacity: redOpacity,
                transform: `scale(${interpolate(redOpacity, [0, 1], [0.82, 1])}) translateX(${Math.sin(sec * 42) * 5 * redOpacity}px)`,
              }}
            >
              {redLines.map((line, i) => (
                <div
                  key={line}
                  style={{
                    alignSelf: i % 2 === 0 ? 'flex-start' : 'flex-end',
                    padding: '18px 26px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(136, 19, 55, 0.65)',
                    border: '2.5px solid #FB7185',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 25,
                    fontWeight: 900,
                    color: '#FFE4E6',
                    boxShadow: '0 0 30px rgba(244, 63, 94, 0.4)',
                  }}
                >
                  ✕ {line}
                </div>
              ))}
            </div>
          )}

          {/* Glowing Cyan Live Website Wireframe with Animated Scanline */}
          {showWire && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 375,
                borderRadius: 28,
                backgroundColor: 'rgba(11, 15, 25, 0.96)',
                border: '3.5px solid #38BDF8',
                boxShadow: '0 0 60px rgba(56, 189, 248, 0.38)',
                padding: '22px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                overflow: 'hidden',
                transform: `scale(${interpolate(wireProgress, [0, 1], [0.76, 1]) * (1 + beatPulse * 0.025)})`,
              }}
            >
              {/* Moving Scan Beam */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: scanY,
                  height: 3,
                  background: 'linear-gradient(90deg, transparent, #22C55E, #38BDF8, transparent)',
                  boxShadow: '0 0 18px #38BDF8',
                  opacity: 0.78,
                  pointerEvents: 'none',
                }}
              />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#FB7185' }} />
                  <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#FACC15' }} />
                  <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#22C55E' }} />
                </div>
                <div
                  style={{
                    padding: '4px 18px',
                    borderRadius: 99,
                    border: '1.5px solid rgba(56, 189, 248, 0.55)',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 16,
                    fontWeight: 800,
                    color: '#BAE6FD',
                  }}
                >
                  websitekamu.vercel.app
                </div>
                <div
                  style={{
                    padding: '4px 14px',
                    borderRadius: 99,
                    backgroundColor: '#22C55E',
                    color: '#052E16',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 15,
                    fontWeight: 900,
                    transform: `scale(${sec >= 2.55 ? interpolate(liveBadgePop, [0, 1], [0.6, 1]) : 0})`,
                  }}
                >
                  ● LIVE
                </div>
              </div>

              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 16 }}>
                <div
                  style={{
                    borderRadius: 18,
                    border: '2px solid rgba(56, 189, 248, 0.45)',
                    backgroundColor: 'rgba(56, 189, 248, 0.08)',
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 12,
                  }}
                >
                  <div style={{ height: 28, width: '86%', borderRadius: 8, backgroundColor: '#38BDF8' }} />
                  <div style={{ height: 16, width: '94%', borderRadius: 6, backgroundColor: 'rgba(56,189,248,0.38)' }} />
                  <div style={{ height: 16, width: '68%', borderRadius: 6, backgroundColor: 'rgba(56,189,248,0.28)' }} />
                  <div
                    style={{
                      marginTop: 10,
                      height: 42,
                      width: 190,
                      borderRadius: 12,
                      backgroundColor: '#22C55E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 18,
                      fontWeight: 900,
                      color: '#052E16',
                      boxShadow: '0 0 24px rgba(34, 197, 94, 0.6)',
                    }}
                  >
                    PAKAI AI →
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div
                    style={{
                      flex: 1,
                      borderRadius: 16,
                      border: '2px solid rgba(34,197,94,0.5)',
                      background: 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(34,197,94,0.16))',
                    }}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, height: 78 }}>
                    <div style={{ borderRadius: 14, border: '2px solid rgba(56,189,248,0.45)', backgroundColor: 'rgba(56,189,248,0.12)' }} />
                    <div style={{ borderRadius: 14, border: '2px solid rgba(250,204,21,0.55)', backgroundColor: 'rgba(250,204,21,0.12)' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>

      {impactFlash > 0 && (
        <AbsoluteFill style={{ backgroundColor: '#38BDF8', opacity: impactFlash, pointerEvents: 'none' }} />
      )}
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2: IDE + PRD.md + DESAIN UI (0:05.5–0:14) ---------- */
export const VibeSceneProblem: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const ideaPop = spring({ frame, fps, config: { damping: 11, stiffness: 260, mass: 0.56 } });
  const prdPop = spring({
    frame: Math.max(0, frame - Math.round(1.4 * fps)),
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.54 },
  });
  const uiPop = spring({
    frame: Math.max(0, frame - Math.round(3.1 * fps)),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.56 },
  });

  const blocks = [
    { label: 'NAVBAR', at: 4.1, color: '#38BDF8' },
    { label: 'HERO + CTA', at: 4.65, color: '#22C55E' },
    { label: 'GRID FITUR', at: 5.2, color: '#A855F7' },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop pulse={beatPulse} />
      <AbsoluteFill
        style={{
          padding: '130px 52px 500px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <StepChip text="LANGKAH 01 / 04 · IDE → DESAIN" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.06 }}>
            Catat Ide, Langsung Jadi UI
          </div>
        </div>

        {/* Row 1: Claude & ChatGPT */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            transform: `scale(${interpolate(ideaPop, [0, 1], [0.86, 1])})`,
          }}
        >
          {[
            { name: 'Claude', sub: 'Susun Alur & Ide', Logo: ClaudeLogo, color: '#FDBA74' },
            { name: 'ChatGPT', sub: 'Rangkum Fitur', Logo: ChatGptLogo, color: '#6EE7B7' },
          ].map((t) => {
            const Logo = t.Logo;
            return (
              <div
                key={t.name}
                style={{
                  padding: '20px 22px',
                  borderRadius: 22,
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: `2.5px solid ${t.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  boxShadow: `0 0 28px ${t.color}28`,
                }}
              >
                <Logo size={54} />
                <div>
                  <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#CBD5E1', marginTop: 3 }}>
                    {t.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Arrow + PRD.md Core Pill */}
        <div
          style={{
            width: '100%',
            maxWidth: 700,
            padding: '16px 30px',
            borderRadius: 999,
            backgroundColor: '#F8FAFC',
            border: '4px solid #22C55E',
            boxShadow: '0 0 46px rgba(34, 197, 94, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            transform: `scale(${sec >= 1.4 ? interpolate(prdPop, [0, 1], [0.75, 1]) * (1 + beatPulse * 0.03) : 0.85})`,
            opacity: sec >= 1.3 ? 1 : 0.25,
          }}
        >
          <PrdDocLogo size={48} />
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 34,
              fontWeight: 900,
              color: '#0B0F19',
            }}
          >
            PRD.md
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 99,
              backgroundColor: '#22C55E',
              color: '#052E16',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            SIAP ✓
          </span>
        </div>

        {/* Arrow Down */}
        <svg width="40" height="28" viewBox="0 0 40 28" fill="none" style={{ opacity: sec >= 2.7 ? 1 : 0.25 }}>
          <path d="M20 2V22M8 12L20 24L32 12" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Row 2: Figma & Google Stitch */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            transform: `scale(${sec >= 3.1 ? interpolate(uiPop, [0, 1], [0.82, 1]) : 0.9})`,
            opacity: sec >= 3.0 ? 1 : 0.22,
          }}
        >
          {[
            { name: 'Figma', sub: 'Wireframe & Layout', Logo: FigmaLogo, color: '#A259FF' },
            { name: 'Stitch', sub: 'AI UI by Google', Logo: StitchLogo, color: '#38BDF8' },
          ].map((t) => {
            const Logo = t.Logo;
            return (
              <div
                key={t.name}
                style={{
                  padding: '20px 22px',
                  borderRadius: 22,
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: `2.5px solid ${t.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  boxShadow: `0 0 28px ${t.color}28`,
                }}
              >
                <Logo size={54} />
                <div>
                  <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#CBD5E1', marginTop: 3 }}>
                    {t.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fast UI Blocks Strip */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 14,
          }}
        >
          {blocks.map((b) => {
            const lit = sec >= b.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(b.at * fps)),
              fps,
              config: { damping: 9, stiffness: 300, mass: 0.5 },
            });
            return (
              <div
                key={b.label}
                style={{
                  padding: '16px 14px',
                  borderRadius: 16,
                  textAlign: 'center',
                  backgroundColor: lit ? `${b.color}22` : 'rgba(15,23,42,0.5)',
                  border: `2.5px solid ${lit ? b.color : 'rgba(148,163,184,0.2)'}`,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 20,
                  fontWeight: 900,
                  color: lit ? '#FFFFFF' : '#64748B',
                  boxShadow: lit ? `0 0 26px ${b.color}36` : 'none',
                  transform: `scale(${lit ? interpolate(pop, [0, 1], [0.8, 1]) * (1 + beatPulse * 0.03) : 0.94})`,
                }}
              >
                {lit ? `✓ ${b.label}` : b.label}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- Legacy export kept for import compatibility ---------- */
export const VibeSceneSolution: React.FC<{ beatPulse: number }> = VibeSceneProblem;

/* ---------- SCENE 3: AI CODE EDITOR — ANTIGRAVITY & CURSOR ---------- */
export const VibeSceneClaude: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const editorPop = spring({ frame, fps, config: { damping: 11, stiffness: 250, mass: 0.56 } });
  const prompt = 'Bikin fitur #1 dulu ya';
  const typedLen = Math.min(
    prompt.length,
    Math.floor(interpolate(sec, [0.5, 2.1], [0, prompt.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  const barProgress = interpolate(sec, [2.2, 4.35], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const milestones = [
    { label: 'Navbar', at: 2.75 },
    { label: 'Hero', at: 3.45 },
    { label: 'Logic', at: 4.15 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop pulse={beatPulse} />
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
          <StepChip text="LANGKAH 02 / 04 · AI CODE EDITOR" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.06 }}>
            Fokus 1 Fitur = Minim Bug
          </div>
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: 940,
            borderRadius: 30,
            backgroundColor: '#0F172A',
            border: '3px solid #38BDF8',
            boxShadow: '0 0 58px rgba(56, 189, 248, 0.32)',
            overflow: 'hidden',
            transform: `scale(${interpolate(editorPop, [0, 1], [0.88, 1])})`,
          }}
        >
          {/* Header: Antigravity / Cursor */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 26px',
              backgroundColor: '#090D16',
              borderBottom: '2px solid rgba(56, 189, 248, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <AntigravityLogo size={42} />
              <span style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>Antigravity</span>
              <span style={{ color: '#475569', fontSize: 22, fontWeight: 800 }}>/</span>
              <CursorLogo size={42} />
              <span style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>Cursor</span>
            </div>
            <div
              style={{
                padding: '5px 14px',
                borderRadius: 99,
                backgroundColor: 'rgba(34,197,94,0.2)',
                border: '1.5px solid #22C55E',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 16,
                fontWeight: 900,
                color: '#4ADE80',
              }}
            >
              AGENT ON
            </div>
          </div>

          {/* Body */}
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: 350 }}>
            <div
              style={{
                padding: '22px 16px',
                backgroundColor: 'rgba(11, 15, 25, 0.92)',
                borderRight: '2px solid rgba(148, 163, 184, 0.14)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 17,
              }}
            >
              <div style={{ color: '#64748B', fontSize: 14, fontWeight: 900 }}>EXPLORER</div>
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(34, 197, 94, 0.2)',
                  border: '2px solid #22C55E',
                  color: '#4ADE80',
                  fontWeight: 900,
                  boxShadow: '0 0 22px rgba(34, 197, 94, 0.35)',
                }}
              >
                ★ PRD.md
              </div>
              <div style={{ color: '#94A3B8', paddingLeft: 10 }}>src/App.tsx</div>
              <div style={{ color: '#94A3B8', paddingLeft: 10 }}>src/ui/</div>
            </div>

            <div style={{ padding: '26px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
              <div
                style={{
                  padding: '20px 22px',
                  borderRadius: 18,
                  backgroundColor: '#0B0F19',
                  border: '2px solid #38BDF8',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 26,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                <span style={{ color: '#22C55E' }}>@PRD.md </span>
                {prompt.slice(0, typedLen)}
                <span style={{ color: '#38BDF8', opacity: Math.floor(sec * 5) % 2 === 0 ? 1 : 0 }}>|</span>
              </div>

              {/* Milestone Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {milestones.map((m) => {
                  const done = sec >= m.at;
                  return (
                    <div
                      key={m.label}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        textAlign: 'center',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 18,
                        fontWeight: 900,
                        backgroundColor: done ? 'rgba(34,197,94,0.22)' : 'rgba(30,41,59,0.7)',
                        border: `2px solid ${done ? '#22C55E' : '#334155'}`,
                        color: done ? '#4ADE80' : '#64748B',
                      }}
                    >
                      {done ? `✓ ${m.label}` : m.label}
                    </div>
                  );
                })}
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 800, color: '#CBD5E1' }}>
                    {barProgress >= 100 ? 'FITUR #1 SELESAI!' : 'AI MERAKIT KODE...'}
                  </span>
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 30,
                      fontWeight: 900,
                      color: '#22C55E',
                      transform: `scale(${1 + (barProgress >= 100 ? beatPulse * 0.06 : 0)})`,
                    }}
                  >
                    {Math.round(barProgress)}%
                  </span>
                </div>
                <div style={{ width: '100%', height: 34, borderRadius: 999, backgroundColor: '#1E293B', padding: 4, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${barProgress}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #16A34A, #22C55E, #4ADE80)',
                      boxShadow: '0 0 28px rgba(34, 197, 94, 0.78)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4: SUPABASE + 0 ERRORS + GITHUB PIPELINE ---------- */
export const VibeScenePrd: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const steps = [
    {
      num: '01',
      title: 'Supabase',
      badge: 'DATABASE READY ✓',
      sub: 'Simpan data user & produk',
      color: '#22C55E',
      at: 0.25,
      kind: 'supabase' as const,
    },
    {
      num: '02',
      title: 'Cek Bug',
      badge: '0 ERRORS ✓',
      sub: 'Tes layar HP & semua tombol',
      color: '#38BDF8',
      at: 1.9,
      kind: 'scan' as const,
    },
    {
      num: '03',
      title: 'GitHub',
      badge: 'BACKUP AMAN ✓',
      sub: 'Simpan kode biar nggak hilang',
      color: '#E2E8F0',
      at: 3.45,
      kind: 'github' as const,
    },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop pulse={beatPulse} />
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
          <StepChip text="LANGKAH 03 / 04 · DATA & AMAN" color="#22C55E" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.06 }}>
            Sambung, Cek, lalu Backup
          </div>
        </div>

        <div style={{ width: '100%', maxWidth: 920, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {steps.map((s, idx) => {
            const lit = sec >= s.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(s.at * fps)),
              fps,
              config: { damping: 10, stiffness: 270, mass: 0.54 },
            });
            const badgeLit = sec >= s.at + 0.65;
            return (
              <React.Fragment key={s.num}>
                <div
                  style={{
                    padding: '24px 28px',
                    borderRadius: 24,
                    backgroundColor: 'rgba(15, 23, 42, 0.96)',
                    border: `3px solid ${lit ? s.color : 'rgba(148,163,184,0.2)'}`,
                    boxShadow: lit ? `0 0 42px ${s.color}2E` : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 18,
                    transform: `translateX(${lit ? interpolate(pop, [0, 1], [-44, 0]) : -24}px) scale(${badgeLit ? 1 + beatPulse * 0.018 : 0.97})`,
                    opacity: lit ? 1 : 0.22,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    {s.kind === 'supabase' ? (
                      <SupabaseLogo size={64} />
                    ) : s.kind === 'github' ? (
                      <GithubLogo size={64} />
                    ) : (
                      <div
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: 16,
                          backgroundColor: 'rgba(56,189,248,0.16)',
                          border: '2.5px solid #38BDF8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                          <circle cx="10.5" cy="10.5" r="6.5" stroke="#38BDF8" strokeWidth="2.4" />
                          <path d="M15.5 15.5L21 21" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                    <div>
                      <div style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                        {s.title}
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: '#CBD5E1', marginTop: 3 }}>
                        {s.sub}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '10px 20px',
                      borderRadius: 999,
                      backgroundColor: badgeLit ? '#22C55E' : '#1E293B',
                      color: badgeLit ? '#052E16' : '#64748B',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 19,
                      fontWeight: 900,
                      whiteSpace: 'nowrap',
                      boxShadow: badgeLit ? '0 0 26px rgba(34,197,94,0.6)' : 'none',
                    }}
                  >
                    {badgeLit ? s.badge : '...'}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div style={{ alignSelf: 'center', height: 20, width: 4, borderRadius: 99, backgroundColor: sec >= steps[idx + 1].at - 0.15 ? '#22C55E' : '#334155', boxShadow: sec >= steps[idx + 1].at - 0.15 ? '0 0 14px #22C55E' : 'none' }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- Legacy export kept for import compatibility ---------- */
export const VibeSceneCursor: React.FC<{ beatPulse: number }> = VibeScenePrd;

/* ---------- SCENE 5: DEPLOY LIVE VERCEL ---------- */
export const VibeSceneResult: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const cardPop = spring({ frame, fps, config: { damping: 10, stiffness: 260, mass: 0.56 } });
  const cursorX = interpolate(sec, [0.4, 1.35], [200, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorY = interpolate(sec, [0.4, 1.35], [-130, 12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const clicked = sec >= 1.5;
  const pressScale = sec >= 1.45 && sec < 1.72 ? 0.88 : 1;

  const liveShow = sec >= 1.85;
  const livePop = spring({
    frame: Math.max(0, frame - Math.round(1.85 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.52 },
  });
  const rippleProgress = interpolate(sec, [1.55, 2.55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop pulse={beatPulse} />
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
          <StepChip text="LANGKAH 04 / 04 · DEPLOY LIVE" color="#22C55E" />
          <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.06 }}>
            Sekali Klik, Langsung Online!
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 840,
            padding: '44px 40px',
            borderRadius: 34,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: `3.5px solid ${liveShow ? '#22C55E' : '#FFFFFF'}`,
            boxShadow: liveShow ? '0 0 68px rgba(34, 197, 94, 0.42)' : '0 22px 60px rgba(0, 0, 0, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            marginBottom: 28,
            transform: `scale(${interpolate(cardPop, [0, 1], [0.86, 1])})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <VercelLogo size={76} />
            <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF' }}>Vercel</div>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Shockwave Ring on Click */}
            {rippleProgress > 0 && rippleProgress < 1 && (
              <div
                style={{
                  position: 'absolute',
                  inset: -12,
                  borderRadius: 999,
                  border: '4px solid #4ADE80',
                  opacity: interpolate(rippleProgress, [0, 1], [0.85, 0]),
                  transform: `scale(${interpolate(rippleProgress, [0, 1], [1, 1.55])})`,
                  pointerEvents: 'none',
                }}
              />
            )}

            <div
              style={{
                position: 'relative',
                padding: '22px 76px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #16A34A 0%, #22C55E 100%)',
                border: '3px solid #BBF7D0',
                color: '#052E16',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 38,
                fontWeight: 900,
                letterSpacing: '0.1em',
                boxShadow: clicked ? '0 0 62px rgba(34, 197, 94, 0.9)' : '0 0 32px rgba(34, 197, 94, 0.5)',
                transform: `scale(${pressScale * (1 + (liveShow ? beatPulse * 0.035 : 0))})`,
              }}
            >
              {liveShow ? 'DEPLOYED ✓' : 'DEPLOY'}
              {sec < 2.2 && (
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{
                    position: 'absolute',
                    right: 20,
                    bottom: -20,
                    transform: `translate(${cursorX}px, ${cursorY}px)`,
                    filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.65))',
                  }}
                >
                  <path d="M4 2L20 11L12 13L9 21L4 2Z" fill="#FFFFFF" stroke="#0B0F19" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          </div>
        </div>

        {liveShow && (
          <div
            style={{
              padding: '22px 38px',
              borderRadius: 999,
              backgroundColor: 'rgba(6, 78, 59, 0.98)',
              border: '3.5px solid #22C55E',
              boxShadow: '0 0 54px rgba(34, 197, 94, 0.6)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              transform: `scale(${interpolate(livePop, [0, 1], [0.68, 1]) * (1 + beatPulse * 0.04)})`,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 99,
                backgroundColor: '#4ADE80',
                boxShadow: '0 0 18px #4ADE80',
                opacity: Math.floor(sec * 5) % 2 === 0 ? 1 : 0.45,
              }}
            />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>
              websitekamu.vercel.app
            </span>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6: WARM GOLD "SELAMAT!" + SAVE & FOLLOW ---------- */
export const VibeSceneCta: React.FC<{ handle?: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const zoomOut = interpolate(sec, [0, 1.4], [1.14, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textPop = spring({
    frame: Math.max(0, frame - Math.round(0.2 * fps)),
    fps,
    config: { damping: 10, stiffness: 250, mass: 0.56 },
  });
  const ctaPop = spring({
    frame: Math.max(0, frame - Math.round(1.1 * fps)),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.54 },
  });
  const pulse = 1 + Math.sin(sec * 5) * 0.024 + beatPulse * 0.022;

  const particles = [
    { x: 110, y: 240, r: 9, sp: 2.2 },
    { x: 930, y: 230, r: 11, sp: 2.6 },
    { x: 180, y: 660, r: 8, sp: 2.4 },
    { x: 870, y: 620, r: 10, sp: 1.9 },
    { x: 410, y: 195, r: 7, sp: 2.9 },
    { x: 690, y: 205, r: 9, sp: 2.1 },
    { x: 140, y: 460, r: 7, sp: 2.7 },
    { x: 920, y: 440, r: 9, sp: 2.3 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop gold pulse={beatPulse} />

      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y + Math.sin(sec * p.sp + idx) * 28,
            width: p.r * 2,
            height: p.r * 2,
            borderRadius: 999,
            backgroundColor: '#FACC15',
            boxShadow: '0 0 24px rgba(250, 204, 21, 0.95)',
            opacity: 0.45 + Math.sin(sec * 3.5 + idx) * 0.35,
            pointerEvents: 'none',
          }}
        />
      ))}

      <AbsoluteFill
        style={{
          padding: '130px 52px 500px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${zoomOut})`,
        }}
      >
        {/* Laptop & Smartphone Live Website Mockups */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 820,
            height: 330,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            marginBottom: 32,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: 52 }}>
            <div
              style={{
                width: 460,
                height: 268,
                borderRadius: '22px 22px 8px 8px',
                backgroundColor: '#0F172A',
                border: '4px solid #FACC15',
                boxShadow: '0 0 64px rgba(250, 204, 21, 0.42)',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, fontWeight: 900, color: '#22C55E' }}>
                  ● LIVE
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: '#FDE68A' }}>
                  websitekamu.vercel.app
                </div>
              </div>
              <div style={{ flex: 1, borderRadius: 12, background: 'linear-gradient(135deg, rgba(56,189,248,0.24), rgba(34,197,94,0.22))', border: '2px solid rgba(250,204,21,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <div style={{ height: 18, width: '62%', borderRadius: 8, backgroundColor: '#FFFFFF' }} />
                <div style={{ height: 12, width: '48%', borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.55)' }} />
                <div style={{ marginTop: 4, height: 28, width: 118, borderRadius: 99, backgroundColor: '#22C55E' }} />
              </div>
            </div>
            <div style={{ width: 540, height: 18, borderRadius: '0 0 18px 18px', backgroundColor: '#FACC15', boxShadow: '0 10px 28px rgba(250, 204, 21, 0.45)' }} />
          </div>

          <div
            style={{
              position: 'absolute',
              right: 84,
              bottom: -6,
              width: 148,
              height: 248,
              borderRadius: 26,
              backgroundColor: '#0F172A',
              border: '4px solid #FACC15',
              boxShadow: '0 0 46px rgba(250, 204, 21, 0.5)',
              padding: '12px 10px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ width: 42, height: 6, borderRadius: 99, backgroundColor: '#FDE047', alignSelf: 'center' }} />
            <div style={{ flex: 1, borderRadius: 12, background: 'linear-gradient(160deg, rgba(56,189,248,0.24), rgba(34,197,94,0.22))', border: '1.5px solid rgba(250,204,21,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <div style={{ height: 12, width: '72%', borderRadius: 6, backgroundColor: '#FFFFFF' }} />
              <div style={{ height: 9, width: '56%', borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.55)' }} />
              <div style={{ marginTop: 4, height: 20, width: 72, borderRadius: 99, backgroundColor: '#22C55E' }} />
            </div>
          </div>
        </div>

        {/* Celebratory Heading */}
        <div
          style={{
            textAlign: 'center',
            transform: `scale(${interpolate(textPop, [0, 1], [0.84, 1]) * pulse})`,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: '#FACC15',
              lineHeight: 1.0,
              textShadow: '0 0 46px rgba(250, 204, 21, 0.78)',
              marginBottom: 10,
            }}
          >
            SELAMAT!
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
            WEBSITE KAMU RESMI LIVE.
          </div>
        </div>

        {/* Punchy Save & Follow Pill */}
        <div
          style={{
            marginTop: 26,
            padding: '16px 34px',
            borderRadius: 999,
            backgroundColor: '#FACC15',
            border: '3px solid #FEF08A',
            boxShadow: '0 16px 46px rgba(250, 204, 21, 0.45)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transform: `scale(${sec >= 1.1 ? interpolate(ctaPop, [0, 1], [0.76, 1]) * (1 + beatPulse * 0.04) : 0.85})`,
            opacity: sec >= 1.0 ? 1 : 0.25,
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 900, color: '#0B0F19' }}>
            SAVE &amp; FOLLOW
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 99,
              backgroundColor: '#0B0F19',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 900,
              color: '#FACC15',
            }}
          >
            {handle || '@waveno.ai'}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
