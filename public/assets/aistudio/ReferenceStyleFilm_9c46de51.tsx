import React from 'react';
import { AbsoluteFill, interpolate, spring, useVideoConfig } from 'remotion';
import { SatireClayCharacter, HeroAction, ClayMood, ClayOutfit } from './SatireClayCharacter';
import { SatireNpcActor, NpcAction, NpcRole } from './SatireNpcActor';

/* -------------------------------------------------------------------------- */
/* Helpers matching the 540x960 reference film scaled 2x to 1080x1920         */
/* -------------------------------------------------------------------------- */
const S = 2; // exact scale from 540x960 reference -> 1080x1920 HD
const GROUND_Y = 720 * S; // 1440px baseline feet y

const ez = (x: number) => x * x * (3 - 2 * x);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/* ---- Reference Camera Beats & Patterns (exact timestamps from HTML ref) --- */
const CAM_BEATS = [
  0, 3.5, 7, 10, 12.5, 15, 16.4, 19, 22.5, 26, 30, 33, 35.5, 37.5, 40.5, 44,
  47, 50.5, 54, 57.5, 62, 66, 70.5, 74.2, 77.5,
];
const CAM_PATTERNS: [number, number, number, number, number, number][] = [
  [1, 1.1, 0, 0, 0, 0],
  [1.12, 1, 0, 0, 0, 0],
  [1.04, 1.04, 20, -20, 0, 0],
  [1.04, 1.04, -20, 20, 0, 0],
  [1.08, 1, 0, 0, -12, 8],
];
const CAM_SHAKES: [number, number, number][] = [
  [13.4, 0.4, 5],
  [16.5, 0.5, 8],
  [33, 4.5, 3],
  [38.5, 0.5, 10],
  [57, 0.6, 10],
];

function sampleCamera(t: number): { scale: number; x: number; y: number } {
  let k = 0;
  while (k < CAM_BEATS.length - 2 && t >= CAM_BEATS[k + 1]) k++;
  const denom = Math.max(0.01, CAM_BEATS[k + 1] - CAM_BEATS[k]);
  const p = ez(clamp01((t - CAM_BEATS[k]) / denom));
  const q = CAM_PATTERNS[k === 0 || k === CAM_BEATS.length - 2 ? 1 : k % 5];
  let scale = lerp(q[0], q[1], p);
  let x = lerp(q[2], q[3], p) * S;
  let y = lerp(q[4], q[5], p) * S;
  for (const [st, dur, amp] of CAM_SHAKES) {
    if (t >= st && t < st + dur) {
      const decay = 1 - (t - st) / dur;
      x += Math.sin(t * 90) * amp * decay * S;
      y += Math.cos(t * 77) * amp * decay * S;
    }
  }
  return { scale, x, y };
}

/* ---- Waypoint Engine ---- */
type Waypoint = [time: number, xRef: number, state?: string, yRef?: number];

interface TrackResult {
  x: number;
  y: number;
  state: string;
  facing: number;
}

function sampleWaypoints(wp: Waypoint[], t: number, defaultFacing = 1): TrackResult {
  let facing = defaultFacing;
  const facings = wp.map((p, i) => {
    const n = wp[i + 1];
    if (n && n[1] !== p[1]) facing = n[1] > p[1] ? 1 : -1;
    return facing;
  });
  let i = 0;
  while (i < wp.length - 1 && t >= wp[i + 1][0]) i++;
  const A = wp[i];
  const N = wp[i + 1];
  let x = A[1];
  let y = A[3] ?? 720;
  let state = A[2] ?? '';
  if (N && t >= A[0]) {
    const p = clamp01((t - A[0]) / Math.max(0.01, N[0] - A[0]));
    x = lerp(A[1], N[1], p);
    y = lerp(y, N[3] ?? 720, p);
    if (N[1] !== A[1]) state = 'walk';
  }
  return { x: x * S, y: y * S, state, facing: facings[i] };
}

/* ---- Map HTML ref state string -> 3D Hero/NPC action & mood ---- */
function mapHeroMotion(state: string, t: number): {
  mood: ClayMood;
  action: HeroAction;
  hopHeight: number;
  bobOffset: number;
} {
  switch (state) {
    case 'walk':
      return {
        mood: 'happy',
        action: 'walk',
        hopHeight: Math.abs(Math.sin(t * 10)) * 0.08,
        bobOffset: Math.sin(t * 20) * 6,
      };
    case 'wave':
      return {
        mood: 'happy',
        action: 'wave',
        hopHeight: 0,
        bobOffset: Math.sin(t * 5) * 6,
      };
    case 'shake':
      return {
        mood: 'shocked',
        action: 'panic',
        hopHeight: 0,
        bobOffset: 0,
      };
    case 'think':
      return {
        mood: 'thinking',
        action: 'think',
        hopHeight: 0,
        bobOffset: Math.sin(t * 3.5) * 4,
      };
    case 'jump':
      return {
        mood: 'celebrate',
        action: 'celebrate',
        hopHeight: Math.abs(Math.sin(t * 5.2)) * 0.34,
        bobOffset: 0,
      };
    case 'cheer':
      return {
        mood: 'celebrate',
        action: 'celebrate',
        hopHeight: Math.abs(Math.sin(t * 8)) * 0.14,
        bobOffset: 0,
      };
    case 'steer':
      return {
        mood: 'smug',
        action: 'steer',
        hopHeight: 0,
        bobOffset: Math.sin(t * 4.5) * 5,
      };
    default:
      return {
        mood: 'happy',
        action: 'idle',
        hopHeight: 0,
        bobOffset: Math.sin(t * 3.8) * 5,
      };
  }
}

function mapNpcMotion(state: string): NpcAction {
  if (state === 'walk') return 'walk';
  if (state === 'shake') return 'shake';
  if (state === 'cheer' || state === 'jump') return 'cheer';
  if (state === 'think' || state === 'react') return 'react';
  return 'idle';
}

