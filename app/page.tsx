import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";
import CodingProfiles from "@/components/CodingProfiles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#fafafa] dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 overflow-x-hidden transition-colors duration-300 selection:bg-violet-600 selection:text-white">
      {/* Smooth, elegant ambient background glow orbs — zero grid lines */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-violet-200/40 via-purple-100/20 to-transparent dark:from-violet-600/20 dark:via-purple-600/10 dark:to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="fixed top-1/3 -right-20 w-[500px] h-[500px] bg-sky-200/30 dark:bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="fixed bottom-10 -left-20 w-[500px] h-[500px] bg-violet-200/25 dark:bg-violet-900/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
