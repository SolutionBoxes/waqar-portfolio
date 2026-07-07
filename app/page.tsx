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

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <StatsBar />
      <Services />
      <Experience />
      <Projects />
      <Results />
      <Skills />
      <Certifications />
      <Testimonials />
      <Contact />
    </>
  );
}
