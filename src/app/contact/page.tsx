import type { Metadata } from "next";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import { Reveal } from "@/components/Motion";
import { IconPhone, IconPin, IconWhatsApp } from "@/components/Icons";
import { SERVICES_CONTACT } from "@/lib/services";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free site visit with Paintocraft in Pune. Call or message us on WhatsApp at +91 91589 00012, or send your details and we will reply on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="wrap pb-20 pt-14 md:pb-28 md:pt-24" aria-labelledby="contact-h">
      <Reveal>
        <p className="label">Book a visit</p>
        <h1 id="contact-h" className="h-xl mt-5 max-w-[18ch]">Book your <em>free site visit</em></h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Tell us about your home. We will message you on WhatsApp to fix a time for the visit and the exact estimate.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <ul className="border-t border-ink/70">
            <li className="flex items-center gap-4 border-b border-line py-5">
              <IconPhone className="h-5 w-5 shrink-0" />
              <div>
                <p className="label">Phone</p>
                <a href={`tel:${SITE.phoneTel}`} className="mt-1 block font-serif text-3xl leading-none">{SITE.phoneDisplay}</a>
              </div>
            </li>
            <li className="flex items-center gap-4 border-b border-line py-5">
              <IconWhatsApp className="h-5 w-5 shrink-0" />
              <div>
                <p className="label">WhatsApp</p>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-1 block font-serif text-3xl leading-none underline decoration-1 underline-offset-4">Chat on WhatsApp</a>
              </div>
            </li>
            <li className="flex items-center gap-4 border-b border-line py-5">
              <IconPin className="h-5 w-5 shrink-0" />
              <div>
                <p className="label">Service area</p>
                <p className="mt-1 font-serif text-3xl leading-none">Pune</p>
              </div>
            </li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full sm:w-auto">
            <IconWhatsApp className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <p className="mt-8 max-w-md leading-relaxed text-muted">{SERVICES_CONTACT}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SITE.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-muted">{s.label}</a></li>
            ))}
          </ul>
          <div data-clip className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2px] bg-line">
            <Image src="/images/stock/booking-couple-relaxing-at-home.webp" alt="A couple relaxing at home while a wall is being painted" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[50%_60%]" />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
