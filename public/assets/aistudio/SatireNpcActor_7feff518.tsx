import React from 'react';
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { resolveMediaSrc } from './mediaSrc';

export type NpcRole = 'boss' | 'coworker' | 'customer' | 'robot';

export type NpcAction =
  | 'idle'
  | 'walk'
  | 'talk'
  | 'react'
  | 'shake'
  | 'hover'
  | 'cheer';

const NPC_META: Record<
  NpcRole,
  { src: string; width: number; height: number; baseScale: number }
> = {
  boss: {
    src: '/assets/character3d/npc3d-boss.png',
    width: 549,
    height: 980,
    baseScale: 0.98,
  },
  coworker: {
    src: '/assets/character3d/npc3d-coworker.png',
    width: 364,
    height: 980,
    baseScale: 0.92,
  },
  customer: {
    src: '/assets/character3d/npc3d-customer.png',
    width: 560,
    height: 980,
    baseScale: 0.94,
  },
  robot: {
    src: '/assets/character3d/npc3d-robot.png',
    width: 728,
    height: 980,
    baseScale: 0.54,
  },
};

export interface SatireNpcActorProps {
  role: NpcRole;
  /** Facing flip so NPCs face the hero or each other */
  flipX?: boolean;
  scale?: number;
  /** 0..1 entrance animation multiplier offset */
  enterDelaySec?: number;
  /** Action state for expressive comic kinematics */
  action?: NpcAction;
  /** Optional short comic speech line above NPC head */
  speechText?: string;
  speechBg?: string;
  speechColor?: string;
  speechTail?: 'center' | 'left' | 'right';
  /** Optional small role label badge above NPC (e.g. "BOS", "PELANGGAN", "AI 2.0") */
  nameTag?: string;
  /** Optional red glitch/error tint overlay for robot malfunctions */
  isError?: boolean;
  /** Optional comic reaction symbol ('!', '?', '💢', '✨') */
  emote?: string;
  /** Optional horizontal slide-in distance (px) during entrance */
  slideFromX?: number;
  opacity?: number;
  /** Slight tilt in degrees for 2.5D interaction feel */
  tiltDeg?: number;
}

