"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Lightbulb, Code2, ArrowUpRight, Sparkles, Binary, Network } from "lucide-react";
import TiltCard from "./TiltCard";

interface Idea {
  id: number;
  title: string;
  type: string;
  desc: string;
  techStack: string[];
  icon: string;
}

export default function MyIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.myIdeas) {
          setIdeas(data.myIdeas);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading my ideas data JSON:", err);
        setLoading(false);
      });
  }, []);

  const renderIdeaIcon = (iconName: string) => {
    switch (iconName) {
      case "Binary":
        return <Binary className="w-5 h-5 text-titanium-starlight" />;
      case "Network":
        return <Network className="w-5 h-5 text-titanium-starlight" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-titanium-starlight" />;
      case "Code2":
        return <Code2 className="w-5 h-5 text-titanium-starlight" />;
      default:
        return <Lightbulb className="w-5 h-5 text-titanium-starlight" />;
    }
  };

  return (
    <section
      id="sandbox"
      className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-apple-border overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_75%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-apple-border pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block mb-2">
              06 // Experimental Sandbox
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase">
              MY IDEAS
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 mt-4 md:mt-0">
            <p className="text-space-gray font-mono text-[11px] max-w-sm uppercase tracking-widest leading-relaxed">
              A visual playground of high-performance architectural prototypes, lightweight web servers, and 3D visual studies.
            </p>
            <Link
              href="/ideas"
              className="flex items-center gap-1 font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest hover:text-titanium-starlight transition-colors"
            >
              <span>EXPLORE INTERACTIVE LAB</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Sandbox Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {loading ? (
            <div className="col-span-full text-center text-space-gray font-mono text-xs uppercase tracking-widest py-12">
              COMPILING CONCEPTUAL DESDesigns...
            </div>
          ) : (
            ideas.map((idea, index) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard className="neumorphic-3d-raised rounded-3xl h-full" maxRotate={10}>
                  <div className="p-6 md:p-8 relative overflow-hidden group h-full select-text flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-2xl bg-black/[0.02] border border-black/[0.04] group-hover:scale-105 transition-transform duration-300">
                            {renderIdeaIcon(idea.icon)}
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-space-gray uppercase tracking-widest block">
                              {idea.type}
                            </span>
                            <h3 className="text-base sm:text-lg font-extrabold text-foreground group-hover:text-titanium-starlight transition-colors duration-200 uppercase tracking-tight">
                              {idea.title}
                            </h3>
                          </div>
                        </div>
                        <Lightbulb className="w-4 h-4 text-space-gray group-hover:text-foreground group-hover:rotate-12 transition-all duration-300" />
                      </div>

                      <p className="text-space-gray text-xs sm:text-sm leading-relaxed mb-6">
                        {idea.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 border-t border-apple-border pt-4">
                      {idea.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[9px] bg-black/[0.01] text-space-gray border border-apple-border px-2.5 py-0.5 rounded uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
