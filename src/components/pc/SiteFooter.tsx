import Image from "next/image";
import Link from "next/link";
import colours from "@/lib/colours.json";
import { FEATURED, MORE_WORK, SITE, waLink } from "@/lib/site";

const PAGES = [["Services", "/services"], ["Projects", "/projects"], ["How we work", "/#process"], ["About", "/about"], ["Contact", "/contact"]];

/** Dark footer that carries on from the closing call to action. */
export default function SiteFooter() {
  return (
    <footer>
      <div className="pc-wrap cols">
        <div className="brand">
          <Link href="/" className="mark" aria-label="Paintocraft home">
            <Image src="/images/logo.png" alt="" width={51} height={40} />
            <span>Paintocraft</span>
          </Link>
          <p>House painting and home improvement in Pune, backed by 30+ years in paint.</p>
          <ul className="chips" aria-label="Colours from our work">
            {[...FEATURED, ...MORE_WORK].map((p) => {
              const c = (colours as Record<string, string>)[p.file];
              return <li key={p.file} style={{ background: c }} title={c} />;
            })}
          </ul>
        </div>
        <nav aria-label="Pages">
          <p className="eyebrow">Explore</p>
          <ul>
            {PAGES.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Talk to us</p>
          <ul>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a></li>
            <li><span>Serving homes across Pune</span></li>
            <li><Link href="/contact" className="book">Book a free site visit</Link></li>
          </ul>
        </div>
        <nav aria-label="Social">
          <p className="eyebrow">Follow</p>
          <ul>
            {SITE.social.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="bar">
        <div className="pc-wrap">
          <span>&copy; 2026 Paintocraft. All rights reserved.</span>
          <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
