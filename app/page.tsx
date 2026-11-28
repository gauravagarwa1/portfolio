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
import InteractiveBackground from "@/components/InteractiveBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#fafafa] dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 overflow-x-hidden transition-colors duration-300 selection:bg-violet-600 selection:text-white">
      {/* Interactive cursor spotlight & dynamic ambient background */}
      <InteractiveBackground />

      {/* Main page content container with controlled z-index */}
      <div className="relative z-10">
        <Navbar />
        <main>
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
    </div>
  );
}
