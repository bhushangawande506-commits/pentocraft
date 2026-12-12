import Link from "next/link";
import colours from "@/lib/colours.json";
import { FEATURED, MORE_WORK, SITE, waLink } from "@/lib/site";

const PAGES = [["Services", "/services"], ["Projects", "/projects"], ["How we work", "/#process"], ["About", "/about"], ["Contact", "/contact"]];

const SOCIAL = ["Instagram", "Facebook", "LinkedIn", "X (Twitter)"].map((l) => SITE.social.find((s) => s.label === l)!);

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
        <p className="blurb">House painting and home improvement in Pune, backed by 30+ years in the paint industry.</p>
        <p className="head">Get in touch</p>
        <ul className="touch">
          <li><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
          <li><a href={waLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
          <li>Service area: Pune</li>
        </ul>
      </div>
      <div className="pc-wrap">
        <span style={{ fontFamily: "var(--serif)", fontSize: 24 }}>Paintocraft</span>
        <nav aria-label="Pages">
          <span className="head">Explore</span>
          {PAGES.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-label="Social">
          {SOCIAL.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </nav>
        <span style={{ color: "var(--mute)" }}>&copy; {new Date().getFullYear()} Paintocraft. All rights reserved.</span>
      </div>
    </footer>
  );
}
