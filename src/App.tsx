import { useState, useEffect, useMemo } from "react";
import Header from "./components/Header";
import HandleInput from "./components/HandleInput";
import UserMiniCard from "./components/UserMiniCard";
import ComparisonResults from "./components/ComparisonResults";
import { compareUsers, ComparisonData } from "./services/cfApi";
import { Swords, Trophy, Activity, ArrowRight, Sparkles, BookOpen, Clock } from "lucide-react";

interface RecentCompare {
  handleA: string;
  handleB: string;
  timestamp: number;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
  
  // Active handles and rating constraints being analyzed
  const [activeHandles, setActiveHandles] = useState<{ a: string; b: string } | null>(null);
  const [ratingRange, setRatingRange] = useState<{ min: number; max: number }>({ min: 800, max: 3500 });
  
  const [recentComparisons, setRecentComparisons] = useState<RecentCompare[]>([]);

  // Load recent comparisons from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cf_recent_comparisons");
      if (stored) {
        setRecentComparisons(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load recents", e);
    }
  }, []);

  // Save a successful comparison to recents
  const saveToRecents = (a: string, b: string) => {
    try {
      let current = [...recentComparisons];
      // Remove duplicate if exists
      current = current.filter(
        (item) =>
          !(
            item.handleA.toLowerCase() === a.toLowerCase() &&
            item.handleB.toLowerCase() === b.toLowerCase()
          ) &&
          !(
            item.handleA.toLowerCase() === b.toLowerCase() &&
            item.handleB.toLowerCase() === a.toLowerCase()
          )
      );
      
      const updated = [{ handleA: a, handleB: b, timestamp: Date.now() }, ...current].slice(0, 5);
      setRecentComparisons(updated);
      localStorage.setItem("cf_recent_comparisons", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save to recents", e);
    }
  };

  const handleCompare = async (handleA: string, handleB: string, minR: number, maxR: number) => {
    setIsLoading(true);
    setError(null);
    setRatingRange({ min: minR, max: maxR });

    try {
      const data = await compareUsers(handleA, handleB);
      setComparisonData(data);
      setActiveHandles({ a: handleA, b: handleB });
      saveToRecents(handleA, handleB);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred while communicating with Codeforces.");
      setComparisonData(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Dynamically filter results by rating boundaries based on current rating selection
  const filteredComparisonData = useMemo(() => {
    if (!comparisonData) return null;

    const filterByRating = (item: any) => {
      const rating = item.problem.rating;
      // If problem is unrated, do we show it? Let's hide it if they specifically set a rating range filter, 
      // but if the filter is at extreme bounds, we can keep them. Usually rating filters mean only rated ones.
      if (rating === undefined || rating === null) return false;
      return rating >= ratingRange.min && rating <= ratingRange.max;
    };

    return {
      userAInfo: comparisonData.userAInfo,
      userBInfo: comparisonData.userBInfo,
      solvedOnlyA: comparisonData.solvedOnlyA.filter(filterByRating),
      solvedOnlyB: comparisonData.solvedOnlyB.filter(filterByRating),
      solvedByBoth: comparisonData.solvedByBoth.filter(filterByRating),
      allCompared: comparisonData.allCompared.filter(filterByRating),
    };
  }, [comparisonData, ratingRange]);

  const removeRecent = (index: number) => {
    const updated = recentComparisons.filter((_, i) => i !== index);
    setRecentComparisons(updated);
    localStorage.setItem("cf_recent_comparisons", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 antialiased flex flex-col pb-16">
      <Header />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex-1 space-y-8">
        
        {/* Top welcome explanation */}
        <section className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-slate-950/10">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 justify-center md:justify-start">
              <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
              Compare Competitors & Plan Your Ladder
            </h2>
            <p className="text-sm text-slate-450 leading-relaxed">
              Track differences in solved problem inventories between any two handles. Instantly see problems solved by your rival but missed by you, shared solutions, or unique challenges to set your training milestones.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl shadow-inner">
            <Clock className="w-4 h-4 text-blue-500" />
            <span>Sync Time: {new Date().toLocaleTimeString()} (UTC)</span>
          </div>
        </section>

        {/* Form Inputs */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <HandleInput onSubmit={handleCompare} isLoading={isLoading} error={error} />
          </div>

          {/* Recents List Sidebar */}
          <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-5 shadow-xl shadow-slate-950/20 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-400" /> Recent Comparisons
              </h3>
              
              {recentComparisons.length > 0 ? (
                <div className="space-y-2">
                  {recentComparisons.map((item, index) => (
                    <div
                      key={`${item.handleA}-${item.handleB}`}
                      className="group flex items-center justify-between p-2.5 rounded-xl border border-slate-850 bg-slate-900/40 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-200"
                    >
                      <button
                        onClick={() => handleCompare(item.handleA, item.handleB, 800, 3500)}
                        className="flex-1 text-left flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-blue-400 truncate cursor-pointer"
                      >
                        <span className="truncate">{item.handleA}</span>
                        <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" />
                        <span className="truncate">{item.handleB}</span>
                      </button>
                      
                      <button
                        onClick={() => removeRecent(index)}
                        className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1 py-0.5 rounded transition-all cursor-pointer"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border border-dashed border-slate-800 rounded-xl">
                  <p className="text-xs text-slate-500 font-medium">No recent searches yet</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">Your matches will show here</p>
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800 text-[11px] text-slate-500 space-y-1">
              <p className="font-semibold text-slate-400">How to use:</p>
              <p>1. Enter two handles (e.g. your handle and a competitor's).</p>
              <p>2. Set target rating constraints to narrow your focus.</p>
              <p>3. Explore problems divided into solved categories!</p>
            </div>
          </div>
        </section>

        {/* Loading Spinner Overlays or Static Skeleton */}
        {isLoading && (
          <section className="p-12 text-center bg-slate-900/40 rounded-3xl border border-slate-800 shadow-xl flex flex-col items-center justify-center gap-4">
            <div className="relative flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-slate-800 border-t-blue-500 rounded-full animate-spin" />
              <Swords className="w-5 h-5 text-blue-400 absolute animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-200">Fetching Codeforces Data</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                Calling Codeforces API user.status and parsing submissions history. This may take up to 5-10 seconds depending on handle size...
              </p>
            </div>
          </section>
        )}

        {/* Results Presentation Panel */}
        {!isLoading && filteredComparisonData && activeHandles && (
          <section className="space-y-6">
            
            {/* User Profile Cards Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UserMiniCard
                user={filteredComparisonData.userAInfo}
                fallbackHandle={activeHandles.a}
                role="User A"
              />
              <UserMiniCard
                user={filteredComparisonData.userBInfo}
                fallbackHandle={activeHandles.b}
                role="User B"
              />
            </div>

            {/* Quick Analytics Summary Board */}
            <div className="bg-slate-900/80 text-white rounded-2xl p-5 border border-slate-800 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1 text-center lg:text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Analyzed Rating Scope
                </span>
                <span className="font-mono text-lg font-bold text-slate-100 flex items-center justify-center lg:justify-start gap-1">
                  <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                  {ratingRange.min} - {ratingRange.max}
                </span>
              </div>

              <div className="space-y-1 text-center lg:text-left border-l border-slate-800 pl-0 lg:pl-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Unique Problems Solved
                </span>
                <span className="font-mono text-lg font-bold text-slate-100">
                  {filteredComparisonData.allCompared.length}
                </span>
              </div>

              <div className="space-y-1 text-center lg:text-left border-l border-slate-800 pl-0 lg:pl-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Shared Solutions
                </span>
                <span className="font-mono text-lg font-bold text-purple-400">
                  {filteredComparisonData.solvedByBoth.length}
                </span>
              </div>

              <div className="space-y-1 text-center lg:text-left border-l border-slate-800 pl-0 lg:pl-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Solved Exclusivity
                </span>
                <span className="text-xs text-slate-300 font-medium block">
                  <span className="text-blue-400 font-bold">{filteredComparisonData.solvedOnlyA.length}</span> by A vs.{" "}
                  <span className="text-red-400 font-bold">{filteredComparisonData.solvedOnlyB.length}</span> by B
                </span>
              </div>
            </div>

            {/* Tabbed Results Panel */}
            <ComparisonResults
              handleA={activeHandles.a}
              handleB={activeHandles.b}
              solvedOnlyA={filteredComparisonData.solvedOnlyA}
              solvedOnlyB={filteredComparisonData.solvedOnlyB}
              solvedByBoth={filteredComparisonData.solvedByBoth}
              allCompared={filteredComparisonData.allCompared}
            />

          </section>
        )}

        {/* Zero State / Quick Onboarding Dashboard */}
        {!isLoading && !filteredComparisonData && !error && (
          <section className="text-center py-20 bg-slate-900/40 rounded-3xl border border-slate-800 shadow-xl flex flex-col items-center justify-center gap-4 max-w-3xl mx-auto">
            <div className="p-3 bg-slate-950 border border-slate-850 rounded-2xl">
              <Swords className="w-8 h-8 text-blue-400" />
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className="text-md font-bold text-slate-200">No Comparison Active</h3>
              <p className="text-xs text-slate-450 leading-relaxed">
                Provide two distinct Codeforces handles above and press "Compare Now" or choose one of our CP legends examples to populate the comparative analytics dashboard.
              </p>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
