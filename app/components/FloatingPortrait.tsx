"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";

export default function FloatingPortrait() {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024); // Matches tailwind 'lg' breakpoint
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll();

  // Premium spring physics for highly tactile, responsive feedback
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001
  });

  // Responsive boundary thresholds
  const xValue = isMobile ? "28vw" : "38vw";
  const yValue = isMobile ? "38vh" : "36vh";

  // Translate X quickly in the first 25% of scroll to get out of central reading columns
  const x = useTransform(smoothScrollProgress, [0, 0.25, 1], ["0vw", xValue, xValue]);
  // Translate Y smoothly from top to bottom
  const y = useTransform(smoothScrollProgress, [0, 1], ["0vh", yValue]);

  // Handle scaling down to a nice compact badge
  const scale = useTransform(smoothScrollProgress, [0, 0.25, 1], [1, 0.35, 0.35]);
  
  // Rotate slightly during transition for a subtle, professional tilt (preventing upside-down flip)
  const rotate = useTransform(smoothScrollProgress, [0, 0.25], [0, -5]);

  // Glowing halo starlight backdrop opacity
  const haloOpacity = useTransform(smoothScrollProgress, [0, 0.15], [0, 0.85]);

  // Orbital background opacities (moved to top level to satisfy Rule of Hooks)
  const orbitalOpacity1 = useTransform(smoothScrollProgress, [0, 0.25], [0.8, 0.2]);
  const orbitalOpacity2 = useTransform(smoothScrollProgress, [0, 0.25], [0.8, 0.2]);

  // Pop-Out Glass Orb transforms (moved to top level to satisfy Rule of Hooks)
  const orbBorder = useTransform(smoothScrollProgress, [0, 0.25], ["1px solid rgba(0,0,0,0)", "1px solid rgba(255, 166, 58, 0.3)"]);
  const orbBg = useTransform(smoothScrollProgress, [0, 0.25], ["rgba(255,255,255,0)", "rgba(255, 255, 255, 0.65)"]);
  const orbFilter = useTransform(smoothScrollProgress, [0, 0.25], ["blur(0px)", "blur(12px)"]);
  const orbShadow = useTransform(smoothScrollProgress, [0, 0.25], ["none", "0 15px 35px rgba(140, 130, 115, 0.12)"]);
  const orbOpacity = useTransform(smoothScrollProgress, [0, 0.15], [0, 1]);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
      <motion.div
        style={{
          x,
          y,
          scale,
          rotate,
        }}
        className="pointer-events-auto relative overflow-visible"
      >
        {/* Inner bobbing container: Separates floating loop animation from scroll-linked positioning to prevent transforms conflict and shaking/jitter */}
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotateZ: [0, 0.5, -0.5, 0]
          }}
          transition={{
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: 11, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative overflow-visible"
        >
        {/* Outer glowing gold starlight halo when floating */}
        <motion.div 
          style={{ opacity: haloOpacity }}
          className="absolute inset-[-12px] bg-gradient-to-r from-orange-200/35 via-yellow-100/25 to-transparent rounded-full blur-xl -z-20 pointer-events-none"
        />

        {/* Co-animated orbital background paths that shrink and float along */}
        <motion.div
          style={{ opacity: orbitalOpacity1 }}
          className="absolute inset-[-30px] border border-black/[0.04] rounded-full scale-105 animate-[spin_55s_linear_infinite] pointer-events-none -z-10"
        />
        <motion.div
          style={{ opacity: orbitalOpacity2 }}
          className="absolute inset-[-10px] border border-black/[0.04] rounded-full scale-95 animate-[spin_30s_linear_infinite_reverse] pointer-events-none -z-10"
        />

        <TiltCard 
          overflowHidden={false} 
          className="bg-transparent shadow-none border-none cursor-grab active:cursor-grabbing" 
          maxRotate={8} 
          scaleOnHover={1.02}
        >
          <div className="relative w-[360px] h-[360px] xl:w-[410px] xl:h-[410px] sm:w-72 sm:h-72 w-56 h-56 overflow-visible group">
            {/* Pop-Out Glass Orb Base - fades in and highlights on scroll */}
            <motion.div
              style={{
                border: orbBorder,
                backgroundColor: orbBg,
                backdropFilter: orbFilter,
                boxShadow: orbShadow,
                opacity: orbOpacity,
              }}
              className="absolute inset-2 rounded-full -z-10 pointer-events-none"
            />

            <div className="relative w-full h-full overflow-visible transition-all duration-700 group-hover:scale-[1.03]">
              <Image
                src="/munisekhar.png"
                alt="Munisekhar Udavalapati Portrait"
                fill
                priority
                className="object-contain filter drop-shadow-[18px_18px_36px_rgba(140,130,115,0.35)] drop-shadow-[-18px_-18px_36px_rgba(255,255,255,0.95)] transition-all duration-700 group-hover:rotate-0.5"
              />
            </div>
          </div>
        </TiltCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
