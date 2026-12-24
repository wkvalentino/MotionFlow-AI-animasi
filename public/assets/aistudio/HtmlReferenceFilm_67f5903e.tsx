import React from 'react';
import { AbsoluteFill } from 'remotion';
import { OutfitStyleOverride } from '../data/characterAssets';
import { HeroOutfit } from '../three/heroCharacter3D';
import { Kamu3DCharacter, Support3DCharacter } from './Kamu3DCharacter';

/* -------------------------------------------------------------------------- */
/* Story-paced 3D Animated Film in Remotion                                   */
/* Native stage: 540x960 scaled 2x -> 1080x1920 HD                            */
/* All animations are strictly driven by `t` (seconds) for smooth,            */
/* deterministic frame-accurate playback & MP4 export + seamless 77.28s loop. */
/* -------------------------------------------------------------------------- */

const Y = 720;

const ez = (x: number) => x * x * (3 - 2 * x);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

function alt(t: number, dur: number): number {
  const phase = (t / dur) % 2;
  const u = phase <= 1 ? phase : 2 - phase;
  return ez(u);
}

function popScale(elapsed: number, dur = 0.36): number {
  if (elapsed <= 0) return 0.5;
  if (elapsed >= dur) return 1;
  const p = elapsed / dur;
  const s = 1 + Math.sin(p * Math.PI) * 0.16 * (1 - p);
  return lerp(0.5, 1, ez(p)) * s;
}

function popExitScale(t: number, a: number, b: number, exitDur = 0.28): number {
  if (t < a || t >= b) return 0;
  if (t > b - exitDur) {
    return ez(clamp01((b - t) / exitDur));
  }
  return popScale(t - a);
}

function stampPop(elapsed: number, dur = 0.35): number {
  if (elapsed <= 0) return 2.4;
  if (elapsed >= dur) return 1;
  const p = ez(elapsed / dur);
  return lerp(2.4, 1, p);
}

/* ---- Dynamic Camera Choreography (Start 0s & End 77s match [1.04, 0, 0]) ---- */
interface CamKey {
  t: number;
  s: number;
  x: number;
  y: number;
}

const CAM_KEYS: CamKey[] = [
  { t: 0.0, s: 1.04, x: 0, y: 0 },
  { t: 1.15, s: 1.0, x: 0, y: 0 },
  { t: 1.45, s: 1.07, x: 0, y: 12 }, // Breaking news punch-in
  { t: 3.4, s: 1.03, x: -6, y: 4 },
  { t: 4.75, s: 1.06, x: 4, y: 0 },  // Panic close-up on "Panik? Aku juga!"
  { t: 7.2, s: 1.0, x: 0, y: 0 },
  { t: 10.35, s: 1.02, x: 8, y: 0 },
  { t: 11.2, s: 1.07, x: 12, y: 0 }, // PRIIT! focus
  { t: 12.94, s: 1.0, x: 0, y: 0 },
  { t: 13.7, s: 1.08, x: -14, y: 0 }, // Palang AI & QRIS zoom
  { t: 17.25, s: 1.04, x: 0, y: 0 },
  { t: 19.0, s: 1.01, x: 0, y: 0 },
  { t: 22.4, s: 1.07, x: 0, y: -4 }, // Barista passion jump
  { t: 25.4, s: 1.0, x: 0, y: 0 },
  { t: 26.4, s: 1.07, x: -10, y: 0 }, // Bos + CoffeeRobot reveal
  { t: 30.04, s: 1.02, x: 0, y: 0 },
  { t: 31.3, s: 1.06, x: 4, y: 0 },   // 2x kabur, 2x disalip mesin
  { t: 33.3, s: 1.04, x: 0, y: 0 },
  { t: 36.2, s: 1.07, x: 6, y: 0 },
  { t: 37.65, s: 1.01, x: 0, y: 4 },
  { t: 38.9, s: 1.09, x: 0, y: -6 },  // Eureka burst!
  { t: 41.7, s: 1.0, x: 0, y: 0 },
  { t: 43.2, s: 1.06, x: -6, y: 0 },  // Red carpet & Contract Bos
  { t: 45.05, s: 1.02, x: 0, y: 0 },
  { t: 45.4, s: 1.07, x: 0, y: -4 },  // Ketua celebration
  { t: 47.3, s: 1.01, x: 0, y: 0 },
  { t: 54.0, s: 1.03, x: -4, y: -4 },
  { t: 58.9, s: 1.02, x: 0, y: 0 },
  { t: 59.5, s: 1.09, x: -8, y: 0 },  // Gavel smash impact on "beres!"
  { t: 62.35, s: 1.01, x: 0, y: 0 },
  { t: 65.8, s: 1.06, x: 6, y: 0 },   // Human-in-the-loop steer
  { t: 70.5, s: 1.0, x: 0, y: 0 },
  { t: 74.2, s: 1.03, x: 0, y: 0 },
  { t: 76.85, s: 1.04, x: 0, y: 0 },  // Seamless match to t=0.0!
  { t: 77.5, s: 1.04, x: 0, y: 0 },
];

const CAM_SH: [number, number, number][] = [
  [3.65, 0.36, 4.0],   // Breaking news shock
  [4.65, 0.36, 4.2],   // "Panik? Aku juga!" shake
  [12.94, 0.42, 5.0],  // Barrier arm slam on "plot twist!"
  [17.25, 0.42, 5.0],  // Pensiun dini stamp
  [26.15, 0.36, 3.8],  // Coffee machine drop
  [33.3, 3.9, 2.2],    // Red alarm rumble
  [34.45, 0.4, 4.6],   // Coffee machine error shock
  [38.8, 0.32, 4.2],   // Eureka jump pop
  [59.5, 0.52, 6.8],   // Gavel fix impact!
];

function camAt(t: number): [number, number, number] {
  let k = 0;
  while (k < CAM_KEYS.length - 2 && t >= CAM_KEYS[k + 1].t) k++;
  const A = CAM_KEYS[k];
  const B = CAM_KEYS[k + 1];
  const p = ez(clamp01((t - A.t) / Math.max(0.01, B.t - A.t)));
  let s = lerp(A.s, B.s, p);
  let x = lerp(A.x, B.x, p);
  let y = lerp(A.y, B.y, p);
  for (const h of CAM_SH) {
    if (t >= h[0] && t < h[0] + h[1]) {
      const decay = 1 - (t - h[0]) / h[1];
      x += Math.sin(t * 92) * h[2] * decay;
      y += Math.cos(t * 79) * h[2] * decay;
    }
  }
  return [s, x, y];
}

const HTML_SUBS: [number, number, string][] = [
  [0, 2.05, 'Lihat *berita hari ini*'],
  [2.05, 4.7, 'Kerjaan diincar *AI*'],
  [4.7, 6.25, '*Panik?* Aku juga!'],
  [6.25, 9.35, 'Pindah *tukang parkir*!'],
  [9.35, 12.94, 'Baru seminggu *niup peluit*'],
  [12.94, 15.19, 'Eh... *plot twist!*'],
  [15.19, 18.87, 'Peluit *pensiun dini*'],
  [18.87, 24.97, 'Robot *gak punya rasa*'],
  [24.97, 30.04, 'Bos bawa *lengan robot*'],
  [30.04, 33.34, '2x kabur, *2x disalip mesin*!'],
  [33.34, 35.59, 'Palang nyangkut & *kopi error*!'],
  [35.59, 37.84, 'Semua *panggil manusia*!'],
  [37.84, 42.19, 'Bukan lari, *tapi mengawasi*'],
  [42.19, 44.59, 'Kartu *Pawang Robot AI*'],
  [44.59, 47.3, 'Ketua *Pengawas Robot*!'],
  [47.3, 51.25, 'Jadwal *error* robot'],
  [51.25, 59.15, 'Senin sampai *Jumat*'],
  [59.15, 60.85, 'Audit & *fix*... beres!'],
  [60.85, 62.39, 'Bonus *langsung meluncur*!'],
  [62.39, 73.54, 'Manusia *pegang setir*'],
  [73.54, 75.24, 'Kerjaan apa lagi *kebal AI?*'],
  [75.24, 76.09, 'Tulis di *komentar*!'],
  [76.09, 76.73, 'Kita *bedah bareng*...'],
  [76.73, 77.5, '...*dan jangan lupa*!'],
];

interface LimbPose {
  bdY: number;
  bdX: number;
  bdRot: number;
  lglRot: number;
  lgrRot: number;
  alRot: number;
  arRot: number;
}

function getLimbPose(state: string, t: number, isRobot = false): LimbPose {
  const pose: LimbPose = {
    bdY: -3 * alt(t, 1.2),
    bdX: 0,
    bdRot: 0,
    lglRot: 0,
    lgrRot: 0,
    alRot: 0,
    arRot: 0,
  };

  if (state === 'walk') {
    const leg = alt(t, 0.34);
    pose.lglRot = lerp(-28, 28, leg);
    pose.lgrRot = lerp(28, -28, leg);
    pose.alRot = lerp(24, -24, leg);
    pose.arRot = lerp(-24, 24, leg);
    pose.bdY = -7 * alt(t, 0.17);
  } else if (state === 'talk') {
    pose.arRot = lerp(-45, -110, alt(t, 0.28));
    pose.alRot = lerp(20, 52, alt(t, 0.34));
    pose.bdY = -4 * alt(t, 0.26);
  } else if (state === 'shake') {
    pose.arRot = lerp(-78, -104, alt(t, 0.24));
    pose.alRot = lerp(78, 104, alt(t, 0.24));
    if (isRobot) {
      const p = (t / 0.1) % 1;
      pose.bdX = p < 0.5 ? 4 : -4;
      pose.bdY = p < 0.5 ? -3 : 3;
    }
  } else if (state === 'cheer') {
    pose.alRot = 160;
    pose.arRot = -160;
    pose.bdY = -8 * alt(t, 0.26);
  } else if (state === 'wave') {
    pose.arRot = lerp(-136, -175, alt(t, 0.26));
    pose.bdY = -4 * alt(t, 0.32);
  } else if (state === 'jump') {
    const u = (t * 1.65) % 1;
    const h = 4 * u * (1 - u);
    pose.bdY = -82 * h;
    pose.alRot = 152;
    pose.arRot = -152;
  } else if (state === 'think') {
    pose.bdY = -2 * alt(t, 0.9);
    pose.bdRot = -5;
    pose.arRot = -125;
  } else if (state === 'steer') {
    pose.alRot = 55;
    pose.arRot = -55;
    pose.bdRot = Math.sin(t * 2.6) * 4;
  }
  return pose;
}

