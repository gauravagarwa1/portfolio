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
    <section id="coding-profiles" className="py-20 md:py-28 relative bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-400 mb-3">
            <Code className="w-3.5 h-3.5" />
            <span>DEVELOPER PRESENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Coding Profiles & Repositories
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            Direct access to my source code repositories, professional network, and problem-solving platforms.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full mt-3" />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingProfiles.map((profile, idx) => {
            const Icon = iconMap[profile.iconName] || Code2;
            return (
              <a
                key={idx}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl hover:border-violet-500/50 hover:bg-slate-900/70 transition-all duration-300 hover:shadow-xl hover:shadow-violet-600/5 flex flex-col justify-between"
              >
                <div>
                  {/* Category & External Icon */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-950 border border-slate-800 text-slate-300">
                      {profile.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  {/* Platform Brand */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white group-hover:text-violet-300 transition-colors">
                        {profile.platform}
                      </h3>
                      <div className="text-xs font-mono text-cyan-400">
                        {profile.username}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {profile.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-violet-400 font-medium">{profile.highlight}</span>
                  <span className="text-slate-400 group-hover:text-white transition-colors">&rarr;</span>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