/* ---- Overlay Primitives (exact styling of reference HTML, scaled 2x) ---- */
const RefBubble: React.FC<{
  text: string;
  x: number;
  y: number;
  t: number;
  a: number;
  b: number;
  bg?: string;
  color?: string;
  maxWidth?: number;
}> = ({ text, x, y, t, a, b, bg = '#FFFFFF', color = '#0F172A', maxWidth = 420 }) => {
  const { fps } = useVideoConfig();
  if (t < a || t >= b) return null;
  const pop = spring({
    frame: Math.max(0, Math.round((t - a) * fps)),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.6 },
  });
  const clampedX = Math.min(870, Math.max(210, x));
  return (
    <div
      style={{
        position: 'absolute',
        left: clampedX,
        top: y,
        transform: `translate(-50%, -100%) scale(${interpolate(pop, [0, 1], [0.5, 1])})`,
        transformOrigin: '50% 100%',
        zIndex: 28,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'relative',
          backgroundColor: bg,
          color,
          border: '6px solid #0F172A',
          borderRadius: 34,
          padding: '10px 26px',
          fontSize: 38,
          fontWeight: 900,
          lineHeight: 1.1,
          textAlign: 'center',
          maxWidth,
          width: 'max-content',
          boxShadow: '0 10px 24px rgba(15,23,42,0.28)',
        }}
      >
        {text}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -18,
            marginLeft: -13,
            width: 24,
            height: 24,
            backgroundColor: bg,
            borderRight: '6px solid #0F172A',
            borderBottom: '6px solid #0F172A',
            transform: 'rotate(45deg)',
          }}
        />
      </div>
    </div>
  );
};

const RefBadge: React.FC<{
  text: string;
  x: number;
  y: number;
  t: number;
  a: number;
  b: number;
}> = ({ text, x, y, t, a, b }) => {
  const { fps } = useVideoConfig();
  if (t < a || t >= b) return null;
  const pop = spring({
    frame: Math.max(0, Math.round((t - a) * fps)),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.55 },
  });
  const clampedX = Math.min(860, Math.max(220, x));
  return (
    <div
      style={{
        position: 'absolute',
        left: clampedX,
        top: y,
        transform: `translate(-50%, -100%) scale(${interpolate(pop, [0, 1], [0.55, 1])})`,
        zIndex: 26,
        backgroundColor: '#0F172A',
        color: '#FACC15',
        border: '6px solid #FACC15',
        borderRadius: 20,
        padding: '6px 26px',
        fontSize: 40,
        fontWeight: 900,
        whiteSpace: 'nowrap',
        boxShadow: '0 12px 24px rgba(15,23,42,0.38)',
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
};

const RefStamp: React.FC<{
  text: string;
  x: number;
  y: number;
  t: number;
  a: number;
  b: number;
  rot?: number;
  color?: string;
  bg?: string;
  fontSize?: number;
}> = ({
  text,
  x,
  y,
  t,
  a,
  b,
  rot = -8,
  color = '#E11D48',
  bg = 'rgba(255,255,255,0.9)',
  fontSize = 56,
}) => {
  const { fps } = useVideoConfig();
  if (t < a || t >= b) return null;
  const pop = spring({
    frame: Math.max(0, Math.round((t - a) * fps)),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.65 },
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: x * S,
        top: y * S,
        transform: `rotate(${rot}deg) scale(${interpolate(pop, [0, 1], [2.2, 1])})`,
        border: `12px solid ${color}`,
        color,
        backgroundColor: bg,
        fontWeight: 900,
        fontSize,
        lineHeight: 1.08,
        padding: '10px 30px',
        borderRadius: 22,
        textAlign: 'center',
        zIndex: 25,
        boxShadow: '0 18px 36px rgba(15,23,42,0.28)',
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
};

/* ---- Oval Round Table (Bookend Opener & Closer) ---- */
const RoundTable: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      left: 50 * S,
      top: 640 * S,
      width: 440 * S,
      height: 130 * S,
      borderRadius: '50%',
      background: 'radial-gradient(circle, #FFFFFF 0%, #D9C9A8 100%)',
      border: '12px solid #B59A6A',
      boxShadow: '0 24px 48px rgba(15,23,42,0.22)',
      zIndex: 14,
    }}
  />
);

/* ---- Placed 3D Hero Helper ---- */
const PlacedHero: React.FC<{
  outfit: ClayOutfit;
  wp: Waypoint[];
  t: number;
  a: number;
  b: number;
  scale?: number;
  zIndex?: number;
  badgeText?: string;
  badgeRange?: [number, number];
  bubbleText?: string;
  bubbleRange?: [number, number];
  showWhistle?: boolean;
  showUnionCard?: boolean;
  extraOffsetY?: number;
}> = ({
  outfit,
  wp,
  t,
  a,
  b,
  scale = 0.82,
  zIndex = 11,
  badgeText,
  badgeRange,
  bubbleText,
  bubbleRange,
  showWhistle,
  showUnionCard,
  extraOffsetY = 0,
}) => {
  if (t < a || t >= b) return null;
  const tr = sampleWaypoints(wp, t, 1);
  const m = mapHeroMotion(tr.state, t);
  const effScale = scale * 1.24;
  const headY = tr.y - 490 * effScale + extraOffsetY;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: tr.x,
          top: tr.y + extraOffsetY,
          transform: 'translate(-50%, -100%)',
          zIndex,
          pointerEvents: 'none',
        }}
      >
        <SatireClayCharacter
          outfit={outfit}
          mood={m.mood}
          action={m.action}
          flipX={tr.facing < 0}
          hopHeight={m.hopHeight}
          bobOffset={m.bobOffset}
          scale={effScale}
          showWhistle={showWhistle}
          showUnionCard={showUnionCard}
          holdCard={
            showUnionCard ? (
              <div
                style={{
                  width: 240,
                  backgroundColor: '#DBEAFE',
                  border: '6px solid #1D4ED8',
                  borderRadius: 16,
                  padding: '12px 12px',
                  textAlign: 'center',
                  transform: 'rotate(-7deg)',
                  boxShadow: '0 18px 30px rgba(15,23,42,0.34)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, color: '#1E40AF' }}>
                  ANGGOTA AKTIF
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 900,
                    color: '#0F172A',
                    marginTop: 4,
                    lineHeight: 1.15,
                  }}
                >
                  KARTU KADER
                  <br />
                  SERIKAT MANUSIA
                </div>
              </div>
            ) : undefined
          }
        />
      </div>
      {badgeText && badgeRange && (
        <RefBadge
          text={badgeText}
          x={tr.x}
          y={headY - 22}
          t={t}
          a={badgeRange[0]}
          b={badgeRange[1]}
        />
      )}
      {bubbleText && bubbleRange && (
        <RefBubble
          text={bubbleText}
          x={tr.x}
          y={headY - 16}
          t={t}
          a={bubbleRange[0]}
          b={bubbleRange[1]}
        />
      )}
    </>
  );
};

