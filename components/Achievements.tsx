import { achievements } from "@/data/achievements";
import { Award, Trophy, Sparkles, Calendar, CheckCircle2 } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-400 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>HONORS & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Achievements & Activities
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            Competitions, national hackathons, technical workshops, startup ecosystem engagements, and industry certifications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-violet-500 rounded-full mt-3" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 flex flex-col justify-between group"
            >
              <div>
                {/* Badge & Date */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {item.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-base text-white group-hover:text-amber-300 transition-colors mb-2 leading-snug">
                  {item.title}
                </h3>

                {/* Organization */}
                <div className="text-xs font-medium text-slate-400 mb-3">
                  {item.organization}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Verified Status */}
              <div className="pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Activity</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
