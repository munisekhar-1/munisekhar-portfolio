"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award, Briefcase, Calendar, GraduationCap, Zap, Star, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import TiltCard from "./TiltCard";

interface TimelineItem {
  id: number;
  type: "work" | "education" | "milestone";
  title: string;
  subtitle: string;
  date: string;
  description: string;
  icon: string;
  tags: string[];
}

interface SummitItem {
  id: number;
  img: string;
  title: string;
  description: string;
}

export default function AboutMe() {
  const [selectedPhoto, setSelectedPhoto] = useState<SummitItem | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [summitData, setSummitData] = useState<SummitItem[]>([]);
  const [timelineData, setTimelineData] = useState<TimelineItem[]>([]);
  const [loadingSummit, setLoadingSummit] = useState(true);
  const [loadingTimeline, setLoadingTimeline] = useState(true);
  const [experienceYears, setExperienceYears] = useState("1.6");

  // Dynamically fetch Google Cloud Summit 2026 data and central timeline data
  useEffect(() => {
    // Calculate exact experience dynamically from Plutos One start date (Jan 2, 2025)
    const plutosStartDate = new Date("2025-01-02");
    const currentDate = new Date();
    const plutosYears = (currentDate.getTime() - plutosStartDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    setExperienceYears(plutosYears.toFixed(1));
    fetch("/google-cloud-summit/2026/data.json")
      .then((res) => res.json())
      .then((data: SummitItem[]) => {
        setSummitData(data);
        setLoadingSummit(false);
      })
      .catch((err) => {
        console.error("Error loading Google Cloud Summit data JSON:", err);
        setLoadingSummit(false);
      });

    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.timelineData) {
          setTimelineData(data.timelineData);
        }
        setLoadingTimeline(false);
      })
      .catch((err) => {
        console.error("Error loading central timeline data JSON:", err);
        setLoadingTimeline(false);
      });
  }, []);

  const handleNextPhoto = () => {
    if (summitData.length === 0) return;
    setCarouselIndex((prev) => (prev + 1) % summitData.length);
  };

  const handlePrevPhoto = () => {
    if (summitData.length === 0) return;
    setCarouselIndex((prev) => (prev - 1 + summitData.length) % summitData.length);
  };

  const renderTimelineIcon = (iconName: string) => {
    switch (iconName) {
      case "Briefcase":
        return <Briefcase className="w-5 h-5 text-space-gray group-hover:text-foreground transition-colors" />;
      case "Star":
        return <Star className="w-5 h-5 text-titanium-starlight group-hover:text-foreground transition-colors" />;
      case "GraduationCap":
        return <GraduationCap className="w-5 h-5 text-space-gray group-hover:text-foreground transition-colors" />;
      case "Zap":
        return <Zap className="w-5 h-5 text-titanium-starlight group-hover:text-foreground transition-colors" />;
      default:
        return <Award className="w-5 h-5 text-space-gray group-hover:text-foreground transition-colors" />;
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center overflow-hidden border-t border-black/5"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block mb-2">
              02 // Professional Story
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase">
              {experienceYears} Years Experience
            </h2>
            {/* Sleek Golden-Starlight Progress Line & Badges */}
            <div className="flex flex-col gap-3 mt-4">
              <div className="relative w-48 h-[2px] bg-black/[0.06] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-titanium-starlight via-orange-300 to-transparent rounded-full"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-black/[0.02] border border-black/5 text-[9px] font-mono font-bold tracking-widest text-space-gray uppercase">
                  BBPS BOU & COU
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-black/[0.02] border border-black/5 text-[9px] font-mono font-bold tracking-widest text-space-gray uppercase">
                  NPCI Payment Rails
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-black/[0.02] border border-black/5 text-[9px] font-mono font-bold tracking-widest text-space-gray uppercase">
                  Kafka Stream Broker
                </span>
              </div>
            </div>
          </div>
          <p className="text-space-gray font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Mapping a timeline of fintech innovation, database systems, and secure transaction scaling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Bio & Google Cloud Summit 2026 Feature Gallery */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Professional Bio Card */}
            <TiltCard className="neumorphic-3d-raised rounded-3xl" maxRotate={4}>
              <div className="p-6 sm:p-8 relative overflow-hidden group select-text">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-200/10 via-yellow-100/5 to-transparent blur-2xl pointer-events-none" />
                
                <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block mb-3">
                  CORE INTELLIGENCE // ARCHITECT
                </span>
                <h3 className="text-2xl font-black text-black tracking-tight uppercase mb-4">
                  Munisekhar Udavalapati
                </h3>
                <p className="text-space-gray text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  A high-throughput Backend & Fintech Core Architect specializing in secure transaction rails, real-time message brokers, and self-healing cloud architectures. Engineered NPCI-integrated BBPS microservices processing high-concurrency transactions with absolute reliability.
                </p>

                <div className="grid grid-cols-2 gap-4 border-t border-black/5 pt-6">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-space-gray block mb-1">Focus</span>
                    <span className="text-[11px] font-bold text-black uppercase tracking-wide">Fintech & Ledgers</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-space-gray block mb-1">Location</span>
                    <span className="text-[11px] font-bold text-black uppercase tracking-wide">Bangalore, India</span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Google Cloud Summit 2026 Gallery */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-1">
                <div>
                  <span className="text-titanium-starlight font-mono text-[10px] uppercase tracking-[0.25em] block">
                    FEATURED GALLERY // 2026
                  </span>
                  <h3 className="text-lg font-black text-black tracking-tight uppercase mt-0.5">
                    Google Cloud Summit
                  </h3>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevPhoto}
                    className="p-1.5 rounded-full bg-black/5 border border-black/5 hover:bg-black/10 hover:scale-105 active:scale-95 transition-all text-space-gray"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextPhoto}
                    className="p-1.5 rounded-full bg-black/5 border border-black/5 hover:bg-black/10 hover:scale-105 active:scale-95 transition-all text-space-gray"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Carousel Frame */}
              {loadingSummit ? (
                <div className="h-64 rounded-3xl bg-black/5 border border-black/5 flex items-center justify-center text-space-gray font-mono text-xs uppercase tracking-widest">
                  LOADING SUMMIT GRAPHICS...
                </div>
              ) : summitData.length > 0 ? (
                <div className="relative group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm p-3">
                  <div 
                    className="relative aspect-video w-full rounded-2xl overflow-hidden bg-zinc-950 cursor-pointer"
                    onClick={() => setSelectedPhoto(summitData[carouselIndex])}
                  >
                    {/* Slide Image */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={carouselIndex}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={`/google-cloud-summit/2026/${summitData[carouselIndex].img}`}
                          alt={summitData[carouselIndex].title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    {/* Enlarge Hover Cue */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-black/25 backdrop-blur-[2px]">
                      <div className="px-4 py-2 rounded-full bg-white/90 text-black text-[10px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" />
                        Enlarge Image
                      </div>
                    </div>

                    {/* Photo Title Overlay inside Image */}
                    <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                      <span className="text-titanium-starlight font-mono text-[9px] uppercase tracking-wider block mb-0.5">
                        Slide {carouselIndex + 1} of {summitData.length}
                      </span>
                      <h4 className="text-white text-xs sm:text-sm font-extrabold tracking-tight uppercase leading-snug drop-shadow-sm truncate">
                        {summitData[carouselIndex].title}
                      </h4>
                    </div>
                  </div>

                  {/* Below-image Description Box */}
                  <div className="p-3 select-text">
                    <p className="text-space-gray text-[11.5px] leading-relaxed line-clamp-2 h-9">
                      {summitData[carouselIndex].description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="h-64 rounded-3xl bg-black/5 border border-black/5 flex items-center justify-center text-space-gray font-mono text-xs uppercase tracking-widest">
                  NO GALLERY DATA FOUND
                </div>
              )}
            </div>
          </div>
          {/* Right Column: Scroll-Reactive Timeline */}
          <div className="lg:col-span-7 relative">
            {/* Elegant Vertical Line */}
            <div className="absolute left-6 top-3 bottom-3 w-[1px] bg-gradient-to-b from-black/15 via-black/5 to-transparent" />

            <div className="space-y-10 pl-1">
              {loadingTimeline ? (
                <div className="text-space-gray font-mono text-xs uppercase tracking-widest p-6 text-center">
                  LOAD CORE TIMELINE LOGS...
                </div>
              ) : (
                timelineData.map((item) => (
                  <div key={item.id} className="relative pl-14 sm:pl-16 group">
                    {/* Outer Orbit Bullet */}
                    <div className="absolute left-[18px] top-1.5 w-2 h-2 rounded-full border border-black/15 bg-white flex items-center justify-center group-hover:scale-125 transition-transform duration-300 z-10 shadow-[0_0_8px_rgba(0,0,0,0.05)]">
                      <div className="w-1 h-1 rounded-full bg-black" />
                    </div>

                    {/* Card Panel - Neumorphic 3D Style */}
                    <TiltCard className="neumorphic-3d-raised rounded-3xl" maxRotate={6}>
                      <div className="p-5 relative overflow-hidden group select-text">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-black/[0.01] to-transparent pointer-events-none" />

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-lg bg-black/5 border border-black/5 text-foreground transition-colors group-hover:bg-white/70">
                              {renderTimelineIcon(item.icon)}
                            </div>
                            <div>
                              <h4 className="font-extrabold text-foreground text-sm sm:text-base tracking-tight uppercase">
                                {item.title}
                              </h4>
                              <span className="text-space-gray font-mono text-[10px] tracking-wider uppercase block">
                                {item.subtitle}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-space-gray font-mono text-[9px] bg-black/[0.02] px-2.5 py-1 rounded-full border border-black/5 uppercase tracking-widest">
                            <Calendar className="w-3 h-3" />
                            <span>{item.date}</span>
                          </div>
                        </div>

                        <p className="text-space-gray text-xs leading-relaxed mb-4">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[9px] uppercase tracking-wider bg-black/[0.03] text-space-gray border border-black/5 px-2.5 py-0.5 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox / Modal for enlarge slide image */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-50 flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ cubicBezier: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.5)] flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative aspect-video w-full bg-black border-b border-white/5">
                <Image
                  src={`/google-cloud-summit/2026/${selectedPhoto.img}`}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-white hover:text-black transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Descriptions */}
              <div className="p-6 md:p-8 text-white">
                <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.25em] block mb-2">
                  GOOGLE CLOUD SUMMIT 2026 // SLIDE DETECTOR
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3 uppercase">
                  {selectedPhoto.title}
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                  {selectedPhoto.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
