"use client";

import dynamic from "next/dynamic";
import { useScroll } from "framer-motion";
import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import WorkedProjects from "./components/WorkedProjects";
import PersonalProjects from "./components/PersonalProjects";
import TechnicalBlog from "./components/TechnicalBlog";
import Footer from "./components/Footer";
import FloatingPortrait from "./components/FloatingPortrait";

const ThreeCanvas = dynamic(() => import("./components/ThreeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-background text-zinc-500 font-mono text-xs z-50">
      INITIALIZING WEBGL CORE SYSTEMS...
    </div>
  ),
});

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-transparent text-foreground selection:bg-titanium-starlight/20 selection:text-foreground">
        {/* Persistent Global Navigation */}
        <Header />

        {/* Global Floating Animated Portrait */}
        <FloatingPortrait />

        {/* Dynamic 3D WebGL Background Scene */}
        <ThreeCanvas scrollYProgress={scrollYProgress} />

        {/* DOM Content Layer */}
        <div className="relative z-10 w-full flex flex-col">
          {/* Section 1: Hero Landing */}
          <Hero />

          {/* Section 2: Career Timeline & Summit Gallery */}
          <AboutMe />

          {/* Section 3: Technical Skills Matrix */}
          <Skills />

          {/* Section 4: Corporate Tenure & Worked Projects */}
          <WorkedProjects />

          {/* Section 5: Personal Engineering & AI Lab */}
          <PersonalProjects />

          {/* Section 6: Engineering & AI Journal */}
          <TechnicalBlog />

          {/* Contact & Footer */}
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}
