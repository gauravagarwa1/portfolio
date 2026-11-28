import { experiences } from "@/data/experience";
import { Briefcase, Calendar, CheckCircle2, TrendingUp } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-14 md:py-18 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with compact spacing */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs sm:text-sm font-mono text-blue-600 dark:text-blue-400 mb-2.5 shadow-xs">
            <Briefcase className="w-3.5 h-3.5" />
            <span>OPERATIONAL PRACTICE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Professional Experience
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-1.5 max-w-2xl">
            Real-world business operational practice and financial data management contributing to practical problem-solving skills and professional discipline.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-2.5" />
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-7 backdrop-blur-xl hover:border-blue-500/50 transition-all duration-350 hover:shadow-xl dark:hover:shadow-[0_12px_30px_-5px_rgba(59,130,246,0.3)] hover:-translate-y-1 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20 text-xs font-mono font-bold mb-1.5 shadow-xs">
                    {exp.type}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <div className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                    {exp.role} &bull; <span className="text-slate-500 dark:text-slate-400 font-medium">{exp.organization}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 self-start sm:self-center shadow-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-8 space-y-2.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1.5">
                    Key Contributions & Practical Responsibilities
                  </div>
                  {exp.description.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Acquired Skills */}
                <div className="md:col-span-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-2.5 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
                    <span>Applied Proficiencies</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skillsAcquired.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md text-xs font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xs"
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
