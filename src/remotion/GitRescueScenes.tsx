import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/* ------------------------------------------------------------------
 * Animasi Video #11: Git vs GitHub vs GitLab untuk Pemula (40 Detik)
 * 9:16 Vertical Dark-Mode UI Motion Graphics Explainer
 * - Deep navy-charcoal background (#070B14) + subtle dot grid
 * - Translucent glassmorphism cards, crisp flat vector logos
 * - Glowing orange (#F05032 / #F97316), cyan (#22D3EE), emerald (#10B981)
 * - Safe area: padding top 120px, bottom 490px (Reels/TikTok + Subtitle VO)
 * ------------------------------------------------------------------ */

const GitMotionBackdrop: React.FC<{
  accent?: 'orange' | 'cyan' | 'emerald' | 'dual';
  pulse?: number;
}> = ({ accent = 'orange', pulse = 0 }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.45) % 42;

  const glowColor =
    accent === 'cyan'
      ? 'rgba(34, 211, 238, 0.18)'
      : accent === 'emerald'
        ? 'rgba(16, 185, 129, 0.18)'
        : accent === 'dual'
          ? 'rgba(34, 211, 238, 0.16)'
          : 'rgba(249, 115, 22, 0.2)';

  const secondaryGlow =
    accent === 'dual'
      ? 'radial-gradient(circle at 24% 46%, rgba(248, 250, 252, 0.08) 0%, transparent 45%), radial-gradient(circle at 76% 46%, rgba(249, 115, 22, 0.14) 0%, transparent 48%),'
      : '';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B14',
        backgroundImage: `
          ${secondaryGlow}
          radial-gradient(circle at 50% 34%, ${glowColor} 0%, rgba(7, 11, 20, 0) 62%),
          radial-gradient(rgba(148, 163, 184, 0.14) 1.3px, transparent 1.3px)
        `,
        backgroundSize: accent === 'dual'
          ? '100% 100%, 100% 100%, 100% 100%, 42px 42px'
          : '100% 100%, 42px 42px',
        backgroundPosition: accent === 'dual'
          ? `0 0, 0 0, 0 0, 0 ${drift}px`
          : `0 0, 0 ${drift}px`,
        opacity: 0.96 + pulse * 0.04,
        pointerEvents: 'none',
      }}
    />
  );
};

const glassCard = (
  borderColor = 'rgba(255, 255, 255, 0.18)',
  glow = '0 24px 64px rgba(0, 0, 0, 0.48)'
): React.CSSProperties => ({
  background:
    'linear-gradient(155deg, rgba(255, 255, 255, 0.095) 0%, rgba(148, 163, 184, 0.035) 100%)',
  border: `1.8px solid ${borderColor}`,
  boxShadow: `${glow}, inset 0 1.2px 0 rgba(255, 255, 255, 0.24)`,
  backdropFilter: 'blur(18px)',
});

