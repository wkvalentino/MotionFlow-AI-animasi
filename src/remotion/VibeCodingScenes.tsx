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
 * Adegan Khusus Animasi Video #7:
 * Vibe Coding — Dari Ide ke Website Live (8 Babak · 60 Detik)
 * Master Style: #0B0F19 navy-black blueprint, #38BDF8 cyan grid,
 * #22C55E neon green success/live/deploy, #FACC15 warm gold (Scene 8 only)
 * Area aman visual: padding top 130px, bottom 500px (ruang Maskot & Takarir)
 * ------------------------------------------------------------------ */

const BlueprintBackdrop: React.FC<{ gold?: boolean }> = ({ gold = false }) => (
  <AbsoluteFill
    style={{
      background: gold
        ? 'radial-gradient(circle at 50% 40%, rgba(250, 204, 21, 0.22) 0%, #0B0F19 66%)'
        : 'radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.14) 0%, #0B0F19 68%)',
      backgroundImage: gold
        ? 'linear-gradient(rgba(250, 204, 21, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(250, 204, 21, 0.08) 1px, transparent 1px)'
        : 'linear-gradient(rgba(56, 189, 248, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.09) 1px, transparent 1px)',
      backgroundSize: '64px 64px',
      pointerEvents: 'none',
    }}
  />
);

const StepChip: React.FC<{ text: string; color?: string }> = ({
  text,
  color = '#38BDF8',
}) => (
  <div
    style={{
      display: 'inline-block',
      padding: '8px 20px',
      borderRadius: 999,
      backgroundColor: `${color}1C`,
      border: `2px solid ${color}`,
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 19,
      fontWeight: 900,
      color,
      letterSpacing: '0.09em',
      marginBottom: 14,
    }}
  >
    {text}
  </div>
);

