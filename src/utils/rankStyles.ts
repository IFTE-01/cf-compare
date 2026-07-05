export interface RankStyle {
  name: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  bgBadge: string;
  glowColor: string;
}

export function getRankStyle(rating: number | undefined, rankName?: string): RankStyle {
  const normalizedRank = (rankName || "").toLowerCase().trim();
  const r = rating ?? 0;

  if (r >= 3000 || normalizedRank.includes("legendary grandmaster")) {
    return {
      name: "Legendary Grandmaster",
      textColor: "text-rose-400 font-extrabold tracking-tight",
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-500/30",
      bgBadge: "bg-rose-500/20 text-rose-300 border-rose-500/30",
      glowColor: "shadow-rose-500/20",
    };
  }
  if (r >= 2600 || normalizedRank.includes("international grandmaster")) {
    return {
      name: "International Grandmaster",
      textColor: "text-rose-400 font-bold",
      bgColor: "bg-rose-500/5",
      borderColor: "border-rose-500/20",
      bgBadge: "bg-rose-500/15 text-rose-300 border-rose-500/20",
      glowColor: "shadow-rose-500/10",
    };
  }
  if (r >= 2400 || normalizedRank.includes("grandmaster")) {
    return {
      name: "Grandmaster",
      textColor: "text-red-400 font-bold",
      bgColor: "bg-red-500/5",
      borderColor: "border-red-500/20",
      bgBadge: "bg-red-500/15 text-red-300 border-red-500/20",
      glowColor: "shadow-red-500/10",
    };
  }
  if (r >= 2300 || normalizedRank.includes("international master")) {
    return {
      name: "International Master",
      textColor: "text-amber-400 font-bold",
      bgColor: "bg-amber-500/5",
      borderColor: "border-amber-500/20",
      bgBadge: "bg-amber-500/15 text-amber-300 border-amber-500/20",
      glowColor: "shadow-amber-500/10",
    };
  }
  if (r >= 2100 || normalizedRank.includes("master")) {
    return {
      name: "Master",
      textColor: "text-amber-300 font-semibold",
      bgColor: "bg-amber-500/5",
      borderColor: "border-amber-500/10",
      bgBadge: "bg-amber-500/10 text-amber-300 border-amber-500/15",
      glowColor: "shadow-amber-500/5",
    };
  }
  if (r >= 1900 || normalizedRank.includes("candidate master")) {
    return {
      name: "Candidate Master",
      textColor: "text-violet-400 font-semibold",
      bgColor: "bg-violet-500/10",
      borderColor: "border-violet-500/20",
      bgBadge: "bg-violet-500/20 text-violet-300 border-violet-500/30",
      glowColor: "shadow-violet-500/10",
    };
  }
  if (r >= 1600 || normalizedRank.includes("expert")) {
    return {
      name: "Expert",
      textColor: "text-blue-400 font-semibold",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
      bgBadge: "bg-blue-500/20 text-blue-300 border-blue-500/30",
      glowColor: "shadow-blue-500/10",
    };
  }
  if (r >= 1400 || normalizedRank.includes("specialist")) {
    return {
      name: "Specialist",
      textColor: "text-cyan-400 font-medium",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
      bgBadge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      glowColor: "shadow-cyan-500/10",
    };
  }
  if (r >= 1200 || normalizedRank.includes("pupil")) {
    return {
      name: "Pupil",
      textColor: "text-emerald-400 font-medium",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
      bgBadge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      glowColor: "shadow-emerald-500/10",
    };
  }
  if (r > 0 || normalizedRank.includes("newbie")) {
    return {
      name: "Newbie",
      textColor: "text-slate-400 font-medium",
      bgColor: "bg-slate-500/5",
      borderColor: "border-slate-500/10",
      bgBadge: "bg-slate-500/10 text-slate-300 border-slate-500/20",
      glowColor: "shadow-slate-500/5",
    };
  }

  return {
    name: "Unrated",
    textColor: "text-slate-500 font-normal",
    bgColor: "bg-slate-900",
    borderColor: "border-slate-800",
    bgBadge: "bg-slate-800 text-slate-400 border-slate-700",
    glowColor: "shadow-transparent",
  };
}

export function getRatingColorClass(rating: number | undefined): string {
  const r = rating ?? 0;
  if (r === 0) return "text-slate-400 bg-slate-900 border-slate-800";
  if (r < 1200) return "text-slate-400 bg-slate-800/40 border-slate-700/50";
  if (r < 1400) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
  if (r < 1600) return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
  if (r < 1900) return "text-blue-400 bg-blue-500/10 border-blue-500/20";
  if (r < 2100) return "text-violet-400 bg-violet-500/10 border-violet-500/20";
  if (r < 2300) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  if (r < 2400) return "text-amber-300 bg-amber-500/15 border-amber-500/30";
  return "text-rose-400 bg-rose-500/10 border-rose-500/20";
}