/* ---------- OFFICIAL FLAT VECTOR LOGOS ---------- */
const GitOfficialLogo: React.FC<{ size?: number; glow?: boolean }> = ({
  size = 112,
  glow = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 92 92"
    fill="none"
    style={{
      filter: glow ? 'drop-shadow(0 0 28px rgba(240, 80, 50, 0.55))' : 'none',
      flexShrink: 0,
    }}
  >
    <path
      d="M90.156 41.965L50.036 1.848a5.918 5.918 0 0 0-8.372 0l-8.328 8.332 10.566 10.566a7.03 7.03 0 0 1 7.23 1.684 7.043 7.043 0 0 1 1.669 7.277l10.187 10.184a7.026 7.026 0 0 1 7.278 1.672 7.04 7.04 0 0 1 0 9.957 7.045 7.045 0 0 1-9.961 0 7.038 7.038 0 0 1-1.532-7.66l-9.5-9.497V59.36a7.04 7.04 0 0 1 1.86 11.29 7.04 7.04 0 0 1-9.957 0 7.04 7.04 0 0 1 0-9.958 7.034 7.034 0 0 1 2.308-1.539V33.926a7.001 7.001 0 0 1-2.308-1.535 7.049 7.049 0 0 1-1.516-7.7L29.242 14.273 1.734 41.777a5.918 5.918 0 0 0 0 8.371L41.855 90.27a5.92 5.92 0 0 0 8.371 0l39.93-39.934a5.925 5.925 0 0 0 0-8.371"
      fill="#F05032"
    />
  </svg>
);

const GitHubOctocatLogo: React.FC<{ size?: number }> = ({ size = 104 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 98 96"
    fill="none"
    style={{
      filter: 'drop-shadow(0 0 26px rgba(255, 255, 255, 0.42))',
      flexShrink: 0,
    }}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
      fill="#F8FAFC"
    />
  </svg>
);

const GitLabFoxLogo: React.FC<{ size?: number }> = ({ size = 104 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 112"
    fill="none"
    style={{
      filter: 'drop-shadow(0 0 26px rgba(252, 109, 38, 0.48))',
      flexShrink: 0,
    }}
  >
    {/* Ears */}
    <path d="M60 107.6L82.2 39.2H37.8L60 107.6Z" fill="#E24329" />
    <path d="M60 107.6L37.8 39.2H6.7L60 107.6Z" fill="#FC6D26" />
    <path d="M6.7 39.2L0 59.9C-.6 61.8.1 63.9 1.7 65L60 107.6L6.7 39.2Z" fill="#FCA326" />
    <path d="M6.7 39.2H37.8L24.4 0.7C23.7-1.4 20.8-1.4 20.1 0.7L6.7 39.2Z" fill="#E24329" />
    <path d="M60 107.6L82.2 39.2H113.3L60 107.6Z" fill="#FC6D26" />
    <path d="M113.3 39.2L120 59.9C120.6 61.8 119.9 63.9 118.3 65L60 107.6L113.3 39.2Z" fill="#FCA326" />
    <path d="M113.3 39.2H82.2L95.6 0.7C96.3-1.4 99.2-1.4 99.9 0.7L113.3 39.2Z" fill="#E24329" />
  </svg>
);

/* ---------- SCENE 1 (0–8s): HOOK & MESSY FILES -> SWEEP -> 1 NEAT FOLDER ---------- */
export const GitVsHubHookScene: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const headIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.75 },
  });

  // Three overlapping messy files pop in sequentially
  const f1In = spring({
    frame: Math.max(0, frame - Math.round(0.25 * fps)),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.65 },
  });
  const f2In = spring({
    frame: Math.max(0, frame - Math.round(0.65 * fps)),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.65 },
  });
  const f3In = spring({
    frame: Math.max(0, frame - Math.round(1.05 * fps)),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.65 },
  });

  // Glowing orange diagonal sweep clears messy files right as VO asks "Kenapa nggak cukup satu folder aja?"
  const sweepStart = 4.55;
  const sweepEnd = 5.45;
  const sweepProgress = interpolate(sec, [sweepStart, sweepEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isCleared = sec >= 5.0;

  const clearFade = interpolate(sec, [4.7, 5.15], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const folderIn = spring({
    frame: Math.max(0, frame - Math.round(5.1 * fps)),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.7 },
  });

  const warnPulse = 0.55 + 0.45 * Math.sin(sec * 7.5);

  const messyFiles = [
    {
      label: 'Tugas_Final',
      inVal: f1In,
      x: -165,
      y: -90,
      rot: -10,
      z: 1,
      sub: '2.1 MB',
    },
    {
      label: 'Tugas_Revisi2',
      inVal: f2In,
      x: 155,
      y: 12,
      rot: 8,
      z: 2,
      sub: '2.4 MB',
    },
    {
      label: 'Tugas_FixBanget',
      inVal: f3In,
      x: -18,
      y: 132,
      rot: -4,
      z: 3,
      sub: '2.5 MB',
    },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GitMotionBackdrop accent={isCleared ? 'emerald' : 'orange'} pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '132px 52px 490px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Clean Headline at Top */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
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
              color: isCleared ? '#4ADE80' : '#F97316',
              letterSpacing: '0.16em',
              marginBottom: 14,
            }}
          >
            {isCleared ? 'KENAL GIT DARI NOL' : 'JUJUR DEH...'}
          </div>
          <div
            style={{
              fontSize: isCleared ? 62 : 58,
              fontWeight: 900,
              color: '#F8FAFC',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            {isCleared ? (
              <>
                Cukup <span style={{ color: '#4ADE80' }}>1 Folder</span> Aja!
              </>
            ) : (
              <>
                Laptop Kamu <span style={{ color: '#FB923C' }}>Masih Gini?</span>
              </>
            )}
          </div>
        </div>

        {/* Center Stage: Messy Files -> Diagonal Sweep -> Neat Glowing Folder */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 860,
            height: 620,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* 3 Overlapping Messy File Cards */}
          {clearFade > 0.01 &&
            messyFiles.map((file) => (
              <div
                key={file.label}
                style={{
                  position: 'absolute',
                  zIndex: file.z,
                  width: 390,
                  borderRadius: 28,
                  padding: '26px 28px',
                  ...glassCard(
                    'rgba(250, 204, 21, 0.4)',
                    '0 22px 54px rgba(0, 0, 0, 0.55)'
                  ),
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  opacity: file.inVal * clearFade,
                  transform: `translate(${file.x}px, ${file.y + interpolate(file.inVal, [0, 1], [60, 0])}px) rotate(${file.rot}deg) scale(${
                    interpolate(file.inVal, [0, 1], [0.7, 1]) * interpolate(clearFade, [0, 1], [0.82, 1])
                  })`,
                }}
              >
                {/* Pulsing Yellow Warning Dot */}
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    right: -10,
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: '#FACC15',
                    boxShadow: `0 0 ${14 + warnPulse * 14}px rgba(250, 204, 21, 0.85)`,
                    border: '3px solid #070B14',
                    opacity: 0.78 + warnPulse * 0.22,
                  }}
                />

                {/* Flat Vector File Icon */}
                <svg width="62" height="72" viewBox="0 0 62 72" fill="none" style={{ flexShrink: 0 }}>
                  <path
                    d="M8 4H40L56 20V64C56 66.8 53.8 69 51 69H8C5.2 69 3 66.8 3 64V9C3 6.2 5.2 4 8 4Z"
                    fill="#111C2E"
                    stroke="#FACC15"
                    strokeWidth="2.8"
                  />
                  <path d="M40 4V20H56" stroke="#FACC15" strokeWidth="2.8" strokeLinejoin="round" />
                  <line x1="14" y1="34" x2="45" y2="34" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="14" y1="45" x2="39" y2="45" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="14" y1="56" x2="30" y2="56" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
                </svg>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 25,
                      fontWeight: 900,
                      color: '#F8FAFC',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {file.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 17,
                      fontWeight: 700,
                      color: '#FDE047',
                      marginTop: 6,
                    }}
                  >
                    Versi mana yang benar? · {file.sub}
                  </div>
                </div>
              </div>
            ))}

          {/* Glowing Orange Diagonal Sweep Line */}
          {sweepProgress > 0 && sweepProgress < 1 && (
            <div
              style={{
                position: 'absolute',
                zIndex: 10,
                width: 1180,
                height: 14,
                borderRadius: 99,
                background:
                  'linear-gradient(90deg, rgba(249,115,22,0) 0%, #FB923C 30%, #FFFFFF 50%, #F97316 70%, rgba(249,115,22,0) 100%)',
                boxShadow:
                  '0 0 38px rgba(249, 115, 22, 0.95), 0 0 85px rgba(240, 80, 50, 0.65)',
                transform: `translate(${interpolate(sweepProgress, [0, 1], [-580, 580])}px, ${interpolate(sweepProgress, [0, 1], [340, -340])}px) rotate(-32deg)`,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Single Neat Glowing Folder Result */}
          {isCleared && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 28,
                opacity: folderIn,
                transform: `scale(${interpolate(folderIn, [0, 1], [0.68, 1]) * (1 + beatPulse * 0.02)})`,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: 310,
                  height: 250,
                  borderRadius: 40,
                  ...glassCard(
                    'rgba(249, 115, 22, 0.58)',
                    '0 0 70px rgba(249, 115, 22, 0.34), 0 28px 64px rgba(0, 0, 0, 0.5)'
                  ),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="176" height="148" viewBox="0 0 120 100" fill="none">
                  <path
                    d="M10 22C10 16.5 14.5 12 20 12H44L54 24H100C105.5 24 110 28.5 110 34V80C110 85.5 105.5 90 100 90H20C14.5 90 10 85.5 10 80V22Z"
                    fill="rgba(249, 115, 22, 0.22)"
                    stroke="#F97316"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 36H110"
                    stroke="rgba(251, 146, 60, 0.55)"
                    strokeWidth="2.8"
                  />
                  {/* Neat check icon inside folder */}
                  <circle cx="60" cy="61" r="17" fill="#10B981" />
                  <path
                    d="M52 61.5L57.5 67L68.5 55.5"
                    stroke="#052E16"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Tiny glowing orange dot badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: -16,
                    right: -16,
                    padding: '9px 20px',
                    borderRadius: 999,
                    backgroundColor: '#10B981',
                    color: '#052E16',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 18,
                    fontWeight: 900,
                    boxShadow: '0 0 28px rgba(16, 185, 129, 0.55)',
                  }}
                >
                  RAPI ✓
                </div>
              </div>

              <div
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#F8FAFC',
                  textAlign: 'center',
                }}
              >
                Semua versi <span style={{ color: '#4ADE80' }}>tersimpan rapi</span>
              </div>
            </div>
          )}
        </div>

        {/* Spacer keeping clean balance */}
        <div style={{ height: 24 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2 (8–18s): WHAT IS GIT (LOCAL TOOL + 3 CHECKPOINT NODES) ---------- */
export const GitVsHubLocalScene: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const logoIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.72 },
  });
  const laptopIn = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: { damping: 13, stiffness: 190, mass: 0.72 },
  });

  // Glowing horizontal branch timeline draws outward
  const lineDraw = interpolate(sec, [1.2, 2.5], [700, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const checkpoints = [
    { x: 140, color: '#22D3EE', glow: 'rgba(34, 211, 238, 0.7)', label: 'Save 1', at: 1.75 },
    { x: 390, color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.7)', label: 'Save 2', at: 2.85 },
    { x: 640, color: '#10B981', glow: 'rgba(16, 185, 129, 0.7)', label: 'Save 3', at: 3.95 },
  ];

  const cardIn = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.72 },
  });

  const floatY = Math.sin(sec * 2.4) * 6;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GitMotionBackdrop accent="cyan" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '132px 52px 490px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
        }}
      >
        {/* Top Git Diamond Logo floating above sleek laptop */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              opacity: logoIn,
              transform: `translateY(${interpolate(logoIn, [0, 1], [-40, 0]) + floatY}px) scale(${interpolate(logoIn, [0, 1], [0.65, 1])})`,
            }}
          >
            <GitOfficialLogo size={132} />
          </div>

          {/* Sleek Laptop Vector Icon */}
          <div
            style={{
              opacity: laptopIn,
              transform: `scale(${interpolate(laptopIn, [0, 1], [0.82, 1])})`,
            }}
          >
            <svg width="310" height="190" viewBox="0 0 310 190" fill="none">
              {/* Screen Frame */}
              <rect
                x="35"
                y="12"
                width="240"
                height="148"
                rx="18"
                fill="#0D1526"
                stroke="rgba(148, 163, 184, 0.55)"
                strokeWidth="3.5"
              />
              {/* Subtle Code Lines Inside Screen */}
              <rect x="60" y="42" width="76" height="10" rx="5" fill="#F97316" opacity="0.9" />
              <rect x="60" y="66" width="142" height="9" rx="4.5" fill="#22D3EE" opacity="0.72" />
              <rect x="60" y="88" width="114" height="9" rx="4.5" fill="#94A3B8" opacity="0.55" />
              <rect x="60" y="110" width="166" height="9" rx="4.5" fill="#10B981" opacity="0.78" />
              {/* Window Dots */}
              <circle cx="62" cy="26" r="3.5" fill="#F87171" />
              <circle cx="75" cy="26" r="3.5" fill="#FBBF24" />
              <circle cx="88" cy="26" r="3.5" fill="#4ADE80" />
              {/* Laptop Base */}
              <path
                d="M12 162H298L284 178C280.5 182 275.5 184 270 184H40C34.5 184 29.5 182 26 178L12 162Z"
                fill="#1E293B"
                stroke="rgba(148, 163, 184, 0.5)"
                strokeWidth="2.5"
              />
              <rect x="128" y="162" width="54" height="6" rx="3" fill="#475569" />
            </svg>
          </div>
        </div>

        {/* Glowing Horizontal Branch Timeline + 3 Sequential Nodes */}
        <div
          style={{
            width: '100%',
            maxWidth: 860,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <svg width="100%" height="148" viewBox="0 0 780 148" fill="none">
            {/* Base Timeline Track */}
            <line
              x1="50"
              y1="62"
              x2="730"
              y2="62"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Animated Glowing Horizontal Line */}
            <line
              x1="50"
              y1="62"
              x2="730"
              y2="62"
              stroke="#22D3EE"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="700"
              strokeDashoffset={lineDraw}
              style={{ filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.7))' }}
            />
            {/* Three Luminous Checkpoint Nodes */}
            {checkpoints.map((cp) => {
              const lit = sec >= cp.at;
              const pop = spring({
                frame: Math.max(0, frame - Math.round(cp.at * fps)),
                fps,
                config: { damping: 9, stiffness: 260, mass: 0.58 },
              });
              const r = lit ? interpolate(pop, [0, 1], [10, 26]) : 12;
              return (
                <g key={cp.label}>
                  {lit && (
                    <circle
                      cx={cp.x}
                      cy="62"
                      r={r + 14}
                      fill={cp.color}
                      opacity={0.2 + beatPulse * 0.08}
                    />
                  )}
                  <circle
                    cx={cp.x}
                    cy="62"
                    r={r}
                    fill={lit ? cp.color : '#1E293B'}
                    stroke={lit ? '#FFFFFF' : '#475569'}
                    strokeWidth={lit ? '4' : '2.5'}
                    style={lit ? { filter: `drop-shadow(0 0 18px ${cp.glow})` } : undefined}
                  />
                  <text
                    x={cp.x}
                    y="124"
                    textAnchor="middle"
                    fill={lit ? cp.color : '#64748B'}
                    fontSize="24"
                    fontWeight="900"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {cp.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div
            style={{
              fontSize: 42,
              fontWeight: 900,
              color: '#F8FAFC',
              textAlign: 'center',
              letterSpacing: '-0.015em',
            }}
          >
            1 Folder, Banyak <span style={{ color: '#22D3EE' }}>Save Point</span>
          </div>
        </div>

        {/* Subtle Glass Card Below */}
        <div
          style={{
            ...glassCard(
              'rgba(16, 185, 129, 0.4)',
              '0 18px 46px rgba(0, 0, 0, 0.45)'
            ),
            borderRadius: 28,
            padding: '24px 40px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            opacity: sec >= 4.55 ? cardIn : 0,
            transform: `translateY(${sec >= 4.55 ? interpolate(cardIn, [0, 1], [28, 0]) : 28}px)`,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: '#10B981',
              boxShadow: '0 0 16px rgba(16, 185, 129, 0.9)',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 28,
              fontWeight: 900,
              color: '#F8FAFC',
            }}
          >
            Git = Alat di Laptop (Bisa Offline)
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3 (18–28s): FUNGSI & TUJUAN MENGGUNAKAN GIT ---------- */
export const GitVsHubPurposeScene: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const headIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 195, mass: 0.72 },
  });

  const goals = [
    {
      title: 'Balik ke Versi Lama',
      desc: 'Aman kalau kode rusak atau salah hapus',
      accent: '#22D3EE',
      glow: 'rgba(34, 211, 238, 0.28)',
      at: 0.55,
      icon: (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 12a9 9 0 1 0 3-6.7L3 8"
            stroke="#22D3EE"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 3v5h5"
            stroke="#22D3EE"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.5v4.8l3.2 1.8"
            stroke="#A5F3FC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: 'Coba Fitur Tanpa Takut',
      desc: 'Pisahkan eksperimen dari kode utama',
      accent: '#10B981',
      glow: 'rgba(16, 185, 129, 0.28)',
      at: 2.05,
      icon: (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="6" r="2.6" stroke="#10B981" strokeWidth="2.3" />
          <circle cx="6" cy="18" r="2.6" stroke="#10B981" strokeWidth="2.3" />
          <circle cx="18" cy="7.5" r="2.6" stroke="#6EE7B7" strokeWidth="2.3" />
          <path
            d="M6 8.6v6.8M18 10.1c0 4.5-6 4-12 5.3"
            stroke="#10B981"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: 'Kerja Tim Nggak Bentrok',
      desc: 'Banyak orang bisa edit satu proyek bareng',
      accent: '#F97316',
      glow: 'rgba(249, 115, 22, 0.28)',
      at: 3.55,
      icon: (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="8.5" r="3" stroke="#F97316" strokeWidth="2.2" />
          <circle cx="16.5" cy="9.5" r="2.4" stroke="#FDBA74" strokeWidth="2.1" />
          <path
            d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
            stroke="#F97316"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M15.2 14.3c2.4.2 4.3 1.9 4.3 4.7"
            stroke="#FDBA74"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  const footerIn = spring({
    frame: Math.max(0, frame - Math.round(4.9 * fps)),
    fps,
    config: { damping: 13, stiffness: 205, mass: 0.72 },
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GitMotionBackdrop accent="orange" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '132px 50px 490px 50px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        {/* Clean Header */}
        <div
          style={{
            textAlign: 'center',
            opacity: headIn,
            transform: `translateY(${interpolate(headIn, [0, 1], [-22, 0])}px)`,
            marginBottom: 8,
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
            FUNGSI &amp; TUJUAN UTAMA
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: '#F8FAFC',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            Kenapa Harus Pakai <span style={{ color: '#F97316' }}>Git?</span>
          </div>
        </div>

        {/* 3 Spacious Glass Cards */}
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {goals.map((g, idx) => {
            const visible = sec >= g.at;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(g.at * fps)),
              fps,
              config: { damping: 11, stiffness: 215, mass: 0.68 },
            });
            const slideFrom = idx % 2 === 0 ? -56 : 56;
            return (
              <div
                key={g.title}
                style={{
                  ...glassCard(
                    `${g.accent}66`,
                    `0 0 38px ${g.glow}, 0 22px 52px rgba(0, 0, 0, 0.48)`
                  ),
                  borderRadius: 30,
                  padding: '28px 32px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  opacity: visible ? pop : 0,
                  transform: `translateX(${visible ? interpolate(pop, [0, 1], [slideFrom, 0]) : slideFrom}px) scale(${visible ? interpolate(pop, [0, 1], [0.92, 1]) : 0.92})`,
                }}
              >
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 24,
                    backgroundColor: `${g.accent}1A`,
                    border: `2px solid ${g.accent}88`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {g.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 900,
                      color: '#F8FAFC',
                      lineHeight: 1.15,
                    }}
                  >
                    {g.title}
                  </div>
                  <div
                    style={{
                      fontSize: 23,
                      fontWeight: 700,
                      color: '#CBD5E1',
                      marginTop: 6,
                    }}
                  >
                    {g.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Summary Strip */}
        <div
          style={{
            marginTop: 8,
            padding: '18px 34px',
            borderRadius: 999,
            backgroundColor: 'rgba(16, 185, 129, 0.14)',
            border: '2px solid rgba(16, 185, 129, 0.5)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 23,
            fontWeight: 900,
            color: '#6EE7B7',
            opacity: sec >= 4.9 ? footerIn : 0,
            transform: `translateY(${sec >= 4.9 ? interpolate(footerIn, [0, 1], [20, 0]) : 20}px)`,
            textAlign: 'center',
          }}
        >
          Tujuan: Kode rapi, aman &amp; gampang kolaborasi
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4 (28–40s): SIMULASI TANPA GIT vs PAKAI GIT ---------- */
export const GitVsHubSimulationScene: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const headIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 195, mass: 0.72 },
  });

  // Top card: TANPA GIT (messy manual copies -> overwrite error shake)
  const noGitIn = spring({
    frame: Math.max(0, frame - Math.round(0.3 * fps)),
    fps,
    config: { damping: 12, stiffness: 205, mass: 0.7 },
  });
  const noGitSteps = [
    { label: 'skripsi_bab1.doc', at: 0.9, err: false },
    { label: 'skripsi_revisi.doc', at: 1.75, err: false },
    { label: 'skripsi_final_FIX.doc', at: 2.6, err: false },
    { label: 'Salah timpa! File lama hilang', at: 3.6, err: true },
  ];

  // Brief horizontal shake when overwrite error triggers
  const errFrame = frame - Math.round(3.6 * fps);
  const errShakeX =
    errFrame >= 0 && errFrame < 8
      ? Math.sin(errFrame * 2.4) * 10 * (1 - errFrame / 8)
      : 0;

  // Bottom card: PAKAI GIT (clean single folder -> save points -> error -> safe rewind)
  const withGitIn = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.7 },
  });

  const simActions = [
    { cmd: 'Simpan Bab 1 selesai', tag: 'Save 1', color: '#22D3EE', at: 5.3 },
    { cmd: 'Tambah fitur grafik', tag: 'Save 2', color: '#FBBF24', at: 6.45 },
    { cmd: 'Error di grafik → Balik!', tag: 'Aman ✓', color: '#10B981', at: 7.75 },
  ];

  const isRewound = sec >= 8.2;
  const rewindDraw = interpolate(sec, [7.75, 8.4], [260, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GitMotionBackdrop accent={isRewound ? 'emerald' : 'cyan'} pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '124px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            opacity: headIn,
            transform: `translateY(${interpolate(headIn, [0, 1], [-18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 19,
              fontWeight: 800,
              color: '#22D3EE',
              letterSpacing: '0.16em',
              marginBottom: 8,
            }}
          >
            SIMULASI PENGGUNAAN
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: '#F8FAFC',
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: '#F87171' }}>Tanpa Git</span> vs{' '}
            <span style={{ color: '#4ADE80' }}>Pakai Git</span>
          </div>
        </div>

        {/* TOP CARD: TANPA GIT */}
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            borderRadius: 30,
            padding: '24px 28px',
            ...glassCard(
              'rgba(248, 113, 113, 0.48)',
              '0 0 38px rgba(239, 68, 68, 0.14), 0 22px 52px rgba(0, 0, 0, 0.5)'
            ),
            opacity: noGitIn,
            transform: `translateX(${errShakeX}px) scale(${interpolate(noGitIn, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: '#EF4444',
                  boxShadow: '0 0 14px rgba(239, 68, 68, 0.85)',
                }}
              />
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#FCA5A5',
                }}
              >
                TANPA GIT
              </span>
            </div>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 17,
                fontWeight: 800,
                color: '#FDE047',
              }}
            >
              Simpan manual &amp; rawan hilang
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
            }}
          >
            {noGitSteps.map((s) => {
              const show = sec >= s.at;
              const pop = spring({
                frame: Math.max(0, frame - Math.round(s.at * fps)),
                fps,
                config: { damping: 10, stiffness: 240, mass: 0.6 },
              });
              return (
                <div
                  key={s.label}
                  style={{
                    borderRadius: 16,
                    padding: '13px 16px',
                    backgroundColor: s.err
                      ? 'rgba(239, 68, 68, 0.2)'
                      : 'rgba(15, 23, 42, 0.72)',
                    border: `1.6px solid ${s.err ? '#F87171' : 'rgba(250, 204, 21, 0.34)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    opacity: show ? pop : 0.14,
                    transform: `scale(${show ? interpolate(pop, [0, 1], [0.88, 1]) : 0.96})`,
                  }}
                >
                  <span style={{ fontSize: 20 }}>{s.err ? '⚠️' : '📄'}</span>
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 17,
                      fontWeight: 800,
                      color: s.err ? '#FECACA' : '#E2E8F0',
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CARD: PAKAI GIT */}
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            borderRadius: 30,
            padding: '26px 28px',
            ...glassCard(
              isRewound ? 'rgba(16, 185, 129, 0.65)' : 'rgba(34, 211, 238, 0.45)',
              isRewound
                ? '0 0 46px rgba(16, 185, 129, 0.22), 0 22px 52px rgba(0, 0, 0, 0.5)'
                : '0 22px 52px rgba(0, 0, 0, 0.5)'
            ),
            opacity: sec >= 4.55 ? withGitIn : 0,
            transform: `translateY(${sec >= 4.55 ? interpolate(withGitIn, [0, 1], [34, 0]) : 34}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 14px rgba(16, 185, 129, 0.9)',
                }}
              />
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#6EE7B7',
                }}
              >
                PAKAI GIT
              </span>
            </div>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 17,
                fontWeight: 800,
                color: '#A5F3FC',
              }}
            >
              📁 1 folder: proyek-skripsi/
            </span>
          </div>

          {/* 3 Sequential Step Simulation Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {simActions.map((act) => {
              const show = sec >= act.at;
              const pop = spring({
                frame: Math.max(0, frame - Math.round(act.at * fps)),
                fps,
                config: { damping: 11, stiffness: 230, mass: 0.62 },
              });
              return (
                <div
                  key={act.tag}
                  style={{
                    borderRadius: 16,
                    padding: '14px 18px',
                    backgroundColor: 'rgba(10, 18, 32, 0.85)',
                    border: `1.6px solid ${show ? `${act.color}88` : 'rgba(148, 163, 184, 0.16)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: show ? pop : 0.18,
                    transform: `translateX(${show ? interpolate(pop, [0, 1], [-20, 0]) : -16}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 999,
                        backgroundColor: act.color,
                        boxShadow: show ? `0 0 12px ${act.color}` : 'none',
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 19,
                        fontWeight: 800,
                        color: '#F8FAFC',
                      }}
                    >
                      {act.cmd}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 17,
                      fontWeight: 900,
                      color: act.color,
                    }}
                  >
                    {act.tag}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Animated Rewind Arrow Diagram (Save 2 -> Back to Save 1) */}
          <div style={{ marginTop: 14 }}>
            <svg width="100%" height="76" viewBox="0 0 780 76" fill="none">
              <line
                x1="150"
                y1="44"
                x2="630"
                y2="44"
                stroke="rgba(148, 163, 184, 0.28)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Arc curving back from Save 2 to Save 1 */}
              <path
                d="M460 36 Q305 -12 160 34"
                stroke="#10B981"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="260"
                strokeDashoffset={rewindDraw}
                style={{ filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.7))' }}
              />
              {sec >= 8.2 && (
                <path
                  d="M174 22 L156 35 L176 42"
                  stroke="#6EE7B7"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <circle cx="150" cy="44" r="14" fill={sec >= 5.3 ? '#22D3EE' : '#334155'} stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="460" cy="44" r="14" fill={sec >= 6.45 ? '#FBBF24' : '#334155'} stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="630" cy="44" r="14" fill={isRewound ? '#10B981' : '#334155'} stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="150" y="72" textAnchor="middle" fill="#67E8F9" fontSize="15" fontWeight="900" fontFamily="JetBrains Mono, monospace">
                Save 1
              </text>
              <text x="460" y="72" textAnchor="middle" fill="#FDE047" fontSize="15" fontWeight="900" fontFamily="JetBrains Mono, monospace">
                Save 2 (Error)
              </text>
              <text x="630" y="72" textAnchor="middle" fill="#6EE7B7" fontSize="15" fontWeight="900" fontFamily="JetBrains Mono, monospace">
                Pulih ✓
              </text>
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 5 (40–52s): GITHUB VS GITLAB (CLOUD STORAGE) ---------- */
export const GitVsHubCloudScene: React.FC<{ beatPulse: number }> = ({ beatPulse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const gitNodeIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.7 },
  });

  // Glowing dashed branch lines split upward smoothly from Git node
  const branchProgress = interpolate(sec, [0.45, 1.55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const leftCardIn = spring({
    frame: Math.max(0, frame - Math.round(1.25 * fps)),
    fps,
    config: { damping: 11, stiffness: 205, mass: 0.72 },
  });
  const rightCardIn = spring({
    frame: Math.max(0, frame - Math.round(1.65 * fps)),
    fps,
    config: { damping: 11, stiffness: 205, mass: 0.72 },
  });

  const pulseOffset = (sec * 0.68) % 1;

  // Approximate points along quadratic curves for smooth traveling light pulses
  const sampleQuad = (
    p0: [number, number],
    p1: [number, number],
    p2: [number, number],
    t: number
  ): [number, number] => {
    const u = 1 - t;
    return [
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ];
  };

  const leftDot = sampleQuad([430, 220], [430, 105], [208, 12], pulseOffset);
  const rightDot = sampleQuad([430, 220], [430, 105], [652, 12], (pulseOffset + 0.35) % 1);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GitMotionBackdrop accent="dual" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '132px 44px 490px 44px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Clean Eyebrow Headline */}
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 21,
            fontWeight: 800,
            color: '#22D3EE',
            letterSpacing: '0.14em',
            marginBottom: 10,
          }}
        >
          PENYIMPANAN CLOUD ONLINE
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: '#F8FAFC',
            lineHeight: 1.08,
            marginBottom: 44,
            textAlign: 'center',
          }}
        >
          GitHub vs GitLab
        </div>

        {/* Two Side-by-Side Glass Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            width: '100%',
            maxWidth: 920,
          }}
        >
          {/* Left Card: GitHub */}
          <div
            style={{
              ...glassCard(
                'rgba(248, 250, 252, 0.34)',
                '0 0 46px rgba(255, 255, 255, 0.1), 0 28px 60px rgba(0, 0, 0, 0.5)'
              ),
              borderRadius: 34,
              padding: '44px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 22,
              opacity: leftCardIn,
              transform: `translateY(${interpolate(leftCardIn, [0, 1], [44, 0])}px) scale(${interpolate(leftCardIn, [0, 1], [0.9, 1])})`,
            }}
          >
            <GitHubOctocatLogo size={114} />
            <div style={{ fontSize: 44, fontWeight: 900, color: '#F8FAFC', lineHeight: 1 }}>
              GitHub
            </div>
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                marginTop: 8,
              }}
            >
              {['Populer & Pemula', 'Portofolio'].map((txt) => (
                <div
                  key={txt}
                  style={{
                    borderRadius: 18,
                    backgroundColor: 'rgba(248, 250, 252, 0.08)',
                    border: '1.5px solid rgba(248, 250, 252, 0.2)',
                    padding: '16px 14px',
                    fontSize: 25,
                    fontWeight: 800,
                    color: '#E2E8F0',
                  }}
                >
                  {txt}
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: GitLab */}
          <div
            style={{
              ...glassCard(
                'rgba(249, 115, 22, 0.44)',
                '0 0 46px rgba(249, 115, 22, 0.16), 0 28px 60px rgba(0, 0, 0, 0.5)'
              ),
              borderRadius: 34,
              padding: '44px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 22,
              opacity: rightCardIn,
              transform: `translateY(${interpolate(rightCardIn, [0, 1], [44, 0])}px) scale(${interpolate(rightCardIn, [0, 1], [0.9, 1])})`,
            }}
          >
            <GitLabFoxLogo size={114} />
            <div style={{ fontSize: 44, fontWeight: 900, color: '#FB923C', lineHeight: 1 }}>
              GitLab
            </div>
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                marginTop: 8,
              }}
            >
              {['Tim & Perusahaan', 'Server Sendiri'].map((txt) => (
                <div
                  key={txt}
                  style={{
                    borderRadius: 18,
                    backgroundColor: 'rgba(249, 115, 22, 0.1)',
                    border: '1.5px solid rgba(249, 115, 22, 0.34)',
                    padding: '16px 14px',
                    fontSize: 25,
                    fontWeight: 800,
                    color: '#FED7AA',
                  }}
                >
                  {txt}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Two Glowing Dashed Branch Lines Splitting Upward from Git */}
        <svg
          width="100%"
          height="236"
          viewBox="0 0 860 236"
          fill="none"
          style={{ maxWidth: 860, overflow: 'visible' }}
        >
          {/* Left Dashed Branch */}
          <path
            d="M430 220 Q430 105 208 12"
            stroke="#22D3EE"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="12 12"
            opacity={branchProgress}
            style={{ filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.65))' }}
          />
          {/* Right Dashed Branch */}
          <path
            d="M430 220 Q430 105 652 12"
            stroke="#F97316"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="12 12"
            opacity={branchProgress}
            style={{ filter: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.65))' }}
          />
          {/* Smooth Upward Traveling Light Pulses */}
          {sec >= 1.2 && (
            <>
              <circle cx={leftDot[0]} cy={leftDot[1]} r="9" fill="#67E8F9" />
              <circle cx={rightDot[0]} cy={rightDot[1]} r="9" fill="#FDBA74" />
            </>
          )}
        </svg>

        {/* Bottom Glowing Orange Git Node */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            marginTop: -22,
            opacity: gitNodeIn,
            transform: `scale(${interpolate(gitNodeIn, [0, 1], [0.7, 1]) * (1 + beatPulse * 0.025)})`,
          }}
        >
          <GitOfficialLogo size={96} />
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 900,
              color: '#FB923C',
            }}
          >
            GIT (LOKAL)
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4 (30–40s): CLOSING TREE DIAGRAM & FULL FLOW ---------- */
export const GitVsHubFlowScene: React.FC<{ handle: string; beatPulse: number }> = ({
  handle,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Gentle zoom-out revealing full minimalist tree diagram
  const zoomOut = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.9 },
  });

  const pulse1 = (sec * 0.72) % 1;
  const pulse2 = (sec * 0.72 + 0.5) % 1;

  const sampleQuad = (
    p0: [number, number],
    p1: [number, number],
    p2: [number, number],
    t: number
  ): [number, number] => {
    const u = 1 - t;
    return [
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ];
  };

  const l1 = sampleQuad([400, 326], [400, 185], [185, 86], pulse1);
  const l2 = sampleQuad([400, 326], [400, 185], [185, 86], pulse2);
  const r1 = sampleQuad([400, 326], [400, 185], [615, 86], pulse1);
  const r2 = sampleQuad([400, 326], [400, 185], [615, 86], pulse2);

  const badgePulse = 1 + Math.sin(sec * 4.5) * 0.035;
  const congratsPop = spring({
    frame: Math.max(0, frame - Math.round(0.12 * fps)),
    fps,
    config: { damping: 9, stiffness: 230, mass: 0.65 },
  });

  // Deterministic celebratory confetti sparks that burst early and softly keep twinkling
  const confetti = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2 + 0.12;
    const cycle = (sec * 0.55 + (i % 4) * 0.18) % 1;
    const burst = interpolate(sec, [0.1, 1.3], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const baseDist = 230 + (i % 4) * 58;
    const dist = baseDist * burst + cycle * 45;
    const colors = ['#10B981', '#FBBF24', '#22D3EE', '#FB923C', '#4ADE80'];
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist * 0.68 - 40,
      rot: i * 32 + sec * (i % 2 === 0 ? 70 : -70),
      color: colors[i % colors.length],
      w: i % 3 === 0 ? 18 : 13,
      h: i % 3 === 0 ? 10 : 13,
      radius: i % 2 === 0 ? 999 : 4,
      opacity:
        interpolate(sec, [0.05, 0.35], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }) *
        (0.55 + 0.45 * Math.sin(sec * 5 + i)),
    };
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GitMotionBackdrop accent="emerald" pulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: '132px 48px 490px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `scale(${interpolate(zoomOut, [0, 1], [1.16, 1])})`,
          opacity: zoomOut,
        }}
      >
        {/* Celebratory Confetti Layer */}
        <div
          style={{
            position: 'absolute',
            top: 320,
            left: '50%',
            width: 0,
            height: 0,
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {confetti.map((c, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: c.w,
                height: c.h,
                borderRadius: c.radius,
                backgroundColor: c.color,
                boxShadow: `0 0 14px ${c.color}`,
                transform: `translate(${c.x}px, ${c.y}px) rotate(${c.rot}deg)`,
                opacity: c.opacity,
              }}
            />
          ))}
        </div>

        {/* Celebratory SELAMAT Headline */}
        <div
          style={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            zIndex: 6,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 28px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #10B981 0%, #34D399 55%, #FBBF24 100%)',
              color: '#052E16',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: '0.12em',
              boxShadow: '0 0 36px rgba(16, 185, 129, 0.55), 0 0 24px rgba(251, 191, 36, 0.35)',
              transform: `scale(${interpolate(congratsPop, [0, 1], [0.4, 1]) * (1 + Math.sin(sec * 5.2) * 0.04)})`,
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="#052E16"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            SELAMAT!
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: '#F8FAFC',
              lineHeight: 1.15,
              maxWidth: 860,
            }}
          >
            Kamu Paham <span style={{ color: '#FB923C' }}>Git</span> &amp;{' '}
            <span style={{ color: '#22D3EE' }}>GitHub/GitLab!</span>
          </div>
        </div>

        {/* Clean Minimalist Tree Diagram */}
        <div
          style={{
            position: 'relative',
            width: 800,
            height: 520,
          }}
        >
          {/* Glowing Cyan Tree Connector Lines + Smooth Upward Pulses */}
          <svg
            width="800"
            height="520"
            viewBox="0 0 800 520"
            fill="none"
            style={{ position: 'absolute', inset: 0 }}
          >
            <path
              d="M400 326 Q400 185 185 86"
              stroke="#22D3EE"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 14px rgba(34, 211, 238, 0.72))' }}
            />
            <path
              d="M400 326 Q400 185 615 86"
              stroke="#22D3EE"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 14px rgba(34, 211, 238, 0.72))' }}
            />

            {/* Upward Light Pulses */}
            <circle cx={l1[0]} cy={l1[1]} r="10" fill="#A5F3FC" style={{ filter: 'drop-shadow(0 0 16px #22D3EE)' }} />
            <circle cx={l2[0]} cy={l2[1]} r="8" fill="#67E8F9" opacity="0.8" />
            <circle cx={r1[0]} cy={r1[1]} r="10" fill="#A5F3FC" style={{ filter: 'drop-shadow(0 0 16px #22D3EE)' }} />
            <circle cx={r2[0]} cy={r2[1]} r="8" fill="#67E8F9" opacity="0.8" />
          </svg>

          {/* Top Left Node: GitHub */}
          <div
            style={{
              position: 'absolute',
              left: 65,
              top: 6,
              width: 240,
              borderRadius: 30,
              padding: '28px 20px',
              ...glassCard('rgba(248, 250, 252, 0.34)'),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <GitHubOctocatLogo size={88} />
            <div style={{ fontSize: 32, fontWeight: 900, color: '#F8FAFC' }}>GitHub</div>
          </div>

          {/* Top Right Node: GitLab */}
          <div
            style={{
              position: 'absolute',
              right: 65,
              top: 6,
              width: 240,
              borderRadius: 30,
              padding: '28px 20px',
              ...glassCard('rgba(249, 115, 22, 0.44)'),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <GitLabFoxLogo size={88} />
            <div style={{ fontSize: 32, fontWeight: 900, color: '#FB923C' }}>GitLab</div>
          </div>

          {/* Bottom Base Node: Git */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 12,
              transform: 'translateX(-50%)',
              width: 270,
              borderRadius: 32,
              padding: '28px 24px',
              ...glassCard(
                'rgba(240, 80, 50, 0.56)',
                '0 0 54px rgba(240, 80, 50, 0.25), 0 24px 56px rgba(0, 0, 0, 0.5)'
              ),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <GitOfficialLogo size={96} />
            <div style={{ fontSize: 34, fontWeight: 900, color: '#F8FAFC' }}>Git</div>
          </div>
        </div>

        {/* Softly Pulsing Pill Badge at Bottom */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '18px 36px',
              borderRadius: 999,
              backgroundColor: 'rgba(16, 185, 129, 0.18)',
              border: '2.5px solid #10B981',
              boxShadow: '0 0 38px rgba(16, 185, 129, 0.38)',
              transform: `scale(${badgePulse})`,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#10B981">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span style={{ fontSize: 28, fontWeight: 900, color: '#6EE7B7' }}>
              Save buat pemula!
            </span>
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20,
              fontWeight: 700,
              color: '#94A3B8',
            }}
          >
            Follow {handle || '@waveno.ai'}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
