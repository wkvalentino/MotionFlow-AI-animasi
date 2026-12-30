import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/* ------------------------------------------------------------------
 * Animasi Video #12: 6 Perintah Git Paling Penting (46 Detik · 9 Babak)
 * 9:16 Vertical Dark-Mode UI Motion Graphics Explainer
 * - Deep navy-charcoal background (#070B14) + subtle dot grid
 * - Translucent glassmorphism cards, crisp monospace commands
 * - Glowing orange (#F05032), cyan (#22D3EE), yellow (#FACC15),
 *   amber (#F59E0B), emerald (#10B981) accents
 * - Safe area: padding top 124px, bottom 490px (Reels/TikTok + Subtitle VO)
 * ------------------------------------------------------------------ */

const Git6Backdrop: React.FC<{
  accent?: 'orange' | 'cyan' | 'yellow' | 'amber' | 'emerald' | 'blue';
  pulse?: number;
}> = ({ accent = 'cyan', pulse = 0 }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.45) % 42;

  const glow =
    accent === 'orange'
      ? 'rgba(249, 115, 22, 0.2)'
      : accent === 'yellow'
        ? 'rgba(250, 204, 21, 0.17)'
        : accent === 'amber'
          ? 'rgba(245, 158, 11, 0.19)'
          : accent === 'emerald'
            ? 'rgba(16, 185, 129, 0.2)'
            : accent === 'blue'
              ? 'rgba(56, 189, 248, 0.2)'
              : 'rgba(34, 211, 238, 0.19)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B14',
        backgroundImage: `
          radial-gradient(circle at 50% 34%, ${glow} 0%, rgba(7, 11, 20, 0) 62%),
          radial-gradient(rgba(148, 163, 184, 0.14) 1.25px, transparent 1.25px)
        `,
        backgroundSize: '100% 100%, 42px 42px',
        backgroundPosition: `0 0, 0 ${drift}px`,
        opacity: 0.96 + pulse * 0.04,
        pointerEvents: 'none',
      }}
    />
  );
};

const glassStyle = (
  borderColor = 'rgba(255, 255, 255, 0.2)',
  glow = '0 24px 60px rgba(0, 0, 0, 0.5)'
): React.CSSProperties => ({
  background:
    'linear-gradient(155deg, rgba(255, 255, 255, 0.095) 0%, rgba(148, 163, 184, 0.035) 100%)',
  border: `1.8px solid ${borderColor}`,
  boxShadow: `${glow}, inset 0 1.2px 0 rgba(255, 255, 255, 0.24)`,
  backdropFilter: 'blur(18px)',
});

