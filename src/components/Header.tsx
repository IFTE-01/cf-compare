import { Code2, Swords } from "lucide-react";

export default function Header() {
  return (
    <header className="relative py-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md">
      {/* Visual brand colored stripes top border */}
      <div className="absolute top-0 left-0 right-0 h-1 flex">
        <div className="w-1/3 h-full bg-blue-600" />
        <div className="w-1/3 h-full bg-rose-600" />
        <div className="w-1/3 h-full bg-amber-500" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-blue-500/10">
            <Swords className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-100 flex items-center gap-2">
              Alam Tech <span className="text-blue-500">Handle Comparer</span>
            </h1>
            <p className="text-xs text-slate-400">
              Interactive dual profiles comparison & problem set analyzer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-850 border border-slate-800 px-3 py-1.5 rounded-lg shadow-inner">
          <Code2 className="w-3.5 h-3.5 text-blue-500" />
          <span>API STATUS: <span className="text-emerald-400 font-semibold">OPERATIONAL</span></span>
        </div>
      </div>
    </header>
  );
}
