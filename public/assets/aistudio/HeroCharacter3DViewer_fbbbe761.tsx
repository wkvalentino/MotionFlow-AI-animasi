import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Download,
  Maximize2,
  RotateCw,
  X,
} from 'lucide-react';
import {
  applyHeroAppearance,
  buildHeroCharacter3D,
  disposeHeroCharacter3D,
  HeroCharacterRig,
  HeroMaterialStyle,
  HeroOutfit,
  HeroPoseId,
  updateHeroAnimation,
} from '../three/heroCharacter3D';
import {
  createContactShadowTexture,
  createPedestalTexture,
} from '../three/proceduralTextures';

interface HeroCharacter3DViewerProps {
  outfit: HeroOutfit;
  topColor: string;
  pantsColor: string;
  onOutfitChange?: (next: HeroOutfit) => void;
  className?: string;
}

const POSE_OPTIONS: Array<{ id: HeroPoseId; label: string }> = [
  { id: 'happy', label: 'Senyum' },
  { id: 'shocked', label: 'Panik' },
  { id: 'thinking', label: 'Mikir' },
  { id: 'celebrate', label: 'Joget' },
];

const OUTFIT_OPTIONS: Array<{ id: HeroOutfit; label: string }> = [
  { id: 'casual', label: 'Kasual' },
  { id: 'parking', label: 'Parkir' },
  { id: 'barista', label: 'Barista' },
  { id: 'chief', label: 'Auditor' },
];

const CAMERA_PRESETS: Record<
  'front' | 'side' | 'back' | 'closeup',
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  front: { label: 'Depan', pos: [0, 1.32, 4.15], target: [0, 1.0, 0] },
  side: { label: 'Samping', pos: [3.8, 1.32, 1.3], target: [0, 1.0, 0] },
  back: { label: 'Belakang', pos: [0, 1.35, -4.05], target: [0, 1.0, 0] },
  closeup: { label: 'Wajah', pos: [0.35, 1.56, 1.95], target: [0, 1.48, 0] },
};

// Pre-allocated vectors for zero-GC camera damping
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface StageCanvasProps {
  outfit: HeroOutfit;
  topColor: string;
  pantsColor: string;
  pose: HeroPoseId;
  style: HeroMaterialStyle;
  autoRotate: boolean;
  cameraPresetKey: { id: 'front' | 'side' | 'back' | 'closeup'; nonce: number };
  exportRequest?: { type: 'png' | 'glb'; nonce: number } | null;
  onExportDone?: (message: string) => void;
  showPedestal?: boolean;
  className?: string;
}

