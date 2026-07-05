import { UserInfo } from "../types";
import { getRankStyle } from "../utils/rankStyles";
import { ExternalLink, Trophy, Flame, Landmark, Activity } from "lucide-react";

interface UserMiniCardProps {
  user?: UserInfo;
  fallbackHandle: string;
  role: "User A" | "User B";
}

export default function UserMiniCard({ user, fallbackHandle, role }: UserMiniCardProps) {
  const handle = user?.handle || fallbackHandle;
  const rating = user?.rating;
  const maxRating = user?.maxRating;
  const rank = user?.rank || "Unrated";
  const maxRank = user?.maxRank || "Unrated";
  
  const currentRankStyle = getRankStyle(rating, rank);
  const maxRankStyle = getRankStyle(maxRating, maxRank);

  // Parse avatar correctly (Codeforces avatar URLs sometimes start with //)
  const getAvatarUrl = (url: string | undefined) => {
    if (!url) return `https://placeholder.co/150?text=${encodeURIComponent(handle)}`;
    if (url.startsWith("//")) return `https:${url}`;
    return url;
  };

  const formattedDate = user?.registrationTimeSeconds
    ? new Date(user.registrationTimeSeconds * 1000).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : "N/A";

  const isOnline = user?.lastOnlineTimeSeconds
    ? Date.now() / 1000 - user.lastOnlineTimeSeconds < 15 * 60 // Online if active in the last 15 minutes
    : false;

  return (
    <div className={`p-5 rounded-2xl bg-slate-900/50 border border-slate-800 shadow-xl shadow-slate-950/25 flex flex-col sm:flex-row gap-5 items-start sm:items-center relative overflow-hidden transition-all duration-300 hover:border-slate-700`}>
      {/* Decorative role tag in top right */}
      <div className={`absolute top-0 right-0 px-3 py-1 rounded-bl-xl text-[10px] font-mono tracking-wider uppercase font-semibold border-l border-b ${
        role === "User A" 
          ? "bg-blue-500/15 text-blue-400 border-blue-500/20" 
          : "bg-red-500/15 text-red-400 border-red-500/20"
      }`}>
        {role}
      </div>

      {/* Avatar with dynamic indicator */}
      <div className="relative shrink-0 mx-auto sm:mx-0">
        <img
          src={getAvatarUrl(user?.avatar || user?.titlePhoto)}
          alt={handle}
          referrerPolicy="no-referrer"
          className="w-20 h-20 rounded-xl object-cover border border-slate-800 shadow-inner bg-slate-950"
        />
        {user?.lastOnlineTimeSeconds && (
          <span className={`absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-slate-950 ${isOnline ? "bg-emerald-500" : "bg-slate-500"}`} title={isOnline ? "Online" : "Offline"}>
            <span className={`h-2 w-2 rounded-full ${isOnline ? "animate-pulse bg-emerald-100" : ""}`} />
          </span>
        )}
      </div>

      {/* Profile Details */}
      <div className="flex-1 w-full text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2 justify-center sm:justify-start">
          <a
            href={`https://codeforces.com/profile/${handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold hover:underline inline-flex items-center gap-1.5 justify-center sm:justify-start"
          >
            <span className={currentRankStyle.textColor}>{handle}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
          </a>
          <span className={`inline-block px-2 py-0.5 rounded-md text-[11px] border font-medium ${currentRankStyle.bgBadge}`}>
            {currentRankStyle.name}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-800/40 border border-slate-750 p-2.5 rounded-xl">
            <div className="text-slate-400 flex items-center gap-1 mb-1 justify-center sm:justify-start">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Current Rating</span>
            </div>
            <p className="font-mono text-sm font-semibold text-slate-200">
              {rating ? rating : "Unrated"}
            </p>
          </div>

          <div className="bg-slate-800/40 border border-slate-750 p-2.5 rounded-xl">
            <div className="text-slate-400 flex items-center gap-1 mb-1 justify-center sm:justify-start">
              <Flame className="w-3.5 h-3.5 text-rose-500" />
              <span>Max Rating</span>
            </div>
            <p className="font-mono text-sm font-semibold text-slate-200">
              {maxRating ? `${maxRating} (${maxRankStyle.name})` : "Unrated"}
            </p>
          </div>

          <div className="bg-slate-800/40 border border-slate-750 p-2.5 rounded-xl col-span-1">
            <div className="text-slate-400 flex items-center gap-1 mb-1 justify-center sm:justify-start">
              <Landmark className="w-3.5 h-3.5 text-blue-400" />
              <span>Organization</span>
            </div>
            <p className="truncate text-slate-300 font-medium" title={user?.organization || "None"}>
              {user?.organization || "None"}
            </p>
          </div>

          <div className="bg-slate-800/40 border border-slate-750 p-2.5 rounded-xl col-span-1">
            <div className="text-slate-400 flex items-center gap-1 mb-1 justify-center sm:justify-start">
              <Activity className="w-3.5 h-3.5 text-purple-400" />
              <span>Registered</span>
            </div>
            <p className="text-slate-300 font-medium">
              {formattedDate}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
