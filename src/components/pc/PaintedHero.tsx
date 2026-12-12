"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IconClose, IconMenu } from "@/components/Icons";
import { NAV, waLink } from "@/lib/site";
import Button from "./Button";
import HeroVideo from "./HeroVideo";
import { CountUp } from "./motion";

const LINKS = [...NAV, { label: "Contact", href: "/contact" }];

/** Home hero: the headline, buttons and stat over a looping painting video. */
export default function PaintedHero() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);
  return (
    <section id="hero" className="hero lit" aria-label="Introduction">
      <HeroVideo />
      <div className="top">
        <Link className="logo" href="/">
          <svg width="30" height="26" viewBox="0 0 30 26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 13 15 3l12 10" /><path d="M7 11v12h16V11" /><rect x="12.5" y="14.5" width="5" height="5" fill="currentColor" stroke="none" /></svg>
          Paintocraft
        </Link>
        <nav aria-label="Main">
          {LINKS.map((n) => <Link key={n.href} className="lk" href={n.href}>{n.label}</Link>)}
          <Link className="pc-btn" href="/contact"><span>Book a free visit</span></Link>
          <button type="button" className="menu-btn" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="hero-menu" onClick={() => setMenu(!menu)}>
            {menu ? <IconClose /> : <IconMenu />}
          </button>
        </nav>
      </div>
      {menu && (
        <nav id="hero-menu" className="menu" aria-label="Mobile">
          {LINKS.map((n) => <Link key={n.href} className="m" href={n.href} onClick={() => setMenu(false)}>{n.label}</Link>)}
          <Link className="pc-btn solid" href="/contact" onClick={() => setMenu(false)}>Book a free visit</Link>
        </nav>
      )}
      <div className="hb">
        <div className="l">
          <span className="kicker">House painting and home improvement in Pune</span>
          <h1>The home you&apos;ve&nbsp;imagined, <em>painted&nbsp;right.</em></h1>
          <p>We plan your budget, measure every wall and share an exact estimate before we begin. Then we paint quickly, cleanly and without the fuss.</p>
          <div className="row">
            <Button href="/contact" solid>Book a free site visit</Button>
            <Button href={waLink()}>Chat on WhatsApp</Button>
          </div>
        </div>
        <div className="side">
          <CountUp value={30} />
          <span>years in the paint industry</span>
        </div>
      </div>
    </section>
  );
}
