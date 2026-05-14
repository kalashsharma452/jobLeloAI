"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base — light: soft cool white; dark: deep slate */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50/80 to-cyan-50/60 dark:from-[#0a0a0f] dark:via-[#0f0a1a] dark:to-[#0a0f1a]" />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-blue-500/25 to-cyan-400/15 blur-3xl dark:from-blue-600/20 dark:to-cyan-500/10"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/4 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-indigo-400/20 to-violet-300/15 blur-3xl dark:from-indigo-600/15 dark:to-purple-500/10"
        animate={{
          x: [0, -30, 0],
          y: [0, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.div
        className="absolute bottom-20 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/15 blur-3xl dark:from-cyan-500/10 dark:to-blue-600/15"
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(15, 23, 42, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 23, 42, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden opacity-[0.02] dark:block"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Subtle accents — kept minimal for readability */}
      {[0, 2, 4].map((i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-slate-400/30 dark:bg-white/15"
          style={{
            left: `${20 + i * 22}%`,
            top: `${25 + (i % 2) * 30}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}
