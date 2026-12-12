import Link from "next/link";
import colours from "@/lib/colours.json";
import { FEATURED, MORE_WORK, NAV, SITE, waLink } from "@/lib/site";

export default function Footer() {
  const data = colours as Record<string, string>;
  const chips = [...FEATURED, ...MORE_WORK].map((p) => data[p.file]);
  return (
    <footer className="border-t border-line bg-stone">
      <div className="wrap py-14 md:py-16">
        <ul className="flex flex-wrap gap-2" aria-label="Colours from our work">
          {chips.map((c, i) => (
            <li key={i} className="h-9 w-9 rounded-[2px]" style={{ background: c }} title={c} />
          ))}
        </ul>
        <div className="mt-12 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-5xl leading-none md:text-6xl">Paintocraft</p>
            <p className="ty-small mt-5 max-w-sm">
              House painting and home improvement in Pune, backed by 30+ years in paint.
            </p>
          </div>
          <div>
            <h2 className="label">Explore</h2>
            <ul className="ty-small mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-ink">{n.label}</Link></li>
              ))}
              <li><Link href="/contact" className="hover:text-ink">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="label">Talk to us</h2>
            <ul className="ty-small mt-4 space-y-2.5">
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp {SITE.phoneDisplay}</a></li>
              <li>Serving homes across Pune</li>
            </ul>
            <h2 className="label mt-6">Follow</h2>
            <ul className="ty-small mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {SITE.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="ty-small mt-12">&copy; 2026 Paintocraft. All rights reserved.</p>
      </div>
    </footer>
  );
}
