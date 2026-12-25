import type { World } from "./worlds";
type Context = CanvasRenderingContext2D;
type Scene = {
  c: Context;
  t: number;
  w: number;
  h: number;
  tilt: number;
  progress: number;
};
const { PI, sin, cos, floor } = Math;
const tau = 2 * PI;
function disk(c: Context, x: number, y: number, r: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function line(c: Context, x: number, y: number, u: number, v: number) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.stroke();
}
function sky({ c, w, h }: Scene, top: string, bottom: string) {
  const g = c.createLinearGradient(0, -h * 0.58, 0, h * 0.16);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(-w, -h, 2 * w, 2 * h);
}

// All distances are in units of the short side of the frame. The horizon
// shifts upwards on portrait screens to leave room for the captions.
function boulevard(scene: Scene) {
  const { c, w, h, t } = scene;
  sky(scene, "#402048", "#ff9b75");
  c.translate(0, 0.09);
  const sun = "#ffe6ac";
  disk(c, 0, -0.1, 0.173, sun);
  c.fillStyle = "#130d24";
  c.fillRect(-w, 0, w * 2, h);
  {
    for (let i = 0; i < 14; i++) {
      const a = i * 17.31;
      const x = sin(a) * 0.53,
        y = -0.2 + cos(a * 0.68 + t) * 0.18;
      c.strokeStyle = "#481732";
      c.lineWidth = 0.0025;
      const flap = 0.009 * sin(a + t * 95);
      line(c, x, y, x - 0.014, y + flap);
      line(c, x, y, x + 0.014, y + flap);
    }
  }
  // Project the near and far edges of each roadside object.
  for (let i = 46; i >= 0; i--) {
    const depth = i + 1 - ((t * 17) % 1);
    if (depth < 0.5) continue;
    const size = 0.85 / depth;
    const row = i + floor(t * 17);
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side * size * 1.3, size * 0.53);
      c.scale(side * size, size);
      {
        c.fillStyle = "#220f28";
        c.beginPath();
        c.moveTo(-0.027, 0);
        c.quadraticCurveTo(-0.03, -0.56, 0.16, -1.14);
        c.quadraticCurveTo(0.025, -0.55, 0.04, 0);
        c.fill();
        c.translate(0.16, -1.12);
        for (let j = 0; j < 13; j++) {
          c.save();
          c.rotate((j - 6) * 0.31 - 1.5 + sin(row) * 0.18);
          c.scale(0.65 + 0.33 * cos(j * 5), 0.74);
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(0.36, -0.25, 0.62, 0.13);
          for (let n = 14; n > 0; n--) {
            const x = (0.62 * n) / 15;
            c.lineTo(
              x,
              x * x * 1.45 - 0.69 * x + 0.09 * sin(x * 5) + (n % 2) * 0.025,
            );
          }
          c.fill();
          c.restore();
        }
      }
      c.restore();
    }
    {
      c.fillStyle = "#ffcf9b";
      c.fillRect(
        -size * 0.019,
        size * 0.53,
        size * 0.038,
        (size * 0.28) / depth,
      );
    }
  }

  // The car is projected in road coordinates. Lateral pointer movement steers.
  c.translate(
    scene.tilt * 0.48 + 0.032 * sin(t * 15),
    0.245 + 0.012 * sin(t * 14),
  );
  c.rotate(scene.tilt * 0.14);
  c.scale(0.0011, 0.0011);
  const shape = (d: string, fill: string) => {
    c.fillStyle = fill;
    c.fill(new Path2D(d));
  };
  const shadow = c.createRadialGradient(0, 0, 5, 0, 0, 112);
  shadow.addColorStop(0, "#ff3690b0");
  shadow.addColorStop(1, "#ff369000");
  c.save();
  c.scale(1, 0.25);
  c.fillStyle = shadow;
  c.fillRect(-112, -112, 224, 224);
  c.restore();
  shape("M-81 -18h24V0h-24z M57 -18h24V0h-24z", "#090816");
  shape(
    "M-85 -36L-64 -48L-49 -72Q0 -81 49 -72L64 -48L85 -36L80 -12L-80 -12Z",
    "#ffbe89",
  );
  shape("M-56 -47L-45 -68Q0 -76 45 -68L56 -47Z", "#261432");
  shape("M-85 -35H85L80 -11H-80Z", "#287478");
  shape("M-85 -36H85L80 -20H-80Z", "#190d26");
  shape("M-80 -38L-58 -46H58L80 -38Z", "#6ecdb1");
  c.shadowColor = "#ff2253";
  c.shadowBlur = 12;
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    c.fillStyle = "#ff294b";
    c.fillRect(20, -33, 56, 8);
    c.fillStyle = "#ffe9a5";
    c.fillRect(22, -31, 53, 2);
    c.restore();
  }
  c.shadowBlur = 0;
  c.fillStyle = "#fee6bc";
  c.fillRect(-11, -25, 22, 10);
}

