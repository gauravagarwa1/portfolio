import { educationList } from "@/data/education";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 relative bg-slate-100/50 dark:bg-slate-950/40 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-mono text-emerald-600 dark:text-emerald-400 mb-3 shadow-sm">
            <GraduationCap className="w-4 h-4" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Education
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
            Formal computer science and application engineering education grounding theoretical foundations and practical development.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full mt-3" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-300 dark:border-slate-800 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-12">
          {educationList.map((edu, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-500 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(16,185,129,0.8)] transition-all" />

              <div className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl hover:border-emerald-500 dark:hover:border-emerald-400 transition-all duration-350 hover:shadow-2xl dark:hover:shadow-[0_15px_35px_-5px_rgba(16,185,129,0.3)] hover:-translate-y-1 shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-md text-xs sm:text-sm font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 mb-2 shadow-sm">
                      {edu.status}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-300 mt-1">
                      {edu.institution}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-bold text-sm sm:text-base">
                      <Calendar className="w-4 h-4" />
                      {edu.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-slate-500" />
                      {edu.location}
                    </span>
                    {edu.grade && (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-lg border border-emerald-500/30 mt-1 text-xs sm:text-sm shadow-sm">
                        <Award className="w-4 h-4" />
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                  {edu.highlights.map((item, hIdx) => (
                    <p key={hIdx} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-3 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-2" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
