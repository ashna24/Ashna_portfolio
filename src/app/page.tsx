import Navbar from "@/components/navigation/Navbar";
import Intro from "@/components/intro/Intro";
import Stage from "@/components/intro/Stage";
import Hero from "@/components/hero/Hero";
import Tunnel from "@/components/tunnel/Tunnel";
import ScrollMix from "@/components/tunnel/ScrollMix";
import About from "@/components/about/About";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import Contact from "@/components/contact/Contact";
import { personal } from "@/data/personal";

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="sr-only z-50 rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* persistent 3D canvas sits behind everything */}
      <Stage />
      <Intro />
      <Navbar />
      <ScrollMix />

      <main id="content" className="relative z-10">
        <Hero />
        <Tunnel />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-white/70 py-8 text-center text-sm text-muted">
        &copy; {personal.name}
      </footer>
    </>
  );
}
