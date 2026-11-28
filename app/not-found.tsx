import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080c15] text-slate-900 dark:text-slate-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-8 backdrop-blur-xl text-center space-y-6 shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-violet-500/15 border border-violet-500/30 text-violet-600 dark:text-violet-400 mx-auto flex items-center justify-center shadow-md">
          <Terminal className="w-7 h-7" />
        </div>

        <div>
          <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest font-bold">
            HTTP 404 &bull; Page Not Found
          </span>
          <h1 className="text-3xl font-extrabold text-slate-950 dark:text-white mt-2">
            Route Not Registered
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
            The page or resource you requested could not be located on this server. It might have been moved or does not exist.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-600/30 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
