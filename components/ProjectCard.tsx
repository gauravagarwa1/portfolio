import Link from "next/link";
import { Project } from "@/data/projects";
import { 
  Github, 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  FolderGit2,
  Database,
  Cpu
} from "lucide-react";

interface ProjectCardProps {
  project: Project;
  featuredIndex?: number;
}

export default function ProjectCard({ project, featuredIndex }: ProjectCardProps) {
  return (
    <div className="group rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-violet-500/50 transition-all duration-300 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between hover:shadow-2xl hover:shadow-violet-600/10">
      <div>
        {/* Card Header & Category Badge */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium tracking-wide bg-violet-500/10 text-violet-300 border border-violet-500/20">
              {project.category}
            </span>
            {featuredIndex === 0 && (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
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
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800 transition-colors"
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
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 border border-slate-800 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors mb-2 leading-snug">
          {project.title}
        </h3>

        {/* Short Tagline/Description */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
          {project.shortDescription}
        </p>

        {/* Problem Solved Box */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
            Problem Solved
          </div>
          <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
            {project.problemSolved}
          </p>
        </div>

        {/* Key Features Preview (First 3) */}
        <div className="mb-5 space-y-1.5">
          <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
            Core Architecture Highlights
          </div>
          {project.keyFeatures.slice(0, 3).map((feat, fIdx) => (
            <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Badges & View Details Action */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-800/60">
          {project.technologies.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-950/90 text-slate-300 border border-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs text-white bg-slate-800/90 hover:bg-violet-600 transition-all border border-slate-700/60 hover:border-violet-500 shadow-sm group/btn"
          >
            <span>View Architecture & Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
