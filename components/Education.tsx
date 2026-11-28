import { educationList } from "@/data/education";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-14 md:py-18 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with compact spacing */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-mono text-emerald-600 dark:text-emerald-400 mb-2.5 shadow-xs">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Education
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-1.5 max-w-2xl">
            Formal computer science and application engineering education grounding theoretical foundations and practical development.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full mt-2.5" />
        </div>

        {/* Timeline Layout with balanced gap */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 sm:ml-4 pl-6 sm:pl-7 space-y-8">
          {educationList.map((edu, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-500 group-hover:scale-125 transition-all" />

              <div className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-7 backdrop-blur-xl hover:border-emerald-500/50 transition-all duration-350 hover:shadow-xl dark:hover:shadow-[0_12px_30px_-5px_rgba(16,185,129,0.3)] hover:-translate-y-1 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3.5">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 mb-1.5 shadow-xs">
                      {edu.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                      {edu.institution}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-bold text-xs sm:text-sm">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {edu.location}
                    </span>
                    {edu.grade && (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 mt-0.5 text-xs shadow-xs">
                        <Award className="w-3 h-3" />
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-3.5 border-t border-slate-100 dark:border-slate-800">
                  {edu.highlights.map((item, hIdx) => (
                    <p key={hIdx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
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
