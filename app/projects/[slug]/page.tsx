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
  Terminal, 
  ShieldCheck, 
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080c15] text-slate-900 dark:text-slate-100 selection:bg-violet-600 selection:text-white transition-colors duration-350">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 mb-8 font-semibold">
          <Link href="/#projects" className="flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
          <span>/</span>
          <span className="text-violet-600 dark:text-violet-400">{project.title.split("–")[0].trim()}</span>
        </div>

        {/* Project Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-violet-500/15 border border-violet-500/30 text-xs sm:text-sm font-mono font-bold text-violet-600 dark:text-violet-400 mb-4 shadow-sm">
            <Layers className="w-4 h-4" />
            <span>{project.category} Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 font-medium max-w-3xl leading-relaxed mb-6">
            {project.tagline}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700/80 hover:border-violet-500 transition-all shadow-md active:scale-95 hover:shadow-violet-500/20"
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-violet-600 hover:bg-violet-500 transition-all shadow-md active:scale-95 shadow-violet-600/30"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Demo</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-400 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Live demo available upon verified request</span>
              </span>
            )}
          </div>
        </div>

        {/* Technical Specification Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* The Problem Statement */}
            <section className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl shadow-md dark-glow-card">
              <div className="flex items-center gap-3 mb-3.5">
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 shadow-sm">
                  <Terminal className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">The Problem Statement</h2>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                {project.problemSolved}
              </p>
            </section>

            {/* Architecture Overview */}
            <section className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl shadow-md dark-glow-card">
              <div className="flex items-center gap-3 mb-3.5">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shadow-sm">
                  <Cpu className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">System Architecture & Design</h2>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base mb-6">
                {project.architectureDetails}
              </p>

              {/* System Flow Steps */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2">
                  Sequential Execution Flow
                </div>
                {project.systemFlow.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-300 shadow-sm transition-all hover:border-violet-500/50"
                  >
                    <span className="w-6 h-6 rounded-full bg-violet-600/25 text-violet-700 dark:text-violet-300 border border-violet-500/40 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {sIdx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Complete Key Features */}
            <section className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl shadow-md dark-glow-card">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">Engineered Features & Capabilities</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.keyFeatures.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/90 flex items-start gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 shadow-sm hover:border-emerald-500/50 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Tech Stack Card */}
            <div className="rounded-3xl bg-white dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 backdrop-blur-xl shadow-md dark-glow-card">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-violet-500" />
                <span>Technologies Used</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-cyan-500/60 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Technical Takeaways */}
            <div className="rounded-3xl bg-white dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 backdrop-blur-xl shadow-md dark-glow-card">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Engineering Takeaways</span>
              </h3>
              <ul className="space-y-3.5">
                {project.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0 mt-1.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Pagination */}
            <div className="rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-md">
              <div className="text-xs font-mono uppercase text-slate-500 tracking-wider font-bold">
                Explore Next Project
              </div>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-violet-500/80 hover:shadow-lg hover:shadow-violet-600/20 transition-all shadow-sm"
              >
                <div className="min-w-0 pr-2">
                  <div className="text-[11px] font-mono text-slate-500">Next</div>
                  <div className="text-sm font-extrabold text-slate-950 dark:text-white truncate group-hover:text-violet-600 dark:group-hover:text-violet-300">
                    {nextProject.title.split("–")[0].trim()}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-950 dark:group-hover:text-white group-hover:translate-x-1.5 transition-all" />
              </Link>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
