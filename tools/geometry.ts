// Model space is centered at the origin. Each sample carries a brightness
// for the ridge lines, winding strands or edges of the stacked plates.
type Point = [x: number, y: number, z: number, light: number];
const { sin, cos, PI } = Math;
export function sculpture(kind: number) {
  const points: Point[] = [];
  if (kind === 0) {
    for (let i = -48; i <= 48; i++)
      for (let j = -66; j <= 66; j++) {
        const x = i / 48,
          z = j / 66;
        const h =
          0.33 * sin(3 * x + 3 * z) +
          0.12 * cos(6 * z - 2 * x) +
          0.06 * sin(8 * x + 8 * z);
        points.push([x, h, z, i % 5 === 0 ? 1 : 0.58]);
      }
  } else if (kind === 1) {
    for (let i = 0; i < 360; i++)
      for (let j = 0; j < 40; j++) {
        const u = (i * PI) / 180,
          v = (j * PI) / 20 + u * 3;
        const radius = 0.8 + 0.4 * cos(3 * u) + 0.18 * cos(v);
        points.push([
          radius * cos(2 * u),
          radius * sin(2 * u),
          0.45 * sin(3 * u) + 0.18 * sin(v),
          j % 4 === 0 ? 1 : 0.58,
        ]);
      }
  } else {
    for (let layer = -3; layer <= 3; layer++)
      for (let side = 0; side < 4; side++)
        for (let i = -45; i <= 45; i++)
          for (let j = 0; j < 6; j++) {
            const a = (side * PI) / 2 + layer * 0.085,
              x = i / 52;
            points.push([
              x * cos(a) - 0.865 * sin(a),
              layer * 0.29 + j * 0.024,
              x * sin(a) + 0.865 * cos(a),
              j === 0 || j === 5 ? 1 : 0.55,
            ]);
          }
  }
  return points;
}
export function project(
  canvas: HTMLCanvasElement,
  points: Point[],
  angle: number,
  kind: number,
  ink: string,
  accent: string,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const size = Math.min(
    1200,
    Math.round(canvas.clientWidth * devicePixelRatio),
  );
  if (!size) return;
  if (canvas.width !== size) canvas.width = canvas.height = size;
  ctx.clearRect(0, 0, size, size);
  const yaw = (angle * PI) / 180,
    pitch = kind === 1 ? 0.36 : -0.49;
  const c = cos(yaw),
    s = sin(yaw),
    a = cos(pitch),
    b = sin(pitch);
  const scale = size * 0.292;
  for (const [x, y, z, light] of points) {
    const u = x * c + z * s,
      v = z * c - x * s;
    const depth = y * b + v * a;
    const zoom = 1 / (1 - depth * 0.14);
    const r = scale * 0.008 * zoom * zoom;
    ctx.globalAlpha = Math.min(1, light * (0.68 + 0.38 * depth));
    ctx.fillStyle = light === 1 ? ink : accent;
    ctx.fillRect(
      size / 2 + scale * u * zoom,
      size / 2 + scale * (y * a - v * b) * zoom,
      r,
      r,
    );
  }
}