const GitDiamondLogo: React.FC<{ size?: number }> = ({ size = 112 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 92 92"
    fill="none"
    style={{
      filter: 'drop-shadow(0 0 28px rgba(240, 80, 50, 0.62))',
      flexShrink: 0,
    }}
  >
    <path
      d="M90.156 41.965L50.036 1.848a5.918 5.918 0 0 0-8.372 0l-8.328 8.332 10.566 10.566a7.03 7.03 0 0 1 7.23 1.684 7.043 7.043 0 0 1 1.669 7.277l10.187 10.184a7.026 7.026 0 0 1 7.278 1.672 7.04 7.04 0 0 1 0 9.957 7.045 7.045 0 0 1-9.961 0 7.038 7.038 0 0 1-1.532-7.66l-9.5-9.497V59.36a7.04 7.04 0 0 1 1.86 11.29 7.04 7.04 0 0 1-9.957 0 7.04 7.04 0 0 1 0-9.958 7.034 7.034 0 0 1 2.308-1.539V33.926a7.001 7.001 0 0 1-2.308-1.535 7.049 7.049 0 0 1-1.516-7.7L29.242 14.273 1.734 41.777a5.918 5.918 0 0 0 0 8.371L41.855 90.27a5.92 5.92 0 0 0 8.371 0l39.93-39.934a5.925 5.925 0 0 0 0-8.371"
      fill="#F05032"
    />
  </svg>
);

/* Reusable compact vertical branch node header + main card wrapper */
const NodeSceneFrame: React.FC<{
  stepNum: number;
  color: string;
  glow: string;
  command: string;
  subtitle: string;
  nodeIcon: React.ReactNode;
  accent: 'cyan' | 'yellow' | 'amber' | 'emerald' | 'blue';
  beatPulse: number;
  largeNode?: boolean;
  children: React.ReactNode;
}> = ({
  stepNum,
  color,
  glow,
  command,
  subtitle,
  nodeIcon,
  accent,
  beatPulse,
  largeNode = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const nodeIn = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 230, mass: 0.65 },
  });
  const cardIn = spring({
    frame: Math.max(0, frame - Math.round(0.22 * fps)),
    fps,
    config: { damping: 12, stiffness: 205, mass: 0.72 },
  });
  const lineDraw = interpolate(sec, [0, 0.5], [1400, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodeSize = largeNode ? 132 : 108;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Git6Backdrop accent={accent} pulse={beatPulse} />

      {/* Continuous glowing vertical branch line running behind */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <line
          x1="128"
          y1="0"
          x2="128"
          y2="1460"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="6"
        />
        <line
          x1="128"
          y1="0"
          x2="128"
          y2="1460"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="1400"
          strokeDashoffset={lineDraw}
          style={{ filter: `drop-shadow(0 0 12px ${glow})` }}
        />
      </svg>

      <AbsoluteFill
        style={{
          padding: '124px 48px 490px 180px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        {/* Glowing Node Pill Sitting on Left Vertical Branch */}
        <div
          style={{
            position: 'absolute',
            left: 128 - nodeSize / 2,
            top: largeNode ? 390 : 410,
            width: nodeSize,
            height: nodeSize,
            borderRadius: 999,
            backgroundColor: '#0A1220',
            border: `4px solid ${color}`,
            boxShadow: `0 0 ${30 + beatPulse * 14}px ${glow}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${interpolate(nodeIn, [0, 1], [0.45, 1])})`,
          }}
        >
          {nodeIcon}
        </div>

        {/* Step Counter Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            opacity: cardIn,
          }}
        >
          <span
            style={{
              padding: '7px 18px',
              borderRadius: 999,
              backgroundColor: `${color}22`,
              border: `1.8px solid ${color}88`,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 900,
              color,
              letterSpacing: '0.08em',
            }}
          >
            LANGKAH {stepNum} / 6
          </span>
        </div>

        {/* Main Glassmorphism Command Card */}
        <div
          style={{
            ...glassStyle(`${color}77`, `0 0 46px ${glow}, 0 26px 60px rgba(0,0,0,0.5)`),
            borderRadius: 34,
            padding: '38px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            opacity: cardIn,
            transform: `translateX(${interpolate(cardIn, [0, 1], [48, 0])}px) scale(${interpolate(cardIn, [0, 1], [0.94, 1])})`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 48,
                fontWeight: 900,
                color,
                lineHeight: 1.1,
                textShadow: `0 0 24px ${glow}`,
              }}
            >
              {command}
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: '#F8FAFC',
                marginTop: 12,
                lineHeight: 1.25,
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Dedicated Interactive Visual Stage */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: 'rgba(7, 11, 20, 0.85)',
              border: `1.6px solid ${color}3A`,
              padding: '28px 26px',
            }}
          >
            {children}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 1 (0–5s): UNUSUAL HIGH-RETENTION HOOK ---------- */
export const Git6SceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Dramatic freeze-frame shake + bouncing messy files nearly crashing
  const freezeDecay = interpolate(sec, [0, 0.5], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bounce1Y = Math.sin(sec * 9.5) * 18;
  const bounce2Y = Math.cos(sec * 10.2) * 22;
  const bounce3X = Math.sin(sec * 8.6) * 16;

  // Urgent pulsing spotlight sweeps onto orange Git diamond logo breaking through right after "laptop error?" (4.13s–4.50s)
  const gitBreak = spring({
    frame: Math.max(0, frame - Math.round(4.35 * fps)),
    fps,
    config: { damping: 9, stiffness: 250, mass: 0.65 },
  });
  const isGitHero = sec >= 4.35;
  const spotlightX = interpolate(sec, [4.05, 4.75], [-360, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Word-by-word kinetic caption matching the new question hook
  const words = [
    'Pernah',
    'nggak...',
    'kodingan',
    'semalaman',
    'hilang',
    'gara-gara',
    'laptop',
    'error?',
    'Kamu',
    'cuma',
    'butuh',
    '1',
    'penyelamat!',
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Git6Backdrop accent="orange" pulse={beatPulse} />

      {/* Urgent sweeping spotlight beam */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          bottom: 340,
          left: '50%',
          width: 440,
          background:
            'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.28) 0%, rgba(249, 115, 22, 0) 70%)',
          transform: `translateX(${spotlightX - 220}px)`,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          padding: '124px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.16em',
            color: isGitHero ? '#4ADE80' : '#FB923C',
            textTransform: 'uppercase',
          }}
        >
          {isGitHero ? 'INI PENYELAMATNYA' : 'PERNAH NGGAK?'}
        </div>
        {/* Center Stage: Hovering Laptop + Bouncing Messy Files + Git Breakout */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 860,
            height: 520,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateX(${Math.sin(frame * 2.1) * 8 * freezeDecay}px)`,
          }}
        >
          {/* Glowing Hovering Laptop Screen */}
          <div style={{ opacity: isGitHero ? 0.32 : 0.96 }}>
            <svg width="420" height="260" viewBox="0 0 310 190" fill="none">
              <rect
                x="30"
                y="12"
                width="250"
                height="150"
                rx="18"
                fill="#0D1526"
                stroke="#22D3EE"
                strokeWidth="3.5"
                style={{ filter: 'drop-shadow(0 0 22px rgba(34, 211, 238, 0.4))' }}
              />
              <rect x="56" y="42" width="110" height="10" rx="5" fill="#F97316" />
              <rect x="56" y="66" width="176" height="9" rx="4.5" fill="#22D3EE" opacity="0.8" />
              <rect x="56" y="88" width="134" height="9" rx="4.5" fill="#94A3B8" opacity="0.6" />
              <rect x="56" y="110" width="190" height="9" rx="4.5" fill="#10B981" opacity="0.8" />
              <path
                d="M10 164H300L286 180C282 184 277 186 272 186H38C33 186 28 184 24 180L10 164Z"
                fill="#1E293B"
                stroke="rgba(148, 163, 184, 0.55)"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          {/* 3 Wildly Bouncing Messy Files */}
          {[
            { label: 'Tugas_Final', x: -215, y: -125 + bounce1Y, rot: -12 },
            { label: 'Tugas_Revisi9', x: 210, y: -105 + bounce2Y, rot: 11 },
            { label: 'Tugas_FixBanget', x: bounce3X, y: 155, rot: -5 },
          ].map((f) => (
            <div
              key={f.label}
              style={{
                position: 'absolute',
                padding: '14px 22px',
                borderRadius: 18,
                ...glassStyle('rgba(250, 204, 21, 0.55)'),
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 900,
                color: '#FDE047',
                transform: `translate(${f.x * (isGitHero ? 1.24 : 1)}px, ${f.y}px) rotate(${f.rot}deg)`,
                opacity: isGitHero ? 0.36 : 1,
                whiteSpace: 'nowrap',
              }}
            >
              📄 {f.label}
            </div>
          ))}

          {/* Official Orange Git Logo Breaking Through Clutter */}
          {isGitHero && (
            <div
              style={{
                position: 'absolute',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                transform: `scale(${interpolate(gitBreak, [0, 1], [0.35, 1]) * (1 + beatPulse * 0.04)})`,
              }}
            >
              <GitDiamondLogo size={172} />
              <div
                style={{
                  padding: '8px 26px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(240, 80, 50, 0.22)',
                  border: '2px solid #F97316',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#FED7AA',
                }}
              >
                GIT
              </div>
            </div>
          )}
        </div>

        {/* Word-by-Word Kinetic Caption */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px 14px',
            maxWidth: 840,
            textAlign: 'center',
          }}
        >
          {words.map((w, i) => {
            const wordAt = i < 8 ? 0.1 + i * 0.46 : 4.55 + (i - 8) * 0.36;
            const visible = sec >= wordAt;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(wordAt * fps)),
              fps,
              config: { damping: 11, stiffness: 260, mass: 0.55 },
            });
            const highlight =
              w === 'hilang' || w === 'error?' || w === '1' || w === 'penyelamat!';
            return (
              <span
                key={`${w}-${i}`}
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color: highlight
                    ? w === '1' || w === 'penyelamat!'
                      ? '#4ADE80'
                      : '#FB923C'
                    : '#F8FAFC',
                  opacity: visible ? pop : 0,
                  transform: `translateY(${visible ? interpolate(pop, [0, 1], [18, 0]) : 18}px)`,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2 (5–10s): TRANSITION TO VERTICAL BRANCH GRAPH ---------- */
export const Git6SceneIntro: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const lineDraw = interpolate(sec, [0.2, 1.8], [1100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.72 },
  });

  const nodes = [
    { label: '1. git init', color: '#22D3EE', at: 0.7 },
    { label: '2. git status', color: '#FACC15', at: 0.95 },
    { label: '3. git add .', color: '#F59E0B', at: 1.2 },
    { label: '4. git commit -m', color: '#10B981', at: 1.45 },
    { label: '5. git push', color: '#2DD4BF', at: 1.7 },
    { label: '6. git pull', color: '#38BDF8', at: 1.95 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Git6Backdrop accent="cyan" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '132px 54px 490px 54px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            opacity: headIn,
            transform: `translateY(${interpolate(headIn, [0, 1], [-24, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 800,
              color: '#F97316',
              letterSpacing: '0.16em',
              marginBottom: 10,
            }}
          >
            PANDUAN PEMULA
          </div>
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: '#F8FAFC',
              lineHeight: 1.1,
            }}
          >
            6 Perintah Git Paling Penting
          </div>
        </div>

        {/* Vertical Main Branch Preview with 6 Nodes */}
        <div style={{ position: 'relative', width: 580, height: 680 }}>
          <svg width="580" height="680" viewBox="0 0 580 680" fill="none">
            <line
              x1="78"
              y1="20"
              x2="78"
              y2="650"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="78"
              y1="20"
              x2="78"
              y2="650"
              stroke="#22D3EE"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="1100"
              strokeDashoffset={lineDraw}
              style={{ filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.7))' }}
            />
          </svg>

          {nodes.map((n, i) => {
            const lit = sec >= n.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(n.at * fps)),
              fps,
              config: { damping: 11, stiffness: 250, mass: 0.6 },
            });
            return (
              <div
                key={n.label}
                style={{
                  position: 'absolute',
                  left: 52,
                  top: 26 + i * 106,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  opacity: lit ? pop : 0.22,
                  transform: `translateX(${lit ? interpolate(pop, [0, 1], [-18, 0]) : -10}px)`,
                }}
              >
                <span
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 999,
                    backgroundColor: lit ? n.color : '#1E293B',
                    border: '4px solid #070B14',
                    boxShadow: lit ? `0 0 24px ${n.color}` : 'none',
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    ...glassStyle(lit ? `${n.color}77` : 'rgba(148,163,184,0.16)'),
                    borderRadius: 20,
                    padding: '15px 28px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 28,
                    fontWeight: 900,
                    color: lit ? n.color : '#64748B',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {n.label}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ height: 12 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3 (10–15s): NODE 1 — git init (CYAN) ---------- */
export const Git6SceneInit: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const switched = sec >= 1.1;
  const knobX = interpolate(sec, [0.95, 1.35], [0, 48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <NodeSceneFrame
      stepNum={1}
      color="#22D3EE"
      glow="rgba(34, 211, 238, 0.52)"
      command="1. git init"
      subtitle="Nyalakan Git di folder proyek"
      accent="cyan"
      beatPulse={beatPulse}
      nodeIcon={
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
            stroke="#22D3EE"
            strokeWidth="2.2"
          />
          <circle cx="12" cy="13" r="2.2" fill="#22D3EE" />
        </svg>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="78" height="66" viewBox="0 0 78 66" fill="none">
            <path
              d="M6 14C6 9.6 9.6 6 14 6H30L36 14H64C68.4 14 72 17.6 72 22V52C72 56.4 68.4 60 64 60H14C9.6 60 6 56.4 6 52V14Z"
              fill={switched ? 'rgba(34, 211, 238, 0.22)' : 'rgba(148, 163, 184, 0.14)'}
              stroke={switched ? '#22D3EE' : '#64748B'}
              strokeWidth="3.2"
            />
          </svg>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 24, fontWeight: 900, color: '#F8FAFC' }}>
              proyek-saya/
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 700, color: switched ? '#67E8F9' : '#94A3B8', marginTop: 4 }}>
              {switched ? 'Git AKTIF (.git siap)' : 'Belum dilacak Git'}
            </div>
          </div>
        </div>

        {/* Toggle Switch */}
        <div
          style={{
            width: 102,
            height: 54,
            borderRadius: 999,
            backgroundColor: switched ? 'rgba(34, 211, 238, 0.35)' : '#1E293B',
            border: `2.5px solid ${switched ? '#22D3EE' : '#475569'}`,
            padding: 5,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 39,
              height: 39,
              borderRadius: 999,
              backgroundColor: switched ? '#22D3EE' : '#64748B',
              boxShadow: switched ? '0 0 18px #22D3EE' : 'none',
              transform: `translateX(${knobX}px)`,
            }}
          />
        </div>
      </div>
    </NodeSceneFrame>
  );
};

/* ---------- SCENE 4 (15–20s): NODE 2 — git status (YELLOW) ---------- */
export const Git6SceneStatus: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const scanY = interpolate(sec, [0.4, 2.2, 3.8], [0, 88, 44], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <NodeSceneFrame
      stepNum={2}
      color="#FACC15"
      glow="rgba(250, 204, 21, 0.5)"
      command="2. git status"
      subtitle="Cek file yang berubah"
      accent="yellow"
      beatPulse={beatPulse}
      nodeIcon={
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="6.5" stroke="#FACC15" strokeWidth="2.4" />
          <line x1="16" y1="16" x2="21" y2="21" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      }
    >
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {[
          { file: 'index.html', state: 'Diubah', color: '#FACC15', at: 0.7 },
          { file: 'style.css', state: 'Baru', color: '#38BDF8', at: 1.55 },
        ].map((f) => {
          const lit = sec >= f.at;
          return (
            <div
              key={f.file}
              style={{
                borderRadius: 18,
                padding: '18px 22px',
                backgroundColor: lit ? `${f.color}18` : 'rgba(15, 23, 42, 0.65)',
                border: `2px solid ${lit ? f.color : 'rgba(148,163,184,0.2)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 24, fontWeight: 800, color: '#F8FAFC' }}>
                {f.file}
              </span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 900, color: lit ? f.color : '#64748B' }}>
                {lit ? f.state : 'Cek...'}
              </span>
            </div>
          );
        })}

        {/* Animated Magnifying Glass Scanning Over Files */}
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: scanY,
            pointerEvents: 'none',
          }}
        >
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" style={{ filter: 'drop-shadow(0 0 14px rgba(250,204,21,0.85))' }}>
            <circle cx="10.5" cy="10.5" r="7" fill="rgba(250, 204, 21, 0.16)" stroke="#FACC15" strokeWidth="2.4" />
            <line x1="15.8" y1="15.8" x2="21.2" y2="21.2" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </NodeSceneFrame>
  );
};

/* ---------- SCENE 5 (20–25s): NODE 3 — git add . (AMBER) ---------- */
export const Git6SceneAdd: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide1 = spring({
    frame: Math.max(0, frame - Math.round(0.65 * fps)),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.65 },
  });
  const slide2 = spring({
    frame: Math.max(0, frame - Math.round(1.35 * fps)),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.65 },
  });

  return (
    <NodeSceneFrame
      stepNum={3}
      color="#F59E0B"
      glow="rgba(245, 158, 11, 0.52)"
      command="3. git add ."
      subtitle="Pilih semua file siap simpan"
      accent="amber"
      beatPulse={beatPulse}
      nodeIcon={
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
        {/* Incoming Files */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '44%' }}>
          {[
            { name: 'index.html', p: slide1 },
            { name: 'style.css', p: slide2 },
          ].map((f) => (
            <div
              key={f.name}
              style={{
                borderRadius: 16,
                padding: '15px 18px',
                backgroundColor: 'rgba(245, 158, 11, 0.16)',
                border: '2px solid #F59E0B',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 20,
                fontWeight: 900,
                color: '#FDE68A',
                transform: `translateX(${interpolate(f.p, [0, 1], [0, 12])}px)`,
                opacity: 0.55 + f.p * 0.45,
              }}
            >
              📄 {f.name}
            </div>
          ))}
        </div>

        {/* Arrow */}
        <div style={{ fontSize: 38, color: '#F59E0B', fontWeight: 900 }}>→</div>

        {/* Dashed Staging Box */}
        <div
          style={{
            width: '46%',
            borderRadius: 22,
            border: '3px dashed #F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            padding: '22px 18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: '#FBBF24' }}>
            KOTAK SIAP SIMPAN
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <span style={{ opacity: slide1, fontSize: 26 }}>✅</span>
            <span style={{ opacity: slide2, fontSize: 26 }}>✅</span>
          </div>
        </div>
      </div>
    </NodeSceneFrame>
  );
};

/* ---------- SCENE 6 (25–31s): NODE 4 — git commit -m (FEATURED EMERALD) ---------- */
export const Git6SceneCommit: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const arcDraw = interpolate(sec, [0.55, 1.85], [520, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ripple = (sec * 0.9) % 1;

  return (
    <NodeSceneFrame
      stepNum={4}
      color="#10B981"
      glow="rgba(16, 185, 129, 0.62)"
      command="4. git commit -m"
      subtitle="Simpan titik aman + catatan"
      accent="emerald"
      beatPulse={beatPulse}
      largeNode
      nodeIcon={
        <svg width="58" height="58" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" fill="#10B981" />
          <path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" stroke="#A7F3D0" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Curved Side Branch Looping Back In ("save point aman") */}
        <svg width="100%" height="128" viewBox="0 0 640 128" fill="none">
          <line x1="20" y1="88" x2="620" y2="88" stroke="rgba(148,163,184,0.28)" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M120 88 C190 12, 430 12, 500 88"
            stroke="#10B981"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="520"
            strokeDashoffset={arcDraw}
            style={{ filter: 'drop-shadow(0 0 12px rgba(16, 185, 129, 0.8))' }}
          />
          {/* Rippling Save Point Circle */}
          <circle cx="310" cy="31" r={16 + ripple * 22} fill="none" stroke="#10B981" strokeWidth="2.5" opacity={1 - ripple} />
          <circle cx="310" cy="31" r="15" fill="#10B981" stroke="#FFFFFF" strokeWidth="3" />
          <text x="310" y="118" textAnchor="middle" fill="#6EE7B7" fontSize="20" fontWeight="900" fontFamily="JetBrains Mono, monospace">
            save point aman
          </text>
        </svg>

        <div
          style={{
            borderRadius: 16,
            padding: '15px 20px',
            backgroundColor: 'rgba(16, 185, 129, 0.16)',
            border: '2px solid #10B981',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 800,
            color: '#A7F3D0',
          }}
        >
          git commit -m &quot;Halaman utama selesai&quot;
        </div>
      </div>
    </NodeSceneFrame>
  );
};

/* ---------- SCENE 7 (31–36s): NODE 5 — git push (CYAN-GREEN UPWARD ARROW) ---------- */
export const Git6ScenePush: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const arrowDraw = interpolate(sec, [0.45, 1.5], [260, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pkt = (sec * 0.95) % 1;

  return (
    <NodeSceneFrame
      stepNum={5}
      color="#2DD4BF"
      glow="rgba(45, 212, 191, 0.55)"
      command="5. git push"
      subtitle="Kirim cadangan ke online"
      accent="cyan"
      beatPulse={beatPulse}
      nodeIcon={
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
          <path d="M12 19V6M6 12l6-6 6 6" stroke="#2DD4BF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
        {/* Local */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56 }}>💻</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: '#CBD5E1' }}>
            LAPTOP
          </div>
        </div>

        {/* Upward Curved Arrow */}
        <svg width="240" height="120" viewBox="0 0 240 120" fill="none">
          <path
            d="M20 96 Q120 10 214 34"
            stroke="#2DD4BF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="260"
            strokeDashoffset={arrowDraw}
            style={{ filter: 'drop-shadow(0 0 12px rgba(45,212,191,0.8))' }}
          />
          {sec >= 1.2 && (
            <>
              <path d="M200 20 L218 35 L196 44" stroke="#99F6E4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={20 + pkt * 192} cy={96 - Math.sin(pkt * Math.PI) * 58 - pkt * 62} r="9" fill="#99F6E4" />
            </>
          )}
        </svg>

        {/* Cloud */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56 }}>☁️</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: '#2DD4BF' }}>
            GitHub / GitLab
          </div>
        </div>
      </div>
    </NodeSceneFrame>
  );
};

/* ---------- SCENE 8 (36–41s): NODE 6 — git pull (BLUE-CYAN DOWNWARD ARROW) ---------- */
export const Git6ScenePull: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const arrowDraw = interpolate(sec, [0.45, 1.5], [260, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pkt = (sec * 0.95) % 1;
  const synced = sec >= 1.45;

  return (
    <NodeSceneFrame
      stepNum={6}
      color="#38BDF8"
      glow="rgba(56, 189, 248, 0.56)"
      command="6. git pull"
      subtitle="Ambil update terbaru dari online"
      accent="blue"
      beatPulse={beatPulse}
      nodeIcon={
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v13M6 12l6 6 6-6" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
        {/* Cloud */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56 }}>☁️</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: '#38BDF8' }}>
            TIM ONLINE
          </div>
        </div>

        {/* Downward Curved Arrow */}
        <svg width="240" height="120" viewBox="0 0 240 120" fill="none">
          <path
            d="M24 30 Q120 12 214 90"
            stroke="#38BDF8"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="260"
            strokeDashoffset={arrowDraw}
            style={{ filter: 'drop-shadow(0 0 12px rgba(56,189,248,0.8))' }}
          />
          {sec >= 1.2 && (
            <>
              <path d="M210 70 L218 93 L194 90" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={24 + pkt * 190} cy={30 + pkt * 60 - Math.sin(pkt * Math.PI) * 18} r="9" fill="#BAE6FD" />
            </>
          )}
        </svg>

        {/* Synced Laptop */}
        <div style={{ textAlign: 'center', transform: `scale(${synced ? 1.08 : 0.96})` }}>
          <div style={{ fontSize: 56, filter: synced ? 'drop-shadow(0 0 18px rgba(56,189,248,0.75))' : 'none' }}>💻</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 900, color: synced ? '#7DD3FC' : '#94A3B8' }}>
            {synced ? 'TERUPDATE ✓' : 'LAPTOP'}
          </div>
        </div>
      </div>
    </NodeSceneFrame>
  );
};

/* ---------- SCENE 9 (41–46s): CHEERFUL CELEBRATION ENDING ---------- */
export const Git6SceneEnd: React.FC<{ handle: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const zoomOut = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.85 },
  });
  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: { damping: 9, stiffness: 240, mass: 0.62 },
  });

  const summary = [
    { name: 'init', color: '#22D3EE' },
    { name: 'status', color: '#FACC15' },
    { name: 'add .', color: '#F59E0B' },
    { name: 'commit', color: '#10B981' },
    { name: 'push', color: '#2DD4BF' },
    { name: 'pull', color: '#38BDF8' },
  ];

  // Deterministic confetti spark burst + gentle continuous celebration twinkle
  const sparks = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const burst = interpolate(sec, [0.15, 1.15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const floatLoop = Math.sin(sec * 2.6 + i * 0.9) * 28;
    const dist = (260 + (i % 4) * 65) * burst + floatLoop;
    const colors = ['#22D3EE', '#FBBF24', '#10B981', '#F97316', '#4ADE80'];
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      rot: i * 25 + sec * (i % 2 === 0 ? 65 : -65),
      color: colors[i % colors.length],
      opacity:
        interpolate(sec, [0.1, 0.4], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }) *
        (0.5 + 0.5 * Math.sin(sec * 4.8 + i)),
    };
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Git6Backdrop accent="emerald" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '124px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
          transform: `scale(${interpolate(zoomOut, [0, 1], [1.18, 1])})`,
        }}
      >
        {/* All 6 Connected Nodes Overview */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
            maxWidth: 860,
          }}
        >
          {summary.map((s) => (
            <div
              key={s.name}
              style={{
                padding: '12px 24px',
                borderRadius: 999,
                backgroundColor: `${s.color}22`,
                border: `2px solid ${s.color}`,
                boxShadow: `0 0 22px ${s.color}44`,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 900,
                color: s.color,
              }}
            >
              git {s.name}
            </div>
          ))}
        </div>

        {/* Center Celebration Badge + Confetti Sparks */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {sparks.map((sp, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 14,
                height: 14,
                borderRadius: i % 2 === 0 ? 999 : 4,
                backgroundColor: sp.color,
                boxShadow: `0 0 14px ${sp.color}`,
                transform: `translate(${sp.x}px, ${sp.y}px) rotate(${sp.rot}deg)`,
                opacity: sp.opacity,
              }}
            />
          ))}

          <div
            style={{
              ...glassStyle('rgba(16, 185, 129, 0.7)', '0 0 64px rgba(16, 185, 129, 0.36)'),
              borderRadius: 38,
              padding: '44px 42px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 20,
              maxWidth: 840,
              transform: `scale(${interpolate(badgePop, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.025)})`,
            }}
          >
            <div
              style={{
                padding: '10px 30px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #10B981 0%, #34D399 55%, #FBBF24 100%)',
                color: '#052E16',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: '0.14em',
                boxShadow: '0 0 38px rgba(16, 185, 129, 0.55), 0 0 24px rgba(251, 191, 36, 0.35)',
                transform: `scale(${1 + Math.sin(sec * 5.2) * 0.045})`,
              }}
            >
              SELAMAT!
            </div>
            <div
              style={{
                width: 108,
                height: 108,
                borderRadius: 999,
                backgroundColor: '#10B981',
                boxShadow: '0 0 42px rgba(16, 185, 129, 0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="62" height="62" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  stroke="#052E16"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.15 }}>
              Kamu Resmi Paham <span style={{ color: '#4ADE80' }}>6 Perintah Git!</span>
            </div>
          </div>
        </div>

        {/* Save Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '18px 36px',
            borderRadius: 999,
            backgroundColor: '#10B981',
            color: '#052E16',
            fontSize: 28,
            fontWeight: 900,
            boxShadow: '0 0 38px rgba(16, 185, 129, 0.48)',
          }}
        >
          <span>Save biar makin jago! · {handle || '@waveno.ai'}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
