"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Certification } from "@/lib/defaultContent";

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  return (
    <section id="certifications" className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Certifications & Education"
          title="Credentials behind the results"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 4) * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`h-full rounded-2xl p-6 shadow-premium ${
                  cert.featured
                    ? "border-2 border-orange bg-orange/5"
                    : "border border-navy/5 bg-white"
                }`}
              >
                {cert.featured ? (
                  <span className="mb-3 inline-flex items-center rounded-full bg-orange px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                    Featured
                  </span>
                ) : null}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-5 w-5">
                    <path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM8.5 13 7 21l5-2.5L17 21l-1.5-8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-4 text-sm font-semibold leading-snug text-navy">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-navy/60">{cert.issuer}</p>
                {cert.year ? <p className="mt-1 text-xs text-navy/40">{cert.year}</p> : null}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
