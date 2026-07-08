import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import StatsBar from "@/components/sections/StatsBar";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Results from "@/components/sections/Results";
import Skills from "@/components/sections/Skills";
import Certifications from "@/components/sections/Certifications";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import { getContent } from "@/lib/content";

export default async function Home() {
  const content = await getContent();

  return (
    <>
      <Hero siteConfig={content.siteConfig} trustBadges={content.trustBadges} />
      <About siteConfig={content.siteConfig} about={content.about} />
      <StatsBar stats={content.stats} />
      <Services services={content.services} />
      <Experience experience={content.experience} />
      <Projects projects={content.projects} />
      <Results caseStudies={content.caseStudies} />
      <Skills skillGroups={content.skillGroups} />
      <Certifications certifications={content.certifications} />
      <Testimonials testimonials={content.testimonials} />
      <Contact
        siteConfig={content.siteConfig}
        socials={content.socials}
        projectTypes={content.projectTypes}
      />
    </>
  );
}
