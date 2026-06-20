"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Briefcase, Award, TrendingUp, CheckCircle2 } from "lucide-react";

interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: { label: string; value: string; desc: string }[];
  awards?: string[];
}

export default function WorkedProjects() {
  const [openId, setOpenId] = useState<number | null>(1);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.experiences) {
          setExperiences(data.experiences);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading worked experiences data JSON:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section
      id="experience"
      className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_75%,rgba(132,117,101,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block mb-2">
              05 // Corporate Tenure
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase">
              WORKED PROJECTS
            </h2>
          </div>
          <p className="text-space-gray font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Expand the accordion foldouts to inspect professional milestones, corporate impacts, and performance metrics.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center text-space-gray font-mono text-xs uppercase tracking-widest py-12">
              FETCHING TENURE DATA STREAM...
            </div>
          ) : (
            experiences.map((exp) => {
              const isOpen = openId === exp.id;

              return (
                <div
                  key={exp.id}
                  className="neumorphic-3d-raised rounded-3xl overflow-hidden select-text"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => setOpenId(isOpen ? null : exp.id)}
                    className="w-full flex items-center justify-between p-6 sm:p-8 bg-black/[0.005] text-left cursor-pointer hover:bg-black/[0.02] transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/5 text-foreground transition-colors group-hover:bg-white/70">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-foreground uppercase tracking-tight">
                          {exp.company}
                        </h3>
                        <p className="text-space-gray font-mono text-[10px] uppercase tracking-wider mt-1">
                          {exp.role} &bull; <span className="text-space-gray/70">{exp.period}</span>
                        </p>
                      </div>
                    </div>
                    <div className="p-2 rounded-xl bg-black/[0.01] border border-black/5 text-space-gray">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8 sm:px-8 sm:pb-10 border-t border-black/5 pt-6 space-y-8">
                          {/* Highlights List */}
                          <div className="space-y-4">
                            <span className="font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest block">
                              Key Accomplishments & Responsibilities
                            </span>
                            <ul className="space-y-3">
                              {exp.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-space-gray leading-relaxed">
                                  <CheckCircle2 className="w-4 h-4 text-titanium-starlight mt-0.5 flex-shrink-0" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Interactive Metrics Block */}
                          <div>
                            <div className="flex items-center gap-2 mb-4">
                              <TrendingUp className="w-4 h-4 text-foreground" />
                              <span className="font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest">
                                Quantifiable Engineering Impact
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              {exp.metrics.map((m, i) => (
                                <div key={i} className="neumorphic-3d-inset rounded-2xl p-4 flex flex-col justify-center select-text">
                                  <span className="text-xl sm:text-2xl font-extrabold font-mono text-foreground leading-none">
                                    {m.value}
                                  </span>
                                  <span className="text-[10px] font-bold font-mono text-titanium-starlight uppercase tracking-wider mt-1.5">
                                    {m.label}
                                  </span>
                                  <p className="text-space-gray text-[10px] mt-0.5 leading-snug">
                                    {m.desc}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Awards Box */}
                          {exp.awards && exp.awards.length > 0 && (
                            <div className="neumorphic-3d-inset rounded-2xl p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Award className="w-4 h-4 text-titanium-starlight" />
                                <span className="font-mono text-[10px] font-extrabold text-foreground uppercase tracking-widest">
                                  Corporate Accolades
                                </span>
                              </div>
                              <ul className="space-y-1.5 text-[10px] font-mono text-space-gray uppercase tracking-wider">
                                {exp.awards.map((a, i) => (
                                  <li key={i} className="flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-titanium-starlight" />
                                    <span>{a}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
