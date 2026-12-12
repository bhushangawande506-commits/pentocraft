"use client";
import { useEffect, useRef } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Adds a class once, the first time the element is `threshold` visible. */
function useClassOnView<T extends Element>(cls: string, threshold: number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add(cls); io.disconnect(); } },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [cls, threshold]);
  return ref;
}

/** Section heading with the "two-coat" primer reveal. `primer` is the colour of the passing coat. */
export function CoatHeading({ children, primer, id, className = "" }: { children: React.ReactNode; primer?: string; id?: string; className?: string }) {
  const ref = useClassOnView<HTMLHeadingElement>("go", 0.6);
  return (
    <h2 ref={ref} id={id} className={`coat ty-h2 ${className}`.trim()} style={primer ? ({ "--primer": primer } as React.CSSProperties) : undefined}>
      {children}
    </h2>
  );
}

/** Image clip reveal. */
export function ClipReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useClassOnView<HTMLDivElement>("in", 0.15);
  return <div ref={ref} className={`rv ${className}`}>{children}</div>;
}

/** Counts up from 0 to `value` (with a "+") when it scrolls into view. Server-renders the final number. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t1 = performance.now();
        const f = (t: number) => {
          const k = Math.max(0, Math.min((t - t1) / 1600, 1));
          el.textContent = `${Math.round(value * (1 - (1 - k) ** 4))}+`;
          if (k < 1) raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = `${value}+`; };
  }, [value]);
  return <b ref={ref} className={className}>{value}+</b>;
}

/** Calls `update` once per frame while scrolling or resizing. */
export function useScrollFrame(update: () => void) {
  const fn = useRef(update);
  fn.current = update;
  useEffect(() => {
    let ticking = false;
    let raf = 0;
    const run = () => { ticking = false; fn.current(); };
    const on = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(run); } };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    const t = window.setTimeout(run, 50);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, []);
}

/** Parallax offset for an image inside a clipping parent. No-op under reduced motion. */
export function parallax(el: HTMLElement, amount: number) {
  if (reduced() || !el.parentElement) return;
  const b = el.parentElement.getBoundingClientRect();
  const c = b.top + b.height / 2 - window.innerHeight / 2;
  el.style.translate = `0 ${(-c * amount).toFixed(1)}px`;
}
