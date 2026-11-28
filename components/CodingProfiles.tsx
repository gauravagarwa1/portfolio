import { codingProfiles } from "@/data/codingProfiles";
import { 
  Github, 
  Linkedin, 
  Terminal, 
  Code2, 
  Brain, 
  ExternalLink,
  Code
} from "lucide-react";

export default function CodingProfiles() {
  const iconMap: Record<string, any> = {
    Github,
    Linkedin,
    Terminal,
    Code2,
    Brain,
  };

  return (
    <section id="coding-profiles" className="py-14 md:py-18 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with compact spacing */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-xs sm:text-sm font-mono text-violet-600 dark:text-violet-400 mb-2.5 shadow-xs">
            <Code className="w-3.5 h-3.5" />
            <span>DEVELOPER PRESENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Coding Profiles & Repositories
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-1.5 max-w-2xl">
            Direct access to my source code repositories, professional network, and problem-solving platforms.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full mt-2.5" />
        </div>

        {/* Profiles Grid with clean gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingProfiles.map((profile, idx) => {
            const Icon = iconMap[profile.iconName] || Code2;
            return (
              <a
                key={idx}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-6 backdrop-blur-xl hover:border-violet-500/50 transition-all duration-350 hover:shadow-xl dark:hover:shadow-[0_12px_30px_-5px_rgba(139,92,246,0.3)] hover:-translate-y-1 flex flex-col justify-between shadow-xs"
              >
                <div>
                  {/* Category & External Icon */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                      {profile.category}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-cyan-400 transition-all" />
                  </div>

                  {/* Platform Brand */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/10 dark:bg-violet-950/60 border border-violet-500/20 text-violet-600 dark:text-violet-400 group-hover:scale-105 transition-all shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                        {profile.platform}
                      </h3>
                      <div className="text-xs font-mono font-bold text-sky-600 dark:text-cyan-400">
                        {profile.username}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 font-medium">
                    {profile.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="text-violet-600 dark:text-violet-400 font-bold group-hover:underline">{profile.highlight}</span>
                  <span className="text-slate-400 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">&rarr;</span>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
