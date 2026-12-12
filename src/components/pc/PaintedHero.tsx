"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IconClose, IconMenu } from "@/components/Icons";
import { NAV, waLink } from "@/lib/site";
import Button from "./Button";
import { CountUp } from "./motion";

// Colour walls, painted in this order (all taken from real projects).
const WALLS = [
  ["Keshavnagar Blue", "From a designer wall in Keshavnagar", "#2F5F8A"],
  ["Koregaon Walnut", "From a wood-effect ceiling in Koregaon Park", "#5C3A28"],
  ["Living Teal", "From a living room we painted", "#1E4E54"],
  ["Stripe Coral", "From a striped feature wall", "#A84B36"],
  ["Kharadi Slate", "From a geometric wall in Kharadi", "#3A454C"],
] as const;

const LINKS = [...NAV, { label: "Contact", href: "/contact" }];

const PAINT_MS = 5600;
const PAUSE_MS = 7000;

/** Painted-wall hero: a plaster wall that soft brush strokes paint into one colour after another. */
export default function PaintedHero() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);
  const heroRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLCanvasElement>(null);
  const sunRef = useRef<HTMLCanvasElement>(null);
  const chipRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLElement>(null);
  const fromRef = useRef<HTMLElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = heroRef.current!, cvs = wallRef.current!, sunc = sunRef.current!, again = againRef.current!;
    const main = cvs.getContext("2d")!;
    let g = main;
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    let W = 0, H = 0, q = 1, from = -1, to = -1, t0 = 0;
    let busy = false, lit = false, ready = false, visible = true;
    let idle = 0, start = 0, frame = 0;

    const fit = () => {
      q = Math.min(window.devicePixelRatio || 1, 1.5);
      W = hero.clientWidth; H = hero.clientHeight;
      cvs.width = Math.round(W * q); cvs.height = Math.round(H * q);
      g.setTransform(q, 0, 0, q, 0, 0);
    };
    const plaster = () => {
      g.fillStyle = "#EFEBE4"; g.fillRect(0, 0, W, H);
      g.fillStyle = "rgba(120,100,80,.018)";
      for (let k = 0; k < 40; k++) {
        const x = (k * 97.3) % W, y = (k * 53.7 * 7) % H;
        g.beginPath(); g.ellipse(x, y, 160 + (k % 5) * 40, 90 + (k % 3) * 30, k, 0, 7); g.fill();
      }
    };
    let tex: HTMLCanvasElement | null = null;
    const mkTex = () => {
      const t = document.createElement("canvas"); t.width = t.height = 256;
      const x = t.getContext("2d")!, d = x.createImageData(256, 256);
      for (let i = 0; i < d.data.length; i += 4) {
        const v = 128 + (Math.random() - 0.5) * 60;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255;
      }
      x.putImageData(d, 0, 0); x.globalAlpha = 0.25;
      for (let k = 0; k < 90; k++) { x.fillStyle = k % 2 ? "#fff" : "#000"; x.fillRect(Math.random() * 256, 0, 1 + Math.random() * 2, 256); }
      return t;
    };
    const cover = (colour: string) => {
      g.fillStyle = colour; g.fillRect(0, 0, W, H);
      const lg = g.createRadialGradient(W * 0.2, H * 0.1, 0, W * 0.2, H * 0.1, Math.hypot(W, H));
      lg.addColorStop(0, "rgba(255,255,255,.10)"); lg.addColorStop(0.55, "rgba(255,255,255,0)"); lg.addColorStop(1, "rgba(0,0,0,.28)");
      g.fillStyle = lg; g.fillRect(0, 0, W, H);
      tex ??= mkTex();
      g.save(); g.globalAlpha = 0.045; g.globalCompositeOperation = "overlay"; g.fillStyle = g.createPattern(tex, "repeat")!; g.fillRect(0, 0, W, H); g.restore();
      const vg = g.createLinearGradient(0, H * 0.45, 0, H);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.22)");
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
    };
    // Window sunlight: four soft panes drawn as blurred shadows.
    const drawSun = () => {
      const w = hero.clientWidth * 1.2, h = hero.clientHeight * 1.2, qq = 0.5;
      sunc.width = Math.round(w * qq); sunc.height = Math.round(h * qq);
      const x = sunc.getContext("2d")!;
      x.setTransform(qq, 0, 0, qq, 0, 0); x.clearRect(0, 0, w, h);
      const off = w * 3;
      x.shadowColor = "rgba(255,246,225,.20)"; x.shadowBlur = 60 * qq * 2; x.shadowOffsetX = off * qq; x.fillStyle = "#fff";
      const bx = w * 0.52, by = h * 0.1, pw = w * 0.17, ph = h * 0.36, gp = w * 0.014, sk = w * 0.12;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const x0 = bx + c * (pw + gp) + r * sk * 0.55, y0 = by + r * (ph + gp);
        x.beginPath(); x.moveTo(x0 - off, y0); x.lineTo(x0 + pw - off, y0); x.lineTo(x0 + pw + sk * 0.55 - off, y0 + ph); x.lineTo(x0 + sk * 0.55 - off, y0 + ph); x.closePath(); x.fill();
      }
    };

    // Each finished wall is drawn once and cached.
    const cache = new Map<number, HTMLCanvasElement>();
    let cacheKey = "";
    const mkC = () => {
      const c = document.createElement("canvas"); c.width = cvs.width; c.height = cvs.height;
      const x = c.getContext("2d")!; x.setTransform(q, 0, 0, q, 0, 0);
      return [c, x] as const;
    };
    const getL = (i: number) => {
      const key = `${cvs.width}x${cvs.height}`;
      if (cacheKey !== key) { cache.clear(); cacheKey = key; }
      let c = cache.get(i);
      if (!c) {
        const [canvas, x] = mkC(); const keep = g; g = x;
        if (i < 0) plaster(); else cover(WALLS[i][2]);
        g = keep; c = canvas; cache.set(i, c);
      }
      return c;
    };
    const layer = (i: number) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(getL(i), 0, 0); g.restore(); };

    const strokes = () => (W < 760 ? 4 : 5);
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    let mk: ReturnType<typeof mkC> | null = null, tp: ReturnType<typeof mkC> | null = null;

    const stroke = (x: CanvasRenderingContext2D, cy: number, th: number, a: number, b: number, seed: number) => {
      const st = 22, dir = b > a ? 1 : -1;
      const yt = (X: number) => cy - th / 2 + Math.sin(X * 0.011 + seed) * th * 0.07 + Math.sin(X * 0.047 + seed * 3) * th * 0.025;
      const yb = (X: number) => cy + th / 2 + Math.sin(X * 0.013 + seed * 2) * th * 0.07 + Math.sin(X * 0.05 + seed) * th * 0.025;
      x.beginPath(); x.moveTo(a, yt(a));
      for (let X = a; dir * (b - X) > 0; X += dir * st) x.lineTo(X, yt(X));
      x.lineTo(b, yt(b)); x.quadraticCurveTo(b + dir * th * 0.38, cy, b, yb(b));
      for (let X = b; dir * (X - a) > 0; X -= dir * st) x.lineTo(X, yb(X));
      x.lineTo(a, yb(a)); x.closePath(); x.fill();
      x.save(); x.globalAlpha = 0.5; x.lineWidth = 2;
      for (let k = 0; k < 7; k++) {
        const yy = cy + (k / 6 - 0.5) * th * 1.06;
        x.beginPath(); x.moveTo(a, yy); x.lineTo(b - dir * th * 0.12 * ((k % 3) + 1), yy + Math.sin(b * 0.02 + k) * 3); x.stroke();
      }
      x.restore();
    };

    const run = (now: number) => {
      const R = strokes(), gap = 0.62, units = gap * (R - 1) + 1, dur = still ? 1 : PAINT_MS;
      const d = Math.max(0, Math.min((now - t0) / dur, 1)), u = d * units;
      if (!mk || !tp || mk[0].width !== cvs.width || mk[0].height !== cvs.height) { mk = mkC(); tp = mkC(); }
      const [mc, mx] = mk, [tc, tx] = tp;
      mx.save(); mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, mc.width, mc.height); mx.restore();
      mx.fillStyle = "#fff"; mx.strokeStyle = "#fff"; mx.shadowColor = "#fff"; mx.shadowBlur = Math.max(8, (H / R) * 0.08);
      const rh = H / R, th = rh * 1.42;
      for (let k = 0; k < R; k++) {
        const pk = ease(Math.min(Math.max(u - k * gap, 0), 1));
        if (pk <= 0) continue;
        const ltr = k % 2 === 0, cy = rh * k + rh / 2, span = W + th * 1.4, a = ltr ? -th * 0.7 : W + th * 0.7, b = ltr ? a + span * pk : a - span * pk;
        stroke(mx, cy, th, a, b, k * 1.7 + 1);
      }
      tx.save(); tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = "source-over"; tx.clearRect(0, 0, tc.width, tc.height);
      tx.drawImage(getL(to), 0, 0); tx.globalCompositeOperation = "destination-in"; tx.drawImage(mc, 0, 0); tx.restore();
      layer(from);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tc, 0, 0); g.restore();
      if (!lit && d > 0.5) { lit = true; hero.classList.add("lit"); }
      if (d < 1) frame = requestAnimationFrame(run);
      else { busy = false; layer(to); schedule(PAUSE_MS); }
    };

    const paint = (i: number) => {
      if (busy) return;
      window.clearTimeout(idle);
      from = to; to = i;
      if (from === to) from = -1;
      busy = true; t0 = performance.now();
      chipRef.current!.style.setProperty("--sc", WALLS[i][2]);
      nameRef.current!.textContent = WALLS[i][0];
      fromRef.current!.textContent = WALLS[i][1];
      frame = requestAnimationFrame(run);
    };
    const nextWall = () => paint((to + 1) % WALLS.length);
    // Autoplay: paused while the hero is off screen, and off under reduced motion.
    const schedule = (ms: number) => {
      window.clearTimeout(idle);
      if (visible && !still) idle = window.setTimeout(nextWall, ms);
    };

    const ro = new ResizeObserver(() => {
      fit();
      if (ready) drawSun();
      if (W && ready && !busy) layer(to);
    });
    ro.observe(hero);
    again.addEventListener("click", nextWall);

    fit(); drawSun(); ready = true; plaster();
    start = window.setTimeout(() => paint(0), still ? 0 : 700);

    const vh = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) window.clearTimeout(idle);
      else if (!busy && W && to >= 0) schedule(4000);
    });
    vh.observe(hero);

    return () => {
      ro.disconnect(); vh.disconnect();
      again.removeEventListener("click", nextWall);
      window.clearTimeout(idle); window.clearTimeout(start); cancelAnimationFrame(frame);
      hero.classList.remove("lit");
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero" aria-label="Introduction">
      <canvas ref={wallRef} aria-hidden="true" />
      <div className="sun" aria-hidden="true"><canvas ref={sunRef} /></div>
      <div className="top">
        <Link className="logo" href="/">
          <svg width="30" height="26" viewBox="0 0 30 26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 13 15 3l12 10" /><path d="M7 11v12h16V11" /><rect x="12.5" y="14.5" width="5" height="5" fill="currentColor" stroke="none" /></svg>
          Paintocraft
        </Link>
        <nav aria-label="Main">
          {LINKS.map((n) => <Link key={n.href} className="lk" href={n.href}>{n.label}</Link>)}
          <Link className="pc-btn" href="/contact"><span>Book a free visit</span></Link>
          <button type="button" className="menu-btn" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="hero-menu" onClick={() => setMenu(!menu)}>
            {menu ? <IconClose /> : <IconMenu />}
          </button>
        </nav>
      </div>
      {menu && (
        <nav id="hero-menu" className="menu" aria-label="Mobile">
          {LINKS.map((n) => <Link key={n.href} className="m" href={n.href} onClick={() => setMenu(false)}>{n.label}</Link>)}
          <Link className="pc-btn solid" href="/contact" onClick={() => setMenu(false)}>Book a free visit</Link>
        </nav>
      )}
      <div className="hb">
        <div className="l">
          <span className="kicker">House painting and home improvement in Pune</span>
          <h1>The home you&apos;ve&nbsp;imagined, <em>painted&nbsp;right.</em></h1>
          <p>We plan your budget, measure every wall and share an exact estimate before we begin. Then we paint quickly, cleanly and without the fuss.</p>
          <div className="row">
            <Button href="/contact" solid>Book a free site visit</Button>
            <Button href={waLink()}>Chat on WhatsApp</Button>
          </div>
        </div>
        <div className="side">
          <CountUp value={30} />
          <span>years in the paint industry</span>
          <div className="swl" aria-live="polite">
            <i ref={chipRef} />
            <span>
              <em>On the wall</em>
              <b ref={nameRef}>Keshavnagar Blue</b>
              <small ref={fromRef}>From a designer wall in Keshavnagar</small>
            </span>
          </div>
          <button type="button" className="again" ref={againRef}>Paint the next wall</button>
        </div>
      </div>
    </section>
  );
}
