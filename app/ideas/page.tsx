"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TiltCard from "../components/TiltCard";
import { Search, X, Sparkles, Layers, SlidersHorizontal, HeartPulse, MapPin, Target, Camera } from "lucide-react";

interface IdeaProject {
  id: number;
  title: string;
  type: string;
  category: string;
  status: "PROTOTYPE" | "ACTIVE" | "COMPILING" | "STABLE" | string;
  desc: string;
  techStack: string[];
  icon: string;
  metrics: string;
}

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<IdeaProject[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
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
        console.error("Error loading creative sandbox ideas:", err);
        setLoading(false);
      });
  }, []);

  const filteredIdeas = ideas.filter((idea) => {
    const query = searchQuery.toLowerCase();
    return (
      idea.title.toLowerCase().includes(query) ||
      idea.desc.toLowerCase().includes(query) ||
      idea.category.toLowerCase().includes(query) ||
      idea.type.toLowerCase().includes(query) ||
      idea.techStack.some((tech) => tech.toLowerCase().includes(query))
    );
  });

  const renderIcon = (iconName: string) => {
    const classStyle = "w-5 h-5 text-titanium-starlight";
    switch (iconName) {
      case "HeartPulse":
        return <HeartPulse className={classStyle} />;
      case "MapPin":
        return <MapPin className={classStyle} />;
      case "Target":
        return <Target className={classStyle} />;
      case "Camera":
        return <Camera className={classStyle} />;
      default:
        return <Sparkles className={classStyle} />;
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
        <Header />
        <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow flex items-center justify-center text-center">
          <p className="text-titanium-starlight font-mono text-xs uppercase tracking-widest animate-pulse">
            COMPILING LAB INSTRUMENTS...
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

      {/* Global Navigation */}
      <Header />

      <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        {/* Page Title */}
        <div className="text-center mb-12">
          <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.3em] block mb-4">
            CREATIVE SANDBOX
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-6 uppercase">
            IDEAS & EXPERIMENTS
          </h1>
          <p className="text-space-gray font-mono text-xs sm:text-sm max-w-xl mx-auto uppercase tracking-widest leading-relaxed">
            Exploring upcoming architectures, AI-integrated workflows, and procedurally compiled experimental prototypes.
          </p>
        </div>

        {/* Search Bar - Premium Pill */}
        <div className="max-w-xl mx-auto mb-16 relative">
          <div className="relative flex items-center">
            <Search className="absolute left-5 w-4 h-4 text-space-gray pointer-events-none" />
            <input
              type="text"
              placeholder="SEARCH PROJECT OR TECH STACK..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 rounded-full bg-black/[0.01] hover:bg-black/[0.02] focus:bg-white border border-black/15 focus:border-black/40 focus:outline-none font-mono text-xs uppercase tracking-widest text-foreground placeholder:text-space-gray/60 transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.01)] focus:shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-5 p-1 rounded-full text-space-gray hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          
          <div className="flex justify-between items-center mt-3 px-4 font-mono text-[9px] text-space-gray uppercase tracking-widest">
            <span>Query Matches: {filteredIdeas.length}</span>
            <span className="flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Filters Active
            </span>
          </div>
        </div>

        {/* Ideas Grid */}
        {filteredIdeas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.map((idea, idx) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex"
              >
                <Link href={`/ideas/${idea.id}`} className="w-full flex h-full group">
                  <TiltCard
                    className="neumorphic-3d-raised w-full overflow-hidden flex flex-col justify-between cursor-pointer"
                    maxRotate={4}
                  >
                    <div className="flex flex-col h-full justify-between w-full">
                      {/* Visual Cover Image */}
                      <div className="relative w-full aspect-video sm:aspect-[16/10] bg-black/5 overflow-hidden border-b border-black/5">
                        <img
                          src={`/myIdeas/${idea.id}.png`}
                          alt={idea.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <div className="p-6 flex-grow flex flex-col justify-between">
                        <div>
                          {/* Header details */}
                          <div className="flex justify-between items-center mb-4 font-mono text-[9px] text-space-gray tracking-widest">
                            <span className="flex items-center gap-1.5 uppercase font-bold text-titanium-starlight">
                              {renderIcon(idea.icon)}
                              <span>{idea.category}</span>
                            </span>
                            <span className="border border-black/10 px-2 py-0.5 rounded-md uppercase text-[8px]">
                              {idea.status}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-lg font-extrabold text-foreground uppercase group-hover:text-titanium-starlight transition-colors duration-300 mb-2">
                            {idea.title}
                          </h3>

                          {/* Description */}
                          <p className="text-space-gray text-xs leading-relaxed mb-6 line-clamp-3">
                            {idea.desc}
                          </p>
                        </div>

                        <div>
                          {/* Tech Stack */}
                          <div className="flex flex-wrap gap-1 mb-6">
                            {idea.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[9px] bg-black/[0.01] text-space-gray border border-black/[0.05] px-2.5 py-0.5 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* CTA button */}
                          <div className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-black/[0.02] border border-black/[0.05] text-[10px] font-mono font-extrabold uppercase tracking-widest text-space-gray group-hover:text-foreground group-hover:border-black/[0.1] group-hover:bg-black/[0.04] transition-all duration-300">
                            <Layers className="w-3.5 h-3.5" />
                            <span>INSPECT ARTIFACT</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-black/10 rounded-3xl p-6 max-w-md mx-auto">
            <p className="font-mono text-xs uppercase text-space-gray tracking-widest">
              NO COMPILING MODULES MATCHED YOUR SEARCH INQUIRY.
            </p>
          </div>
        )}
      </div>

      {/* Global Footer */}
      <Footer />
    </main>
  );
}