/* ---- SVG Fallbacks (only used if browser lacks WebGL2/WebGL) ---- */
const ManSvg: React.FC<{
  top: string;
  pants?: string;
  skin?: string;
  state: string;
  t: number;
  extraTorso?: React.ReactNode;
  hair: React.ReactNode;
}> = ({ top, pants = '#2f3a5a', skin = '#df9870', state, t, extraTorso, hair }) => {
  const p = getLimbPose(state, t, false);
  return (
    <div style={{ position: 'relative', width: 120, height: 190 }}>
      <div
        style={{
          position: 'absolute',
          left: 25,
          bottom: -4,
          width: 70,
          height: 12,
          backgroundColor: 'rgba(0,0,0,0.2)',
          borderRadius: '50%',
        }}
      />
      <div
        style={{
          width: 120,
          height: 190,
          overflow: 'visible',
          transform: `translate(${p.bdX}px, ${p.bdY}px) rotate(${p.bdRot}deg)`,
          transformOrigin: '60px 140px',
        }}
      >
        <svg viewBox="0 0 120 190" width="120" height="190" style={{ overflow: 'visible', display: 'block' }}>
          <g transform={`rotate(${p.lglRot} 47 140)`}>
            <rect x="38" y="140" width="18" height="42" rx="8" fill={pants} />
            <rect x="34" y="176" width="24" height="10" rx="5" fill="#222" />
          </g>
          <g transform={`rotate(${p.lgrRot} 73 140)`}>
            <rect x="64" y="140" width="18" height="42" rx="8" fill={pants} />
            <rect x="62" y="176" width="24" height="10" rx="5" fill="#222" />
          </g>
          <rect x="26" y="86" width="68" height="64" rx="26" fill={top} />
          {extraTorso}
          <g transform={`rotate(${p.alRot} 24 100)`}>
            <rect x="17" y="94" width="14" height="46" rx="7" fill={top} />
            <circle cx="24" cy="142" r="9" fill={skin} />
          </g>
          <g transform={`rotate(${p.arRot} 96 100)`}>
            <rect x="89" y="94" width="14" height="46" rx="7" fill={top} />
            <circle cx="96" cy="142" r="9" fill={skin} />
          </g>
          <circle cx="60" cy="52" r="36" fill={skin} />
          {hair}
          <ellipse cx="47" cy="56" rx="4" ry="5.5" fill="#222" />
          <ellipse cx="73" cy="56" rx="4" ry="5.5" fill="#222" />
          <path d="M48 70q12 12 24 0" stroke="#7a2e2e" strokeWidth="3.5" fill="#fff" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

const Lanyard = (
  <>
    <path d="M44 88l16 40 16-40" stroke="#ff7a1a" strokeWidth="5" fill="none" />
    <rect x="52" y="124" width="16" height="20" rx="3" fill="#fff" stroke="#ff7a1a" strokeWidth="2" />
  </>
);

const KamuHair = <path d="M24 50q-2-34 36-34t36 34q-10-18-36-18t-36 18z" fill="#15151a" />;

type KamuVariant = 'casual' | 'vest' | 'apron' | 'blazer';

const KamuChar: React.FC<{
  variant: KamuVariant;
  state: string;
  t: number;
  facing?: number;
  showFxBadges?: boolean;
  outfitStyleOverride?: OutfitStyleOverride;
  topColor?: string;
  pantsColor?: string;
}> = ({
  variant,
  state,
  t,
  facing = 1,
  showFxBadges = false,
  outfitStyleOverride = 'auto',
  topColor = 'original',
  pantsColor = 'original',
}) => {
  const effective: KamuVariant =
    outfitStyleOverride === 'casual'
      ? 'casual'
      : outfitStyleOverride === 'parking'
        ? 'vest'
        : outfitStyleOverride === 'barista'
          ? 'apron'
          : outfitStyleOverride === 'chief'
            ? 'blazer'
            : variant;

  const outfit3d: HeroOutfit =
    effective === 'vest'
      ? 'parking'
      : effective === 'apron'
        ? 'barista'
        : effective === 'blazer'
          ? 'chief'
          : 'casual';

  const customTop = topColor && topColor !== 'original' ? topColor : null;
  const customPants = pantsColor && pantsColor !== 'original' ? pantsColor : '#2f3a5a';

  const svgFallback = (
    <ManSvg
      top={
        customTop ??
        (effective === 'vest'
          ? '#c8f01e'
          : effective === 'apron'
            ? '#e8d9c4'
            : effective === 'blazer'
              ? '#1e3a8a'
              : '#6d5bd0')
      }
      pants={customPants}
      state={state}
      t={t}
      hair={KamuHair}
      extraTorso={Lanyard}
    />
  );

  return (
    <Kamu3DCharacter
      outfit={outfit3d}
      state={state}
      t={t}
      facing={facing}
      showFxBadges={showFxBadges}
      topColor={topColor}
      pantsColor={pantsColor}
      fallback={svgFallback}
    />
  );
};

/* ---- Supporting Characters in Sculpted 3D matching Hero Style ---- */
const BosChar: React.FC<{ state: string; t: number; facing?: number }> = ({
  state,
  t,
  facing = 1,
}) => (
  <Support3DCharacter
    role="bos"
    state={state}
    t={t}
    facing={facing}
    fallback={
      <ManSvg
        top="#8b8f99"
        state={state}
        t={t}
        hair={<path d="M24 52q0-36 36-36t36 36q-8-16-30-16t-42 16z" fill="#3a3a44" />}
      />
    }
  />
);

const RekanChar: React.FC<{ state: string; t: number; facing?: number }> = ({
  state,
  t,
  facing = 1,
}) => (
  <Support3DCharacter
    role="rekan"
    state={state}
    t={t}
    facing={facing}
    fallback={
      <ManSvg
        top="#f1e4c8"
        state={state}
        t={t}
        hair={<circle cx="60" cy="54" r="38" fill="#f4b6c8" />}
      />
    }
  />
);

const PelChar: React.FC<{ state: string; t: number; facing?: number }> = ({
  state,
  t,
  facing = 1,
}) => (
  <Support3DCharacter
    role="pel"
    state={state}
    t={t}
    facing={facing}
    fallback={
      <ManSvg
        top="#e0a800"
        state={state}
        t={t}
        hair={<path d="M24 50q-2-34 36-34t36 34z" fill="#15151a" />}
      />
    }
  />
);

const RobChar: React.FC<{ error?: boolean; state: string; t: number; facing?: number }> = ({
  error = false,
  state,
  t,
  facing = 1,
}) => (
  <Support3DCharacter
    role="rob"
    state={state}
    t={t}
    facing={facing}
    error={error}
    fallback={
      <div style={{ width: 110, height: 130 }}>
        <svg viewBox="0 0 110 130" width="110" height="130">
          <rect x="25" y="66" width="60" height="44" rx="22" fill="#f4f8ff" />
          <rect x="10" y="14" width="90" height="56" rx="28" fill={error ? '#fecaca' : '#fff'} />
        </svg>
      </div>
    }
  />
);

const CoffeeRobotStation: React.FC<{ t: number; isBroken?: boolean }> = ({
  t,
  isBroken = false,
}) => {
  const armWave = Math.sin(t * (isBroken ? 18 : 3.6)) * (isBroken ? 12 : 16);
  const pourPulse = (t * 2.4) % 1;
  const jitterX = isBroken ? Math.sin(t * 42) * 2.2 : 0;
  return (
    <div
      style={{
        position: 'relative',
        width: 176,
        height: 185,
        pointerEvents: 'none',
        transform: `translateX(${jitterX}px)`,
      }}
    >
      <svg viewBox="0 0 176 185" width="176" height="185" style={{ overflow: 'visible', display: 'block' }}>
        <rect x="6" y="122" width="164" height="60" rx="8" fill="#92400e" stroke="#0F172A" strokeWidth="4" />
        <rect x="2" y="114" width="172" height="16" rx="6" fill="#d97706" stroke="#0F172A" strokeWidth="4" />
        <line x1="20" y1="142" x2="156" y2="142" stroke="#78350f" strokeWidth="4" />
        <line x1="20" y1="160" x2="156" y2="160" stroke="#78350f" strokeWidth="4" />

        <rect x="18" y="42" width="82" height="72" rx="10" fill={isBroken ? '#cbd5e1' : '#e2e8f0'} stroke="#0F172A" strokeWidth="4" />
        <rect x="26" y="50" width="66" height="22" rx="5" fill="#0f172a" />
        <text
          x="59"
          y="65"
          fontSize="10"
          fontWeight="800"
          fill={isBroken ? '#ef4444' : '#22d3ee'}
          textAnchor="middle"
          fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif"
        >
          {isBroken ? 'ERR 503' : 'LATTE OK'}
        </text>
        <circle cx="38" cy="84" r="6" fill="#fff" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="38" y1="84" x2={isBroken ? 43 : 35} y2="79" stroke="#ef4444" strokeWidth="2" />
        <circle cx="82" cy="84" r="4" fill={isBroken ? '#ef4444' : '#22c55e'} stroke="#0F172A" strokeWidth="2" />
        <rect x="44" y="76" width="28" height="10" rx="3" fill="#475569" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="54" y="86" width="8" height="6" rx="2" fill="#334155" />

        {!isBroken && (
          <line
            x1="58"
            y1="92"
            x2="58"
            y2="104"
            stroke="#78350f"
            strokeWidth="4"
            strokeDasharray="6 3"
            strokeDashoffset={-pourPulse * 12}
          />
        )}

        <rect x="46" y="99" width="24" height="15" rx="4" fill="#fff" stroke="#0F172A" strokeWidth="3" />
        <path d="M70 102q7 0 7 5t-7 5" fill="none" stroke="#0F172A" strokeWidth="3" />
        <ellipse cx="58" cy="100" rx="10" ry="3" fill={isBroken ? '#a5f3fc' : '#78350f'} />

        {isBroken
          ? [0, 1, 2, 3].map((i) => {
              const p = (t * 1.1 + i * 0.25) % 1;
              return (
                <circle
                  key={i}
                  cx={46 + i * 8 + Math.sin(t * 6 + i) * 5}
                  cy={94 - p * 48}
                  r={4 + (i % 3) * 1.6}
                  fill="rgba(186,230,253,0.92)"
                  stroke="#0284c7"
                  strokeWidth="2"
                  opacity={1 - p}
                />
              );
            })
          : [0, 1, 2].map((i) => {
              const p = (t * 0.85 + i * 0.33) % 1;
              return (
                <path
                  key={i}
                  d={`M${48 + i * 10} ${94 - p * 32} q-5 -7 0 -14`}
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity={1 - p}
                />
              );
            })}

        <rect x="116" y="98" width="44" height="16" rx="5" fill="#475569" stroke="#0F172A" strokeWidth="3.5" />
        <g transform={`translate(138 100) rotate(${-22 + armWave * 0.45})`}>
          <rect x="-8" y="-44" width="16" height="46" rx="6" fill="#94a3b8" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="0" cy="0" r="9" fill="#38bdf8" stroke="#0F172A" strokeWidth="3" />
          <g transform={`translate(0 -42) rotate(${-66 - armWave * 0.65})`}>
            <rect x="-7" y="-42" width="14" height="44" rx="5" fill="#cbd5e1" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="8" fill={isBroken ? '#ef4444' : '#facc15'} stroke="#0F172A" strokeWidth="3" />
            <g transform="translate(0 -42)">
              <rect x="-10" y="-12" width="20" height="16" rx="4" fill="#f8fafc" stroke="#0F172A" strokeWidth="3" />
              <path d="M-10 -6l-6 -5M10 -6l6 -5" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {isBroken && (
          <g opacity={Math.floor(t * 9) % 2 === 0 ? 1 : 0.2}>
            <path d="M126 16l8-14-3 12 10-4-11 16 2-10z" fill="#facc15" stroke="#0F172A" strokeWidth="2" />
            <path d="M22 30l-8-12 2 10-9-3 10 13-1-8z" fill="#ef4444" stroke="#0F172A" strokeWidth="2" />
          </g>
        )}

        <rect x="44" y="138" width="88" height="22" rx="6" fill="#0F172A" />
        <text
          x="88"
          y="153"
          fontSize="11"
          fontWeight="800"
          fill={isBroken ? '#f87171' : '#facc15'}
          textAnchor="middle"
          fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif"
        >
          {isBroken ? 'RUSAK!' : 'KOPI ROBOT'}
        </text>
      </svg>
    </div>
  );
};

/* ---- Eased Waypoint Engine with Smooth Facing & Velocity Lean ---- */
type WP = [time: number, x: number, state?: string, y?: number, forcedFacing?: number];

interface TrackOut {
  on: boolean;
  x: number;
  y: number;
  state: string;
  facing: number;
  tiltDeg: number;
}

function sampleWp(a: number, b: number, wp: WP[], t: number, f0 = 1): TrackOut {
  let f = f0;
  const fs = wp.map((p, i) => {
    if (p[4] !== undefined) {
      f = p[4];
      return f;
    }
    const n = wp[i + 1];
    if (n && n[1] !== p[1]) f = n[1] > p[1] ? 1 : -1;
    return f;
  });

  let i = 0;
  while (i < wp.length - 1 && t >= wp[i + 1][0]) i++;
  const A = wp[i];
  const N = wp[i + 1];
  let x = A[1];
  let y = A[3] ?? Y;
  let state = A[2] ?? '';
  let tiltDeg = 0;

  let facing = fs[i];
  if (i > 0 && fs[i] !== fs[i - 1]) {
    const turnP = ez(clamp01((t - A[0]) / 0.25));
    facing = lerp(fs[i - 1], fs[i], turnP);
  }

  if (N && t >= A[0]) {
    const dur = Math.max(0.001, N[0] - A[0]);
    const rawP = clamp01((t - A[0]) / dur);
    const p = ez(rawP);
    x = lerp(A[1], N[1], p);
    y = lerp(y, N[3] ?? Y, p);
    if (N[1] !== A[1]) {
      state = 'walk';
      // Derivative of cubic smoothstep: 6 * u * (1 - u) / dur
      const dEase = 6 * rawP * (1 - rawP);
      const vx = ((N[1] - A[1]) / dur) * dEase;
      tiltDeg = Math.max(-5.5, Math.min(5.5, vx * 0.014));
    }
  }
  return { on: t >= a && t < b, x, y, state, facing, tiltDeg };
}

/* ---- Follower & Static Item Primitives ---- */
const Bubble: React.FC<{
  text: string;
  pos: { x: number; y: number };
  dy: number;
  t: number;
  a: number;
  b: number;
  bg?: string;
  color?: string;
  maxWidth?: number;
}> = ({ text, pos, dy, t, a, b, bg = '#fff', color = '#0F172A', maxWidth = 224 }) => {
  if (t < a || t >= b) return null;
  const s = popExitScale(t, a, b, 0.2);
  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 9,
        left: Math.min(425, Math.max(115, pos.x)),
        top: pos.y + dy,
        transform: 'translate(-50%, -100%)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: bg,
          color,
          border: '3px solid #0F172A',
          borderRadius: 18,
          padding: '4px 12px',
          fontWeight: 800,
          fontSize: 21,
          lineHeight: 1.1,
          width: 'max-content',
          maxWidth,
          textAlign: 'center',
          position: 'relative',
          marginBottom: 12,
          transform: `scale(${s})`,
          transformOrigin: 'bottom center',
          boxShadow: '0 4px 10px rgba(15,23,42,0.14)',
        }}
      >
        {text}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -14,
            marginLeft: -8,
            width: 0,
            height: 0,
            border: '8px solid transparent',
            borderTop: '12px solid #0F172A',
          }}
        />
      </div>
    </div>
  );
};

