import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChapterTints, Reveal } from "@/components/Motion";
import { colourOf, tint } from "@/lib/colours";
import { SERVICES_CONTACT, SERVICES_INTRO, SERVICE_DETAILS } from "@/lib/services";
import { waLink } from "@/lib/site";
import { IconWhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Interior painting, exterior painting, designer walls, waterproofing and false ceiling & POP in Pune. 30+ years of paint industry expertise and an exact quotation in Excel.",
  alternates: { canonical: "/services" },
};

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function ServicesPage() {
  return (
    <>
      <section className="wrap pb-12 pt-14 md:pb-16 md:pt-24">
        <Reveal>
          <p className="label">What we do</p>
          <h1 className="h-xl mt-5 max-w-[18ch]">Everything your walls and <em>ceilings need</em></h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{SERVICES_INTRO}</p>
        </Reveal>
      </section>

      <ChapterTints>
        {SERVICE_DETAILS.map((s, i) => {
          const c = colourOf(s.file);
          const flip = i % 2 === 1;
          const small = "small" in s ? s.small : undefined;
          const extra = "extra" in s ? s.extra : undefined;
          const secondary = "secondary" in s ? s.secondary : undefined;
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-h`}
              data-tint={tint(c)}
              className={`chapter border-t border-line py-14 md:py-24 ${i % 2 === 0 ? "bg-stone" : ""}`}
              style={{ ["--tint" as string]: tint(c) }}
            >
              <div className="wrap grid gap-10 md:grid-cols-12 md:gap-14">
                <Reveal className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                  <p className="font-serif text-2xl text-terracotta">{num(i)}</p>
                  <h2 id={`${s.id}-h`} className="h-lg mt-3"><span data-coat>{s.title}</span></h2>
                  {s.paragraphs.map((p) => (
                    <p key={p} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{p}</p>
                  ))}
                  {extra && "points" in extra && (
                    <div className="mt-10 max-w-xl">
                      <h3 className="text-3xl md:text-4xl">{extra.heading}</h3>
                      <p className="mt-2 text-muted">{extra.subheading}</p>
                      <ul className="mt-6">
                        {extra.points.map((pt) => (
                          <li key={pt} className="border-t border-ink/30 py-4 leading-relaxed">{pt}</li>
                        ))}
                      </ul>
                      <blockquote className="mt-6 border-t border-ink pt-6 font-serif text-2xl italic leading-snug md:text-3xl">
                        &ldquo;{extra.quote}&rdquo;
                      </blockquote>
                    </div>
                  )}
                  {extra && "text" in extra && (
                    <div className="mt-10 max-w-xl border-t border-ink/30 pt-6">
                      <h3 className="text-3xl md:text-4xl">{extra.heading}</h3>
                      <p className="mt-4 leading-relaxed text-muted">{extra.text}</p>
                    </div>
                  )}
                  {secondary && (
                    <div data-clip className="relative mt-8 aspect-[16/9] max-w-xl overflow-hidden rounded-[2px] bg-line">
                      <Image src={`/images/${secondary.file}`} alt={secondary.alt} fill sizes="(min-width: 768px) 580px, 100vw" className="object-cover" />
                    </div>
                  )}
                </Reveal>
                <Reveal className={`md:col-span-5 ${flip ? "md:order-1" : ""}`} delay={140}>
                  <div className="md:sticky md:top-28">
                    {small ? (
                      <div className="flex aspect-[4/3] items-center justify-center rounded-[2px] bg-white">
                        <Image src={`/images/${s.file}`} alt={s.alt} width={small} height={small} className="h-auto" style={{ width: small, maxWidth: "100%" }} />
                      </div>
                    ) : (
                      <div data-clip className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-line">
                        <Image src={`/images/${s.file}`} alt={s.alt} fill sizes="(min-width: 768px) 440px, 100vw" className="object-cover" />
                      </div>
                    )}
                    <div className="mt-4 flex items-center gap-4 bg-white p-4 shadow-[0_18px_50px_-18px_rgba(20,20,20,0.28)]">
                      <span className="h-12 w-12 shrink-0 rounded-[2px]" style={{ background: c }} role="img" aria-label={`Colour swatch ${c}`} />
                      <div>
                        <p className="label">{s.title}</p>
                        <p className="mt-1 font-mono text-sm tracking-wider text-label">{c}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </ChapterTints>

      <section className="section border-t border-line" aria-labelledby="cta-h">
        <div className="wrap grid items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <p className="label">Book a visit</p>
            <h2 id="cta-h" className="h-lg mt-4"><span data-coat>Book your <em>free site visit</em></span></h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted">{SERVICES_CONTACT}</p>
          </Reveal>
          <Reveal className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:justify-end" delay={120}>
            <Link href="/contact" className="btn btn-primary">Book a free site visit</Link>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <IconWhatsApp className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
