import React, { useLayoutEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  applyHeroAppearance,
  applyHeroVideoPose,
  buildHeroCharacter3D,
  HeroCharacterRig,
  HeroOutfit,
} from '../three/heroCharacter3D';
import {
  applySupportVideoPose,
  buildRobot3D,
  buildSupportHuman3D,
  SupportCharacterRig,
  SupportRole,
} from '../three/supportingCharacters3D';

const RENDER_W = 340;
const RENDER_H = 540;

interface SharedVideoRenderer {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  heroRig: HeroCharacterRig;
  supportRigs: Partial<Record<SupportRole, SupportCharacterRig>>;
}

let sharedBundle: SharedVideoRenderer | null = null;
let webglUnavailable = false;

function getSharedVideoRenderer(): SharedVideoRenderer | null {
  if (webglUnavailable) return null;
  if (sharedBundle) return sharedBundle;

  try {
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.setPixelRatio(1);
    renderer.setSize(RENDER_W, RENDER_H, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40.53, RENDER_W / RENDER_H, 0.1, 30);
    camera.position.set(0, 1.38, 3.85);
    camera.lookAt(0, 1.23, 0);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2d5c8, 1.12);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.25);
    keyLight.position.set(1.8, 3.6, 5.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfff7ed, 0.96);
    fillLight.position.set(-2.8, 1.6, 4.2);
    scene.add(fillLight);

    const bounceLight = new THREE.DirectionalLight(0xfff4e6, 0.36);
    bounceLight.position.set(0, -2.5, 4.0);
    scene.add(bounceLight);

    const rimLight = new THREE.DirectionalLight(0xfef3c7, 0.48);
    rimLight.position.set(-1.2, 2.8, -3.5);
    scene.add(rimLight);

    const heroRig = buildHeroCharacter3D(renderer.capabilities.getMaxAnisotropy());
    heroRig.root.visible = false;
    scene.add(heroRig.root);

    sharedBundle = {
      renderer,
      scene,
      camera,
      heroRig,
      supportRigs: {},
    };
    return sharedBundle;
  } catch {
    webglUnavailable = true;
    return null;
  }
}

function hideAllRigs(bundle: SharedVideoRenderer) {
  bundle.heroRig.root.visible = false;
  for (const key of Object.keys(bundle.supportRigs) as SupportRole[]) {
    const r = bundle.supportRigs[key];
    if (r) r.root.visible = false;
  }
}

function getOrCreateSupportRig(
  bundle: SharedVideoRenderer,
  role: SupportRole
): SupportCharacterRig {
  const existing = bundle.supportRigs[role];
  if (existing) return existing;
  const created = role === 'rob' ? buildRobot3D() : buildSupportHuman3D(role);
  created.root.visible = false;
  bundle.scene.add(created.root);
  bundle.supportRigs[role] = created;
  return created;
}

export interface Kamu3DCharacterProps {
  outfit: HeroOutfit;
  state: string;
  t: number;
  facing?: number;
  topColor?: string;
  pantsColor?: string;
  showFxBadges?: boolean;
  fallback?: React.ReactNode;
}

