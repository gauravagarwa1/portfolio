import { 
  GraduationCap, 
  MapPin, 
  Briefcase, 
  CheckCircle, 
  Building2, 
  Compass, 
  Sparkles 
} from "lucide-react";

export default function About() {
  const highlights = [
    {
      label: "Current Education",
      value: "MCA (Master of Computer Applications)",
      sub: "Alliance University (Class of 2026)",
      icon: GraduationCap,
      color: "text-violet-600 dark:text-violet-400",
      bg: "bg-violet-500/10 dark:bg-violet-500/20",
      border: "border-violet-500/30",
    },
    {
      label: "University",
      value: "Alliance University",
      sub: "Bengaluru, Karnataka",
      icon: Building2,
      color: "text-cyan-600 dark:text-cyan-400",
      bg: "bg-cyan-500/10 dark:bg-cyan-500/20",
      border: "border-cyan-500/30",
    },
    {
      label: "Location",
      value: "Bengaluru, India",
      sub: "Open to Relocation & Hybrid",
      icon: MapPin,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-500/10 dark:bg-emerald-500/20",
      border: "border-emerald-500/30",
    },
    {
      label: "Career Focus",
      value: "Software Development",
      sub: "Backend & Full-Stack Systems",
      icon: Briefcase,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-500/10 dark:bg-purple-500/20",
      border: "border-purple-500/30",
    },
    {
      label: "Availability",
      value: "Entry-Level Opportunities",
      sub: "Full-Time Roles & Internships",
      icon: CheckCircle,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-500/10 dark:bg-amber-500/20",
      border: "border-amber-500/30",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-xs sm:text-sm font-mono text-violet-600 dark:text-violet-400 mb-3 shadow-sm">
            <Compass className="w-4 h-4" />
            <span>BACKGROUND & OBJECTIVES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            About Me
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full mt-3" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative with enhanced typography */}
          <div className="lg:col-span-7 space-y-5 text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            <p className="p-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 shadow-md">
              I&apos;m an <strong className="text-slate-950 dark:text-white font-bold">MCA student at Alliance University, Bengaluru (Class of 2026)</strong>, with a strong interest in software development, backend engineering, and full-stack application development.
            </p>

            <p>
              I enjoy building practical applications that solve real-world problems. Through my projects, I have gained hands-on experience with <span className="text-slate-950 dark:text-slate-100 font-semibold">Java, Python, JavaScript, Node.js, databases, REST APIs, and web technologies</span>.
            </p>

            <p>
              I have worked on applications involving <strong className="text-slate-950 dark:text-slate-100 font-semibold">disaster relief coordination</strong>, <strong className="text-slate-950 dark:text-slate-100 font-semibold">verified information discovery</strong>, <strong className="text-slate-950 dark:text-slate-100 font-semibold">educational analytics</strong>, and <strong className="text-slate-950 dark:text-slate-100 font-semibold">face-recognition-based attendance</strong>.
            </p>

            <p>
              Alongside my technical learning, my experience in <span className="text-slate-900 dark:text-slate-200 font-medium">accounting support and family business operations</span> has helped me develop problem-solving, communication, responsibility, and business understanding.
            </p>

            <p className="text-violet-600 dark:text-violet-400 font-semibold text-lg">
              I&apos;m currently looking for opportunities to contribute to software development teams, learn from experienced engineers, and build reliable software products.
            </p>
          </div>

          {/* Compact Information Panel */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-3xl bg-white/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/90 p-6 sm:p-7 backdrop-blur-xl shadow-xl shadow-slate-950/5 dark:shadow-black/40">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Quick Profile Overview
                </span>
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active Candidate
                </span>
              </div>

              <div className="space-y-4">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3.5 hover:border-violet-500/40 transition-colors shadow-sm"
                    >
                      <div className={`p-2.5 rounded-xl ${item.bg} ${item.border} border shrink-0 mt-0.5`}>
                        <Icon className={`w-4 h-4 ${item.color}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {item.label}
                        </div>
                        <div className="text-sm sm:text-base font-bold text-slate-950 dark:text-white truncate">
                          {item.value}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  <span>Graduation Target</span>
                  <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">2026 &bull; MCA Alliance University</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
