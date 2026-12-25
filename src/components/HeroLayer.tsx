"use client";
import { useEffect, useRef } from "react";
import { currentWorld } from "./worlds";

export default function HeroLayer() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d")!;
    const parent = el.parentElement!;
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      time = 0,
      last = 0,
      x = 0.72,
      y = 0.58,
      u = x,
      v = y,
      moved = -10;
    const sparks: Array<{ x: number; y: number; t: number }> = [];
    let reveal = 0;
    function move(e: PointerEvent) {
      const b = el.getBoundingClientRect();
      u = (e.clientX - b.left) / b.width;
      v = (e.clientY - b.top) / b.height;

      moved = time;
    }
    function schedule() {
      if (
        visible &&
        !document.hidden &&
        !frame &&
        !reduced.matches &&
        root.dataset.quiet !== "true"
      )
        frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      if (reduced.matches || root.dataset.quiet === "true") {
        ctx.clearRect(0, 0, el.width, el.height);
        return;
      }
      schedule();
      const dt = Math.min((now - last) / 1000, 0.08);
      if (dt < 0.03) return;
      last = now;
      time += dt;
      const w = el.clientWidth,
        h = el.clientHeight;
      const d = Math.min(1.5, devicePixelRatio, 1800 / Math.max(w, h));
      if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) {
        el.width = Math.round(w * d);
        el.height = Math.round(h * d);
      }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const theme = currentWorld(),
        mobile = w <= h;
      const idle = time - moved > 2;
      if (idle) {
        u = 0.74 + 0.08 * Math.cos(time * 0.75);
        v = (mobile ? 0.74 : 0.54) + 0.045 * Math.sin(time);
      }
      x += (u - x) * dt * 9;
      y += (v - y) * dt * 9;
      const X = x * w,
        Y = y * h;
      const glow = (a: number, b: number, r: number, c: string) => {
        const g = ctx.createRadialGradient(a, b, 0, a, b, r);
        g.addColorStop(0, c);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(a - r, b - r, r * 2, r * 2);
      };
      ctx.save();
      if (theme === "arcane") {
        ctx.globalCompositeOperation = "lighter";
        glow(X, Y, 125, "#ffd27257");
        glow(X, Y, 20, "#ffeb94");
        ctx.fillStyle = "#fffbe8";
        for (let i = 0; i < 32; i++) {
          const life = (i * 0.618 + time * 0.22) % 1;
          ctx.globalAlpha = Math.sin(life * Math.PI) * 0.75;
          ctx.fillRect(
            w * (0.42 + 0.58 * ((i * 0.317) % 1)) + x * 24,
            h * (1 - life),
            1 + (i % 2),
            1 + (i % 2),
          );
        }
        ctx.globalAlpha = 1;
        sparks.push({ x: X, y: Y, t: time });
        while (sparks.length && time - sparks[0].t > 1) sparks.shift();
        sparks.forEach((p, i) => {
          const age = time - p.t;
          ctx.globalAlpha = 1 - age;
          ctx.fillRect(
            p.x + Math.sin(p.t * 45) * age * 33,
            p.y - age * 36,
            2 + (i % 3),
            2,
          );
        });
        ctx.globalAlpha = 1;
        ctx.translate(X, Y);
        ctx.rotate(0.72 + u * 0.28);
        ctx.fillRect(-0.7, -12, 1.4, 24);
        ctx.fillRect(-12, -0.7, 24, 1.4);
        ctx.globalCompositeOperation = "source-over";
        const stick = ctx.createLinearGradient(0, -4, 0, 4);
        stick.addColorStop(0, "#f1c68c");
        stick.addColorStop(0.52, "#73451f");
        stick.addColorStop(1, "#180c07");
        ctx.fillStyle = stick;
        ctx.beginPath();
        ctx.moveTo(5, 0);
        ctx.lineTo(118, -4);
        ctx.lineTo(118, 4);
        ctx.closePath();
        ctx.fill();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = "#dfba71";
          ctx.fillRect(90 + 4 * i, -4, 1, 8);
        }
        ctx.rotate(-0.72 - u * 0.28);

        ctx.translate(-X, -Y);
        // The seal breaks as the wand passes over the letter.
        const lx = w * (mobile ? 0.34 : 0.61) + Math.sin(time * 0.83) * 26,
          ly = h * (mobile ? 0.73 : 0.45) + Math.cos(time * 0.74) * 36;
        const near = Math.hypot(lx - X, ly - Y) < (mobile ? 90 : 155);
        reveal += ((near ? 1 : 0) - reveal) * dt * 6;
        ctx.translate(lx, ly);
        ctx.rotate(-0.16 + Math.sin(time * 0.9) * 0.12);
        const size = mobile ? 0.7 : 1;
        ctx.scale(size, size);
        glow(0, 0, 90, "#ffaf364d");
        ctx.fillStyle = "#b98044";
        ctx.fillRect(-47, -29, 94, 58);
        ctx.fillStyle = "#fbdfa7";
        ctx.fillRect(-45, -28 - 45 * reveal, 90, 56);
        ctx.fillStyle = "#692d21";
        ctx.font = "italic 16px Georgia";
        ctx.textAlign = "center";
        ctx.fillText("Platform", 0, -10 - 45 * reveal);
        ctx.fillText("9 ¾", 0, 10 - 45 * reveal);
        ctx.fillStyle = "#e9bf83";
        ctx.fill(new Path2D("M-47 -29 L0 6 L47 -29 V29 H-47 Z"));
        ctx.fillStyle = "#ffe1a4";
        ctx.beginPath();
        ctx.moveTo(-47, -29);
        ctx.lineTo(0, 7 - 36 * reveal);
        ctx.lineTo(47, -29);
        ctx.fill();
        ctx.fillStyle = "#8e2417";
        ctx.beginPath();
        ctx.arc(0, 6, 10, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = "#ffce86";
        ctx.font = "12px Georgia";
        ctx.fillText("M", 0, 10);
      } else if (theme === "coast") {
        const hx =
            w * (mobile ? 0.47 : 0.59) + w * 0.11 * Math.cos(time * 0.38),
          hy = h * (mobile ? 0.59 : 0.24) + Math.sin(time) * 12;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const beam = ctx.createLinearGradient(hx, hy, X, Y);
        beam.addColorStop(0, "#fff4ceac");
        beam.addColorStop(1, "#fff1b90e");
        const angle = Math.atan2(Y - hy, X - hx),
          radius = Math.min(120, Math.hypot(X - hx, Y - hy) * 0.21);
        const dx = Math.sin(angle) * radius,
          dy = Math.cos(angle) * radius;
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(X + dx, Y - dy);
        ctx.lineTo(X - dx, Y + dy);
        ctx.fill();
        glow(X, Y, radius + 1, "#ffd58b80");
        ctx.restore();
        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(0.12 * Math.sin(time * 2));
        ctx.fillStyle = "#23162e";
        ctx.fill(
          new Path2D(
            "M-40 -11 L-32 -4 L-8 -5 Q13 -13 21 3 Q14 10 -4 7 L-12 0 L-39 -2Z",
          ),
        );
        ctx.fillRect(-9, 10, 25, 2);
        ctx.fillRect(-2, -12, 2, 22);
        const rotor = 32 * Math.cos(time * 26);
        ctx.fillRect(-rotor, -12, rotor * 2, 2);
        glow(-38, -9, 6, "#ff3939");
        ctx.restore();

        const horizon = mobile ? h * 0.73 : h * 0.53;
        ctx.globalCompositeOperation = "screen";
        glow(X, horizon + (y - 0.5) * 100, 125, "#ff592f96");
        for (let i = 0; i < 6; i++) {
          const a = (time * (0.017 + 0.002 * i) + i * 0.17) % 1;
          const bx = w * (1 - a * 0.57),
            by = horizon - 80 - Math.sin(a * 6 + i) * 33 + v * 24;
          ctx.strokeStyle = "#39213c";
          ctx.globalCompositeOperation = "source-over";
          ctx.beginPath();
          ctx.moveTo(bx - 10, by + Math.sin(time * 5 + i) * 5);
          ctx.lineTo(bx, by);
          ctx.lineTo(bx + 10, by + Math.sin(time * 5 + i) * 5);
          ctx.stroke();
        }
        ctx.globalCompositeOperation = "screen";
        for (let i = 0; i < 5; i++) {
          const f = (time * 0.23 + i * 0.2) % 1;
          const a = w * (1.22 - f * 0.82);
          ctx.fillStyle = i % 2 ? "#ff4966" : "#ffbe60";
          ctx.globalAlpha = Math.sin(Math.PI * f) * 0.55;
          ctx.fillRect(a, horizon + 78 + i * 5, 85 + u * 70, 1.7);
        }
      } else if (theme === "neon") {
        // Scan the underlying city through a moving circular lens.
        const radius = mobile ? 64 : 105;
        ctx.save();
        ctx.translate(X, Y);
        ctx.strokeStyle = "#e2ff4d";
        ctx.fillStyle = "#d9ff5314";
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.clip();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = "#b9ffec35";
        for (let i = -radius; i <= radius; i += 6)
          ctx.fillRect(-radius, i, radius * 2, 1);
        ctx.fillStyle = "#eaff54";
        ctx.fillRect(-radius, radius * Math.sin(time * 2), radius * 2, 2);
        ctx.rotate(time * 0.47);
        ctx.setLineDash([2, 8]);
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 8, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = "#52fbef88";
        ctx.fillStyle = "#83fff9";
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
          ctx.translate(X, Y);
          ctx.rotate(Math.PI / 2);
          ctx.translate(-X, -Y);
          ctx.stroke(new Path2D("M" + (X - 38) + " " + (Y - 16) + "v-22h22"));
        }
        ctx.font = "11px monospace";
        ctx.fillText(Math.round(X) + " : " + Math.round(Y), X - 35, Y + 54);
        for (let i = 0; i < 75; i++) {
          const z = (time * 0.38 + i * 0.381) % 1;
          ctx.globalAlpha = 0.18 + 0.35 * z;
          ctx.fillRect(((i * 0.327) % 1) * w + u * 19, h * z, 1, 12 * z);
        }
      } else {
        // Brush trail and leaves scattering away from the visitor's hand.
        sparks.push({ x: X, y: Y, t: time });
        while (sparks.length && time - sparks[0].t > 0.62) sparks.shift();
        for (let i = 1; i < sparks.length; i++) {
          const p = sparks[i],
            q = sparks[i - 1],
            life = 1 - (time - p.t) / 0.62;
          ctx.strokeStyle = "#f24523";
          ctx.globalAlpha = 0.72 * life;
          ctx.lineWidth = 1 + life * 8;
          ctx.beginPath();
          ctx.moveTo(q.x, q.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
        const leaf = new Path2D(
          "M0 9L-3 4 -10 1 -6 -1 -9 -6 -3 -4 0 -12 3 -4 8 -7 6 -1 11 0 4 5Z",
        );
        for (let i = 0; i < 38; i++) {
          const a =
              ((0.38 + i * 0.613 + time * (0.024 + 0.003 * (i % 6))) % 1) * w,
            b = ((i * 0.319 + time * 0.058) % 1) * h;
          const range = Math.hypot(a - X, b - Y),
            force = (130 * Math.exp(-range / 95)) / (range + 1);
          ctx.save();
          ctx.translate(
            a + (a - X) * force,
            b + (b - Y) * force + Math.sin(i + time) * 16,
          );
          ctx.rotate(time * (i % 2 ? 1 : -1) + i);
          const k = 0.28 + (i % 6) * 0.15;
          ctx.scale(k, k);
          ctx.globalAlpha = 0.78;
          ctx.fillStyle = i % 3 ? "#ce3116" : "#fe7640";
          ctx.fill(leaf);
          ctx.restore();
        }
      }
      ctx.restore();
    }
    const obs = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      schedule();
    });
    obs.observe(el);
    const watch = new MutationObserver(schedule);
    watch.observe(root, {
      attributes: true,
      attributeFilter: ["data-quiet", "data-world"],
    });
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerdown", move);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      obs.disconnect();
      watch.disconnect();
      cancelAnimationFrame(frame);
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerdown", move);
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return <canvas className="hero-effect" ref={ref} aria-hidden />;
}
