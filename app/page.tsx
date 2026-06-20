"use client";

import dynamic from "next/dynamic";
import { useScroll } from "framer-motion";
import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import WorkedProjects from "./components/WorkedProjects";
import MyIdeas from "./components/MyIdeas";
import ProjectIdeas from "./components/ProjectIdeas";
import TechnicalBlog from "./components/TechnicalBlog";
import Footer from "./components/Footer";
import FloatingPortrait from "./components/FloatingPortrait";

// Dynamically import ThreeCanvas to ensure zero WebGL hydration mismatches or SSR errors
const ThreeCanvas = dynamic(() => import("./components/ThreeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-background text-zinc-500 font-mono text-xs z-50">
      INITIALIZING WEBGL CORE SYSTEMS...
    </div>
  ),
});

export default function Home() {
  // Capture global scroll progress (0.0 to 1.0)
  const { scrollYProgress } = useScroll();

  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-transparent text-foreground selection:bg-cyan-glow/20 selection:text-cyan-glow">
        {/* Persistent Global Navigation */}
        <Header />

        {/* Global Floating Animated Portrait */}
        <FloatingPortrait />

        {/* Dynamic 3D WebGL Background Scene */}
        <ThreeCanvas scrollYProgress={scrollYProgress} />

        {/* DOM Content Layer (Scrolling over persistent Canvas) */}
        <div className="relative z-10 w-full flex flex-col">
          {/* Section 1: Hero Landing */}
          <Hero />

          {/* Section 2: Interactive scroll career timeline */}
          <AboutMe />

          {/* Section 3: Technical Skills Matrix */}
          <Skills />

          {/* Section 5: Vertical Accordion Worked Projects */}
          <WorkedProjects />

          {/* Section 6: Experimental Sandboxes */}
          <MyIdeas />

          {/* Section 7: Future pipeline & conceptual flowcharts */}
          <ProjectIdeas />

          {/* Section 8: Technical reading journal */}
          <TechnicalBlog />

          {/* Sleek Contact & Footer nodes */}
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}
