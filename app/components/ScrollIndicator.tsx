"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface SectionDot {
  id: string;
  label: string;
}

export default function ScrollIndicator() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("hero");

  const sections: SectionDot[] = [
    { id: "hero", label: "01 // HERO" },
    { id: "about", label: "02 // ABOUT" },
    { id: "skills", label: "03 // SKILLS" },
    { id: "projects-carousel", label: "04 // PORTFOLIO" },
    { id: "experience", label: "05 // CAREER" },
    { id: "sandbox", label: "06 // SANDBOX" },
    { id: "pipeline", label: "07 // ROADMAP" },
    { id: "blog", label: "08 // ARTICLES" },
    { id: "contact", label: "09 // CONTACT" },
  ];

  useEffect(() => {
    // Only run on homepage
    if (pathname !== "/") return;

    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Detect section in the center viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) observer.unobserve(el);
      });
    };
  }, [pathname]);

  // Only render on homepage
  if (pathname !== "/") return null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed right-6 lg:right-10 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col gap-5 items-end">
      {sections.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className="group flex items-center gap-3 cursor-pointer py-1 select-none"
            aria-label={`Scroll to ${sec.label}`}
          >
            {/* Hover Text Label - Apple style */}
            <span
              className={`font-mono text-[9px] tracking-[0.2em] uppercase transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 ${
                isActive ? "text-titanium-starlight" : "text-space-gray"
              }`}
            >
              {sec.label}
            </span>

            {/* Indicator Dot */}
            <div className="relative w-4 h-4 flex items-center justify-center">
              <div
                className={`rounded-full transition-all duration-500 ${
                  isActive
                    ? "w-2.5 h-2.5 bg-white scale-100 shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                    : "w-1.5 h-1.5 bg-space-gray/40 group-hover:bg-space-gray/80 scale-75 group-hover:scale-100"
                }`}
              />
              {isActive && (
                <div className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-30" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
