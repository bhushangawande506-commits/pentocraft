import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Image src="/images/logo.png" alt="Paintocraft" width={52} height={40} className="h-10 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            House painting and home improvement in Pune, backed by 30+ years in the paint industry.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-white/80 hover:text-white">{n.label}</Link></li>
            ))}
            <li><Link href="/contact" className="text-white/80 hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">Get in touch</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li><a href={`tel:${SITE.phoneTel}`} className="hover:text-white">{SITE.phoneDisplay}</a></li>
            <li>Service area: Pune</li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SITE.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        &copy; {new Date().getFullYear()} Paintocraft. All rights reserved.
      </div>
    </footer>
  );
}
