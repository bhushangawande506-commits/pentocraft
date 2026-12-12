import Link from "next/link";
import colours from "@/lib/colours.json";
import { FEATURED, MORE_WORK, SITE, waLink } from "@/lib/site";

const PAGES = [["Services", "/services"], ["Projects", "/projects"], ["How we work", "/#process"], ["About", "/about"], ["Contact", "/contact"]];

export default function SiteFooter() {
  return (
    <footer>
      <div className="pc-wrap top-row">
        <ul className="chips" aria-label="Colours from our work">
          {[...FEATURED, ...MORE_WORK].map((p) => {
            const c = (colours as Record<string, string>)[p.file];
            return <li key={p.file} style={{ background: c }} title={c} />;
          })}
        </ul>
        <p className="blurb">House painting and home improvement in Pune, backed by 30+ years in paint.</p>
        <p className="head">Talk to us</p>
        <ul className="touch">
          <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a></li>
          <li>Serving homes across Pune</li>
        </ul>
      </div>
      <div className="pc-wrap">
        <span style={{ fontFamily: "var(--serif)", fontSize: "var(--ty-h3-size)" }}>Paintocraft</span>
        <nav aria-label="Pages">
          <span className="head">Explore</span>
          {PAGES.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-label="Social">
          <span className="head">Follow</span>
          {SITE.social.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </nav>
        <span className="ty-small">&copy; 2026 Paintocraft. All rights reserved.</span>
      </div>
    </footer>
  );
}
