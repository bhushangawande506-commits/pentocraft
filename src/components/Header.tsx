"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import { IconClose, IconMenu } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!isHome) return;
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [isHome]);
  // On the Home page, below 768px, the header floats transparent over the hero until the page scrolls.
  const overHero = isHome && !scrolled && !open;
  const desktopBg = "color-mix(in srgb, var(--page-bg) 90%, transparent)";
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header
      className={`top-0 z-40 border-b transition-[background-color,border-color,color] duration-200 bg-[var(--hb-m)] md:bg-[var(--hb-d)] ${isHome ? "max-md:fixed max-md:inset-x-0 md:sticky" : "sticky"} ${overHero ? "max-md:border-transparent max-md:text-paper md:border-line md:backdrop-blur" : "border-line backdrop-blur"}`}
      style={{ "--hb-d": desktopBg, "--hb-m": overHero ? "transparent" : isHome ? "#FAF8F4" : desktopBg } as React.CSSProperties}
    >
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="Paintocraft home" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="" width={51} height={40} priority className={`h-10 w-auto transition-[filter] duration-200 ${overHero ? "max-md:brightness-100 md:brightness-0" : "brightness-0"}`} />
          <span className="font-serif text-[28px] leading-none tracking-tight">Paintocraft</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-muted hover:text-ink">
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-outline !px-5 !py-2.5 !text-sm">Book a free visit</Link>
        </nav>
        <button
          type="button"
          ref={btn}
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap border-t border-line pb-6 md:hidden" style={{ background: "var(--page-bg)" }}>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-serif text-2xl">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-outline mt-5 w-full">Book a free visit</Link>
        </nav>
      )}
    </header>
  );
}
