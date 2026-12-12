import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { Reveal } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Photos of our painting projects in Pune: interior, exterior, designer walls and ceilings, including work in Keshavnagar, Koregaon Park and Kharadi.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="wrap pb-10 pt-14 md:pb-14 md:pt-24">
        <Reveal>
          <p className="label">Recent work</p>
          <h1 className="h-xl mt-5 max-w-[16ch]">Our recent <em>projects</em> in Pune</h1>
          <p lang="hi" className="mt-8 max-w-3xl font-serif text-3xl leading-snug md:text-4xl">
            अपने घर को सजाने का समय आ गया है! हमारी पेंटिंग और होम डेकोर सेवा से अपने ख्वाबों को हकीकत में बदलें
          </p>
        </Reveal>
      </section>
      <section className="wrap pb-20 md:pb-28" aria-label="Project gallery">
        <Gallery />
      </section>
    </>
  );
}
