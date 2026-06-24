import React from "react";
import { MetricCard } from "../ui/MetricCard";
import { Trophy, Star, Target, Library } from "lucide-react";

export function StatsOverview({ data }: { data: Record<string, any> }) {
  if (!data || !data.matchedUser) return null;

  const profile = data.matchedUser.profile;
  const submitStats = data.matchedUser.submitStats;

  const totalSolved =
    submitStats.acSubmissionNum.find((s: Record<string, unknown>) => s.difficulty === "All")?.count || 0;

  const tagCounts = data.matchedUser.tagProblemCounts;
  const totalTopics = tagCounts ? 
    (tagCounts.advanced?.length || 0) + 
    (tagCounts.intermediate?.length || 0) + 
    (tagCounts.fundamental?.length || 0) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <MetricCard
        title="Total Solved"
        value={totalSolved}
        icon={Target}
      />
      <MetricCard
        title="Global Rank"
        value={profile.ranking > 0 ? profile.ranking.toLocaleString() : "Unranked"}
        icon={Trophy}
      />
      <MetricCard
        title="Reputation"
        value={profile.reputation}
        icon={Star}
      />
      <MetricCard
        title="Topics"
        value={totalTopics}
        icon={Library}
      />
    </div>
  );
}
