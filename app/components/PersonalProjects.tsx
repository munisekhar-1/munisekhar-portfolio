"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Layers, X, Workflow } from "lucide-react";
import TiltCard from "./TiltCard";

interface Project {
  id: number;
  type: "personal" | "worked";
  title: string;
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  github?: string;
  live?: string;
  metrics: string[];
  architecture: string; // ASCII architecture text
}

export default function PersonalProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.projects) {
          // Filter to show personal projects in this carousel
          const personal = data.projects.filter((p: Project) => p.type === "personal");
          setProjects(personal);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading personal projects data JSON:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 overflow-hidden flex flex-col justify-center">
      {/* Background starlight dust */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-titanium-starlight/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block mb-2">
              04 // Experimental Lab
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase">
              PERSONAL PROJECTS
            </h2>
          </div>
          <p className="text-space-gray font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Drag to navigate or click a card to load architectural diagrams and engineering metrics.
          </p>
        </div>

        {/* Horizontal Drag Carousel */}
        <div className="relative overflow-visible cursor-grab active:cursor-grabbing" ref={carouselRef}>
          {loading ? (
            <div className="text-center text-space-gray font-mono text-xs uppercase tracking-widest py-12">
              LOADING EXPERIMENTAL LAB MODULES...
            </div>
          ) : (
            <motion.div
              drag="x"
              dragConstraints={{ left: -750, right: 0 }}
              className="flex gap-6 w-max"
            >
              {projects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="w-[280px] sm:w-[350px]"
                >
                  <TiltCard className="neumorphic-3d-raised rounded-3xl h-full" maxRotate={10}>
                    <div className="p-6 relative overflow-hidden group h-full flex flex-col justify-between select-text">
                      <div>
                        {/* Visual Accent */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-titanium-starlight/10 to-transparent pointer-events-none" />
                        
                        <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-wider mb-2 block">
                          Project_0{project.id}
                        </span>
                        
                        <h3 className="text-xl font-extrabold text-foreground mb-2 uppercase group-hover:text-titanium-starlight transition-colors duration-200">
                          {project.title}
                        </h3>
                        
                        <p className="text-space-gray text-xs mb-6 line-clamp-3 leading-relaxed">
                          {project.shortDesc}
                        </p>

                        {/* Tech Pills */}
                        <div className="flex flex-wrap gap-1 mb-8">
                          {project.tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[9px] bg-black/[0.03] text-space-gray border border-black/5 px-2.5 py-0.5 rounded"
                            >
                              {t}
                            </span>
                          ))}
                          {project.tech.length > 4 && (
                            <span className="font-mono text-[9px] text-space-gray py-0.5">
                              +{project.tech.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Open Modal CTA */}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-black/[0.02] border border-black/5 text-[10px] font-mono font-extrabold uppercase tracking-widest text-space-gray hover:text-foreground hover:border-black/15 hover:bg-black/[0.04] transition-all duration-300"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Inspect Architecture</span>
                      </button>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Premium Detail Modal Backdrop & Content */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-2xl z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="apple-card w-full max-w-2xl rounded-3xl p-6 md:p-8 relative overflow-hidden my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-black/5 border border-black/5 hover:border-black/15 text-space-gray hover:text-foreground transition-all duration-200"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-widest mb-2 block">
                System Schematics // Project_0{selectedProject.id}
              </span>
              
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4 uppercase">
                {selectedProject.title}
              </h3>

              <p className="text-space-gray text-xs sm:text-sm leading-relaxed mb-6">
                {selectedProject.fullDesc}
              </p>

              {/* ASCII Diagram Box */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Workflow className="w-4 h-4 text-titanium-starlight" />
                  <span className="font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest">
                    Infrastructure Blueprint
                  </span>
                </div>
                <pre className="font-mono text-[9px] sm:text-[10px] text-emerald-600 bg-black border border-black/5 p-4 rounded-2xl overflow-x-auto leading-normal whitespace-pre">
                  {selectedProject.architecture.trim()}
                </pre>
              </div>

              {/* Metrics Box */}
              <div className="mb-6">
                <span className="font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest block mb-2">
                  Engine Performance Metrics
                </span>
                <ul className="space-y-2 font-mono text-[10px] sm:text-xs text-space-gray uppercase tracking-wider">
                  {selectedProject.metrics.map((m, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-titanium-starlight" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="mb-8">
                <span className="font-mono text-[10px] text-space-gray block uppercase tracking-widest mb-2">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[9px] bg-black/[0.03] text-space-gray border border-black/5 px-2.5 py-0.5 rounded uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 border-t border-black/5 pt-6">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black/[0.02] border border-black/5 hover:border-black/15 hover:bg-black/[0.04] text-xs font-mono uppercase tracking-widest text-space-gray hover:text-foreground transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black text-white hover:bg-titanium-starlight hover:text-black text-xs font-mono font-extrabold uppercase tracking-widest transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Service</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
