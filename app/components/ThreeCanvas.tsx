"use client";

import { Canvas } from "@react-three/fiber";
import { MotionValue } from "framer-motion";
import Scene from "./Scene";

interface ThreeCanvasProps {
  scrollYProgress: MotionValue<number>;
}

export default function ThreeCanvas({ scrollYProgress }: ThreeCanvasProps) {
  return (
    <div id="canvas-container" className="fixed top-0 left-0 w-screen h-screen -z-10 pointer-events-none">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]} // Maximize performance on retina/high-DPI screens
      >
        <ambientLight intensity={0.3} />
        {/* Fintech Cyberpunk Lights */}
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#06b6d4" />
        <directionalLight position={[-5, -5, -5]} intensity={1.0} color="#8b5cf6" />
        <pointLight position={[0, 3, 2]} intensity={0.8} color="#10b981" />
        
        <Scene scrollYProgress={scrollYProgress} />
      </Canvas>
    </div>
  );
}
