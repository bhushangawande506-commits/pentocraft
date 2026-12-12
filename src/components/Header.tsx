"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/site";
import { IconClose, IconMenu } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="Paintocraft home" className="flex items-center">
          <Image src="/images/logo.png" alt="Paintocraft" width={52} height={40} priority className="h-10 w-auto brightness-0" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-medium text-muted hover:text-ink">
              {n.label}
            </Link>
          ))}
          <a href="/#book" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark">
            Book a free visit
          </a>
        </nav>
        <button
          type="button"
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
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white px-5 pb-5 md:hidden">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-base font-medium">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href="/#book" onClick={() => setOpen(false)} className="mt-4 block rounded-lg bg-accent px-5 py-3 text-center font-semibold text-white">
            Book a free visit
          </a>
        </nav>
      )}
    </header>
  );
}
