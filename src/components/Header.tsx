"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import { IconClose, IconMenu } from "./Icons";

const LINKS = [...NAV, { label: "Contact", href: "/contact" }];

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 border-b border-line backdrop-blur" style={{ background: "color-mix(in srgb, var(--page-bg) 90%, transparent)" }}>
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="Paintocraft home" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="" width={51} height={40} priority className="h-10 w-auto brightness-0" />
          <span className="font-serif text-[length:var(--ty-service-size)] leading-none tracking-tight">Paintocraft</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {LINKS.map((n) => (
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
            {LINKS.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-xl font-medium">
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
