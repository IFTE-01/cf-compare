import { useState, useMemo } from "react";
import { ProblemComparison } from "../types";
import ProblemCard from "./ProblemCard";
import { Search, Filter, SortAsc, BookOpen, UserCheck, Users, SlidersHorizontal, ChevronLeft, ChevronRight, Hash } from "lucide-react";

interface ComparisonResultsProps {
  handleA: string;
  handleB: string;
  solvedOnlyA: ProblemComparison[];
  solvedOnlyB: ProblemComparison[];
  solvedByBoth: ProblemComparison[];
  allCompared: ProblemComparison[];
}

type TabType = "onlyA" | "onlyB" | "both";

export default function ComparisonResults({
  handleA,
  handleB,
  solvedOnlyA,
  solvedOnlyB,
  solvedByBoth,
  allCompared,
}: ComparisonResultsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("onlyA");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [sortBy, setSortBy] = useState<"ratingAsc" | "ratingDesc" | "nameAsc" | "contestDesc">("ratingAsc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 32;

  // Extract all unique tags across the combined dataset
  const allUniqueTags = useMemo(() => {
    const tags = new Set<string>();
    allCompared.forEach((comp) => {
      if (comp.problem.tags) {
        comp.problem.tags.forEach((tag) => tags.add(tag));
      }
    });
    return ["All", ...Array.from(tags).sort()];
  }, [allCompared]);

  // Select the raw list based on active tab
  const rawList = useMemo(() => {
    switch (activeTab) {
      case "onlyA":
        return solvedOnlyA;
      case "onlyB":
        return solvedOnlyB;
      case "both":
        return solvedByBoth;
      default:
        return [];
    }
  }, [activeTab, solvedOnlyA, solvedOnlyB, solvedByBoth]);

  // Reset page when tab or filters change
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  // Filter and sort list
  const filteredAndSortedList = useMemo(() => {
    let result = [...rawList];

    // Text search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((comp) => {
        const nameMatch = comp.problem.name.toLowerCase().includes(query);
        const indexMatch = comp.problem.index.toLowerCase().includes(query);
        const contestMatch = comp.problem.contestId?.toString().includes(query);
        const tagsMatch = comp.problem.tags?.some((t) => t.toLowerCase().includes(query));
        return nameMatch || indexMatch || contestMatch || tagsMatch;
      });
    }

    // Tag filter
    if (selectedTag !== "All") {
      result = result.filter((comp) =>
        comp.problem.tags?.includes(selectedTag)
      );
    }

    // Sorting
    result.sort((a, b) => {
      const rA = a.problem.rating ?? 0;
      const rB = b.problem.rating ?? 0;

      switch (sortBy) {
        case "ratingAsc":
          // Put unrated at the end or handle 0
          if (rA === 0) return 1;
          if (rB === 0) return -1;
          return rA - rB;
        case "ratingDesc":
          return rB - rA;
        case "nameAsc":
          return a.problem.name.localeCompare(b.problem.name);
        case "contestDesc":
          return (b.problem.contestId ?? 0) - (a.problem.contestId ?? 0);
        default:
          return 0;
      }
    });

    return result;
  }, [rawList, searchQuery, selectedTag, sortBy]);

  // Pagination logic
  const totalItems = filteredAndSortedList.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedList = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedList.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedList, currentPage]);

  const changePage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="space-y-6">
      {/* Set Category Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
        <button
          onClick={() => handleTabChange("onlyA")}
          className={`px-4 py-3 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === "onlyA"
              ? "bg-slate-800 text-blue-400 shadow-lg shadow-blue-500/5 border border-slate-700"
              : "text-slate-450 hover:text-slate-200 hover:bg-slate-800/30"
          }`}
        >
          <UserCheck className="w-4 h-4 text-blue-400" />
          <span className="truncate">Only {handleA}</span>
          <span className="px-1.5 py-0.5 rounded-md bg-slate-900 border border-slate-850 text-[10px] font-mono font-bold">
            {solvedOnlyA.length}
          </span>
        </button>

        <button
          onClick={() => handleTabChange("onlyB")}
          className={`px-4 py-3 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === "onlyB"
              ? "bg-slate-800 text-red-400 shadow-lg shadow-red-500/5 border border-slate-700"
              : "text-slate-450 hover:text-slate-200 hover:bg-slate-800/30"
          }`}
        >
          <UserCheck className="w-4 h-4 text-red-400" />
          <span className="truncate">Only {handleB}</span>
          <span className="px-1.5 py-0.5 rounded-md bg-slate-900 border border-slate-850 text-[10px] font-mono font-bold">
            {solvedOnlyB.length}
          </span>
        </button>

        <button
          onClick={() => handleTabChange("both")}
          className={`px-4 py-3 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === "both"
              ? "bg-slate-800 text-violet-400 shadow-lg shadow-violet-500/5 border border-slate-700"
              : "text-slate-450 hover:text-slate-200 hover:bg-slate-800/30"
          }`}
        >
          <Users className="w-4 h-4 text-violet-400" />
          <span>Both Solved</span>
          <span className="px-1.5 py-0.5 rounded-md bg-slate-900 border border-slate-850 text-[10px] font-mono font-bold">
            {solvedByBoth.length}
          </span>
        </button>
      </div>

      {/* Dynamic Filters and Search Panel */}
      <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-5 shadow-xl shadow-slate-950/20 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="w-4 h-4 text-slate-500" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by problem name, index, contest or tags..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-xl text-xs font-medium text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all placeholder-slate-500"
            />
          </div>

          {/* Quick Stats Summary */}
          <div className="flex items-center gap-3 text-xs bg-slate-800/40 border border-slate-750 px-4 py-2.5 rounded-xl self-start md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <span className="text-slate-400">Showing:</span>
            <span className="font-mono font-bold text-slate-200">{totalItems}</span>
            <span className="text-slate-400">of</span>
            <span className="font-mono font-semibold text-slate-500">{rawList.length}</span>
            <span className="text-slate-500">problems</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
          {/* Tag Select */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-500" /> Filter by Topic Tag
            </label>
            <select
              value={selectedTag}
              onChange={(e) => {
                setSelectedTag(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
            >
              {allUniqueTags.map((tag) => (
                <option key={tag} value={tag} className="bg-slate-900 text-slate-200">
                  {tag === "All" ? "All Tags / Topics" : tag}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <SortAsc className="w-3 h-3 text-slate-500" /> Sort Results
            </label>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as any);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
            >
              <option value="ratingAsc" className="bg-slate-900 text-slate-200">Difficulty: Low to High</option>
              <option value="ratingDesc" className="bg-slate-900 text-slate-200">Difficulty: High to Low</option>
              <option value="nameAsc" className="bg-slate-900 text-slate-200">Problem Name: A to Z</option>
              <option value="contestDesc" className="bg-slate-900 text-slate-200">Contest ID: Newest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid display */}
      {paginatedList.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paginatedList.map((comp) => (
              <div key={comp.key} className="h-full">
                <ProblemCard comparison={comp} />
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-800 pt-5 flex-col sm:flex-row gap-4">
              <span className="text-xs text-slate-500">
                Page <span className="font-semibold text-slate-300">{currentPage}</span> of{" "}
                <span className="font-semibold text-slate-300">{totalPages}</span>
              </span>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 disabled:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Generate sliding subset of page buttons for neat desktop layout */}
                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum = currentPage;
                    if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    // Filter safety for small totalPages
                    if (pageNum < 1 || pageNum > totalPages) return null;

                    return (
                      <button
                        key={pageNum}
                        onClick={() => changePage(pageNum)}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          currentPage === pageNum
                            ? "bg-blue-600 text-white border-blue-500"
                            : "border border-slate-700 bg-slate-850 hover:bg-slate-700 text-slate-300"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 disabled:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/20 rounded-2xl border border-slate-800">
          <BookOpen className="w-8 h-8 text-slate-650 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-300 mb-1">No problems found</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Try resetting your search query, choosing "All Tags", or widening your rating scope filter.
          </p>
        </div>
      )}
    </div>
  );
}