/* ---- Placed 3D NPC Helper ---- */
const PlacedNpc: React.FC<{
  role: NpcRole;
  wp: Waypoint[];
  t: number;
  a: number;
  b: number;
  scale?: number;
  zIndex?: number;
  defaultFacing?: number;
  isError?: boolean;
  bubbleText?: string;
  bubbleRange?: [number, number];
  bubbleBg?: string;
  bubbleColor?: string;
  emote?: string;
  overrideState?: string;
}> = ({
  role,
  wp,
  t,
  a,
  b,
  scale = 0.72,
  zIndex = 10,
  defaultFacing = 1,
  isError = false,
  bubbleText,
  bubbleRange,
  bubbleBg = '#FFFFFF',
  bubbleColor = '#0F172A',
  emote,
  overrideState,
}) => {
  if (t < a || t >= b) return null;
  const tr = sampleWaypoints(wp, t, defaultFacing);
  const st = overrideState ?? tr.state;
  const effScale = scale * 1.16;
  const baseH = role === 'robot' ? 292 * effScale : 510 * effScale;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: tr.x,
          top: tr.y,
          transform: 'translate(-50%, -100%)',
          zIndex,
          pointerEvents: 'none',
        }}
      >
        <SatireNpcActor
          role={role}
          flipX={tr.facing < 0}
          scale={effScale}
          action={mapNpcMotion(st)}
          isError={isError}
          emote={emote}
        />
      </div>
      {bubbleText && bubbleRange && (
        <RefBubble
          text={bubbleText}
          x={tr.x}
          y={tr.y - baseH - 18}
          t={t}
          a={bubbleRange[0]}
          b={bubbleRange[1]}
          bg={bubbleBg}
          color={bubbleColor}
        />
      )}
    </>
  );
};

