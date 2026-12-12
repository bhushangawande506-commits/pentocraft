import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import { IconBrush, IconCalc, IconPalette, IconPhone, IconWhatsApp, IconWind } from "@/components/Icons";
import { colourOf } from "@/lib/colours";
import { MORE_WORK, SITE, TRUST_POINTS, waLink } from "@/lib/site";
import { ClipReveal, CoatHeading } from "./motion";

/* Content carried over from the previous Home page, in the prototype's style. */

const TRUST_ICONS = [IconBrush, IconCalc, IconWind, IconPalette];

export function TrustStrip() {
  return (
    <section aria-label="Why choose us" className="trust">
      <ul className="pc-wrap">
        {TRUST_POINTS.map((text, i) => {
          const Icon = TRUST_ICONS[i];
          return <li key={text}><Icon className="h-6 w-6 shrink-0" /><span>{text}</span></li>;
        })}
      </ul>
    </section>
  );
}

export function InteriorDesigns() {
  return (
    <section className="pc-wrap gal" aria-labelledby="more-h">
      <p className="eyebrow">Our interior painting projects</p>
      <CoatHeading id="more-h">Interior designs <em>by Paintocraft</em></CoatHeading>
      <ul>
        {MORE_WORK.map((p) => (
          <li key={p.file}>
            <ClipReveal className="ph">
              <Image src={`/images/${p.file}`} alt={p.alt} fill sizes="(min-width: 1240px) 370px, (min-width: 760px) 30vw, 90vw" />
            </ClipReveal>
            <div className="meta">
              <i style={{ background: colourOf(p.file) }} aria-hidden="true" />
              <span>{p.label}</span>
              <code>{colourOf(p.file)}</code>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="pc-wrap rvw" id="reviews" aria-labelledby="reviews-h">
      <p className="eyebrow">Client reviews</p>
      <CoatHeading id="reviews-h">What our clients have <em>to say about us</em></CoatHeading>
      <ul>
        {[1, 2, 3].map((n) => (
          <li key={n}>
            <b>[CLIENT REVIEW]</b>
            <p>Placeholder. A real review from a Paintocraft client will go here.</p>
            <span>[CLIENT NAME], [AREA]</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Booking() {
  return (
    <section className="pc-wrap bk" id="book" aria-labelledby="book-h">
      <div>
        <p className="eyebrow">Book a visit</p>
        <CoatHeading id="book-h" primer="#DCD3C4">Book your <em>free site visit</em></CoatHeading>
        <p className="intro">Tell us about your home. We will message you on WhatsApp to fix a time for the visit and the exact estimate.</p>
        <ClipReveal className="ph">
          <Image src="/images/stock/booking-couple-relaxing-at-home.webp" alt="A couple relaxing at home while a wall is being painted" fill sizes="(min-width: 900px) 540px, 90vw" style={{ objectPosition: "50% 60%" }} />
        </ClipReveal>
        <ul>
          <li><a href={`tel:${SITE.phoneTel}`}><IconPhone className="h-4 w-4" /> {SITE.phoneDisplay}</a></li>
          <li><a href={waLink()} target="_blank" rel="noopener noreferrer"><IconWhatsApp className="h-4 w-4" /> Chat on WhatsApp</a></li>
          <li>Service area: Pune</li>
        </ul>
      </div>
      <div className="form"><BookingForm /></div>
    </section>
  );
}
