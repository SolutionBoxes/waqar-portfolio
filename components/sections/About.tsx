import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { SiteConfig, About as AboutContent } from "@/lib/defaultContent";

export default function About({
  siteConfig,
  about,
}: {
  siteConfig: SiteConfig;
  about: AboutContent;
}) {
  return (
    <section id="about" className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="About Me" title="I build brands that rank, and convert." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal direction="left">
            <div className="space-y-5 text-base leading-relaxed text-navy/80 md:text-lg">
              <p>{about.p1}</p>
              <p>{about.p2}</p>
              <p>{about.p3}</p>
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
                <p className="mt-1 text-sm text-navy/60">{about.currentNote}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
