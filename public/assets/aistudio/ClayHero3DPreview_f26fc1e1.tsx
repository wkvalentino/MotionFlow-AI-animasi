import React, { useEffect, useRef, useState } from 'react';
import {
  CHARACTER_ASSET_BY_ID,
  CharacterAssetItem,
} from '../data/characterAssets';
import { ClayOutfit } from '../remotion/SatireClayCharacter';

interface ClayHero3DPreviewProps {
  outfit: ClayOutfit;
  topColor: string;
  pantsColor: string;
  className?: string;
}

const PREVIEW_POSES: {
  id: string;
  label: string;
  mood: 'happy' | 'shocked' | 'thinking' | 'celebrate';
  fx: 'sparkle' | 'panic' | 'think' | 'joy';
}[] = [
  { id: 'happy', label: 'Senyum', mood: 'happy', fx: 'sparkle' },
  { id: 'panic', label: 'Panik', mood: 'shocked', fx: 'panic' },
  { id: 'think', label: 'Mikir', mood: 'thinking', fx: 'think' },
  { id: 'joy', label: 'Joget', mood: 'celebrate', fx: 'joy' },
];

function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.5;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function pickPreviewAsset(
  outfit: ClayOutfit,
  mood: 'happy' | 'shocked' | 'thinking' | 'celebrate'
): CharacterAssetItem {
  if (outfit === 'parking') return CHARACTER_ASSET_BY_ID['parking-vest'];
  if (outfit === 'barista') return CHARACTER_ASSET_BY_ID['barista-apron'];
  if (outfit === 'chief') return CHARACTER_ASSET_BY_ID['chief-auditor'];
  if (mood === 'shocked') return CHARACTER_ASSET_BY_ID['casual-shocked'];
  if (mood === 'thinking') return CHARACTER_ASSET_BY_ID['casual-thinking'];
  return CHARACTER_ASSET_BY_ID['casual-happy'];
}

