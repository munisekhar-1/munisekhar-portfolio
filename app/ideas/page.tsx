"use client";

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowRight, BookOpen, Layers } from "lucide-react";

export default function IdeasPage() {
  return (
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-titanium-starlight/20 selection:text-foreground">
      <Header />

      <div className="max-w-3xl mx-auto w-full px-6 sm:px-12 py-36 z-10 flex-grow flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.3em] block mb-4">
          ARCHIVE UPDATED
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4 uppercase">
          IDEAS ARCHIVE RETIRED
        </h1>
        <p className="text-space-gray text-sm sm:text-base max-w-lg leading-relaxed mb-10">
          Previous experimental ideas have been cleared. Explore the latest AI engineering articles and active production builds instead.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white hover:bg-titanium-starlight hover:text-black font-sans text-xs font-bold tracking-wide transition-all duration-300 shadow-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read AI &amp; Tech Journal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 hover:bg-white border border-black/10 text-foreground font-sans text-xs font-bold tracking-wide transition-all duration-300 shadow-sm"
          >
            <Layers className="w-4 h-4 text-titanium-starlight" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
