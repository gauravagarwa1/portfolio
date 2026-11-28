import { educationList } from "@/data/education";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 relative bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            Formal computer science and application engineering education grounding theoretical foundations and practical development.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full mt-3" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-800 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-12">
          {educationList.map((edu, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-emerald-400 group-hover:scale-125 transition-transform" />

              <div className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-7 backdrop-blur-xl hover:border-emerald-500/40 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-2">
                      {edu.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="text-sm font-semibold text-slate-300">
                      {edu.institution}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-cyan-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {edu.location}
                    </span>
                    {edu.grade && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 mt-1">
                        <Award className="w-3 h-3" />
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-800/70">
                  {edu.highlights.map((item, hIdx) => (
                    <p key={hIdx} className="text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-2" />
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
