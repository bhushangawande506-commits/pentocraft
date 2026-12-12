"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string; position?: string; caption?: { title: string; area: string } };

const INTERVAL = 6000; // ms each slide stays before the next fade starts
const FADE = 1200; // ms crossfade
const LOAD_DELAY = 3000; // ms after the page load event before the other slides are fetched

/**
 * Crossfade slideshow (opacity only). Only the first slide loads up front;
 * the others mount once the page has finished loading. Pauses on hover/focus and
 * when the tab is hidden. With prefers-reduced-motion it shows the first slide only.
 */
export default function HeroSlideshow({ slides, frameClass }: { slides: Slide[]; frameClass: string }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false); // page finished loading: mount slides 2+
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const onVis = () => setHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    // Wait for the page load event, then a few seconds, before fetching the other slides so they never compete with the first paint.
    let t: number | undefined;
    const go = () => { t = window.setTimeout(() => setReady(true), LOAD_DELAY); };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("load", go);
      window.clearTimeout(t);
    };
  }, []);

  const firstRun = useRef(true);
  const playing = ready && !reduced && !hovered && !focused && !hidden && slides.length > 1;
  useEffect(() => {
    if (!playing) return;
    // The first slide has already been on screen for LOAD_DELAY, so it only waits the remainder.
    const wait = firstRun.current ? INTERVAL - LOAD_DELAY : INTERVAL;
    const id = window.setTimeout(() => { firstRun.current = false; setIndex((i) => (i + 1) % slides.length); }, wait);
    return () => window.clearTimeout(id);
  }, [playing, index, slides.length]);

  const show = useCallback((i: number) => setIndex(i), []);
  const visibleSlides = reduced ? slides.slice(0, 1) : slides;
  const active = reduced ? 0 : index;
  const caption = slides[active]?.caption;

  return (
    <div
      className={`relative overflow-hidden rounded-[2px] bg-line ${frameClass}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label="Our work"
    >
      {visibleSlides.map((s, i) => {
        if (i > 0 && !ready) return null; // load later slides only after the page is ready
        return (
          <div
            key={s.src}
            className="absolute inset-0"
            style={{ opacity: i === active ? 1 : 0, transition: `opacity ${FADE}ms ease-in-out` }}
            aria-hidden={i === active ? undefined : true}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className={`object-cover ${s.position ?? "object-center"}`}
            />
          </div>
        );
      })}

      {/* Mobile only: two flat dark layers (full overlay + bottom panel) */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[rgba(20,20,20,0.55)] md:hidden" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[56%] bg-[rgba(20,20,20,0.55)] md:hidden" aria-hidden="true" />

      {!reduced && slides.length > 1 && (
        <>
          <p
            className="absolute left-0 top-0 z-10 bg-paper px-3 py-1.5 text-xs text-muted transition-opacity max-md:left-5 max-md:top-[84px] max-md:bg-transparent max-md:p-0 max-md:text-paper"
            style={{ opacity: caption ? 1 : 0, transitionDuration: `${FADE}ms` }}
            aria-hidden={!caption}
          >
            {caption ? `${caption.title}, ${caption.area}` : "\u00a0"}
          </p>
          <div className="absolute bottom-0 right-0 z-10 bg-paper px-3 py-1.5 max-md:bottom-7 max-md:left-5 max-md:right-auto max-md:bg-transparent max-md:p-0">
            <div className="flex" role="group" aria-label="Choose slide">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => show(i)}
                aria-label={`Show slide ${i + 1} of ${slides.length}`}
                aria-current={i === active ? "true" : undefined}
                className="group flex h-6 w-9 items-center justify-center max-md:justify-start"
              >
                <span className={`block h-[2px] w-7 transition-colors ${i === active ? "bg-ink max-md:!bg-paper" : "bg-ink/30 group-hover:bg-ink/60 max-md:!bg-paper/40"}`} />
              </button>
            ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
