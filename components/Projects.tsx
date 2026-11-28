import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { FolderGit2, ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-14 md:py-18 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with compact spacing */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-mono text-purple-600 dark:text-purple-400 mb-2.5 shadow-xs">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between w-full gap-3">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Featured Projects
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-1.5 max-w-2xl">
                Production-ready systems, verified web applications, educational dashboards, and computer vision prototypes.
              </p>
            </div>
            <a
              href="https://github.com/gauravagarwa1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-violet-600 dark:text-violet-400 hover:text-violet-500 transition-colors"
            >
              <span>Explore all GitHub repositories</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-2.5" />
        </div>

        {/* Project Cards Grid with clean gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {projects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} featuredIndex={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
