"use client";

import { useEffect, useRef } from "react";
import type { VisualType } from "@/data/whyHireMe";

/* Small dependency-free 3D renderer: points and lines rotated and projected onto a 2D canvas. */

type Vec = [number, number, number];
type Line = { a: Vec; b: Vec; accent?: boolean };
type Dot = { p: Vec; r: number; accent?: boolean };
type Scene = (t: number) => { lines: Line[]; dots: Dot[] };

const TAU = Math.PI * 2;
/** Shrinks a scene's coordinates so it stays inside the canvas while rotating. */
const fit = (scene: Scene, k: number): Scene => (t) => {
  const s = ([x, y, z]: Vec): Vec => [x * k, y * k, z * k];
  const { lines, dots } = scene(t);
  return { lines: lines.map((l) => ({ ...l, a: s(l.a), b: s(l.b) })), dots: dots.map((d) => ({ ...d, p: s(d.p) })) };
};
const lerp = (a: Vec, b: Vec, k: number): Vec => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const dist = (a: Vec, b: Vec) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Point sphere with two orbiting satellites. */
const orbit: Scene = (t) => {
  const dots: Dot[] = [];
  const lines: Line[] = [];
  const n = 180;
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    dots.push({ p: [Math.cos(a) * r * 0.62, y * 0.62, Math.sin(a) * r * 0.62], r: 1.3 });
  }
  [0.55, -0.7].forEach((tilt, k) => {
    const at = (a: number): Vec => [Math.cos(a) * 1.05, Math.sin(a) * Math.sin(tilt) * 1.05, Math.sin(a) * Math.cos(tilt) * 1.05];
    for (let i = 0; i < 64; i++) lines.push({ a: at((i / 64) * TAU), b: at(((i + 1) / 64) * TAU), accent: k === 0 });
    dots.push({ p: at(t * (k ? -0.9 : 1.2) + k * 2), r: 4.5, accent: true });
  });
  return { lines, dots };
};

/** Neural-network style stack of layers with signals passing through. */
const layers: Scene = (t) => {
  const dots: Dot[] = [];
  const lines: Line[] = [];
  const sizes = [3, 4, 4, 2];
  const nodes = sizes.map((s, l) => {
    const x = -0.95 + l * 0.633;
    const out: Vec[] = [];
    for (let i = 0; i < s; i++)
      for (let j = 0; j < s; j++) out.push([x, ((i - (s - 1) / 2) * 1.2) / 3, ((j - (s - 1) / 2) * 1.2) / 3]);
    const h = 0.72;
    const c: Vec[] = [[x, -h, -h], [x, h, -h], [x, h, h], [x, -h, h]];
    c.forEach((p, i) => lines.push({ a: p, b: c[(i + 1) % 4] }));
    return out;
  });
  nodes.forEach((layer) => layer.forEach((p) => dots.push({ p, r: 2.6 })));
  for (let l = 0; l < nodes.length - 1; l++)
    for (let k = 0; k < 7; k++) {
      const a = nodes[l][(k * 5 + l) % nodes[l].length];
      const b = nodes[l + 1][(k * 3 + 1) % nodes[l + 1].length];
      lines.push({ a, b });
      dots.push({ p: lerp(a, b, (t * 0.5 + k * 0.17 + l * 0.33) % 1), r: 2.2, accent: true });
    }
  return { lines, dots };
};

/** Knowledge graph: a hub and linked nodes. */
const graphNodes: Vec[] = [
  [0, 0, 0],
  ...Array.from({ length: 22 }, (_, i): Vec => {
    const y = 1 - (2 * (i + 0.5)) / 22;
    const r = Math.sqrt(1 - y * y);
    const s = i % 3 === 0 ? 0.6 : 1;
    return [Math.cos(i * 2.39996) * r * s, y * s, Math.sin(i * 2.39996) * r * s];
  }),
];
const graphEdges: [number, number][] = graphNodes.flatMap((p, i) =>
  i === 0
    ? []
    : [
        ...graphNodes
          .map((q, j) => [dist(p, q), j] as const)
          .filter(([, j]) => j !== i && j !== 0)
          .sort((a, b) => a[0] - b[0])
          .slice(0, 2)
          .map(([, j]): [number, number] => [i, j]),
        ...(i % 3 === 0 ? ([[0, i]] as [number, number][]) : []),
      ],
);
const graph: Scene = (t) => ({
  lines: graphEdges.map(([i, j]) => ({ a: graphNodes[i], b: graphNodes[j], accent: i === 0 })),
  dots: [
    ...graphNodes.map((p, i): Dot => ({ p, r: i === 0 ? 7 : i % 3 === 0 ? 4 : 2.8, accent: i === 0 })),
    ...graphEdges.filter(([i]) => i === 0).map(([i, j], k): Dot => ({ p: lerp(graphNodes[i], graphNodes[j], (t * 0.45 + k * 0.14) % 1), r: 2, accent: true })),
  ],
});

