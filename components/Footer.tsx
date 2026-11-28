import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerNav = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/80 backdrop-blur-xl relative z-10 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <Link
              href="#home"
              className="flex items-center gap-2.5 font-mono font-bold text-lg tracking-tight text-slate-950 dark:text-white group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 via-purple-600 to-cyan-400 p-[1px] flex items-center justify-center shadow-sm">
                <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[7px] flex items-center justify-center">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300 font-extrabold text-sm">
                    GA.
                  </span>
                </div>
              </div>
              <span className="font-sans text-sm font-bold tracking-normal text-slate-800 dark:text-slate-200">
                Gaurav Agarwal
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Aspiring Software Developer passionate about backend engineering, full-stack systems, and building reliable applications that solve real-world problems.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3 font-bold">
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {footerNav.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors py-1 font-medium"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Back to top */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between space-y-4">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/gauravagarwa1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/gauravagarwa1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-[#0a66c2] border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:gaurav05gopi@gmail.com"
                aria-label="Direct Email"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-slate-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 font-mono">
          <div>
            &copy; {currentYear} Gaurav Agarwal. All rights reserved.
          </div>
          <div>
            Designed & Engineered with Next.js, TypeScript & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
