import React, { createContext, useContext } from 'react';
import { Img, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CHARACTER_ASSET_BY_ID,
  CharacterAssetItem,
  OutfitStyleOverride,
} from '../data/characterAssets';
import { resolveMediaSrc } from './mediaSrc';

export type ClayOutfit = 'casual' | 'parking' | 'barista' | 'chief';
export type ClayMood =
  | 'stressed'
  | 'happy'
  | 'shocked'
  | 'smug'
  | 'celebrate'
  | 'thinking';

export type HeroAction =
  | 'idle'
  | 'wave'
  | 'panic'
  | 'think'
  | 'pointLeft'
  | 'pointRight'
  | 'whistle'
  | 'holdCup'
  | 'gavelSlam'
  | 'thumbsUp'
  | 'walk'
  | 'celebrate'
  | 'shrug'
  | 'steer';

export interface CharacterCustomization {
  outfitStyle: OutfitStyleOverride;
  topColor: string; // 'original' or '#RRGGBB'
  pantsColor: string; // 'original' or '#RRGGBB'
}

export const CharacterStyleContext = createContext<CharacterCustomization>({
  outfitStyle: 'auto',
  topColor: 'original',
  pantsColor: 'original',
});

export interface SpeechState {
  isTalking: boolean;
}

export const CharacterSpeechContext = createContext<SpeechState>({
  isTalking: false,
});

interface SatireClayCharacterProps {
  outfit: ClayOutfit;
  mood: ClayMood;
  action?: HeroAction;
  scale?: number;
  bobOffset?: number;
  armRaise?: number;
  holdCard?: React.ReactNode;
  flipX?: boolean;
  backView?: boolean;
  turnY?: number;
  lookX?: number;
  lookY?: number;
  hopHeight?: number;
  squash?: number;
  gavelProgress?: number;
  showUnionCard?: boolean;
  showGavel?: boolean;
  showWhistle?: boolean;
  isTalking?: boolean;
  topColor?: string;
  pantsColor?: string;
  outfitStyleOverride?: OutfitStyleOverride;
}

function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.5;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function pickCharacterSprite(
  outfit: ClayOutfit,
  mood: ClayMood
): CharacterAssetItem {
  if (outfit === 'parking') {
    return CHARACTER_ASSET_BY_ID['parking-vest'];
  }
  if (outfit === 'barista') {
    return CHARACTER_ASSET_BY_ID['barista-apron'];
  }
  if (outfit === 'chief') {
    return CHARACTER_ASSET_BY_ID['chief-auditor'];
  }
  if (mood === 'shocked' || mood === 'stressed') {
    return CHARACTER_ASSET_BY_ID['casual-shocked'];
  }
  if (mood === 'thinking') {
    return CHARACTER_ASSET_BY_ID['casual-thinking'];
  }
  return CHARACTER_ASSET_BY_ID['casual-happy'];
}

function inferActionFromMood(mood: ClayMood, armRaise: number): HeroAction {
  if (mood === 'shocked') return 'panic';
  if (mood === 'stressed') return 'shrug';
  if (mood === 'thinking') return 'think';
  if (mood === 'celebrate') return 'celebrate';
  if (mood === 'smug') return 'thumbsUp';
  if (armRaise > 0.4) return 'wave';
  return 'idle';
}

/**
 * Pewarnaan pakaian presisi berbasis masker alfa agar wajah, kulit, rambut,
 * ID badge, garis reflektif rompi, cangkir kopi, dan sepatu tetap 100% alami.
 */
const GarmentTintOverlay: React.FC<{
  maskSrc: string;
  color: string;
}> = ({ maskSrc, color }) => {
  const resolvedMask = resolveMediaSrc(maskSrc);
  const lum = getHexLuminance(color);
  const multiplyOpacity = lum < 0.22 ? 0.56 : lum < 0.42 ? 0.34 : 0.18;

  const maskCss: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    backgroundColor: color,
    WebkitMaskImage: `url("${resolvedMask}")`,
    maskImage: `url("${resolvedMask}")`,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };

  return (
    <>
      <div style={{ ...maskCss, mixBlendMode: 'color', opacity: 0.96 }} />
      <div
        style={{
          ...maskCss,
          mixBlendMode: 'multiply',
          opacity: multiplyOpacity,
        }}
      />
    </>
  );
};

/**
 * Menampilkan karakter PNG asli (100% mirip foto referensi) yang dihidupkan
 * dengan animasi 2.5D ekspresif: squash & stretch, lompat, jalan membal,
 * gemetar panik, perspektif menoleh, bounce bicara (lip-sync ritme),
 * serta efek komik kontekstual (!, ?, ♪, uap kopi, bintang, palu audit, debu).
 */
