import { experiences } from "@/data/experience";
import { Briefcase, Calendar, CheckCircle2, ShieldCheck, TrendingUp } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>OPERATIONAL PRACTICE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Professional Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            Real-world business operational practice and financial data management contributing to practical problem-solving skills and professional discipline.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-3" />
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 backdrop-blur-xl hover:border-blue-500/40 transition-all shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-slate-800/70">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono font-medium mb-2">
                    {exp.type}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {exp.title}
                  </h3>
                  <div className="text-sm font-medium text-slate-300 mt-1">
                    {exp.role} &bull; <span className="text-slate-400">{exp.organization}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-cyan-400 self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-8 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Key Contributions & Practical Responsibilities
                  </div>
                  {exp.description.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Acquired Skills */}
                <div className="md:col-span-4 p-5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                    <span>Applied Proficiencies</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.skillsAcquired.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-900 text-slate-200 border border-slate-700/80"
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
