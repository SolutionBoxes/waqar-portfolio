"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { SkillGroup } from "@/lib/defaultContent";

export default function Skills({ skillGroups }: { skillGroups: SkillGroup[] }) {
  return (
    <section id="skills" className="bg-white py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Tools and disciplines I work in daily"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border border-navy/5 bg-offwhite p-8 shadow-premium">
                <h3 className="text-base font-semibold uppercase tracking-wide text-orange">
                  {group.category}
                </h3>
                <div className="mt-6 space-y-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-navy">{skill.name}</span>
                        <span className="text-navy/50">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-navy/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-orange-300 to-orange"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
