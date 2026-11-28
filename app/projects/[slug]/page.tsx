import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Workflow, 
  Terminal, 
  ShieldCheck, 
  ChevronRight,
  Database,
  ArrowRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default function ProjectDetailsPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === params.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 bg-grid-pattern selection:bg-violet-900 selection:text-white">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-8">
          <Link href="/#projects" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
          <span>/</span>
          <span className="text-violet-400 font-semibold">{project.title.split("–")[0].trim()}</span>
        </div>

        {/* Project Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-400 mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.category} Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-3xl leading-relaxed mb-6">
            {project.tagline}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800/80">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 transition-all shadow-md active:scale-95"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Repository</span>
              </a>
            )}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-white bg-violet-600 hover:bg-violet-500 transition-all shadow-md active:scale-95"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Demo</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 px-3 py-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Live demo available upon verified request</span>
              </span>
            )}
          </div>
        </div>

        {/* Technical Specification Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content: Problem, Features & Architecture */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* The Problem Statement */}
            <section className="rounded-2xl bg-slate-900/50 border border-slate-800/80 p-6 sm:p-7 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <Terminal className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-bold text-white">The Problem Statement</h2>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {project.problemSolved}
              </p>
            </section>

            {/* Architecture Overview */}
            <section className="rounded-2xl bg-slate-900/50 border border-slate-800/80 p-6 sm:p-7 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-bold text-white">System Architecture & Design</h2>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-6">
                {project.architectureDetails}
              </p>

              {/* System Flow Steps */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Sequential Execution Flow
                </div>
                {project.systemFlow.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs sm:text-sm text-slate-300"
                  >
                    <span className="w-5 h-5 rounded-full bg-violet-600/30 text-violet-300 border border-violet-500/40 text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {sIdx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Complete Key Features */}
            <section className="rounded-2xl bg-slate-900/50 border border-slate-800/80 p-6 sm:p-7 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-bold text-white">Engineered Features & Capabilities</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.keyFeatures.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/90 flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Right Sidebar: Tech Stack & Engineering Highlights */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Tech Stack Card */}
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-6 backdrop-blur-xl">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-violet-400" />
                <span>Technologies Used</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-900 text-slate-200 border border-slate-700/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Technical Takeaways */}
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-6 backdrop-blur-xl">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Engineering Takeaways</span>
              </h3>
              <ul className="space-y-3">
                {project.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Pagination */}
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-4 space-y-3">
              <div className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">
                Explore Next Project
              </div>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-violet-500/60 transition-colors"
              >
                <div className="min-w-0 pr-2">
                  <div className="text-[10px] font-mono text-slate-400">Next</div>
                  <div className="text-xs font-bold text-white truncate group-hover:text-violet-300">
                    {nextProject.title.split("–")[0].trim()}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
