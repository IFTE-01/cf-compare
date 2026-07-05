import { ProblemComparison } from "../types";
import { getRatingColorClass } from "../utils/rankStyles";
import { ExternalLink, Award, Sparkles } from "lucide-react";

interface ProblemCardProps {
  comparison: ProblemComparison;
}

export default function ProblemCard({ comparison }: ProblemCardProps) {
  const { problem } = comparison;
  const rating = problem.rating;

  const getProblemUrl = (contestId: number | undefined, index: string) => {
    if (!contestId) return `https://codeforces.com/problemset`;
    if (contestId > 100000) {
      return `https://codeforces.com/gym/${contestId}/problem/${index}`;
    }
    return `https://codeforces.com/problemset/problem/${contestId}/${index}`;
  };

  const ratingClass = getRatingColorClass(rating);

  return (
    <div className="bg-slate-900/40 rounded-xl border border-slate-800/80 p-4 hover:border-slate-700 hover:shadow-lg hover:shadow-slate-950/20 transition-all duration-200 flex flex-col justify-between gap-3 h-full group">
      <div>
        {/* Rating and Index Row */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className={`px-2 py-0.5 rounded-md text-xs font-mono font-semibold border ${ratingClass}`}>
            {rating ? `${rating}` : "Unrated"}
          </span>
          <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-800/40 border border-slate-750 px-2 py-0.5 rounded-md">
            {problem.contestId ? `${problem.contestId}` : ""}{problem.index}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-slate-200 text-sm leading-snug group-hover:text-blue-400 transition-colors">
          <a
            href={getProblemUrl(problem.contestId, problem.index)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline flex items-center gap-1 inline"
          >
            {problem.name}
          </a>
        </h3>

        {/* Tags */}
        {problem.tags && problem.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {problem.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-[10px] bg-slate-800/60 hover:bg-slate-755 border border-slate-700/60 text-slate-400 px-1.5 py-0.5 rounded-sm transition-colors"
                title={tag}
              >
                {tag}
              </span>
            ))}
            {problem.tags.length > 4 && (
              <span className="text-[10px] text-slate-500 bg-slate-800/30 border border-slate-800 px-1.5 py-0.5 rounded-sm font-medium">
                +{problem.tags.length - 4} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Solving status visual footer */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1.5">
          {comparison.solvedByA && (
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50" title="Solved by User A" />
          )}
          {comparison.solvedByB && (
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500/50" title="Solved by User B" />
          )}
          {comparison.solvedByA && comparison.solvedByB && (
            <span className="text-[9px] font-semibold text-violet-400 bg-violet-500/10 px-1.5 py-0.5 rounded-sm border border-violet-500/20">
              Shared Solved
            </span>
          )}
        </div>

        <a
          href={getProblemUrl(problem.contestId, problem.index)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-300 flex items-center gap-0.5 transition-colors"
        >
          Solve <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
