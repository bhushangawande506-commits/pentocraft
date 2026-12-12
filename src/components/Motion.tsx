"use client";
import { useEffect, useRef } from "react";

/** Fades/slides children in once when they scroll into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}

/** Eases the page background to the tint of whichever [data-tint] chapter crosses the middle of the screen. */
export function ChapterTints({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const set = (c: string | null) => document.documentElement.style.setProperty("--page-bg", c ?? "#faf8f4");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) set((e.target as HTMLElement).dataset.tint ?? null);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    root.querySelectorAll("[data-tint]").forEach((n) => io.observe(n));
    // Return to the base colour once the chapters have left the middle of the screen.
    const out = new IntersectionObserver(([e]) => { if (!e.isIntersecting) set(null); }, { rootMargin: "-45% 0px -45% 0px" });
    out.observe(root);
    return () => { io.disconnect(); out.disconnect(); set(null); };
  }, []);
  return <div ref={ref}>{children}</div>;
}
