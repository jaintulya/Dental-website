'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { PLATE_SPECS } from '@/components/gym/content';

export interface BarbellSceneState {
  /** Normalized slide progress for each plate pair (0 = off sleeve, 1 = locked). */
  plates: [number, number, number, number, number];
  /** Collar lock progress (0 = off, 1 = clamped). */
  collar: number;
  /** Subtle bar rotation yaw/roll driven by scroll. */
  yaw: number;
  roll: number;
  /** Vertical drop impulse at max-load slam (metres). */
  slamY: number;
}

interface BarbellSceneProps {
  sceneRef: MutableRefObject<BarbellSceneState>;
  active: boolean;
  onReady?: () => void;
  onError?: () => void;
}

function createKnurlTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = '#2c2c2c';
    ctx.lineWidth = 2;
    for (let i = -256; i < 384; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 256, 256);
      ctx.stroke();
    }
    ctx.strokeStyle = '#d4d4d4';
    for (let i = -256; i < 384; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i + 256, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 14);
  return tex;
}

function createPlateDecal(color: string, textColor: string, label: string): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);

    // Outer recessed rim ring
    ctx.strokeStyle = 'rgba(0,0,0,0.32)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.44, 0, Math.PI * 2);
    ctx.stroke();

    // Calibration tick marks
    for (let i = 0; i < 36; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 36);
      ctx.fillStyle = textColor;
      ctx.globalAlpha = i % 3 === 0 ? 0.85 : 0.35;
      ctx.fillRect(-2, -size * 0.46, 4, i % 3 === 0 ? 22 : 12);
      ctx.restore();
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 132px sans-serif';
    ctx.fillText(label, 0, -96);
    ctx.font = '700 32px monospace';
    ctx.fillText('KG · IRON VOLT', 0, 118);

    // Hub cut ring
    ctx.fillStyle = '#181a1f';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export default function BarbellScene({ sceneRef, active, onReady, onError }: BarbellSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onError?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onError?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 20);
    camera.position.set(0, 0.28, 3.25);

    // Industrial single-source studio lighting (warm overhead key + cool rim)
    const ambient = new THREE.AmbientLight('#f5f6f2', 0.45);
    scene.add(ambient);

    const key = new THREE.DirectionalLight('#ffffff', 2.9);
    key.position.set(2.4, 3.6, 2.9);
    scene.add(key);

    const rim = new THREE.DirectionalLight('#9bb2d4', 1.45);
    rim.position.set(-3.2, 1.5, -2.5);
    scene.add(rim);

    const accent = new THREE.PointLight('#c8ff00', 2.2, 6.2);
    accent.position.set(0, -0.78, 1.45);
    scene.add(accent);

    const rig = new THREE.Group();
    scene.add(rig);

    const disposables: { dispose: () => void }[] = [];

    // Shaft (28 mm diameter scaled × 1.1 for dramatic read)
    const knurlTex = createKnurlTexture();
    disposables.push(knurlTex);

    const shaftGeo = new THREE.CylinderGeometry(0.017, 0.017, 1.31, 32);
    shaftGeo.rotateZ(Math.PI / 2);
    const shaftMat = new THREE.MeshStandardMaterial({
      color: '#a7adb7',
      metalness: 0.92,
      roughness: 0.34,
      bumpMap: knurlTex,
      bumpScale: 0.0025,
    });
    const shaft = new THREE.Mesh(shaftGeo, shaftMat);
    rig.add(shaft);
    disposables.push(shaftGeo, shaftMat);

    // Rotating sleeves & inner flange stops
    const sleeveGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.48, 36);
    sleeveGeo.rotateZ(Math.PI / 2);
    const sleeveMat = new THREE.MeshStandardMaterial({
      color: '#cfd3da',
      metalness: 0.95,
      roughness: 0.2,
    });
    const stopGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.026, 36);
    stopGeo.rotateZ(Math.PI / 2);

    const sleeveStart = 0.655;
    for (const dir of [-1, 1]) {
      const sleeve = new THREE.Mesh(sleeveGeo, sleeveMat);
      sleeve.position.x = dir * (sleeveStart + 0.24);
      rig.add(sleeve);

      const stop = new THREE.Mesh(stopGeo, sleeveMat);
      stop.position.x = dir * (sleeveStart + 0.01);
      rig.add(stop);
    }
    disposables.push(sleeveGeo, sleeveMat, stopGeo);

    // Center grip knurl ring markers
    const ringGeo = new THREE.CylinderGeometry(0.0178, 0.0178, 0.008, 24);
    ringGeo.rotateZ(Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({ color: '#c8ff00', roughness: 0.32, metalness: 0.35 });
    for (const x of [-0.41, 0.41]) {
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.x = x;
      rig.add(ring);
    }
    disposables.push(ringGeo, ringMat);

    // 5 pairs of calibrated bumper plates
    const platePairs: { left: THREE.Group; right: THREE.Group; targetX: number }[] = [];
    let cursor = sleeveStart + 0.026;
    const hubGeo = new THREE.CylinderGeometry(0.056, 0.056, 1, 32);
    hubGeo.rotateZ(Math.PI / 2);
    const hubMat = new THREE.MeshStandardMaterial({ color: '#272a30', metalness: 0.85, roughness: 0.32 });
    disposables.push(hubGeo, hubMat);

    for (const spec of PLATE_SPECS) {
      const halfT = spec.thickness / 2;
      const targetX = cursor + halfT;
      cursor += spec.thickness + 0.004;

      const bodyGeo = new THREE.CylinderGeometry(spec.radius, spec.radius, spec.thickness, 48);
      bodyGeo.rotateZ(Math.PI / 2);
      const decalTex = createPlateDecal(spec.color, spec.textColor, spec.label);
      const sideMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        roughness: 0.62,
        metalness: 0.14,
      });
      const faceMat = new THREE.MeshStandardMaterial({
        map: decalTex,
        roughness: 0.56,
        metalness: 0.12,
      });
      disposables.push(bodyGeo, decalTex, sideMat, faceMat);

      const makePlate = () => {
        const g = new THREE.Group();
        const mesh = new THREE.Mesh(bodyGeo, [sideMat, faceMat, faceMat]);
        g.add(mesh);
        const hub = new THREE.Mesh(hubGeo, hubMat);
        hub.scale.set(spec.thickness + 0.004, 1, 1);
        g.add(hub);
        return g;
      };

      const left = makePlate();
      const right = makePlate();
      rig.add(left, right);
      platePairs.push({ left, right, targetX });
    }

    // Spring collar locks
    const collarGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.036, 24);
    collarGeo.rotateZ(Math.PI / 2);
    const collarMat = new THREE.MeshStandardMaterial({
      color: '#c8ff00',
      metalness: 0.35,
      roughness: 0.32,
    });
    const collarL = new THREE.Mesh(collarGeo, collarMat);
    const collarR = new THREE.Mesh(collarGeo, collarMat);
    rig.add(collarL, collarR);
    disposables.push(collarGeo, collarMat);

    const collarTargetX = cursor + 0.02;

    const resize = () => {
      const w = host.clientWidth || 640;
      const h = host.clientHeight || 360;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      // Pull camera back on narrow portrait viewports so full bar stays in frame
      camera.position.z = w < 640 ? 4.85 : w < 960 ? 3.85 : 3.05;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let rafId = 0;
    let isDisposed = false;
    let isVisible = true;

    const renderFrame = () => {
      if (isDisposed) return;
      rafId = requestAnimationFrame(renderFrame);
      if (!active || !isVisible) return;

      const s = sceneRef.current;
      rig.rotation.y = s.yaw;
      rig.rotation.x = 0.08;
      rig.rotation.z = Math.sin(s.yaw * 1.4) * 0.015;
      rig.position.y = s.slamY;

      for (let i = 0; i < platePairs.length; i++) {
        const pair = platePairs[i];
        const p = s.plates[i];
        const slideOffset = (1 - p) * 0.92;
        pair.left.position.x = -(pair.targetX + slideOffset);
        pair.right.position.x = pair.targetX + slideOffset;
        pair.left.rotation.x = s.roll + i * 0.25;
        pair.right.rotation.x = s.roll + i * 0.25;
        pair.left.visible = p > 0.015;
        pair.right.visible = p > 0.015;
      }

      const cOff = (1 - s.collar) * 0.65;
      collarL.position.x = -(collarTargetX + cOff);
      collarR.position.x = collarTargetX + cOff;
      collarL.visible = s.collar > 0.015;
      collarR.visible = s.collar > 0.015;

      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    io.observe(host);

    renderer.render(scene, camera);
    onReady?.();
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      for (const item of disposables) item.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [active, onError, onReady, sceneRef]);

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      aria-hidden="true"
    />
  );
}
