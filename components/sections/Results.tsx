"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { CaseStudy } from "@/lib/defaultContent";

function BarChart({
  bars,
  label,
}: {
  bars: { label: string; value: number }[];
  label: string;
}) {
  return (
    <div>
      <div className="flex h-40 items-end gap-2">
        {bars.map((bar, i) => (
          <div key={bar.label} className="flex h-full flex-1 flex-col justify-end gap-2">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${bar.value}%` }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-t-md bg-gradient-to-t from-orange to-orange-300"
            />
            <span className="text-center text-[10px] font-medium text-navy/50">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-navy/50">{label}</p>
    </div>
  );
}

function LineChart({
  bars,
  label,
}: {
  bars: { label: string; value: number }[];
  label: string;
}) {
  // Map data points onto a 300x130 grid, leaving 10px padding at the top.
  const w = 300;
  const h = 140;
  const stepX = w / (bars.length - 1);
  const points = bars.map((b, i) => ({
    x: i * stepX,
    y: h - (b.value / 100) * (h - 10),
  }));
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${path} L${w},${h} L0,${h} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h + 20}`} className="h-40 w-full" aria-hidden="true">
        <motion.path
          d={areaPath}
          fill="url(#resultsAreaFill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        />
        <motion.path
          d={path}
          fill="none"
          stroke="#F7941D"
          strokeWidth={3}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={4}
            fill="#1B2A4A"
            stroke="#fff"
            strokeWidth={2}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4 + i * 0.2 }}
          />
        ))}
        {bars.map((b, i) => (
          <text
            key={b.label}
            x={points[i].x}
            y={h + 16}
            textAnchor={i === 0 ? "start" : i === bars.length - 1 ? "end" : "middle"}
            className="fill-navy/50 text-[10px] font-medium"
          >
            {b.label}
          </text>
        ))}
        <defs>
          <linearGradient id="resultsAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7941D" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F7941D" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <p className="mt-3 text-xs text-navy/50">{label}</p>
    </div>
  );
}

export default function Results({ caseStudies }: { caseStudies: CaseStudy[] }) {
  return (
    <section id="results" className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Client Results"
          title="Numbers clients actually felt"
          description="Real campaign outcomes, measured in sales and inquiries, not impressions alone."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <Reveal key={study.client} delay={i * 0.12}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-premium">
                <span className="text-xs font-semibold uppercase tracking-wide text-orange">
                  {study.campaign}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-navy">{study.client}</h3>

                <p className="mt-4 font-display text-4xl font-bold text-navy">
                  {study.headline}
                </p>
                <p className="text-sm text-navy/60">{study.headlineLabel}</p>

                <div className="mt-6">
                  {study.chartType === "line" ? (
                    <LineChart bars={study.bars} label={study.chartLabel} />
                  ) : (
                    <BarChart bars={study.bars} label={study.chartLabel} />
                  )}
                </div>

                <ul className="mt-6 space-y-2 border-t border-navy/10 pt-5">
                  {study.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-navy/70">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
