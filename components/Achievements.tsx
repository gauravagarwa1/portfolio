import { achievements } from "@/data/achievements";
import { Award, Trophy, CheckCircle2 } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm font-mono text-amber-600 dark:text-amber-400 mb-3 shadow-sm">
            <Trophy className="w-4 h-4" />
            <span>HONORS & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Achievements & Activities
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
            Competitions, national hackathons, technical workshops, startup ecosystem engagements, and industry certifications.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-amber-500 to-violet-500 rounded-full mt-3" />
        </div>

        {/* Achievements Grid with Luminous Hover & Transitions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-7 backdrop-blur-xl hover:border-amber-500 dark:hover:border-amber-400 transition-all duration-350 hover:shadow-2xl dark:hover:shadow-[0_15px_35px_-5px_rgba(245,158,11,0.35)] hover:-translate-y-1.5 flex flex-col justify-between group shadow-md"
            >
              <div>
                {/* Badge & Date */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
                    <Award className="w-4 h-4" />
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-bold">
                    {item.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-extrabold text-lg sm:text-xl text-slate-950 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors mb-2 leading-snug">
                  {item.title}
                </h3>

                {/* Organization */}
                <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  {item.organization}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 font-medium">
                  {item.description}
                </p>
              </div>

              {/* Verified Status */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Activity</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
