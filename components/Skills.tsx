"use client";

import { useState } from "react";
import { skillCategories } from "@/data/skills";
import { 
  Server, 
  Layout, 
  Database, 
  Cpu, 
  Wrench, 
  Check, 
  Code2, 
  Terminal
} from "lucide-react";

export default function Skills() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const categoryIcons: Record<string, any> = {
    "Backend Development": Server,
    "Frontend Development": Layout,
    "Databases & Infrastructure": Database,
    "Programming & Fundamentals": Cpu,
    "Developer Tools & Platforms": Wrench,
  };

  const filterOptions = ["All", "Backend", "Frontend", "Databases & Infrastructure", "Fundamentals", "Tools"];

  const filteredCategories = skillCategories.filter((cat) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Backend" && cat.title.includes("Backend")) return true;
    if (selectedFilter === "Frontend" && cat.title.includes("Frontend")) return true;
    if (selectedFilter === "Databases & Infrastructure" && cat.title.includes("Databases")) return true;
    if (selectedFilter === "Fundamentals" && cat.title.includes("Fundamentals")) return true;
    if (selectedFilter === "Tools" && cat.title.includes("Tools")) return true;
    return false;
  });

  return (
    <section id="skills" className="py-20 md:py-28 relative bg-slate-100/50 dark:bg-slate-950/40 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-600 dark:text-cyan-400 mb-3 shadow-sm">
            <Terminal className="w-4 h-4" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
            Core competencies across backend engineering, web development, data persistence, and foundational computer science principles.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full mt-3" />
        </div>

        {/* Filter Pills with clear active glowing state */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                selectedFilter === filter
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-600/40 dark:shadow-[0_0_20px_rgba(139,92,246,0.6)] scale-105 border border-violet-400"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCategories.map((category, idx) => {
            const Icon = categoryIcons[category.title] || Code2;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-7 backdrop-blur-xl hover:border-violet-500 dark:hover:border-violet-400 transition-all duration-350 hover:shadow-2xl dark:hover:shadow-[0_15px_35px_-5px_rgba(139,92,246,0.35)] hover:-translate-y-1.5 flex flex-col justify-between shadow-md"
              >
                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="p-3 rounded-2xl bg-violet-500/10 dark:bg-violet-950/60 border border-violet-500/30 text-violet-600 dark:text-violet-400 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-lg sm:text-xl text-slate-950 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                        {category.title}
                      </h3>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {category.skills.length} core competencies
                      </span>
                    </div>
                  </div>

                  {/* Category Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-medium">
                    {category.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 hover:border-cyan-400 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all hover:scale-105 hover:shadow-[0_0_10px_rgba(6,182,212,0.3)] shadow-sm"
                      >
                        <span className="w-2 h-2 rounded-full bg-cyan-500" />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Indicator */}
                <div className="pt-5 mt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 font-bold">
                  <span>Verified Project Application</span>
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
