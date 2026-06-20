"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import TiltCard from "../../components/TiltCard";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Maximize2, Calendar, MapPin, X, Sparkles, Sliders, Server, HardDrive, Cpu } from "lucide-react";

interface SummitItem {
  id: number;
  img: string;
  title: string;
  description: string;
}

export default function GoogleCloudSummitPage() {
  const [summitData, setSummitData] = useState<SummitItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<SummitItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch slide database dynamically from data.json
  useEffect(() => {
    fetch("/google-cloud-summit/2026/data.json")
      .then((res) => res.json())
      .then((data: SummitItem[]) => {
        setSummitData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading summit data JSON:", err);
        setLoading(false);
      });
  }, []);

  const stats = [
    { label: "AI SCALING CAPACITY", value: "10,000+ Agents", icon: Cpu },
    { label: "ZERO ETL PIPELINE", value: "AlloyDB + BigQuery", icon: Server },
    { label: "CONCURRENCY TARGET", value: "250 RPS Throughput", icon: HardDrive }
  ];

  return (
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
      {/* Soft warm terracotta background highlights */}
      <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(201,100,66,0.04)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(201,100,66,0.04)_0%,transparent_60%)] pointer-events-none" />

      {/* Global navbar */}
      <Header />

      <div className="max-w-6xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/evnts"
            className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold text-space-gray hover:text-foreground uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-titanium-starlight" />
            <span>Back to Events Portal</span>
          </Link>
        </div>

        {/* Summit Heading Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 border-b border-black/5 pb-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center gap-1 text-[9px] font-mono font-extrabold text-titanium-starlight bg-titanium-starlight/10 border border-titanium-starlight/20 px-2.5 py-0.5 rounded-full uppercase tracking-widest animate-pulse">
                <Sparkles className="w-3 h-3" /> Builder Connect India
              </span>
              <span className="flex items-center gap-1 font-mono text-[9px] text-space-gray uppercase tracking-widest">
                <Calendar className="w-3 h-3" /> June 2026
              </span>
              <span className="flex items-center gap-1 font-mono text-[9px] text-space-gray uppercase tracking-widest">
                <MapPin className="w-3 h-3" /> New Delhi, India
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase mb-4">
              GOOGLE CLOUD SUMMIT
            </h1>
            <p className="text-space-gray text-xs sm:text-sm leading-relaxed max-w-2xl">
              Analyzing deep integration parameters of the Autonomous AI Era. This portal archives actual live dashboards, architecture slides, credentials, and hands-on exercises completed during the 2026 Builder Connect Summit, detailing BigQuery ML model building, vector similarity searches, and AlloyDB pipelines.
            </p>
          </div>

          {/* Quick Metrics Grid */}
          <div className="lg:col-span-4 w-full grid grid-cols-1 gap-3">
            {stats.map((stat, sIdx) => {
              const Icon = stat.icon;
              return (
                <div key={sIdx} className="neumorphic-3d-inset p-4 rounded-2xl flex items-center gap-4">
                  <div className="p-2 rounded-xl bg-black/[0.02] border border-black/5 text-titanium-starlight shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-space-gray block uppercase tracking-widest mb-0.5">
                      {stat.label}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold font-mono text-foreground uppercase">
                      {stat.value}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Image Grid */}
        {loading ? (
          <div className="text-center py-24 text-space-gray font-mono text-xs uppercase tracking-widest">
            SYNCHRONIZING SUMMIT REGISTRIES...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {summitData.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex"
              >
                <TiltCard
                  className="neumorphic-3d-raised w-full group relative cursor-pointer flex flex-col justify-between"
                  maxRotate={6}
                >
                  <div onClick={() => setSelectedItem(item)} className="w-full h-full flex flex-col justify-between text-left">
                    {/* Image Container (NO Grayscale filters, full color!) */}
                    <div className="relative aspect-[4/3] w-full bg-zinc-900 overflow-hidden relative border-b border-black/5">
                      <Image
                        src={`/google-cloud-summit/2026/${item.img}`}
                        alt=""
                        fill
                        sizes="(max-w-768px) 100vw, 350px"
                        className="object-cover object-center transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-85" />
                      
                      {/* Hover icon */}
                      <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-md text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Info Text */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] font-mono text-titanium-starlight uppercase tracking-widest mb-1.5 block">
                          EXHIBIT_0{item.id} // SECURE ARCHIVE
                        </span>
                        <h3 className="text-sm sm:text-base font-extrabold text-foreground group-hover:text-titanium-starlight transition-colors leading-tight uppercase mb-2">
                          {item.title}
                        </h3>
                        <p className="text-space-gray text-[11px] leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Detail overlay modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-50 flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ cubicBezier: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-neutral-950 border border-white/10 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.5)] flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative aspect-video w-full bg-black border-b border-white/5">
                <Image
                  src={`/google-cloud-summit/2026/${selectedItem.img}`}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-white hover:text-black transition-colors"
                aria-label="Close detail modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Description Drawer Box */}
              <div className="p-6 md:p-8 text-white">
                <span className="font-mono text-[9px] text-titanium-starlight uppercase tracking-[0.25em] block mb-2">
                  EXHIBIT_0{selectedItem.id} // GOOGLE CLOUD SUMMIT 2026
                </span>
                <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight mb-3 uppercase text-zinc-100">
                  {selectedItem.title}
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global footer */}
      <Footer />
    </main>
  );
}
