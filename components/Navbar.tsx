"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-5 transition-all duration-300">
      <nav
        className={`w-full max-w-6xl mx-auto rounded-2xl transition-all duration-300 px-4 sm:px-6 py-3 flex items-center justify-between border ${
          isScrolled
            ? "bg-white/90 dark:bg-slate-950/85 backdrop-blur-xl border-slate-200 dark:border-slate-800/80 shadow-xl shadow-slate-950/5 dark:shadow-black/50"
            : "bg-white/70 dark:bg-slate-900/40 backdrop-blur-md border-slate-200/80 dark:border-slate-800/40 shadow-sm"
        }`}
      >
        {/* Brand Logo */}
        <Link
          href="#home"
          className="flex items-center gap-2.5 font-mono font-bold text-lg tracking-tight text-slate-950 dark:text-white group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 via-purple-600 to-cyan-400 p-[1px] flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[7px] flex items-center justify-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300 font-extrabold text-sm">
                GA.
              </span>
            </div>
          </div>
          <span className="hidden sm:inline-block font-sans text-sm font-bold tracking-normal text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-white transition-colors">
            Gaurav Agarwal
          </span>
        </Link>

        {/* Desktop Navigation Links with slightly larger text */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? "text-violet-600 dark:text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/40"
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Action Buttons, Theme Toggle & Socials */}
        <div className="hidden sm:flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <a
            href="https://github.com/gauravagarwa1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all border border-slate-200 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com/in/gauravagarwa1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-[#0a66c2] hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all border border-slate-200 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="/Gaurav_Agarwal_Resume.pdf"
            download="Gaurav_Agarwal_Resume.pdf"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 transition-all shadow-md shadow-violet-600/25 active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors border border-slate-200 dark:border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-4 top-20 rounded-2xl bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xl z-50 flex flex-col gap-4 animate-float">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === item.href.substring(1)
                    ? "bg-violet-600/10 dark:bg-violet-600/20 text-violet-600 dark:text-violet-300 border border-violet-500/30"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Connect & Profiles</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/gauravagarwa1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-800"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/gauravagarwa1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-white border border-slate-200 dark:border-slate-800"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            <a
              href="/Gaurav_Agarwal_Resume.pdf"
              download="Gaurav_Agarwal_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 transition-all shadow-lg shadow-violet-600/30"
            >
              <Download className="w-4 h-4" />
              <span>Download Verified Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
