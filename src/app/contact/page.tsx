import type { Metadata } from "next";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import { Reveal } from "@/components/Motion";
import { Eyebrow, Lead } from "@/components/Typography";
import { IconPhone, IconPin, IconWhatsApp } from "@/components/Icons";
import { CONTACT_NOTE } from "@/lib/services";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Book a free site visit | Paintocraft" },
  description:
    "Tell us about your home in Pune and get an exact estimate before work begins.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="wrap pb-20 pt-14 md:pb-28 md:pt-24" aria-labelledby="contact-h">
      <Reveal>
        <Eyebrow>Contact</Eyebrow>
        <h1 id="contact-h" className="ty-h2 mt-[14px]">Let&apos;s talk about your home</h1>
        <Lead className="mt-5">
          Book a free site visit and we&apos;ll visit, measure and share an exact estimate. No guesswork, no surprises.
        </Lead>
      </Reveal>

      <div className="mt-11 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <ul className="border-t border-ink/70">
            <li className="flex items-center gap-4 border-b border-line py-5">
              <IconPhone className="h-5 w-5 shrink-0" />
              <div>
                <p className="label">WhatsApp / phone</p>
                <a href={`tel:${SITE.phoneTel}`} className="ty-h3 mt-1 block">{SITE.phoneDisplay}</a>
              </div>
            </li>
            <li className="flex items-center gap-4 border-b border-line py-5">
              <IconWhatsApp className="h-5 w-5 shrink-0" />
              <div>
                <p className="label">WhatsApp</p>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="ty-h3 mt-1 block underline decoration-1 underline-offset-4">Chat on WhatsApp</a>
              </div>
            </li>
            <li className="flex items-center gap-4 border-b border-line py-5">
              <IconPin className="h-5 w-5 shrink-0" />
              <div>
                <p className="label">Service area</p>
                <p className="ty-h3 mt-1">Serving homes across Pune</p>
              </div>
            </li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full sm:w-auto">
            <IconWhatsApp className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <p className="ty-body mt-8 max-w-md">{CONTACT_NOTE}</p>
          <ul className="ty-small mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {SITE.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">{s.label}</a></li>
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
