"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 sm:px-12 md:px-24 py-24 overflow-hidden bg-transparent"
    >
      {/* Background golden radial starlight sunburst centered behind the portrait */}
      <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-gradient-to-r from-orange-200/35 via-amber-100/25 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* 1. DESKTOP COHESIVE EDITORIAL GRID (lg screens) */}
      <div className="hidden lg:grid max-w-6xl w-full grid-cols-12 gap-8 items-center relative z-10 mt-8 h-[600px]">
        {/* Back-layer floating cursive text greeting */}
        <div className="absolute top-[11%] left-0 w-full flex justify-between items-center px-12 select-none pointer-events-none z-0">
          <span className="font-serif-elegant italic text-8xl xl:text-[145px] text-black/85 leading-none">
            Hey,
          </span>
          <span className="font-serif-elegant italic text-8xl xl:text-[145px] text-black/85 leading-none">
            there
          </span>
        </div>

        {/* LEFT COLUMN: Status Pill, Headline & CTAs */}
        <div className="col-span-4 flex flex-col justify-between h-full py-6 z-20">
          <div className="flex items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-black/10 bg-white/85 backdrop-blur-md shadow-sm text-foreground text-[11px] font-sans font-bold tracking-wide"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-titanium-starlight opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-titanium-starlight" />
              </span>
              <span>Backend &amp; AI Systems Engineer &bull; Plutos One</span>
            </motion.div>
          </div>

          <div className="flex flex-col gap-6 select-text">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="font-sans text-[64px] xl:text-[74px] font-black tracking-tighter leading-[0.88] text-foreground"
            >
              I AM
              <br />
              MUNISEKHAR
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white hover:bg-titanium-starlight hover:text-black font-sans text-xs font-bold tracking-wide transition-all duration-300 shadow-sm"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/80 hover:bg-white border border-black/10 text-foreground font-sans text-xs font-bold tracking-wide transition-all duration-300 shadow-sm"
              >
                <BookOpen className="w-3.5 h-3.5 text-titanium-starlight" />
                <span>AI Journal</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* CENTER COLUMN: Symmetrical Layout Placeholder for FloatingPortrait */}
        <div className="col-span-4 flex justify-center items-center h-full relative z-10 pointer-events-none select-none">
          <div className="relative w-[360px] h-[360px] xl:w-[410px] xl:h-[410px] overflow-visible" />
        </div>

        {/* RIGHT COLUMN: Mini description & Highlights */}
        <div className="col-span-4 flex flex-col justify-between items-end h-full py-6 z-20 text-right">
          <div className="max-w-[260px] text-right">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-[13px] text-space-gray leading-relaxed font-medium text-right"
            >
              Architecting high-throughput NPCI/BBPS payment microservices, distributed Kafka pipelines, and compact LLM systems.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-col items-end text-right"
          >
            <h2 className="font-sans text-2xl xl:text-3xl font-black text-foreground leading-none uppercase tracking-tight mb-6">
              Core Focus
            </h2>

            <div className="flex flex-col gap-3 items-end max-w-md select-text">
              {[
                "BBPS (Bharat Bill Payment System) — BOU & COU",
                "CodeMindLM (0.94B) & Agentic MCP Systems",
                "Kafka, BullMQ & Kubernetes Cloud Pipelines",
                "Zero-Downtime Production Troubleshooting",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 justify-end">
                  <span className="font-sans text-[10px] font-bold text-space-gray uppercase tracking-widest leading-none">
                    {item}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-titanium-starlight flex-shrink-0" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. MOBILE & TABLET COHESIVE LAYOUT */}
      <div className="lg:hidden flex flex-col items-center w-full max-w-xl gap-8 mt-12 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/10 bg-white/85 shadow-sm text-foreground text-[10px] font-sans font-bold tracking-wide"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-titanium-starlight opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-titanium-starlight" />
          </span>
          <span>Backend &amp; AI Systems Engineer</span>
        </motion.div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-serif-elegant italic text-6xl sm:text-7xl text-foreground">
            Hey, there
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none text-foreground mt-2 select-text">
            I AM MUNISEKHAR
          </h1>
          <h2 className="font-sans text-xs sm:text-sm font-extrabold tracking-widest text-titanium-starlight uppercase mt-2">
            Fintech &amp; AI Systems Architect
          </h2>
        </div>

        {/* Mobile/Tablet Portrait Spacer */}
        <div className="relative w-64 h-64 sm:w-76 sm:h-76 flex justify-center items-center my-2 pointer-events-none select-none">
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 overflow-visible" />
        </div>

        <p className="font-sans text-xs sm:text-sm text-space-gray leading-relaxed font-medium max-w-sm px-4">
          Architecting high-throughput NPCI/BBPS payment microservices, distributed Kafka pipelines, and compact LLM systems.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white font-sans text-xs font-bold tracking-wide"
          >
            <span>View Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/80 border border-black/10 text-foreground font-sans text-xs font-bold tracking-wide"
          >
            <BookOpen className="w-3.5 h-3.5 text-titanium-starlight" />
            <span>AI Journal</span>
          </Link>
        </div>

        {/* Mobile metrics layout */}
        <div className="grid grid-cols-3 gap-4 w-full border-t border-black/5 pt-6 mt-2 select-text">
          <div className="flex flex-col items-center">
            <span className="font-sans text-xl font-black text-foreground">0%</span>
            <span className="font-sans text-[8px] font-bold text-space-gray uppercase tracking-wider mt-0.5">
              BBPS Errors
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans text-xl font-black text-foreground">100k+</span>
            <span className="font-sans text-[8px] font-bold text-space-gray uppercase tracking-wider mt-0.5">
              Daily Txns
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans text-xl font-black text-foreground">99.9%</span>
            <span className="font-sans text-[8px] font-bold text-space-gray uppercase tracking-wider mt-0.5">
              Uptime
            </span>
          </div>
        </div>
      </div>

      {/* Persistent Floating Scroll Cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer z-20 text-space-gray hover:text-foreground transition-colors duration-300"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-[10px] font-sans uppercase tracking-[0.3em] font-bold">
          SCROLL TO EXPLORE ARCHITECTURE
        </span>
        <ArrowDown className="w-4 h-4 text-titanium-starlight" />
      </motion.div>
    </section>
  );
}
