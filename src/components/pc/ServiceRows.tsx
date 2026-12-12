"use client";
import Image from "next/image";
import { useRef } from "react";
import { SERVICE_ROWS } from "@/lib/home";

const canHover = () => window.matchMedia("(hover:hover) and (min-width:821px)").matches;

/** Hover-fill rows with a preview image that follows the cursor (desktop); thumbnails elsewhere. */
export default function ServiceRows() {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const show = (src: string) => {
    if (!canHover()) return;
    img.current!.src = src;
    box.current!.classList.add("on");
  };
  return (
    <>
      <div
        className="li"
        onPointerMove={(e) => { box.current!.style.left = `${e.clientX}px`; box.current!.style.top = `${e.clientY}px`; }}
      >
        {SERVICE_ROWS.map((s) => (
          <a key={s.title} href="#contact" style={{ "--c": s.colour } as React.CSSProperties} onPointerEnter={() => show(s.src)} onPointerLeave={() => box.current!.classList.remove("on")}>
            <span className="th"><Image src={s.src} alt="" width={72} height={72} /></span>
            <b>{s.title}</b>
            <p>{s.text}</p>
            <i aria-hidden="true">→</i>
          </a>
        ))}
      </div>
      <div className="pvw" ref={box} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- src is swapped on hover */}
        <img ref={img} alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
      </div>
    </>
  );
}
