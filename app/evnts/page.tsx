"use client";

import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TiltCard from "../components/TiltCard";
import Image from "next/image";
import Link from "next/link";
import { Award, Calendar, MapPin, ArrowRight, Sparkles, FileCheck, ShieldCheck, Cpu } from "lucide-react";

export default function EventsPage() {
  const events = [
    {
      id: "google-cloud-summit",
      title: "Google Cloud Summit India",
      sub: "Builder Connect Keynote & Showcases",
      date: "JUNE 2026",
      location: "NEW DELHI, INDIA",
      img: "WhatsApp Image 2026-06-18 at 9.40.27 PM.jpeg", // High-fidelity, real color photo of Munisekhar
      description: "Explored state-of-the-art vector similarity search, serverless agents scaling, BigQuery ML model architectures, and AlloysDB Zero ETL telemetry.",
      slug: "/evnts/google-cloud-summit",
      featured: true,
      tags: ["GEN AI", "VECTOR SEARCH", "BIGQUERY ML", "SERVERLESS AGENTS"]
    },
    {
      id: "bbps-npci-certification",
      title: "NPCI BBPS Core Integration validation",
      sub: "National Payments Corporation of India",
      date: "OCTOBER 2025",
      location: "MUMBAI, INDIA",
      icon: ShieldCheck,
      description: "Validated transaction safety buffers, high-throughput bill payment queues, and secure BBPS web services for Plutos One with zero integration errors.",
      tags: ["FINTECH", "BBPS", "NPCI", "TRANSACTION SAFETY"]
    },
    {
      id: "aws-cloud-scaling-workshop",
      title: "AWS Cloud Infrastructure Scaling",
      sub: "Advanced DevOps & Kubernetes Grid Hands-On",
      date: "FEBRUARY 2025",
      location: "BANGALORE, INDIA",
      icon: Cpu,
      description: "Successfully configured self-healing EKS node groups, multi-region database failovers, and auto-scaling telemetry scripts to handle high traffic surges.",
      tags: ["AWS", "EKS KUBERNETES", "TELEMETRY", "DEVOPS"]
    }
  ];

  return (
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
      {/* Background spot gradients */}
      <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(201,100,66,0.03)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(201,100,66,0.03)_0%,transparent_60%)] pointer-events-none" />

      {/* Persistent global navbar */}
      <Header />

      <div className="max-w-4xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.3em] block mb-4">
            REGISTRY NODES
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-6 uppercase">
            EVENTS & CONNECTS
          </h1>
          <p className="text-space-gray font-mono text-xs sm:text-sm max-w-xl mx-auto uppercase tracking-widest leading-relaxed">
            A comprehensive journal of summit keynotes, professional credentials, and cloud architectural validations.
          </p>
        </div>

        {/* Featured Card & Events list */}
        <div className="space-y-8">
          {events.map((event, idx) => {
            const IconComponent = event.icon;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex"
              >
                <TiltCard className="neumorphic-3d-raised w-full p-6 md:p-8 group relative flex flex-col md:flex-row gap-6 md:gap-8 justify-between items-stretch" maxRotate={4}>
                  {/* Visual glow element */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-titanium-starlight/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  {/* Left section: Info */}
                  <div className="flex-grow flex flex-col justify-between text-left">
                    <div>
                      {/* Meta headers */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-[9px] font-mono text-space-gray uppercase tracking-widest border-b border-black/[0.05] pb-4">
                        {event.featured && (
                          <span className="flex items-center gap-1 font-extrabold text-titanium-starlight">
                            <Sparkles className="w-3 h-3" />
                            <span>FEATURED EVENT</span>
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{event.date}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{event.location}</span>
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mb-1 group-hover:text-titanium-starlight transition-colors uppercase leading-tight">
                        {event.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-mono font-bold text-space-gray uppercase tracking-wider mb-4">
                        {event.sub}
                      </p>
                      <p className="text-space-gray text-xs sm:text-sm leading-relaxed mb-6 max-w-xl">
                        {event.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6 md:mb-0">
                      {event.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9px] uppercase tracking-widest bg-black/[0.02] border border-black/5 px-2.5 py-1 rounded-md text-space-gray"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right section: Image (if featured) or Icon */}
                  {event.featured && event.img ? (
                    <div className="w-full md:w-56 aspect-[4/3] md:aspect-auto md:h-auto rounded-2xl overflow-hidden bg-zinc-900 border border-black/5 relative shrink-0">
                      <Image
                        src={`/google-cloud-summit/2026/${event.img}`}
                        alt=""
                        fill
                        sizes="(max-w-768px) 100vw, 250px"
                        className="object-cover object-center transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
                        <Link
                          href={event.slug || "#"}
                          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/95 text-black hover:bg-black hover:text-white text-[9px] font-mono font-extrabold tracking-widest uppercase transition-all shadow-md"
                        >
                          <span>EXPLORE PORTAL</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full md:w-56 rounded-2xl bg-black/[0.01] border border-black/[0.04] p-6 flex flex-col justify-center items-center gap-3 text-center shrink-0">
                      {IconComponent && (
                        <IconComponent className="w-8 h-8 text-titanium-silver/40 group-hover:text-titanium-starlight group-hover:scale-110 transition-all duration-300" />
                      )}
                      <span className="font-mono text-[9px] font-extrabold text-space-gray tracking-widest uppercase">
                        CREDENTIAL RECORD
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[9px] text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-widest font-extrabold">
                        <FileCheck className="w-3 h-3" /> Verified
                      </span>
                    </div>
                  )}
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Persistent global footer */}
      <Footer />
    </main>
  );
}
