'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { prefersReducedMotion } from '@/lib/motion';

/**
 * Interactive Three.js 3D Exhibition Stage for the Central Showcase Hub (/).
 * Renders floating dimensional framed gallery plates textured with the real
 * hero photography of all 12 independent business websites, orbiting gently
 * in cobalt gallery space with crisp metallic frames and subtle pointer parallax.
 */
export default function HubStage3D() {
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
    scene.fog = new THREE.FogExp2('#0c1ea8', 0.042);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const isNarrow = width < 768;
    camera.position.set(0, 0.35, isNarrow ? 14.5 : 11.4);

    const ambient = new THREE.AmbientLight('#eef2ff', 1.15);
    scene.add(ambient);

    const key = new THREE.DirectionalLight('#ffffff', 1.35);
    key.position.set(5, 7, 10);
    scene.add(key);

    const rim = new THREE.PointLight('#d4ff2a', 10, 28);
    rim.position.set(-7, -2, 6);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // 16:10 gallery frame with crisp metallic side chassis
    const cardW = 2.55;
    const cardH = 1.62;
    const frameGeo = new THREE.BoxGeometry(cardW + 0.09, cardH + 0.09, 0.08);
    const faceGeo = new THREE.PlaneGeometry(cardW, cardH);
    const edgeGeo = new THREE.EdgesGeometry(frameGeo);

    const frameMatBase = new THREE.MeshStandardMaterial({
      color: '#0b0d14',
      roughness: 0.32,
      metalness: 0.65,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#d4ff2a',
      transparent: true,
      opacity: 0.42,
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
      speed: number;
      phase: number;
    }[] = [];

    // Arrange 8 hero plates cleanly across the upper-right arc so the bottom-left headline stays unobstructed
    const featured = SHOWCASE_BUSINESSES.slice(0, 12);
    featured.forEach((biz, i) => {
      const holder = new THREE.Group();

      const chassis = new THREE.Mesh(frameGeo, frameMatBase);
      const border = new THREE.LineSegments(edgeGeo, edgeMat);
      chassis.add(border);
      holder.add(chassis);

      // Accent color shows while texture streams in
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
        // Subtle cover crop to 16:10 so images never stretch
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

      const angle = (i / featured.length) * Math.PI * 2;
      const radiusX = i % 2 === 0 ? 5.2 : 6.1;
      const radiusZ = i % 2 === 0 ? 2.4 : 3.2;
      const baseY = 1.2 + Math.sin(angle * 2) * 1.45;
      const centerX = isNarrow ? 0 : 1.75;

      holder.position.set(
        centerX + Math.cos(angle) * radiusX,
        baseY,
        -1.6 + Math.sin(angle) * radiusZ,
      );
      holder.rotation.y = -Math.cos(angle) * 0.28;
      holder.rotation.x = Math.sin(angle) * 0.08;

      group.add(holder);
      slabs.push({
        holder,
        baseY,
        baseAngle: angle,
        radiusX,
        radiusZ,
        speed: 0.045,
        phase: i * 0.55,
      });
    });

    // Subtle spatial wireframe orbit ring behind the gallery
    const ringGeo = new THREE.TorusGeometry(6.35, 0.015, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#d4ff2a',
      transparent: true,
      opacity: 0.26,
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
      camera.position.z = w < 768 ? 14.5 : 11.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      const centerX = (host.clientWidth || window.innerWidth) < 768 ? 0 : 1.75;

      group.rotation.y += (target.ry - group.rotation.y) * 0.05;
      group.rotation.x += (target.rx - group.rotation.x) * 0.05;
      ring.rotation.z = t * 0.04;

      for (const s of slabs) {
        const a = s.baseAngle + t * s.speed;
        s.holder.position.x = centerX + Math.cos(a) * s.radiusX;
        s.holder.position.z = -1.6 + Math.sin(a) * s.radiusZ;
        s.holder.position.y = s.baseY + Math.sin(t * 0.55 + s.phase) * 0.18;
        // Gently face the viewer with dimensional perspective
        s.holder.rotation.y = -Math.cos(a) * 0.28;
        s.holder.rotation.z = Math.sin(t * 0.35 + s.phase) * 0.018;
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
  }, []);

  return <div ref={hostRef} style={{ position: 'absolute', inset: 0 }} aria-hidden="true" />;
}
