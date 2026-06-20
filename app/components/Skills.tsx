"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Database, Cloud, Mail, Zap, Layout } from "lucide-react";
import TiltCard from "./TiltCard";

interface SkillItem {
  name: string;
  proficiency: number;
  level: string;
}

interface SkillCategory {
  title: string;
  categoryKey: string;
  icon: string;
  accentColor: string; // Tailored silver/gold text
  skills: SkillItem[];
}

export default function Skills() {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.skills) {
          setCategories(data.skills);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading skills matrix data JSON:", err);
        setLoading(false);
      });
  }, []);

  const emitSignal = (categoryKey: string | null) => {
    if (categoryKey) {
      const event = new CustomEvent("skill-hover", { detail: { category: categoryKey } });
      window.dispatchEvent(event);
    } else {
      window.dispatchEvent(new CustomEvent("skill-leave"));
    }
  };

  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Terminal":
        return <Terminal className="w-5 h-5 text-foreground" />;
      case "Zap":
        return <Zap className="w-5 h-5 text-titanium-starlight" />;
      case "Cloud":
        return <Cloud className="w-5 h-5 text-foreground" />;
      case "Database":
        return <Database className="w-5 h-5 text-space-gray" />;
      case "Mail":
        return <Mail className="w-5 h-5 text-titanium-starlight" />;
      case "Layout":
        return <Layout className="w-5 h-5 text-foreground" />;
      default:
        return <Terminal className="w-5 h-5 text-foreground" />;
    }
  };

  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(132,117,101,0.03)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block mb-2">
              03 // Fluent Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase">
              SKILLS MATRIX
            </h2>
          </div>
          <p className="text-space-gray font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Hover over cards to broadcast operational signals that accelerate and glow the central WebGL Ledger Core.
          </p>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {loading ? (
            <div className="col-span-full text-center text-space-gray font-mono text-xs uppercase tracking-widest py-12">
              COMPILING FLUENT CAPABILITIES...
            </div>
          ) : (
            categories.map((category, index) => (
              <motion.div
                key={category.categoryKey}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => emitSignal(category.categoryKey)}
                onMouseLeave={() => emitSignal(null)}
                className="h-full"
              >
                <TiltCard className="neumorphic-3d-raised rounded-3xl h-full" maxRotate={10}>
                  <div className="p-6 flex flex-col justify-between h-full select-text">
                    <div>
                      {/* Category Header */}
                      <div className="flex items-center justify-between mb-8 border-b border-black/5 pb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-2xl bg-black/[0.02] border border-black/5">
                            {renderCategoryIcon(category.icon)}
                          </div>
                          <h3 className="font-extrabold text-foreground text-base tracking-tight uppercase">
                            {category.title}
                          </h3>
                        </div>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-space-gray border border-black/5 px-2 py-0.5 rounded">
                          NODE // CONNECTED
                        </span>
                      </div>

                      {/* Skills Loop with SVG progress rings */}
                      <div className="space-y-5">
                        {category.skills.map((skill) => {
                          const radius = 17;
                          const circumference = 2 * Math.PI * radius;
                          const strokeDashoffset = circumference - (skill.proficiency / 100) * circumference;

                          return (
                            <div key={skill.name} className="flex items-center justify-between group/item">
                              <div className="flex flex-col">
                                <span className="text-foreground group-hover/item:text-titanium-starlight font-bold text-xs sm:text-sm transition-colors duration-200">
                                  {skill.name}
                                </span>
                                <span className="text-space-gray font-mono text-[9px] tracking-widest uppercase mt-0.5">
                                  {skill.level}
                                </span>
                              </div>

                              {/* Interactive SVG Progress Ring */}
                              <div className="relative flex items-center justify-center w-11 h-11">
                                <svg className="w-11 h-11 transform -rotate-90">
                                  {/* Track Circle */}
                                  <circle
                                    cx="22"
                                    cy="24"
                                    r={radius}
                                    className="stroke-black/5 fill-none"
                                    strokeWidth="2.5"
                                  />
                                  {/* Animated Value Circle */}
                                  <motion.circle
                                    cx="22"
                                    cy="24"
                                    r={radius}
                                    className="fill-none stroke-foreground"
                                    strokeWidth="2.5"
                                    strokeDasharray={circumference}
                                    initial={{ strokeDashoffset: circumference }}
                                    whileInView={{ strokeDashoffset }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                                    strokeLinecap="round"
                                  />
                                </svg>
                                <span className="absolute text-[9px] font-bold font-mono text-space-gray group-hover/item:text-foreground transition-colors duration-200">
                                  {skill.proficiency}%
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bottom tag indicator */}
                    <div className="mt-8 border-t border-black/5 pt-4 flex justify-between items-center text-[9px] font-mono text-space-gray uppercase tracking-widest">
                      <span>SYSTEM ID</span>
                      <span className="text-foreground font-extrabold">{category.categoryKey}</span>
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
