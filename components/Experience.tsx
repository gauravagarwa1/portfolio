import { experiences } from "@/data/experience";
import { Briefcase, Calendar, CheckCircle2, TrendingUp } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs sm:text-sm font-mono text-blue-600 dark:text-blue-400 mb-3 shadow-sm">
            <Briefcase className="w-4 h-4" />
            <span>OPERATIONAL PRACTICE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Professional Experience
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
            Real-world business operational practice and financial data management contributing to practical problem-solving skills and professional discipline.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-3" />
        </div>

        {/* Experience Cards with Vivid Dark Mode Hover Transitions */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-9 backdrop-blur-xl hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-350 hover:shadow-2xl dark:hover:shadow-[0_15px_35px_-5px_rgba(59,130,246,0.35)] hover:-translate-y-1.5 shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800/80">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-blue-500/15 text-blue-700 dark:text-blue-400 border border-blue-500/30 text-xs sm:text-sm font-mono font-bold mb-2 shadow-sm">
                    {exp.type}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                    {exp.title}
                  </h3>
                  <div className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-300 mt-1">
                    {exp.role} &bull; <span className="text-slate-500 dark:text-slate-400 font-medium">{exp.organization}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-mono font-bold text-cyan-600 dark:text-cyan-400 self-start sm:self-center shadow-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-8 space-y-3.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-2">
                    Key Contributions & Practical Responsibilities
                  </div>
                  {exp.description.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Acquired Skills */}
                <div className="md:col-span-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors hover:border-blue-500/40">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-3.5 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-blue-500" />
                    <span>Applied Proficiencies</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.skillsAcquired.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-blue-400 hover:scale-105 transition-all shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