/* ---------- SCENE 1: HOOK (0:00–0:06 · 6.0s) ---------- */
export const VibeSceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const titlePop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.65 },
  });

  // Smooth camera zoom-in across scene
  const camZoom = interpolate(sec, [0, 6], [0.96, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Red messy code lines dissolve 1.6 -> 3.0s, cyan wireframe morphs in 2.1 -> 3.8s
  const redOpacity = interpolate(sec, [1.6, 3.0], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wireProgress = interpolate(sec, [2.1, 3.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const redLines = [
    'TypeError: Cannot read properties of undefined',
    'const x = () => { if(err) throw null; } // ???',
    'SyntaxError: Unexpected token } at line 412',
    'export default brokenLayout(NaN, NaN);',
    'FATAL: hydration mismatch in <Header />',
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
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
            marginBottom: 42,
            transform: `scale(${interpolate(titlePop, [0, 1], [0.82, 1])})`,
          }}
        >
          <StepChip text="VIBE CODING · ROADMAP 2026" color="#38BDF8" />
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.06,
              color: '#FFFFFF',
              textShadow: '0 8px 34px rgba(56, 189, 248, 0.35)',
            }}
          >
            APAKAH KAMU TAHU
            <span style={{ display: 'block', color: '#38BDF8', marginTop: 6 }}>
              VIBE CODING?
            </span>
          </div>
        </div>

        {/* Morph Stage: Red Messy Code -> Cyan Website Wireframe */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 900,
            height: 410,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Messy Floating Red Code Lines */}
          {redOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 16,
                opacity: redOpacity,
                transform: `scale(${interpolate(redOpacity, [0, 1], [0.88, 1])})`,
              }}
            >
              {redLines.map((line, i) => (
                <div
                  key={line}
                  style={{
                    alignSelf: i % 2 === 0 ? 'flex-start' : 'flex-end',
                    padding: '14px 22px',
                    borderRadius: 14,
                    backgroundColor: 'rgba(136, 19, 55, 0.5)',
                    border: '2px solid rgba(244, 63, 94, 0.72)',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 21,
                    fontWeight: 700,
                    color: '#FDA4AF',
                    transform: `translateY(${Math.sin(sec * 3.5 + i) * 7}px) rotate(${(i % 2 === 0 ? -1 : 1) * 1.4}deg)`,
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          )}

          {/* Glowing Cyan Modern Website Wireframe */}
          {wireProgress > 0 && (
            <div
              style={{
                width: '100%',
                height: 390,
                borderRadius: 28,
                backgroundColor: 'rgba(11, 15, 25, 0.94)',
                border: '3px solid #38BDF8',
                boxShadow: '0 0 56px rgba(56, 189, 248, 0.34)',
                padding: '22px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                opacity: wireProgress,
                transform: `scale(${interpolate(wireProgress, [0, 1], [0.85, 1]) * (1 + beatPulse * 0.02)})`,
              }}
            >
              {/* Browser Top Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#38BDF8' }} />
                  <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: 'rgba(56,189,248,0.45)' }} />
                  <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: 'rgba(56,189,248,0.28)' }} />
                </div>
                <div
                  style={{
                    height: 22,
                    width: 300,
                    borderRadius: 99,
                    border: '1.5px solid rgba(56, 189, 248, 0.5)',
                    backgroundColor: 'rgba(56, 189, 248, 0.08)',
                  }}
                />
                <div style={{ width: 70, height: 22, borderRadius: 8, backgroundColor: 'rgba(34, 197, 94, 0.45)' }} />
              </div>

              {/* Wireframe Hero */}
              <div
                style={{
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: '1.1fr 0.9fr',
                  gap: 18,
                }}
              >
                <div
                  style={{
                    borderRadius: 18,
                    border: '2px dashed rgba(56, 189, 248, 0.55)',
                    backgroundColor: 'rgba(56, 189, 248, 0.07)',
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 12,
                  }}
                >
                  <div style={{ height: 28, width: '85%', borderRadius: 8, backgroundColor: 'rgba(56,189,248,0.55)' }} />
                  <div style={{ height: 18, width: '95%', borderRadius: 6, backgroundColor: 'rgba(56,189,248,0.26)' }} />
                  <div style={{ height: 18, width: '70%', borderRadius: 6, backgroundColor: 'rgba(56,189,248,0.26)' }} />
                  <div
                    style={{
                      marginTop: 8,
                      height: 40,
                      width: 170,
                      borderRadius: 12,
                      backgroundColor: '#22C55E',
                      boxShadow: '0 0 22px rgba(34, 197, 94, 0.55)',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ flex: 1, borderRadius: 16, border: '2px solid rgba(56,189,248,0.45)', backgroundColor: 'rgba(56,189,248,0.1)' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, height: 84 }}>
                    <div style={{ borderRadius: 14, border: '2px solid rgba(56,189,248,0.35)', backgroundColor: 'rgba(56,189,248,0.08)' }} />
                    <div style={{ borderRadius: 14, border: '2px solid rgba(34,197,94,0.45)', backgroundColor: 'rgba(34,197,94,0.12)' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2: LANGKAH 1 — KONSEP & PRD.md (0:06–0:15 · 9.0s) ---------- */
export const VibeSceneProblem: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const cardsPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.62 },
  });

  // Bubbles fold downward into PRD.md starting at 3.4s
  const foldProgress = interpolate(sec, [3.4, 4.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const prdPop = spring({
    frame: Math.max(0, frame - Math.round(4.1 * fps)),
    fps,
    config: { damping: 10, stiffness: 250, mass: 0.58 },
  });

  const checks = [
    { label: 'Tujuan & Target Pengguna', at: 4.8 },
    { label: 'Daftar Fitur Utama', at: 5.7 },
    { label: 'Alur Halaman & Database', at: 6.6 },
  ];

  return (
    <AbsoluteFill>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <StepChip text="LANGKAH 01 / 06 · KONSEP & PRD.md" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Matangkan Ide Jadi PRD.md
          </div>
        </div>

        {/* Top: Claude & ChatGPT Cards with Fast Chat Bubbles */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
            marginBottom: 18,
            transform: `scale(${interpolate(cardsPop, [0, 1], [0.88, 1])})`,
          }}
        >
          {[
            { name: 'Claude', Logo: ClaudeLogo, msg1: 'Apa fitur intinya?', msg2: 'Oke, aku susun alurnya!', border: '#FDBA74' },
            { name: 'ChatGPT', Logo: ChatGptLogo, msg1: 'Tambah validasi user?', msg2: 'Siap dirangkum ke PRD!', border: '#6EE7B7' },
          ].map((tool, i) => {
            const Logo = tool.Logo;
            const b1 = sec >= 0.65 + i * 0.35;
            const b2 = sec >= 1.65 + i * 0.35;
            return (
              <div
                key={tool.name}
                style={{
                  padding: '22px 22px',
                  borderRadius: 24,
                  backgroundColor: 'rgba(15, 23, 42, 0.94)',
                  border: `2.5px solid ${tool.border}`,
                  boxShadow: `0 0 32px ${tool.border}28`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                  <Logo size={52} />
                  <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>{tool.name}</div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    transform: `translateY(${foldProgress * 42}px) scale(${1 - foldProgress * 0.25})`,
                    opacity: 1 - foldProgress,
                  }}
                >
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(56, 189, 248, 0.16)',
                      fontSize: 19,
                      fontWeight: 700,
                      color: '#E0F2FE',
                      opacity: b1 ? 1 : 0.15,
                    }}
                  >
                    {tool.msg1}
                  </div>
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(34, 197, 94, 0.18)',
                      fontSize: 19,
                      fontWeight: 700,
                      color: '#BBF7D0',
                      opacity: b2 ? 1 : 0.15,
                    }}
                  >
                    {tool.msg2}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Arrow Down Morph */}
        <svg width="48" height="44" viewBox="0 0 48 44" fill="none" style={{ marginBottom: 12, opacity: 0.3 + foldProgress * 0.7 }}>
          <path d="M24 4V36M10 24L24 38L38 24" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Bottom: Crisp White-and-Neon-Bordered PRD.md Card */}
        <div
          style={{
            width: '100%',
            maxWidth: 860,
            padding: '28px 34px',
            borderRadius: 28,
            backgroundColor: '#F8FAFC',
            border: '4px solid #22C55E',
            boxShadow: '0 0 54px rgba(34, 197, 94, 0.4)',
            transform: `scale(${sec >= 4.0 ? interpolate(prdPop, [0, 1], [0.78, 1]) * (1 + beatPulse * 0.025) : 0.88})`,
            opacity: sec >= 3.8 ? 1 : 0.25,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <PrdDocLogo size={58} />
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 900, color: '#0B0F19', lineHeight: 1 }}>
                PRD.md
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#475569', marginTop: 4 }}>
                Peta Jalan Resmi Website Kamu
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {checks.map((c) => {
              const done = sec >= c.at;
              return (
                <div
                  key={c.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '14px 20px',
                    borderRadius: 16,
                    backgroundColor: done ? '#DCFCE7' : '#E2E8F0',
                    border: `2px solid ${done ? '#22C55E' : '#CBD5E1'}`,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: done ? '#22C55E' : '#94A3B8',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {done ? '✓' : ' '}
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#0F172A' }}>{c.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3: LANGKAH 2 — DESAIN UI KILAT (0:15–0:23 · 8.0s) ---------- */
export const VibeSceneSolution: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const snippetSlide = interpolate(sec, [0.6, 1.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blocks = [
    { label: 'NAVBAR RESPONSIVE', h: 52, at: 2.3, color: '#38BDF8' },
    { label: 'HERO SECTION + CTA', h: 120, at: 3.3, color: '#22C55E' },
    { label: 'GRID FITUR 3 KOLOM', h: 102, at: 4.5, color: '#38BDF8' },
  ];

  return (
    <AbsoluteFill>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <StepChip text="LANGKAH 02 / 06 · DESAIN UI KILAT" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Ubah PRD Jadi UI Modern
          </div>
        </div>

        {/* Top Half: PRD.md snippets sliding into Figma & Stitch */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
            marginBottom: 22,
          }}
        >
          {[
            { name: 'Figma', Logo: FigmaLogo, tag: 'Wireframe & Prototype', border: '#A259FF' },
            { name: 'Stitch', Logo: StitchLogo, tag: 'AI UI by Google', border: '#38BDF8' },
          ].map((tool) => {
            const Logo = tool.Logo;
            return (
              <div
                key={tool.name}
                style={{
                  padding: '22px 24px',
                  borderRadius: 24,
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: `2.5px solid ${tool.border}`,
                  boxShadow: `0 0 36px ${tool.border}32`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  transform: `translateY(${interpolate(snippetSlide, [0, 1], [-24, 0])}px)`,
                }}
              >
                <Logo size={62} />
                <div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                    {tool.name}
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 17, fontWeight: 800, color: '#BAE6FD', marginTop: 4 }}>
                    {tool.tag}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Half: Website UI Rendering Block by Block */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            padding: '26px 28px',
            borderRadius: 28,
            backgroundColor: 'rgba(11, 15, 25, 0.96)',
            border: '3px solid #38BDF8',
            boxShadow: '0 0 54px rgba(56, 189, 248, 0.28)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: '#38BDF8' }}>
              LIVE UI PREVIEW · RESPONSIVE
            </span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: '#22C55E' }}>
              {sec >= 5.5 ? 'UI SELESAI ✓' : 'MERENDER...'}
            </span>
          </div>

          {blocks.map((b) => {
            const lit = sec >= b.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(b.at * fps)),
              fps,
              config: { damping: 11, stiffness: 260, mass: 0.56 },
            });
            return (
              <div
                key={b.label}
                style={{
                  height: b.h,
                  borderRadius: 18,
                  border: `2.5px solid ${lit ? b.color : 'rgba(148,163,184,0.16)'}`,
                  backgroundColor: lit ? `${b.color}1E` : 'rgba(15, 23, 42, 0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 24px',
                  boxShadow: lit ? `0 0 28px ${b.color}36` : 'none',
                  transform: `scale(${lit ? interpolate(pop, [0, 1], [0.9, 1]) * (1 + beatPulse * 0.02) : 0.96})`,
                  opacity: lit ? 1 : 0.22,
                }}
              >
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>
                  {b.label}
                </span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 900, color: lit ? b.color : '#64748B' }}>
                  {lit ? 'RENDERED ✓' : '...'}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4: LANGKAH 3 — NGODING DI AI EDITOR (0:23–0:32 · 9.0s) ---------- */
export const VibeSceneClaude: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const prompt = 'Kerjakan Fitur #1 saja';
  const typedLen = Math.min(
    prompt.length,
    Math.floor(interpolate(sec, [1.2, 3.6], [0, prompt.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  const barProgress = interpolate(sec, [3.9, 7.0], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <StepChip text="LANGKAH 03 / 06 · AI CODE EDITOR" />
          <div style={{ fontSize: 50, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Eksekusi Satu Fitur Per Chat
          </div>
        </div>

        {/* Minimalist Dark Code Editor Window */}
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            borderRadius: 30,
            backgroundColor: '#0F172A',
            border: '3px solid #38BDF8',
            boxShadow: '0 0 58px rgba(56, 189, 248, 0.28)',
            overflow: 'hidden',
          }}
        >
          {/* Editor Header with Antigravity & Cursor */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AntigravityLogo size={42} />
                <span style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>Antigravity</span>
              </div>
              <span style={{ color: '#475569', fontSize: 22, fontWeight: 800 }}>/</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CursorLogo size={42} />
                <span style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>Cursor</span>
              </div>
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 17, fontWeight: 800, color: '#22C55E' }}>
              MODE AGENT
            </div>
          </div>

          {/* Editor Body: Sidebar + Prompt + Progress */}
          <div style={{ display: 'grid', gridTemplateColumns: '230px 1fr', minHeight: 370 }}>
            {/* Left Sidebar */}
            <div
              style={{
                padding: '22px 18px',
                backgroundColor: 'rgba(11, 15, 25, 0.9)',
                borderRight: '2px solid rgba(148, 163, 184, 0.14)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 18,
              }}
            >
              <div style={{ color: '#64748B', fontSize: 15, fontWeight: 900 }}>EXPLORER</div>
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
              <div style={{ color: '#94A3B8', paddingLeft: 10 }}>src/pages/</div>
              <div style={{ color: '#94A3B8', paddingLeft: 10 }}>package.json</div>
            </div>

            {/* Right Pane */}
            <div style={{ padding: '28px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
              <div
                style={{
                  padding: '22px 24px',
                  borderRadius: 18,
                  backgroundColor: '#0B0F19',
                  border: '2px solid #38BDF8',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 27,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                <span style={{ color: '#22C55E' }}>@PRD.md </span>
                {prompt.slice(0, typedLen)}
                <span style={{ color: '#38BDF8', opacity: Math.floor(sec * 4) % 2 === 0 ? 1 : 0 }}>|</span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 800, color: '#CBD5E1' }}>
                    Membangun Fitur #1...
                  </span>
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 28,
                      fontWeight: 900,
                      color: '#22C55E',
                      transform: `scale(${1 + (barProgress >= 100 ? beatPulse * 0.05 : 0)})`,
                    }}
                  >
                    {Math.round(barProgress)}%
                  </span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: 36,
                    borderRadius: 999,
                    backgroundColor: '#1E293B',
                    padding: 4,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${barProgress}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #16A34A, #22C55E, #4ADE80)',
                      boxShadow: '0 0 28px rgba(34, 197, 94, 0.72)',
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

/* ---------- SCENE 5: LANGKAH 4 — DATABASE SUPABASE (0:32–0:39 · 7.0s) ---------- */
export const VibeScenePrd: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const lineProgress = interpolate(sec, [0.7, 2.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const readyShow = sec >= 2.8;
  const readyPop = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.54 },
  });

  return (
    <AbsoluteFill>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 26 }}>
          <StepChip text="LANGKAH 04 / 06 · DATABASE & AUTH" color="#22C55E" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Sambungkan ke Supabase
          </div>
        </div>

        {/* Top: Website UI Icon Card */}
        <div
          style={{
            width: '100%',
            maxWidth: 700,
            padding: '28px 34px',
            borderRadius: 26,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: '3px solid #38BDF8',
            boxShadow: '0 0 42px rgba(56, 189, 248, 0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="16" rx="3" stroke="#38BDF8" strokeWidth="2.2" />
            <line x1="3" y1="9" x2="21" y2="9" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="7" cy="6.5" r="1" fill="#38BDF8" />
            <circle cx="10.5" cy="6.5" r="1" fill="#38BDF8" />
          </svg>
          <div>
            <div style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>Website UI Kamu</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 800, color: '#7DD3FC' }}>
              Users · Orders · Products
            </div>
          </div>
        </div>

        {/* Pulsing Neon Green Data Lines Connecting Downward */}
        <svg width="460" height="130" viewBox="0 0 460 130" fill="none">
          {[110, 230, 350].map((x, idx) => (
            <g key={x}>
              <line
                x1={x}
                y1={0}
                x2={x}
                y2={125 * lineProgress}
                stroke="#22C55E"
                strokeWidth="5"
                strokeDasharray="10 10"
                strokeDashoffset={-(sec * 70 + idx * 14)}
                style={{ filter: 'drop-shadow(0 0 12px rgba(34, 197, 94, 0.9))' }}
              />
              {lineProgress >= 0.9 && (
                <circle
                  cx={x}
                  cy={(sec * 120 + idx * 35) % 120}
                  r="6"
                  fill="#BBF7D0"
                />
              )}
            </g>
          ))}
        </svg>

        {/* Bottom: Supabase Card + DATABASE READY */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 740,
            padding: '38px 36px',
            borderRadius: 30,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: `3.5px solid ${readyShow ? '#22C55E' : 'rgba(62, 207, 142, 0.45)'}`,
            boxShadow: readyShow ? '0 0 60px rgba(34, 197, 94, 0.36)' : 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <SupabaseLogo size={76} />
            <div>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
                Supabase
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 800, color: '#86EFAC', marginTop: 4 }}>
                PostgreSQL + Auth + Storage
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '14px 34px',
              borderRadius: 999,
              backgroundColor: readyShow ? '#22C55E' : '#1E293B',
              color: readyShow ? '#052E16' : '#64748B',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: '0.07em',
              boxShadow: readyShow ? '0 0 36px rgba(34, 197, 94, 0.65)' : 'none',
              transform: `scale(${readyShow ? interpolate(readyPop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.04) : 0.95})`,
            }}
          >
            {readyShow ? 'DATABASE READY ✓' : 'MENGHUBUNGKAN...'}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6: LANGKAH 5 — CEK BUG & GITHUB (0:39–0:46 · 7.0s) ---------- */
export const VibeSceneCursor: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const glassX = interpolate(sec, [0.3, 1.5, 2.5], [-90, 90, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glassY = interpolate(sec, [0.3, 1.5, 2.5], [-60, 40, -10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const zeroErrShow = sec >= 2.35;
  const zeroPop = spring({
    frame: Math.max(0, frame - Math.round(2.35 * fps)),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.54 },
  });

  const flyProgress = interpolate(sec, [3.4, 5.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <StepChip text="LANGKAH 05 / 06 · CEK BUG & BACKUP" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Scan Error &amp; Simpan ke GitHub
          </div>
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: 920,
            display: 'grid',
            gridTemplateColumns: '0.9fr 0.25fr 1fr',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Left: Smartphone Mockup + Magnifying Glass + 0 ERRORS */}
          <div
            style={{
              position: 'relative',
              height: 440,
              borderRadius: 42,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: `4px solid ${zeroErrShow ? '#22C55E' : '#38BDF8'}`,
              boxShadow: zeroErrShow ? '0 0 46px rgba(34, 197, 94, 0.3)' : '0 0 36px rgba(56, 189, 248, 0.24)',
              padding: '26px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              overflow: 'hidden',
            }}
          >
            <div style={{ width: 76, height: 8, borderRadius: 99, backgroundColor: '#334155', alignSelf: 'center', marginBottom: 8 }} />
            <div style={{ height: 42, borderRadius: 12, backgroundColor: 'rgba(56,189,248,0.2)', border: '1.5px solid #38BDF8' }} />
            <div style={{ height: 96, borderRadius: 14, backgroundColor: 'rgba(56,189,248,0.12)' }} />
            <div style={{ height: 44, borderRadius: 12, backgroundColor: '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#052E16' }}>
              BELI SEKARANG
            </div>
            <div style={{ height: 44, borderRadius: 12, backgroundColor: 'rgba(148,163,184,0.2)' }} />

            {/* Magnifying Glass */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '48%',
                transform: `translate(calc(-50% + ${glassX}px), calc(-50% + ${glassY}px))`,
                filter: 'drop-shadow(0 0 22px rgba(56, 189, 248, 0.8))',
              }}
            >
              <svg width="96" height="96" viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="7" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth="2.3" />
                <path d="M16 16L21.5 21.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </div>

            {zeroErrShow && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: 24,
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor: '#22C55E',
                  color: '#052E16',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 22,
                  fontWeight: 900,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 0 30px rgba(34, 197, 94, 0.72)',
                  transform: `translateX(-50%) scale(${interpolate(zeroPop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.04)})`,
                }}
              >
                0 ERRORS ✓
              </div>
            )}
          </div>

          {/* Flying Folder Icons */}
          <div style={{ position: 'relative', height: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center' }}>
            {[0, 1, 2].map((i) => {
              const p = Math.max(0, Math.min(1, flyProgress * 1.4 - i * 0.2));
              return (
                <div
                  key={i}
                  style={{
                    transform: `translateX(${interpolate(p, [0, 1], [-36, 36])}px) scale(${0.7 + p * 0.3})`,
                    opacity: sec >= 3.2 ? (p > 0 && p < 1 ? 1 : 0.45) : 0.15,
                  }}
                >
                  <svg width="42" height="36" viewBox="0 0 24 20" fill="none">
                    <path d="M2 3C2 1.9 2.9 1 4 1H9L11 3H20C21.1 3 22 3.9 22 5V17C22 18.1 21.1 19 20 19H4C2.9 19 2 18.1 2 17V3Z" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.5" />
                  </svg>
                </div>
              );
            })}
          </div>

          {/* Right: GitHub Card */}
          <div
            style={{
              padding: '38px 28px',
              borderRadius: 30,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: `3.5px solid ${flyProgress >= 0.7 ? '#22C55E' : '#8B949E'}`,
              boxShadow: flyProgress >= 0.7 ? '0 0 50px rgba(34, 197, 94, 0.34)' : 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 18,
            }}
          >
            <GithubLogo size={88} />
            <div style={{ fontSize: 42, fontWeight: 900, color: '#FFFFFF' }}>GitHub</div>
            <div
              style={{
                padding: '10px 20px',
                borderRadius: 12,
                backgroundColor: flyProgress >= 0.7 ? 'rgba(34, 197, 94, 0.2)' : 'rgba(148,163,184,0.14)',
                border: `2px solid ${flyProgress >= 0.7 ? '#22C55E' : '#475569'}`,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 18,
                fontWeight: 900,
                color: flyProgress >= 0.7 ? '#4ADE80' : '#94A3B8',
              }}
            >
              {flyProgress >= 0.7 ? 'PUSHED · AMAN ✓' : 'MENUNGGU PUSH...'}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 7: LANGKAH 6 — DEPLOY LIVE VERCEL (0:46–0:54 · 8.0s) ---------- */
export const VibeSceneResult: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Cursor glides down and clicks DEPLOY at 2.8s
  const cursorX = interpolate(sec, [0.8, 2.5], [220, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorY = interpolate(sec, [0.8, 2.5], [-160, 12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const clicked = sec >= 2.75;
  const pressScale = sec >= 2.7 && sec < 3.0 ? 0.91 : 1;

  const liveShow = sec >= 3.45;
  const livePop = spring({
    frame: Math.max(0, frame - Math.round(3.45 * fps)),
    fps,
    config: { damping: 9, stiffness: 280, mass: 0.56 },
  });

  return (
    <AbsoluteFill>
      <BlueprintBackdrop />
      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 26 }}>
          <StepChip text="LANGKAH 06 / 06 · DEPLOY LIVE" color="#22C55E" />
          <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Online dalam Sekejap!
          </div>
        </div>

        {/* Vercel Card */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 840,
            padding: '44px 40px',
            borderRadius: 34,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: `3.5px solid ${liveShow ? '#22C55E' : '#FFFFFF'}`,
            boxShadow: liveShow ? '0 0 64px rgba(34, 197, 94, 0.36)' : '0 22px 60px rgba(0, 0, 0, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            marginBottom: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <VercelLogo size={74} />
            <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF' }}>Vercel</div>
          </div>

          {/* Glowing Neon Green DEPLOY Pill Button */}
          <div
            style={{
              position: 'relative',
              padding: '22px 72px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #16A34A 0%, #22C55E 100%)',
              border: '3px solid #BBF7D0',
              color: '#052E16',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: '0.1em',
              boxShadow: clicked ? '0 0 58px rgba(34, 197, 94, 0.85)' : '0 0 32px rgba(34, 197, 94, 0.5)',
              transform: `scale(${pressScale * (1 + (liveShow ? beatPulse * 0.03 : 0))})`,
            }}
          >
            {liveShow ? 'DEPLOYED ✓' : 'DEPLOY'}

            {/* Minimalist Pointer Cursor */}
            {sec < 3.6 && (
              <svg
                width="54"
                height="54"
                viewBox="0 0 24 24"
                fill="none"
                style={{
                  position: 'absolute',
                  right: 22,
                  bottom: -18,
                  transform: `translate(${cursorX}px, ${cursorY}px)`,
                  filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.65))',
                }}
              >
                <path d="M4 2L20 11L12 13L9 21L4 2Z" fill="#FFFFFF" stroke="#0B0F19" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        </div>

        {/* Success Notification URL Pill */}
        {liveShow && (
          <div
            style={{
              padding: '22px 38px',
              borderRadius: 999,
              backgroundColor: 'rgba(6, 78, 59, 0.96)',
              border: '3.5px solid #22C55E',
              boxShadow: '0 0 48px rgba(34, 197, 94, 0.52)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              transform: `scale(${interpolate(livePop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.035)})`,
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: '#4ADE80', boxShadow: '0 0 16px #4ADE80' }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>
              websitekamu.vercel.app
            </span>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 8: PENUTUP "SELAMAT" — WARM GOLD (0:54–1:00 · 6.0s) ---------- */
export const VibeSceneCta: React.FC<{ handle?: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const zoomOut = interpolate(sec, [0, 2.2], [1.14, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textPop = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.62 },
  });
  const pulse = 1 + Math.sin(sec * 4.2) * 0.025 + beatPulse * 0.02;

  const particles = [
    { x: 120, y: 260, r: 9, sp: 1.8 },
    { x: 920, y: 240, r: 11, sp: 2.3 },
    { x: 200, y: 690, r: 8, sp: 2.1 },
    { x: 860, y: 640, r: 10, sp: 1.6 },
    { x: 420, y: 210, r: 7, sp: 2.6 },
    { x: 680, y: 220, r: 8, sp: 1.9 },
    { x: 150, y: 480, r: 6, sp: 2.4 },
    { x: 930, y: 460, r: 8, sp: 2.0 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BlueprintBackdrop gold />

      {/* Soft Floating Golden Particles */}
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y + Math.sin(sec * p.sp + idx) * 24,
            width: p.r * 2,
            height: p.r * 2,
            borderRadius: 999,
            backgroundColor: '#FACC15',
            boxShadow: '0 0 22px rgba(250, 204, 21, 0.9)',
            opacity: 0.45 + Math.sin(sec * 3 + idx) * 0.3,
            pointerEvents: 'none',
          }}
        />
      ))}

      <AbsoluteFill
        style={{
          padding: '130px 54px 500px 54px',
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
            height: 360,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            marginBottom: 42,
          }}
        >
          {/* Minimalist Laptop */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: 52 }}>
            <div
              style={{
                width: 480,
                height: 290,
                borderRadius: '22px 22px 8px 8px',
                backgroundColor: '#0F172A',
                border: '4px solid #FACC15',
                boxShadow: '0 0 64px rgba(250, 204, 21, 0.38)',
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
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
              <div style={{ flex: 1, borderRadius: 12, background: 'linear-gradient(135deg, rgba(56,189,248,0.22), rgba(34,197,94,0.2))', border: '2px solid rgba(250,204,21,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <div style={{ height: 18, width: '62%', borderRadius: 8, backgroundColor: '#FFFFFF' }} />
                <div style={{ height: 12, width: '48%', borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.55)' }} />
                <div style={{ marginTop: 6, height: 30, width: 120, borderRadius: 99, backgroundColor: '#22C55E' }} />
              </div>
            </div>
            <div
              style={{
                width: 560,
                height: 20,
                borderRadius: '0 0 18px 18px',
                backgroundColor: '#FACC15',
                boxShadow: '0 10px 28px rgba(250, 204, 21, 0.4)',
              }}
            />
          </div>

          {/* Minimalist Smartphone */}
          <div
            style={{
              position: 'absolute',
              right: 84,
              bottom: -6,
              width: 156,
              height: 268,
              borderRadius: 28,
              backgroundColor: '#0F172A',
              border: '4px solid #FACC15',
              boxShadow: '0 0 46px rgba(250, 204, 21, 0.48)',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ width: 44, height: 6, borderRadius: 99, backgroundColor: '#FDE047', alignSelf: 'center' }} />
            <div style={{ flex: 1, borderRadius: 14, background: 'linear-gradient(160deg, rgba(56,189,248,0.24), rgba(34,197,94,0.2))', border: '1.5px solid rgba(250,204,21,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <div style={{ height: 12, width: '72%', borderRadius: 6, backgroundColor: '#FFFFFF' }} />
              <div style={{ height: 9, width: '56%', borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.55)' }} />
              <div style={{ marginTop: 6, height: 22, width: 76, borderRadius: 99, backgroundColor: '#22C55E' }} />
            </div>
          </div>
        </div>

        {/* Large Warm Gold Pulsing Typography */}
        <div
          style={{
            textAlign: 'center',
            transform: `scale(${interpolate(textPop, [0, 1], [0.86, 1]) * pulse})`,
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 900,
              color: '#FACC15',
              lineHeight: 1.02,
              textShadow: '0 0 44px rgba(250, 204, 21, 0.72)',
              marginBottom: 12,
            }}
          >
            SELAMAT!
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.18,
              maxWidth: 860,
            }}
          >
            ANDA SUDAH BISA MEMBUAT WEBSITE SENDIRI.
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 800,
              color: '#FDE68A',
            }}
          >
            {handle || '@waveno.ai'}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