export const ClayHero3DPreview: React.FC<ClayHero3DPreviewProps> = ({
  outfit,
  topColor,
  pantsColor,
  className = '',
}) => {
  const [poseId, setPoseId] = useState<string>('happy');
  const [timeSec, setTimeSec] = useState<number>(0);
  const [yawDeg, setYawDeg] = useState<number>(0);
  const dragRef = useRef<{ active: boolean; startX: number; baseYaw: number }>({
    active: false,
    startX: 0,
    baseYaw: 0,
  });

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const tick = () => {
      setTimeSec((performance.now() - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const pose = PREVIEW_POSES.find((p) => p.id === poseId) ?? PREVIEW_POSES[0];
  const asset = pickPreviewAsset(outfit, pose.mood);

  const hasTop = topColor !== 'original';
  const hasPants = pantsColor !== 'original';
  const topLum = hasTop ? getHexLuminance(topColor) : 0.5;
  const pantsLum = hasPants ? getHexLuminance(pantsColor) : 0.5;

  const breath = Math.sin(timeSec * 3.4);
  let dx = 0;
  let dy = Math.sin(timeSec * 3.4) * 3;
  let rotZ = Math.sin(timeSec * 2.2) * 1.6;
  let scaleY = 1 + breath * 0.018;
  let scaleX = 1 - breath * 0.012;

  if (pose.id === 'panic') {
    dx = Math.sin(timeSec * 34) * 3.5;
    dy = -Math.abs(Math.sin(timeSec * 14)) * 7;
    rotZ = Math.sin(timeSec * 24) * 3.6;
  } else if (pose.id === 'think') {
    rotZ = -2 + Math.sin(timeSec * 2.5) * 2.6;
  } else if (pose.id === 'joy') {
    const pump = Math.sin(timeSec * 9.5);
    dy = -Math.abs(pump) * 14;
    rotZ = pump * 4.5;
    scaleY = 0.96 + Math.abs(pump) * 0.08;
    scaleX = 1.04 - Math.abs(pump) * 0.05;
  }

  return (
    <div className={`flex flex-col items-center gap-2.5 w-full ${className}`}>
      <div
        onPointerDown={(e) => {
          dragRef.current = {
            active: true,
            startX: e.clientX,
            baseYaw: yawDeg,
          };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dxPx = e.clientX - dragRef.current.startX;
          setYawDeg(Math.max(-28, Math.min(28, dragRef.current.baseYaw + dxPx * 0.35)));
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
        className="relative w-full h-56 rounded-lg overflow-hidden flex items-end justify-center pb-2.5 cursor-grab active:cursor-grabbing bg-[radial-gradient(circle_at_50%_75%,rgba(56,189,248,0.18),rgba(9,17,30,0)_72%)]"
        title="Geser kiri/kanan untuk memiringkan karakter 2.5D"
      >
        <div
          className="relative h-[92%]"
          style={{
            aspectRatio: `${asset.width} / ${asset.height}`,
            isolation: 'isolate',
            transformOrigin: 'bottom center',
            transform: `translate(${dx}px, ${dy}px) perspective(600px) rotateY(${yawDeg}deg) rotate(${rotZ}deg) scale(${scaleX}, ${scaleY})`,
          }}
        >
          <img
            src={asset.src}
            alt={asset.label}
            draggable={false}
            className="w-full h-full object-contain block select-none"
          />
          {hasTop && (
            <>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundColor: topColor,
                  mixBlendMode: 'color',
                  opacity: 0.96,
                  WebkitMaskImage: `url("${asset.topMaskSrc}")`,
                  maskImage: `url("${asset.topMaskSrc}")`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundColor: topColor,
                  mixBlendMode: 'multiply',
                  opacity: topLum < 0.22 ? 0.56 : topLum < 0.42 ? 0.34 : 0.18,
                  WebkitMaskImage: `url("${asset.topMaskSrc}")`,
                  maskImage: `url("${asset.topMaskSrc}")`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
            </>
          )}
          {hasPants && (
            <>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundColor: pantsColor,
                  mixBlendMode: 'color',
                  opacity: 0.96,
                  WebkitMaskImage: `url("${asset.pantsMaskSrc}")`,
                  maskImage: `url("${asset.pantsMaskSrc}")`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundColor: pantsColor,
                  mixBlendMode: 'multiply',
                  opacity: pantsLum < 0.22 ? 0.56 : pantsLum < 0.42 ? 0.34 : 0.18,
                  WebkitMaskImage: `url("${asset.pantsMaskSrc}")`,
                  maskImage: `url("${asset.pantsMaskSrc}")`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
            </>
          )}

          {/* Expressive comic FX inside live mini-preview */}
          {pose.fx === 'panic' && (
            <span className="absolute -top-1 right-0 text-sm font-black text-red-500 bg-yellow-300 border-2 border-slate-900 rounded-full w-6 h-6 flex items-center justify-center shadow">
              !
            </span>
          )}
          {pose.fx === 'think' && (
            <span className="absolute -top-1 -right-2 text-sm font-black text-slate-900 bg-sky-200 border-2 border-slate-900 rounded-full w-6 h-6 flex items-center justify-center shadow">
              ?
            </span>
          )}
          {(pose.fx === 'sparkle' || pose.fx === 'joy') && (
            <span
              className="absolute top-2 -left-3 text-base text-amber-300 select-none pointer-events-none"
              style={{
                transform: `scale(${0.7 + Math.abs(Math.sin(timeSec * 5)) * 0.45})`,
              }}
            >
              ✦
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-1">
        {PREVIEW_POSES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPoseId(p.id)}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold border cursor-pointer transition-colors ${
              poseId === p.id
                ? 'bg-sky-500 text-slate-950 border-sky-400'
                : 'bg-[#09111E] border-white/10 text-slate-300 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
};
