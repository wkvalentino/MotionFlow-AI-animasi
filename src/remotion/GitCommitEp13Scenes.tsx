import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const GIT_ORANGE = '#F05032';
const CORAL = '#FF6B6B';
const CYAN = '#38BDF8';
const EMERALD = '#10B981';
const SLATE_TEXT = '#E2E8F0';
const MUTED_TEXT = '#94A3B8';

const SAFE_PADDING: React.CSSProperties = {
  paddingTop: 150,
  paddingBottom: 425,
  paddingLeft: 80,
  paddingRight: 118,
};

const GLASS_CARD: React.CSSProperties = {
  background: 'rgba(13, 22, 38, 0.72)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  border: '1.5px solid rgba(255, 255, 255, 0.12)',
  boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
  borderRadius: 28,
};

const MONO: React.CSSProperties = {
  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
};

const DISPLAY: React.CSSProperties = {
  fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
};

const GitLogoMark: React.FC<{ size?: number; glowOpacity?: number }> = ({
  size = 136,
  glowOpacity = 0.5,
}) => (
  <div
    style={{
      width: size,
      height: size,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      filter: `drop-shadow(0 0 36px rgba(240, 80, 50, ${glowOpacity}))`,
    }}
  >
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <rect
        x="18"
        y="18"
        width="84"
        height="84"
        rx="16"
        transform="rotate(45 60 60)"
        fill={GIT_ORANGE}
      />
      {/* Branch stem */}
      <path
        d="M44 26 L61 43 V78"
        stroke="#09111E"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Branch fork */}
      <path
        d="M61 45 L77 61"
        stroke="#09111E"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      {/* Nodes */}
      <circle cx="61" cy="43" r="8.5" fill="#FFF7F5" />
      <circle cx="61" cy="78" r="8.5" fill="#FFF7F5" />
      <circle cx="77" cy="61" r="8.5" fill="#FFF7F5" />
    </svg>
  </div>
);

