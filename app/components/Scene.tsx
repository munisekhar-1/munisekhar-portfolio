"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MotionValue } from "framer-motion";
import * as THREE from "three";

interface SceneProps {
  scrollYProgress: MotionValue<number>;
}

export default function Scene({ scrollYProgress }: SceneProps) {
  const coreRef = useRef<THREE.Group>(null);
  const innerSphereRef = useRef<THREE.Mesh>(null);
  const outerWireframeRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  
  // Satellite nodes representing systems (Database, API, DevOps, Queue)
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sat3Ref = useRef<THREE.Mesh>(null);
  const sat4Ref = useRef<THREE.Mesh>(null);

  const { viewport } = useThree();
  const [activeSystem, setActiveSystem] = useState<string | null>(null);

  // Particles setup (elegant shimmering starlight gold/silver)
  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  const randomFactors = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 1.5 + Math.random() * 1.5;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    randomFactors[i] = 0.5 + Math.random() * 1.5;
  }

  // Listen to UI interactions (e.g. hover events from skills page)
  useEffect(() => {
    const handleSkillHover = (e: Event) => {
      const customEvent = e as CustomEvent;
      setActiveSystem(customEvent.detail?.category || null);
    };

    const handleSkillLeave = () => {
      setActiveSystem(null);
    };

    window.addEventListener("skill-hover", handleSkillHover);
    window.addEventListener("skill-leave", handleSkillLeave);

    return () => {
      window.removeEventListener("skill-hover", handleSkillHover);
      window.removeEventListener("skill-leave", handleSkillLeave);
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const scroll = scrollYProgress.get();

    // Responsive multiplier: scale down and shift on smaller screen widths
    const isMobile = viewport.width < 6;
    const responsiveScale = isMobile ? 0.65 : 1.0;
    const responsiveXShift = isMobile ? 0 : 1;

    // Target properties based on scroll progress (8 distinct stages)
    let targetX = 0;
    let targetY = 0;
    let targetZ = 0;
    let targetScale = 1.0;
    let targetRotX = time * 0.05;
    let targetRotY = time * 0.08;
    let targetRotZ = 0;
    let particleSpeed = 1.0;
    
    // Apple-Style Metallic / Titanium tones
    let coreColor = new THREE.Color("#ebdcc9"); // Titanium Starlight default

    if (scroll < 0.12) {
      // Stage 1: Hero
      targetX = isMobile ? 0 : 1.8 * responsiveXShift; // Shift to right of text
      targetY = isMobile ? 0.3 : 0;
      targetZ = 0;
      targetScale = 1.25;
      particleSpeed = 0.7;
      coreColor.set("#ebdcc9"); // Titanium Starlight
    } else if (scroll >= 0.12 && scroll < 0.28) {
      // Stage 2: About Me (Translate Left)
      targetX = isMobile ? 0 : -2.2 * responsiveXShift;
      targetY = isMobile ? 1.4 : 0.2;
      targetZ = 0;
      targetScale = 0.85;
      targetRotX = time * 0.12;
      particleSpeed = 1.1;
      coreColor.set("#ffffff"); // Polished Silver
    } else if (scroll >= 0.28 && scroll < 0.44) {
      // Stage 3: Skills Matrix (Translate Right & Scale Up)
      targetX = isMobile ? 0 : 2.2 * responsiveXShift;
      targetY = isMobile ? 1.5 : 0.4;
      targetZ = 0.5;
      targetScale = 1.05;
      targetRotY = time * 0.3;
      particleSpeed = 1.8;
      coreColor.set("#d4af37"); // Polished Gold
    } else if (scroll >= 0.44 && scroll < 0.60) {
      // Stage 4: Personal Projects (Deep Background Halo)
      targetX = 0;
      targetY = isMobile ? -0.8 : -0.2;
      targetZ = -3.5;
      targetScale = 2.4;
      targetRotX = Math.PI / 4;
      particleSpeed = 1.3;
      coreColor.set("#86868b"); // Space Gray
    } else if (scroll >= 0.60 && scroll < 0.76) {
      // Stage 5: Worked Projects (Bottom Fintech Pipeline)
      targetX = isMobile ? 0 : -2.4 * responsiveXShift;
      targetY = isMobile ? 1.6 : -0.4;
      targetZ = 0;
      targetScale = 0.8;
      targetRotX = 1.0;
      particleSpeed = 2.8; // High transaction speed
      coreColor.set("#ebdcc9"); // Titanium Starlight
    } else if (scroll >= 0.76 && scroll < 0.88) {
      // Stage 6: My Ideas (Floating Upper Corner Sandbox)
      targetX = isMobile ? 0 : 2.4 * responsiveXShift;
      targetY = isMobile ? 1.6 : 1.0;
      targetZ = 0.5;
      targetScale = 0.65;
      targetRotX = time * 0.4;
      targetRotY = time * 0.4;
      particleSpeed = 0.9;
      coreColor.set("#ffffff"); // Pure Silver
    } else if (scroll >= 0.88 && scroll < 0.95) {
      // Stage 7: Project Ideas Pipeline (Geometric Blueprint map)
      targetX = 0;
      targetY = isMobile ? 1.6 : 0.2;
      targetZ = 0.2;
      targetScale = 0.95;
      targetRotX = 0.5;
      targetRotY = time * 0.12;
      particleSpeed = 1.2;
      coreColor.set("#e5d1a4"); // Soft Gold/Brass
    } else {
      // Stage 8: Technical Blog (Reassembled database, Bottom Right)
      targetX = isMobile ? 0 : 2.4 * responsiveXShift;
      targetY = isMobile ? 1.6 : -1.6;
      targetZ = 0;
      targetScale = 0.6;
      particleSpeed = 0.4;
      coreColor.set("#ebdcc9"); // Titanium Starlight
    }

    // Apply interactive pulse scale if a system is actively hovered in the UI
    let basePulse = 1.0 + Math.sin(time * 2.5) * 0.03;
    if (activeSystem) {
      basePulse = 1.25 + Math.sin(time * 7) * 0.08; // High-frequency metallic ripple
    }

    // Incorporate mouse-tracking camera/scene parallax
    // state.pointer.x and state.pointer.y are normalized between -1 and 1
    const mouseShiftX = state.pointer.x * 0.45;
    const mouseShiftY = state.pointer.y * 0.45;

    const finalTargetX = targetX + mouseShiftX;
    const finalTargetY = targetY + mouseShiftY;
    const finalTargetRotX = targetRotX - mouseShiftY * 0.4;
    const finalTargetRotY = targetRotY + mouseShiftX * 0.4;

    const finalScale = targetScale * responsiveScale * basePulse;

    // Smooth Lerp transitions across frames
    if (coreRef.current) {
      coreRef.current.position.x = THREE.MathUtils.lerp(coreRef.current.position.x, finalTargetX, 0.06);
      coreRef.current.position.y = THREE.MathUtils.lerp(coreRef.current.position.y, finalTargetY, 0.06);
      coreRef.current.position.z = THREE.MathUtils.lerp(coreRef.current.position.z, targetZ, 0.06);

      coreRef.current.scale.setScalar(THREE.MathUtils.lerp(coreRef.current.scale.x, finalScale, 0.06));

      coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, finalTargetRotX, 0.04);
      coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, finalTargetRotY, 0.04);
      coreRef.current.rotation.z = THREE.MathUtils.lerp(coreRef.current.rotation.z, targetRotZ, 0.04);
    }

    // Spin individual components in opposite directions
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.y = -time * 0.2;
      const mat = innerSphereRef.current.material as THREE.MeshStandardMaterial;
      if (mat) mat.color.lerp(coreColor, 0.08);
    }

    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.y = time * 0.12;
      outerWireframeRef.current.rotation.x = time * 0.06;
      const mat = outerWireframeRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.color.lerp(coreColor, 0.08);
        mat.emissive.lerp(activeSystem ? coreColor : new THREE.Color("#000000"), 0.08);
      }
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = -time * 0.3;
      ring1Ref.current.rotation.x = Math.PI / 4 + Math.sin(time * 0.15) * 0.15;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = time * 0.2;
      ring2Ref.current.rotation.y = -Math.PI / 3 + Math.cos(time * 0.15) * 0.15;
    }

    // Animate Satellite nodes
    const satDist = 1.7 + Math.sin(time * 1.5) * 0.12;
    const satSpeed = time * 0.6;

    if (sat1Ref.current) {
      sat1Ref.current.position.set(Math.cos(satSpeed) * satDist, Math.sin(satSpeed) * 0.2, Math.sin(satSpeed) * satDist);
      sat1Ref.current.rotation.y = time;
    }
    if (sat2Ref.current) {
      sat2Ref.current.position.set(Math.cos(satSpeed + Math.PI / 2) * satDist, Math.sin(satSpeed + Math.PI / 2) * -0.2, Math.sin(satSpeed + Math.PI / 2) * satDist);
      sat2Ref.current.rotation.x = time;
    }
    if (sat3Ref.current) {
      sat3Ref.current.position.set(Math.cos(satSpeed + Math.PI) * satDist, Math.sin(satSpeed + Math.PI) * 0.4, Math.sin(satSpeed + Math.PI) * satDist);
      sat3Ref.current.rotation.z = time;
    }
    if (sat4Ref.current) {
      sat4Ref.current.position.set(Math.cos(satSpeed + Math.PI * 1.5) * satDist, Math.sin(satSpeed + Math.PI * 1.5) * -0.4, Math.sin(satSpeed + Math.PI * 1.5) * satDist);
      sat4Ref.current.rotation.y = -time;
    }

    // Update Particles orbital positions
    if (particlesRef.current) {
      const geo = particlesRef.current.geometry;
      const posAttr = geo.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        const factor = randomFactors[i];
        const angle = (i / count) * Math.PI * 2 + time * 0.12 * particleSpeed * factor;
        const radius = (1.5 + Math.sin(time * 0.08 + i) * 0.25) * (1.0 + scroll * 0.3);

        posAttr.setX(i, Math.cos(angle) * radius);
        posAttr.setY(i, posAttr.getY(i) + Math.sin(time * factor * 0.5 + i) * 0.001 * particleSpeed);
        posAttr.setZ(i, Math.sin(angle) * radius);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={coreRef}>
      {/* 1. Inner core (glowing solid nucleus - premium metallic starlight) */}
      <mesh ref={innerSphereRef}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshStandardMaterial
          roughness={0.05}
          metalness={0.95}
          transparent={true}
          opacity={0.85}
          emissive="#100d0a"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* 2. Outer wireframe shell */}
      <mesh ref={outerWireframeRef}>
        <sphereGeometry args={[0.92, 16, 16]} />
        <meshStandardMaterial
          wireframe={true}
          transparent={true}
          opacity={0.35}
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* 3. Transaction Queue Orbit Ring 1 (Starlight) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.3, 0.015, 8, 48]} />
        <meshStandardMaterial color="#ebdcc9" emissive="#ebdcc9" emissiveIntensity={0.8} transparent opacity={0.5} />
      </mesh>

      {/* 4. Transaction Queue Orbit Ring 2 (Space Gray / Muted) */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.5, 0.012, 8, 48]} />
        <meshStandardMaterial color="#86868b" emissive="#86868b" emissiveIntensity={0.4} transparent opacity={0.4} />
      </mesh>

      {/* 5. Flowing Data Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#ebdcc9"
          transparent={true}
          opacity={0.7}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 6. Orbiting Satellites (Reflective Polished Geometries) */}
      <mesh ref={sat1Ref}>
        <boxGeometry args={[0.13, 0.15, 0.13]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} emissive="#86868b" emissiveIntensity={0.3} />
      </mesh>
      <mesh ref={sat2Ref}>
        <octahedronGeometry args={[0.11]} />
        <meshStandardMaterial color="#ebdcc9" roughness={0.1} metalness={0.9} emissive="#ebdcc9" emissiveIntensity={0.3} />
      </mesh>
      <mesh ref={sat3Ref}>
        <boxGeometry args={[0.11, 0.11, 0.11]} />
        <meshStandardMaterial color="#86868b" roughness={0.1} metalness={0.9} emissive="#222" />
      </mesh>
      <mesh ref={sat4Ref}>
        <tetrahedronGeometry args={[0.11]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
      </mesh>
    </group>
  );
}