const Badge: React.FC<{ text: string; pos: { x: number; y: number }; dy: number; t: number; a: number; b: number }> = ({
  text,
  pos,
  dy,
  t,
  a,
  b,
}) => {
  if (t < a || t >= b) return null;
  const s = popScale(t - a);
  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 9,
        left: Math.min(425, Math.max(115, pos.x)),
        top: pos.y + dy,
        transform: 'translate(-50%, -100%)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: '#0F172A',
          color: '#FACC15',
          border: '3px solid #FACC15',
          borderRadius: 10,
          padding: '2px 12px',
          fontWeight: 800,
          fontSize: 21,
          whiteSpace: 'nowrap',
          transform: `scale(${s})`,
          transformOrigin: 'bottom center',
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Stamp: React.FC<{
  text: string;
  x: number;
  y: number;
  r?: number;
  t: number;
  a: number;
  b: number;
  bg?: string;
  color?: string;
  borderColor?: string;
  fontSize?: number;
  zIndex?: number;
}> = ({
  text,
  x,
  y,
  r = -8,
  t,
  a,
  b,
  bg = 'rgba(255,255,255,0.94)',
  color = '#e11d48',
  borderColor = '#e11d48',
  fontSize = 28,
  zIndex = 9,
}) => {
  if (t < a || t >= b) return null;
  const s = stampPop(t - a);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        zIndex,
        transform: `rotate(${r}deg) scale(${s})`,
        transformOrigin: 'center center',
        border: `6px solid ${borderColor}`,
        color,
        backgroundColor: bg,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.15,
        padding: '2px 14px',
        borderRadius: 10,
        textAlign: 'center',
        pointerEvents: 'none',
      }}
    >
      {text.split('\n').map((line, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </React.Fragment>
      ))}
    </div>
  );
};

const ComicBurst: React.FC<{
  text: string;
  x: number;
  y: number;
  t: number;
  a: number;
  b: number;
  bg?: string;
  color?: string;
}> = ({ text, x, y, t, a, b, bg = '#facc15', color = '#0F172A' }) => {
  if (t < a || t >= b) return null;
  const elapsed = t - a;
  const s = popExitScale(t, a, b, 0.22);
  const pulse = 1 + Math.sin(elapsed * 14) * 0.05;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        zIndex: 11,
        transform: `translate(-50%, -50%) scale(${s * pulse}) rotate(${Math.sin(elapsed * 8) * 4}deg)`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: bg,
          color,
          border: '4px solid #0F172A',
          borderRadius: 20,
          padding: '4px 14px',
          fontWeight: 800,
          fontSize: 22,
          whiteSpace: 'nowrap',
          boxShadow: '0 5px #0F172A',
        }}
      >
        {text}
      </div>
    </div>
  );
};

const RoundTable: React.FC<{ t?: number }> = ({ t = 0 }) => {
  const steamOffset = ((t / 77.28) * 62) % 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: 44,
        top: 682,
        zIndex: 7,
        width: 452,
        height: 108,
        borderRadius: '50%',
        background: 'radial-gradient(#fff, #d9c9a8)',
        border: '6px solid #b59a6a',
        boxShadow: '0 6px 14px rgba(15,23,42,0.14)',
      }}
    >
      <svg viewBox="0 0 440 100" width="440" height="100" style={{ overflow: 'visible', display: 'block' }}>
        <rect x="148" y="34" width="46" height="30" rx="5" fill="#fef08a" stroke="#0F172A" strokeWidth="3" transform="rotate(-6 171 49)" />
        <line x1="156" y1="44" x2="184" y2="41" stroke="#64748b" strokeWidth="3" />
        <line x1="157" y1="53" x2="180" y2="51" stroke="#64748b" strokeWidth="3" />
        <rect x="256" y="30" width="22" height="22" rx="5" fill="#ffffff" stroke="#0F172A" strokeWidth="3" />
        <path d="M278 35q6 0 6 5t-6 5" fill="none" stroke="#0F172A" strokeWidth="3" />
        <ellipse cx="267" cy="33" rx="8" ry="2.5" fill="#78350f" />
        <path
          d={`M264 ${26 - steamOffset * 12} q-4 -5 0 -10`}
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity={1 - steamOffset}
        />
      </svg>
    </div>
  );
};

const NewspaperProp: React.FC<{ x: number; y: number; t: number; running?: boolean }> = ({
  x,
  y,
  t,
  running = false,
}) => {
  const bob = running ? Math.sin(t * 18) * 3 : Math.sin((t / 77.28) * Math.PI * 2 * 16) * 1.2;
  const tilt = running ? -12 + Math.sin(t * 18) * 4 : -6;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + bob,
        width: 58,
        height: 46,
        zIndex: 6,
        pointerEvents: 'none',
        transform: `rotate(${tilt}deg)`,
        transformOrigin: 'bottom left',
      }}
    >
      <svg viewBox="0 0 58 46" width="58" height="46" style={{ overflow: 'visible', display: 'block' }}>
        <rect x="4" y="6" width="50" height="36" rx="4" fill="#cbd5e1" stroke="#0F172A" strokeWidth="3" />
        <rect x="2" y="2" width="50" height="38" rx="4" fill="#f8fafc" stroke="#0F172A" strokeWidth="3" />
        <rect x="6" y="6" width="42" height="9" rx="2" fill="#0F172A" />
        <text
          x="27"
          y="13"
          textAnchor="middle"
          fill="#facc15"
          fontSize="6.8"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          KORAN PAGI
        </text>
        <rect x="7" y="18" width="16" height="14" rx="2" fill="#ef4444" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="27" y1="20" x2="46" y2="20" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="26" x2="44" y2="26" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="32" x2="40" y2="32" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

const MoverWrap: React.FC<{
  tr: TrackOut;
  w?: number;
  h?: number;
  zIndex?: number;
  noFlip?: boolean;
  children: React.ReactNode;
}> = ({ tr, w = 120, h = 190, zIndex = 5, noFlip = false, children }) => {
  if (!tr.on) return null;
  const flipDir = noFlip ? 1 : tr.facing >= 0 ? 1 : -1;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: w,
        height: h,
        zIndex,
        overflow: 'visible',
        transformOrigin: `${w / 2}px ${h}px`,
        transform: `translate(${tr.x - w / 2}px, ${tr.y - h}px) scaleX(${flipDir}) rotate(${tr.tiltDeg * flipDir}deg)`,
      }}
    >
      {children}
    </div>
  );
};

