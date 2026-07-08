"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteContent } from "@/lib/defaultContent";
import {
  AddButton,
  CollectionCard,
  Field,
  ImageUploadField,
  TextArea,
  TextInput,
  Checkbox,
} from "@/components/admin/inputs";

const TABS = [
  "Hero",
  "About",
  "Stats",
  "Services",
  "Experience",
  "Projects",
  "Results",
  "Skills",
  "Certifications",
  "Testimonials",
  "Contact & Social",
] as const;
type Tab = (typeof TABS)[number];

export default function AdminDashboard() {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<Tab>("Hero");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then(setContent);
  }, []);

  async function handleSave() {
    if (!content) return;
    setSaveState("saving");
    setErrorMessage("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save.");
      }
      setSaveState("saved");
      setTimeout(() => setSaveState("idle"), 2000);
    } catch (err) {
      setSaveState("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to save.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-offwhite">
        <p className="text-sm text-navy/60">Loading content...</p>
      </div>
    );
  }

  function update<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
    setContent((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  return (
    <div className="min-h-screen bg-offwhite">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-navy/10 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold text-navy">
            Waqar<span className="text-orange">.</span>
          </span>
          <span className="text-sm text-navy/50">Admin Panel</span>
        </div>
        <div className="flex items-center gap-3">
          {saveState === "error" && <span className="text-sm text-red-600">{errorMessage}</span>}
          {saveState === "saved" && <span className="text-sm text-green-600">Saved ✓</span>}
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-navy/60 hover:text-navy"
          >
            View site ↗
          </a>
          <button
            onClick={handleSave}
            disabled={saveState === "saving"}
            className="rounded-full bg-orange px-5 py-2 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105 active:scale-95 disabled:opacity-70"
          >
            {saveState === "saving" ? "Saving..." : "Save Changes"}
          </button>
          <button onClick={handleLogout} className="text-sm font-medium text-navy/50 hover:text-navy">
            Log Out
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-8 px-6 py-8">
        <nav className="w-48 shrink-0">
          <ul className="space-y-1">
            {TABS.map((t) => (
              <li key={t}>
                <button
                  onClick={() => setTab(t)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    tab === t ? "bg-navy text-white" : "text-navy/70 hover:bg-white"
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex-1 rounded-2xl bg-white p-8 shadow-premium">
          {tab === "Hero" && (
            <div className="space-y-5">
              <ImageUploadField
                label="Headshot photo"
                value={content.siteConfig.heroPhoto}
                onChange={(url) => update("siteConfig", { ...content.siteConfig, heroPhoto: url })}
              />
              <Field label="Tagline">
                <TextArea
                  value={content.siteConfig.tagline}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, tagline: e.target.value })}
                />
              </Field>
              <Field label="Description">
                <TextArea
                  value={content.siteConfig.description}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, description: e.target.value })}
                />
              </Field>
              <Field label="Trust badges (one per line)">
                <TextArea
                  rows={3}
                  value={content.trustBadges.join("\n")}
                  onChange={(e) => update("trustBadges", e.target.value.split("\n"))}
                />
              </Field>
            </div>
          )}

          {tab === "About" && (
            <div className="space-y-5">
              <Field label="Paragraph 1">
                <TextArea
                  rows={4}
                  value={content.about.p1}
                  onChange={(e) => update("about", { ...content.about, p1: e.target.value })}
                />
              </Field>
              <Field label="Paragraph 2">
                <TextArea
                  rows={4}
                  value={content.about.p2}
                  onChange={(e) => update("about", { ...content.about, p2: e.target.value })}
                />
              </Field>
              <Field label="Paragraph 3">
                <TextArea
                  rows={4}
                  value={content.about.p3}
                  onChange={(e) => update("about", { ...content.about, p3: e.target.value })}
                />
              </Field>
              <Field label="Currently note">
                <TextInput
                  value={content.about.currentNote}
                  onChange={(e) => update("about", { ...content.about, currentNote: e.target.value })}
                />
              </Field>
              <Field label="Location">
                <TextInput
                  value={content.siteConfig.location}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, location: e.target.value })}
                />
              </Field>
              <Field label="Languages (comma separated)">
                <TextInput
                  value={content.siteConfig.languages.join(", ")}
                  onChange={(e) =>
                    update("siteConfig", {
                      ...content.siteConfig,
                      languages: e.target.value.split(",").map((s) => s.trim()),
                    })
                  }
                />
              </Field>
            </div>
          )}

          {tab === "Stats" && (
            <div className="space-y-4">
              {content.stats.map((stat, i) => (
                <CollectionCard
                  key={i}
                  title={stat.label || `Stat ${i + 1}`}
                  onRemove={() => update("stats", content.stats.filter((_, idx) => idx !== i))}
                >
                  <Field label="Label">
                    <TextInput
                      value={stat.label}
                      onChange={(e) => {
                        const next = [...content.stats];
                        next[i] = { ...stat, label: e.target.value };
                        update("stats", next);
                      }}
                    />
                  </Field>
                  <div className="grid grid-cols-3 gap-3">
                    <Field label="Value">
                      <TextInput
                        type="number"
                        value={stat.value}
                        onChange={(e) => {
                          const next = [...content.stats];
                          next[i] = { ...stat, value: Number(e.target.value) };
                          update("stats", next);
                        }}
                      />
                    </Field>
                    <Field label="Prefix">
                      <TextInput
                        value={stat.prefix || ""}
                        onChange={(e) => {
                          const next = [...content.stats];
                          next[i] = { ...stat, prefix: e.target.value };
                          update("stats", next);
                        }}
                      />
                    </Field>
                    <Field label="Suffix">
                      <TextInput
                        value={stat.suffix || ""}
                        onChange={(e) => {
                          const next = [...content.stats];
                          next[i] = { ...stat, suffix: e.target.value };
                          update("stats", next);
                        }}
                      />
                    </Field>
                  </div>
                </CollectionCard>
              ))}
              <AddButton
                label="Add Stat"
                onClick={() => update("stats", [...content.stats, { label: "", value: 0, suffix: "" }])}
              />
            </div>
          )}

          {tab === "Services" && (
            <div className="space-y-4">
              {content.services.map((service, i) => (
                <CollectionCard
                  key={i}
                  title={service.title || `Service ${i + 1}`}
                  onRemove={() => update("services", content.services.filter((_, idx) => idx !== i))}
                >
                  <Field label="Title">
                    <TextInput
                      value={service.title}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...service, title: e.target.value };
                        update("services", next);
                      }}
                    />
                  </Field>
                  <Field label="Description">
                    <TextArea
                      value={service.description}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...service, description: e.target.value };
                        update("services", next);
                      }}
                    />
                  </Field>
                  <Field label="Icon">
                    <select
                      value={service.icon}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...service, icon: e.target.value };
                        update("services", next);
                      }}
                      className="w-full rounded-lg border border-navy/15 px-3.5 py-2 text-sm text-navy"
                    >
                      {["search", "code", "shopping-cart", "camera", "workflow", "target"].map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </Field>
                </CollectionCard>
              ))}
              <AddButton
                label="Add Service"
                onClick={() =>
                  update("services", [...content.services, { title: "", description: "", icon: "search" }])
                }
              />
            </div>
          )}

          {tab === "Experience" && (
            <div className="space-y-4">
              {content.experience.map((job, i) => (
                <CollectionCard
                  key={i}
                  title={job.role || `Role ${i + 1}`}
                  onRemove={() => update("experience", content.experience.filter((_, idx) => idx !== i))}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Role">
                      <TextInput
                        value={job.role}
                        onChange={(e) => {
                          const next = [...content.experience];
                          next[i] = { ...job, role: e.target.value };
                          update("experience", next);
                        }}
                      />
                    </Field>
                    <Field label="Company">
                      <TextInput
                        value={job.company}
                        onChange={(e) => {
                          const next = [...content.experience];
                          next[i] = { ...job, company: e.target.value };
                          update("experience", next);
                        }}
                      />
                    </Field>
                    <Field label="Location">
                      <TextInput
                        value={job.location}
                        onChange={(e) => {
                          const next = [...content.experience];
                          next[i] = { ...job, location: e.target.value };
                          update("experience", next);
                        }}
                      />
                    </Field>
                    <Field label="Period">
                      <TextInput
                        value={job.period}
                        onChange={(e) => {
                          const next = [...content.experience];
                          next[i] = { ...job, period: e.target.value };
                          update("experience", next);
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Achievements (one per line)">
                    <TextArea
                      rows={4}
                      value={job.points.join("\n")}
                      onChange={(e) => {
                        const next = [...content.experience];
                        next[i] = { ...job, points: e.target.value.split("\n") };
                        update("experience", next);
                      }}
                    />
                  </Field>
                </CollectionCard>
              ))}
              <AddButton
                label="Add Experience"
                onClick={() =>
                  update("experience", [
                    ...content.experience,
                    { role: "", company: "", location: "", period: "", points: [] },
                  ])
                }
              />
            </div>
          )}

          {tab === "Projects" && (
            <div className="space-y-4">
              {content.projects.map((project, i) => (
                <CollectionCard
                  key={i}
                  title={project.name || `Project ${i + 1}`}
                  onRemove={() => update("projects", content.projects.filter((_, idx) => idx !== i))}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Name">
                      <TextInput
                        value={project.name}
                        onChange={(e) => {
                          const next = [...content.projects];
                          next[i] = { ...project, name: e.target.value };
                          update("projects", next);
                        }}
                      />
                    </Field>
                    <Field label="URL">
                      <TextInput
                        value={project.url}
                        onChange={(e) => {
                          const next = [...content.projects];
                          next[i] = { ...project, url: e.target.value };
                          update("projects", next);
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Description">
                    <TextArea
                      value={project.description}
                      onChange={(e) => {
                        const next = [...content.projects];
                        next[i] = { ...project, description: e.target.value };
                        update("projects", next);
                      }}
                    />
                  </Field>
                  <Field label="Tags (comma separated)">
                    <TextInput
                      value={project.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...content.projects];
                        next[i] = { ...project, tags: e.target.value.split(",").map((t) => t.trim()) };
                        update("projects", next);
                      }}
                    />
                  </Field>
                  <ImageUploadField
                    label="Screenshot"
                    value={project.thumbnail}
                    onChange={(url) => {
                      const next = [...content.projects];
                      next[i] = { ...project, thumbnail: url };
                      update("projects", next);
                    }}
                  />
                </CollectionCard>
              ))}
              <AddButton
                label="Add Project"
                onClick={() =>
                  update("projects", [
                    ...content.projects,
                    { name: "", url: "", description: "", tags: [], thumbnail: "" },
                  ])
                }
              />
            </div>
          )}

          {tab === "Results" && (
            <div className="space-y-4">
              {content.caseStudies.map((study, i) => (
                <CollectionCard
                  key={i}
                  title={study.client || `Result ${i + 1}`}
                  onRemove={() => update("caseStudies", content.caseStudies.filter((_, idx) => idx !== i))}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Client">
                      <TextInput
                        value={study.client}
                        onChange={(e) => {
                          const next = [...content.caseStudies];
                          next[i] = { ...study, client: e.target.value };
                          update("caseStudies", next);
                        }}
                      />
                    </Field>
                    <Field label="Campaign">
                      <TextInput
                        value={study.campaign}
                        onChange={(e) => {
                          const next = [...content.caseStudies];
                          next[i] = { ...study, campaign: e.target.value };
                          update("caseStudies", next);
                        }}
                      />
                    </Field>
                    <Field label="Headline (big number)">
                      <TextInput
                        value={study.headline}
                        onChange={(e) => {
                          const next = [...content.caseStudies];
                          next[i] = { ...study, headline: e.target.value };
                          update("caseStudies", next);
                        }}
                      />
                    </Field>
                    <Field label="Headline label">
                      <TextInput
                        value={study.headlineLabel}
                        onChange={(e) => {
                          const next = [...content.caseStudies];
                          next[i] = { ...study, headlineLabel: e.target.value };
                          update("caseStudies", next);
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Chart type">
                    <select
                      value={study.chartType}
                      onChange={(e) => {
                        const next = [...content.caseStudies];
                        next[i] = { ...study, chartType: e.target.value as "bars" | "line" };
                        update("caseStudies", next);
                      }}
                      className="w-full rounded-lg border border-navy/15 px-3.5 py-2 text-sm text-navy"
                    >
                      <option value="bars">Bars</option>
                      <option value="line">Line</option>
                    </select>
                  </Field>
                  <Field label="Chart caption">
                    <TextInput
                      value={study.chartLabel}
                      onChange={(e) => {
                        const next = [...content.caseStudies];
                        next[i] = { ...study, chartLabel: e.target.value };
                        update("caseStudies", next);
                      }}
                    />
                  </Field>
                  <Field label="Chart points (Label: value 0-100, one per line)">
                    <TextArea
                      rows={4}
                      value={study.bars.map((b) => `${b.label}: ${b.value}`).join("\n")}
                      onChange={(e) => {
                        const bars = e.target.value
                          .split("\n")
                          .map((line) => {
                            const [label, value] = line.split(":").map((s) => s.trim());
                            return { label: label || "", value: Number(value) || 0 };
                          })
                          .filter((b) => b.label);
                        const next = [...content.caseStudies];
                        next[i] = { ...study, bars };
                        update("caseStudies", next);
                      }}
                    />
                  </Field>
                  <Field label="Bullet points (one per line)">
                    <TextArea
                      rows={3}
                      value={study.points.join("\n")}
                      onChange={(e) => {
                        const next = [...content.caseStudies];
                        next[i] = { ...study, points: e.target.value.split("\n") };
                        update("caseStudies", next);
                      }}
                    />
                  </Field>
                </CollectionCard>
              ))}
              <AddButton
                label="Add Result"
                onClick={() =>
                  update("caseStudies", [
                    ...content.caseStudies,
                    {
                      client: "",
                      campaign: "",
                      headline: "",
                      headlineLabel: "",
                      chartType: "bars",
                      chartLabel: "",
                      bars: [],
                      points: [],
                    },
                  ])
                }
              />
            </div>
          )}

          {tab === "Skills" && (
            <div className="space-y-4">
              {content.skillGroups.map((group, i) => (
                <CollectionCard
                  key={i}
                  title={group.category || `Group ${i + 1}`}
                  onRemove={() => update("skillGroups", content.skillGroups.filter((_, idx) => idx !== i))}
                >
                  <Field label="Category name">
                    <TextInput
                      value={group.category}
                      onChange={(e) => {
                        const next = [...content.skillGroups];
                        next[i] = { ...group, category: e.target.value };
                        update("skillGroups", next);
                      }}
                    />
                  </Field>
                  <Field label="Skills (Name: level 0-100, one per line)">
                    <TextArea
                      rows={5}
                      value={group.skills.map((s) => `${s.name}: ${s.level}`).join("\n")}
                      onChange={(e) => {
                        const skills = e.target.value
                          .split("\n")
                          .map((line) => {
                            const [name, level] = line.split(":").map((s) => s.trim());
                            return { name: name || "", level: Number(level) || 0 };
                          })
                          .filter((s) => s.name);
                        const next = [...content.skillGroups];
                        next[i] = { ...group, skills };
                        update("skillGroups", next);
                      }}
                    />
                  </Field>
                </CollectionCard>
              ))}
              <AddButton
                label="Add Skill Group"
                onClick={() => update("skillGroups", [...content.skillGroups, { category: "", skills: [] }])}
              />
            </div>
          )}

          {tab === "Certifications" && (
            <div className="space-y-4">
              {content.certifications.map((cert, i) => (
                <CollectionCard
                  key={i}
                  title={cert.title || `Certification ${i + 1}`}
                  onRemove={() =>
                    update("certifications", content.certifications.filter((_, idx) => idx !== i))
                  }
                >
                  <Field label="Title">
                    <TextInput
                      value={cert.title}
                      onChange={(e) => {
                        const next = [...content.certifications];
                        next[i] = { ...cert, title: e.target.value };
                        update("certifications", next);
                      }}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Issuer">
                      <TextInput
                        value={cert.issuer}
                        onChange={(e) => {
                          const next = [...content.certifications];
                          next[i] = { ...cert, issuer: e.target.value };
                          update("certifications", next);
                        }}
                      />
                    </Field>
                    <Field label="Year (optional)">
                      <TextInput
                        value={cert.year}
                        onChange={(e) => {
                          const next = [...content.certifications];
                          next[i] = { ...cert, year: e.target.value };
                          update("certifications", next);
                        }}
                      />
                    </Field>
                  </div>
                  <Checkbox
                    label="Featured (orange highlight)"
                    checked={cert.featured}
                    onChange={(e) => {
                      const next = [...content.certifications];
                      next[i] = { ...cert, featured: e.target.checked };
                      update("certifications", next);
                    }}
                  />
                </CollectionCard>
              ))}
              <AddButton
                label="Add Certification"
                onClick={() =>
                  update("certifications", [
                    ...content.certifications,
                    { title: "", issuer: "", year: "", featured: false },
                  ])
                }
              />
            </div>
          )}

          {tab === "Testimonials" && (
            <div className="space-y-4">
              {content.testimonials.map((t, i) => (
                <CollectionCard
                  key={i}
                  title={t.name || `Testimonial ${i + 1}`}
                  onRemove={() => update("testimonials", content.testimonials.filter((_, idx) => idx !== i))}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Client name">
                      <TextInput
                        value={t.name}
                        onChange={(e) => {
                          const next = [...content.testimonials];
                          next[i] = { ...t, name: e.target.value };
                          update("testimonials", next);
                        }}
                      />
                    </Field>
                    <Field label="Role/label">
                      <TextInput
                        value={t.role}
                        onChange={(e) => {
                          const next = [...content.testimonials];
                          next[i] = { ...t, role: e.target.value };
                          update("testimonials", next);
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Quote">
                    <TextArea
                      rows={4}
                      value={t.quote}
                      onChange={(e) => {
                        const next = [...content.testimonials];
                        next[i] = { ...t, quote: e.target.value };
                        update("testimonials", next);
                      }}
                    />
                  </Field>
                </CollectionCard>
              ))}
              <AddButton
                label="Add Testimonial"
                onClick={() => update("testimonials", [...content.testimonials, { name: "", role: "", quote: "" }])}
              />
            </div>
          )}

          {tab === "Contact & Social" && (
            <div className="space-y-5">
              <Field label="Public email (shown on the site)">
                <TextInput
                  value={content.siteConfig.email}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, email: e.target.value })}
                />
              </Field>
              <Field label="Inquiry inbox (contact form messages go here)">
                <TextInput
                  value={content.siteConfig.inquiryEmail}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, inquiryEmail: e.target.value })}
                />
              </Field>
              <Field label="Phone / WhatsApp number">
                <TextInput
                  value={content.siteConfig.phone}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, phone: e.target.value })}
                />
              </Field>
              <Field label="Company name">
                <TextInput
                  value={content.siteConfig.company}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, company: e.target.value })}
                />
              </Field>
              <Field label="Company website URL">
                <TextInput
                  value={content.siteConfig.companyUrl}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, companyUrl: e.target.value })}
                />
              </Field>
              <Field label="LinkedIn URL">
                <TextInput
                  value={content.siteConfig.linkedin}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, linkedin: e.target.value })}
                />
              </Field>
              <Field label="Facebook URL">
                <TextInput
                  value={content.siteConfig.facebook}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, facebook: e.target.value })}
                />
              </Field>
              <Field label="Instagram URL">
                <TextInput
                  value={content.siteConfig.instagram}
                  onChange={(e) => update("siteConfig", { ...content.siteConfig, instagram: e.target.value })}
                />
              </Field>
              <Field label="Project type options (one per line)">
                <TextArea
                  rows={6}
                  value={content.projectTypes.join("\n")}
                  onChange={(e) => update("projectTypes", e.target.value.split("\n"))}
                />
              </Field>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