const HeroThreeStage: React.FC<StageCanvasProps> = ({
  outfit,
  topColor,
  pantsColor,
  pose,
  style,
  autoRotate,
  cameraPresetKey,
  exportRequest,
  onExportDone,
  showPedestal = true,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HeroCharacterRig | null>(null);
  const stateRef = useRef({
    outfit,
    topColor,
    pantsColor,
    pose,
    style,
    autoRotate,
  });
  const camTransitionRef = useRef<{ active: boolean }>({ active: false });
  const exportHandledRef = useRef<number>(0);
  const sceneBundleRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    pedestalGroup: THREE.Group;
  } | null>(null);

  // Keep refs synced without recreating WebGL renderer
  useEffect(() => {
    stateRef.current = { outfit, topColor, pantsColor, pose, style, autoRotate };
    if (rigRef.current) {
      applyHeroAppearance(rigRef.current, outfit, topColor, pantsColor, style);
    }
    if (sceneBundleRef.current) {
      sceneBundleRef.current.controls.autoRotate = autoRotate;
      sceneBundleRef.current.pedestalGroup.visible = showPedestal;
      sceneBundleRef.current.scene.background =
        style === 'toon' ? new THREE.Color(0xeef6ff) : new THREE.Color(0x101c30);
      sceneBundleRef.current.scene.fog = new THREE.Fog(
        style === 'toon' ? 0xeef6ff : 0x101c30,
        7.5,
        16
      );
    }
  }, [outfit, topColor, pantsColor, pose, style, autoRotate, showPedestal]);

  // Trigger smooth camera preset transitions
  useEffect(() => {
    if (cameraPresetKey.nonce === 0) return;
    const p = CAMERA_PRESETS[cameraPresetKey.id];
    _camGoalPos.set(p.pos[0], p.pos[1], p.pos[2]);
    _camGoalTarget.set(p.target[0], p.target[1], p.target[2]);
    camTransitionRef.current.active = true;
  }, [cameraPresetKey]);

  // Handle PNG snapshot & GLB 3D model export cleanly
  useEffect(() => {
    if (!exportRequest || exportRequest.nonce === exportHandledRef.current) return;
    const bundle = sceneBundleRef.current;
    const rig = rigRef.current;
    if (!bundle || !rig) return;
    exportHandledRef.current = exportRequest.nonce;

    if (exportRequest.type === 'png') {
      bundle.renderer.render(bundle.scene, bundle.camera);
      const dataUrl = bundle.renderer.domElement.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `karakter-3d-${stateRef.current.outfit}-${stateRef.current.pose}.png`;
      a.click();
      onExportDone?.('Snapshot PNG karakter 3D berhasil diunduh.');
    } else if (exportRequest.type === 'glb') {
      // Export clean character hierarchy without outlines so it works cleanly in Blender/Unity
      const hiddenStates: boolean[] = rig.outlineMeshes.map((o) => o.visible);
      rig.outlineMeshes.forEach((o) => {
        o.visible = false;
      });
      const exporter = new GLTFExporter();
      exporter.parse(
        rig.root,
        (result) => {
          rig.outlineMeshes.forEach((o, i) => {
            o.visible = hiddenStates[i];
          });
          if (result instanceof ArrayBuffer) {
            const blob = new Blob([result], { type: 'model/gltf-binary' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `karakter-3d-${stateRef.current.outfit}.glb`;
            a.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1500);
            onExportDone?.('Model 3D (.GLB) berhasil diekspor.');
          }
        },
        () => {
          rig.outlineMeshes.forEach((o, i) => {
            o.visible = hiddenStates[i];
          });
          onExportDone?.('Gagal mengekspor GLB.');
        },
        { binary: true }
      );
    }
  }, [exportRequest, onExportDone]);

  // Mount Three.js renderer once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(
      stateRef.current.style === 'toon' ? 0xeef6ff : 0x101c30
    );
    scene.fog = new THREE.Fog(
      stateRef.current.style === 'toon' ? 0xeef6ff : 0x101c30,
      7.5,
      16
    );

    // Mandatory studio environment map for crisp eyes, whistle, gold pin & badge reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 1.32, 4.15);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.0, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 1.7;
    controls.maxDistance = 6.2;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotate = stateRef.current.autoRotate;
    controls.autoRotateSpeed = 1.9;
    controls.update();

    const onControlStart = () => {
      camTransitionRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Balanced warm/cool studio lighting rig (max 1 shadow caster)
    const hemiLight = new THREE.HemisphereLight(0xf1f5ff, 0x475569, 0.82);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.55);
    keyLight.position.set(2.2, 4.4, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.2;
    keyLight.shadow.camera.right = 2.2;
    keyLight.shadow.camera.top = 2.8;
    keyLight.shadow.camera.bottom = -0.8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.78);
    fillLight.position.set(-3.2, 2.2, 3.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfef08a, 0.65);
    rimLight.position.set(-1.5, 3.2, -3.5);
    scene.add(rimLight);

    // Turntable studio pedestal + contact shadow grounding
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const pedestalGroup = new THREE.Group();
    pedestalGroup.visible = showPedestal;

    const pedTex = createPedestalTexture(maxAniso);
    const pedTopGeo = new THREE.CylinderGeometry(0.92, 0.98, 0.09, 48);
    const pedTopMat = new THREE.MeshStandardMaterial({
      map: pedTex,
      roughness: 0.48,
      metalness: 0.25,
    });
    const pedTop = new THREE.Mesh(pedTopGeo, pedTopMat);
    pedTop.position.set(0, -0.048, 0);
    pedTop.receiveShadow = true;
    pedestalGroup.add(pedTop);

    const pedRingGeo = new THREE.TorusGeometry(0.955, 0.016, 12, 64);
    const pedRingMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.28,
      metalness: 0.78,
    });
    const pedRing = new THREE.Mesh(pedRingGeo, pedRingMat);
    pedRing.rotation.x = Math.PI / 2;
    pedRing.position.set(0, -0.005, 0);
    pedestalGroup.add(pedRing);

    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(1.15, 0.95);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.004, 0.02);
    pedestalGroup.add(shadowPlane);

    scene.add(pedestalGroup);

    // Build sculpted 3D Hero Character
    const rig = buildHeroCharacter3D(maxAniso);
    rigRef.current = rig;
    applyHeroAppearance(
      rig,
      stateRef.current.outfit,
      stateRef.current.topColor,
      stateRef.current.pantsColor,
      stateRef.current.style
    );
    scene.add(rig.root);

    sceneBundleRef.current = { renderer, scene, camera, controls, pedestalGroup };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ResizeObserver for crisp responsive framing
    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // Animation loop paced properly on software WebGL
    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const nowMs = performance.now();
      const elapsedSec = (nowMs - startMs) / 1000;
      const deltaSec = Math.min(0.05, Math.max(0.001, (nowMs - prevMs) / 1000));
      prevMs = nowMs;

      if (camTransitionRef.current.active) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoalPos.x, 7, deltaSec);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoalPos.y, 7, deltaSec);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoalPos.z, 7, deltaSec);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _camGoalTarget.x, 7, deltaSec);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _camGoalTarget.y, 7, deltaSec);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _camGoalTarget.z, 7, deltaSec);
        if (
          camera.position.distanceTo(_camGoalPos) < 0.02 &&
          controls.target.distanceTo(_camGoalTarget) < 0.02
        ) {
          camTransitionRef.current.active = false;
        }
      }

      controls.update();
      updateHeroAnimation(
        rig,
        elapsedSec,
        deltaSec,
        stateRef.current.pose,
        stateRef.current.outfit
      );

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      disposeHeroCharacter3D(rig);
      pedTopGeo.dispose();
      pedTopMat.dispose();
      pedRingGeo.dispose();
      pedRingMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      pedTex.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      rigRef.current = null;
      sceneBundleRef.current = null;
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} />;
};

