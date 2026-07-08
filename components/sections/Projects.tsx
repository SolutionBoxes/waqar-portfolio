"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Project } from "@/lib/defaultContent";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="bg-white py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Sites built to rank and to sell"
          description="A sample of live builds spanning e-commerce, corporate and marketplace projects."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 3) * 0.1}>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-2xl border border-navy/5 shadow-premium transition-shadow hover:shadow-premium-lg"
              >
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-navy to-navy-600">
                  <motion.div
                    className="h-full w-full"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={`${project.name} website screenshot`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="font-display text-3xl font-bold text-white/90">
                          {project.name.split(".")[0]}
                        </span>
                      </div>
                    )}
                  </motion.div>
                  <div className="absolute inset-0 flex items-end bg-navy/0 p-6 opacity-0 transition-all duration-300 group-hover:bg-navy/70 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                      View Site
                      <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>

                <div className="bg-offwhite p-6">
                  <h3 className="text-lg font-semibold text-navy">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-navy/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
