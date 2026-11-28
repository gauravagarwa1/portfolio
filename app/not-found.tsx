import Link from "next/link";
import { ArrowLeft, Terminal, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 bg-grid-pattern flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl bg-slate-900/60 border border-slate-800 p-8 backdrop-blur-xl text-center space-y-6">
        <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 mx-auto flex items-center justify-center">
          <Terminal className="w-6 h-6" />
        </div>

        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            HTTP 404 &bull; Page Not Found
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-2">
            Route Not Registered
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            The page or resource you requested could not be located on this server. It might have been moved or does not exist.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium text-xs sm:text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all shadow-md shadow-violet-600/20"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
