"use client";

import { useEffect, useState } from "react";

export default function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Dynamic Cursor Spotlight that tracks mouse movement in real time */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-100"
        style={{
          background: `radial-gradient(650px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.12), rgba(6, 182, 212, 0.08), transparent 70%)`,
        }}
      />

      {/* Light Mode Specific Interactive Pastel Aurora Blooms */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[130px] opacity-70 dark:opacity-0 transition-all duration-700 pointer-events-none"
        style={{
          left: `calc(${mousePosition.x * 0.15}px + 10%)`,
          top: `calc(${mousePosition.y * 0.15}px + 10%)`,
          background: "radial-gradient(circle, rgba(196, 181, 253, 0.45) 0%, rgba(224, 231, 255, 0.3) 50%, transparent 75%)",
        }}
      />

      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[140px] opacity-60 dark:opacity-0 transition-all duration-700 pointer-events-none"
        style={{
          right: `calc(${mousePosition.x * 0.1}px + 5%)`,
          bottom: `calc(${mousePosition.y * 0.1}px + 15%)`,
          background: "radial-gradient(circle, rgba(165, 243, 252, 0.45) 0%, rgba(254, 215, 226, 0.3) 50%, transparent 75%)",
        }}
      />

      {/* Organic floating ambient lighting orbs (both light and dark) */}
      <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] rounded-full bg-violet-400/10 dark:bg-violet-600/15 blur-[140px] animate-ambient-pulse" />
      <div className="absolute top-2/3 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-400/10 dark:bg-cyan-500/15 blur-[140px] animate-float-gentle" />
    </div>
  );
}
