import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ExperienceEntry } from "@/lib/defaultContent";

export default function Experience({ experience }: { experience: ExperienceEntry[] }) {
  return (
    <section id="experience" className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Six years, three roles, one track record"
        />

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-navy/15 md:left-1/2 md:-translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {experience.map((job, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={job.company}
                  className="relative grid gap-6 pl-12 md:grid-cols-2 md:gap-x-16 md:pl-0"
                >
                  <span className="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-orange ring-4 ring-offwhite md:left-1/2" />

                  <Reveal
                    direction={isLeft ? "left" : "right"}
                    className={isLeft ? "md:col-start-1 md:pr-16 md:text-right" : "md:col-start-2 md:pl-16 md:order-2"}
                  >
                    <div className="rounded-2xl bg-white p-6 shadow-premium md:p-8">
                      <span className="text-xs font-semibold uppercase tracking-wide text-orange">
                        {job.period}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-navy">{job.role}</h3>
                      <p className="text-sm font-medium text-navy/60">
                        {job.company} · {job.location}
                      </p>
                      <ul
                        className={`mt-4 space-y-2 text-sm leading-relaxed text-navy/70 ${
                          isLeft ? "md:text-right" : ""
                        }`}
                      >
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  {isLeft ? <div className="hidden md:col-start-2 md:block" /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
