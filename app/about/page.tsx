"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutMe from "../components/AboutMe";
import SmoothScroll from "../components/SmoothScroll";

export default function AboutPage() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
        {/* Global Header */}
        <Header />

        {/* Content Wrapper */}
        <div className="pt-20 flex-grow">
          <AboutMe />
        </div>

        {/* Global Footer */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
