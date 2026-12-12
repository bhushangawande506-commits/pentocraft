import Link from "next/link";
import colours from "@/lib/colours.json";
import { FEATURED, MORE_WORK, NAV, SITE } from "@/lib/site";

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
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              House painting and home improvement in Pune, backed by 30+ years in the paint industry.
            </p>
          </div>
          <div>
            <h2 className="label font-sans" style={{ fontFamily: "var(--font-sans)" }}>Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="text-muted hover:text-ink">{n.label}</Link></li>
              ))}
              <li><Link href="/contact" className="text-muted hover:text-ink">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="label" style={{ fontFamily: "var(--font-sans)" }}>Get in touch</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><a href={`tel:${SITE.phoneTel}`} className="hover:text-ink">{SITE.phoneDisplay}</a></li>
              <li>Service area: Pune</li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SITE.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted underline underline-offset-4 hover:text-ink">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 text-xs text-label">&copy; {new Date().getFullYear()} Paintocraft. All rights reserved.</p>
      </div>
    </footer>
  );
}