export const Kamu3DCharacter: React.FC<Kamu3DCharacterProps> = ({
  outfit,
  state,
  t,
  facing = 1,
  topColor = 'original',
  pantsColor = 'original',
  showFxBadges = false,
  fallback = null,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [renderFailed, setRenderFailed] = useState(false);

  useLayoutEffect(() => {
    const bundle = getSharedVideoRenderer();
    const target = canvasRef.current;
    if (!bundle || !target) {
      setRenderFailed(true);
      return;
    }

    const ctx = target.getContext('2d');
    if (!ctx) {
      setRenderFailed(true);
      return;
    }

    hideAllRigs(bundle);
    bundle.heroRig.root.visible = true;
    bundle.camera.position.set(0, 1.38, 3.85);
    bundle.camera.lookAt(0, 1.23, 0);

    applyHeroAppearance(bundle.heroRig, outfit, topColor, pantsColor, 'clay');
    applyHeroVideoPose(bundle.heroRig, t, state, outfit, facing, showFxBadges);
    bundle.renderer.render(bundle.scene, bundle.camera);

    ctx.clearRect(0, 0, RENDER_W, RENDER_H);
    ctx.drawImage(bundle.renderer.domElement, 0, 0, RENDER_W, RENDER_H);
  }, [outfit, state, t, facing, topColor, pantsColor, showFxBadges]);

  if (renderFailed) {
    return <>{fallback}</>;
  }

  let heroElevation = 0;
  let heroShiftX = Math.sin(t * 1.9) * 1.2;
  if (state === 'jump') {
    const jumpPhase = (t * 1.65) % 1;
    heroElevation = 4 * jumpPhase * (1 - jumpPhase);
  } else if (state === 'cheer') {
    heroElevation = Math.abs(Math.sin(t * 9.0)) * 0.45;
  } else if (state === 'walk') {
    heroElevation = Math.abs(Math.sin(t * 11.2)) * 0.24;
  } else if (state === 'shake') {
    heroElevation = Math.abs(Math.sin(t * 14)) * 0.2;
    heroShiftX = Math.sin(t * 34) * 3.0;
  }
  const shadowScale = 1 - heroElevation * 0.26;
  const shadowAlpha = Math.max(0.12, 0.28 - heroElevation * 0.11);

  return (
    <div style={{ position: 'relative', width: 120, height: 190, pointerEvents: 'none' }}>
      {/* Soft radial ground shadow synced to 3D sneaker height & lateral motion */}
      <div
        style={{
          position: 'absolute',
          left: 22,
          bottom: -5,
          width: 76,
          height: 15,
          background: `radial-gradient(ellipse at center, rgba(15, 23, 42, ${shadowAlpha}) 0%, rgba(15, 23, 42, ${shadowAlpha * 0.45}) 58%, rgba(15, 23, 42, 0) 100%)`,
          borderRadius: '50%',
          transform: `translateX(${heroShiftX}px) scale(${shadowScale})`,
        }}
      />
      {/* Slightly oversized canvas anchored at bottom center so jumping/cheering limbs never clip */}
      <canvas
        ref={canvasRef}
        width={RENDER_W}
        height={RENDER_H}
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -20,
          width: 170,
          height: 270,
          transform: 'translateX(-50%)',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export interface Support3DCharacterProps {
  role: SupportRole;
  state: string;
  t: number;
  facing?: number;
  error?: boolean;
  fallback?: React.ReactNode;
}

export const Support3DCharacter: React.FC<Support3DCharacterProps> = ({
  role,
  state,
  t,
  facing = 1,
  error = false,
  fallback = null,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [renderFailed, setRenderFailed] = useState(false);

  useLayoutEffect(() => {
    const bundle = getSharedVideoRenderer();
    const target = canvasRef.current;
    if (!bundle || !target) {
      setRenderFailed(true);
      return;
    }

    const ctx = target.getContext('2d');
    if (!ctx) {
      setRenderFailed(true);
      return;
    }

    hideAllRigs(bundle);
    const rig = getOrCreateSupportRig(bundle, role);
    rig.root.visible = true;

    if (role === 'rob') {
      bundle.camera.position.set(0, 1.18, 3.65);
      bundle.camera.lookAt(0, 1.08, 0);
    } else {
      bundle.camera.position.set(0, 1.38, 3.85);
      bundle.camera.lookAt(0, 1.23, 0);
    }

    applySupportVideoPose(rig, t, state, facing, error);
    bundle.renderer.render(bundle.scene, bundle.camera);

    ctx.clearRect(0, 0, RENDER_W, RENDER_H);
    ctx.drawImage(bundle.renderer.domElement, 0, 0, RENDER_W, RENDER_H);
  }, [role, state, t, facing, error]);

  if (renderFailed) {
    return <>{fallback}</>;
  }

  if (role === 'rob') {
    const isErr = error || state === 'shake';
    let robElev = 0.2 + Math.sin(t * 3.8) * 0.14;
    let robShiftX = Math.sin(t * 1.9) * 1.6;
    if (isErr) {
      robShiftX = Math.sin(t * 38) * 4.0;
      robElev += Math.abs(Math.sin(t * 28)) * 0.1;
    } else if (state === 'jump' || state === 'cheer') {
      robElev = 0.24 + Math.abs(Math.sin(t * 9.0)) * 0.52;
    }
    const robShadowScale = Math.max(0.65, 1 - robElev * 0.26);
    const robColor = isErr ? '239, 68, 68' : '14, 165, 233';
    return (
      <div style={{ position: 'relative', width: 110, height: 130, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 21,
            bottom: -5,
            width: 68,
            height: 13,
            background: `radial-gradient(ellipse at center, rgba(${robColor}, 0.34) 0%, rgba(15, 23, 42, 0.22) 55%, rgba(15, 23, 42, 0) 100%)`,
            borderRadius: '50%',
            transform: `translateX(${robShiftX}px) scale(${robShadowScale})`,
          }}
        />
        <canvas
          ref={canvasRef}
          width={RENDER_W}
          height={RENDER_H}
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -22,
            width: 146,
            height: 232,
            transform: 'translateX(-50%)',
            display: 'block',
            pointerEvents: 'none',
          }}
        />
      </div>
    );
  }

  let supElev = 0;
  let supShiftX = Math.sin(t * 1.9) * 1.0;
  if (state === 'jump' || state === 'cheer') {
    supElev = Math.abs(Math.sin(t * 8.8)) * 0.44;
  } else if (state === 'walk') {
    supElev = Math.abs(Math.sin(t * 11.2)) * 0.22;
  } else if (state === 'shake') {
    supElev = Math.abs(Math.sin(t * 14)) * 0.18;
    supShiftX = Math.sin(t * 32) * 2.5;
  }
  const supShadowScale = 1 - supElev * 0.25;
  const supShadowAlpha = Math.max(0.12, 0.26 - supElev * 0.1);

  return (
    <div style={{ position: 'relative', width: 120, height: 190, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: 22,
          bottom: -5,
          width: 76,
          height: 14,
          background: `radial-gradient(ellipse at center, rgba(15, 23, 42, ${supShadowAlpha}) 0%, rgba(15, 23, 42, ${supShadowAlpha * 0.45}) 58%, rgba(15, 23, 42, 0) 100%)`,
          borderRadius: '50%',
          transform: `translateX(${supShiftX}px) scale(${supShadowScale})`,
        }}
      />
      <canvas
        ref={canvasRef}
        width={RENDER_W}
        height={RENDER_H}
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -20,
          width: 170,
          height: 270,
          transform: 'translateX(-50%)',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
