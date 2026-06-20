"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 sm:px-12 md:px-24 py-24 overflow-hidden bg-background"
    >
      {/* Background elegant golden radial starlight sunburst centered behind the portrait */}
      <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-200/35 via-yellow-100/25 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* 1. DESKTOP COHESIVE EDITORIAL GRID (lg screens) */}
      <div className="hidden lg:grid max-w-6xl w-full grid-cols-12 gap-8 items-center relative z-10 mt-8 h-[600px]">
        
        {/* Back-layer floating cursive text greeting: "Hey, there" */}
        <div className="absolute top-[12%] left-0 w-full flex justify-between items-center px-12 select-none pointer-events-none z-0">
          <span className="font-serif-elegant italic text-8xl xl:text-[145px] text-black/85 leading-none">
            Hey,
          </span>
          <span className="font-serif-elegant italic text-8xl xl:text-[145px] text-black/85 leading-none">
            there
          </span>
        </div>

        {/* LEFT COLUMN: Status Pill & Big Headline (Cohesive Sans-Serif) */}
        <div className="col-span-4 flex flex-col justify-between h-full py-6 z-20">
          {/* Top: Blinking status capsule pill */}
          <div className="flex items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-black/5 bg-white shadow-sm text-black text-[11px] font-sans font-bold tracking-wide"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-titanium-starlight opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-titanium-starlight" />
              </span>
              <span>I am a Software Engineer at Plutos One. I don't stop when I am tired. I stop when I am done.</span>
            </motion.div>
          </div>

          {/* Bottom: Generously spaced name header */}
          <div className="flex flex-col select-text">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="font-sans text-[68px] xl:text-[78px] font-black tracking-tighter leading-[0.85] text-black"
            >
              I AM
              <br />
              MUNISEKHAR
            </motion.h1>
          </div>
        </div>

        {/* CENTER COLUMN: Symmetrical Layout Placeholder */}
        <div className="col-span-4 flex justify-center items-center h-full relative z-10 pointer-events-none select-none">
          <div className="relative w-[360px] h-[360px] xl:w-[410px] xl:h-[410px] overflow-visible" />
        </div>

        {/* RIGHT COLUMN: Mini description, Stacked metrics */}
        <div className="col-span-4 flex flex-col justify-between items-end h-full py-6 z-20 text-right">
          {/* Top: Description Summary */}
          <div className="max-w-[240px] h-auto max-h-none text-right">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-[12px] text-space-gray leading-normal font-semibold text-right h-auto max-h-none"
              style={{ lineHeight: "1.4" }}
            >
              Building high-throughput ledger microservices and resilient fintech infrastructure for seamless NPCI payments.
            </motion.p>
          </div>

          {/* Bottom: Cohesive details & Symmetrical metrics block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-col items-end text-right"
          >
            <h2 className="font-sans text-2xl xl:text-3xl font-black text-black leading-none uppercase tracking-tight mb-8">
              Contributions & Innovations
              <br />
            </h2>

            {/* Contributions & Innovations */}
            <div className="flex flex-col gap-5 items-end text-right">
              <div className="flex flex-col items-end">
                <div className="flex flex-col gap-2.5 items-end mt-3 max-w-md select-text">
                  <div className="flex items-center gap-2 justify-end">
                    <span className="font-sans text-[9.5px] font-bold text-space-gray uppercase tracking-widest leading-none">
                      BBPS (Bharat Bill Payment System) — BOU & COU
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-titanium-starlight" />
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="font-sans text-[9.5px] font-bold text-space-gray uppercase tracking-widest leading-none">
                      AI Chatbots & 10+ Deployed Applications
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-titanium-starlight" />
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="font-sans text-[9.5px] font-bold text-space-gray uppercase tracking-widest leading-none">
                      End-to-End Deployments & Development
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-titanium-starlight" />
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="font-sans text-[9.5px] font-bold text-space-gray uppercase tracking-widest leading-none">
                      Critical Issue Troubleshooting & Resolution
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-titanium-starlight" />
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>

      {/* 2. MOBILE & TABLET COHESIVE LAYOUT (sm, md screens) */}
      <div className="lg:hidden flex flex-col items-center w-full max-w-xl gap-8 mt-12 text-center z-10">
        
        {/* Blinking status capsule pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/5 bg-white shadow-sm text-black text-[10px] font-sans font-bold tracking-wide"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-titanium-starlight opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-titanium-starlight" />
          </span>
          <span>Available for new opportunities</span>
        </motion.div>

        {/* Elegant unified typography headline */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-serif-elegant italic text-6xl sm:text-7xl text-black">
            Hey, there
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none text-black mt-2 select-text">
            I AM MUNISEKHAR
          </h1>
          <h2 className="font-sans text-sm sm:text-base font-extrabold tracking-widest text-titanium-starlight uppercase mt-1">
            Fintech Core Architect
          </h2>
        </div>

        {/* Mobile/Tablet Symmetrical Layout Placeholder */}
        <div className="relative w-64 h-64 sm:w-76 sm:h-76 flex justify-center items-center my-2 pointer-events-none select-none">
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 overflow-visible" />
        </div>

        {/* Subtitle / summary paragraph */}
        <p 
          className="font-sans text-xs text-space-gray leading-normal font-semibold max-w-sm px-4 h-auto max-h-none"
          style={{ lineHeight: "1.4" }}
        >
          Building high-throughput ledger microservices and resilient fintech infrastructure for seamless NPCI payments.
        </p>

        {/* Mobile metrics layout */}
        <div className="grid grid-cols-3 gap-4 w-full border-t border-black/5 pt-6 mt-2 select-text">
          <div className="flex flex-col items-center">
            <span className="font-sans text-xl font-black text-black">0%</span>
            <span className="font-sans text-[8px] font-bold text-space-gray uppercase tracking-wider mt-0.5">
              BBPS Errors
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans text-xl font-black text-black">10000+</span>
            <span className="font-sans text-[8px] font-bold text-space-gray uppercase tracking-wider mt-0.5">
              Daily Txns
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans text-xl font-black text-black">99.9%</span>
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
