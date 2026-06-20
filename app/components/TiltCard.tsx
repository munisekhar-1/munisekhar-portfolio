"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxRotate?: number; // Maximum rotation in degrees (default 12)
  scaleOnHover?: number; // Scale on hover (default 1.02)
  perspective?: number; // 3D perspective depth (default 1000)
  overflowHidden?: boolean; // If true, applies overflow-hidden and rounded-3xl (default true)
}

export default function TiltCard({
  children,
  className = "",
  maxRotate = 10,
  scaleOnHover = 1.025,
  perspective = 1000,
  overflowHidden = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position inside the card (mapped between -0.5 and 0.5)
  const rotateXVal = useMotionValue(0);
  const rotateYVal = useMotionValue(0);

  // Springs for buttery smooth physical response
  const springConfig = { damping: 25, stiffness: 220, mass: 0.6 };
  const rotateXSpring = useSpring(rotateXVal, springConfig);
  const rotateYSpring = useSpring(rotateYVal, springConfig);
  const scaleSpring = useSpring(isHovered ? scaleOnHover : 1, springConfig);

  // Transforms to convert mapped mouse positions to degree rotations
  // Note: Hovering top-left should tilt it back on X and left on Y
  const rotateX = useTransform(rotateXSpring, [-0.5, 0.5], [maxRotate, -maxRotate]);
  const rotateY = useTransform(rotateYSpring, [-0.5, 0.5], [-maxRotate, maxRotate]);

  // Translucent gloss position tracking
  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);
  const glareOpacity = useSpring(isHovered ? 0.35 : 0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative cursor position from 0 to 1
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Set motion values scaled from -0.5 to 0.5
    rotateXVal.set((y / height) - 0.5);
    rotateYVal.set((x / width) - 0.5);

    // Track glare center in pixels
    glareX.set(x);
    glareY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateXVal.set(0);
    rotateYVal.set(0);
  };

  // Convert glare coordinates to a CSS radial gradient background
  const glareBackground = useTransform(
    [glareX, glareY, glareOpacity],
    ([x, y, opacity]) =>
      `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, ${opacity}) 0%, rgba(255, 255, 255, 0) 65%)`
  );

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: perspective,
        rotateX,
        rotateY,
        scale: scaleSpring,
      }}
      className={`relative transition-shadow ${overflowHidden ? "rounded-3xl overflow-hidden" : ""} ${className}`}
    >
      {/* Dynamic glossy sheen highlight */}
      <motion.div
        style={{
          background: glareBackground,
          pointerEvents: "none",
        }}
        className="absolute inset-0 z-30"
      />

      {/* Main card content layer */}
      <div className="w-full h-full relative z-10 preserve-3d">
        {children}
      </div>
    </motion.div>
  );
}
