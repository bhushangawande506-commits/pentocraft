import Link from "next/link";
import { SITE } from "@/lib/site";

const PAGES = [["Services", "/services"], ["Projects", "/projects"], ["About", "/about"], ["Contact", "/contact"]];

const SOCIAL = ["Instagram", "Facebook", "LinkedIn"].map((l) => SITE.social.find((s) => s.label === l)!);

export default function SiteFooter() {
  return (
    <footer>
      <div className="pc-wrap">
        <span style={{ fontFamily: "var(--serif)", fontSize: 24 }}>Paintocraft</span>
        <nav aria-label="Pages">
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
