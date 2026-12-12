"use client";
import { useEffect, useRef, useState } from "react";

const PAINT_MS = 5000;
let played = false; // once per page load, not again on in-site navigation

/**
 * A plaster wall over the hero image, painted away by the prototype's soft brush strokes.
 * Skipped under prefers-reduced-motion (and hidden by CSS without JavaScript).
 */
export default function HeroReveal({ onDone }: { onDone: () => void }) {
  const [gone, setGone] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const finish = () => { setGone(true); done.current(); };
    if (played || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }

    const el = box.current!, cvs = canvas.current!, g = cvs.getContext("2d")!;
    let W = 0, H = 0, d = 0, t0 = 0, raf = 0;

    const plaster = () => {
      g.globalCompositeOperation = "source-over"; g.shadowBlur = 0; g.shadowColor = "transparent";
      g.fillStyle = "#EFEBE4"; g.fillRect(0, 0, W, H);
      g.fillStyle = "rgba(120,100,80,.018)";
      for (let k = 0; k < 40; k++) {
        const x = (k * 97.3) % W, y = (k * 53.7 * 7) % H;
        g.beginPath(); g.ellipse(x, y, 160 + (k % 5) * 40, 90 + (k % 3) * 30, k, 0, 7); g.fill();
      }
    };
    const stroke = (cy: number, th: number, a: number, b: number, seed: number) => {
      const st = 22, dir = b > a ? 1 : -1;
      const yt = (X: number) => cy - th / 2 + Math.sin(X * 0.011 + seed) * th * 0.07 + Math.sin(X * 0.047 + seed * 3) * th * 0.025;
      const yb = (X: number) => cy + th / 2 + Math.sin(X * 0.013 + seed * 2) * th * 0.07 + Math.sin(X * 0.05 + seed) * th * 0.025;
      g.beginPath(); g.moveTo(a, yt(a));
      for (let X = a; dir * (b - X) > 0; X += dir * st) g.lineTo(X, yt(X));
      g.lineTo(b, yt(b)); g.quadraticCurveTo(b + dir * th * 0.38, cy, b, yb(b));
      for (let X = b; dir * (X - a) > 0; X -= dir * st) g.lineTo(X, yb(X));
      g.lineTo(a, yb(a)); g.closePath(); g.fill();
      g.save(); g.globalAlpha = 0.5; g.lineWidth = 2;
      for (let k = 0; k < 7; k++) {
        const yy = cy + (k / 6 - 0.5) * th * 1.06;
        g.beginPath(); g.moveTo(a, yy); g.lineTo(b - dir * th * 0.12 * ((k % 3) + 1), yy + Math.sin(b * 0.02 + k) * 3); g.stroke();
      }
      g.restore();
    };
    const draw = () => {
      plaster();
      const R = W < 760 ? 4 : 5, gap = 0.62, u = d * (gap * (R - 1) + 1);
      const rh = H / R, th = rh * 1.42;
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = "#fff"; g.strokeStyle = "#fff"; g.shadowColor = "#fff"; g.shadowBlur = Math.max(8, rh * 0.08);
      for (let k = 0; k < R; k++) {
        const x = Math.min(Math.max(u - k * gap, 0), 1);
        const pk = x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
        if (pk <= 0) continue;
        const ltr = k % 2 === 0, cy = rh * k + rh / 2, span = W + th * 1.4, a = ltr ? -th * 0.7 : W + th * 0.7;
        stroke(cy, th, a, ltr ? a + span * pk : a - span * pk, k * 1.7 + 1);
      }
    };
    const fit = () => {
      const q = Math.min(window.devicePixelRatio || 1, 1.5);
      W = el.clientWidth; H = el.clientHeight;
      cvs.width = Math.round(W * q); cvs.height = Math.round(H * q);
      g.setTransform(q, 0, 0, q, 0, 0);
      if (W && H) { draw(); el.style.background = "transparent"; }
    };
    const run = (now: number) => {
      t0 ||= now;
      d = Math.min((now - t0) / PAINT_MS, 1);
      draw();
      if (d < 1) raf = requestAnimationFrame(run);
      else { played = true; finish(); }
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    const start = window.setTimeout(() => { raf = requestAnimationFrame(run); }, 300);
    return () => { ro.disconnect(); window.clearTimeout(start); cancelAnimationFrame(raf); };
  }, []);

  if (gone) return null;
  return (
    <div ref={box} className="hero-cover pointer-events-none absolute inset-0 z-[5]" aria-hidden="true">
      <canvas ref={canvas} className="block h-full w-full" />
    </div>
  );
}
