'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { prefersReducedMotion } from '@/lib/motion';

interface HubStage3DProps {
  /** Normalized hero scroll progress (0 = start, 1 = flown deep through gallery). */
  scrollRef?: MutableRefObject<number>;
}

/**
 * Interactive Three.js Scroll-Controlled 3D Exhibition Tunnel for the Central Hub (/).
 * Floats real framed hero photographs of all 12 independent business websites in deep
 * ultramarine space. Scrolling flies the camera smoothly along the Z axis while pointer
 * movement adds subtle spatial tilt.
 */
export default function HubStage3D({ scrollRef }: HubStage3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || prefersReducedMotion()) return;

    let rafId = 0;
    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#071378', 0.036);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const isNarrow = width < 768;
    const baseCamZ = isNarrow ? 15.2 : 11.8;
    camera.position.set(0, 0.3, baseCamZ);

    const ambient = new THREE.AmbientLight('#eef2ff', 1.2);
    scene.add(ambient);

    const key = new THREE.DirectionalLight('#ffffff', 1.3);
    key.position.set(5, 7, 10);
    scene.add(key);

    const limeLight = new THREE.PointLight('#d4ff2a', 14, 34);
    limeLight.position.set(-7, -2, 6);
    scene.add(limeLight);

    const group = new THREE.Group();
    scene.add(group);

    const cardW = 2.65;
    const cardH = 1.66;
    const frameGeo = new THREE.BoxGeometry(cardW + 0.09, cardH + 0.09, 0.08);
    const faceGeo = new THREE.PlaneGeometry(cardW, cardH);
    const edgeGeo = new THREE.EdgesGeometry(frameGeo);

    const frameMatBase = new THREE.MeshStandardMaterial({
      color: '#08090e',
      roughness: 0.28,
      metalness: 0.72,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#d4ff2a',
      transparent: true,
      opacity: 0.45,
    });

    const loader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    const materials: THREE.Material[] = [frameMatBase, edgeMat];
    const slabs: {
      holder: THREE.Group;
      baseY: number;
      baseAngle: number;
      radiusX: number;
      radiusZ: number;
      phase: number;
    }[] = [];

    SHOWCASE_BUSINESSES.forEach((biz, i) => {
      const holder = new THREE.Group();
      const chassis = new THREE.Mesh(frameGeo, frameMatBase);
      chassis.add(new THREE.LineSegments(edgeGeo, edgeMat));
      holder.add(chassis);

      const frontMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(biz.palette.accent),
      });
      materials.push(frontMat);

      const front = new THREE.Mesh(faceGeo, frontMat);
      front.position.z = 0.044;
      holder.add(front);

      const back = new THREE.Mesh(faceGeo, frameMatBase);
      back.rotation.y = Math.PI;
      back.position.z = -0.044;
      holder.add(back);

      loader.load(biz.previewImage, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(4, renderer?.capabilities.getMaxAnisotropy() || 1);
        const img = tex.image as HTMLImageElement | undefined;
        if (img && img.width && img.height) {
          const imgAspect = img.width / img.height;
          const cardAspect = cardW / cardH;
          if (imgAspect > cardAspect) {
            const repeatX = cardAspect / imgAspect;
            tex.repeat.set(repeatX, 1);
            tex.offset.set((1 - repeatX) / 2, 0);
          } else {
            const repeatY = imgAspect / cardAspect;
            tex.repeat.set(1, repeatY);
            tex.offset.set(0, (1 - repeatY) / 2);
          }
        }
        textures.push(tex);
        frontMat.color.set('#ffffff');
        frontMat.map = tex;
        frontMat.needsUpdate = true;
      });

      const angle = (i / SHOWCASE_BUSINESSES.length) * Math.PI * 2;
      const radiusX = i % 2 === 0 ? 5.25 : 6.2;
      const radiusZ = i % 2 === 0 ? 2.5 : 3.4;
      const baseY = 1.15 + Math.sin(angle * 2) * 1.5;
      const centerX = isNarrow ? 0 : 1.75;

      holder.position.set(
        centerX + Math.cos(angle) * radiusX,
        baseY,
        -1.6 + Math.sin(angle) * radiusZ,
      );
      group.add(holder);
      slabs.push({ holder, baseY, baseAngle: angle, radiusX, radiusZ, phase: i * 0.55 });
    });

    const ringGeo = new THREE.TorusGeometry(6.45, 0.015, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#d4ff2a',
      transparent: true,
      opacity: 0.28,
    });
    materials.push(ringMat);
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(isNarrow ? 0 : 1.75, 1.15, -2.5);
    ring.rotation.x = 1.28;
    ring.rotation.y = 0.14;
    group.add(ring);

    const target = { rx: 0, ry: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.ry = nx * 0.18;
      target.rx = ny * 0.1;
    };

    const onResize = () => {
      if (!host || !renderer) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      const s = scrollRef ? scrollRef.current : 0;
      const w = host.clientWidth || window.innerWidth;
      const centerX = w < 768 ? 0 : 1.75;
      const targetZ = (w < 768 ? 15.2 : 11.8) - s * 4.4;

      camera.position.z += (targetZ - camera.position.z) * 0.08;
      camera.position.y = 0.3 + s * 0.65;
      group.rotation.y += (target.ry + s * 0.32 - group.rotation.y) * 0.06;
      group.rotation.x += (target.rx - group.rotation.x) * 0.05;
      ring.rotation.z = t * 0.045 + s * 0.8;

      for (const sl of slabs) {
        const a = sl.baseAngle + t * 0.042 + s * 0.55;
        sl.holder.position.x = centerX + Math.cos(a) * sl.radiusX;
        sl.holder.position.z = -1.6 + Math.sin(a) * sl.radiusZ;
        sl.holder.position.y = sl.baseY + Math.sin(t * 0.55 + sl.phase) * 0.18;
        sl.holder.rotation.y = -Math.cos(a) * 0.3;
        sl.holder.rotation.z = Math.sin(t * 0.35 + sl.phase) * 0.018;
      }

      renderer?.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      frameGeo.dispose();
      faceGeo.dispose();
      edgeGeo.dispose();
      ringGeo.dispose();
      textures.forEach((tex) => tex.dispose());
      materials.forEach((mat) => mat.dispose());
      renderer?.dispose();
      if (renderer?.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [scrollRef]);

  return <div ref={hostRef} style={{ position: 'absolute', inset: 0 }} aria-hidden="true" />;
}