export const SatireClayCharacter: React.FC<SatireClayCharacterProps> = ({
  outfit,
  mood,
  action,
  scale = 1,
  bobOffset = 0,
  armRaise = 0,
  holdCard,
  flipX = false,
  turnY = 0,
  hopHeight = 0,
  squash = 1,
  gavelProgress = 0,
  showGavel = false,
  showWhistle = false,
  isTalking,
  topColor,
  pantsColor,
  outfitStyleOverride,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / Math.max(1, fps);

  const styleCtx = useContext(CharacterStyleContext);
  const speechCtx = useContext(CharacterSpeechContext);

  const activeStyle = outfitStyleOverride ?? styleCtx.outfitStyle;
  const effectiveOutfit: ClayOutfit =
    activeStyle === 'auto' ? outfit : activeStyle;
  const activeTopColor = topColor ?? styleCtx.topColor;
  const activePantsColor = pantsColor ?? styleCtx.pantsColor;
  const activeTalking = isTalking ?? speechCtx.isTalking;
  const effectiveAction = action ?? inferActionFromMood(mood, armRaise);

  const asset = pickCharacterSprite(effectiveOutfit, mood);
  const baseHeight = 490;
  const renderedWidth = Math.round((asset.width / asset.height) * baseHeight);
  const normalizedScale = scale * asset.scaleBias;

  /* ---- Expressive 2.5D Cartoon Motion Kinematics ---- */
  const breath = Math.sin(t * 3.4);
  const talkPulse = activeTalking ? Math.abs(Math.sin(t * 14.5)) * 0.028 : 0;

  let dx = 0;
  let dy = bobOffset - hopHeight * 190;
  let rotZ = 0;
  let rotYDeg = Math.max(-24, Math.min(24, turnY * 42));
  let scaleX = 1 - breath * 0.012 - talkPulse * 0.45;
  let scaleY = 1 + breath * 0.018 + talkPulse;

  if (effectiveAction === 'wave') {
    rotZ = Math.sin(t * 7.2) * 3.8;
    dy -= Math.abs(Math.sin(t * 7.2)) * 12;
  } else if (effectiveAction === 'panic') {
    dx = Math.sin(t * 42) * 8;
    dy -= Math.abs(Math.sin(t * 18)) * 16;
    rotZ = Math.sin(t * 28) * 4.8;
    scaleY *= 1.03 + Math.abs(Math.sin(t * 22)) * 0.04;
    scaleX *= 0.97;
  } else if (effectiveAction === 'think') {
    rotZ = Math.sin(t * 2.2) * 3.2 - 2.2;
    rotYDeg += Math.sin(t * 1.4) * 5;
  } else if (effectiveAction === 'pointLeft') {
    rotZ = -4.5 + Math.sin(t * 5.2) * 1.6;
    dx = -12;
    rotYDeg -= 8;
  } else if (effectiveAction === 'pointRight') {
    rotZ = 4.5 + Math.sin(t * 5.2) * 1.6;
    dx = 12;
    rotYDeg += 8;
  } else if (effectiveAction === 'whistle') {
    rotZ = Math.sin(t * 9.5) * 3.2;
    dy -= Math.abs(Math.sin(t * 9.5)) * 10;
  } else if (effectiveAction === 'holdCup') {
    rotZ = Math.sin(t * 3.2) * 2.2;
    dy += Math.sin(t * 3.2) * 4;
  } else if (effectiveAction === 'gavelSlam') {
    rotZ = -8 + gavelProgress * 16;
    dy += gavelProgress * 14;
    if (gavelProgress > 0.85) {
      scaleX *= 1.09;
      scaleY *= 0.91;
    }
  } else if (effectiveAction === 'thumbsUp') {
    rotZ = Math.sin(t * 4.2) * 2.8 + 1.5;
    dy -= Math.abs(Math.sin(t * 5.4)) * 12;
  } else if (effectiveAction === 'walk') {
    const step = Math.sin(t * 10.5);
    dy -= Math.abs(step) * 26;
    rotZ = step * 5.8;
    scaleY *= 0.97 + Math.abs(step) * 0.06;
    scaleX *= 1.03 - Math.abs(step) * 0.05;
  } else if (effectiveAction === 'celebrate') {
    const pump = Math.sin(t * 10.2);
    dy -= Math.abs(pump) * 34;
    rotZ = pump * 5.2;
    scaleY *= 0.96 + Math.abs(pump) * 0.09;
    scaleX *= 1.04 - Math.abs(pump) * 0.06;
  } else if (effectiveAction === 'shrug') {
    rotZ = -2.6 + Math.sin(t * 3.5) * 2.0;
    scaleX *= 1.04;
    scaleY *= 0.96;
  } else if (effectiveAction === 'steer') {
    const tilt = Math.sin(t * 3.4);
    rotZ = tilt * 6.5;
    dx = tilt * 14;
    rotYDeg += tilt * 10;
  }

  // Apply explicit squash/stretch impulse from scene cuts
  const invSq = 1 / Math.sqrt(Math.max(0.7, squash));
  scaleX *= invSq * normalizedScale * (flipX ? -1 : 1);
  scaleY *= squash * normalizedScale;

  const hasTopTint = activeTopColor && activeTopColor !== 'original';
  const hasPantsTint = activePantsColor && activePantsColor !== 'original';

  // Ground shadow reacts smoothly to jump height!
  const liftPx = Math.max(0, -dy);
  const shadowScale = Math.max(0.56, 1 - liftPx / 260);
  const shadowOpacity = Math.max(0.16, 0.36 - liftPx / 420);

  /* ---- Contextual Cartoon Comic FX Flags ---- */
  const showPanicFx =
    mood === 'shocked' || effectiveAction === 'panic';
  const showThinkFx =
    mood === 'thinking' || effectiveAction === 'think';
  const showWhistleFx =
    effectiveAction === 'whistle' || (showWhistle && effectiveOutfit === 'parking');
  const showCoffeeSteam =
    effectiveOutfit === 'barista' || effectiveAction === 'holdCup';
  const showSparkleFx =
    mood === 'celebrate' ||
    effectiveAction === 'celebrate' ||
    effectiveAction === 'thumbsUp' ||
    effectiveAction === 'wave';
  const showWalkDust = effectiveAction === 'walk';
  const showGavelFx = showGavel || effectiveAction === 'gavelSlam';
  const showSweatBadge =
    (effectiveOutfit === 'parking' || effectiveOutfit === 'barista') &&
    (mood === 'shocked' || mood === 'stressed');

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: renderedWidth,
        height: baseHeight,
      }}
    >
      {/* Dynamic ground contact shadow anchored firmly beneath sneakers */}
      <div
        style={{
          position: 'absolute',
          bottom: 4,
          width: Math.max(155, renderedWidth * 0.72),
          height: 28,
          borderRadius: '50%',
          background: `radial-gradient(ellipse at center, rgba(15,23,42,${shadowOpacity}) 0%, rgba(15,23,42,0) 72%)`,
          transform: `translateX(${dx * 0.45}px) scale(${shadowScale})`,
          pointerEvents: 'none',
        }}
      />

      {/* Cartoon walking dust puffs */}
      {showWalkDust && (
        <div style={{ position: 'absolute', bottom: 8, insetInline: 0, pointerEvents: 'none' }}>
          {[0, 1].map((i) => {
            const p = ((t * 2.8 + i * 0.5) % 1);
            const side = i === 0 ? -1 : 1;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: p * 18,
                  width: 24 + p * 22,
                  height: 24 + p * 18,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(241,245,249,0.75)',
                  transform: `translateX(${side * (42 + p * 54) - 12}px)`,
                  opacity: (1 - p) * 0.75,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Expressive Animated PNG Hero Container */}
      <div
        style={{
          position: 'relative',
          width: renderedWidth,
          height: baseHeight,
          transformOrigin: 'bottom center',
          transform: `translate(${dx}px, ${dy}px) perspective(900px) rotateY(${rotYDeg}deg) rotate(${rotZ}deg) scale(${scaleX}, ${scaleY})`,
          isolation: 'isolate',
          filter:
            showSweatBadge
              ? 'drop-shadow(0 18px 26px rgba(15, 23, 42, 0.34)) saturate(0.94)'
              : 'drop-shadow(0 18px 26px rgba(15, 23, 42, 0.3))',
        }}
      >
        <Img
          src={resolveMediaSrc(asset.src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
        {hasTopTint && (
          <GarmentTintOverlay maskSrc={asset.topMaskSrc} color={activeTopColor} />
        )}
        {hasPantsTint && (
          <GarmentTintOverlay
            maskSrc={asset.pantsMaskSrc}
            color={activePantsColor}
          />
        )}

        {/* Animated coffee steam wisps rising cleanly above mug */}
        {showCoffeeSteam &&
          [0, 1, 2].map((i) => {
            const p = (t * 0.95 + i * 0.33) % 1;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: 210 - p * 56,
                  left: renderedWidth * 0.48 + Math.sin(p * Math.PI * 2 + i) * 7,
                  width: 11 + p * 8,
                  height: 11 + p * 8,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  opacity: Math.sin(p * Math.PI) * 0.72,
                  pointerEvents: 'none',
                }}
              />
            );
          })}

        {/* Floating cartoon sweat drops in panic */}
        {showPanicFx && (
          <>
            <div
              style={{
                position: 'absolute',
                top: 44 + ((t * 58) % 24),
                right: 14,
                width: 16,
                height: 24,
                borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                backgroundColor: '#7DD3FC',
                border: '3px solid #0F172A',
                transform: 'rotate(18deg)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 10,
                left: renderedWidth * 0.5 - 26,
                fontSize: 38,
                fontWeight: 900,
                color: '#EF4444',
                backgroundColor: '#FEF08A',
                border: '4px solid #0F172A',
                borderRadius: '50%',
                width: 50,
                height: 50,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${0.92 + Math.abs(Math.sin(t * 16)) * 0.18}) rotate(${Math.sin(t * 14) * 10}deg)`,
                boxShadow: '0 8px 16px rgba(0,0,0,0.24)',
                pointerEvents: 'none',
              }}
            >
              !
            </div>
          </>
        )}

        {/* Floating animated question mark when thinking */}
        {showThinkFx && (
          <div
            style={{
              position: 'absolute',
              top: 6 + Math.sin(t * 4.5) * 6,
              right: -12,
              fontSize: 34,
              fontWeight: 900,
              color: '#0F172A',
              backgroundColor: '#BAE6FD',
              border: '4px solid #0F172A',
              borderRadius: '50%',
              width: 46,
              height: 46,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${8 + Math.sin(t * 3.8) * 8}deg)`,
              boxShadow: '0 8px 14px rgba(0,0,0,0.2)',
              pointerEvents: 'none',
            }}
          >
            ?
          </div>
        )}

        {/* Floating whistle sound notes */}
        {showWhistleFx &&
          ['♪', '♫'].map((sym, i) => {
            const p = (t * 1.15 + i * 0.5) % 1;
            return (
              <div
                key={sym}
                style={{
                  position: 'absolute',
                  top: 155 - p * 90,
                  left: -18 - p * 26 + i * 16,
                  fontSize: 32,
                  fontWeight: 900,
                  color: i === 0 ? '#FACC15' : '#38BDF8',
                  textShadow: '0 2px 0 #0F172A, 0 -2px 0 #0F172A, 2px 0 0 #0F172A, -2px 0 0 #0F172A',
                  opacity: Math.sin(p * Math.PI),
                  transform: `rotate(${-12 + p * 24}deg)`,
                  pointerEvents: 'none',
                }}
              >
                {sym}
              </div>
            );
          })}

        {/* Twinkling celebration / proud star sparkles */}
        {showSparkleFx &&
          [
            { left: -24, top: 68, color: '#FACC15', delay: 0 },
            { left: renderedWidth - 8, top: 52, color: '#38BDF8', delay: 1.4 },
            { left: renderedWidth * 0.14, top: -10, color: '#FDE047', delay: 2.3 },
          ].map((sp, i) => {
            const s = 0.45 + Math.abs(Math.sin(t * 5.2 + sp.delay)) * 0.72;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: sp.left,
                  top: sp.top,
                  fontSize: 34,
                  color: sp.color,
                  lineHeight: 1,
                  transform: `scale(${s}) rotate(${Math.sin(t * 3 + i) * 20}deg)`,
                  textShadow: '0 2px 6px rgba(15,23,42,0.35)',
                  pointerEvents: 'none',
                }}
              >
                ✦
              </div>
            );
          })}

        {/* Panic alert badge on Parking/Barista outfits */}
        {showSweatBadge && !showPanicFx && (
          <div
            style={{
              position: 'absolute',
              top: 22,
              right: -10,
              fontSize: 32,
              fontWeight: 900,
              color: '#EF4444',
              backgroundColor: '#FFFFFF',
              border: '4px solid #0F172A',
              borderRadius: '50%',
              width: 46,
              height: 46,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 16px rgba(0,0,0,0.22)',
              pointerEvents: 'none',
            }}
          >
            !
          </div>
        )}

        {/* Animated comic gavel swing in Ch05 */}
        {showGavelFx && (
          <div
            style={{
              position: 'absolute',
              right: -56,
              top: 108,
              transformOrigin: '24px 86px',
              transform: `rotate(${-52 + gavelProgress * 78}deg)`,
              pointerEvents: 'none',
            }}
          >
            <svg width="110" height="100" viewBox="0 0 110 100">
              <rect
                x="18"
                y="46"
                width="74"
                height="16"
                rx="7"
                fill="#8C5A32"
                stroke="#451A03"
                strokeWidth="4"
                transform="rotate(-38 55 54)"
              />
              <rect
                x="58"
                y="8"
                width="34"
                height="56"
                rx="9"
                fill="#A16207"
                stroke="#451A03"
                strokeWidth="4"
                transform="rotate(-38 75 36)"
              />
            </svg>
          </div>
        )}

        {/* Held card prop (e.g. Kader Serikat Manusia card in Ch04) */}
        {holdCard && (
          <div
            style={{
              position: 'absolute',
              left: -118,
              top: 252,
              zIndex: 3,
              transform: flipX ? 'scaleX(-1)' : undefined,
            }}
          >
            {holdCard}
          </div>
        )}
      </div>
    </div>
  );
};
