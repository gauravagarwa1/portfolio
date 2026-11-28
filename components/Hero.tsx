"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Server, 
  Layers, 
  Database,
  Cpu,
  Sparkles,
  CheckCircle2, 
  Copy, 
  Check, 
  GraduationCap,
  MapPin,
  Flame,
  Activity
} from "lucide-react";

interface DomainItem {
  id: string;
  name: string;
  tagline: string;
  icon: any;
  color: string;
  accentBg: string;
  borderColor: string;
  technologies: string[];
  metrics: string;
}

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);

  const domains: DomainItem[] = [
    {
      id: "backend",
      name: "Backend & Systems Architecture",
      tagline: "Scalable REST APIs, transactional pipelines & secure server logic",
      icon: Server,
      color: "text-violet-500 dark:text-violet-400",
      accentBg: "bg-violet-500/10 dark:bg-violet-500/20",
      borderColor: "border-violet-500/40",
      technologies: ["Java", "Spring Boot", "Node.js", "Express.js", "Python", "REST APIs"],
      metrics: "Microservices & Rate-Limited Endpoints",
    },
    {
      id: "fullstack",
      name: "Full-Stack Web Development",
      tagline: "High-performance responsive applications with modern reactive UIs",
      icon: Layers,
      color: "text-cyan-600 dark:text-cyan-400",
      accentBg: "bg-cyan-500/10 dark:bg-cyan-500/20",
      borderColor: "border-cyan-500/40",
      technologies: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
      metrics: "Component-Driven Scalable SPAs",
    },
    {
      id: "databases",
      name: "Databases & Infrastructure",
      tagline: "Relational, document and caching stores designed for high throughput",
      icon: Database,
      color: "text-emerald-600 dark:text-emerald-400",
      accentBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
      borderColor: "border-emerald-500/40",
      technologies: ["MySQL", "MongoDB", "Redis", "Kafka", "SQLite", "Linux"],
      metrics: "Optimized Indexing & Cache Layers",
    },
    {
      id: "applied-ai",
      name: "Applied Vision & Analytics Prototypes",
      tagline: "Computer vision face detection, biometric logging & educational analytics",
      icon: Cpu,
      color: "text-amber-500 dark:text-amber-400",
      accentBg: "bg-amber-500/10 dark:bg-amber-500/20",
      borderColor: "border-amber-500/40",
      technologies: ["Python", "OpenCV", "face-recognition", "Flask", "Data Visualization"],
      metrics: "Sub-Second Biometric Embeddings",
    },
  ];

  // Auto-cycle through domains subtly if user does not click
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDomainIdx((prev) => (prev + 1) % domains.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [domains.length]);

  const copyEmail = () => {
    navigator.clipboard.writeText("gaurav05gopi@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentDomain = domains[activeDomainIdx];
  const DomainIcon = currentDomain.icon;

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Dynamic background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-violet-600/10 dark:bg-violet-600/15 blur-[140px] rounded-full pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 dark:bg-cyan-500/15 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & Action Buttons with increased text size */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-300 font-mono mb-6 backdrop-blur-md shadow-sm transition-all hover:border-violet-500/40">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>Available for Entry-Level Opportunities & Internships</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12] mb-6">
              Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-purple-500 to-cyan-500 dark:from-violet-400 dark:via-purple-300 dark:to-cyan-400">
                Scalable Solutions
              </span>{" "}
              Through Code.
            </h1>

            {/* Subheading - slightly larger text */}
            <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 leading-relaxed mb-6 max-w-2xl">
              I&apos;m <span className="text-slate-950 dark:text-white font-bold">Gaurav Agarwal</span>, an aspiring software developer passionate about backend engineering, full-stack development, and building practical technology solutions.
            </p>

            {/* Key Focus Tags */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 shadow-sm transition-transform hover:-translate-y-0.5">
                <Code2 className="w-4 h-4 text-violet-500" />
                Software Developer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 shadow-sm transition-transform hover:-translate-y-0.5">
                <Server className="w-4 h-4 text-cyan-500" />
                Backend Development
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 shadow-sm transition-transform hover:-translate-y-0.5">
                <Layers className="w-4 h-4 text-purple-500" />
                Full-Stack Development
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 shadow-sm transition-transform hover:-translate-y-0.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Python & Java
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-600/30 hover:shadow-violet-600/40 active:scale-95 group"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </a>

              <a
                href="/Gaurav_Agarwal_Resume.pdf"
                download="Gaurav_Agarwal_Resume.pdf"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800/90 border border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 transition-all shadow-sm active:scale-95"
              >
                <Download className="w-4 h-4 text-violet-500" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="text-sm sm:text-base font-semibold text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-white transition-colors underline-offset-4 hover:underline px-2 py-1"
              >
                Contact Me &rarr;
              </a>
            </div>

            {/* Social & Contact Direct Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">Profiles:</span>
              <a
                href="https://github.com/gauravagarwa1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-400 dark:text-slate-600">&bull;</span>
              <a
                href="https://linkedin.com/in/gauravagarwa1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#0a66c2] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-400 dark:text-slate-600">&bull;</span>
              <button
                onClick={copyEmail}
                className="flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                title="Click to copy email address"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Mail className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "gaurav05gopi@gmail.com"}</span>
              </button>
            </div>
          </div>

          {/* Right Column: High-Impact Developer Profile & Domain Showcase */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-3xl bg-white/90 dark:bg-slate-950/85 border border-slate-200/90 dark:border-slate-800/90 shadow-2xl shadow-slate-900/10 dark:shadow-black/70 overflow-hidden backdrop-blur-2xl transition-all duration-300 hover:border-violet-500/40 p-6 sm:p-7">
              
              {/* Profile Header Visual with Animated Halo */}
              <div className="flex items-center gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="relative">
                  {/* Outer animated spinning halo */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 via-purple-500 to-cyan-400 p-[2px] animate-spin-slow">
                    <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[14px]" />
                  </div>
                  {/* Inner Initials Badge */}
                  <div className="absolute inset-0 flex items-center justify-center font-mono font-black text-xl text-transparent bg-clip-text bg-gradient-to-tr from-violet-600 to-cyan-400">
                    GA
                  </div>
                  {/* Pulsing online status indicator */}
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-950 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-950 dark:text-white tracking-tight">
                      Gaurav Agarwal
                    </h3>
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <GraduationCap className="w-4 h-4 text-violet-500 shrink-0" />
                    <span>MCA &bull; Alliance University (2026)</span>
                  </div>
                  <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Bengaluru, India</span>
                  </div>
                </div>
              </div>

              {/* Domain Category Selector Tabs with Smooth Animations */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-violet-500" />
                    <span>Core Engineering Domains</span>
                  </span>
                  <span className="text-[11px] font-mono text-violet-600 dark:text-violet-400">
                    0{activeDomainIdx + 1} / 0{domains.length}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 bg-slate-100 dark:bg-slate-900/80 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
                  {domains.map((dom, idx) => {
                    const TabIcon = dom.icon;
                    const isActive = activeDomainIdx === idx;
                    return (
                      <button
                        key={dom.id}
                        onClick={() => setActiveDomainIdx(idx)}
                        className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs font-medium transition-all ${
                          isActive
                            ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-md border border-slate-200 dark:border-slate-700"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40"
                        }`}
                        title={dom.name}
                      >
                        <TabIcon className={`w-4 h-4 mb-1 ${isActive ? dom.color : ""}`} />
                        <span className="text-[10px] font-mono truncate w-full text-center">
                          {dom.id}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Domain Feature Card with Animated Transitions */}
              <div className={`rounded-2xl p-5 border ${currentDomain.borderColor} ${currentDomain.accentBg} backdrop-blur-md transition-all duration-300 shadow-md`}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800">
                      <DomainIcon className={`w-5 h-5 ${currentDomain.color}`} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-950 dark:text-white">
                        {currentDomain.name}
                      </h4>
                      <span className="text-xs text-slate-600 dark:text-slate-400">
                        {currentDomain.metrics}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed my-3">
                  {currentDomain.tagline}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {currentDomain.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 border border-slate-300/80 dark:border-slate-700/80 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Metrics Row */}
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60">
                  <div className="text-base sm:text-lg font-extrabold text-violet-600 dark:text-violet-400">
                    4+
                  </div>
                  <div className="text-[10px] font-mono uppercase text-slate-500">
                    Real Systems
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60">
                  <div className="text-base sm:text-lg font-extrabold text-cyan-600 dark:text-cyan-400">
                    15+
                  </div>
                  <div className="text-[10px] font-mono uppercase text-slate-500">
                    Tech Stack
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60">
                  <div className="text-base sm:text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                    2026
                  </div>
                  <div className="text-[10px] font-mono uppercase text-slate-500">
                    MCA Alliance
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