/* ---- Dynamic Chapter Backgrounds ---- */
const StageBackground: React.FC<{ t: number }> = ({ t }) => {
  const hz = 'repeating-linear-gradient(45deg,#facc15 0 18px,#0f172a 18px 36px)';

  const renderWallFloor = (wall: string, floor: string, extra?: React.ReactNode) => (
    <div
      style={{
        position: 'absolute',
        inset: -60,
        backgroundColor: wall,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 700,
          bottom: 0,
          backgroundColor: floor,
        }}
      />
      {extra}
    </div>
  );

  // Office room (Start 0..7 AND Outro 70.5..77.28 match identically!)
  if (t < 7 || t >= 70.5) {
    const cloudDrift = Math.sin((t / 77.28) * Math.PI * 2) * 18;
    return renderWallFloor(
      '#d4e4f2',
      '#d9d2c2',
      <>
        <i style={{ position: 'absolute', left: 60, top: 692, width: 540, height: 12, background: 'rgba(255,255,255,0.53)' }} />
        <i
          style={{
            position: 'absolute',
            left: 100,
            top: 296,
            width: 146,
            height: 175,
            background: '#bfe3ff',
            border: '8px solid #fff',
            borderRadius: 8,
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 26 + cloudDrift,
              top: 32,
              width: 62,
              height: 22,
              borderRadius: 20,
              background: 'rgba(255,255,255,0.82)',
            }}
          />
          <span style={{ position: 'absolute', left: 0, right: 0, top: 82, height: 8, background: '#fff' }} />
          <span style={{ position: 'absolute', top: 0, bottom: 0, left: 64, width: 8, background: '#fff' }} />
        </i>
      </>
    );
  }

  // Outdoor parking lot (7.2..19)
  if (t < 19) {
    const c1 = lerp(-140, 700, (t / 18) % 1);
    const c2 = lerp(-140, 700, ((t / 28) + 0.35) % 1);
    return renderWallFloor(
      '#9ad4ff',
      '#6b7280',
      <>
        <i
          style={{
            position: 'absolute',
            left: 0,
            top: 180,
            width: 88,
            height: 28,
            background: '#fff',
            borderRadius: 20,
            transform: `translateX(${c1}px)`,
          }}
        />
        <i
          style={{
            position: 'absolute',
            left: 100,
            top: 292,
            width: 76,
            height: 24,
            background: '#fff',
            borderRadius: 20,
            transform: `translateX(${c2}px)`,
          }}
        />
        <i style={{ position: 'absolute', left: 60, top: 750, width: 540, height: 40, background: '#ef4444' }} />
        {[110, 220, 330, 440, 540].map((lx) => (
          <i key={lx} style={{ position: 'absolute', left: lx, top: 816, width: 64, height: 10, borderRadius: 6, background: 'rgba(255,255,255,0.7)' }} />
        ))}
      </>
    );
  }

  // Cozy cafe with gently swaying pendant lamps (19..33.3)
  if (t < 33.3) {
    const swayL = Math.sin(t * 2.1) * 4.5;
    const swayR = Math.sin(t * 2.1 + 1.1) * 4.5;
    return renderWallFloor(
      '#f3d9b5',
      '#b98b63',
      <>
        <div
          style={{
            position: 'absolute',
            left: 74,
            top: 120,
            width: 54,
            height: 120,
            transformOrigin: '27px 0px',
            transform: `rotate(${swayL}deg)`,
          }}
        >
          <i style={{ position: 'absolute', left: 24, top: 0, width: 6, height: 90, background: '#555' }} />
          <i style={{ position: 'absolute', left: 0, top: 90, width: 54, height: 30, background: '#facc15', borderRadius: '30px 30px 6px 6px' }} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 486,
            top: 120,
            width: 54,
            height: 120,
            transformOrigin: '27px 0px',
            transform: `rotate(${swayR}deg)`,
          }}
        >
          <i style={{ position: 'absolute', left: 24, top: 0, width: 6, height: 90, background: '#555' }} />
          <i style={{ position: 'absolute', left: 0, top: 90, width: 54, height: 30, background: '#facc15', borderRadius: '30px 30px 6px 6px' }} />
        </div>
        <i
          style={{
            position: 'absolute',
            left: 245,
            top: 296,
            width: 170,
            height: 98,
            background: '#2c3e2f',
            border: '6px solid #78350f',
            borderRadius: 10,
            opacity: 0.78,
          }}
        >
          <span style={{ display: 'block', color: '#fef08a', fontSize: 16, fontWeight: 800, textAlign: 'center', marginTop: 10, fontStyle: 'normal' }}>
            MENU KOPI
          </span>
          <span style={{ display: 'block', color: '#f8fafc', fontSize: 13, fontWeight: 600, textAlign: 'center', lineHeight: 1.5, fontStyle: 'normal' }}>
            Espresso · Latte<br />Cappuccino · Teh
          </span>
        </i>
      </>
    );
  }

  // Red alarm room with sweeping siren beam (33.3..37.65)
  if (t < 37.65) {
    const bl = Math.floor(t * 5) % 2 === 0 ? 1 : 0.3;
    const sweep = Math.sin(t * 6.5) * 28;
    return renderWallFloor(
      '#5b0f1a',
      '#3a0d12',
      <>
        <i style={{ position: 'absolute', left: 60, top: 60, width: 540, height: 26, background: hz }} />
        <i
          style={{
            position: 'absolute',
            left: 190,
            top: 135,
            width: 280,
            height: 540,
            background: 'linear-gradient(rgba(239,68,68,0.38), rgba(239,68,68,0))',
            clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)',
            transformOrigin: '50% 0%',
            transform: `rotate(${sweep}deg)`,
          }}
        />
        <i
          style={{
            position: 'absolute',
            left: 295,
            top: 102,
            width: 64,
            height: 64,
            background: '#ef4444',
            borderRadius: '50%',
            opacity: bl,
            boxShadow: '0 0 55px 18px #ef4444',
          }}
        />
      </>
    );
  }

  if (t < 41.7) return renderWallFloor('#2f6b4f', '#d9d2c2');
  if (t < 45.05) return renderWallFloor('#e4eef8', '#d9d2c2');
  if (t < 47.3) return renderWallFloor('#fde7f3', '#f5e9d3');

  // Control Room with sweeping cyan scanline & live blinking server racks (47.3..62.4)
  if (t < 62.4) {
    const ledOn = Math.floor(t * 4) % 2 === 0;
    const radarY = lerp(70, 680, (t * 0.45) % 1);
    return renderWallFloor(
      '#10203a',
      '#1e293b',
      <>
        <i
          style={{
            position: 'absolute',
            left: 60,
            top: 60,
            width: 540,
            height: 640,
            backgroundImage:
              'linear-gradient(rgba(34,211,238,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(34,211,238,0.14) 2px, transparent 2px)',
            backgroundSize: '50px 50px',
          }}
        />
        <i
          style={{
            position: 'absolute',
            left: 60,
            top: radarY,
            width: 540,
            height: 6,
            background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.55), transparent)',
          }}
        />
        {[82, 518].map((rx, idx) => (
          <i
            key={rx}
            style={{
              position: 'absolute',
              left: rx,
              top: 470,
              width: 62,
              height: 230,
              background: '#0f172a',
              border: '3px solid #334155',
              borderRadius: 6,
              opacity: 0.72,
            }}
          >
            {[20, 56, 92, 128, 164].map((ry, j) => (
              <span
                key={ry}
                style={{
                  position: 'absolute',
                  left: 8,
                  right: 8,
                  top: ry,
                  height: 18,
                  borderRadius: 3,
                  background: '#1e293b',
                  borderLeft: `6px solid ${(j + idx) % 2 === 0 ? (ledOn ? '#22d3ee' : '#0ea5e9') : (ledOn ? '#ef4444' : '#22c55e')}`,
                }}
              />
            ))}
          </i>
        ))}
      </>
    );
  }

  // Stage Spotlight (62.4..70.5)
  const beamL = Math.sin(t * 1.6) * 8;
  const beamR = -Math.sin(t * 1.6) * 8;
  return renderWallFloor(
    '#4c1d95',
    '#2b1b4a',
    <>
      <i
        style={{
          position: 'absolute',
          left: 120,
          top: 60,
          width: 140,
          height: 640,
          background: 'linear-gradient(rgba(255,255,255,0.34), rgba(255,255,255,0))',
          clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
          transformOrigin: '50% 0%',
          transform: `rotate(${beamL}deg)`,
        }}
      />
      <i
        style={{
          position: 'absolute',
          left: 400,
          top: 60,
          width: 140,
          height: 640,
          background: 'linear-gradient(rgba(250,204,21,0.28), rgba(255,255,255,0))',
          clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
          transformOrigin: '50% 0%',
          transform: `rotate(${beamR}deg)`,
        }}
      />
    </>
  );
};

