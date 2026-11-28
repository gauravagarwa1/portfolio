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
    <section id="skills" className="py-14 md:py-18 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with compact spacing */}
        <div className="flex flex-col items-start mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-600 dark:text-cyan-400 mb-2.5 shadow-xs">
            <Terminal className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-1.5 max-w-2xl">
            Core competencies across backend engineering, web development, data persistence, and foundational computer science principles.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full mt-2.5" />
        </div>

        {/* Filter Pills with compact gap */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                selectedFilter === filter
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/30 dark:shadow-[0_0_15px_rgba(139,92,246,0.5)] scale-102 border border-violet-400"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid with balanced spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, idx) => {
            const Icon = categoryIcons[category.title] || Code2;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-6 backdrop-blur-xl hover:border-violet-500 dark:hover:border-violet-400 transition-all duration-350 hover:shadow-xl dark:hover:shadow-[0_12px_30px_-5px_rgba(139,92,246,0.3)] hover:-translate-y-1 flex flex-col justify-between shadow-xs"
              >
                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/10 dark:bg-violet-950/60 border border-violet-500/30 text-violet-600 dark:text-violet-400 group-hover:scale-105 transition-all shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                        {category.title}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {category.skills.length} core competencies
                      </span>
                    </div>
                  </div>

                  {/* Category Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 font-medium">
                    {category.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-cyan-400 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all hover:scale-102 shadow-xs"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Indicator */}
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 font-bold">
                  <span>Verified Project Application</span>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