// A flight through a rotating series of lit gates. Project each ring at a
// different depth to keep the motion continuous between scroll updates.
function dive({ c, t, progress }: Scene) {
  c.fillStyle = "#02090c";
  c.fillRect(-5, -5, 10, 10);
  const bloom = c.createRadialGradient(0, 0, 0.02, 0, 0, 0.68);
  bloom.addColorStop(0, "#eaff77");
  bloom.addColorStop(0.23, "#26616b");
  bloom.addColorStop(1, "#02090c");
  disk(c, 0, 0, 0.68, "#02090c");
  c.fillStyle = bloom;
  c.fillRect(-0.7, -0.7, 1.4, 1.4);
  c.rotate(progress * PI * 0.45 + t * 0.12);
  for (let n = 25; n >= 0; n--) {
    const z = n + 1.1 - ((t * 14) % 1);
    const r = 1.12 / z;
    const ring = n + floor(t * 14);
    c.save();
    c.rotate(sin(ring * 0.32) * 0.74 + ring * 0.05);
    c.scale(r, r);
    c.globalAlpha = Math.min(1, 6 / z);
    for (let i = 0; i < 8; i++) {
      c.rotate(PI / 4);
      c.fillStyle = "#09161a";
      c.fillRect(-0.414, 1, 0.828, 0.32);
      const color = (i + ring) % 3 === 0 ? "#dfff49" : "#53ecff";
      c.fillStyle = color;
      c.fillRect(-0.405, 1, 0.81, 0.009);
      c.fillRect(-0.39, 1.06, 0.34, 0.025);
      c.fillRect(0.36, 1.03, 0.025, 0.27);
      c.fillStyle = "#31555b";
      for (let j = 0; j < 6; j++)
        c.fillRect(j * 0.045 + 0.015, 1.06, 0.025, 0.086);
      c.fillStyle = "#010507";
      c.fillRect(-0.36, 1.16, 0.62, 0.095);
      c.fillStyle = color;
      c.fillRect(-0.33, 1.19, 0.09, 0.012);
    }
    c.restore();
  }
}
function valley({ c, w, h, t }: Scene) {
  sky({ c, w, h, t, progress: 0, tilt: 0 }, "#927c64", "#ffebbc");
  disk(c, 0, -0.12, 0.18, "#bb301e");
  for (let layer = 0; layer < 5; layer++) {
    c.fillStyle = ["#8b7562", "#665949", "#4b4139", "#302a27", "#18181d"][
      layer
    ];
    c.beginPath();
    c.moveTo(-w, h);
    for (let i = -w; i < w; i += 0.008) {
      const x = i + t * (layer + 1) * 0.33;
      c.lineTo(
        i,
        layer * 0.075 -
          0.13 +
          0.05 * sin(x * 12) +
          0.032 * cos(x * 20) +
          0.004 * sin(i * 234) +
          0.055 * cos(i * 6),
      );
    }
    c.lineTo(w, h);
    c.fill();
  }
  for (let j = 4; j >= 0; j--) {
    const scale = 0.9 / (j + 1.15 - ((t * 3) % 1));
    c.save();
    c.scale(scale, scale);
    c.fillStyle = "#a72b1b";
    for (const side of [-1, 1])
      c.fillRect(0.21 * side - 0.018, -0.18, 0.036, 0.54);
    c.fillRect(-0.3, -0.1, 0.6, 0.025);
    c.fillRect(-0.32, -0.19, 0.64, 0.035);
    c.fillStyle = "#211918";
    c.fill(
      new Path2D("M-.36 -.24 Q0 -.16 .36 -.24 L.32 -.19 Q0 -.13 -.32 -.19Z"),
    );
    c.restore();
  }
}
function parchment({ c, t, w, h }: Scene) {
  c.fillStyle = "#111423";
  c.fillRect(-w, -h, 2 * w, 2 * h);
  c.rotate(sin(t * 4) * 0.08);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    c.fillStyle = "#562927";
    c.fillRect(0, -0.26, 0.37, 0.52);
    c.fillStyle = "#eec589";
    c.fillRect(0, -0.24, 0.35, 0.48);
    c.strokeStyle = "#895728";
    c.lineWidth = 0.002;
    c.strokeRect(0.02, -0.22, 0.31, 0.44);
    for (let i = 0; i < 15; i++)
      line(c, 0.055, -0.15 + i * 0.02, 0.26 + cos(i) * 0.03, -0.15 + i * 0.02);
    disk(c, 0.18, 0.17, 0.028, "#872721");
    c.restore();
  }
}
const draws: Record<World, (scene: Scene) => void> = {
  neon: dive,
  coast: boulevard,
  arcane: parchment,

  ronin: valley,
};
export function illustration(canvas: HTMLCanvasElement, world: World) {
  const c = canvas.getContext("2d")!;
  return {
    dispose() {},
    draw(t: number, x: number, y: number, time: number) {
      const width = canvas.clientWidth,
        height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(
        2,
        devicePixelRatio,
        1800 / Math.max(width, height),
      );
      const W = Math.round(width * scale),
        H = Math.round(height * scale);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const unit = Math.min(W, H);
      c.setTransform(
        unit,
        0,
        0,
        unit,
        W * (W > H ? 0.73 : 0.5) + x * unit * 0.42,
        H * (W > H ? 0.5 : 0.32) - y * unit * 0.42,
      );
      c.save();
      c.rotate(world === "neon" ? x * 0.55 : 0);
      const zoom = 1.17 - 0.17 * t;
      c.scale(zoom, zoom);
      draws[world]({
        c,
        tilt: x,
        progress: t,
        t: t + time * (world === "ronin" ? 0.016 : 0.012),
        w: W / unit,
        h: H / unit,
      });
      c.restore();
    },
  };
}
