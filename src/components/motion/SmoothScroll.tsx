"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Lenis from "lenis";

/** Lenis inertial scrolling, same settings as the prototype. Off under prefers-reduced-motion. */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ln = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.current = ln;
    let raf = requestAnimationFrame(function loop(t) {
      ln.raf(t);
      raf = requestAnimationFrame(loop);
    });
    // In-page anchors glide to their target. Keyboard activation keeps the native jump so focus moves too.
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0 || e.defaultPrevented) return;
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!id || id.length < 2) return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      ln.scrollTo(el, { offset: -20 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      ln.destroy();
      lenis.current = null;
    };
  }, []);

  // After a route change, drop any leftover momentum so Lenis follows the new scroll position.
  useEffect(() => {
    lenis.current?.stop();
    lenis.current?.start();
    lenis.current?.resize();
  }, [pathname]);

  return null;
}
