import Link from "next/link";
import { Project } from "@/data/projects";
import { 
  Github, 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2
} from "lucide-react";

interface ProjectCardProps {
  project: Project;
  featuredIndex?: number;
}

export default function ProjectCard({ project, featuredIndex }: ProjectCardProps) {
  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 hover:border-violet-500 dark:hover:border-violet-400 transition-all duration-350 ease-out backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-md hover:shadow-2xl dark:hover:shadow-[0_15px_35px_-5px_rgba(139,92,246,0.35)] hover:-translate-y-1.5">
      <div>
        {/* Card Header & Category Badge */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-lg text-xs font-mono font-bold tracking-wide bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30 shadow-sm">
              {project.category}
            </span>
            {featuredIndex === 0 && (
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm">
                Capstone
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub Repository for ${project.title}`}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 hover:border-violet-500 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:scale-105"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live Demo for ${project.title}`}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 hover:border-cyan-500 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-105"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Project Title with larger text & distinct hover color */}
        <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors mb-2.5 leading-snug">
          {project.title}
        </h3>

        {/* Short Tagline/Description */}
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          {project.shortDescription}
        </p>

        {/* Problem Solved Box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 mb-5 shadow-sm transition-colors group-hover:border-violet-500/30">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1">
            Problem Solved
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
            {project.problemSolved}
          </p>
        </div>

        {/* Key Features Preview */}
        <div className="mb-5 space-y-2">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 font-bold">
            Core Architecture Highlights
          </div>
          {project.keyFeatures.slice(0, 3).map((feat, fIdx) => (
            <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Badges & View Details Action */}
      <div>
        <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          {project.technologies.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-400 hover:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all hover:scale-105"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm text-white bg-slate-900 dark:bg-slate-800 hover:bg-violet-600 dark:hover:bg-violet-600 transition-all border border-slate-800 dark:border-slate-700 hover:border-violet-500 shadow-md hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] group/btn active:scale-95"
          >
            <span>View Architecture & Details</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
