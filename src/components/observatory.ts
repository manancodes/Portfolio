import * as T from "three";

// Two halves of a leather-bound atlas, with a flexible leaf hinged at the spine.
const pagesOfAtlas = [
  ["The Archives", "From the restricted section"],
  ["The Passage", "Beyond the moving stairs"],
  ["Owl Post", "Messages across the valley"],
  ["The Observatory", "A chart of the northern sky"],
  ["The Apothecary", "Essence of moonlight"],
  ["Herbology", "A guide to silverleaf"],
  ["The Golden Key", "A lock beneath the tower"],
  ["The Castle", "Home before midnight"],
];

function parchment(page: number) {
  const paper = document.createElement("canvas");
  paper.width = 512;
  paper.height = 704;
  const c = paper.getContext("2d")!;
  const gradient = c.createLinearGradient(0, 0, 512, 0);
  gradient.addColorStop(0, "#915123");
  gradient.addColorStop(0.1, "#e4b875");
  gradient.addColorStop(0.63, "#ffe2a6");
  gradient.addColorStop(1, "#ae6f32");
  c.fillStyle = gradient;
  c.fillRect(0, 0, 512, 704);
  for (let i = 0; i < 24000; i++) {
    c.fillStyle = i % 2 ? "#5b290b19" : "#fffcef28";
    c.fillRect(
      Math.random() * 512,
      Math.random() * 704,
      Math.random() * 3,
      Math.random() * 3,
    );
  }
  c.strokeStyle = "#673313";
  c.fillStyle = "#552710";
  for (const gap of [20, 25, 34])
    c.strokeRect(gap, gap, 512 - gap * 2, 704 - gap * 2);
  c.font = "italic 41px Georgia";
  c.textAlign = "center";
  c.fillText(pagesOfAtlas[page][0], 256, 102);
  c.lineWidth = 2;
  if (page === 0) {
    c.lineWidth = 4;
    c.stroke(
      new Path2D(
        "M60 153H189V251H296V148H451V270H407V425H464V565H337V487H196V565H59V427H116V280H60ZM84 178H160V278H327V173H423V245H382V453H438V538H366V460H167V539H84V456H141V257H84Z",
      ),
    );
    for (const [x, y] of [
      [120, 211],
      [373, 207],
      [124, 500],
      [400, 500],
      [250, 364],
    ]) {
      for (const r of [28, 38]) {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.stroke();
      }
    }
    c.fillStyle = "#8b251e";
    for (let i = 0; i < 27; i++) {
      c.save();
      c.translate(
        185 + i * 6 + Math.sin(i * 0.32) * 54 + (i % 2) * 10,
        556 - 15 * i,
      );
      c.rotate(Math.cos(i * 0.32) * 0.7);
      c.beginPath();
      c.ellipse(0, 0, 4, 8, 0, 0, Math.PI * 2);
      c.fill();
      c.fillRect(-3, 10, 6, 4);
      c.restore();
    }
  } else if (page === 1) {
    for (let i = 0; i < 8; i++) {
      c.save();
      c.translate(255, 357);
      c.rotate((i * Math.PI) / 4);
      c.stroke(new Path2D("M-32 -96 L0 -206 L32 -96 L0 0 Z"));
      c.fill(new Path2D("M0 -206 L-32 -96 L0 0 Z"));
      c.restore();
    }
    for (const r of [65, 84, 137, 142, 171]) {
      c.beginPath();
      c.arc(255, 357, r, 0, Math.PI * 2);
      c.stroke();
    }
    c.fillStyle = "#772717";
    c.beginPath();
    c.arc(255, 357, 50, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#ffdf99";
    c.font = "40px Georgia";
    c.fillText("IX", 255, 370);
  } else {
    c.lineWidth = 4;
    c.lineJoin = "round";
    c.translate(256, 350);
    const ink = (path: string) => c.stroke(new Path2D(path));
    const circle = (x: number, y: number, radius: number) => {
      c.beginPath();
      c.arc(x, y, radius, 0, Math.PI * 2);
      c.stroke();
    };
    if (page === 2) {
      ink(
        "M-164 60V-80H164V60Z M-164 -80L0 30 164 -80 M-164 60L-53 -6 M164 60L53 -6",
      );
      for (const direction of [-1, 1]) {
        c.save();
        c.scale(direction, 1);
        ink(
          "M10 -80 Q80 -192 190 -160 Q148 -118 115 -117 L151 -110 Q116 -85 80 -80",
        );
        c.restore();
      }
      c.fillStyle = "#8b251e";
      c.beginPath();
      c.arc(0, 30, 27, 0, 2 * Math.PI);
      c.fill();
      ink("M-90 90L-50 134 0 90 50 134 90 90");
    } else if (page === 3) {
      for (const radius of [155, 161, 178]) circle(0, 0, radius);
      ink(
        "M-145 12L-95 -52 -31 -35 15 -104 72 -60 112 45 42 118 -36 85 -31 -35",
      );
      for (const [x, y] of [
        [-145, 12],
        [-95, -52],
        [-31, -35],
        [15, -104],
        [72, -60],
        [112, 45],
        [42, 118],
        [-36, 85],
      ]) {
        c.fill(
          new Path2D(
            `M${x} ${y - 14}l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z`,
          ),
        );
      }
    } else if (page === 4) {
      ink(
        "M-35 -143V-55C-177 10 -116 167 0 167S177 10 35 -55V-143Z M-48 -143H48V-165H-48Z M-106 34Q-45 5 0 34T106 34",
      );
      for (let i = 0; i < 12; i++)
        circle(Math.sin(i * 4) * 66, 60 + i * 6, 4 + (i % 5));
      ink("M0 -180Q-48 -214 0 -242 M-21 -30Q-81 -5 -85 21");
    } else if (page === 5) {
      ink("M-34 183Q66 32 0 -181");
      for (let i = 0; i < 7; i++) {
        c.save();
        c.translate(19, 135 - i * 44);
        c.scale(i % 2 ? 1 : -1, 1);
        c.rotate(-0.36);
        ink(
          "M0 0Q42 -107 149 -54Q70 29 0 0L149 -54 M40 -14L61 -54 M74 -26L100 -10",
        );
        c.restore();
      }
    } else if (page === 6) {
      circle(0, -91, 68);
      circle(0, -91, 45);
      ink("M-11 -23V167H11V144H52V117H30V90H11V-23 M-27 0H27 M-27 12H27");
      for (const direction of [-1, 1]) {
        c.save();
        c.scale(direction, 1);
        ink("M58 -100Q128 -195 185 -121L129 -104 165 -85 83 -53Z");
        c.restore();
      }
    } else {
      ink(
        "M-179 148H179 M-145 148V-16L-108 -105 -71 -16V148 M-71 16H-32V-85L0 -173 32 -85V16H73V-26L110 -118 147 -26V148 M-30 148V83Q0 31 30 83V148",
      );
      for (const x of [-108, 0, 110]) {
        for (const y of [24, 74]) c.strokeRect(x - 8, y, 16, 25);
      }
      circle(116, -166, 25);
      ink("M-179 165Q0 129 179 165 M-97 184H95");
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
  }
  c.font = "italic 22px Georgia";
  c.fillStyle = "#632e14";
  c.fillText(pagesOfAtlas[page][1], 256, 623);
  const map = new T.CanvasTexture(paper);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export function observatory(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(43, 1, 0.1, 80),
    book = new T.Group();
  scene.add(book);
  const textures = pagesOfAtlas.map((_, index) => parchment(index));
  const backs = [2, 4, 6].map((index) => {
    const map = textures[index].clone();
    map.repeat.x = -1;
    map.offset.x = 1;
    return new T.MeshStandardMaterial({ map, side: T.BackSide });
  });
  const leather = new T.MeshStandardMaterial({ color: 0x521a14 });
  const gold = new T.MeshStandardMaterial({
    color: 0xffc067,
    metalness: 0.56,
    roughness: 0.27,
  });
  const edges = new T.MeshStandardMaterial({ color: 0xe5b876 });
  const pages = textures.map(
    (map) => new T.MeshStandardMaterial({ map, side: T.DoubleSide }),
  );
  const meshes: T.Mesh[] = [];
  function add(
    parent: T.Group,
    geometry: T.BufferGeometry,
    material: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new T.Mesh(geometry, material);
    meshes.push(mesh);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  const halves = [new T.Group(), new T.Group()];
  halves.forEach((half, i) => {
    const side = i ? 1 : -1;
    book.add(half);
    add(
      half,
      new T.BoxGeometry(2.14, 2.94, 0.12),
      leather,
      side * 1.07,
      0,
      -0.26,
    );
    add(half, new T.BoxGeometry(2, 2.8, 0.24), edges, side, 0, -0.08);
    add(half, new T.PlaneGeometry(2, 2.8), pages[i], side, 0, 0.045);
    for (const y of [-1.37, 1.37])
      add(
        half,
        new T.BoxGeometry(0.2, 0.19, 0.16),
        gold,
        side * 2.05,
        y,
        -0.21,
      );
  });
  const leaf = new T.PlaneGeometry(2, 2.8, 32, 1);
  const turning = add(book, leaf, pages[1], 0, 0, 0.06);
  const back = add(book, leaf, backs[0], 0, 0, 0.06);
  const points = new Float32Array(930);
  for (let i = 0; i < points.length; i++)
    points[i] = (Math.random() - 0.5) * 18;
  const dust = new T.BufferGeometry();
  dust.setAttribute("position", new T.BufferAttribute(points, 3));
  const sparks = new T.PointsMaterial({
    color: 0xffd488,
    size: 0.034,
    transparent: true,
    opacity: 0.8,
  });
  const stars = new T.Points(dust, sparks);
  scene.add(stars);
  const light = new T.PointLight(0xffcb78, 34, 15);
  scene.add(light, new T.HemisphereLight(0xfff2df, 0xe6b1aa, 1.8));
  return {
    draw(progress: number, x: number, y: number, time: number) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(1.55, devicePixelRatio, 1650 / Math.max(w, h));
      if (
        canvas.width !== Math.floor(w * ratio) ||
        canvas.height !== Math.floor(h * ratio)
      )
        renderer.setSize(Math.floor(w * ratio), Math.floor(h * ratio), false);
      const landscape = w > h;
      camera.aspect = w / h;
      camera.setViewOffset(
        w,
        h,
        landscape ? -w * 0.235 : 0,
        landscape ? 0 : h * 0.19,
        w,
        h,
      );
      camera.position.set(
        x * 5,
        1.8 + y * 5,
        (6.6 + progress * 2.6) * Math.max(1, 0.98 / camera.aspect),
      );
      camera.lookAt(0, 0, 0);
      book.position.y = 0.13 * Math.sin(time * 1.3);
      book.rotation.set(
        -0.22 + 0.15 * Math.cos(time * 0.6),
        -0.25 + progress * 0.56 + x,
        0.15 * Math.sin(time * 0.57) - 0.1,
      );
      const opening =
        0.11 + 0.56 * Math.exp(-progress * 17) + 0.035 * Math.cos(time);
      halves[0].rotation.y = opening;
      halves[1].rotation.y = -opening;
      const chapter = Math.min(2, Math.floor(progress * 3));
      const t = progress * 3 - chapter,
        flip = (1 - Math.cos(Math.PI * t)) / 2;
      const left = halves[0].children[2] as T.Mesh;
      const right = halves[1].children[2] as T.Mesh;
      left.material = pages[chapter * 2];
      right.material = pages[chapter * 2 + 3];
      turning.material = pages[chapter * 2 + 1];
      back.material = backs[chapter];
      turning.visible = flip < 0.5;
      back.visible = !turning.visible;
      turning.rotation.y = -opening - flip * (Math.PI - 2 * opening);
      back.rotation.y = turning.rotation.y;
      const pos = leaf.attributes.position;
      for (let j = 0; j < pos.count; j++) {
        const u = leaf.attributes.uv.getX(j);
        pos.setX(j, u * 2);
        pos.setZ(j, Math.sin(Math.PI * u) * Math.sin(flip * Math.PI) * 0.36);
      }
      pos.needsUpdate = true;
      leaf.computeVertexNormals();
      light.position.set(2 * Math.sin(time), 2, 4);
      stars.rotation.y = time * 0.045 + progress;
      stars.position.y = Math.sin(time * 0.35);
      renderer.render(scene, camera);
    },
    dispose() {
      for (const m of meshes) m.geometry.dispose();
      for (const asset of [
        ...textures,
        ...backs.map((material) => material.map!),
        ...backs,
        ...pages,
        gold,
        edges,
        leather,
        dust,
        sparks,
      ])
        asset.dispose();
      renderer.dispose();
    },
  };
}