const BranchDotGridBackdrop: React.FC<{
  dimFactor?: number;
  fadeToBlack?: number;
  accentColor?: string;
  accentOpacity?: number;
}> = ({
  dimFactor = 0,
  fadeToBlack = 0,
  accentColor = CYAN,
  accentOpacity = 0.14,
}) => {
  const dotOpacity = interpolate(dimFactor, [0, 1], [0.22, 0.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgR = Math.round(interpolate(dimFactor, [0, 1], [10, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const bgG = Math.round(interpolate(dimFactor, [0, 1], [18, 6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const bgB = Math.round(interpolate(dimFactor, [0, 1], [32, 16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgb(${bgR}, ${bgG}, ${bgB})`,
        pointerEvents: 'none',
      }}
    >
      {/* Subtle radial glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 24%, ${accentColor}${Math.round(
            Math.max(0, Math.min(1, accentOpacity * (1 - dimFactor * 0.7))) * 255
          )
            .toString(16)
            .padStart(2, '0')}, transparent 58%)`,
        }}
      />
      {/* Fine dot-grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(rgba(148, 163, 184, ${dotOpacity}) 1.8px, transparent 1.8px)`,
          backgroundSize: '36px 36px',
        }}
      />
      {/* Subtle top vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 48%, transparent 45%, rgba(2, 6, 15, 0.65) 100%)',
        }}
      />
      {/* Pure fade-to-black curtain */}
      {fadeToBlack > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#000000',
            opacity: Math.max(0, Math.min(1, fadeToBlack)),
            zIndex: 100,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

const EpHeaderChip: React.FC<{
  indexText: string;
  labelText: string;
  accent: string;
}> = ({ indexText, labelText, accent }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 20px',
      borderRadius: 999,
      backgroundColor: 'rgba(15, 23, 42, 0.8)',
      border: `1.5px solid ${accent}66`,
      ...MONO,
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: '0.06em',
      color: accent,
    }}
  >
    <span
      style={{
        width: 11,
        height: 11,
        borderRadius: 999,
        backgroundColor: accent,
        boxShadow: `0 0 12px ${accent}`,
      }}
    />
    <span>{indexText}</span>
    <span style={{ opacity: 0.45 }}>·</span>
    <span style={{ color: '#F1F5F9' }}>{labelText}</span>
  </div>
);

const BranchNodeDot: React.FC<{
  color: string;
  size?: number;
  label?: string;
  pulse?: number;
}> = ({ color, size = 34, label, pulse = 0 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 999,
      backgroundColor: '#09111E',
      border: `5px solid ${color}`,
      boxShadow: `0 0 ${22 + pulse * 14}px ${color}aa, inset 0 0 8px ${color}55`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      zIndex: 5,
    }}
  >
    {label ? (
      <span
        style={{
          ...MONO,
          fontSize: 16,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        {label}
      </span>
    ) : (
      <div
        style={{
          width: size * 0.36,
          height: size * 0.36,
          borderRadius: 999,
          backgroundColor: color,
        }}
      />
    )}
  </div>
);

/* -------------------------------------------------------------------------- */
/* SCENE 1 (0-5s): PEMBUKA NORMAL                                             */
/* -------------------------------------------------------------------------- */
export const Ep13SceneHook: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.7 },
  });
  const lineGrow = interpolate(frame, [Math.round(0.28 * fps), Math.round(1.65 * fps)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleIn = spring({
    frame: Math.max(0, frame - Math.round(0.32 * fps)),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });
  const subIn = spring({
    frame: Math.max(0, frame - Math.round(1.05 * fps)),
    fps,
    config: { damping: 15, stiffness: 180, mass: 0.8 },
  });

  const nodes = [
    { num: '1', label: 'Pesan nggak jelas', color: CORAL, delay: 1.5 },
    { num: '2', label: 'Terlalu banyak perubahan', color: CORAL, delay: 1.9 },
    { num: '3', label: 'Lupa cek git status', color: CORAL, delay: 2.3 },
  ];

  return (
    <AbsoluteFill>
      <BranchDotGridBackdrop accentColor={GIT_ORANGE} accentOpacity={0.14 + beatPulse * 0.05} />
      <AbsoluteFill
        style={{
          ...SAFE_PADDING,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Orange Git logo at top of vertical branch line */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              transform: `scale(${0.45 + logoIn * 0.55})`,
              opacity: logoIn,
              zIndex: 6,
            }}
          >
            <GitLogoMark size={156} glowOpacity={0.55 + beatPulse * 0.2} />
          </div>

          {/* Stem dropping straight down */}
          <div
            style={{
              width: 6,
              height: 118 * lineGrow,
              borderRadius: 99,
              background: `linear-gradient(to bottom, ${GIT_ORANGE}, ${CYAN})`,
              boxShadow: `0 0 18px ${GIT_ORANGE}88`,
              marginTop: -6,
            }}
          />
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: CYAN,
              opacity: lineGrow > 0.7 ? 1 : 0,
              boxShadow: `0 0 20px ${CYAN}`,
              marginTop: -6,
            }}
          />
        </div>

        {/* Big clean title */}
        <div
          style={{
            marginTop: 42,
            textAlign: 'center',
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 32}px)`,
            maxWidth: 820,
          }}
        >
          <div
            style={{
              ...DISPLAY,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.09,
              letterSpacing: '-0.03em',
              color: '#F8FAFC',
            }}
          >
            3 Kesalahan Umum
          </div>
          <div
            style={{
              ...DISPLAY,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#F8FAFC',
              marginTop: 4,
            }}
          >
            Saat{' '}
            <span
              style={{
                color: GIT_ORANGE,
                textShadow: `0 0 36px ${GIT_ORANGE}66`,
              }}
            >
              Commit
            </span>
          </div>
        </div>

        {/* Subtitle pill */}
        <div
          style={{
            marginTop: 28,
            opacity: subIn,
            transform: `translateY(${(1 - subIn) * 18}px)`,
            ...MONO,
            fontSize: 27,
            color: MUTED_TEXT,
            backgroundColor: 'rgba(15, 25, 42, 0.72)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            borderRadius: 16,
            padding: '12px 24px',
          }}
        >
          <span style={{ color: CYAN }}>$</span> git commit -m{' '}
          <span style={{ color: '#FDE68A' }}>"..."</span>
        </div>

        {/* Preview branch roadmap */}
        <div
          style={{
            marginTop: 28,
            width: '100%',
            maxWidth: 740,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            position: 'relative',
          }}
        >
          {/* Vertical preview connector */}
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 26,
              bottom: 26,
              width: 4,
              background:
                'linear-gradient(to bottom, rgba(255,107,107,0.45), rgba(255,107,107,0.18))',
              opacity: lineGrow,
            }}
          />
          {nodes.map((node) => {
            const np = spring({
              frame: Math.max(0, frame - Math.round(node.delay * fps)),
              fps,
              config: { damping: 14, stiffness: 200, mass: 0.7 },
            });
            return (
              <div
                key={node.num}
                style={{
                  ...GLASS_CARD,
                  padding: '20px 26px',
                  borderRadius: 22,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  opacity: np,
                  transform: `translateX(${(1 - np) * 28}px)`,
                  borderColor: 'rgba(255, 107, 107, 0.22)',
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: node.color,
                    boxShadow: `0 0 14px ${node.color}AA`,
                    flexShrink: 0,
                    zIndex: 4,
                  }}
                />
                <span
                  style={{
                    ...DISPLAY,
                    fontSize: 30,
                    fontWeight: 600,
                    color: SLATE_TEXT,
                  }}
                >
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2 (5-13s): KESALAHAN 1 — PESAN COMMIT NGGAK JELAS                    */
/* -------------------------------------------------------------------------- */
export const Ep13SceneBadMessage: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;

  const isFixed = localSec >= 3.35;
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.75 },
  });
  const morphProgress = spring({
    frame: Math.max(0, frame - Math.round(3.35 * fps)),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.85 },
  });

  const activeColor = isFixed ? EMERALD : CORAL;
  const badLabels = [
    { text: '"fix"', sub: 'fix apa?', delay: 0.35 },
    { text: '"update"', sub: 'update bagian mana?', delay: 0.85 },
    { text: '"liat nanti"', sub: 'nanti kapan?', delay: 1.35 },
  ];

  const badFade = interpolate(morphProgress, [0, 0.55], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const goodIn = interpolate(morphProgress, [0.28, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <BranchDotGridBackdrop
        accentColor={activeColor}
        accentOpacity={0.14 + beatPulse * 0.04}
      />
      {/* Left vertical Git branch spine */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 0,
          bottom: 0,
          width: 6,
          background: `linear-gradient(to bottom, ${GIT_ORANGE}88, ${activeColor}, ${activeColor}66)`,
          boxShadow: `0 0 18px ${activeColor}55`,
        }}
      />

      <AbsoluteFill
        style={{
          paddingTop: 150,
          paddingBottom: 425,
          paddingLeft: 176,
          paddingRight: 108,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* Node 1 anchored to left branch */}
        <div
          style={{
            position: 'absolute',
            left: 93,
            top: 392,
            transform: `scale(${0.7 + enter * 0.3})`,
          }}
        >
          <BranchNodeDot
            color={activeColor}
            size={36}
            pulse={beatPulse}
          />
        </div>

        {/* Header */}
        <div
          style={{
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
            marginBottom: 42,
          }}
        >
          <div
            style={{
              ...DISPLAY,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#F8FAFC',
            }}
          >
            {isFixed ? 'Singkat, tapi pasti.' : 'Pesan Commit Nggak Jelas'}
          </div>
          <div
            style={{
              ...DISPLAY,
              fontSize: 29,
              fontWeight: 500,
              color: MUTED_TEXT,
              marginTop: 14,
              lineHeight: 1.4,
            }}
          >
            {isFixed
              ? 'Tim & dirimu di masa depan langsung paham.'
              : 'Dua minggu lagi kamu sendiri bakal bingung.'}
          </div>
        </div>

        {/* Morphing Card Stage */}
        <div style={{ position: 'relative', minHeight: 470 }}>
          {/* Bad card layer */}
          <div
            style={{
              ...GLASS_CARD,
              position: 'absolute',
              inset: 0,
              padding: '38px 34px',
              borderColor: 'rgba(255, 107, 107, 0.45)',
              background:
                'linear-gradient(155deg, rgba(48, 16, 24, 0.72), rgba(13, 22, 38, 0.84))',
              opacity: badFade * enter,
              transform: `scale(${1 - morphProgress * 0.08}) translateY(${
                -morphProgress * 24
              }px)`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  backgroundColor: 'rgba(255, 107, 107, 0.2)',
                  border: `1.5px solid ${CORAL}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  ...MONO,
                  color: CORAL,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                ✕
              </div>
              <span
                style={{
                  ...MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#FCA5A5',
                }}
              >
                Hindari commit seperti ini
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                marginTop: 28,
                marginBottom: 28,
              }}
            >
              {badLabels.map((item) => {
                const ip = spring({
                  frame: Math.max(0, frame - Math.round(item.delay * fps)),
                  fps,
                  config: { damping: 12, stiffness: 220, mass: 0.65 },
                });
                const wobble =
                  localSec > item.delay + 0.3 && localSec < 3.7
                    ? Math.sin((localSec - item.delay) * 9) * 3
                    : 0;
                return (
                  <div
                    key={item.text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '22px 26px',
                      borderRadius: 20,
                      backgroundColor: 'rgba(255, 107, 107, 0.12)',
                      border: '1.5px solid rgba(255, 107, 107, 0.36)',
                      opacity: ip,
                      transform: `translateX(${(1 - ip) * 30 + wobble}px)`,
                    }}
                  >
                    <span
                      style={{
                        ...MONO,
                        fontSize: 36,
                        fontWeight: 700,
                        color: '#FFE4E6',
                      }}
                    >
                      {item.text}
                    </span>
                    <span
                      style={{
                        ...DISPLAY,
                        fontSize: 23,
                        color: '#FCA5A5',
                        opacity: 0.85,
                      }}
                    >
                      {item.sub}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                ...MONO,
                fontSize: 22,
                color: '#FDA4AF',
                opacity: 0.8,
                textAlign: 'center',
              }}
            >
              $ git log --oneline → 40× "fix"
            </div>
          </div>

          {/* Good emerald card layer */}
          <div
            style={{
              ...GLASS_CARD,
              position: 'absolute',
              inset: 0,
              padding: '44px 36px',
              borderColor: 'rgba(16, 185, 129, 0.55)',
              background:
                'linear-gradient(155deg, rgba(6, 46, 36, 0.78), rgba(10, 22, 36, 0.88))',
              boxShadow:
                '0 28px 72px rgba(16, 185, 129, 0.18), inset 0 1px 0 rgba(52, 211, 153, 0.28)',
              opacity: goodIn,
              transform: `scale(${0.92 + goodIn * 0.08}) translateY(${
                (1 - goodIn) * 28
              }px)`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: 'rgba(16, 185, 129, 0.22)',
                  border: `1.5px solid ${EMERALD}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6EE7B7',
                  fontSize: 24,
                  fontWeight: 800,
                }}
              >
                ✓
              </div>
              <span
                style={{
                  ...MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#6EE7B7',
                }}
              >
                Pesan commit yang ideal
              </span>
            </div>

            <div
              style={{
                padding: '38px 30px',
                borderRadius: 24,
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                border: `2px solid ${EMERALD}88`,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  ...MONO,
                  fontSize: 20,
                  color: '#6EE7B7',
                  marginBottom: 14,
                  letterSpacing: '0.08em',
                }}
              >
                PESAN COMMIT
              </div>
              <div
                style={{
                  ...DISPLAY,
                  fontSize: 48,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                }}
              >
                Perbaiki halaman login
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(4, 10, 20, 0.85)',
                border: '1px solid rgba(52, 211, 153, 0.3)',
                borderRadius: 18,
                padding: '20px 24px',
                ...MONO,
                fontSize: 24,
                color: '#E2E8F0',
                lineHeight: 1.45,
              }}
            >
              <span style={{ color: EMERALD }}>$</span> git commit -m{' '}
              <span style={{ color: '#6EE7B7' }}>"Perbaiki halaman login"</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3 (13-21s): KESALAHAN 2 — MENUMPUK PERUBAHAN                         */
/* -------------------------------------------------------------------------- */
export const Ep13SceneBigCommit: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;

  const isSplit = localSec >= 3.55;
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.75 },
  });
  const blockDrop = spring({
    frame: Math.max(0, frame - Math.round(0.3 * fps)),
    fps,
    config: { damping: 10, stiffness: 145, mass: 1.15 },
  });
  const splitSpring = spring({
    frame: Math.max(0, frame - Math.round(3.55 * fps)),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.75 },
  });

  // Real SVG vertical branch deflection when the giant box presses down!
  const bendStrength = (1 - splitSpring) * blockDrop;
  const curveOut = bendStrength * 74;
  const branchStrokeColor = isSplit ? EMERALD : CORAL;

  const smallCommits = [
    { name: 'Header', cmd: 'git commit -m "rapikan header"', files: 'header.tsx', delay: 3.6 },
    { name: 'Form', cmd: 'git commit -m "validasi form"', files: 'login-form.tsx', delay: 4.05 },
    { name: 'API', cmd: 'git commit -m "integrasi API"', files: 'auth-api.ts', delay: 4.5 },
  ];

  const fileChips = ['header.tsx', 'form.tsx', 'api.ts', 'style.css', 'db.ts', '+20'];

  return (
    <AbsoluteFill>
      <BranchDotGridBackdrop
        accentColor={branchStrokeColor}
        accentOpacity={0.14 + beatPulse * 0.04}
      />

      {/* Dynamic bending SVG vertical branch line */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter id="ep13-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d={`M 121 0 L 121 560 Q ${121 + curveOut} 930 121 1310 L 121 1920`}
          fill="none"
          stroke={branchStrokeColor}
          strokeWidth="6"
          filter="url(#ep13-glow)"
          strokeLinecap="round"
        />
      </svg>

      {/* Node 2 */}
      <div
        style={{
          position: 'absolute',
          left: 93,
          top: 392,
          transform: `scale(${0.7 + enter * 0.3})`,
        }}
      >
        <BranchNodeDot
          color={branchStrokeColor}
          size={36}
          pulse={beatPulse}
        />
      </div>

      <AbsoluteFill
        style={{
          paddingTop: 150,
          paddingBottom: 425,
          paddingLeft: 176,
          paddingRight: 108,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* Header */}
        <div
          style={{
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
            marginBottom: 42,
          }}
        >
          <div
            style={{
              ...DISPLAY,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#F8FAFC',
            }}
          >
            {isSplit ? 'Pecah jadi kecil & rapi.' : 'Menumpuk Perubahan'}
          </div>
          <div
            style={{
              ...DISPLAY,
              fontSize: 29,
              fontWeight: 500,
              color: MUTED_TEXT,
              marginTop: 14,
              lineHeight: 1.4,
            }}
          >
            {isSplit
              ? 'Satu commit, satu tujuan — gampang diperbaiki.'
              : 'Satu error bikin semua fitur ikut rollback.'}
          </div>
        </div>

        {/* Stage */}
        <div style={{ position: 'relative', minHeight: 500 }}>
          {/* Giant crushing block */}
          <div
            style={{
              ...GLASS_CARD,
              position: 'absolute',
              inset: '20px 0 auto 0',
              padding: '44px 36px',
              borderColor: 'rgba(255, 107, 107, 0.65)',
              borderWidth: 2.5,
              background:
                'linear-gradient(145deg, rgba(84, 24, 34, 0.85), rgba(22, 16, 28, 0.92))',
              boxShadow:
                '0 32px 84px rgba(255, 107, 107, 0.28), inset 0 1px 0 rgba(255,150,150,0.3)',
              opacity: (1 - splitSpring) * blockDrop,
              transform: `translateY(${(1 - blockDrop) * -120 + (splitSpring > 0 ? 18 * splitSpring : 0)}px) scale(${
                1 - splitSpring * 0.16
              })`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  ...MONO,
                  fontSize: 21,
                  fontWeight: 700,
                  color: '#FCA5A5',
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,107,107,0.18)',
                  border: '1px solid rgba(255,107,107,0.4)',
                }}
              >
                ⚠ OVERLOAD COMMIT
              </span>
              <span style={{ ...MONO, fontSize: 22, color: '#FECACA' }}>
                +1,842 / -690
              </span>
            </div>

            <div
              style={{
                ...DISPLAY,
                fontSize: 64,
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.08,
                textAlign: 'center',
                marginTop: 18,
                marginBottom: 14,
              }}
            >
              25 Perubahan
            </div>
            <div
              style={{
                ...DISPLAY,
                fontSize: 42,
                fontWeight: 700,
                color: CORAL,
                textAlign: 'center',
                marginBottom: 34,
              }}
            >
              Sekaligus
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                justifyContent: 'center',
              }}
            >
              {fileChips.map((chip) => (
                <div
                  key={chip}
                  style={{
                    ...MONO,
                    fontSize: 21,
                    padding: '9px 16px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 107, 107, 0.35)',
                    color: '#FFE4E6',
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>
          </div>

          {/* 3 Clean Split Emerald Commits */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              paddingTop: 12,
              pointerEvents: 'none',
            }}
          >
            {smallCommits.map((item) => {
              const sp = spring({
                frame: Math.max(0, frame - Math.round(item.delay * fps)),
                fps,
                config: { damping: 13, stiffness: 200, mass: 0.7 },
              });
              return (
                <div
                  key={item.name}
                  style={{
                    ...GLASS_CARD,
                    position: 'relative',
                    padding: '28px 30px',
                    borderColor: 'rgba(16, 185, 129, 0.5)',
                    background:
                      'linear-gradient(155deg, rgba(6, 42, 34, 0.8), rgba(10, 22, 36, 0.86))',
                    opacity: sp,
                    transform: `translateX(${(1 - sp) * 42}px) scale(${
                      0.9 + sp * 0.1
                    })`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                  }}
                >
                  {/* Little branch connector line left to main spine */}
                  <div
                    style={{
                      position: 'absolute',
                      left: -55,
                      top: '50%',
                      width: 55,
                      height: 4,
                      backgroundColor: EMERALD,
                      boxShadow: `0 0 12px ${EMERALD}`,
                      transform: 'translateY(-50%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: -68,
                      top: '50%',
                      width: 28,
                      height: 28,
                      borderRadius: 999,
                      backgroundColor: EMERALD,
                      border: '4px solid #09111E',
                      boxShadow: `0 0 18px ${EMERALD}`,
                      transform: 'translateY(-50%)',
                    }}
                  />
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 18,
                      backgroundColor: 'rgba(16, 185, 129, 0.18)',
                      border: `1.5px solid ${EMERALD}`,
                      color: '#6EE7B7',
                      ...MONO,
                      fontSize: 28,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          ...DISPLAY,
                          fontSize: 38,
                          fontWeight: 800,
                          color: '#FFFFFF',
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        style={{
                          ...MONO,
                          fontSize: 20,
                          color: '#6EE7B7',
                          backgroundColor: 'rgba(16, 185, 129, 0.14)',
                          padding: '5px 12px',
                          borderRadius: 10,
                        }}
                      >
                        {item.files}
                      </span>
                    </div>
                    <div
                      style={{
                        ...MONO,
                        fontSize: 22,
                        color: '#A7F3D0',
                        marginTop: 8,
                        opacity: 0.9,
                      }}
                    >
                      $ {item.cmd}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4 (21-28s): KESALAHAN 3 — LUPA CEK FILE (GIT STATUS SCANNER)         */
/* -------------------------------------------------------------------------- */
export const Ep13SceneForgetStatus: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.75 },
  });

  // Sneaky files slide into staging box at 0.35-1.5s
  const sneakNote = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: { damping: 13, stiffness: 180, mass: 0.7 },
  });
  const sneakEnv = spring({
    frame: Math.max(0, frame - Math.round(0.95 * fps)),
    fps,
    config: { damping: 13, stiffness: 180, mass: 0.7 },
  });

  // Magnifying glass "git status" enters at 2.45s and sweeps down scanning files
  const scanActive = localSec >= 2.4;
  const scanProgress = interpolate(localSec, [2.4, 5.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ejectNote = spring({
    frame: Math.max(0, frame - Math.round(3.3 * fps)),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.75 },
  });
  const ejectEnv = spring({
    frame: Math.max(0, frame - Math.round(4.05 * fps)),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.75 },
  });
  const allClean = localSec >= 4.9;
  const accent = allClean ? EMERALD : CORAL;

  const lensY = interpolate(scanProgress, [0, 0.5, 1], [38, 175, 315], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lensOpacity = scanActive
    ? interpolate(localSec, [2.4, 2.75, 5.4, 6.0], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const exitDissolve = interpolate(localSec, [6.5, 7.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const easedExit = exitDissolve * exitDissolve * (3 - 2 * exitDissolve);

  return (
    <AbsoluteFill>
      <BranchDotGridBackdrop
        accentColor={accent}
        accentOpacity={0.14 + beatPulse * 0.04}
      />

      {/* Left vertical Git branch spine */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 0,
          bottom: 0,
          width: 6,
          background: `linear-gradient(to bottom, ${EMERALD}88, ${accent}, ${CYAN}44)`,
          boxShadow: `0 0 18px ${accent}55`,
        }}
      />

      {/* Node 3 */}
      <div
        style={{
          position: 'absolute',
          left: 93,
          top: 392,
          transform: `scale(${0.7 + enter * 0.3})`,
        }}
      >
        <BranchNodeDot
          color={accent}
          size={36}
          pulse={beatPulse}
        />
      </div>

      <AbsoluteFill
        style={{
          paddingTop: 150,
          paddingBottom: 425,
          paddingLeft: 176,
          paddingRight: 108,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* Header */}
        <div
          style={{
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              ...DISPLAY,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#F8FAFC',
            }}
          >
            {allClean ? 'Cek dulu pakai git status.' : 'Lupa Cek File'}
          </div>
          <div
            style={{
              ...DISPLAY,
              fontSize: 29,
              fontWeight: 500,
              color: MUTED_TEXT,
              marginTop: 14,
              lineHeight: 1.4,
            }}
          >
            {allClean
              ? 'File rahasia & sampah aman dikeluarkan.'
              : 'File rahasia bisa ikut tersimpan tanpa sadar.'}
          </div>
        </div>

        {/* Staging Box */}
        <div
          style={{
            ...GLASS_CARD,
            position: 'relative',
            padding: '32px 30px 36px',
            borderColor: allClean
              ? 'rgba(16, 185, 129, 0.55)'
              : 'rgba(255, 107, 107, 0.4)',
            overflow: 'visible',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}
          >
            <span
              style={{
                ...MONO,
                fontSize: 22,
                fontWeight: 700,
                color: CYAN,
              }}
            >
              KOTAK SIMPAN · STAGING
            </span>
            <span
              style={{
                ...MONO,
                fontSize: 19,
                fontWeight: 700,
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: allClean
                  ? 'rgba(16, 185, 129, 0.18)'
                  : 'rgba(255, 107, 107, 0.18)',
                color: allClean ? '#6EE7B7' : '#FCA5A5',
                border: `1px solid ${allClean ? EMERALD : CORAL}66`,
              }}
            >
              {allClean ? 'AMAN ✓' : 'ADA FILE ASING'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              position: 'relative',
            }}
          >
            {/* Good file */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '22px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                border: '1.5px solid rgba(16, 185, 129, 0.4)',
              }}
            >
              <span
                style={{
                  ...MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: '#ECFDF5',
                }}
              >
                index.tsx
              </span>
              <span
                style={{
                  ...MONO,
                  fontSize: 20,
                  color: '#6EE7B7',
                  fontWeight: 600,
                }}
              >
                ✓ aman
              </span>
            </div>

            {/* Sneaky file 1: catatan_lama.txt */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '22px 24px',
                borderRadius: 18,
                backgroundColor:
                  ejectNote > 0.2
                    ? 'rgba(15, 23, 42, 0.5)'
                    : 'rgba(255, 107, 107, 0.14)',
                border:
                  ejectNote > 0.2
                    ? '1.5px dashed rgba(148, 163, 184, 0.45)'
                    : '1.5px solid rgba(255, 107, 107, 0.55)',
                opacity: sneakNote * interpolate(ejectNote, [0, 1], [1, 0.28]),
                transform: `translateX(${
                  (1 - sneakNote) * -36 + ejectNote * 160
                }px) scale(${1 - ejectNote * 0.08})`,
              }}
            >
              <span
                style={{
                  ...MONO,
                  fontSize: 28,
                  fontWeight: 700,
                  color: ejectNote > 0.2 ? '#94A3B8' : '#FFE4E6',
                  textDecoration: ejectNote > 0.35 ? 'line-through' : 'none',
                }}
              >
                catatan_lama.txt
              </span>
              <span
                style={{
                  ...MONO,
                  fontSize: 19,
                  color: ejectNote > 0.2 ? '#94A3B8' : '#FCA5A5',
                  fontWeight: 600,
                }}
              >
                {ejectNote > 0.2 ? 'dikeluarkan' : '⚠ sampah'}
              </span>
            </div>

            {/* Sneaky file 2: .env */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '22px 24px',
                borderRadius: 18,
                backgroundColor:
                  ejectEnv > 0.2
                    ? 'rgba(15, 23, 42, 0.5)'
                    : 'rgba(255, 107, 107, 0.16)',
                border:
                  ejectEnv > 0.2
                    ? '1.5px dashed rgba(148, 163, 184, 0.45)'
                    : '1.5px solid rgba(255, 107, 107, 0.65)',
                opacity: sneakEnv * interpolate(ejectEnv, [0, 1], [1, 0.28]),
                transform: `translateX(${
                  (1 - sneakEnv) * -36 + ejectEnv * 160
                }px) scale(${1 - ejectEnv * 0.08})`,
              }}
            >
              <span
                style={{
                  ...MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: ejectEnv > 0.2 ? '#94A3B8' : '#FFE4E6',
                  textDecoration: ejectEnv > 0.35 ? 'line-through' : 'none',
                }}
              >
                .env
              </span>
              <span
                style={{
                  ...MONO,
                  fontSize: 19,
                  color: ejectEnv > 0.2 ? '#94A3B8' : '#FCA5A5',
                  fontWeight: 600,
                }}
              >
                {ejectEnv > 0.2 ? 'dikeluarkan' : '🔒 rahasia'}
              </span>
            </div>

            {/* Emerald scan line */}
            {lensOpacity > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: -12,
                  right: -12,
                  top: lensY - 12,
                  height: 4,
                  background: `linear-gradient(to right, transparent, ${EMERALD}, transparent)`,
                  boxShadow: `0 0 22px ${EMERALD}`,
                  opacity: lensOpacity,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Emerald Magnifying Glass "git status" */}
            {lensOpacity > 0 && (
              <div
                style={{
                  position: 'absolute',
                  right: 26,
                  top: lensY - 62,
                  opacity: lensOpacity,
                  transform: 'translateY(-10%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  pointerEvents: 'none',
                  zIndex: 12,
                }}
              >
                <div
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 999,
                    border: `6px solid ${EMERALD}`,
                    backgroundColor: 'rgba(16, 185, 129, 0.16)',
                    boxShadow: `0 0 36px ${EMERALD}aa`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  <span
                    style={{
                      ...MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      color: '#ECFDF5',
                      textAlign: 'center',
                      lineHeight: 1.15,
                    }}
                  >
                    git
                    <br />
                    status
                  </span>
                </div>
                <div
                  style={{
                    width: 12,
                    height: 46,
                    borderRadius: 99,
                    backgroundColor: EMERALD,
                    transform: 'rotate(-36deg) translate(32px, -6px)',
                    boxShadow: `0 0 18px ${EMERALD}88`,
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom terminal callout */}
        <div
          style={{
            marginTop: 34,
            backgroundColor: 'rgba(4, 10, 20, 0.85)',
            border: `1.5px solid ${allClean ? EMERALD : CYAN}44`,
            borderRadius: 18,
            padding: '20px 26px',
            ...MONO,
            fontSize: 25,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span>
            <span style={{ color: EMERALD }}>$</span>{' '}
            <span style={{ color: '#F8FAFC' }}>git status</span>
          </span>
          <span style={{ fontSize: 20, color: allClean ? '#6EE7B7' : MUTED_TEXT }}>
            {allClean ? '2 file dicegah' : 'cek sebelum commit!'}
          </span>
        </div>
      </AbsoluteFill>

      {/* Smooth midnight dissolve bridge into Plot Twist (27.0s) */}
      {easedExit > 0.001 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 42%, rgba(12, 22, 46, 0.96) 0%, #040814 100%)',
            opacity: easedExit,
            pointerEvents: 'none',
            zIndex: 20,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

type TypingCue = {
  start: number;
  end: number;
  holdUntil: number;
  text: string;
};

const TWIST_TYPING_CUES: TypingCue[] = [
  {
    start: 0.8,
    end: 2.75,
    holdUntil: 3.05,
    text: 'Sama kayak hubunganmu yang kemarin, kan?',
  },
  {
    start: 3.08,
    end: 6.75,
    holdUntil: 7.25,
    text: 'Sudah kasih pesan commit yang jelas,',
  },
  {
    start: 7.3,
    end: 9.0,
    holdUntil: 9.3,
    text: 'sudah commit tiap hari,',
  },
  {
    start: 9.35,
    end: 10.95,
    holdUntil: 11.2,
    text: 'bahkan sudah siap commit selamanya…',
  },
  {
    start: 11.25,
    end: 13.85,
    holdUntil: 14.65,
    text: 'tapi ternyata dia malah pindah ke branch orang lain.',
  },
];

const OUTRO_TYPING_CUES: TypingCue[] = [
  {
    start: 0.05,
    end: 2.55,
    holdUntil: 3.25,
    text: 'Kalau di Git… kamu masih bisa revert.',
  },
  {
    start: 3.38,
    end: 6.1,
    holdUntil: 6.95,
    text: 'Kalau di hati… nggak ada tombol kembali.',
  },
  {
    start: 7.05,
    end: 9.25,
    holdUntil: 9.75,
    text: 'Paling mentok ya cuma bisa…',
  },
  {
    start: 9.85,
    end: 12.45,
    holdUntil: 14.8,
    text: 'git commit… ikhlas.',
  },
];

const TypingSubtitle: React.FC<{
  cues: TypingCue[];
  localSec: number;
  fontSize?: number;
}> = ({ cues, localSec, fontSize = 31 }) => {
  const active = cues.find((c) => localSec >= c.start && localSec <= c.holdUntil);
  if (!active) return null;

  const progress = interpolate(localSec, [active.start, active.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeIn = interpolate(localSec, [active.start, active.start + 0.18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    localSec,
    [active.holdUntil - 0.25, active.holdUntil],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const shownChars = Math.max(1, Math.round(active.text.length * progress));
  const typed = active.text.slice(0, shownChars);
  const cursorOn = Math.floor(localSec * 3.1) % 2 === 0;

  return (
    <div
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 880,
        padding: '16px 28px',
        borderRadius: 18,
        backgroundColor: 'rgba(6, 12, 26, 0.7)',
        border: '1px solid rgba(147, 197, 253, 0.24)',
        boxShadow: '0 14px 40px rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        textAlign: 'center',
      }}
    >
      <span
        style={{
          ...MONO,
          fontSize,
          fontWeight: 500,
          lineHeight: 1.4,
          letterSpacing: '0.01em',
          color: '#F1F5F9',
        }}
      >
        {typed}
        <span
          style={{
            display: 'inline-block',
            width: 3,
            height: fontSize * 0.95,
            marginLeft: 6,
            verticalAlign: 'middle',
            backgroundColor: '#93C5FD',
            opacity: cursorOn ? 0.95 : 0.12,
            borderRadius: 2,
          }}
        />
      </span>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5 (27-41.8s): PLOT TWIST GALAU — BRANCH TERPISAH                     */
/* -------------------------------------------------------------------------- */
export const Ep13ScenePlotTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;

  // Screen slowly dims into midnight melancholy blue
  const dimFactor = interpolate(localSec, [0, 1.8], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 0.0 - 0.8s: calm silence, then branches slowly diverge across 14.8s scene
  const diverge = interpolate(localSec, [0.85, 10.6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const easedDiverge = 1 - Math.pow(1 - diverge, 2.0);

  // Subtle fade-away of "dia" branch
  const diaOpacity = interpolate(localSec, [0.85, 2.5, 10.5, 14.5], [0, 0.78, 0.42, 0.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textIn = interpolate(localSec, [2.4, 4.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subTextIn = interpolate(localSec, [9.5, 11.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Geometry for diverging SVG branches
  const splitY = 980;
  const diaEndX = 510 + easedDiverge * 290;
  const diaEndY = splitY - easedDiverge * 470;
  const kamuGlow = 0.55 + Math.sin(localSec * 2.1) * 0.14;

  // Tiny drifting melancholic dust particles (deterministic)
  const particles = Array.from({ length: 14 }, (_, i) => {
    const px = 140 + ((i * 197) % 800);
    const py = 260 + ((i * 311) % 1200) - localSec * (6 + (i % 4) * 2.2);
    const wrappedY = ((py % 1300) + 1300) % 1300 + 220;
    const pop = 0.08 + (i % 3) * 0.05;
    return { x: px, y: wrappedY, r: 2 + (i % 3) * 1.1, o: pop };
  });

  // Smooth entry dissolve out of Scene 4 & gentle exit into Scene 6
  const entryRaw = interpolate(localSec, [0, 1.35], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryVeil = entryRaw * entryRaw * (3 - 2 * entryRaw);
  const exitRaw = interpolate(localSec, [13.85, 14.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitVeil = exitRaw * exitRaw * (3 - 2 * exitRaw);
  const stemScale = interpolate(localSec, [0, 1.4], [0.96, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <BranchDotGridBackdrop
        dimFactor={dimFactor}
        accentColor="#3B82F6"
        accentOpacity={0.14}
      />

      <AbsoluteFill style={{ transform: `scale(${stemScale})` }}>

      {/* Ambient drifting particles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {particles.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill="#93C5FD"
            opacity={p.o * dimFactor}
          />
        ))}

        {/* Shared past stem rising from bottom */}
        <line
          x1="510"
          y1="1420"
          x2="510"
          y2={splitY}
          stroke="rgba(100, 116, 139, 0.45)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Old shared commit dots */}
        {[1340, 1215, 1095].map((y, idx) => (
          <circle
            key={y}
            cx="510"
            cy={y}
            r="7"
            fill="#0A1224"
            stroke={`rgba(148, 163, 184, ${0.42 - idx * 0.04})`}
            strokeWidth="3"
          />
        ))}

        {/* Straight muted blue branch: "kamu" */}
        <line
          x1="510"
          y1={splitY}
          x2="510"
          y2={470}
          stroke={`rgba(96, 165, 250, ${kamuGlow * 0.72})`}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle
          cx="510"
          cy="470"
          r="13"
          fill="#060D1E"
          stroke={`rgba(147, 197, 253, ${kamuGlow})`}
          strokeWidth="4"
        />
        {/* Subtle halo ring on "kamu" */}
        <circle
          cx="510"
          cy="470"
          r={24 + Math.sin(localSec * 2.2) * 5}
          fill="none"
          stroke="rgba(96, 165, 250, 0.18)"
          strokeWidth="2"
        />

        {/* Thin fading diverging branch: "dia" */}
        {diaOpacity > 0.01 && (
          <g opacity={diaOpacity}>
            <path
              d={`M 510 ${splitY} C 510 ${splitY - 170}, ${
                510 + easedDiverge * 120
              } ${splitY - 260}, ${diaEndX} ${diaEndY}`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="3"
              strokeDasharray="10 10"
              strokeLinecap="round"
            />
            <circle
              cx={diaEndX}
              cy={diaEndY}
              r="9"
              fill="#060D1E"
              stroke="#CBD5E1"
              strokeWidth="2.5"
            />
          </g>
        )}

        {/* Fork origin dot */}
        <circle
          cx="510"
          cy={splitY}
          r="11"
          fill="#0B1325"
          stroke="#93C5FD"
          strokeWidth="3.5"
        />
      </svg>

      {/* Branch label: "kamu" */}
      <div
        style={{
          position: 'absolute',
          left: 332,
          top: 446,
          width: 152,
          textAlign: 'right',
          ...MONO,
          fontSize: 29,
          fontWeight: 500,
          color: 'rgba(191, 219, 254, 0.78)',
          letterSpacing: '0.04em',
        }}
      >
        kamu
      </div>

      {/* Branch label: "dia" drifting away */}
      <div
        style={{
          position: 'absolute',
          left: Math.min(815, diaEndX - 24),
          top: diaEndY - 56,
          ...MONO,
          fontSize: 28,
          fontWeight: 400,
          color: 'rgba(203, 213, 225, 0.72)',
          opacity: diaOpacity,
          letterSpacing: '0.05em',
        }}
      >
        dia
      </div>

      {/* Quiet title + synced typing subtitle cleanly above the mascot */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 392,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            ...DISPLAY,
            fontSize: 40,
            fontWeight: 300,
            letterSpacing: '0.01em',
            color: 'rgba(241, 245, 249, 0.88)',
            lineHeight: 1.3,
            textShadow: '0 4px 28px rgba(0, 0, 0, 0.75)',
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 14}px)`,
          }}
        >
          Sudah commit… tapi tetap pergi.
        </div>
        <TypingSubtitle cues={TWIST_TYPING_CUES} localSec={localSec} fontSize={30} />
      </div>
      </AbsoluteFill>

      {/* Smooth midnight dissolve veil on entry & exit */}
      {Math.max(entryVeil, exitVeil) > 0.001 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#040814',
            opacity: Math.max(entryVeil, exitVeil),
            pointerEvents: 'none',
            zIndex: 25,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 6 (41.8-65.0s): PENUTUP GALAU & FADE OUT PANJANG                     */
/* -------------------------------------------------------------------------- */
export const Ep13SceneOutroIkhlas: React.FC<{ ctaHandle?: string }> = ({
  ctaHandle = '@waveno.ai',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;

  const fullCommand = 'git commit -m "ikhlas"';
  const charCount = Math.floor(
    interpolate(localSec, [8.5, 12.25], [0, fullCommand.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedText = fullCommand.slice(0, charCount);

  // Weak blinking final commit dot
  const weakBlink =
    localSec < 12.6
      ? 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(localSec * 3.1))
      : 0.25;

  // Terminal cursor blink
  const cursorVisible = Math.floor(localSec * 2.2) % 2 === 0;

  // Soft hint below appears gently as narrator says "nggak ada tombol kembali"
  const hintIn = interpolate(localSec, [4.2, 5.4], [0, 0.68], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth fade-in from Scene 5 midnight veil
  const entryRaw = interpolate(localSec, [0, 0.95], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryVeil = entryRaw * entryRaw * (3 - 2 * entryRaw);

  // Terminal & caption gracefully lift out at 15.0 -> 16.3s to make way for mascot + Save/Follow finale
  const terminalOutRaw = interpolate(localSec, [15.0, 16.3], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const terminalOut = terminalOutRaw * terminalOutRaw * (3 - 2 * terminalOutRaw);

  // Warm atmospheric outro spotlight & Save/Follow CTA entrance
  const outroHalo = interpolate(localSec, [15.2, 17.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headlineSpring = spring({
    frame: Math.max(0, frame - Math.round(16.0 * fps)),
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.85 },
  });
  const saveSpring = spring({
    frame: Math.max(0, frame - Math.round(16.45 * fps)),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.78 },
  });
  const followSpring = spring({
    frame: Math.max(0, frame - Math.round(16.85 * fps)),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.78 },
  });
  const handleIn = interpolate(localSec, [17.1, 17.9], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Micro-animation: bookmark gently activates at ~17.7s, subtle pulse breathes afterward
  const bookmarkFill = interpolate(localSec, [17.6, 18.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaPulse = localSec > 17.5 ? 0.5 + 0.5 * Math.sin((localSec - 17.5) * 2.8) : 0;

  // Ambient floating particles keep the canvas alive through the chorus tail
  const particles = Array.from({ length: 18 }, (_, i) => {
    const px = 90 + ((i * 211) % 900);
    const py = 200 + ((i * 293) % 1500) - localSec * (10 + (i % 4) * 3.5);
    const wrappedY = ((py % 1520) + 1520) % 1520 + 180;
    const o = 0.08 + (i % 3) * 0.06;
    return { x: px, y: wrappedY, r: 2 + (i % 3) * 1.2, o };
  });

  // Keep the animated character + Save/Follow finale brightly visible until the last frame
  return (
    <AbsoluteFill>
      <BranchDotGridBackdrop
        dimFactor={interpolate(outroHalo, [0, 1], [1, 0.45], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
        fadeToBlack={0}
        accentColor="#3B82F6"
        accentOpacity={0.14 + outroHalo * 0.1}
      />

      {/* Ambient drifting particles & soft spotlight halo behind centered mascot */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.35 + outroHalo * 0.65,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 720,
            width: 760,
            height: 760,
            transform: `translate(-50%, -50%) scale(${0.88 + ctaPulse * 0.08})`,
            borderRadius: 999,
            background:
              'radial-gradient(circle, rgba(96, 165, 250, 0.24) 0%, rgba(56, 189, 248, 0.08) 42%, rgba(4, 8, 20, 0) 72%)',
          }}
        />
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          {particles.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.r}
              fill={i % 3 === 0 ? '#FDE68A' : '#93C5FD'}
              opacity={p.o * (0.5 + outroHalo * 0.5)}
            />
          ))}
        </svg>
      </div>

      {/* Phase 1: Minimal glass terminal row + quiet caption (0 -> 16.3s) */}
      {terminalOut > 0.005 && (
        <AbsoluteFill
          style={{
            ...SAFE_PADDING,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 44,
            opacity: terminalOut,
            transform: `translateY(${(1 - terminalOut) * -28}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '32px 38px',
              borderRadius: 24,
              backgroundColor: 'rgba(10, 16, 30, 0.65)',
              border: '1px solid rgba(148, 163, 184, 0.16)',
              boxShadow: '0 24px 70px rgba(0, 0, 0, 0.55)',
              maxWidth: 840,
              width: '100%',
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                backgroundColor: `rgba(147, 197, 253, ${weakBlink})`,
                boxShadow: `0 0 18px rgba(96, 165, 250, ${weakBlink * 0.85})`,
                flexShrink: 0,
              }}
            />

            <div
              style={{
                ...MONO,
                fontSize: 34,
                fontWeight: 500,
                color: 'rgba(241, 245, 249, 0.92)',
                letterSpacing: '0.01em',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span style={{ color: 'rgba(96, 165, 250, 0.6)', marginRight: 16 }}>
                $
              </span>
              <span>{typedText}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: 16,
                  height: 36,
                  backgroundColor: 'rgba(226, 232, 240, 0.82)',
                  marginLeft: 6,
                  opacity: cursorVisible ? 0.9 : 0.08,
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          <div style={{ minHeight: 82, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TypingSubtitle cues={OUTRO_TYPING_CUES} localSec={localSec} fontSize={29} />
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: Character spotlight finale with animated Save & Follow cards (16.0 -> 23.2s) */}
      {localSec >= 15.8 && (
        <div
          style={{
            position: 'absolute',
            left: 84,
            right: 84,
            top: 1185,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              ...DISPLAY,
              fontSize: 38,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              color: '#F1F5F9',
              textAlign: 'center',
              opacity: headlineSpring,
              transform: `translateY(${(1 - headlineSpring) * 18}px)`,
              textShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
            }}
          >
            Kalau relate… jangan lupa
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 26,
              width: '100%',
            }}
          >
            {/* Animated Save card */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '24px 40px',
                borderRadius: 24,
                background:
                  bookmarkFill > 0.2
                    ? `rgba(250, 204, 21, ${0.14 + bookmarkFill * 0.1})`
                    : 'rgba(15, 23, 42, 0.78)',
                border: `2px solid ${
                  bookmarkFill > 0.2
                    ? `rgba(250, 204, 21, ${0.45 + ctaPulse * 0.35})`
                    : 'rgba(148, 163, 184, 0.26)'
                }`,
                boxShadow:
                  bookmarkFill > 0.2
                    ? `0 16px 46px rgba(250, 204, 21, ${0.16 + ctaPulse * 0.12})`
                    : '0 16px 40px rgba(0, 0, 0, 0.45)',
                opacity: saveSpring,
                transform: `translateY(${(1 - saveSpring) * 24}px) scale(${
                  0.92 + saveSpring * 0.08 + ctaPulse * 0.025
                })`,
              }}
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill={bookmarkFill > 0.5 ? '#FACC15' : 'none'}
                stroke={bookmarkFill > 0.2 ? '#FACC15' : '#E2E8F0'}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              <span
                style={{
                  ...DISPLAY,
                  fontSize: 32,
                  fontWeight: 700,
                  color: bookmarkFill > 0.2 ? '#FEF08A' : '#F8FAFC',
                  letterSpacing: '0.01em',
                }}
              >
                Save
              </span>
            </div>

            {/* Animated Follow card */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '24px 40px',
                borderRadius: 24,
                background: 'rgba(56, 189, 248, 0.16)',
                border: `2px solid rgba(56, 189, 248, ${0.48 + ctaPulse * 0.35})`,
                boxShadow: `0 16px 46px rgba(56, 189, 248, ${0.18 + ctaPulse * 0.14})`,
                opacity: followSpring,
                transform: `translateY(${(1 - followSpring) * 24}px) scale(${
                  0.92 + followSpring * 0.08 + (1 - ctaPulse) * 0.025
                })`,
              }}
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="2.4"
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
                  ...DISPLAY,
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#E0F2FE',
                  letterSpacing: '0.01em',
                }}
              >
                Follow
              </span>
            </div>
          </div>

          <div
            style={{
              ...MONO,
              fontSize: 26,
              fontWeight: 500,
              color: 'rgba(186, 230, 253, 0.78)',
              letterSpacing: '0.04em',
              opacity: handleIn,
              marginTop: 6,
            }}
          >
            {ctaHandle}
          </div>
        </div>
      )}

      {entryVeil > 0.001 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#040814',
            opacity: entryVeil,
            pointerEvents: 'none',
            zIndex: 25,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
