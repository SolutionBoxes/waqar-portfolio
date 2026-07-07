import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="About Me" title="I build brands that rank, and convert." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal direction="left">
            <div className="space-y-5 text-base leading-relaxed text-navy/80 md:text-lg">
              <p>
                I started {siteConfig.company} in 2021 with one goal. Build marketing that
                earns rankings and sales instead of chasing likes. Six years later that
                agency has shipped 1,000+ content projects, 100+ websites and 50+ SEO
                projects for clients across the UAE and beyond.
              </p>
              <p>
                My work sits at the intersection of technical SEO and AI. I structure
                content around entities and topical authority so it ranks in Google, and I
                build it to answer questions directly so AI Overviews and answer engines
                can cite it too. That is the AEO and GEO layer most agencies still ignore.
              </p>
              <p>
                Outside of SEO strategy, I ship the full stack a brand needs to grow.
                WordPress and WooCommerce builds, marketplace listings on Amazon and Noon,
                content and social systems, and the AI automation that ties it all
                together using Claude AI, WhatsApp API and n8n.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-premium">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-orange">
                  Based In
                </h3>
                <p className="mt-2 text-lg font-semibold text-navy">{siteConfig.location}</p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-premium">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-orange">
                  Languages
                </h3>
                <p className="mt-2 text-lg font-semibold text-navy">
                  {siteConfig.languages.join(", ")}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-premium sm:col-span-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-orange">
                  Currently
                </h3>
                <p className="mt-2 text-lg font-semibold text-navy">
                  Founder & CEO, {siteConfig.company}
                </p>
                <p className="mt-1 text-sm text-navy/60">
                  Scaled to 1,000+ content projects, 100+ websites and 50+ SEO projects.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
