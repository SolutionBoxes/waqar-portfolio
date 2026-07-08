"use client";

import { FormEvent, useState } from "react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";
import type { SiteConfig, Social } from "@/lib/defaultContent";

export default function Contact({
  siteConfig,
  socials,
  projectTypes,
}: {
  siteConfig: SiteConfig;
  socials: Social[];
  projectTypes: string[];
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="bg-navy py-24 md:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal direction="left">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">
                Contact
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl text-balance">
                Let&apos;s Grow Your Brand Together
              </h2>
              <p className="mt-6 max-w-md text-base text-white/70">
                Tell me a bit about your project and I will get back to you within one
                business day.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-white/80 hover:text-orange transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-5 w-5" aria-hidden="true">
                      <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {siteConfig.email}
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-white/80 hover:text-orange transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-5 w-5" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {siteConfig.phone}
                </a>
                <a
                  href={siteConfig.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-white/80 hover:text-orange transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-5 w-5" aria-hidden="true">
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.2 4-5.5 4-9s-1.5-6.8-4-9c-2.5 2.2-4 5.5-4 9s1.5 6.8 4 9ZM3.5 9h17M3.5 15h17" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  solutionboxes.com
                </a>

                <div className="flex gap-3 pt-4">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:bg-orange hover:text-white hover:scale-110"
                    >
                      <SocialIcon name={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-8 shadow-premium-lg sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-navy/15 px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange"
                    placeholder="Your name"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-navy/15 px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange"
                    placeholder="you@company.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-navy">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange"
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full resize-none rounded-lg border border-navy/15 px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange"
                    placeholder="Tell me about your project"
                  />
                </div>
              </div>

              {status === "error" && (
                <p className="mt-4 text-sm text-red-600">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting" || status === "sent"}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-70"
              >
                {(status === "idle" || status === "error") && "Send Message"}
                {status === "submitting" && "Sending..."}
                {status === "sent" && "Message Sent ✓"}
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
