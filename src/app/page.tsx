import Image from "next/image";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import HeroSlideshow from "@/components/HeroSlideshow";
import { ChapterTints, Reveal } from "@/components/Motion";
import { colourOf, tint } from "@/lib/colours";
import { FEATURED, MORE_WORK, PROCESS, SERVICES, SITE, TRUST_POINTS, waLink } from "@/lib/site";
import { IconArrow, IconBrush, IconCalc, IconPalette, IconPhone, IconWhatsApp, IconWind } from "@/components/Icons";

const TRUST_ICONS = [IconBrush, IconCalc, IconWind, IconPalette];

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      {/* 2. Hero */}
      <section
        id="hero"
        className="wrap pb-10 pt-12 md:pb-16 md:pt-20 max-md:relative max-md:isolate max-md:flex max-md:h-[max(100svh,640px)] max-md:flex-col max-md:justify-end max-md:overflow-hidden max-md:!pb-0 max-md:!pt-0"
      >
        <Reveal className="relative z-10">
          <div className="max-md:flex max-md:items-start max-md:justify-between max-md:gap-4 md:block">
            <p className="label max-md:!text-xs max-md:!text-[#E8E4DC]">House painting &amp; home improvement · Pune</p>
            <p className="shrink-0 text-right leading-none md:hidden">
              <span className="block font-serif text-[22px] text-paper">30+</span>
              <span className="mt-1 block max-w-[8.5rem] text-[11px] leading-tight text-[#E8E4DC]">years in the paint industry</span>
            </p>
          </div>
          <h1 className="h-xl mt-5 max-w-[15ch] md:max-w-[20ch] max-md:!text-[50px] max-md:!text-paper">
            The home of your dreams, <em>painted right.</em>
          </h1>
        </Reveal>
        <Reveal className="relative z-10 mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between max-md:mb-16 max-md:mt-4 max-md:gap-5" delay={120}>
          <p className="max-w-lg text-lg leading-relaxed text-muted max-md:!text-[15px] max-md:!text-[#E8E4DC]">
            We manage your budget, measurements and process with precise tools, so your painting is swift, clean and hassle-free.
          </p>
          <div className="flex flex-row gap-3">
            <Link href="/contact" className="btn btn-primary max-md:h-[52px] max-md:flex-1 max-md:!border-paper max-md:!bg-paper max-md:!py-0 max-md:!text-ink">Book a free site visit</Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="btn btn-outline max-md:size-[52px] max-md:shrink-0 max-md:!border-paper max-md:!p-0 max-md:!text-paper max-md:hover:!bg-transparent"
            >
              <IconWhatsApp className="h-5 w-5 max-md:h-6 max-md:w-6" /> <span className="max-md:sr-only">Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
        <Reveal className="relative mt-10 md:mt-14 max-md:absolute max-md:inset-0 max-md:mt-0 max-md:![transform:none] max-md:!opacity-100 max-md:![transition:none]" delay={200}>
          <HeroSlideshow
            frameClass="aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] max-md:!absolute max-md:inset-0 max-md:!aspect-auto"
            slides={[
              { src: "/images/stock/process-painter-rolling-blue-wall.webp", alt: "A painter rolling blue paint onto a wall", position: "object-[50%_45%]" },
              { src: "/images/stock/about-colourful-brushes-and-paint.webp", alt: "Close-up of paint brushes in colourful paint", position: "object-[50%_50%]" },
              { src: `/images/${FEATURED[0].file}`, alt: FEATURED[0].alt, position: "object-[50%_50%]", caption: { title: FEATURED[0].title, area: FEATURED[0].area } },
            ]}
          />
          <div className="absolute bottom-0 left-0 bg-paper px-6 py-5 max-md:hidden">
            <p className="font-serif text-5xl leading-none">30+</p>
            <p className="mt-1 text-sm text-muted">years in the paint industry</p>
          </div>
        </Reveal>
      </section>

      {/* Trust strip */}
      <section aria-label="Why choose us" className="border-y border-line">
        <ul className="wrap grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((text, i) => {
            const Icon = TRUST_ICONS[i];
            return (
            <li key={text} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0" />
              <span className="text-sm font-medium leading-snug">{text}</span>
            </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Colour chapters (featured projects) */}
      <section id="projects" aria-labelledby="projects-h">
        <div className="wrap flex flex-wrap items-end justify-between gap-4 pb-10 pt-16 md:pb-14 md:pt-24">
          <Reveal>
            <p className="label">Recent work</p>
            <h2 id="projects-h" className="h-lg mt-4">Our recent <em>projects</em> in Pune</h2>
          </Reveal>
          <Link href="/projects" className="inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium">
            See more projects <IconArrow className="h-4 w-4" />
          </Link>
        </div>
        <ChapterTints>
          {FEATURED.map((p, i) => {
            const c = colourOf(p.file);
            const flip = i % 2 === 1;
            return (
              <article key={p.file} data-tint={tint(c)} className="chapter py-12 md:py-20" style={{ ["--tint" as string]: tint(c) }}>
                <div className="wrap grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <Reveal className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-line">
                      <Image src={`/images/${p.file}`} alt={p.alt} fill sizes="(min-width: 768px) 700px, 100vw" className="object-cover" />
                    </div>
                  </Reveal>
                  <Reveal className={`md:col-span-5 ${flip ? "md:order-1" : ""}`} delay={150}>
                    <div className="bg-white p-5 shadow-[0_18px_50px_-18px_rgba(20,20,20,0.28)] sm:p-6">
                      <div className="h-32 rounded-[2px] md:h-44" style={{ background: c }} role="img" aria-label={`Colour swatch ${c}`} />
                      <p className="label mt-5">{p.label}</p>
                      <h3 className="mt-2 text-3xl leading-tight md:text-4xl">{p.title}</h3>
                      <p className="mt-1 text-muted">{p.area}</p>
                      <p className="mt-4 border-t border-line pt-3 font-mono text-sm tracking-wider text-label">{c}</p>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </ChapterTints>
      </section>

      {/* 4. More work */}
      <section className="section" aria-labelledby="more-h">
        <div className="wrap">
          <Reveal>
            <p className="label">Our interior painting projects</p>
            <h2 id="more-h" className="h-lg mt-4">Interior designs <em>by Paintocraft</em></h2>
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
            {MORE_WORK.map((p, i) => (
              <li key={p.file}>
                <Reveal delay={i * 100}>
                  <div className="relative aspect-square overflow-hidden rounded-[2px] bg-line">
                    <Image src={`/images/${p.file}`} alt={p.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-5 w-5 shrink-0 rounded-[2px]" style={{ background: colourOf(p.file) }} aria-hidden />
                    <p className="text-sm font-medium">{p.label}</p>
                    <p className="ml-auto font-mono text-xs tracking-wider text-label">{colourOf(p.file)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Services */}
      <section id="services" className="section border-t border-line" aria-labelledby="services-h">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="label">What we do</p>
            <h2 id="services-h" className="h-lg mt-4">Everything your walls and <em>ceilings need</em></h2>
            <p className="mt-5 max-w-md text-muted">
              From interiors and exteriors to designer wall finishes, we cover all your house painting needs from start to finish. Your vision, our expertise.
            </p>
            <Link href="/services" className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium">
              See all services <IconArrow className="h-4 w-4" />
            </Link>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2px] bg-line lg:aspect-[4/5]">
              <Image src="/images/stock/services-painter-pouring-paint.webp" alt="A painter pouring paint into a tray" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[55%_50%]" />
            </div>
          </Reveal>
          <ol className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="border-t border-ink/70 py-7 first:border-t-0 first:pt-0 md:py-9 lg:first:pt-2">
                <Reveal className="grid gap-3 md:grid-cols-[56px_1fr] md:gap-6">
                  <p className="font-serif text-2xl text-label">{num(i)}</p>
                  <div>
                    <h3 className="text-3xl leading-tight md:text-4xl">{s.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Process */}
      <section id="process" className="on-dark section bg-ink text-paper" aria-labelledby="process-h">
        <div className="wrap">
          <Reveal>
            <p className="label">How we work</p>
            <h2 id="process-h" className="h-lg mt-4 max-w-3xl">A clear 6-step process, <em>from visit to handover</em></h2>
          </Reveal>
          <Reveal className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[2px] md:mt-14 md:aspect-[21/9]" delay={100}>
            <Image src="/images/stock/hero-couple-colour-fan.webp" alt="A couple comparing paint colour fans against a wall" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_30%]" />
          </Reveal>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 xl:grid-cols-6">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="border-t border-paper/40 pt-5">
                <Reveal delay={(i % 3) * 80}>
                  <p className="font-serif text-4xl leading-none">{num(i)}</p>
                  <h3 className="mt-4 font-sans text-base font-semibold leading-snug" style={{ fontFamily: "var(--font-sans)" }}>{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About teaser */}
      <section id="about" className="section" aria-labelledby="about-h">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-line">
              <Image src="/images/exterior-painter-on-site.jpg" alt="A Paintocraft painter at work on a house exterior" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="label">About us</p>
            <h2 id="about-h" className="h-lg mt-4">30+ years of <em>paint industry expertise</em></h2>
            <p lang="hi" className="mt-5 font-serif text-3xl leading-snug">अपने घर को सजाने का समय आ गया है!</p>
            <p className="mt-5 max-w-lg leading-relaxed text-muted">
              With collaborations with industry leaders such as Asian Paints and Dulux (AkzoNobel), we simplify your painting journey. We manage budget, measurements and process with modern tools and give you a precise estimate in Excel. Our mechanised process keeps painting swift and hassle-free.
            </p>
            <Link href="/about" className="btn btn-outline mt-7">Read our story <IconArrow className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="section border-t border-line" aria-labelledby="reviews-h">
        <div className="wrap">
          <Reveal>
            <p className="label">Client reviews</p>
            <h2 id="reviews-h" className="h-lg mt-4 max-w-3xl">What our clients have <em>to say about us</em></h2>
          </Reveal>
          <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <li key={n} className="border-t border-ink/70 pt-5">
                <p className="font-serif text-3xl">[CLIENT REVIEW]</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">Placeholder. A real review from a Paintocraft client will go here.</p>
                <p className="mt-5 text-sm font-medium text-label">[CLIENT NAME], [AREA]</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Booking */}
      <section id="book" className="section border-t border-line" aria-labelledby="book-h">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="label">Book a visit</p>
            <h2 id="book-h" className="h-lg mt-4">Book your <em>free site visit</em></h2>
            <p className="mt-5 max-w-md text-muted">
              Tell us about your home. We will message you on WhatsApp to fix a time for the visit and the exact estimate.
            </p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[2px] bg-line">
              <Image src="/images/stock/booking-couple-relaxing-at-home.webp" alt="A couple relaxing at home while a wall is being painted" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[50%_60%]" />
            </div>
            <ul className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <li>
                <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-2 font-medium"><IconPhone className="h-4 w-4" /> {SITE.phoneDisplay}</a>
              </li>
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium"><IconWhatsApp className="h-4 w-4" /> Chat on WhatsApp</a>
              </li>
              <li className="text-muted">Service area: Pune</li>
            </ul>
          </Reveal>
          <Reveal delay={120} className="lg:pt-24">
            <BookingForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