/* ---- Main Story-Synced 3D Video Component ---- */
export const HtmlReferenceFilm: React.FC<{
  t: number;
  showDisclaimer?: boolean;
  showSubtitles?: boolean;
  disclaimerText?: string;
  subtitleText?: string;
  subtitleHighlight?: string;
  outfitStyleOverride?: OutfitStyleOverride;
  topColor?: string;
  pantsColor?: string;
}> = ({
  t,
  showDisclaimer = true,
  showSubtitles = true,
  disclaimerText = 'Simulasi kocak, pelajarannya nyata!',
  subtitleText,
  subtitleHighlight,
  outfitStyleOverride = 'auto',
  topColor = 'original',
  pantsColor = 'original',
}) => {
  const [cs, cx, cy] = camAt(t);

  /* --- BABAK 1 (0..7.2s): Seamless from Outro -> Rekan brings morning news -> Kamu panics & dashes --- */
  const k1 = sampleWp(
    0,
    7.2,
    [
      [0, 286, 'think', Y, -1],
      [2.0, 286, 'think', Y, -1],
      [2.65, 340, 'talk', Y, -1],
      [3.7, 340, 'shake', Y, -1],
      [5.45, 340, 'think', Y, 1],
      [6.15, 340, 'talk', Y, 1],
      [6.35, 590, 'walk', Y, 1],
    ],
    t,
    -1
  );
  const rk1 = sampleWp(
    0,
    7.2,
    [
      [0, 122, 'talk', Y, 1],
      [2.0, 122, 'talk', Y, 1],
      [3.15, 135, 'talk', Y, 1],
      [5.0, 135, 'shake', Y, 1],
    ],
    t,
    1
  );

  /* --- BABAK 2 (7.2..19s): SOLO KAMU + Auto-Scan Parking Gate --- */
  const k2 = sampleWp(
    7.2,
    19,
    [
      [7.2, -80, 'walk'],
      [8.65, 152, 'talk', Y, 1],
      [10.2, 152, 'wave', Y, 1],
      [12.94, 152, 'shake', Y, 1],
      [15.4, 152, 'think', Y, 1],
      [17.45, 152, 'shake', Y, 1],
    ],
    t,
    1
  );

  /* --- BABAK 3 & 4A awal (19..33.3s): Barista -> 2 Hari Kemudian -> Bos Robot -> 2x Disalip Mesin --- */
  const k3 = sampleWp(
    19,
    33.3,
    [
      [19, -80, 'walk'],
      [20.3, 235, 'talk', Y, 1],
      [22.3, 235, 'jump', Y, 1],
      [23.5, 235, 'talk', Y, 1],
      [25.3, 84, 'shake', Y, 1],
      [30.04, 84, 'think', Y, 1],
    ],
    t,
    1
  );
  const bs3 = sampleWp(
    25.8,
    33.3,
    [
      [25.8, 620, 'walk'],
      [26.85, 252, 'talk', Y, -1],
      [30.04, 252, 'cheer', Y, -1],
    ],
    t,
    -1
  );

  /* --- BABAK 4A Alarm Room (33.3..37.65s): Palang Nyangkut -> Mesin Kopi Error -> Panggil Manusia --- */
  const k4 = sampleWp(33.3, 37.65, [[33.3, 96, 'think', Y, 1], [35.75, 96, 'cheer', Y, 1]], t, 1);
  const pl4 = sampleWp(33.3, 37.65, [[33.3, 266, 'shake', Y, 1], [35.75, 266, 'talk', Y, -1]], t, 1);
  const rb4 = sampleWp(33.3, 37.65, [[33.3, 432, 'shake', 710, -1]], t, -1);

  /* --- BABAK 4B (37.65..41.7s): SOLO KAMU Eureka at Chalkboard --- */
  const k5 = sampleWp(
    37.65,
    41.7,
    [
      [37.65, 270, 'think', Y, 1],
      [38.8, 270, 'jump', Y, 1],
      [39.85, 270, 'talk', Y, 1],
    ],
    t,
    1
  );

  /* --- BABAK 4C (41.7..45.05s): Red Carpet + Bos + Contract Signing + Calm Handshake Deal --- */
  const k6 = sampleWp(
    41.7,
    45.05,
    [
      [41.7, 110, 'walk', Y, 1],
      [42.55, 178, 'talk', Y, 1],
      [43.65, 206, 'talk', Y, 1],
      [44.1, 206, 'cheer', Y, 1],
    ],
    t,
    1
  );
  const bs6 = sampleWp(
    41.85,
    45.05,
    [
      [41.85, 620, 'walk', Y, -1],
      [42.7, 362, 'shake', Y, -1],
      [43.65, 334, 'talk', Y, -1],
    ],
    t,
    -1
  );

  /* --- BABAK 4D (45.05..47.3s): Promotion! Kamu (Chief Blazer) + Rekan cheering --- */
  const k7 = sampleWp(45.05, 47.3, [[45.05, 170, 'jump', Y, 1], [46.05, 170, 'cheer', Y, 1]], t, 1);
  const rk7 = sampleWp(45.05, 47.3, [[45.05, 370, 'cheer', Y, -1], [46.2, 370, 'talk', Y, -1]], t, -1);

  /* --- BABAK 5 (47.3..62.39s): Jadwal Error! ONLY Kamu + Robot AI 2.0 --- */
  const k8_sched = sampleWp(
    47.3,
    62.39,
    [
      [47.3, 165, 'think', Y, 1],
      [51.25, 165, 'talk', Y, 1],
      [59.0, 165, 'talk', Y, 1],
      [59.85, 165, 'jump', Y, 1],
      [60.85, 165, 'cheer', Y, 1],
    ],
    t,
    1
  );
  const rb8 = sampleWp(47.3, 62.39, [[47.3, 385, 'shake', 710, -1], [60.05, 385, 'jump', 710, -1]], t, -1);

  /* --- BABAK 6A (62.39..70.5s): Steering Wheel! Kamu + Happy Robot --- */
  const k8 = sampleWp(62.39, 70.5, [[62.39, 195, 'steer', Y, 1]], t, 1);
  const rb10 = sampleWp(62.39, 70.5, [[62.39, 385, 'talk', 710, -1], [67.0, 385, 'cheer', 710, -1]], t, -1);

  /* --- BABAK 6B (70.5..77.28s): Bookend Outro -> Rekan sprints in with morning paper -> Loops to t=0! --- */
  const k9 = sampleWp(
    70.5,
    78,
    [
      [70.5, 270, 'talk', Y, 1],
      [73.45, 270, 'wave', Y, 1],
      [75.95, 270, 'walk', Y, 1],
      [76.55, 286, 'think', Y, -1],
      [77.28, 286, 'think', Y, -1],
    ],
    t,
    1
  );
  const rk9 = sampleWp(
    70.5,
    78,
    [
      [70.5, 98, 'talk', Y, 1],
      [73.45, 98, 'cheer', Y, 1],
      [75.15, 98, 'walk', Y, -1],
      [75.85, -85, 'walk', Y, -1],
      [76.08, -85, 'walk', Y, 1],
      [77.0, 122, 'talk', Y, 1],
      [77.28, 122, 'talk', Y, 1],
    ],
    t,
    1
  );
  const rb11 = sampleWp(
    70.5,
    76.25,
    [
      [70.5, 434, 'talk', 716, -1],
      [73.45, 434, 'cheer', 716, -1],
      [75.3, 434, 'walk', 716, 1],
      [76.2, 630, 'walk', 716, 1],
    ],
    t,
    -1
  );

  // Ch05 card track synced cleanly to Senin..Jumat VO (51.25s .. 59.15s)
  const f = Math.min(4.99, Math.max(0, (t - 51.25) / 1.58));
  const activeCard = Math.floor(f);
  const fr = f - activeCard;
  const trackX =
    150 - (t < 51.25 || activeCard === 0 ? 0 : activeCard - 1 + ez(Math.min(fr / 0.42, 1))) * 212;

  const fallbackSub = HTML_SUBS.find((u) => t >= u[0] && t < u[1]);
  const tagOpacity = !showDisclaimer ? 0 : t < 9.5 ? 1 : Math.max(0, 1 - (t - 9.5) / 0.4);

  // Red carpet unroll progress in 4C (smooth 0.85s unroll)
  const carpetProgress = t >= 41.7 && t < 45.05 ? ez(clamp01((t - 41.7) / 0.85)) : 0;

  // Parking barrier arm bounce synced to "eh... plot twist!" (12.94..13.56)
  const barrierElapsed = t - 12.94;
  let barrierDeg = 72;
  if (barrierElapsed >= 0) {
    const p = clamp01(barrierElapsed / 0.62);
    const bounce = p < 1 ? Math.sin(p * Math.PI * 2.5) * 7 * (1 - p) : 0;
    barrierDeg = lerp(72, 0, ez(p)) + bounce;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#111', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 540,
          height: 960,
          overflow: 'hidden',
          backgroundColor: '#111',
          transformOrigin: '0 0',
          transform: 'scale(2)',
          fontFamily: "'Baloo 2', 'Trebuchet MS', sans-serif",
        }}
      >
        {/* Camera Layer */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '270px 520px',
            transform: `translate(${cx}px, ${cy}px) scale(${cs})`,
          }}
        >
          <StageBackground t={t} />

          {/* ---- BABAK 1: Office Hook & Breaking News (0..7.2) ---- */}
          {t < 7.2 && <RoundTable t={t} />}
          {t >= 3.6 && t < 5.65 && (
            <svg
              viewBox="0 0 540 960"
              width="540"
              height="960"
              style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', opacity: 0.4 }}
            >
              {Array.from({ length: 14 }).map((_, i) => {
                const ang = (i / 14) * Math.PI * 2 + Math.floor(t * 7) * 0.15;
                return (
                  <line
                    key={i}
                    x1={270 + Math.cos(ang) * 165}
                    y1={560 + Math.sin(ang) * 165}
                    x2={270 + Math.cos(ang) * 340}
                    y2={560 + Math.sin(ang) * 340}
                    stroke="#ef4444"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          )}
          <MoverWrap tr={k1} noFlip>
            <KamuChar
              variant="casual"
              state={k1.state}
              t={t}
              facing={k1.facing}
              showFxBadges={false}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          {t >= 0.7 && t < 7.2 && (
            <div
              style={{
                position: 'absolute',
                left: 65,
                top: 74,
                zIndex: 5,
                width: 410,
                backgroundColor: '#0F172A',
                color: '#fff',
                border: '4px solid #0F172A',
                borderRadius: 18,
                padding: '8px 14px 10px',
                fontWeight: 800,
                textAlign: 'center',
                boxShadow: '0 6px #020617',
                transform: `scale(${popExitScale(t, 0.7, 7.2, 0.25)})`,
                transformOrigin: 'bottom center',
                overflow: 'hidden',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    backgroundColor: '#ef4444',
                    color: '#fff',
                    fontSize: 13,
                    padding: '1px 8px',
                    borderRadius: 6,
                    opacity: Math.floor(t * 3) % 2 === 0 ? 1 : 0.65,
                  }}
                >
                  ● LIVE
                </span>
                <span style={{ color: '#facc15', fontSize: 15, letterSpacing: 1 }}>BREAKING NEWS</span>
              </div>
              <div style={{ fontSize: 25, lineHeight: 1.2 }}>
                BERITA HARI INI:<br />KERJAAN DIINCAR AI
              </div>
              <div
                style={{
                  marginTop: 6,
                  backgroundColor: '#1e293b',
                  borderRadius: 6,
                  padding: '2px 8px',
                  fontSize: 13,
                  color: '#38bdf8',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
              >
                <div style={{ transform: `translateX(${lerp(60, -240, ((t - 0.7) / 6.3) % 1)}px)` }}>
                  ⚡ UPDATE: KASIR, PARKIR &amp; BARISTA MULAI DICOBA PAKAI ROBOT ⚡
                </div>
              </div>
            </div>
          )}
          <MoverWrap tr={rk1} noFlip>
            <RekanChar state={rk1.state} t={t} facing={rk1.facing} />
          </MoverWrap>
          {t < 6.4 && <NewspaperProp x={rk1.x + 26} y={rk1.y - 134} t={t} />}
          <Bubble text="LIAT BERITA INI?!" pos={rk1} dy={-216} t={t} a={0.5} b={3.9} />
          <Bubble text="WADUH, PANIK!" pos={k1} dy={-216} t={t} a={4.65} b={6.25} bg="#fee2e2" />
          <ComicBurst text="💡 CARI KERJA AMAN!" x={340} y={465} t={t} a={6.2} b={7.2} />

          {/* ---- BABAK 2: SOLO Kamu + Palang Otomatis (7.2..19) ---- */}
          <MoverWrap tr={k2} noFlip>
            <KamuChar
              variant="vest"
              state={k2.state}
              t={t}
              facing={k2.facing}
              showFxBadges={false}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <Badge text="HARI KE-1 · PARKIR" pos={k2} dy={-218} t={t} a={7.7} b={10.3} />
          <Bubble text="PRIIT!" pos={k2} dy={-216} t={t} a={10.4} b={12.85} />
          {t >= 10.45 && t < 12.85 && (
            <svg
              viewBox="0 0 80 80"
              width="70"
              height="70"
              style={{ position: 'absolute', left: 214, top: 530, zIndex: 9, pointerEvents: 'none' }}
            >
              {[0, 1, 2].map((i) => {
                const p = (t * 2.1 + i * 0.33) % 1;
                return (
                  <path
                    key={i}
                    d={`M${14 + i * 14} ${24 - i * 4} a${18 + i * 10} ${24 + i * 8} 0 0 1 0 ${32 + i * 8}`}
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    opacity={1 - p}
                  />
                );
              })}
            </svg>
          )}
          {t >= 7.2 && t < 19 && (
            <>
              {/* Barrier Arm hinged directly into Kiosk Pivot Hub */}
              <div
                style={{
                  position: 'absolute',
                  left: 294,
                  top: 568,
                  zIndex: 4,
                  width: 158,
                  height: 16,
                  borderRadius: 6,
                  background: 'repeating-linear-gradient(90deg,#ef4444 0 22px,#fff 22px 44px)',
                  border: '3px solid #0F172A',
                  transformOrigin: '150px 8px',
                  transform: `rotate(${barrierDeg}deg)`,
                }}
              />
              {/* Sweeping Cyan Laser Scan Curtain */}
              {t >= 13.4 && t < 17.25 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 290,
                    top: 576 + ez(alt(t - 13.4, 0.95)) * 110,
                    zIndex: 6,
                    width: 156,
                    height: 6,
                    background: 'linear-gradient(90deg, transparent, #22d3ee, #fff, #22d3ee, transparent)',
                    pointerEvents: 'none',
                  }}
                />
              )}
              {/* Holographic QRIS Payment Chip */}
              {t >= 14.9 && t < 17.45 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 312,
                    top: 468 - ez(clamp01((t - 14.9) / 0.65)) * 10,
                    zIndex: 10,
                    backgroundColor: '#0F172A',
                    color: '#4ade80',
                    border: '3px solid #22d3ee',
                    borderRadius: 12,
                    padding: '3px 10px',
                    fontSize: 16,
                    fontWeight: 800,
                    transform: `scale(${popExitScale(t, 14.9, 17.45, 0.24)})`,
                  }}
                >
                  QRIS · RP 5.000 ✓
                </div>
              )}
              {/* Kiosk soft floor shadow */}
              <div
                style={{
                  position: 'absolute',
                  left: 438,
                  top: 713,
                  width: 70,
                  height: 14,
                  borderRadius: '50%',
                  background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.28) 0%, rgba(15,23,42,0) 100%)',
                  zIndex: 4,
                  pointerEvents: 'none',
                }}
              />
              {/* Auto-Scan Kiosk Post */}
              <div
                style={{
                  position: 'absolute',
                  left: 446,
                  top: 538,
                  zIndex: 5,
                  width: 54,
                  height: 182,
                  backgroundColor: '#FACC15',
                  border: '4px solid #0F172A',
                  borderRadius: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingTop: 8,
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: '#0F172A',
                    border: '3px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: t >= 12.94 ? '#ef4444' : '#38bdf8',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      width: 38,
                      padding: '3px 0',
                      borderRadius: 4,
                      backgroundColor: '#0F172A',
                      color: t >= 12.94 ? '#facc15' : '#4ade80',
                      fontSize: 9,
                      fontWeight: 800,
                      textAlign: 'center',
                      lineHeight: 1.1,
                    }}
                  >
                    {t >= 12.94 ? 'SCAN AI' : 'OPEN'}
                  </div>
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: '#64748b',
                    border: '2.5px solid #0F172A',
                  }}
                />
                <div
                  style={{
                    width: 30,
                    height: 60,
                    borderRadius: 4,
                    background: 'repeating-linear-gradient(45deg,#0F172A 0 6px,#FACC15 6px 12px)',
                    border: '2px solid #0F172A',
                  }}
                />
              </div>
            </>
          )}
          {/* Camera Shutter Flash at 12.94 ("eh... plot twist!") */}
          {t >= 12.94 && t < 13.26 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#fff',
                opacity: 1 - (t - 12.94) / 0.32,
                zIndex: 25,
                pointerEvents: 'none',
              }}
            />
          )}
          {t >= 14.35 && t < 19 && (
            <div
              style={{
                position: 'absolute',
                left: 90,
                top: 66,
                zIndex: 12,
                width: 360,
                fontSize: 25,
                fontFamily: 'Georgia, serif',
                backgroundColor: '#fff',
                color: '#0F172A',
                border: '4px solid #0F172A',
                borderRadius: 18,
                padding: '8px 14px',
                fontWeight: 800,
                textAlign: 'center',
                boxShadow: '0 6px #0F172A',
                lineHeight: 1.2,
                transform: `scale(${popExitScale(t, 14.35, 19, 0.25)})`,
                transformOrigin: 'bottom center',
              }}
            >
              SISTEM PARKIR BARU<br />KAMERA &amp; BAYAR MANDIRI
            </div>
          )}
          <Stamp text="PELUIT: PENSIUN DINI" x={110} y={248} r={-6} fontSize={24} t={t} a={17.2} b={19} />

          {/* ---- BABAK 3 & 4A awal: Kafe Barista (19..33.3) ---- */}
          <MoverWrap tr={k3} noFlip>
            <KamuChar
              variant="apron"
              state={k3.state}
              t={t}
              facing={k3.facing}
              showFxBadges={t >= 22.2 && t < 23.5}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <Bubble text="ROBOT GAK PUNYA RASA!" pos={k3} dy={-242} t={t} a={21.4} b={24.85} />
          {t >= 19.6 && t < 24.95 && (
            <div
              style={{
                position: 'absolute',
                left: 115,
                top: 74,
                zIndex: 5,
                width: 310,
                backgroundColor: '#78350f',
                color: '#fef08a',
                border: '4px solid #0F172A',
                borderRadius: 14,
                padding: '8px 14px',
                fontWeight: 800,
                fontSize: 24,
                textAlign: 'center',
                boxShadow: '0 5px #0F172A',
                transform: `scale(${popExitScale(t, 19.6, 24.95, 0.25)})`,
                transformOrigin: 'bottom center',
              }}
            >
              ☕ KOPI SENTUHAN HATI
            </div>
          )}
          {t >= 24.95 && t < 26.15 && (
            <div
              style={{
                position: 'absolute',
                left: 130,
                top: 86,
                zIndex: 14,
                width: 280,
                backgroundColor: '#0F172A',
                color: '#FACC15',
                border: '4px solid #FACC15',
                borderRadius: 14,
                padding: '6px 14px',
                fontWeight: 800,
                fontSize: 23,
                textAlign: 'center',
                transform: `scale(${popExitScale(t, 24.95, 26.15, 0.22)})`,
              }}
            >
              ⏭️ 2 HARI KEMUDIAN...
            </div>
          )}

          <MoverWrap tr={bs3} noFlip>
            <BosChar state={bs3.state} t={t} facing={bs3.facing} />
          </MoverWrap>
          <Bubble text="PAKAI LENGAN ROBOT!" pos={bs3} dy={-218} maxWidth={172} t={t} a={26.9} b={29.95} />

          {t >= 26.15 && t < 33.3 && (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: 354,
                  top: 711,
                  width: 164,
                  height: 16,
                  borderRadius: '50%',
                  background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.26) 0%, rgba(15,23,42,0) 100%)',
                  opacity: ez(clamp01((t - 26.15) / 0.65)),
                  zIndex: 2,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 356,
                  top: 545,
                  zIndex: 3,
                  transformOrigin: 'top left',
                  transform: `translateX(${lerp(180, 0, ez(clamp01((t - 26.15) / 0.8)))}px) scale(0.92)`,
                }}
              >
                <CoffeeRobotStation t={t} isBroken={false} />
              </div>
            </>
          )}
          {t >= 26.15 && t < 30.04 && (
            <div
              style={{
                position: 'absolute',
                left: 120,
                top: 82,
                zIndex: 5,
                width: 300,
                textAlign: 'center',
                color: '#fff',
                backgroundColor: '#0f172a',
                border: '4px solid #22d3ee',
                borderRadius: 14,
                padding: '4px 14px',
                fontWeight: 800,
                fontSize: 25,
                transform: `scale(${popScale(t - 26.15, 0.42)})`,
                transformOrigin: 'bottom center',
              }}
            >
              AUTO-LATTE 24 JAM
            </div>
          )}
          {t >= 30.04 && t < 33.3 && (
            <div
              style={{
                position: 'absolute',
                left: 65,
                top: 70,
                zIndex: 12,
                width: 410,
                textAlign: 'center',
                color: '#fff',
                backgroundColor: '#0F172A',
                border: '4px solid #FACC15',
                borderRadius: 16,
                padding: '8px 12px',
                fontWeight: 800,
                boxShadow: '0 6px #020617',
                transform: `scale(${popExitScale(t, 30.04, 33.3, 0.22)})`,
                transformOrigin: 'bottom center',
              }}
            >
              <div style={{ fontSize: 22, color: '#FACC15', marginBottom: 6 }}>
                2x KABUR · 2x DISALIP MESIN!
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontSize: 14 }}>
                <span style={{ backgroundColor: '#1e293b', borderRadius: 8, padding: '3px 10px', border: '2px solid #38bdf8' }}>
                  1. 🚧 Palang Parkir AI
                </span>
                <span style={{ backgroundColor: '#1e293b', borderRadius: 8, padding: '3px 10px', border: '2px solid #22d3ee' }}>
                  2. 🤖 Lengan Barista AI
                </span>
              </div>
            </div>
          )}
          <Bubble text="DISALIP LAGI..." pos={k3} dy={-216} t={t} a={30.35} b={33.2} bg="#fef3c7" />
          {t >= 27.15 && t < 30.04 && (
            <div
              style={{
                position: 'absolute',
                left: 352,
                top: 504,
                zIndex: 6,
                backgroundColor: '#22d3ee',
                color: '#0F172A',
                border: '3px solid #0F172A',
                borderRadius: 10,
                padding: '2px 8px',
                fontSize: 12,
                fontWeight: 800,
                transform: `scale(${popScale(t - 27.15)})`,
              }}
            >
              TAKARAN PRESISI 100%
            </div>
          )}

          {/* ---- BABAK 4A lanjutan: Red Alarm Room (33.3..37.65) ---- */}
          <MoverWrap tr={k4} noFlip>
            <KamuChar
              variant="apron"
              state={k4.state}
              t={t}
              facing={k4.facing}
              showFxBadges={false}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <MoverWrap tr={pl4} noFlip>
            <PelChar state={pl4.state} t={t} facing={pl4.facing} />
          </MoverWrap>
          <MoverWrap tr={rb4} w={110} h={130} zIndex={6} noFlip>
            <RobChar error state={rb4.state} t={t} facing={rb4.facing} />
          </MoverWrap>
          <Bubble text="BEEP! ERR 503" pos={rb4} dy={-166} t={t} a={33.35} b={34.4} bg="#fee2e2" />
          <Bubble text="KOPI RASA SABUN?!" pos={pl4} dy={-216} t={t} a={34.45} b={35.65} bg="#fef2f2" />
          <Bubble text="PANGGIL MANUSIA!" pos={pl4} dy={-216} t={t} a={35.7} b={37.55} />
          {t >= 33.3 && t < 37.65 && (
            <div
              style={{
                position: 'absolute',
                left: 75,
                top: 170,
                zIndex: 9,
                width: 390,
                backgroundColor: t >= 34.45 && t < 35.7 ? '#7f1d1d' : '#fff',
                color: t >= 34.45 && t < 35.7 ? '#fef08a' : '#0F172A',
                border: '4px solid #ef4444',
                borderRadius: 16,
                padding: '6px 14px',
                fontWeight: 800,
                fontSize: 21,
                textAlign: 'center',
                boxShadow: '0 6px #7f1d1d',
                transform: `scale(${popScale(t - 33.3)})`,
                transformOrigin: 'bottom center',
              }}
            >
              {t < 34.45
                ? '🚧 PALANG PARKIR NYANGKUT!'
                : t < 35.7
                  ? '🫧 AUTO-LATTE ERROR: KOPI SABUN!'
                  : '🚨 PALANG MACET & KOPI ERROR — BUTUH MANUSIA!'}
            </div>
          )}

          {/* ---- BABAK 4B: SOLO Kamu Eureka di Papan Tulis (37.65..41.7) ---- */}
          {t >= 37.65 && t < 41.7 && (
            <div
              style={{
                position: 'absolute',
                left: 50,
                top: 72,
                zIndex: 5,
                width: 440,
                border: '12px solid #8a5a3a',
                backgroundColor: '#1f4d39',
                color: '#fff',
                fontWeight: 800,
                fontSize: 29,
                textAlign: 'center',
                padding: '14px 12px',
                lineHeight: 1.25,
                borderRadius: 6,
                boxShadow: '0 8px 18px rgba(0,0,0,0.22)',
                transform: `scale(${popExitScale(t, 37.65, 41.7, 0.24)})`,
                transformOrigin: 'bottom center',
              }}
            >
              KESADARAN BARU:<br />BUKAN LARI DARI AI,<br />TAPI MENGAWASI AI
              <div style={{ position: 'absolute', left: 26, bottom: -16, width: 28, height: 8, background: '#f8fafc', borderRadius: 4, border: '2px solid #0F172A' }} />
              <div style={{ position: 'absolute', left: 60, bottom: -16, width: 22, height: 8, background: '#fef08a', borderRadius: 4, border: '2px solid #0F172A' }} />
              <div style={{ position: 'absolute', right: 26, bottom: -18, width: 42, height: 14, background: '#f59e0b', borderRadius: 4, border: '2px solid #0F172A' }} />
            </div>
          )}
          <ComicBurst text="💡 EUREKA!" x={404} y={434} t={t} a={38.75} b={40.25} />
          <Stamp text="MISI BARU!" x={170} y={292} r={-7} t={t} a={39.65} b={41.7} fontSize={28} />
          <MoverWrap tr={k5} noFlip>
            <KamuChar
              variant="apron"
              state={k5.state}
              t={t}
              facing={k5.facing}
              showFxBadges={false}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>

          {/* ---- BABAK 4C: Karpet Merah Menggulung + Bos + Kontrak Pawang AI (41.7..45.05) ---- */}
          {t >= 41.7 && t < 45.05 && (
            <div
              style={{
                position: 'absolute',
                left: 50,
                top: 706,
                zIndex: 2,
                width: Math.max(40, carpetProgress * 440),
                height: 40,
                backgroundColor: '#dc2626',
                borderRadius: 10,
                borderTop: '5px solid #facc15',
                borderBottom: '5px solid #facc15',
                borderLeft: '4px solid #7f1d1d',
                borderRight: '4px solid #7f1d1d',
                boxShadow: '0 6px 14px rgba(15,23,42,0.16)',
              }}
            />
          )}
          {t >= 41.8 && t < 45.05 && (
            <div
              style={{
                position: 'absolute',
                left: 75,
                top: 68,
                zIndex: 9,
                width: 390,
                textAlign: 'center',
                backgroundColor: '#0F172A',
                color: '#FACC15',
                border: '4px solid #FACC15',
                borderRadius: 14,
                padding: '6px 14px',
                fontWeight: 800,
                boxShadow: '0 6px #020617',
                transform: `scale(${popExitScale(t, 41.8, 45.05, 0.24)})`,
                transformOrigin: 'bottom center',
              }}
            >
              <div style={{ fontSize: 22, lineHeight: 1.15 }}>🪪 PAWANG ROBOT AI · RESMI!</div>
              <div style={{ fontSize: 13, color: '#e2e8f0', marginTop: 2, fontWeight: 700 }}>
                SYARAT WAJIB: MANUSIA ASLI (BUKAN BOT)
              </div>
            </div>
          )}
          {t >= 42.3 && t < 45.05 && (() => {
            const sigProgress = ez(clamp01((t - 42.65) / 1.1));
            const penX = lerp(26, 134, sigProgress) + (t < 43.75 ? Math.sin(t * 14) * 2 : 0);
            const penY = 86 + (t < 43.75 ? Math.cos(t * 18) * 1.8 : 0);
            const stamped = t >= 43.75;
            return (
              <div
                style={{
                  position: 'absolute',
                  left: 112,
                  top: 162,
                  zIndex: 8,
                  width: 316,
                  height: 154,
                  pointerEvents: 'none',
                  transform: `scale(${popExitScale(t, 42.3, 45.05, 0.24)})`,
                  transformOrigin: 'center center',
                }}
              >
                <svg viewBox="0 0 316 154" width="316" height="154" style={{ overflow: 'visible', display: 'block' }}>
                  {/* Clipboard Backing */}
                  <rect x="4" y="10" width="308" height="140" rx="14" fill="#92400e" stroke="#0F172A" strokeWidth="4" />
                  {/* Paper Sheet */}
                  <rect x="14" y="16" width="288" height="126" rx="8" fill="#fffbeb" stroke="#0F172A" strokeWidth="3.5" />
                  {/* Gold Clipboard Clamp */}
                  <rect x="114" y="2" width="88" height="20" rx="6" fill="#facc15" stroke="#0F172A" strokeWidth="3.5" />
                  <circle cx="158" cy="11" r="3.5" fill="#0F172A" />

                  {/* Contract Title & Clauses */}
                  <text
                    x="158"
                    y="43"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="16"
                    fontWeight="900"
                    fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif"
                  >
                    KONTRAK PAWANG AI
                  </text>
                  <line x1="30" y1="50" x2="286" y2="50" stroke="#cbd5e1" strokeWidth="2.5" />
                  <text x="34" y="70" fill="#1e293b" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
                    ☑ Jinakkan robot error &amp; ngambek
                  </text>
                  <text x="34" y="90" fill="#15803d" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
                    ☑ Gaji &amp; bonus pengawas: NAIK!
                  </text>

                  {/* Signature Baseline */}
                  <text x="34" y="116" fill="#64748b" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
                    TTD BOS &amp; PAWANG:
                  </text>
                  <line x1="34" y1="133" x2="162" y2="133" stroke="#0F172A" strokeWidth="2.5" strokeDasharray="4 3" />

                  {/* Animated Handwritten Ink Signature */}
                  <path
                    d="M36 128 Q48 112 56 127 T78 122 Q92 110 100 127 T126 120 Q138 129 152 122"
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="160"
                    strokeDashoffset={160 * (1 - sigProgress)}
                  />

                  {/* Moving Gold Pen during Signing */}
                  {t >= 42.6 && t < 43.82 && (
                    <g transform={`translate(${penX}, ${penY}) rotate(-28)`}>
                      <rect x="0" y="0" width="11" height="36" rx="3" fill="#facc15" stroke="#0F172A" strokeWidth="2.5" />
                      <polygon points="0,36 11,36 5.5,47" fill="#1e293b" stroke="#0F172A" strokeWidth="2" />
                    </g>
                  )}

                  {/* Green DEAL Stamp */}
                  {stamped && (
                    <g
                      transform={`translate(234, 118) rotate(-9) scale(${stampPop(t - 43.75, 0.34)})`}
                    >
                      <rect x="-48" y="-17" width="96" height="34" rx="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="4" />
                      <text
                        x="0"
                        y="6"
                        textAnchor="middle"
                        fill="#15803d"
                        fontSize="17"
                        fontWeight="900"
                        fontFamily="sans-serif"
                      >
                        DEAL! ✓
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            );
          })()}
          <MoverWrap tr={k6} noFlip>
            <KamuChar
              variant="apron"
              state={k6.state}
              t={t}
              facing={k6.facing}
              showFxBadges={false}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <MoverWrap tr={bs6} noFlip>
            <BosChar state={bs6.state} t={t} facing={bs6.facing} />
          </MoverWrap>
          {t >= 43.8 && t < 45.05 && (
            <div
              style={{
                position: 'absolute',
                left: 234,
                top: 570 + Math.sin((t - 43.8) * 9) * 3,
                zIndex: 10,
                width: 72,
                height: 58,
                pointerEvents: 'none',
                transform: `scale(${popScale(t - 43.8, 0.42)})`,
              }}
            >
              <svg viewBox="0 0 72 58" width="72" height="58" style={{ overflow: 'visible', display: 'block' }}>
                <circle cx="36" cy="29" r="26" fill="rgba(250,204,21,0.34)" />
                {/* Left sleeve & hand */}
                <rect x="2" y="20" width="16" height="18" rx="4" fill="#f59e0b" stroke="#0F172A" strokeWidth="3" />
                {/* Right sleeve & hand */}
                <rect x="54" y="20" width="16" height="18" rx="4" fill="#1e293b" stroke="#0F172A" strokeWidth="3" />
                {/* Clasped handshake */}
                <rect x="16" y="17" width="40" height="24" rx="11" fill="#f6c7a0" stroke="#0F172A" strokeWidth="3.5" />
                <path d="M26 24h20M28 31h16M32 37h8" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" />
                {/* Agreement sparkles */}
                <path d="M36 2v8M18 8l5 6M54 8l-5 6" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </div>
          )}
          <Bubble text="TOLONG BERESIN!" pos={bs6} dy={-216} t={t} a={42.55} b={43.75} />
          <ComicBurst text="🤝 DEAL! NAIK JABATAN!" x={270} y={432} t={t} a={43.85} b={45.05} bg="#4ade80" />

          {/* ---- BABAK 4D: Promosi Ketua Pengawas + Confetti (45.05..47.3) ---- */}
          {t >= 45.05 && t < 47.3 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                zIndex: 3,
                pointerEvents: 'none',
              }}
            >
              {Array.from({ length: 14 }).map((_, i) => {
                const dur = 1.9 + (i % 3) * 0.45;
                const p = ((t - 45.05 + i * 0.14) / dur) % 1;
                const colors = ['#facc15', '#ec4899', '#38bdf8', '#22c55e', '#a855f7'];
                return (
                  <span
                    key={i}
                    style={{
                      position: 'absolute',
                      left: (i * 41) % 520,
                      top: -20,
                      width: 12,
                      height: 18,
                      borderRadius: 3,
                      backgroundColor: colors[i % colors.length],
                      transform: `translateY(${lerp(-20, 820, p)}px) rotate(${p * 420 + i * 35}deg)`,
                      opacity: p > 0.85 ? (1 - p) / 0.15 : 0.9,
                    }}
                  />
                );
              })}
            </div>
          )}
          <MoverWrap tr={k7} noFlip>
            <KamuChar
              variant="blazer"
              state={k7.state}
              t={t}
              facing={k7.facing}
              showFxBadges
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <MoverWrap tr={rk7} noFlip>
            <RekanChar state={rk7.state} t={t} facing={rk7.facing} />
          </MoverWrap>
          <Bubble text="SELAMAT KETUA!" pos={rk7} dy={-228} t={t} a={45.25} b={47.2} />
          <Stamp
            text={'KETUA PENGAWAS\nROBOT'}
            x={128}
            y={112}
            r={-4}
            t={t}
            a={45.1}
            b={47.3}
            bg="#fff"
            color="#1e3a8a"
            borderColor="#1e3a8a"
            fontSize={24}
          />

          {/* ---- BABAK 5: Jadwal Error Robot — ONLY Kamu + Robot (47.3..62.39) ---- */}
          {t >= 47.3 && t < 62.39 && (
            <div
              style={{
                position: 'absolute',
                left: 50,
                top: 24,
                zIndex: 5,
                width: 440,
                backgroundColor: 'rgba(255,255,255,0.96)',
                border: '4px solid #0F172A',
                borderRadius: 14,
                padding: '4px 10px',
                transform: `scale(${popScale(t - 47.3)})`,
                transformOrigin: 'bottom center',
              }}
            >
              <div style={{ color: '#0F172A', fontWeight: 800, fontSize: 18, textAlign: 'center', marginBottom: 2 }}>
                LAPORAN HARIAN — JADWAL ERROR ROBOT
              </div>
              <div>
                {[
                  'Senin: AI ngarang data',
                  'Selasa: Server ngambek',
                  'Rabu: Kopi rasa sabun',
                  'Kamis: Palang macet',
                  'Jumat: Audit mingguan',
                ].map((row, j) => {
                  const lit = t >= 51.25 + j * 1.58 && t < 62.39;
                  return (
                    <div
                      key={row}
                      style={{
                        padding: '2px 10px',
                        fontWeight: 600,
                        fontSize: 17,
                        lineHeight: 1.25,
                        color: lit ? '#0F172A' : '#64748b',
                        backgroundColor: lit ? '#FACC15' : 'transparent',
                        borderRadius: 6,
                      }}
                    >
                      {row}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {t >= 47.6 && t < 62.39 && (
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 204,
                width: 500,
                height: 118,
                overflow: 'hidden',
                zIndex: 5,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  transform: `translateX(${trackX}px)`,
                }}
              >
                {[
                  ['📉', 'Grafik jatuh'],
                  ['💨', 'Server berasap'],
                  ['🫧', 'Cangkir sabun'],
                  ['🚧', 'Palang macet'],
                  ['✅', 'Meja audit'],
                ].map(([ico, lbl], j) => {
                  const act = t >= 51.25 && j === activeCard;
                  return (
                    <div
                      key={lbl}
                      style={{
                        flex: 'none',
                        width: 200,
                        height: 112,
                        borderRadius: 14,
                        backgroundColor: act ? '#fff' : '#e2e8f0',
                        border: `3px solid ${act ? '#FACC15' : '#94a3b8'}`,
                        textAlign: 'center',
                        color: '#0F172A',
                        fontWeight: 800,
                        fontSize: 18,
                        opacity: act ? 1 : 0.55,
                      }}
                    >
                      <b style={{ display: 'block', fontSize: 44, fontWeight: 400, marginTop: 6, lineHeight: 1.05 }}>
                        {ico}
                      </b>
                      {lbl}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <MoverWrap tr={k8_sched} noFlip>
            <KamuChar
              variant="blazer"
              state={k8_sched.state}
              t={t}
              facing={k8_sched.facing}
              showFxBadges={t >= 59.85}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <MoverWrap tr={rb8} w={110} h={130} zIndex={6} noFlip>
            <RobChar error={t < 60.05} state={rb8.state} t={t} facing={rb8.facing} />
          </MoverWrap>
          <Bubble text="Maaf error!" pos={rb8} dy={-165} t={t} a={51.4} b={55.8} bg="#fee2e2" />
          <Bubble text="Normal ✓" pos={rb8} dy={-178} t={t} a={60.2} b={62.39} bg="#dcfce7" />
          {t >= 59.0 && t < 60.05 && (
            <div
              style={{
                position: 'absolute',
                left: 168,
                top: 332,
                zIndex: 9,
                width: 204,
                textAlign: 'center',
                backgroundColor: '#ef4444',
                color: '#fff',
                fontSize: 24,
                padding: '4px 14px',
                border: '4px solid #0F172A',
                borderRadius: 16,
                fontWeight: 800,
                boxShadow: '0 5px #0F172A',
                transform: `scale(${popScale(t - 59.0)})`,
                transformOrigin: 'bottom center',
              }}
            >
              AUDIT &amp; FIX
            </div>
          )}
          <ComicBurst text="💥 BERES!" x={268} y={426} t={t} a={59.5} b={60.05} bg="#4ade80" />
          {t >= 60.05 && t < 62.39 && (
            <div
              style={{
                position: 'absolute',
                left: 184,
                top: 332,
                zIndex: 9,
                width: 172,
                textAlign: 'center',
                backgroundColor: '#22c55e',
                color: '#fff',
                fontSize: 24,
                padding: '4px 14px',
                border: '4px solid #0F172A',
                borderRadius: 16,
                fontWeight: 800,
                boxShadow: '0 5px #0F172A',
                transform: `scale(${stampPop(t - 60.05)})`,
                transformOrigin: 'bottom center',
              }}
            >
              BERES! ✓
            </div>
          )}
          {t >= 59.05 && t < 60.1 && (
            <div
              style={{
                position: 'absolute',
                left: 365,
                top: 412,
                zIndex: 10,
                fontSize: 52,
                transform: `translateY(${lerp(-44, 0, ez(clamp01((t - 59.05) / 0.55)))}px) rotate(${lerp(-45, 5, ez(clamp01((t - 59.05) / 0.55)))}deg)`,
              }}
            >
              🔨
            </div>
          )}
          {t >= 60.05 && t < 62.39 && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 540,
                height: 960,
                overflow: 'hidden',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            >
              {Array.from({ length: 12 }).map((_, i) => {
                const dur = 2 + (i % 3);
                const delay = i * 0.16;
                const local = t - 60.05 - delay;
                if (local < 0) return null;
                const p = (local / dur) % 1;
                return (
                  <span
                    key={i}
                    style={{
                      position: 'absolute',
                      left: (i * 83) % 520,
                      top: 0,
                      fontSize: 32,
                      transform: `translateY(${lerp(-80, 1100, p)}px) rotate(${p * 360}deg)`,
                    }}
                  >
                    {i % 3 ? '🪙' : '💵'}
                  </span>
                );
              })}
            </div>
          )}

          {/* ---- BABAK 6A: Human-in-the-Loop — Speed Lines + Kamu + Robot (62.39..70.5) ---- */}
          {t >= 62.4 && t < 70.5 && (
            <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', overflow: 'hidden' }}>
              {[420, 490, 560, 635].map((sy, idx) => {
                const sp = ((t - 62.4) * (1.8 + idx * 0.25) + idx * 0.3) % 1;
                return (
                  <div
                    key={sy}
                    style={{
                      position: 'absolute',
                      top: sy,
                      left: lerp(560, -140, sp),
                      width: 110 + idx * 14,
                      height: 4,
                      borderRadius: 4,
                      background: 'rgba(250,204,21,0.38)',
                    }}
                  />
                );
              })}
            </div>
          )}
          <MoverWrap tr={k8} noFlip>
            <KamuChar
              variant="blazer"
              state={k8.state}
              t={t}
              facing={k8.facing}
              showFxBadges={false}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <MoverWrap tr={rb10} w={110} h={130} noFlip>
            <RobChar state={rb10.state} t={t} facing={rb10.facing} />
          </MoverWrap>
          {t >= 62.4 && t < 70.5 && (
            <div
              style={{
                position: 'absolute',
                left: 153 + Math.sin(t * 2.2) * 4,
                top: 582,
                zIndex: 8,
                width: 84,
                height: 84,
                transform: `rotate(${Math.sin(t * 2.2) * 36}deg)`,
              }}
            >
              <svg viewBox="0 0 100 100" width="84" height="84">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#0F172A" strokeWidth="14" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#FACC15" strokeWidth="8" />
                <path d="M50 12v76M12 50h76" stroke="#FACC15" strokeWidth="7" />
                <circle cx="50" cy="50" r="12" fill="#0F172A" />
              </svg>
            </div>
          )}
          {t >= 62.8 && t < 70.5 && (
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 88,
                zIndex: 9,
                width: 420,
                fontSize: 30,
                backgroundColor: '#fff',
                color: '#0F172A',
                border: '4px solid #0F172A',
                borderRadius: 18,
                padding: '10px 18px',
                fontWeight: 800,
                textAlign: 'center',
                boxShadow: '0 6px #0F172A',
                lineHeight: 1.2,
                transform: `scale(${popExitScale(t, 62.8, 70.5, 0.22)})`,
                transformOrigin: 'bottom center',
              }}
            >
              MESIN BOLEH NGEBUT,<br />MANUSIA PEGANG SETIR!
            </div>
          )}
          {t >= 68.3 && t < 70.5 && (
            <div
              style={{
                position: 'absolute',
                left: 135,
                top: 212,
                zIndex: 9,
                width: 270,
                textAlign: 'center',
                backgroundColor: '#0F172A',
                color: '#22d3ee',
                border: '3px solid #22d3ee',
                borderRadius: 12,
                padding: '4px 12px',
                fontSize: 19,
                fontWeight: 800,
                transform: `scale(${popExitScale(t, 68.3, 70.5, 0.22)})`,
              }}
            >
              HUMAN-IN-THE-LOOP ⚡
            </div>
          )}

          {/* ---- BABAK 6B: Bookend Outro -> Seamless Loop Bridge into Hook (70.5..77.28) ---- */}
          {t >= 70.5 && <RoundTable t={t} />}
          <MoverWrap tr={k9} noFlip>
            <KamuChar
              variant="casual"
              state={k9.state}
              t={t}
              facing={k9.facing}
              showFxBadges={t >= 73.45 && t < 75.9}
              outfitStyleOverride={outfitStyleOverride}
              topColor={topColor}
              pantsColor={pantsColor}
            />
          </MoverWrap>
          <MoverWrap tr={rk9} noFlip>
            <RekanChar state={rk9.state} t={t} facing={rk9.facing} />
          </MoverWrap>
          {t >= 76.08 && <NewspaperProp x={rk9.x + 26} y={rk9.y - 134} t={t} running={t < 77.0} />}
          {t >= 76.12 && t < 76.96 && (
            <svg
              viewBox="0 0 80 80"
              width="80"
              height="80"
              style={{
                position: 'absolute',
                left: rk9.x - 102,
                top: 560,
                zIndex: 5,
                pointerEvents: 'none',
                opacity: 0.75,
              }}
            >
              <line x1="12" y1="18" x2="66" y2="18" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
              <line x1="4" y1="38" x2="72" y2="38" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
              <line x1="18" y1="58" x2="64" y2="58" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
            </svg>
          )}
          <MoverWrap tr={rb11} w={110} h={130} zIndex={5} noFlip>
            <RobChar state={rb11.state} t={t} facing={rb11.facing} />
          </MoverWrap>
          {t >= 73.45 && t < 76.05 && (
            <div
              style={{
                position: 'absolute',
                left: 225,
                top: 298,
                zIndex: 9,
                fontSize: 76,
                fontWeight: 800,
                color: '#FACC15',
                backgroundColor: '#0F172A',
                border: '6px solid #FACC15',
                borderRadius: 14,
                width: 90,
                height: 90,
                lineHeight: '78px',
                textAlign: 'center',
                transform: `scale(${popExitScale(t, 73.45, 76.05, 0.24)})`,
                transformOrigin: 'bottom center',
              }}
            >
              ?
            </div>
          )}
          {t >= 73.45 && t < 76.05 && (
            <div
              style={{
                position: 'absolute',
                left: 50,
                top: 94,
                zIndex: 12,
                width: 440,
                fontSize: 24,
                backgroundColor: '#FACC15',
                color: '#0F172A',
                border: '4px solid #0F172A',
                borderRadius: 18,
                padding: '10px 18px',
                fontWeight: 800,
                textAlign: 'center',
                boxShadow: '0 6px #0F172A',
                lineHeight: 1.25,
                transform: `scale(${t > 75.8 ? ez(clamp01((76.05 - t) / 0.25)) : stampPop(t - 73.45)})`,
                transformOrigin: 'bottom center',
              }}
            >
              Menurut kamu, kerjaan apa lagi yang kebal AI? Tulis di komentar!
            </div>
          )}
          {t >= 76.05 && (
            <div
              style={{
                position: 'absolute',
                left: 65,
                top: 94,
                zIndex: 12,
                width: 410,
                fontSize: 23,
                backgroundColor: '#0F172A',
                color: '#FACC15',
                border: '4px solid #FACC15',
                borderRadius: 18,
                padding: '10px 18px',
                fontWeight: 800,
                textAlign: 'center',
                boxShadow: '0 6px #020617',
                lineHeight: 1.25,
                transform: `scale(${popExitScale(t, 76.05, 77.26, 0.22)})`,
                transformOrigin: 'bottom center',
              }}
            >
              KITA BEDAH BARENG —<br />DAN JANGAN LUPA... 📰
            </div>
          )}
        </div>

        {/* Top Disclaimer Pill */}
        {tagOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              top: 28,
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#FACC15',
              color: '#0F172A',
              borderRadius: 20,
              padding: '2px 16px',
              fontWeight: 800,
              fontSize: 21,
              whiteSpace: 'nowrap',
              opacity: tagOpacity,
              zIndex: 30,
              pointerEvents: 'none',
            }}
          >
            {disclaimerText}
          </div>
        )}

        {/* Voice-Over-Synced Subtitles */}
        {showSubtitles && (() => {
          const isExternalSub = subtitleText !== undefined;
          const text = isExternalSub ? subtitleText : fallbackSub?.[2] ?? '';
          if (!text) return null;
          const fontSize = text.length > 22 ? 27 : 32;

          const renderContent = () => {
            if (isExternalSub) {
              if (!subtitleHighlight) return text;
              const escaped = subtitleHighlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              return text.split(new RegExp(`(${escaped})`, 'gi')).map((part, idx) =>
                part.toLowerCase() === subtitleHighlight.toLowerCase() ? (
                  <b
                    key={idx}
                    style={{
                      backgroundColor: '#FACC15',
                      color: '#0F172A',
                      borderRadius: 10,
                      padding: '0 8px',
                      textShadow: 'none',
                      fontWeight: 800,
                      display: 'inline-block',
                      lineHeight: 1.15,
                    }}
                  >
                    {part}
                  </b>
                ) : (
                  <React.Fragment key={idx}>{part}</React.Fragment>
                )
              );
            }
            return text.split(/(\*[^*]+\*)/g).map((part, idx) =>
              part.startsWith('*') && part.endsWith('*') ? (
                <b
                  key={idx}
                  style={{
                    backgroundColor: '#FACC15',
                    color: '#0F172A',
                    borderRadius: 10,
                    padding: '0 8px',
                    textShadow: 'none',
                    fontWeight: 800,
                    display: 'inline-block',
                    lineHeight: 1.15,
                  }}
                >
                  {part.slice(1, -1)}
                </b>
              ) : (
                <React.Fragment key={idx}>{part}</React.Fragment>
              )
            );
          };

          return (
            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                bottom: 34,
                textAlign: 'center',
                fontSize,
                fontWeight: 800,
                color: '#fff',
                textShadow: '0 3px 0 #0F172A, 0 0 8px #0F172A',
                lineHeight: 1.25,
                zIndex: 30,
                pointerEvents: 'none',
              }}
            >
              {renderContent()}
            </div>
          );
        })()}
      </div>
    </AbsoluteFill>
  );
};
