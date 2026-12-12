"use client";
import Image from "next/image";
import { useRef } from "react";
import { STEPS } from "@/lib/home";
import { ClipReveal, CoatHeading, parallax, useScrollFrame } from "./motion";

/** Sticky scaffold photo beside six steps, with a paint line that fills as you scroll. */
export default function ProcessSection() {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useScrollFrame(() => {
    const r = wrap.current!.getBoundingClientRect();
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const p = Math.min(Math.max((window.innerHeight * 0.62 - r.top) / r.height, 0), 1);
    fill.current!.style.height = `${p * 100}%`;
    const lim = r.top + p * r.height;
    wrap.current!.querySelectorAll(".stp").forEach((x) => x.classList.toggle("on", still || x.getBoundingClientRect().top + 30 < lim));
    parallax(photo.current!, 0.08);
  });

  return (
    <section className="pc-wrap pr" id="process">
      <ClipReveal className="pic">
        <Image ref={photo} src="/images/home/scaffold.webp" alt="A painter on a scaffold finishing a ceiling" width={933} height={1400} sizes="(max-width: 820px) 90vw, 560px" />
      </ClipReveal>
      <div>
        <p className="eyebrow">How we work</p>
        <CoatHeading primer="#2C4F73">A clear 6-step process, <em>from visit to handover</em></CoatHeading>
        <p className="lead">A methodical process that starts with a consultation and ends with a quality check, for lasting durability and a better-looking home.</p>
        <div className="sw" ref={wrap}>
          <div className="pl" aria-hidden="true"><i ref={fill} /></div>
          {STEPS.map((s, i) => (
            <div key={s.title} className="stp">
              <em>{i + 1}</em>
              <div><b>{s.title}</b><p>{s.text}</p></div>
            </div>
          ))}
        </div>
      </div>
      <ClipReveal className="wide">
        <Image src="/images/stock/hero-couple-colour-fan.webp" alt="A couple comparing paint colour fans against a wall" fill sizes="(min-width: 1240px) 1120px, 90vw" />
      </ClipReveal>
    </section>
  );
}
