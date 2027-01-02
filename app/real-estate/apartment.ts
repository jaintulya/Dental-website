import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// The same dimensions drive the orthographic drawing and the furnished cutaway.
// Units are illustrative. A bedroom adds one bay to the right of the living area.
export function makeApartment(
  host: HTMLElement,
  beds: number,
  lost: () => void,
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) throw new Error("No 3D context");
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(1.75, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-7, 7, 6, -6, 0.1, 90);
  const sun = new T.DirectionalLight(0xfff1db, 2.5);
  sun.position.set(3, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -10,
    right: 10,
    top: 10,
    bottom: -10,
    near: 0.1,
    far: 35,
  });
  sun.shadow.normalBias = 0.018;
  sun.shadow.bias = -0.00018;
  sun.shadow.radius = 3;
  scene.add(new T.HemisphereLight(0xfafaff, 0xffdfc7, 1.72), sun);
  const width = 5 + 3 * beds;
  const shell = new T.Group(),
    decor = new T.Group();
  for (const g of [shell, decor]) {
    g.position.set(-width / 2, 0, -3.55);
    scene.add(g);
  }
  const mats = new Map<number, T.MeshStandardMaterial>();
  const cube = new T.BoxGeometry(),
    disc = new T.CylinderGeometry(0.5, 0.5, 1, 32),
    leaf = new T.IcosahedronGeometry(0.5, 1);
  const paint = (col: number) => {
    if (!mats.has(col))
      mats.set(
        col,
        new T.MeshStandardMaterial({ color: col, roughness: 0.86 }),
      );
    return mats.get(col)!;
  };
  let parent = shell;
  function part(
    x: number,
    z: number,
    y: number,
    w: number,
    d: number,
    h: number,
    tint: number,
    geometry: T.BufferGeometry = cube,
  ) {
    const item = new T.Mesh(geometry, paint(tint));
    item.position.set(x, y + h / 2, z);
    item.castShadow = item.receiveShadow = true;
    item.scale.set(w, h, d);
    parent.add(item);
    return item;
  }
  function cushion(
    x: number,
    z: number,
    y: number,
    w: number,
    d: number,
    h: number,
    color: number,
    round = 0.08,
  ) {
    return part(
      x,
      z,
      y,
      1,
      1,
      1,
      color,
      new RoundedBoxGeometry(w, h, d, 2, round),
    ).translateY((h - 1) / 2);
  }
  const plaster = 0xfaf6e9,
    oak = 0xab7851,
    blue = 0x2551a0,
    walnut = 0x754d33,
    steel = 0x2e3d4a;
  part(width / 2, 3.5, -0.32, width + 0.12, 7.12, 0.32, plaster);
  for (let j = 0; j < 33; j++)
    part(
      width / 2,
      0.09 + j * 0.175,
      0,
      width,
      0.174,
      0.024,
      [0xcbab86, 0xd6b895, 0xd0b08b, 0xd8b995][j % 4],
    );
  for (let j = 0; j < 8; j++)
    part(width / 2, 5.86 + j * 0.15, 0, width, 0.142, 0.045, oak);
  // Low cut walls keep door openings legible from the front.
  part(width / 2, 0.06, 0, width, 0.13, 1.4, plaster);
  part(0.06, 2.89, 0, 0.13, 5.8, 1.4, plaster);
  part(width - 0.06, 2.89, 0, 0.13, 5.8, 1.4, plaster);
  part(2.3, 0.94, 0, 0.12, 1.88, 1.4, plaster);
  part(0.71, 1.9, 0, 1.4, 0.13, 1.4, plaster);
  part(2.23, 1.9, 0, 0.24, 0.13, 1.4, plaster);
  part(1.14, 0.96, 0.031, 2.16, 1.7, 0.02, 0xa8bec6);
  part(0.53, 1.02, 0.055, 0.7, 1.43, 0.44, plaster);
  part(0.53, 1.02, 0.5, 0.52, 1.17, 0.015, 0xc3dde2);
  part(1.65, 0.36, 0.05, 0.85, 0.47, 0.58, oak);
  part(1.65, 0.36, 0.63, 0.4, 0.4, 0.08, plaster, disc);
  for (let i = 0; i < beds; i++) {
    const start = 5 + i * 3;
    part(start, 0.54, 0, 0.13, 1.08, 1.4, plaster);
    part(start, 3.86, 0, 0.13, 3.87, 1.4, plaster);
  }
  // Glazing mullions and a full-width terrace.
  for (let i = 0; i <= beds + 1; i++) {
    const x = i === 0 ? 0.09 : Math.min(width - 0.09, 5 + 3 * (i - 1));
    part(x, 5.78, 0, 0.095, 0.1, 1.45, steel);
  }
  part(width / 2, 6.94, 0.72, width, 0.045, 0.05, steel);
  for (let n = 0; n <= width * 5; n++)
    part(n / 5, 6.94, 0, 0.023, 0.023, 0.74, steel);
  for (const x of [0.04, width - 0.04]) {
    part(x, 6.4, 0.72, 0.045, 1.1, 0.05, steel);
    for (let j = 0; j < 5; j++)
      part(x, 5.95 + 0.2 * j, 0, 0.022, 0.022, 0.74, steel);
  }
  parent = decor;
  const plant = (x: number, z: number, s: number) => {
    part(x, z, 0.045, 0.48 * s, 0.48 * s, 0.38 * s, 0xbb6542, disc);
    for (let n = 0; n < 9; n++) {
      const a = n * 2.4;
      part(
        x + Math.cos(a) * s * 0.19,
        z + Math.sin(a) * s * 0.19,
        0.29 * s,
        0.19 * s,
        0.29 * s,
        (0.57 + (n % 3) * 0.11) * s,
        [0x356c42, 0x6c953b, 0x447442][n % 3],
        leaf,
      ).rotation.set(0.45 * Math.sin(a), a, 0.42 * Math.cos(a));
    }
  };
  plant(0.5, 6.36, 1.04);
  plant(width - 0.52, 6.36, 1.02);
  plant(4.49, 5.24, 0.82);
  for (let i = 0; i < 4; i++)
    part(2.68 + i * 0.603, 0.46, 0.03, 0.588, 0.61, 0.65, oak);
  part(3.58, 0.46, 0.68, 2.43, 0.64, 0.08, plaster);
  part(3.05, 0.46, 0.77, 0.5, 0.37, 0.028, steel);
  for (let i = 0; i < 2; i++)
    part(2.94 + i * 0.22, 0.46, 0.8, 0.16, 0.16, 0.01, 0x737b82, disc);
  part(4.28, 0.46, 0.77, 0.53, 0.38, 0.014, 0x939b9a);
  part(4.28, 0.3, 0.78, 0.025, 0.025, 0.22, steel);
  part(4.28, 0.37, 1, 0.025, 0.17, 0.024, steel);
  part(3.56, 1.84, 0.03, 0.36, 0.36, 0.61, walnut, disc);
  part(3.56, 1.84, 0.64, 1.22, 1.22, 0.08, plaster, disc);
  for (const x of [2.78, 4.35]) {
    part(x, 1.84, 0.03, 0.43, 0.43, 0.42, walnut, disc);
    part(x, 1.84, 0.45, 0.46, 0.46, 0.05, 0xd9ad78, disc);
  }
  part(2.18, 4.04, 0.029, 3.52, 2.65, 0.036, 0xece0c8);
  for (let j = 0; j < 4; j++)
    part(0.62 + j * 0.08, 4.04, 0.068, 0.025, 2.58, 0.008, 0xbd9879);
  cushion(1.03, 4.01, 0.08, 1.05, 2.58, 0.35, blue);
  cushion(0.59, 4.01, 0.39, 0.24, 2.55, 0.56, blue);
  for (let j = 0; j < 3; j++)
    cushion(1.09, 3.24 + j * 0.77, 0.4, 0.83, 0.75, 0.15, 0x3b68ab);
  for (const z of [2.8, 5.21]) cushion(1.03, z, 0.34, 1.02, 0.18, 0.38, blue);
  cushion(0.97, 3.11, 0.55, 0.38, 0.47, 0.21, 0xf7c385).rotation.z = 0.42;
  part(2.5, 4, 0.07, 0.64, 0.64, 0.3, walnut, disc);
  part(2.5, 4, 0.37, 1.13, 1.13, 0.1, oak, disc);
  part(2.5, 4, 0.48, 0.41, 0.28, 0.055, plaster).rotation.y = 0.32;
  part(4.52, 3.86, 0.03, 0.41, 1.96, 0.44, oak);
  part(4.65, 3.86, 0.47, 0.058, 1.61, 0.74, steel);
  for (let n = 0; n < beds; n++) {
    const x = 6.5 + n * 3;
    part(x, 0.39, 0.03, 2.73, 0.47, 1.26, oak);
    for (let j = 0; j < 6; j++)
      part(x - 1.12 + j * 0.45, 0.64, 0.03, 0.424, 0.035, 1.23, 0xbd9269);
    part(x, 3.43, 0.03, 2.54, 2.72, 0.024, 0xe4d6bb);
    part(x + 1.24, 3.42, 0.05, 0.11, 1.98, 0.99, walnut);
    part(x + 0.14, 3.42, 0.055, 2.15, 1.86, 0.24, oak);
    cushion(x + 0.14, 3.42, 0.295, 2.13, 1.83, 0.24, plaster);
    cushion(
      x - 0.24,
      3.42,
      0.51,
      1.43,
      1.86,
      0.13,
      [0x86a5c5, 0xb0bd98, 0xd29a6d][n],
    );
    for (const dz of [-0.45, 0.45])
      cushion(x + 0.89, 3.42 + dz, 0.54, 0.44, 0.72, 0.16, 0xfffcf9);
    part(x - 0.67, 3.42, 0.64, 0.26, 1.85, 0.035, 0xf6efe1);
    part(x + 0.95, 4.77, 0.026, 0.5, 0.52, 0.45, walnut);
    part(x + 0.95, 4.77, 0.48, 0.22, 0.22, 0.31, plaster, disc);
  }
  const ground = new T.Mesh(
    new T.PlaneGeometry(70, 70),
    new T.ShadowMaterial({ opacity: 0.16 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.365;
  ground.receiveShadow = true;
  scene.add(ground);
  let rotation = 0,
    fraction = 0;
  function draw() {
    const t = fraction * fraction * (3 - 2 * fraction);
    const angle = ((-33 + 62 * t + rotation) * Math.PI) / 180;
    const pitch = ((56 - 21 * Math.sin(t * Math.PI)) * Math.PI) / 180;
    const r = 24 * Math.cos(pitch);
    camera.position.set(
      r * Math.sin(angle),
      24 * Math.sin(pitch),
      r * Math.cos(angle),
    );
    camera.lookAt(0, 0.3, 0);
    renderer.render(scene, camera);
  }
  const resize = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const half = Math.max(
      (Math.hypot(width, 7) + 1.65) / 2,
      ((9.5 + 0.16 * (width - 8)) * w) / h / 2,
    );
    Object.assign(camera, {
      left: -half,
      right: half,
      top: (half * h) / w,
      bottom: (-half * h) / w,
    });
    camera.updateProjectionMatrix();
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  host.append(canvas);
  canvas.addEventListener("webglcontextlost", lost);
  resize();
  return {
    update(t: number, offset: number) {
      fraction = t;
      rotation = offset;
      draw();
    },
    release() {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.remove();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) o.geometry.dispose();
      });
      mats.forEach((m) => m.dispose());
      ground.material.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
