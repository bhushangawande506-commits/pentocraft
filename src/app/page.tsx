import Image from "next/image";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import { FEATURED, PROCESS, SERVICES, SITE, waLink } from "@/lib/site";
import { IconArrow, IconBrush, IconCalc, IconPalette, IconPhone, IconWhatsApp, IconWind } from "@/components/Icons";

const Label = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-orange-400" : "text-accent"}`}>{children}</p>
);

const btnSolid = "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-semibold text-white hover:bg-accent-dark";
const btnOutline = "inline-flex items-center justify-center gap-2 rounded-lg border border-ink px-6 py-3.5 font-semibold text-ink hover:bg-ink hover:text-white";

const TRUST = [
  { icon: IconBrush, text: "Asian Paints & Dulux experience" },
  { icon: IconCalc, text: "Exact quotation in Excel" },
  { icon: IconWind, text: "Less dust and mess, with our mechanized process" },
  { icon: IconPalette, text: "Expert colour advice" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div>
          <Label>House painting &amp; home improvement · Pune</Label>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">The home of your dreams, painted right.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            We manage your budget, measurements and process with precise tools, so your painting is swift, clean and hassle-free.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className={btnSolid}>Book a free site visit</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={btnOutline}>
              <IconWhatsApp className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-soft">
            <Image
              src="/images/project-designer-wall-belcastel-keshavnagar.jpg"
              alt="Blue designer stencil wall painted by Paintocraft in Keshavnagar, Pune"
              fill
              priority
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 rounded-xl border border-line bg-white px-5 py-4 shadow-lg sm:-left-5">
            <p className="font-display text-3xl font-bold text-ink">30+</p>
            <p className="text-sm text-muted">years in the paint industry</p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-ink text-white" aria-label="Why choose us">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-orange-400" />
              <span className="text-sm font-medium leading-snug">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="services" className="bg-soft">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Label>What we do</Label>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Everything your walls and ceilings need</h2>
          <p className="mt-4 max-w-2xl text-muted">
            From interiors and exteriors to designer wall finishes, we cover all your house painting needs from start to finish. Your vision, our expertise.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
                <p className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
            <li className="flex items-center rounded-2xl bg-ink p-6 text-white">
              <Link href="/services" className="inline-flex items-center gap-2 font-semibold hover:underline">
                See all services <IconArrow className="h-5 w-5" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label>Recent work</Label>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Our recent projects in Pune</h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
            See more projects <IconArrow className="h-5 w-5" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((p) => (
            <li key={p.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-soft">
                <Image src={p.src} alt={`${p.title}, ${p.area}`} fill sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-muted">{p.area}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section id="process" className="bg-soft">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Label>How we work</Label>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">A clear 6-step process, from visit to handover</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-5">
                <p className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About teaser */}
      <section id="about" className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/exterior-painter-on-site.jpg" alt="A Paintocraft painter at work on a house exterior" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
          </div>
          <div>
            <Label dark>About us</Label>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">30+ years of paint industry expertise</h2>
            <p lang="hi" className="mt-4 text-xl font-semibold text-orange-300">अपने घर को सजाने का समय आ गया है!</p>
            <p className="mt-4 leading-relaxed text-white/80">
              With collaborations with industry leaders such as Asian Paints and Dulux (AkzoNobel), we simplify your painting journey. We manage budget, measurements and process with modern tools and give you a precise estimate in Excel. Our mechanized process keeps painting swift and hassle-free.
            </p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-ink hover:bg-soft">
              Read our story <IconArrow className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Label>Client reviews</Label>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What our clients have to say about us</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="rounded-2xl border border-dashed border-line bg-soft p-6">
              <p className="font-semibold">[CLIENT REVIEW]</p>
              <p className="mt-2 text-sm text-muted">Placeholder. A real review from a Paintocraft client will go here.</p>
              <p className="mt-4 text-sm font-medium text-muted">[CLIENT NAME], [AREA]</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Booking */}
      <section id="book" className="bg-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Label>Book a visit</Label>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Book your free site visit</h2>
            <p className="mt-4 text-muted">
              Tell us about your home. We will message you on WhatsApp to fix a time for the visit and the exact estimate.
            </p>
            <a href={`tel:${SITE.phoneTel}`} className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-accent">
              <IconPhone className="h-5 w-5" /> {SITE.phoneDisplay}
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 lg:col-span-3">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
