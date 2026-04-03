"use client";
import { motion } from "framer-motion";

const BackgroundEffect = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Liquid Light Stack - 5 Layers of subtle movement */}
      <motion.div
        animate={{
          x: [-100, 100, -100],
          y: [-50, 50, -50],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-accent/10 rounded-full blur-[140px] opacity-60"
      />
      
      <motion.div
        animate={{
          x: [100, -100, 100],
          y: [50, -50, 50],
          scale: [1.1, 1, 1.1],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-primary/5 rounded-full blur-[120px] opacity-40"
      />

      <motion.div
        animate={{
          x: [-50, 50, -50],
          y: [100, -100, 100],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[100px] opacity-30"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] left-[10%] w-[60%] h-[40%] bg-blue-300/10 rounded-full blur-[130px]"
      />

      <motion.div
        animate={{
          x: [50, -50, 50],
          y: [50, -50, 50],
        }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-white/20 rounded-full blur-[150px]"
      />

      {/* Subtle Noise / Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.65" 
              numOctaves="3" 
              stitchTiles="stitch" 
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Global Glass Plane Effect (Subtle depth) */}
      <div className="absolute inset-0 bg-white/[0.01] backdrop-blur-[1px]" />
    </div>
  );
};

export default BackgroundEffect;
