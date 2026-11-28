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
    <div className="group rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 hover:border-violet-500 dark:hover:border-violet-400 transition-all duration-350 ease-out backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl dark:hover:shadow-[0_12px_30px_-5px_rgba(139,92,246,0.3)] hover:-translate-y-1">
      <div>
        {/* Card Header & Category Badge */}
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold tracking-wide bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20 shadow-xs">
              {project.category}
            </span>
            {featuredIndex === 0 && (
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 shadow-xs">
                Capstone
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub Repository for ${project.title}`}
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors shadow-xs"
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
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors shadow-xs"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors mb-2 leading-snug">
          {project.title}
        </h3>

        {/* Short Tagline/Description */}
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3.5">
          {project.shortDescription}
        </p>

        {/* Problem Solved Box with compact padding */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 mb-4 shadow-xs">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1">
            Problem Solved
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
            {project.problemSolved}
          </p>
        </div>

        {/* Key Features Preview */}
        <div className="mb-4 space-y-1.5">
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-bold">
            Core Architecture Highlights
          </div>
          {project.keyFeatures.slice(0, 3).map((feat, fIdx) => (
            <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Badges & View Details Action */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-5 pt-3.5 border-t border-slate-100 dark:border-slate-800">
          {project.technologies.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-all hover:border-cyan-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-slate-900 dark:bg-slate-800 hover:bg-violet-600 dark:hover:bg-violet-600 transition-all border border-slate-800 dark:border-slate-700 shadow-sm group/btn active:scale-95"
        >
          <span>View Architecture & Details</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
