"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TiltCard from "../components/TiltCard";
import { ExternalLink, Github, Layers, X, Workflow, Star, Briefcase, Terminal } from "lucide-react";

interface Project {
  id: number;
  type: "personal" | "worked";
  category: "fintech" | "fullstack" | "api";
  title: string;
  companyOrRole: string;
  duration?: string;
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  github?: string;
  live?: string;
  metrics: string[];
  architecture: string;
}

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<"all" | "fintech" | "fullstack" | "api">("all");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.projects) {
          setProjects(data.projects);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setLoading(false);
      });
  }, []);

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  if (loading) {
    return (
      <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
        <Header />
        <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow flex items-center justify-center text-center">
          <p className="text-titanium-starlight font-mono text-xs uppercase tracking-widest animate-pulse">
            LOADING DIGITAL ARCHIVES...
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
      {/* Background radial spotlights */}
      <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />

      {/* Global Header */}
      <Header />

      <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        {/* Page Titles */}
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.3em] block mb-4">
            ARCHITECTURAL BLUEPRINTS
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-6 uppercase">
            PROJECTS REGISTER
          </h1>
          <p className="text-space-gray font-mono text-xs sm:text-sm max-w-xl mx-auto uppercase tracking-widest leading-relaxed">
            A comprehensive, compiled index of corporate roles and personal research pipelines built with enterprise integrity.
          </p>
        </div>

        {/* Tab Filters - Apple Style Pill */}
        <div className="flex justify-center mb-12">
          <div className="p-1 rounded-full bg-black/[0.02] border border-black/[0.05] flex gap-1">
            {(["all", "fintech", "fullstack", "api"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                  filter === tab
                    ? "bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                    : "text-space-gray hover:text-foreground"
                }`}
              >
                {tab === "all" ? "ALL PROJECTS" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex"
            >
              <TiltCard className="neumorphic-3d-raised w-full p-6 group cursor-pointer flex flex-col justify-between" maxRotate={6}>
                <div className="flex flex-col h-full justify-between w-full">
                  <div>
                    {/* Meta details */}
                    <div className="flex justify-between items-center mb-4 font-mono text-[9px] text-space-gray tracking-widest">
                      <span className="flex items-center gap-1.5 uppercase font-bold text-titanium-starlight">
                        {project.type === "worked" ? (
                          <>
                            <Briefcase className="w-3.5 h-3.5" />
                            <span>CORPORATE TENURE</span>
                          </>
                        ) : (
                          <>
                            <Terminal className="w-3.5 h-3.5" />
                            <span>PERSONAL RESEARCH</span>
                          </>
                        )}
                      </span>
                      <span>0{project.id} // REGISTER</span>
                    </div>

                    <h3 className="text-xl font-extrabold text-foreground uppercase group-hover:text-titanium-starlight transition-colors duration-300 mb-1">
                      {project.title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-widest text-space-gray block uppercase mb-4">
                      {project.companyOrRole}
                    </span>

                    <p className="text-space-gray text-xs leading-relaxed mb-6">
                      {project.shortDesc}
                    </p>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1 mb-8">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[9px] bg-black/[0.01] text-space-gray border border-black/[0.05] px-2.5 py-0.5 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-black/[0.02] border border-black/[0.05] text-[10px] font-mono font-extrabold uppercase tracking-widest text-space-gray hover:text-foreground hover:border-black/[0.1] hover:bg-black/[0.04] transition-all duration-300"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Inspect Architecture</span>
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Global Footer */}
      <Footer />

      {/* Detail Schematics Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/70 backdrop-blur-xl z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ cubicBezier: [0.16, 1, 0.3, 1] }}
              className="apple-card w-full max-w-2xl rounded-3xl p-6 md:p-8 relative overflow-hidden my-8 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-black/[0.02] border border-black/[0.05] hover:border-black/[0.1] text-space-gray hover:text-foreground transition-all duration-200"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.25em] mb-2 block">
                SYSTEM SCHEMATICS // REGISTER 0{selectedProject.id}
              </span>
              
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2 uppercase">
                {selectedProject.title}
              </h2>
              <span className="text-xs font-mono text-space-gray block uppercase mb-6">
                {selectedProject.companyOrRole} {selectedProject.duration && `| ${selectedProject.duration}`}
              </span>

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
                <pre className="font-mono text-[9px] sm:text-[10px] text-emerald-400 bg-neutral-950 shadow-[inset_4px_4px_10px_rgba(0,0,0,0.9),inset_-4px_-4px_10px_rgba(255,255,255,0.05)] border border-neutral-800 p-4 rounded-2xl overflow-x-auto leading-normal whitespace-pre">
                  {selectedProject.architecture.trim()}
                </pre>
              </div>

              {/* Metrics Box */}
              <div className="mb-6 neumorphic-3d-inset p-5 rounded-2xl">
                <span className="font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest block mb-2">
                  ENGINE PERFORMANCE METRICS
                </span>
                <ul className="space-y-2 font-mono text-[10px] sm:text-xs text-space-gray uppercase tracking-wider">
                  {selectedProject.metrics.map((m, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-titanium-starlight mt-1" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="mb-8">
                <span className="font-mono text-[10px] text-space-gray block uppercase tracking-widest mb-3">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[9px] bg-black/[0.01] text-space-gray border border-black/[0.05] px-3 py-1 rounded-md uppercase tracking-wider"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black/[0.02] border border-black/[0.05] hover:border-black/[0.1] hover:bg-black/[0.04] text-xs font-mono uppercase tracking-widest text-space-gray hover:text-foreground transition-all duration-300"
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
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black text-white hover:bg-titanium-starlight text-xs font-mono font-extrabold uppercase tracking-widest transition-all duration-300"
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
    </main>
  );
}
