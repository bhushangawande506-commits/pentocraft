"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";
import { IconWhatsApp } from "./Icons";

export default function WhatsAppFloat() {
  const isHome = usePathname() === "/";
  // On Home the hero already has a WhatsApp button, so this one only appears once the hero has scrolled out of view.
  const [heroInView, setHeroInView] = useState(true);
  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("hero");
    if (!hero) { setHeroInView(false); return; }
    const io = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, [isHome]);
  const hidden = isHome && heroInView;
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Paintocraft on WhatsApp"
      aria-hidden={hidden ? true : undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-lg ring-2 ring-paper transition-opacity duration-200 md:hidden ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <IconWhatsApp className="h-7 w-7" />
    </a>
  );
}
