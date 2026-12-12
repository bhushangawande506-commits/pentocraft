"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { WORK } from "@/lib/home";
import { IconArrow } from "@/components/Icons";
import { ClipReveal, CoatHeading } from "./motion";

/** Sideways project gallery; the band takes a tint from the project in view. */
export default function ProjectsRail() {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const step = () => rail.current!.querySelector(".card")!.getBoundingClientRect().width + parseFloat(getComputedStyle(rail.current!).columnGap);
  const go = (dir: 1 | -1) => rail.current!.scrollBy({ left: dir * step(), behavior: "smooth" });
  const setTint = (c: string) => section.current!.style.setProperty("--wk", c);

  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const cards = [...rail.current!.querySelectorAll<HTMLElement>(".card")];
      // The card nearest the container's left edge sets the tint.
      const x = rail.current!.getBoundingClientRect().left + parseFloat(getComputedStyle(rail.current!).paddingLeft);
      const off = (c: HTMLElement) => Math.abs(c.getBoundingClientRect().left - x);
      const best = cards.reduce((a, b) => (off(b) < off(a) ? b : a));
      setTint(best.dataset.bg!);
    });
  };

  return (
    <section className="wk" id="work" ref={section}>
      <div className="pc-wrap hd">
        <div>
          <p className="eyebrow">Recent work</p>
          <CoatHeading primer="rgba(255,255,255,.55)">Homes we&apos;ve <em>transformed</em> across Pune</CoatHeading>
        </div>
        <div className="side">
          <Link href="/projects" className="more">See all projects <IconArrow className="h-4 w-4" /></Link>
          <div className="arr">
            <button type="button" aria-label="Previous project" onClick={() => go(-1)}>←</button>
            <button type="button" aria-label="Next project" onClick={() => go(1)}>→</button>
          </div>
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        onScroll={onScroll}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}
      >
        {WORK.map((w) => (
          <Link key={w.src} className="card" href="/projects" style={{ "--c": w.colour } as React.CSSProperties} data-bg={w.tint} onPointerEnter={() => setTint(w.tint)}>
            <ClipReveal className="ph">
              <Image src={w.src} alt={w.alt} fill sizes="(max-width: 933px) 280px, (max-width: 1400px) 30vw, 420px" />
            </ClipReveal>
            <b>{w.title}</b>
            <span>{w.label ? `${w.area} · ${w.label}` : w.area}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