/* ---- 10 Exact Reference Backgrounds (scaled 2x) ---- */
const ReferenceBackground: React.FC<{ t: number }> = ({ t }) => {
  const cloudX1 = ((t * 42) % 1400) - 260;
  const cloudX2 = ((t * 28 + 380) % 1420) - 260;
  const blink = Math.floor(t * 4) % 2 === 0;

  // Room (0–7 & 70.5–77.5) — Bookend!
  if (t < 7 || t >= 70.5) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #D4E4F2 0%, #D4E4F2 72%, #D9D2C2 72%, #D9D2C2 100%)',
        }}
      >
        {/* Floor edge highlight */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 752 * S, height: 24, backgroundColor: 'rgba(255,255,255,0.55)' }} />
        {/* Clean daylight window */}
        <div
          style={{
            position: 'absolute',
            left: 120 * S,
            top: 180 * S,
            width: 300,
            height: 400,
            backgroundColor: '#BFE3FF',
            border: '16px solid #FFFFFF',
            borderRadius: 18,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 60,
              left: ((t * 24) % 380) - 100,
              width: 120,
              height: 36,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.82)',
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Parking Street (7–19)
  if (t < 19) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #9AD4FF 0%, #9AD4FF 72%, #6B7280 72%, #6B7280 100%)',
        }}
      >
        <div style={{ position: 'absolute', top: 180 * S, left: cloudX1, width: 160, height: 52, borderRadius: 40, backgroundColor: '#FFFFFF' }} />
        <div style={{ position: 'absolute', top: 300 * S, left: cloudX2, width: 140, height: 46, borderRadius: 40, backgroundColor: '#FFFFFF' }} />
        {/* Red curb strip */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 750 * S, height: 80, backgroundColor: '#EF4444' }} />
        {/* Gate post */}
        <div style={{ position: 'absolute', left: 560 * S, top: 620 * S, width: 28, height: 320, backgroundColor: '#444444', borderRadius: 6 }} />
      </AbsoluteFill>
    );
  }

  // Cafe (19–33)
  if (t < 33) {
    const swing = Math.sin(t * 2.2) * 4;
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #F3D9B5 0%, #F3D9B5 72%, #B98B63 72%, #B98B63 100%)',
        }}
      >
        {[160, 440].map((lx, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: lx * S,
              top: 60 * S,
              transformOrigin: 'top center',
              transform: `rotate(${swing * (i === 0 ? 1 : -1)}deg)`,
            }}
          >
            <div style={{ width: 12, height: 180, backgroundColor: '#555555', margin: '0 auto' }} />
            <div
              style={{
                width: 108,
                height: 60,
                backgroundColor: '#FACC15',
                borderRadius: '60px 60px 12px 12px',
                boxShadow: '0 24px 60px rgba(250,204,21,0.45)',
              }}
            />
          </div>
        ))}
      </AbsoluteFill>
    );
  }

  // Red Alert Siren Room (33–37.5)
  if (t < 37.5) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #5B0F1A 0%, #5B0F1A 72%, #3A0D12 72%, #3A0D12 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 120,
            height: 52,
            background: 'repeating-linear-gradient(45deg, #FACC15 0 36px, #0F172A 36px 72px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            marginLeft: -70,
            top: 220,
            width: 140,
            height: 140,
            borderRadius: '50%',
            backgroundColor: '#EF4444',
            opacity: blink ? 1 : 0.3,
            boxShadow: '0 0 120px 44px rgba(239,68,68,0.85)',
          }}
        />
      </AbsoluteFill>
    );
  }

  // Classroom Wall (37.5–40.5)
  if (t < 40.5) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #2F6B4F 0%, #2F6B4F 72%, #D9D2C2 72%, #D9D2C2 100%)',
        }}
      />
    );
  }

  // Red Carpet Room (40.5–44)
  if (t < 44) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #E4EEF8 0%, #E4EEF8 72%, #D9D2C2 72%, #D9D2C2 100%)',
        }}
      />
    );
  }

  // Promotion Celebration Hall (44–47)
  if (t < 47) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #FDE7F3 0%, #FDE7F3 72%, #F5E9D3 72%, #F5E9D3 100%)',
        }}
      />
    );
  }

  // Command Room Cyber Grid (47–62)
  if (t < 62) {
    return (
      <AbsoluteFill
        style={{
          inset: -120,
          background: 'linear-gradient(180deg, #10203A 0%, #10203A 72%, #1E293B 72%, #1E293B 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            bottom: '28%',
            backgroundImage:
              'linear-gradient(rgba(34,211,238,0.16) 4px, transparent 4px), linear-gradient(90deg, rgba(34,211,238,0.16) 4px, transparent 4px)',
            backgroundSize: '100px 100px',
            backgroundPosition: `0px ${t * 28}px`,
          }}
        />
      </AbsoluteFill>
    );
  }

  // Purple Spotlight Stage (62–70.5)
  return (
    <AbsoluteFill
      style={{
        inset: -120,
        background: 'linear-gradient(180deg, #4C1D95 0%, #4C1D95 72%, #2B1B4A 72%, #2B1B4A 100%)',
      }}
    >
      {[120, 420].map((lx, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: lx * S,
            top: 0,
            width: 240,
            height: 1320,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.34), rgba(255,255,255,0))',
            clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* MAIN REFERENCE-CHOREOGRAPHED FILM (t in seconds: 0 .. 77.28)               */
/* -------------------------------------------------------------------------- */
export const ReferenceStyleFilm: React.FC<{ t: number }> = ({ t }) => {
  const { fps } = useVideoConfig();
  const cam = sampleCamera(t);

  // Ch05 live checklist + horizontal mini-diorama calculation
  const rowIndexFloat = Math.min(4.99, Math.max(0, (t - 48.5) / 2));
  const activeCardIdx = Math.floor(rowIndexFloat);
  const frac = rowIndexFloat - activeCardIdx;
  const trackOffsetX =
    t < 48.5 || activeCardIdx === 0
      ? 300
      : 300 - ((activeCardIdx - 1) + ez(Math.min(frac / 0.35, 1))) * 424;

  const scheduleRows = [
    'Senin: AI ngarang data',
    'Selasa: Server ngambek',
    'Rabu: Kopi rasa sabun',
    'Kamis: Palang macet',
    'Jumat: Audit mingguan',
  ];
  const miniCards: [string, string][] = [
    ['📉', 'Grafik jatuh'],
    ['💨', 'Server berasap'],
    ['🫧', 'Cangkir sabun'],
    ['🪖', 'Antrean macet'],
    ['✅', 'Meja audit'],
  ];

  // Hammer slam animation at 57–58.6s
  const hammerRot =
    t >= 57 && t < 58.6
      ? interpolate(t, [57, 57.5, 58.0], [-42, 0, -8], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#111111' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '540px 1040px',
          transform: `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.scale})`,
        }}
      >
        <ReferenceBackground t={t} />

        {/* ===================== BABAK 1: MEJA BUNDAR OPENER (0–7s) ===================== */}
        {t < 7 && (
          <>
            <RoundTable />
            {t >= 1.5 && (
              <div
                style={{
                  position: 'absolute',
                  left: 160,
                  top: 180,
                  width: 760,
                  backgroundColor: '#0F172A',
                  color: '#FFFFFF',
                  border: '8px solid #0F172A',
                  borderRadius: 36,
                  padding: '22px 34px',
                  fontSize: 50,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  textAlign: 'center',
                  boxShadow: '0 14px 0 #1E293B',
                  zIndex: 10,
                }}
              >
                BERITA HARI INI:
                <br />
                <span style={{ color: '#FACC15' }}>KERJAAN DIINCAR AI</span>
              </div>
            )}
            <PlacedHero
              outfit="casual"
              wp={[[0, 270, '']]}
              t={t}
              a={0}
              b={7}
              scale={0.86}
              zIndex={11}
              badgeText="KAMU"
              badgeRange={[0.2, 7]}
            />
            <PlacedNpc
              role="coworker"
              wp={[
                [2.4, -80, ''],
                [3.8, 100, 'think'],
              ]}
              t={t}
              a={2.4}
              b={7}
              scale={0.78}
              zIndex={12}
              bubbleText="LIAT BERITA INI?!"
              bubbleRange={[3.9, 5.1]}
            />
            <PlacedNpc
              role="robot"
              wp={[
                [3.5, 620, '', 520],
                [4.8, 380, '', 520],
              ]}
              t={t}
              a={3.5}
              b={7}
              scale={0.74}
              zIndex={15}
              bubbleText="Halo, AI 2.0!"
              bubbleRange={[5.0, 6.2]}
              bubbleBg="#0F172A"
              bubbleColor="#38BDF8"
            />
            <PlacedNpc
              role="boss"
              wp={[
                [5.2, 620, ''],
                [6.1, 450, ''],
              ]}
              t={t}
              a={5.2}
              b={7}
              scale={0.78}
              zIndex={12}
              bubbleText="PAKAI AI AJA!"
              bubbleRange={[6.1, 7]}
            />
          </>
        )}

        {/* ===================== BABAK 2: JALAN & PARKIR (7–19s) ===================== */}
        {t >= 7 && t < 19 && (
          <>
            {/* Barrier Gate */}
            <div
              style={{
                position: 'absolute',
                left: 350 * S,
                top: 570 * S,
                width: 300,
                height: 32,
                background:
                  'repeating-linear-gradient(90deg, #EF4444 0 48px, #FFFFFF 48px 96px)',
                border: '6px solid #333333',
                borderRadius: 10,
                transformOrigin: '0 50%',
                transform: `rotate(${t < 14.8 ? -65 : 0}deg)`,
                zIndex: 6,
              }}
            />
            <PlacedHero
              outfit="parking"
              wp={[
                [7, -80, ''],
                [9, 170, ''],
                [10, 170, 'wave'],
                [11.6, 170, 'shake'],
                [13.4, 170, 'think'],
                [16.4, 170, 'think'],
                [17.6, 520, ''],
              ]}
              t={t}
              a={7}
              b={19}
              scale={0.84}
              zIndex={11}
              showWhistle={t >= 10 && t < 11.6}
              badgeText="PALING PAGI · HARI KE-1"
              badgeRange={[8.6, 10.1]}
              bubbleText="PRIIT!"
              bubbleRange={[10.2, 11.5]}
            />
            <PlacedNpc
              role="customer"
              wp={[
                [8, 620, ''],
                [9.6, 380, ''],
                [11.2, 380, ''],
                [11.8, 300, 'shake'],
                [13.4, 300, 'shake'],
                [14.8, 570, ''],
              ]}
              t={t}
              a={8}
              b={15.2}
              scale={0.78}
              zIndex={10}
              bubbleText="Parkir aman?"
              bubbleRange={[9.7, 11.2]}
            />
            <PlacedNpc
              role="robot"
              wp={[[14.6, 270, '', 310]]}
              t={t}
              a={14.6}
              b={16.5}
              scale={0.8}
              zIndex={16}
              bubbleText="CEKREK! AUTO-SCAN!"
              bubbleRange={[14.8, 16.4]}
              bubbleBg="#0F172A"
              bubbleColor="#22C55E"
            />
            {t >= 16.4 && (
              <div
                style={{
                  position: 'absolute',
                  left: 200,
                  top: 340,
                  width: 680,
                  backgroundColor: '#FFFFFF',
                  color: '#0F172A',
                  border: '8px solid #0F172A',
                  borderRadius: 36,
                  padding: '28px 36px',
                  fontSize: 64,
                  fontWeight: 900,
                  fontFamily: 'Georgia, serif',
                  textAlign: 'center',
                  lineHeight: 1.12,
                  boxShadow: '0 14px 0 #0F172A',
                  zIndex: 20,
                }}
              >
                SISTEM
                <br />
                PARKIR BARU
              </div>
            )}
            {t >= 16.8 && (
              <div
                style={{
                  position: 'absolute',
                  left: 170,
                  top: 315,
                  width: 300,
                  height: 300,
                  borderRadius: '50%',
                  border: '14px solid #E11D48',
                  transform: `scale(${1 + Math.sin(t * 9) * 0.08})`,
                  zIndex: 22,
                  pointerEvents: 'none',
                }}
              />
            )}
            <RefStamp
              text="PELUIT: PENSIUN DINI"
              x={68}
              y={380}
              t={t}
              a={17.2}
              b={19}
              fontSize={52}
            />
          </>
        )}

        {/* ===================== BABAK 3: KAFE (19–33s) ===================== */}
        {t >= 19 && t < 33 && (
          <>
            {t >= 22.8 && t < 30.5 && (
              <div
                style={{
                  position: 'absolute',
                  left: 280,
                  top: 155,
                  color: '#FFFFFF',
                  backgroundColor: '#0F172A',
                  border: '8px solid #22D3EE',
                  borderRadius: 24,
                  padding: '10px 30px',
                  fontSize: 52,
                  fontWeight: 900,
                  boxShadow: '0 0 48px #22D3EE',
                  zIndex: 10,
                }}
              >
                AUTO-LATTE 24H
              </div>
            )}
            <PlacedHero
              outfit="barista"
              wp={[
                [19, -80, ''],
                [20.2, 200, ''],
                [22.4, 200, 'jump'],
                [23.2, 200, ''],
                [26.8, 200, 'think'],
                [33, 200, 'think'],
              ]}
              t={t}
              a={19}
              b={33}
              scale={0.85}
              zIndex={11}
              bubbleText="ROBOT GAK PUNYA RASA!"
              bubbleRange={[20.4, 22.5]}
            />
            <PlacedNpc
              role="boss"
              wp={[
                [22.6, 620, ''],
                [24, 440, ''],
              ]}
              t={t}
              a={22.6}
              b={33}
              scale={0.78}
              zIndex={10}
            />
            {/* Robotic Latte Arm sliding in */}
            {t >= 22.6 && t < 30.5 && (
              <div
                style={{
                  position: 'absolute',
                  left: interpolate(t, [22.6, 24], [1280, 960], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  top: 1180,
                  transform: 'translate(-50%, -100%)',
                  zIndex: 13,
                }}
              >
                <svg viewBox="0 0 110 130" width="210">
                  <rect x="34" y="98" width="46" height="28" rx="6" fill="#64748B" stroke="#0F172A" strokeWidth="4" />
                  <path
                    d="M58 102 L34 56 L68 24"
                    stroke="#94A3B8"
                    strokeWidth="14"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="68" cy="24" r="12" fill="#22E5FF" stroke="#0F172A" strokeWidth="4" />
                </svg>
              </div>
            )}
            <PlacedNpc
              role="coworker"
              wp={[
                [23.4, -80, ''],
                [24.6, 90, 'think'],
              ]}
              t={t}
              a={23.4}
              b={33}
              scale={0.76}
              zIndex={12}
              bubbleText="INI SERIUS?!"
              bubbleRange={[25, 26.8]}
              emote="?"
            />
            <PlacedNpc
              role="robot"
              wp={[
                [23.6, 620, '', 420],
                [24.8, 330, '', 420],
              ]}
              t={t}
              a={23.6}
              b={33}
              scale={0.74}
              zIndex={15}
              bubbleText="PRESISI 100%!"
              bubbleRange={[26.8, 28.4]}
              bubbleBg="#0F172A"
              bubbleColor="#38BDF8"
            />
            <PlacedNpc
              role="customer"
              wp={[
                [27, -80, ''],
                [28.2, 430, ''],
              ]}
              t={t}
              a={27}
              b={33}
              scale={0.76}
              zIndex={13}
              bubbleText="Kok agak aneh?"
              bubbleRange={[28.4, 30.2]}
            />
          </>
        )}

        {/* ===================== BABAK 4A: SIREN CHAOS (33–37.5s) ===================== */}
        {t >= 33 && t < 37.5 && (
          <>
            <PlacedHero
              outfit="barista"
              wp={[
                [33, 200, 'shake'],
                [33.4, 200, 'cheer'],
              ]}
              t={t}
              a={33}
              b={37.5}
              scale={0.82}
              zIndex={11}
            />
            <PlacedNpc
              role="robot"
              wp={[[33, 270, 'shake', 420]]}
              t={t}
              a={33}
              b={37.5}
              scale={0.84}
              isError
              zIndex={15}
              bubbleText="BEEP! ERR 503"
              bubbleRange={[33.4, 35.1]}
              bubbleBg="#DC2626"
              bubbleColor="#FEF08A"
            />
            <PlacedNpc
              role="customer"
              wp={[[33, 320, 'cheer']]}
              t={t}
              a={33}
              b={37.5}
              scale={0.78}
              zIndex={12}
              emote="!"
              bubbleText="RASA SABUN!"
              bubbleRange={[35, 37.5]}
              bubbleBg="#FEE2E2"
              bubbleColor="#991B1B"
            />
            <PlacedNpc role="boss" wp={[[33, 445, 'cheer']]} t={t} a={33} b={37.5} scale={0.78} zIndex={12} />
            <PlacedNpc role="coworker" wp={[[33, 88, 'cheer']]} t={t} a={33} b={37.5} scale={0.76} zIndex={12} />
            {/* 3 Cascading Stacked Spam Bubbles */}
            {[34.5, 35.3, 36.1].map((at, i) =>
              t >= at ? (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: (120 + i * 14) * S,
                    top: (118 + i * 64) * S,
                    backgroundColor: '#FFFFFF',
                    color: '#0F172A',
                    border: '6px solid #0F172A',
                    borderRadius: 30,
                    padding: '10px 28px',
                    fontSize: 38,
                    fontWeight: 900,
                    boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
                    zIndex: 25 + i,
                  }}
                >
                  ERROR! PANGGIL MANUSIA!
                </div>
              ) : null
            )}
          </>
        )}

        {/* ===================== BABAK 4B: CHALKBOARD BELUM LULUS (37.5–40.5s) ===================== */}
        {t >= 37.5 && t < 40.5 && (
          <>
            <div
              style={{
                position: 'absolute',
                left: 100,
                top: 200,
                width: 840,
                border: '24px solid #8A5A3A',
                backgroundColor: '#1F4D39',
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 62,
                lineHeight: 1.2,
                textAlign: 'center',
                padding: '32px 24px',
                borderRadius: 16,
                boxShadow: '0 22px 44px rgba(0,0,0,0.35)',
                zIndex: 9,
              }}
            >
              PELAJARAN:
              <br />
              KERJAAN AMAN —
              <br />
              <span style={{ color: '#FACC15' }}>TAHUN KE-2</span>
            </div>
            <RefStamp
              text="BELUM LULUS"
              x={130}
              y={390}
              t={t}
              a={38.5}
              b={40.5}
              rot={-12}
              fontSize={66}
            />
            <PlacedHero
              outfit="barista"
              wp={[
                [37.5, 270, 'think'],
                [38.5, 270, 'jump'],
                [39.1, 270, 'think'],
              ]}
              t={t}
              a={37.5}
              b={40.5}
              scale={0.86}
              zIndex={11}
            />
          </>
        )}

        {/* ===================== BABAK 4C: KARPET MERAH BERBENJOL (40.5–44s) ===================== */}
        {t >= 40.5 && t < 44 && (
          <>
            <RefBadge text="KARPET MERAH" x={540} y={295} t={t} a={40.6} b={44} />
            <PlacedHero
              outfit="barista"
              wp={[
                [40.5, 90, ''],
                [42, 180, ''],
                [42.2, 180, 'jump'],
                [42.9, 180, ''],
              ]}
              t={t}
              a={40.5}
              b={44}
              scale={0.86}
              zIndex={11}
            />
            {/* Red Carpet hiding moving lumps underneath! */}
            <div
              style={{
                position: 'absolute',
                left: 100,
                top: 1300,
                width: 880,
                height: 155,
                backgroundColor: '#DC2626',
                borderRadius: 24,
                border: '8px solid #7F1D1D',
                overflow: 'hidden',
                zIndex: 14,
                boxShadow: '0 22px 38px rgba(15,23,42,0.32)',
              }}
            >
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: 120 + idx * 360 + Math.sin(t * (idx === 0 ? 2.6 : 1.9)) * 110,
                    top: 18,
                    width: 145,
                    height: 118,
                    borderRadius: '50%',
                    backgroundColor: '#EF4444',
                    boxShadow: 'inset 0 -16px #B91C1C',
                  }}
                />
              ))}
            </div>
            <PlacedNpc
              role="boss"
              wp={[
                [41.6, 620, ''],
                [42.6, 440, ''],
              ]}
              t={t}
              a={41.6}
              b={44}
              scale={0.78}
              zIndex={12}
              bubbleText="TOLONG BERESIN!"
              bubbleRange={[42.6, 44]}
            />
          </>
        )}

        {/* ===================== BABAK 4D: PROMOTION CELEBRATION (44–47s) ===================== */}
        {t >= 44 && t < 47 && (
          <>
            <RefStamp
              text="KADER SERIKAT MANUSIA"
              x={95}
              y={145}
              t={t}
              a={44.3}
              b={47}
              rot={-4}
              color="#1E3A8A"
              bg="#FFFFFF"
              fontSize={44}
            />
            <PlacedHero
              outfit="chief"
              wp={[
                [44, 240, 'jump'],
                [44.8, 240, ''],
                [45.2, 240, 'shake'],
                [46.6, 240, ''],
              ]}
              t={t}
              a={44}
              b={47}
              scale={0.86}
              showUnionCard
              zIndex={11}
            />
            <PlacedNpc
              role="coworker"
              wp={[[44, 90, 'cheer']]}
              t={t}
              a={44}
              b={47}
              scale={0.78}
              zIndex={12}
              bubbleText="SELAMAT KETUA!"
              bubbleRange={[44.8, 46.8]}
              bubbleBg="#FEF08A"
            />
            <PlacedNpc
              role="boss"
              wp={[
                [44, 620, ''],
                [45.2, 390, 'cheer'],
              ]}
              t={t}
              a={44}
              b={47}
              scale={0.78}
              zIndex={12}
            />
            <PlacedNpc
              role="robot"
              wp={[[44, 420, '', 500]]}
              t={t}
              a={44}
              b={47}
              scale={0.76}
              zIndex={15}
              bubbleText="Siap diawasi!"
              bubbleRange={[45.6, 47]}
              bubbleBg="#0F172A"
              bubbleColor="#4ADE80"
            />
          </>
        )}

        {/* ===================== BABAK 5: RUANG KENDALI (47–62s) ===================== */}
        {t >= 47 && t < 62 && (
          <>
            {/* Live Progressive Checklist Card */}
            {t >= 47.3 && (
              <div
                style={{
                  position: 'absolute',
                  left: 100,
                  top: 86,
                  width: 880,
                  backgroundColor: 'rgba(255,255,255,0.96)',
                  border: '8px solid #0F172A',
                  borderRadius: 32,
                  padding: '14px 20px',
                  zIndex: 12,
                  boxShadow: '0 18px 36px rgba(0,0,0,0.35)',
                }}
              >
                <div
                  style={{
                    color: '#0F172A',
                    fontWeight: 900,
                    fontSize: 38,
                    textAlign: 'center',
                    marginBottom: 8,
                  }}
                >
                  LAPORAN HARIAN — JADWAL ERROR ROBOT
                </div>
                {scheduleRows.map((label, j) => {
                  const lit = t >= 48.5 + j * 2 && t < 62;
                  return (
                    <div
                      key={label}
                      style={{
                        padding: '6px 20px',
                        fontWeight: 800,
                        fontSize: 36,
                        color: lit ? '#0F172A' : '#64748B',
                        backgroundColor: lit ? '#FACC15' : 'transparent',
                        borderRadius: 14,
                      }}
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Sliding 5-Card Mini-Diorama Strip */}
            {t >= 47.6 && (
              <div
                style={{
                  position: 'absolute',
                  left: 40,
                  top: 585,
                  width: 1000,
                  height: 270,
                  overflow: 'hidden',
                  zIndex: 12,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: 24,
                    transform: `translateX(${trackOffsetX}px)`,
                  }}
                >
                  {miniCards.map(([icon, label], idx) => {
                    const active = t >= 48.5 && idx === activeCardIdx;
                    return (
                      <div
                        key={label}
                        style={{
                          flex: 'none',
                          width: 400,
                          height: 256,
                          borderRadius: 32,
                          backgroundColor: active ? '#FFFFFF' : '#E2E8F0',
                          border: `8px solid ${active ? '#FACC15' : '#94A3B8'}`,
                          textAlign: 'center',
                          color: '#0F172A',
                          fontWeight: 900,
                          fontSize: 38,
                          opacity: active ? 1 : 0.58,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <div style={{ fontSize: 96, lineHeight: 1.05 }}>{icon}</div>
                        <div>{label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* AUDIT & FIX button + falling hammer -> BERES! */}
            {t >= 56 && t < 58 && (
              <div
                style={{
                  position: 'absolute',
                  left: 320,
                  top: 890,
                  backgroundColor: '#EF4444',
                  color: '#FFFFFF',
                  border: '8px solid #0F172A',
                  borderRadius: 28,
                  padding: '12px 44px',
                  fontSize: 50,
                  fontWeight: 900,
                  boxShadow: '0 14px 0 #0F172A',
                  zIndex: 22,
                }}
              >
                AUDIT &amp; FIX
              </div>
            )}
            {t >= 58 && (
              <div
                style={{
                  position: 'absolute',
                  left: 350,
                  top: 890,
                  backgroundColor: '#22C55E',
                  color: '#FFFFFF',
                  border: '8px solid #0F172A',
                  borderRadius: 28,
                  padding: '12px 48px',
                  fontSize: 52,
                  fontWeight: 900,
                  boxShadow: '0 12px 0 #0F172A',
                  transform: `scale(${interpolate(
                    spring({
                      frame: Math.max(0, Math.round((t - 58) * fps)),
                      fps,
                      config: { damping: 12, stiffness: 260 },
                    }),
                    [0, 1],
                    [1.6, 1]
                  )})`,
                  zIndex: 22,
                }}
              >
                BERES! ✓
              </div>
            )}
            {t >= 57 && t < 58.6 && (
              <div
                style={{
                  position: 'absolute',
                  left: 690,
                  top: 810,
                  fontSize: 124,
                  transformOrigin: '80% 80%',
                  transform: `rotate(${hammerRot}deg)`,
                  zIndex: 24,
                }}
              >
                🔨
              </div>
            )}

            {/* Coin & Cash Bonus Rain */}
            {t >= 58 && (
              <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 18 }}>
                {Array.from({ length: 14 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: (i * 157) % 1020,
                      top: (((t - 58) * (360 + (i % 4) * 110) + i * 160) % 2100) - 120,
                      fontSize: 66,
                      transform: `rotate(${t * 140 + i * 35}deg)`,
                    }}
                  >
                    {i % 3 === 0 ? '💵' : '🪙'}
                  </div>
                ))}
              </AbsoluteFill>
            )}

            <PlacedHero
              outfit="chief"
              wp={[
                [47, 240, ''],
                [58, 240, 'jump'],
                [59.2, 240, ''],
              ]}
              t={t}
              a={47}
              b={62}
              scale={0.82}
              zIndex={11}
            />
            <PlacedNpc
              role="coworker"
              wp={[[47, 88, 'think']]}
              t={t}
              a={47}
              b={62}
              scale={0.74}
              zIndex={12}
              bubbleText="Cek laporan ya!"
              bubbleRange={[49, 51.2]}
            />
            <PlacedNpc
              role="boss"
              wp={[
                [47, 365, ''],
                [56, 365, ''],
                [56.6, 460, 'cheer'],
              ]}
              t={t}
              a={47}
              b={62}
              scale={0.76}
              zIndex={12}
              bubbleText="BONUS CAIR!"
              bubbleRange={[58.4, 61.2]}
              bubbleBg="#FACC15"
            />
            <PlacedNpc
              role="robot"
              wp={[[47, 420, 'shake', 630]]}
              t={t}
              a={47}
              b={58}
              scale={0.72}
              isError
              zIndex={15}
              bubbleText="Maaf error!"
              bubbleRange={[51, 53.5]}
              bubbleBg="#DC2626"
              bubbleColor="#FEF08A"
            />
            <PlacedNpc
              role="robot"
              wp={[[58, 420, 'jump', 630]]}
              t={t}
              a={58}
              b={62}
              scale={0.74}
              zIndex={15}
              bubbleText="Normal ✓"
              bubbleRange={[59.8, 62]}
              bubbleBg="#15803D"
              bubbleColor="#FFFFFF"
            />
          </>
        )}

        {/* ===================== BABAK 6A: PANGGUNG SETIR (62–70.5s) ===================== */}
        {t >= 62 && t < 70.5 && (
          <>
            <div
              style={{
                position: 'absolute',
                left: 120,
                top: 200,
                width: 840,
                backgroundColor: '#FFFFFF',
                color: '#0F172A',
                border: '8px solid #0F172A',
                borderRadius: 36,
                padding: '22px 34px',
                fontSize: 58,
                fontWeight: 900,
                lineHeight: 1.15,
                textAlign: 'center',
                boxShadow: '0 14px 0 #0F172A',
                zIndex: 18,
              }}
            >
              MESIN BOLEH NGEBUT,
              <br />
              MANUSIA PEGANG SETIR!
            </div>
            <PlacedHero
              outfit="chief"
              wp={[[62, 270, 'steer']]}
              t={t}
              a={62}
              b={70.5}
              scale={0.86}
              zIndex={11}
            />
            <PlacedNpc
              role="boss"
              wp={[[62, 118, 'cheer']]}
              t={t}
              a={62}
              b={70.5}
              scale={0.78}
              zIndex={12}
            />
            <PlacedNpc
              role="robot"
              wp={[[62, 425, 'hover', 600]]}
              t={t}
              a={62}
              b={70.5}
              scale={0.78}
              zIndex={15}
            />
            {/* Giant Spinning Yellow Steering Wheel */}
            <div
              style={{
                position: 'absolute',
                left: 370,
                top: 1120,
                width: 340,
                height: 340,
                transform: `rotate(${t * 120}deg)`,
                zIndex: 18,
                pointerEvents: 'none',
              }}
            >
              <svg viewBox="0 0 100 100" width="340" height="340">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#FACC15" strokeWidth="9" />
                <path d="M50 10 V90 M10 50 H90" stroke="#FACC15" strokeWidth="7" />
                <circle cx="50" cy="50" r="10" fill="#0F172A" />
              </svg>
            </div>
          </>
        )}

        {/* ===================== BABAK 6B: BOOKEND MEJA BUNDAR + "?" (70.5–77.5s) ===================== */}
        {t >= 70.5 && (
          <>
            <RoundTable />
            <PlacedHero
              outfit="casual"
              wp={[[70.5, 270, '']]}
              t={t}
              a={70.5}
              b={78}
              scale={0.86}
              zIndex={11}
              badgeText="KAMU"
              badgeRange={[70.5, 73.4]}
            />
            <PlacedNpc role="coworker" wp={[[70.5, 70, '']]} t={t} a={70.5} b={78} scale={0.74} zIndex={10} />
            <PlacedNpc role="robot" wp={[[70.5, 168, '', 555]]} t={t} a={70.5} b={78} scale={0.7} zIndex={15} />
            <PlacedNpc role="customer" wp={[[70.5, 372, '']]} t={t} a={70.5} b={78} scale={0.74} zIndex={10} />
            <PlacedNpc role="boss" wp={[[70.5, 472, '']]} t={t} a={70.5} b={78} scale={0.74} zIndex={10} />
            {t >= 73.4 && (
              <div
                style={{
                  position: 'absolute',
                  left: 450,
                  top: 660,
                  width: 180,
                  height: 180,
                  lineHeight: '164px',
                  textAlign: 'center',
                  fontSize: 150,
                  fontWeight: 900,
                  color: '#FACC15',
                  backgroundColor: '#0F172A',
                  border: '12px solid #FACC15',
                  borderRadius: 28,
                  boxShadow: '0 16px 34px rgba(0,0,0,0.38)',
                  zIndex: 25,
                }}
              >
                ?
              </div>
            )}
            {t >= 73.8 && (
              <div
                style={{
                  position: 'absolute',
                  left: 100,
                  top: 210,
                  width: 880,
                  backgroundColor: '#FACC15',
                  color: '#0F172A',
                  border: '8px solid #0F172A',
                  borderRadius: 36,
                  padding: '26px 34px',
                  fontSize: 48,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  textAlign: 'center',
                  boxShadow: '0 14px 0 #0F172A',
                  transform: `scale(${interpolate(
                    spring({
                      frame: Math.max(0, Math.round((t - 73.8) * fps)),
                      fps,
                      config: { damping: 12, stiffness: 250 },
                    }),
                    [0, 1],
                    [0.7, 1]
                  )})`,
                  zIndex: 26,
                }}
              >
                Menurut kamu, kerjaan apa lagi yang katanya kebal AI? Tulis di komentar!
              </div>
            )}
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
