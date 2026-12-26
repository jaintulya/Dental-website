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
  const tooth = subject === "tooth";
  const room = subject === "apartment";
  const layers: { node: T.Mesh; z: number }[] = [];
  const storeys: { node: T.Mesh; y: number; level: number }[] = [];
  const furnishing: { node: T.Mesh; y: number }[] = [];
  const shade = (
    w: number,
    d: number,
    x: number,
    y: number,
    z: number,
    opacity: number,
  ) => {
    const tex = document.createElement("canvas");
    tex.width = tex.height = 128;
    const ctx = tex.getContext("2d")!;
    const shadow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    shadow.addColorStop(0, "#19130d");
    shadow.addColorStop(0.55, "#19130d99");
    shadow.addColorStop(1, "#19130d00");
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, 128, 128);
    const mat = new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      opacity,
      map: new T.CanvasTexture(tex),
    });
    const plane = new T.Mesh(new T.PlaneGeometry(w, d), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(x, y, z);
    scene.add(plane);
  };
  if (tooth) {
    scene.background = new T.Color(0xbadfd7);
    // A stepped cross-section keeps the three surfaces legible at oblique angles.
    const profile = new T.Shape();
    profile.moveTo(0, 1.65);
    profile.bezierCurveTo(-1.35, 2.52, -1.88, 1.28, -1.22, 0.1);
    profile.bezierCurveTo(-0.95, -0.4, -1.1, -2, -0.72, -2);
    profile.bezierCurveTo(-0.49, -2, -0.44, -0.14, 0, -0.14);
    profile.bezierCurveTo(0.44, -0.14, 0.49, -2, 0.72, -2);
    profile.bezierCurveTo(1.1, -2, 0.95, -0.4, 1.22, 0.1);
    profile.bezierCurveTo(1.88, 1.28, 1.35, 2.52, 0, 1.65);
    for (const [color, z, depth, width, height] of [
      [0xfffaf3, -0.91, 1, 1, 1],
      [0xeaa354, 0.13, 0.22, 0.81, 0.84],
      [0xe34c49, 0.4, 0.09, 0.45, 0.56],
    ]) {
      const layer = mesh(
        new T.ExtrudeGeometry(profile, {
          depth,
          bevelSize: 0.08,
          bevelThickness: 0.08,
          bevelSegments: 8,
          curveSegments: 36,
        }),
        color,
        0,
        0,
        z,
      );
      layer.scale.set(width, height, 1);
      layer.material.roughness = 0.26;
      layers.push({ node: layer, z });
    }
    shade(4, 0.95, 0, -2.22, 0, 0.18);
  } else if (car) {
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
    body.material.roughness = 0.16;
    const red = new T.PointLight(0xff2012, 80);
    red.position.set(2, -3, 2);
    scene.add(spot, red);
  } else if (water) {
    shade(9, 7, 0, -0.28, 0, 0.22);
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
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++)
        box(0.5, 0.06, 0.17, 0xfff9eb, side * 1.8, 0.31, 0.95 + i * 0.32);
      shade(1.4, 2.2, side * 1.8, 0.3, 0.7, 0.22);
    }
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
  } else if (subject === "facade") {
    scene.background = new T.Color(0xc2dbf0);
    const stone = 0xf4efe4,
      timber = 0x995333,
      glass = 0x1a4054;
    shade(9, 7, 0, -1.95, 0, 0.25);
    box(6.5, 0.16, 4.9, stone, 0, -1.84, 0);
    box(6, 0.08, 4.4, 0x88a47f, 0, -1.72, 0);
    box(1.2, 0.06, 1.9, stone, 0, -1.66, 1.4);
    box(4.5, 4.3, 2.1, glass, 0, 0.43, -0.36);
    const facadeStart = scene.children.length;
    for (let level = 0; level < 5; level++) {
      const y = -1.65 + level * 1.06;
      box(5, 0.12, 3.2, stone, 0, y, 0);
      if (level === 4) break;
      for (const side of [-1, 1]) {
        box(0.16, 1.06, 2.6, stone, side * 2.3, y + 0.53, -0.18);
        box(1.74, 0.28, 0.11, 0x547884, side * 1.24, y + 0.19, 1.48);
        box(1.74, 0.04, 0.14, stone, side * 1.24, y + 0.36, 1.48);
        box(0.08, 1.06, 0.12, timber, side * 1.2, y + 0.52, 0.72);
        box(0.65, 0.22, 0.35, stone, side * 1.86, y + 0.13, 1.32);
        for (let j = 0; j < 3; j++)
          mesh(
            new T.IcosahedronGeometry(0.16, 0),
            0x386644,
            side * (1.7 + j * 0.16),
            y + 0.3,
            1.3,
          );
      }
      for (let j = 0; j < 6; j++)
        box(
          0.075,
          1,
          0.18,
          timber,
          (level % 2 ? -1.95 : 1.95) + 0.12 * (j - 2.5),
          y + 0.54,
          1,
        );
    }
    box(0.56, 4.36, 2.9, timber, 0, 0.5, -0.24);
    box(0.95, 0.9, 0.18, glass, 0, -1.19, 1.24);
    box(1.26, 0.1, 0.86, stone, 0, -0.72, 1.45);
    box(1.25, 0.45, 1.1, stone, 0.65, 2.84, -0.55);
    for (const node of scene.children.slice(facadeStart))
      if (node instanceof T.Mesh && node.position.y > -0.7)
        storeys.push({
          node,
          y: node.position.y,
          level: Math.max(0, Math.floor((node.position.y + 1.72) / 1.06)),
        });
  } else {
    const oak = 0xa66c3d,
      cream = 0xfff3d7;
    shade(9, 7, 0, -0.14, 0, 0.35);
    box(6, 0.2, 4.5, oak, 0, 0, 0);
    box(6, 2, 0.14, cream, 0, 1, -2.2);
    box(0.15, 2, 4.5, cream, -3, 1, 0);
    for (let i = 0; i < 22; i++)
      box(6, 0.01, 0.012, 0x76431e, 0, 0.11, i * 0.2 - 2.1);
    box(0.1, 1.7, 2.7, cream, 0.52, 0.94, -0.88);
    shade(2.8, 3.7, 1.7, 0.122, -0.5, 0.26);
    shade(2.8, 1.8, -1.28, 0.124, -1.3, 0.26);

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
  if (room) {
    const brass = 0xb68550,
      oak = 0xa66c3d;
    for (const x of [-2.25, -0.4]) box(0.25, 0.55, 1, 0xaf5937, x, 0.7, -1.34);
    box(0.66, 0.42, 0.24, 0xf3e6cc, -1.8, 0.94, -1.5).rotation.z = -0.16;
    box(0.52, 0.39, 0.22, 0xd5ab78, -0.79, 0.91, -1.54).rotation.z = 0.21;
    box(1.05, 0.11, 0.38, oak, -0.92, 0.85, 2);
    for (const x of [-1.29, -0.55]) box(0.05, 0.7, 0.29, brass, x, 0.48, 2);
    mesh(
      new T.CylinderGeometry(0.2, 0.16, 0.35, 20),
      0xd2a779,
      -2.38,
      0.28,
      1.53,
    );
    for (let j = 0; j < 7; j++) {
      const theta = (j * Math.PI * 2) / 7;
      const leaf = mesh(
        new T.SphereGeometry(0.14, 14, 10),
        j % 2 ? 0x567a4c : 0x395739,
        -2.38 + Math.cos(theta) * 0.16,
        0.63 + 0.12 * Math.sin(j * 3),
        1.53 + Math.sin(theta) * 0.16,
      );
      leaf.scale.set(0.65, 2.55, 0.9);
      leaf.rotation.z = -0.55 * Math.cos(theta);
      leaf.rotation.x = 0.55 * Math.sin(theta);
    }
    for (const x of [0.69, 2.76]) {
      mesh(new T.CylinderGeometry(0.025, 0.025, 0.5), brass, x, 1, -1.85);
      mesh(new T.CylinderGeometry(0.12, 0.19, 0.23), 0xffdb98, x, 1.31, -1.85);
    }
    for (const node of scene.children)
      if (
        node instanceof T.Mesh &&
        node.position.y > 0.22 &&
        node.position.y < 1.6 &&
        node.geometry.parameters.height !== 2
      )
        furnishing.push({ node, y: node.position.y });
  }
  let visible = false,
    angle = 0;
  const draw = (n: number) => {
    angle = n;
    if (!visible) return;
    const progress = T.MathUtils.clamp((n + 27) / 54, 0, 1);
    for (const { node, z } of layers)
      node.position.z = z + Math.max(0, n / 34) * z * 0.65;
    for (const { node, y, level } of storeys)
      node.position.y =
        y + level * 0.19 * (1 - T.MathUtils.smoothstep(progress, 0, 0.68));
    for (const { node, y } of furnishing)
      node.position.y =
        y + (1 - T.MathUtils.smoothstep(progress, 0.05, 0.55)) * 0.48;
    const a = ((n + (car ? 0 : 24)) * Math.PI) / 180,
      r =
        (car ? 6.9 : water ? 11.2 : room ? 9.4 : 8) *
        Math.max(1, 1.33 / camera.aspect);
    camera.position.set(
      Math.sin(a) * (car ? 0.48 : 1) * r,
      (car ? 0.04 : 0.8) * r,
      Math.cos(a * (car ? 0.4 : 1)) * r,
    );
    if (tooth) {
      const theta = (n * Math.PI) / 180,
        radius = 7.5 * Math.max(1, 0.78 / camera.aspect);
      camera.position.set(
        Math.sin(theta) * radius,
        0.55,
        Math.cos(theta) * radius,
      );
    }
    if (subject === "facade")
      camera.position.set(12 * Math.sin(a), 5.1, 12 * Math.cos(a));
    if (room) camera.position.y = r * (1.5 - 0.87 * progress);
    if (water) {
      camera.position.y = r * (1.15 - progress * 0.62);
      key.color.setRGB(1, 1 - progress * 0.26, 1 - progress * 0.47);
      key.position.x = progress * 11 - 6;
    }
    camera.lookAt(0, car || tooth ? 0 : room ? 0.77 : 0.4, 0);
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
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
