"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Container from "@/components/ui/Container";
import type { SiteConfig } from "@/lib/defaultContent";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero({
  siteConfig,
  trustBadges,
}: {
  siteConfig: SiteConfig;
  trustBadges: string[];
}) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-orange"
          >
            Founder & CEO, {siteConfig.company}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.1] text-navy text-balance sm:text-5xl lg:text-6xl"
          >
            Waqar Ali — <span className="text-gradient-orange animate-gradient-shift">AI-Powered SEO</span>{" "}
            &amp; Digital Marketing Expert
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-navy/70">
            {siteConfig.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-base text-navy/60">
            6+ years turning technical SEO, WordPress builds and e-commerce systems into
            measurable revenue, built around AI driven entity SEO, topical authority and
            AEO/GEO strategy so brands show up in Google and in AI answers.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full border-2 border-navy px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-navy hover:text-white active:scale-95"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105 active:scale-95"
            >
              Book a Free Consultation
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-12 flex flex-wrap gap-3">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full bg-offwhite px-4 py-2 text-xs font-medium text-navy/70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        >
          <span className="absolute inset-0 rounded-full border border-dashed border-orange/40 animate-orbit" />
          <span className="absolute inset-6 rounded-full border border-dashed border-navy/15 animate-orbit-reverse" />
          <span className="absolute -inset-4 rounded-full bg-orange/20 blur-3xl" />

          {siteConfig.heroPhoto ? (
            <Image
              src={siteConfig.heroPhoto}
              alt={`${siteConfig.name}, ${siteConfig.role}`}
              width={288}
              height={288}
              priority
              className="relative h-56 w-56 rounded-full object-cover shadow-premium-lg ring-4 ring-white sm:h-64 sm:w-64 lg:h-72 lg:w-72"
            />
          ) : (
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-600 shadow-premium-lg ring-4 ring-white sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              <span className="font-display text-6xl font-bold text-white">WA</span>
            </div>
          )}

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute -bottom-2 right-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy shadow-premium sm:right-4"
          >
            Based in Dubai, UAE
          </motion.span>
        </motion.div>
      </Container>
    </section>
  );
}
