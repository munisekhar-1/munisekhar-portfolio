"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import TiltCard from "../../components/TiltCard";
import { ArrowLeft, Sparkles, Layers, Activity, HeartPulse, MapPin, Target, Camera } from "lucide-react";

interface IdeaProject {
  id: number;
  title: string;
  type: string;
  category: string;
  status: string;
  desc: string;
  techStack: string[];
  icon: string;
  metrics: string;
}

export default function IdeaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const ideaId = parseInt(resolvedParams.id, 10);

  const [idea, setIdea] = useState<IdeaProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.myIdeas) {
          const found = data.myIdeas.find((item: any) => item.id === ideaId);
          if (found) {
            setIdea(found);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading creative sandbox idea:", err);
        setLoading(false);
      });
  }, [ideaId]);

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
            RETRIEVING SECURE LAB CORE...
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!idea) {
    return (
      <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
        <Header />
        <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow flex flex-col items-center justify-center text-center">
          <p className="text-space-gray font-mono text-xs uppercase tracking-widest mb-6">
            SYSTEM FAILURE // PROJECT ID NOT ENROLLED IN REGISTRY
          </p>
          <Link
            href="/ideas"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-black text-white hover:bg-titanium-starlight hover:text-black font-sans text-xs font-bold tracking-wide transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Sandbox</span>
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
      {/* Background spotlights */}
      <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />

      {/* Navigation */}
      <Header />

      <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        {/* Back navigation button */}
        <div className="mb-12">
          <Link
            href="/ideas"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-space-gray hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Lab Sandbox</span>
          </Link>
        </div>

        {/* Detailed Layout - Premium Split Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column: Image Container with Tilt */}
          <div className="lg:col-span-7">
            <TiltCard className="neumorphic-3d-raised rounded-3xl overflow-hidden" maxRotate={3}>
              <div className="relative w-full aspect-video sm:aspect-[16/10] bg-black/5 flex items-center justify-center">
                <img
                  src={`/myIdeas/${idea.id}.png`}
                  alt={idea.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Dynamic Text Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="apple-card rounded-3xl p-8 shadow-sm">
              {/* Category tag */}
              <span className="font-mono text-[9px] text-titanium-starlight uppercase tracking-[0.25em] mb-4 flex items-center gap-1.5">
                {renderIcon(idea.icon)}
                <span>{idea.category}</span>
              </span>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground uppercase mb-3 leading-tight">
                {idea.title}
              </h1>

              {/* Subtitle status row */}
              <div className="flex gap-2 items-center mb-6 font-mono text-[10px] text-space-gray border-b border-black/5 pb-4">
                <span className="uppercase">{idea.type}</span>
                <span>|</span>
                <span className="border border-black/15 px-2 py-0.5 rounded text-[8px] uppercase">
                  {idea.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-space-gray text-xs sm:text-sm leading-relaxed mb-8">
                {idea.desc}
              </p>

              {/* System Telemetry Metrics */}
              <div className="mb-8 neumorphic-3d-inset p-5 rounded-2xl">
                <span className="font-mono text-[9px] font-extrabold text-foreground uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-titanium-starlight" />
                  SYSTEM TELEMETRY SUMMARY
                </span>
                <p className="font-mono text-[10px] sm:text-xs text-space-gray uppercase tracking-wider leading-relaxed">
                  {idea.metrics}
                </p>
              </div>

              {/* Tech stack tags */}
              <div>
                <span className="font-mono text-[9px] text-space-gray block uppercase tracking-widest mb-3">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {idea.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[9px] bg-black/[0.01] text-space-gray border border-black/[0.05] px-3 py-1 rounded-md uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Global Footer */}
      <Footer />
    </main>
  );
}
