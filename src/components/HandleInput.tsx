import React, { useState } from "react";
import { Search, User, Info, AlertTriangle, Play } from "lucide-react";

interface HandleInputProps {
  onSubmit: (handleA: string, handleB: string, minRating: number, maxRating: number) => void;
  isLoading: boolean;
  error: string | null;
}

const RATING_STEPS = Array.from({ length: 28 }, (_, i) => 800 + i * 100); // 800 to 3500

export default function HandleInput({ onSubmit, isLoading, error }: HandleInputProps) {
  const [handleA, setHandleA] = useState("");
  const [handleB, setHandleB] = useState("");
  const [minRating, setMinRating] = useState<number>(800);
  const [maxRating, setMaxRating] = useState<number>(3500);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleA.trim() || !handleB.trim()) return;
    onSubmit(handleA.trim(), handleB.trim(), minRating, maxRating);
  };

  const loadExample = (a: string, b: string, minR = 800, maxR = 3500) => {
    setHandleA(a);
    setHandleB(b);
    setMinRating(minR);
    setMaxRating(maxR);
    onSubmit(a, b, minR, maxR);
  };

  return (
    <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6 shadow-xl shadow-slate-950/20">
      <h2 className="text-md font-semibold text-slate-200 mb-4 flex items-center gap-2">
        <Search className="w-4 h-4 text-blue-400" />
        Enter Handles to Compare
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Handle A Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block ml-1">
              First Handle (User A)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <User className="w-4 h-4 text-slate-500" />
              </span>
              <input
                type="text"
                disabled={isLoading}
                value={handleA}
                onChange={(e) => setHandleA(e.target.value)}
                placeholder="e.g. tourist"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800/60 border border-slate-700 rounded-xl text-sm font-medium text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all duration-200 placeholder-slate-500 disabled:opacity-75"
                required
              />
            </div>
          </div>

          {/* Handle B Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block ml-1">
              Second Handle (User B)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <User className="w-4 h-4 text-slate-500" />
              </span>
              <input
                type="text"
                disabled={isLoading}
                value={handleB}
                onChange={(e) => setHandleB(e.target.value)}
                placeholder="e.g. Benq"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800/60 border border-slate-700 rounded-xl text-sm font-medium text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-red-500/40 focus:border-red-500 transition-all duration-200 placeholder-slate-500 disabled:opacity-75"
                required
              />
            </div>
          </div>
        </div>

        {/* Rating Selectors */}
        <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800">
          <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-3">
            Problem Rating Filter (Preset Constraint)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-slate-500 block">Min Rating</label>
              <select
                disabled={isLoading}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-mono font-medium text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              >
                {RATING_STEPS.map((r) => (
                  <option key={`min-${r}`} value={r} disabled={r > maxRating} className="bg-slate-900 text-slate-200">
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-slate-500 block">Max Rating</label>
              <select
                disabled={isLoading}
                value={maxRating}
                onChange={(e) => setMaxRating(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-mono font-medium text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              >
                {RATING_STEPS.map((r) => (
                  <option key={`max-${r}`} value={r} disabled={r < minRating} className="bg-slate-900 text-slate-200">
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1.5">
            <Info className="w-3 h-3 text-blue-400" />
            Only problems in this rating range will be fetched and analyzed.
          </p>
        </div>

        {/* Error notice */}
        {error && (
          <div className="p-3.5 bg-rose-950/40 border border-rose-900 rounded-xl flex items-start gap-2 text-rose-300 text-xs">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">Comparison Failed</p>
              <p className="text-rose-300/90 leading-relaxed font-sans">{error}</p>
            </div>
          </div>
        )}

        {/* Submit Button & Example triggers */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          {/* Quick Example Comparison Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Quick Examples:</span>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => loadExample("tourist", "Benq", 1600, 3500)}
              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
            >
              tourist vs Benq
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => loadExample("Radewoosh", "mnvzv", 1200, 2800)}
              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
            >
              Radewoosh vs mnvzv
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || !handleA.trim() || !handleB.trim()}
            className="w-full sm:w-auto px-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-600/20 active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Comparing...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Analyze
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
