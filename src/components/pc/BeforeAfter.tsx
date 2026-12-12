"use client";
import Image from "next/image";
import { useRef } from "react";

/** Drag (or use the arrow keys) to wipe between the two photos. */
export default function BeforeAfter() {
  const after = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const set = (v: string) => {
    after.current!.style.clipPath = `inset(0 0 0 ${v}%)`;
    bar.current!.style.left = knob.current!.style.left = `${v}%`;
  };
  const sizes = "(max-width: 820px) 90vw, 660px";
  return (
    <div className="cmp">
      <Image src="/images/home/before.webp" alt="Before: a faded, stained cream wall" fill sizes={sizes} />
      <div className="af" ref={after} style={{ position: "absolute", inset: 0 }}>
        <Image src="/images/home/after.webp" alt="After: the same wall with fresh coral and cream stripes" fill sizes={sizes} />
      </div>
      <div className="bar" ref={bar} />
      <div className="knob" ref={knob} aria-hidden="true">↔</div>
      <span className="tg" style={{ left: 14, background: "rgba(0,0,0,.65)", color: "#fff" }}>Before</span>
      <span className="tg" style={{ right: 14, background: "#fff", color: "#121212" }}>After</span>
      <input type="range" min="0" max="100" defaultValue="50" aria-label="Compare before and after" onInput={(e) => set(e.currentTarget.value)} />
    </div>
  );
}