/** Rippling surface. */
const wave: Scene = (t) => {
  const n = 15;
  const pts = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j): Vec => {
      const x = (i / (n - 1)) * 2 - 1;
      const z = (j / (n - 1)) * 2 - 1;
      const d = Math.hypot(x, z);
      return [x * 0.9, Math.sin(d * 6 - t * 2) * 0.28 * (1 - d * 0.4), z * 0.9];
    }),
  );
  const lines: Line[] = [];
  const dots: Dot[] = [];
  pts.forEach((row, i) =>
    row.forEach((p, j) => {
      const crest = p[1] < -0.12;
      dots.push({ p, r: crest ? 2.4 : 1.4, accent: crest });
      if (i + 1 < n) lines.push({ a: p, b: pts[i + 1][j], accent: crest });
      if (j + 1 < n) lines.push({ a: p, b: row[j + 1] });
    }),
  );
  return { lines, dots };
};

/** Lattice cube with a scanning slice. */
const grid: Scene = (t) => {
  const v = [-0.66, -0.22, 0.22, 0.66];
  const scan = Math.sin(t * 0.8) * 0.66;
  const dots: Dot[] = [];
  const lines: Line[] = [];
  v.forEach((x) =>
    v.forEach((y) =>
      v.forEach((z) => {
        const hot = Math.abs(y - scan) < 0.22;
        dots.push({ p: [x, y, z], r: hot ? 4 : 2, accent: hot });
      }),
    ),
  );
  v.forEach((a) =>
    v.forEach((b) => {
      lines.push({ a: [-0.66, a, b], b: [0.66, a, b] }, { a: [a, -0.66, b], b: [a, 0.66, b] }, { a: [a, b, -0.66], b: [a, b, 0.66] });
    }),
  );
  const s = 0.82;
  const c: Vec[] = [[-s, scan, -s], [s, scan, -s], [s, scan, s], [-s, scan, s]];
  c.forEach((p, i) => lines.push({ a: p, b: c[(i + 1) % 4], accent: true }));
  return { lines, dots };
};

const scenes: Record<VisualType, Scene> = { orbit, layers: fit(layers, 0.84), graph, wave: fit(wave, 0.93), grid: fit(grid, 0.87) };

export function SlideVisual({ type }: { type: VisualType }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = scenes[type];
    let size = 0;
    let time = 1.5;
    let last = 0;
    let frame = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const draw = () => {
      if (!size) return;
      const yaw = 0.6 + time * 0.28 + pointer.x * 0.7;
      const pitch = -0.42 + pointer.y * 0.35;
      const project = ([x, y, z]: Vec) => {
        const x1 = x * Math.cos(yaw) - z * Math.sin(yaw);
        const z1 = x * Math.sin(yaw) + z * Math.cos(yaw);
        const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
        const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
        const k = 3.4 / (3.4 + z2); // perspective
        return { x: size / 2 + x1 * k * size * 0.37, y: size / 2 + y1 * k * size * 0.37, k, near: Math.min(1, Math.max(0, (1.2 - z2) / 2.4)) };
      };
      const { lines, dots } = scene(time);
      ctx.clearRect(0, 0, size, size);
      ctx.lineWidth = 1;
      for (const l of lines) {
        const a = project(l.a);
        const b = project(l.b);
        const near = (a.near + b.near) / 2;
        ctx.strokeStyle = l.accent ? `rgba(118,169,250,${0.2 + near * 0.65})` : `rgba(146,155,167,${0.07 + near * 0.28})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      const unit = size / 300;
      for (const { d, q } of dots.map((d) => ({ d, q: project(d.p) })).sort((a, b) => a.q.near - b.q.near)) {
        const r = d.r * q.k * unit;
        if (d.accent) {
          ctx.fillStyle = `rgba(118,169,250,${0.06 + q.near * 0.14})`;
          ctx.beginPath();
          ctx.arc(q.x, q.y, r * 3, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = d.accent ? `rgba(150,190,255,${0.5 + q.near * 0.5})` : `rgba(200,208,220,${0.18 + q.near * 0.65})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, r, 0, TAU);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      time += last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    const resize = new ResizeObserver(() => {
      size = canvas.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    resize.observe(canvas);

    // Animate only while the canvas is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !still && !frame) frame = requestAnimationFrame(loop);
      else if (!entry.isIntersecting) stop();
    });
    seen.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const clamp = (n: number) => Math.max(-1, Math.min(1, n));
      pointer.tx = clamp((e.clientX - box.left - box.width / 2) / 400);
      pointer.ty = clamp((e.clientY - box.top - box.height / 2) / 400);
    };
    if (!still) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [type]);

  return <canvas ref={ref} aria-hidden className="mx-auto aspect-square w-full max-w-80" />;
}