export const SatireNpcActor: React.FC<SatireNpcActorProps> = ({
  role,
  flipX = false,
  scale = 1,
  enterDelaySec = 0,
  action = 'idle',
  speechText,
  speechBg = '#FFFFFF',
  speechColor = '#0F172A',
  speechTail = 'center',
  nameTag,
  isError = false,
  emote,
  slideFromX = 0,
  opacity = 1,
  tiltDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const meta = NPC_META[role];

  const localFrame = Math.max(0, Math.round((sec - enterDelaySec) * fps));
  const enterPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  if (sec < enterDelaySec) return null;

  const isTalking = Boolean(speechText) || action === 'talk';
  const isRobot = role === 'robot';

  // Alive continuous kinematics
  const baseH = 540 * meta.baseScale * scale;
  const aspect = meta.width / meta.height;
  const drawW = baseH * aspect;

  let tx = interpolate(enterPop, [0, 1], [slideFromX, 0]);
  let ty = 0;
  let rot = tiltDeg;
  let sx = 1;
  let sy = 1;

  if (isRobot) {
    ty += Math.sin(sec * 3.6) * 18;
    rot += Math.sin(sec * 2.1) * 4;
    if (action === 'shake' || isError) {
      tx += Math.sin(sec * 42) * 10;
      rot += Math.sin(sec * 35) * 7;
    }
  } else if (action === 'walk') {
    ty += -Math.abs(Math.sin(sec * 10)) * 18;
    rot += Math.sin(sec * 10) * 3.2;
    sy = 1 + Math.sin(sec * 20) * 0.03;
    sx = 1 / sy;
  } else if (action === 'cheer') {
    ty += -Math.abs(Math.sin(sec * 8.2)) * 22;
    rot += Math.sin(sec * 4.5) * 4;
    sy = 1 + Math.sin(sec * 8.2) * 0.04;
    sx = 1 / sy;
  } else if (action === 'shake') {
    tx += Math.sin(sec * 38) * 7;
    rot += Math.sin(sec * 28) * 3.5;
  } else if (action === 'react') {
    ty += -Math.sin(Math.min(1, localFrame / 10) * Math.PI) * 26;
    sy = 1 + (1 - enterPop) * 0.14;
    sx = 1 / sy;
  } else {
    ty += Math.sin(sec * 2.6 + (role === 'boss' ? 0.5 : 1.8)) * 5;
  }

  // Subtle lip-sync style bounce when speaking
  if (isTalking) {
    const pulse = Math.abs(Math.sin(sec * 13)) * 0.045;
    sy += pulse;
    sx -= pulse * 0.5;
    ty -= pulse * 60;
  }

  const tailLeft =
    speechTail === 'left' ? '26%' : speechTail === 'right' ? '74%' : '50%';

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: opacity * Math.min(1, enterPop * 1.4),
        transform: `translate3d(${tx}px, ${ty}px, 0)`,
        pointerEvents: 'none',
      }}
    >
      {/* Speech Bubble above NPC */}
      {speechText && (
        <div
          style={{
            position: 'absolute',
            bottom: baseH + (isRobot ? 26 : 16),
            zIndex: 30,
            maxWidth: 310,
            minWidth: 145,
            backgroundColor: speechBg,
            color: speechColor,
            border: '5px solid #0F172A',
            borderRadius: 18,
            padding: '10px 18px',
            fontSize: 20,
            fontWeight: 900,
            lineHeight: 1.15,
            textAlign: 'center',
            textTransform: 'uppercase',
            boxShadow: '0 12px 24px rgba(15, 23, 42, 0.34)',
            transform: `scale(${interpolate(Math.min(1, enterPop), [0, 1], [0.65, 1])})`,
            transformOrigin: `${tailLeft} 100%`,
          }}
        >
          {speechText}
          <div
            style={{
              position: 'absolute',
              bottom: -13,
              left: tailLeft,
              transform: 'translateX(-50%) rotate(45deg)',
              width: 18,
              height: 18,
              backgroundColor: speechBg,
              borderRight: '5px solid #0F172A',
              borderBottom: '5px solid #0F172A',
            }}
          />
        </div>
      )}

      {/* Optional compact role tag when not speaking */}
      {!speechText && nameTag && (
        <div
          style={{
            position: 'absolute',
            bottom: baseH + 8,
            backgroundColor: '#0F172A',
            color: '#FACC15',
            border: '3px solid #FACC15',
            borderRadius: 8,
            padding: '3px 12px',
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
            boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
          }}
        >
          {nameTag}
        </div>
      )}

      {/* Optional comic emote floating next to head */}
      {emote && (
        <div
          style={{
            position: 'absolute',
            top: -12,
            right: -18,
            fontSize: 38,
            fontWeight: 900,
            color: emote === '!' ? '#EF4444' : '#FACC15',
            textShadow: '0 4px 0 #0F172A, 0 8px 16px rgba(0,0,0,0.4)',
            transform: `rotate(${Math.sin(sec * 11) * 14}deg) scale(${0.95 + Math.sin(sec * 9) * 0.12})`,
            zIndex: 25,
          }}
        >
          {emote}
        </div>
      )}

      {/* Dynamic robot error spark badge */}
      {isRobot && isError && (
        <div
          style={{
            position: 'absolute',
            top: 42,
            left: '50%',
            transform: `translateX(-50%) rotate(${Math.floor(sec * 8) % 2 === 0 ? -4 : 4}deg)`,
            backgroundColor: '#DC2626',
            color: '#FEF08A',
            border: '3px solid #0F172A',
            borderRadius: 8,
            padding: '2px 10px',
            fontSize: 14,
            fontWeight: 900,
            zIndex: 24,
            whiteSpace: 'nowrap',
          }}
        >
          ERR 503
        </div>
      )}

      {/* Sprite wrapper */}
      <div
        style={{
          width: drawW,
          height: baseH,
          transformOrigin: '50% 100%',
          transform: `scaleX(${flipX ? -sx : sx}) scaleY(${sy}) rotate(${rot}deg)`,
          filter: isError
            ? 'drop-shadow(0 0 18px rgba(239,68,68,0.85)) saturate(1.2)'
            : isRobot
              ? 'drop-shadow(0 16px 26px rgba(56,189,248,0.38))'
              : 'drop-shadow(0 18px 26px rgba(15,23,42,0.28))',
        }}
      >
        <Img
          src={resolveMediaSrc(meta.src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>

      {/* Ground contact shadow */}
      <div
        style={{
          position: 'absolute',
          bottom: isRobot ? -22 : -10,
          width: drawW * (isRobot ? 0.56 : 0.72),
          height: isRobot ? 18 : 22,
          borderRadius: '50%',
          backgroundColor: 'rgba(15, 23, 42, 0.3)',
          filter: 'blur(4px)',
          transform: `scale(${isRobot ? 1 - Math.sin(sec * 3.6) * 0.14 : 1})`,
          zIndex: -1,
        }}
      />
    </div>
  );
};
