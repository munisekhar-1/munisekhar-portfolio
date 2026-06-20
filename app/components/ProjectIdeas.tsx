"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitBranch, GitFork, ArrowRight, Activity, Cpu, ShieldAlert } from "lucide-react";

interface PipelineProject {
  id: number;
  title: string;
  phase: string; // e.g. Design, Prototyping
  desc: string;
  githubTarget: string;
}

export default function ProjectIdeas() {
  const [roadmap, setRoadmap] = useState<PipelineProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.projectIdeas) {
          setRoadmap(data.projectIdeas);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading project ideas data JSON:", err);
        setLoading(false);
      });
  }, []);

  const renderDiagram = (id: number) => {
    if (id === 1) {
      return (
        <div className="neumorphic-3d-inset rounded-2xl p-4 overflow-hidden">
          <svg viewBox="0 0 400 180" className="w-full h-auto bg-transparent">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#847565" />
              </marker>
            </defs>
            
            <rect x="20" y="70" width="70" height="40" rx="8" fill="#f5f5f7" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <text x="55" y="95" fill="#1d1d1f" fontSize="10" fontFamily="monospace" textAnchor="middle">Clients</text>

            <line x1="90" y1="90" x2="135" y2="90" stroke="#847565" strokeWidth="1.5" markerEnd="url(#arrow)" />

            <rect x="145" y="50" width="90" height="80" rx="12" fill="#f5f5f7" stroke="#847565" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="190" y="80" fill="#847565" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">API GATEWAY</text>
            <text x="190" y="95" fill="#6e6e73" fontSize="8" fontFamily="monospace" textAnchor="middle">(Token Bucket)</text>
            <text x="190" y="110" fill="#6e6e73" fontSize="8" fontFamily="monospace" textAnchor="middle">(Edge Cache)</text>

            <line x1="190" y1="50" x2="190" y2="25" stroke="#847565" strokeWidth="1" />
            <line x1="190" y1="25" x2="280" y2="25" stroke="#847565" strokeWidth="1" markerEnd="url(#arrow)" />

            <rect x="290" y="10" width="80" height="35" rx="8" fill="#f5f5f7" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <text x="330" y="32" fill="#d9383a" fontSize="10" fontFamily="monospace" textAnchor="middle">Redis Cluster</text>

            <line x1="235" y1="90" x2="280" y2="90" stroke="#847565" strokeWidth="1.5" markerEnd="url(#arrow)" />

            <rect x="290" y="70" width="80" height="40" rx="8" fill="#f5f5f7" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <text x="330" y="94" fill="#0d8a5f" fontSize="9" fontFamily="monospace" textAnchor="middle">Target Pods</text>
            <text x="330" y="104" fill="#6e6e73" fontSize="7" fontFamily="monospace" textAnchor="middle">(Microservices)</text>
          </svg>
        </div>
      );
    } else {
      return (
        <div className="neumorphic-3d-inset rounded-2xl p-4 overflow-hidden">
          <svg viewBox="0 0 400 180" className="w-full h-auto bg-transparent">
            <defs>
              <marker id="arrow2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#847565" />
              </marker>
            </defs>

            <rect x="20" y="65" width="80" height="45" rx="10" fill="#f5f5f7" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <text x="60" y="88" fill="#1d1d1f" fontSize="9" fontFamily="monospace" textAnchor="middle">Test Controller</text>
            <text x="60" y="100" fill="#6e6e73" fontSize="7" fontFamily="monospace" textAnchor="middle">(Job Scheduler)</text>

            <line x1="100" y1="90" x2="145" y2="90" stroke="#847565" strokeWidth="1.5" markerEnd="url(#arrow2)" />

            <rect x="155" y="40" width="90" height="95" rx="12" fill="#f5f5f7" stroke="#847565" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="200" y="60" fill="#847565" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">KUBERNETES GRID</text>
            
            <rect x="165" y="75" width="20" height="20" rx="4" fill="#e5e5ea" stroke="rgba(0,0,0,0.06)" />
            <text x="175" y="88" fill="#1d1d1f" fontSize="8" fontFamily="monospace" textAnchor="middle">W1</text>

            <rect x="190" y="75" width="20" height="20" rx="4" fill="#e5e5ea" stroke="rgba(0,0,0,0.06)" />
            <text x="200" y="88" fill="#1d1d1f" fontSize="8" fontFamily="monospace" textAnchor="middle">W2</text>

            <rect x="215" y="75" width="20" height="20" rx="4" fill="#e5e5ea" stroke="rgba(0,0,0,0.06)" />
            <text x="225" y="88" fill="#1d1d1f" fontSize="8" fontFamily="monospace" textAnchor="middle">W3</text>

            <text x="200" y="115" fill="#6e6e73" fontSize="8" fontFamily="monospace" textAnchor="middle">(Headless Loaders)</text>

            <line x1="245" y1="90" x2="290" y2="90" stroke="#847565" strokeWidth="1.5" markerEnd="url(#arrow2)" />

            <rect x="300" y="65" width="80" height="45" rx="10" fill="#f5f5f7" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <text x="340" y="88" fill="#d9383a" fontSize="9" fontFamily="monospace" textAnchor="middle">Target Engine</text>
            <text x="340" y="100" fill="#6e6e73" fontSize="7" fontFamily="monospace" textAnchor="middle">(Kafka Gateway)</text>
          </svg>
        </div>
      );
    }
  };

  return (
    <section className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center">
      {/* Background starlight neon dust overlay */}
      <div className="absolute top-2/3 right-10 w-[450px] h-[450px] bg-titanium-starlight/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-apple-border pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-xs uppercase tracking-widest block mb-2">
              06 // Pipeline Roadmap
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              PROJECT IDEAS
            </h2>
          </div>
          <p className="text-space-gray font-mono text-sm max-w-sm mt-4 md:mt-0">
            Preview upcoming releases, explore system architecture diagrams, and fork repositories for future collaborations.
          </p>
        </div>

        {/* Pipeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {loading ? (
            <div className="col-span-full text-center text-space-gray font-mono text-xs uppercase tracking-widest py-12">
              LOADING SYSTEM ARCHITECTURES...
            </div>
          ) : (
            roadmap.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -35 : 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="neumorphic-3d-raised p-6 sm:p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between select-text"
              >
                {/* Top card metadata */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs text-titanium-starlight bg-black/[0.02] border border-black/[0.05] px-3 py-1 rounded-full uppercase tracking-wider">
                      Phase // {project.phase}
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-space-gray">
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>v0.1-alpha</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-4 group-hover:text-titanium-starlight transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-space-gray text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>

                  {/* SVG Blueprint Box */}
                  <div className="mb-8">
                    <span className="font-mono text-xs text-space-gray block mb-2 uppercase tracking-wider">
                      Infrastructure blueprint
                    </span>
                    {renderDiagram(project.id)}
                  </div>
                </div>

                {/* Fork / Collaboration Button */}
                <a
                  href={project.githubTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-black/[0.02] border border-black/[0.05] text-xs font-mono font-bold text-space-gray hover:text-foreground hover:border-black/10 hover:bg-black/[0.04] transition-all duration-300"
                >
                  <GitFork className="w-4 h-4 text-titanium-starlight" />
                  <span>Fork and Collaborate on Github</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
