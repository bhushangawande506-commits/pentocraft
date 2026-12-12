"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import colours from "@/lib/colours.json";
import dims from "@/lib/photo-dims.json";
import { tint } from "@/lib/colours";
import { PROJECTS, PROJECT_TYPES, type Project, type ProjectType } from "@/lib/projects";
import { Reveal } from "./Motion";
import { IconArrow, IconClose } from "./Icons";

const colourOf = (f: string) => (colours as Record<string, string>)[f];
const dimsOf = (f: string) => (dims as Record<string, { w: number; h: number }>)[f];

function caption(p: Project) {
  return [p.title ?? p.type, p.area].filter(Boolean).join(", ");
}

export default function Gallery() {
  const [filter, setFilter] = useState<ProjectType | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const items = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);
  const current = open !== null ? items[open] : null;

  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) dlg.showModal();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const setPageTint = (c: string | null) =>
    document.documentElement.style.setProperty("--page-bg", c ? tint(c) : "#faf8f4");

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
        {(["All", ...PROJECT_TYPES] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filter === t}
            onClick={() => { setFilter(t); setOpen(null); }}
            className={`btn !px-5 !py-2.5 !text-sm ${filter === t ? "btn-primary" : "btn-outline"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => {
          const c = colourOf(p.file);
          return (
            <li key={p.file}>
              <Reveal>
                <button
                  type="button"
                  className="group block w-full text-left"
                  aria-label={`View larger: ${p.alt}`}
                  onClick={(e) => { lastFocus.current = e.currentTarget; setOpen(i); }}
                  onMouseEnter={() => setPageTint(c)}
                  onMouseLeave={() => setPageTint(null)}
                  onFocus={() => setPageTint(c)}
                  onBlur={() => setPageTint(null)}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[2px] bg-line">
                    <Image src={`/images/${p.file}`} alt={p.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-3 flex items-center gap-4 bg-white p-4 shadow-[0_14px_40px_-20px_rgba(20,20,20,0.3)]">
                    <span className="h-12 w-12 shrink-0 rounded-[2px]" style={{ background: c }} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="label block">{p.type}</span>
                      {p.title && <span className="mt-1 block font-serif text-2xl leading-tight">{p.title}</span>}
                      {p.area && <span className="block text-sm text-muted">{p.area}</span>}
                    </span>
                    <span className="font-mono text-xs tracking-wider text-label">{c}</span>
                  </span>
                </button>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Project photo"
        onClose={() => { setOpen(null); lastFocus.current?.focus(); }}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        className="m-0 h-full max-h-none w-full max-w-none bg-[rgba(20,20,20,0.94)] p-0"
      >
        {current && (
          <div className="on-dark flex h-full flex-col items-center justify-center gap-4 p-4 text-paper md:p-10" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
            {/* Native img, capped at the file's real width so it is never enlarged */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/${current.file}`}
              alt={current.alt}
              width={dimsOf(current.file).w}
              height={dimsOf(current.file).h}
              style={{ width: "auto", height: "auto", maxWidth: `min(100%, ${dimsOf(current.file).w}px)`, maxHeight: "72vh" }}
              className="rounded-[2px]"
            />
            <div className="flex w-full max-w-3xl items-center justify-between gap-4">
              <div>
                <p className="font-serif text-2xl leading-tight">{caption(current)}</p>
                <p className="mt-1 font-mono text-xs tracking-wider text-dark-muted">{colourOf(current.file)} · {(open ?? 0) + 1} / {items.length}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="btn btn-outline !p-3"><IconArrow className="h-5 w-5 rotate-180" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="btn btn-outline !p-3"><IconArrow className="h-5 w-5" /></button>
                <button type="button" onClick={close} aria-label="Close" className="btn btn-outline !p-3"><IconClose className="h-5 w-5" /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
