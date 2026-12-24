import * as T from "three";
import type { Subject } from "./model";
export function mount(host: HTMLElement, subject: Subject, lost: () => void) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    antialias: true,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) throw Error("Static view");
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(37, 1, 0.1, 100);
  const water = subject === "retreat",
    car = subject === "paint";
  scene.background = new T.Color(car ? 0x15161a : water ? 0xb0e2e9 : 0xf3e8d6);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const key = new T.DirectionalLight(0xfff5db, 3),
    spot = new T.PointLight(0xffffff, 90);
  key.position.set(-3, 7, 5);
  scene.add(key, new T.HemisphereLight(0xffffff, 0xb3a08c, 1.7));
  const mesh = (
    geo: T.BufferGeometry,
    col: number,
    x: number,
    y: number,
    z: number,
  ) => {
    const item = new T.Mesh(geo, new T.MeshStandardMaterial({ color: col }));
    item.position.set(x, y, z);
    scene.add(item);
    return item;
  };
  const box = (
    w: number,
    h: number,
    d: number,
    col: number,
    x: number,
    y: number,
    z: number,
  ) => mesh(new T.BoxGeometry(w, h, d), col, x, y, z);
  if (car) {
    const geo = new T.PlaneGeometry(6, 4, 90, 64),
      p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i);
      p.setZ(
        i,
        1 -
          0.09 * x * x -
          0.13 * y * y +
          0.23 * Math.tanh(6 * (y + 0.4 - 0.13 * x)),
      );
    }
    geo.computeVertexNormals();
    const body = mesh(geo, 0x48566b, 0, 0, 0);
    body.material.metalness = 0.68;
    body.material.roughness = 0.22;
    const red = new T.PointLight(0xff2012, 80);
    red.position.set(2, -3, 2);
    scene.add(spot, red);
  } else if (water) {
    box(8, 0.16, 6, 0x199bba, 0, -0.15, 0);
    mesh(
      new T.CylinderGeometry(2.55, 3, 0.32, 40),
      0xffdc99,
      0,
      0.1,
      0,
    ).scale.x = 1.28;
    for (const x of [-1.8, 0, 1.8]) {
      box(1.3, 0.9, 1.4, 0xfff0de, x, 0.69, -0.86);
      mesh(
        new T.ConeGeometry(1.28, 0.8, 4),
        0xa04a29,
        x,
        1.54,
        -0.86,
      ).rotation.y = Math.PI / 4;
      box(0.65, 0.65, 0.08, 0x15415a, x, 0.65, -0.12);
      box(0.24, 0.05, 1.6, 0xaa683e, x, 0.29, 0.67);
    }
    box(2.8, 0.09, 1, 0x51ced5, 0, 0.28, 1.25);
    for (const x of [-2.45, 2.45]) {
      box(0.11, 1.42, 0.11, 0x74351e, x, 0.95, 0.7);
      for (let j = 0; j < 7; j++) {
        const a = (j * 6.28) / 7;
        const leaf = mesh(
          new T.SphereGeometry(0.17),
          0x228557,
          x + 0.35 * Math.sin(a),
          1.66,
          0.7 + 0.35 * Math.cos(a),
        );
        leaf.scale.set(0.9, 0.48, 3.1);
        leaf.rotation.y = a;
      }
    }
  } else {
    const oak = 0xa66c3d,
      cream = 0xfff3d7;
    box(6, 0.2, 4.5, oak, 0, 0, 0);
    box(6, 2, 0.14, cream, 0, 1, -2.2);
    box(0.15, 2, 4.5, cream, -3, 1, 0);
    for (let i = 0; i < 22; i++)
      box(6, 0.01, 0.012, 0x76431e, 0, 0.11, i * 0.2 - 2.1);
    box(0.1, 1.7, 2.7, cream, 0.52, 0.94, -0.88);
    box(2, 0.4, 2.8, cream, 1.8, 0.4, -0.6);
    box(2.04, 0.18, 1.9, 0x4d928d, 1.8, 0.72, -0.12);
    for (const x of [1.34, 2.26])
      box(0.82, 0.21, 0.55, 0xfffcf5, x, 0.72, -1.46);
    box(2.65, 0.04, 2.25, 0xd9b994, -1.25, 0.15, 0.02);
    box(2.3, 0.6, 1, 0x9e4730, -1.28, 0.44, -1.32);
    box(2.35, 0.91, 0.26, 0x8e3724, -1.28, 0.64, -1.8);
    mesh(new T.CylinderGeometry(0.62, 0.62, 0.33, 40), cream, -1.24, 0.34, 0.2);
    box(1.8, 0.94, 0.06, 0x325765, -1.25, 1.37, -2.11);
  }
  let visible = false,
    angle = 0;
  const draw = (n: number) => {
    angle = n;
    if (!visible) return;
    const a = ((n + (car ? 0 : 24)) * Math.PI) / 180,
      r = (car ? 6.9 : water ? 10 : 8) * Math.max(1, 1.33 / camera.aspect);
    camera.position.set(
      Math.sin(a) * (car ? 0.48 : 1) * r,
      (car ? 0.04 : 0.8) * r,
      Math.cos(a * (car ? 0.4 : 1)) * r,
    );
    camera.lookAt(0, car ? 0 : 0.4, 0);
    spot.position.set(4 * Math.sin(a), 1, 3);
    renderer.render(scene, camera);
  };
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw(angle);
  });
  const observe = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    draw(angle);
  });
  canvas.addEventListener("webglcontextlost", lost);
  host.append(canvas);
  resize.observe(host);
  observe.observe(host);
  return {
    draw,
    release() {
      resize.disconnect();
      observe.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