export const HeroCharacter3DViewer: React.FC<HeroCharacter3DViewerProps> = ({
  outfit,
  topColor,
  pantsColor,
  onOutfitChange,
  className = '',
}) => {
  const [pose, setPose] = useState<HeroPoseId>('happy');
  const [style, setStyle] = useState<HeroMaterialStyle>('clay');
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [studioOpen, setStudioOpen] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [modalOutfit, setModalOutfit] = useState<HeroOutfit>(outfit);
  const [camPreset, setCamPreset] = useState<{
    id: 'front' | 'side' | 'back' | 'closeup';
    nonce: number;
  }>({ id: 'front', nonce: 0 });
  const [exportReq, setExportReq] = useState<{
    type: 'png' | 'glb';
    nonce: number;
  } | null>(null);
  const [exportNote, setExportNote] = useState<string>('');

  useEffect(() => {
    setModalOutfit(outfit);
  }, [outfit]);

  // Keyboard shortcuts inside full-screen Studio 3D modal (H to toggle dock, Esc to close)
  useEffect(() => {
    if (!studioOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStudioOpen(false);
      else if (e.key.toLowerCase() === 'h') setDockCollapsed((prev) => !prev);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [studioOpen]);

  const activeOutfit = studioOpen ? modalOutfit : outfit;

  const triggerExport = (type: 'png' | 'glb') => {
    setExportNote('');
    setExportReq({ type, nonce: Date.now() });
  };

  return (
    <div className={`flex flex-col items-center gap-2.5 w-full ${className}`}>
      {/* Inline Compact Real 3D Preview */}
      <div className="relative w-full h-60 rounded-lg overflow-hidden border border-white/10 bg-[#101c30]">
        {!studioOpen && (
          <HeroThreeStage
            outfit={outfit}
            topColor={topColor}
            pantsColor={pantsColor}
            pose={pose}
            style={style}
            autoRotate={autoRotate}
            cameraPresetKey={camPreset}
            className="cursor-grab active:cursor-grabbing"
          />
        )}

        {/* Corner actions: Studio Expand & Auto-Rotate */}
        <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            title="Putar otomatis 360°"
            className={`p-1.5 rounded-md border text-[10px] cursor-pointer transition-colors ${
              autoRotate
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-[#09111E]/90 text-slate-200 border-white/15 hover:text-white'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            title="Buka Studio 3D Layar Penuh"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#09111E]/90 border border-white/15 text-[10px] font-semibold text-amber-300 hover:bg-amber-400 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            Studio 3D
          </button>
        </div>

        {/* Style toggle bottom-left */}
        <div className="absolute bottom-2 left-2 flex rounded-md overflow-hidden border border-white/15 z-10">
          <button
            type="button"
            onClick={() => setStyle('clay')}
            className={`px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
              style === 'clay'
                ? 'bg-sky-400 text-slate-950'
                : 'bg-[#09111E]/90 text-slate-300 hover:text-white'
            }`}
          >
            Clay 3D
          </button>
          <button
            type="button"
            onClick={() => setStyle('toon')}
            className={`px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
              style === 'toon'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-[#09111E]/90 text-slate-300 hover:text-white'
            }`}
          >
            Kartun
          </button>
        </div>
      </div>

      {/* Inline Pose Selector */}
      <div className="flex flex-wrap justify-center gap-1">
        {POSE_OPTIONS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPose(p.id)}
            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold border cursor-pointer transition-colors ${
              pose === p.id
                ? 'bg-sky-500 text-slate-950 border-sky-400'
                : 'bg-[#09111E] border-white/10 text-slate-300 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Full-Viewport Studio 3D Modal with Collapsible Bottom Control Dock */}
      {studioOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] bg-[#0b1322] flex flex-col overflow-hidden">
            {/* Unobstructed 100% 3D Viewport */}
            <div className="absolute inset-0">
              <HeroThreeStage
                outfit={activeOutfit}
                topColor={topColor}
                pantsColor={pantsColor}
                pose={pose}
                style={style}
                autoRotate={autoRotate}
                cameraPresetKey={camPreset}
                exportRequest={exportReq}
                onExportDone={(msg) => setExportNote(msg)}
                showPedestal
                className="cursor-grab active:cursor-grabbing"
              />
            </div>

            {/* Minimal Top Title Badge */}
            <div className="relative z-10 flex items-center justify-between px-5 py-4 pointer-events-none">
              <div
                className={`px-3.5 py-2 rounded-xl border pointer-events-auto ${
                  style === 'toon'
                    ? 'bg-white/95 text-slate-900 border-slate-900/20'
                    : 'bg-[#09111E]/90 text-slate-100 border-white/15'
                }`}
              >
                <div className="text-sm font-bold leading-tight">
                  Studio Karakter 3D · KAMU
                </div>
                <div
                  className={`text-[11px] ${
                    style === 'toon' ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  Seret untuk putar 360° · Scroll untuk zoom · Pintasan H
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStudioOpen(false)}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#09111E]/90 border border-white/15 text-xs font-semibold text-slate-100 hover:bg-red-500 hover:border-red-400 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                Tutup
              </button>
            </div>

            {/* Transient export confirmation toast */}
            {exportNote && (
              <div className="fixed top-20 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold shadow">
                {exportNote}
              </div>
            )}

            {/* Collapsible Unified Bottom Control Dock */}
            <div
              className="fixed left-1/2 -translate-x-1/2 bottom-5 z-20 flex flex-col items-center w-[min(960px,94vw)] transition-transform duration-300"
              style={{
                transform: `translateX(-50%) translateY(${
                  dockCollapsed ? 'calc(100% - 34px)' : '0%'
                })`,
              }}
            >
              <button
                type="button"
                onClick={() => setDockCollapsed((v) => !v)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-t-lg bg-[#09111E]/95 border border-b-0 border-white/15 text-[11px] font-semibold text-slate-200 hover:text-amber-300 cursor-pointer"
              >
                {dockCollapsed ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    Tampilkan Kontrol
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    Sembunyikan Kontrol
                  </>
                )}
              </button>

              <div className="w-full rounded-xl bg-[#09111E]/95 border border-white/15 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                {/* Outfit Switcher */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mr-0.5">
                    Kostum
                  </span>
                  {OUTFIT_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        setModalOutfit(o.id);
                        onOutfitChange?.(o.id);
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                        activeOutfit === o.id
                          ? 'bg-amber-400 text-slate-950 border-amber-300'
                          : 'bg-[#101c30] border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>

                {/* Pose Switcher */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mr-0.5">
                    Pose
                  </span>
                  {POSE_OPTIONS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPose(p.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                        pose === p.id
                          ? 'bg-sky-400 text-slate-950 border-sky-300'
                          : 'bg-[#101c30] border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {/* Material Style */}
                <div className="flex rounded-md overflow-hidden border border-white/15">
                  <button
                    type="button"
                    onClick={() => setStyle('clay')}
                    className={`px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      style === 'clay'
                        ? 'bg-sky-400 text-slate-950'
                        : 'bg-[#101c30] text-slate-300 hover:text-white'
                    }`}
                  >
                    Clay 3D
                  </button>
                  <button
                    type="button"
                    onClick={() => setStyle('toon')}
                    className={`px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      style === 'toon'
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-[#101c30] text-slate-300 hover:text-white'
                    }`}
                  >
                    Kartun Video
                  </button>
                </div>

                {/* Camera Presets */}
                <div className="flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5 text-slate-400 mr-0.5" />
                  {(Object.keys(CAMERA_PRESETS) as Array<keyof typeof CAMERA_PRESETS>).map(
                    (key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCamPreset({ id: key, nonce: Date.now() })}
                        className="px-2 py-1 rounded-md text-[11px] font-medium bg-[#101c30] border border-white/10 text-slate-300 hover:text-white hover:border-white/25 cursor-pointer"
                      >
                        {CAMERA_PRESETS[key].label}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    title="Putar Otomatis 360°"
                    className={`p-1.5 rounded-md border cursor-pointer ${
                      autoRotate
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-[#101c30] border-white/10 text-slate-300 hover:text-white'
                    }`}
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Exports: PNG & GLB */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => triggerExport('png')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerExport('glb')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-500 text-white text-xs font-bold hover:bg-indigo-400 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    GLB 3D
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
