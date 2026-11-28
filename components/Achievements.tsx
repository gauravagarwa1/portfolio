import { achievements } from "@/data/achievements";
import { Award, Trophy, CheckCircle2 } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-14 md:py-18 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with compact spacing */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm font-mono text-amber-600 dark:text-amber-400 mb-2.5 shadow-xs">
            <Trophy className="w-3.5 h-3.5" />
            <span>HONORS & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Achievements & Activities
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-1.5 max-w-2xl">
            Competitions, national hackathons, technical workshops, startup ecosystem engagements, and industry certifications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-violet-500 rounded-full mt-2.5" />
        </div>

        {/* Achievements Grid with balanced gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-6 backdrop-blur-xl hover:border-amber-500/50 transition-all duration-350 hover:shadow-xl dark:hover:shadow-[0_12px_30px_-5px_rgba(245,158,11,0.3)] hover:-translate-y-1 flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Badge & Date */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 flex items-center gap-1.5 shadow-xs">
                    <Award className="w-3.5 h-3.5" />
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400 font-bold">
                    {item.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors mb-1.5 leading-snug">
                  {item.title}
                </h3>

                {/* Organization */}
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
                  {item.organization}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 font-medium">
                  {item.description}
                </p>
              </div>

              {/* Verified Status */}
              <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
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
