import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { ABOUT, PROCESS, TRUST_POINTS, waLink } from "@/lib/site";
import { IconWhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Paintocraft brings 30+ years of paint industry expertise, with Asian Paints and Dulux experience, to house painting and home improvement in Pune.",
  alternates: { canonical: "/about" },
};

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function AboutPage() {
  return (
    <>
      {/* Story */}
      <section className="wrap pb-12 pt-14 md:pb-20 md:pt-24">
        <Reveal>
          <p className="label">About us</p>
          <h1 className="h-xl mt-5 max-w-[16ch]">{ABOUT.heading[0]}<em>{ABOUT.heading[1]}</em></h1>
          <p lang="hi" className="mt-8 font-serif text-3xl leading-snug md:text-4xl">{ABOUT.hindi}</p>
        </Reveal>
        <div className="mt-12 grid items-start gap-10 md:mt-16 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-7">
            <p className="font-serif text-3xl leading-tight md:text-4xl">{ABOUT.paragraphs[0]}</p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{ABOUT.paragraphs[1]}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{ABOUT.paragraphs[2]}</p>
          </Reveal>
          <Reveal className="md:col-span-5" delay={140}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-line">
              <div data-clip className="absolute inset-0 overflow-hidden">
                <Image src="/images/stock/about-painter-roller-yellow-wall.webp" alt="A smiling painter holding a paint roller in front of a yellow wall" fill priority sizes="(min-width: 768px) 440px, 100vw" className="object-cover object-[30%_50%]" />
              </div>
              <div className="absolute bottom-0 left-0 bg-paper px-6 py-5">
                <p className="font-serif text-5xl leading-none text-terracotta" data-count="30">30+</p>
                <p className="mt-1 text-sm text-muted">years in the paint industry</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Photo band */}
      <section className="wrap" aria-label="Photo">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-line md:aspect-[21/9]">
          <div data-clip className="absolute inset-0 overflow-hidden">
            <Image data-par=".06" src="/images/stock/about-colourful-brushes-and-paint.webp" alt="Close-up of paint brushes in colourful paint" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_50%]" />
          </div>
        </Reveal>
      </section>

      {/* Why us */}
      <section className="section bg-stone" aria-label="Why choose us">
        <div className="wrap">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map((t, i) => (
              <li key={t} className="border-t border-ink/70 pt-5">
                <Reveal delay={i * 80}>
                  <p className="font-serif text-2xl text-terracotta">{num(i)}</p>
                  <p className="mt-3 font-serif text-2xl leading-snug md:text-3xl">{t}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section id="process" className="on-dark section bg-blue text-paper" aria-labelledby="process-h">
        <div className="wrap">
          <Reveal>
            <p className="label">How we work</p>
            <h2 id="process-h" className="h-lg mt-4 max-w-3xl"><span data-coat>A clear 6-step process, <em>from visit to handover</em></span></h2>
          </Reveal>
          <ol data-paintline className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 xl:grid-cols-6">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="border-t border-paper/40 pt-5">
                <Reveal delay={(i % 3) * 80}>
                  <p className="step-num font-serif text-4xl leading-none text-sun">{num(i)}</p>
                  <h3 className="mt-4 text-base font-semibold leading-snug" style={{ fontFamily: "var(--font-sans)" }}>{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="section" aria-labelledby="cta-h">
        <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="label">Book a visit</p>
            <h2 id="cta-h" className="h-lg mt-4"><span data-coat>Book your <em>free site visit</em></span></h2>
          </Reveal>
          <Reveal className="flex flex-col gap-3 sm:flex-row" delay={120}>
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
