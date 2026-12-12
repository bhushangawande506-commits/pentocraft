import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { Eyebrow, Lead } from "@/components/Typography";
import { ABOUT, PROCESS, TRUST_POINTS, waLink } from "@/lib/site";
import { IconWhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: { absolute: "About Paintocraft | 30+ years in paint" },
  description:
    "Experience with Asian Paints and Dulux, precise estimates and a clean, mechanised process.",
  alternates: { canonical: "/about" },
};

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function AboutPage() {
  return (
    <>
      {/* Story */}
      <section className="wrap pb-12 pt-14 md:pb-20 md:pt-24">
        <Reveal>
          <Eyebrow>About us</Eyebrow>
          <h1 className="ty-h2 mt-[14px]">30+ years of paint, <em>one</em> simple promise</h1>
          <Lead className="mt-5">{ABOUT.lead}</Lead>
          <p lang="hi" className="ty-lead mt-5 text-ink">{ABOUT.hindi}</p>
        </Reveal>
        <div className="mt-11 grid items-start gap-10 md:mt-14 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-7">
            <p className="ty-body">{ABOUT.body}</p>
            <p className="ty-lead mt-6 text-ink">{ABOUT.closing}</p>
          </Reveal>
          <Reveal className="md:col-span-5" delay={140}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-line">
              <div data-clip className="absolute inset-0 overflow-hidden">
                <Image src="/images/stock/about-painter-roller-yellow-wall.webp" alt="A smiling painter holding a paint roller in front of a yellow wall" fill priority sizes="(min-width: 768px) 440px, 100vw" className="object-cover object-[30%_50%]" />
              </div>
              <div className="absolute bottom-0 left-0 bg-paper px-6 py-5">
                <p className="ty-num" data-count="30">30+</p>
                <p className="ty-small mt-1">years in the paint industry</p>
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
                  <p className="ty-num">{num(i)}</p>
                  <p className="ty-h3 mt-3">{t}</p>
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
            <Eyebrow>How we work</Eyebrow>
            <h2 id="process-h" className="ty-h2 mt-[14px] text-white"><span data-coat>Six careful steps, from first visit to <em>final coat</em></span></h2>
            <Lead className="mt-5">A clear, methodical process means fewer surprises and a finish that lasts.</Lead>
          </Reveal>
          <ol data-paintline className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 xl:grid-cols-6">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="border-t border-paper/40 pt-5">
                <Reveal delay={(i % 3) * 80}>
                  <p className="step-num ty-num">{num(i)}</p>
                  <h3 className="ty-h3 mt-4 text-white xl:!text-[19px]">{s.title}</h3>
                  <p className="ty-body mt-2">{s.text}</p>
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
            <Eyebrow>Book a visit</Eyebrow>
            <h2 id="cta-h" className="ty-h2 mt-[14px]"><span data-coat>Book your <em>free</em> site visit</span></h2>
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
