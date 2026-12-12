"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll-driven motion from the approved prototype, attached through data attributes so the
 * page markup and layout stay as they are:
 *   data-coat       "two-coat" primer pass over a heading
 *   data-clip       image clip reveal
 *   data-count="30" count up to 30+
 *   data-par=".06"  light parallax on a large image
 *   data-paintline  steps list with a paint line that fills as you scroll
 * Does nothing under prefers-reduced-motion.
 */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
    const observers: IntersectionObserver[] = [];
    const frames = new Set<number>();

    const once = (selector: string, threshold: number, run: (el: HTMLElement) => void) => {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          run(e.target as HTMLElement);
        }),
        { threshold },
      );
      all(selector).forEach((el) => io.observe(el));
      observers.push(io);
    };

    once("[data-coat]", 0.6, (el) => { el.dataset.go = ""; });
    once("[data-clip]", 0.15, (el) => { el.dataset.in = ""; });
    once("[data-count]", 0.6, (el) => {
      const n = Number(el.dataset.count), text = el.firstChild!;
      const t1 = performance.now();
      const step = (t: number) => {
        const k = Math.max(0, Math.min((t - t1) / 1600, 1));
        text.nodeValue = `${Math.round(n * (1 - (1 - k) ** 4))}+`;
        if (k < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    });

    const parallax = all("[data-par]");
    const lines = all("[data-paintline]");
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const el of parallax) {
        const box = el.parentElement!.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) continue;
        // Never move further than the 6% margin the image is scaled by, so no edge ever shows.
        const limit = box.height * 0.055;
        const off = -(box.top + box.height / 2 - vh / 2) * Number(el.dataset.par);
        el.style.translate = `0 ${Math.max(-limit, Math.min(limit, off)).toFixed(1)}px`;
      }
      for (const list of lines) {
        const r = list.getBoundingClientRect();
        const p = Math.max(0, Math.min((vh * 0.85 - r.top) / Math.max(r.height, vh * 0.5), 1));
        const steps = [...list.children] as HTMLElement[];
        let head: HTMLElement | null = null;
        steps.forEach((li, i) => {
          const f = Math.max(0, Math.min(p * steps.length - i, 1));
          li.style.setProperty("--f", f.toFixed(3));
          li.toggleAttribute("data-on", f > 0.15);
          li.removeAttribute("data-head");
          if (f > 0) head = li;
        });
        (head as HTMLElement | null)?.setAttribute("data-head", "");
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; frames.add(requestAnimationFrame(update)); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      observers.forEach((o) => o.disconnect());
      frames.forEach((f) => cancelAnimationFrame(f));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
