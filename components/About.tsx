import { 
  GraduationCap, 
  MapPin, 
  Briefcase, 
  CheckCircle, 
  Building2, 
  Layers, 
  Compass, 
  Sparkles 
} from "lucide-react";

export default function About() {
  const highlights = [
    {
      label: "Current Education",
      value: "MCA (Master of Computer Applications)",
      sub: "Alliance University",
      icon: GraduationCap,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
      border: "border-violet-500/20",
    },
    {
      label: "University",
      value: "Alliance University",
      sub: "Bengaluru, Karnataka",
      icon: Building2,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
    },
    {
      label: "Location",
      value: "Bengaluru, India",
      sub: "Open to Relocation & Hybrid",
      icon: MapPin,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      label: "Career Focus",
      value: "Software Development",
      sub: "Backend & Full-Stack Systems",
      icon: Briefcase,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
    {
      label: "Availability",
      value: "Entry-Level Opportunities",
      sub: "Full-Time Roles & Internships",
      icon: CheckCircle,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-400 mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>BACKGROUND & OBJECTIVES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full mt-3" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
              I&apos;m an <strong className="text-white font-semibold">MCA student at Alliance University, Bengaluru</strong>, with a strong interest in software development, backend engineering, and full-stack application development.
            </p>

            <p>
              I enjoy building practical applications that solve real-world problems. Through my projects, I have gained hands-on experience with <span className="text-slate-100 font-medium">Java, Python, JavaScript, Node.js, databases, REST APIs, and modern web technologies</span>.
            </p>

            <p>
              I have worked on applications involving <strong className="text-slate-100 font-semibold">disaster relief coordination</strong>, <strong className="text-slate-100 font-semibold">verified information discovery</strong>, <strong className="text-slate-100 font-semibold">educational analytics</strong>, and <strong className="text-slate-100 font-semibold">face-recognition-based attendance</strong>.
            </p>

            <p>
              Alongside my technical learning, my experience in <span className="text-slate-200">accounting support and family business operations</span> has helped me develop problem-solving, communication, responsibility, and business understanding.
            </p>

            <p className="text-violet-300 font-medium">
              I&apos;m currently looking for opportunities to contribute to software development teams, learn from experienced engineers, and build reliable software products.
            </p>
          </div>

          {/* Compact Information Panel */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800/90 p-6 sm:p-7 backdrop-blur-xl shadow-xl shadow-black/40">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Quick Profile Overview
                </span>
                <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active Candidate
                </span>
              </div>

              <div className="space-y-4">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 flex items-start gap-3.5 hover:border-slate-700 transition-colors"
                    >
                      <div className={`p-2 rounded-lg ${item.bg} ${item.border} border shrink-0 mt-0.5`}>
                        <Icon className={`w-4 h-4 ${item.color}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          {item.label}
                        </div>
                        <div className="text-sm font-semibold text-white truncate">
                          {item.value}
                        </div>
                        <div className="text-xs text-slate-400">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Graduation Readiness</span>
                  <span className="font-mono text-cyan-400">Continuous Growth</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
