"use client";

import { useState, use } from "react";
import { useLeetCodeData } from "@/lib/leetcode";
import { TopSearchBar } from "@/components/dashboard/TopSearchBar";
import { ProfileHeader } from "@/components/dashboard/ProfileHeader";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { ContestPerformance } from "@/components/dashboard/ContestPerformance";
import { SubmissionHeatmap } from "@/components/dashboard/SubmissionHeatmap";
import { DifficultyChart } from "@/components/dashboard/DifficultyChart";
import { TopicChart } from "@/components/dashboard/TopicChart";
import { PercentileChart } from "@/components/dashboard/PercentileChart";
import { RecentSubmissions } from "@/components/dashboard/RecentSubmissions";

export default function ProfilePage({ params }: { params: Promise<{ profileName: string }> }) {
  const { profileName } = use(params);
  const [year, setYear] = useState<number | undefined>(undefined);
  const { data, isLoading, isError, error } = useLeetCodeData(profileName, year);

  return (
    <div className="flex flex-col w-full min-h-screen">
      <TopSearchBar currentUsername={profileName} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
          </div>
        )}

        {isError && (
          <div className="mt-8 p-4 border border-hard/30 bg-hard/10 text-hard text-sm rounded-sm text-center">
            Error: {error instanceof Error ? error.message : "Failed to load data"}
          </div>
        )}

        {data && !isError && (
          <div className={`animate-in fade-in duration-500 slide-in-from-bottom-4 ${isLoading ? 'opacity-50 transition-opacity' : ''}`}>
            <ProfileHeader data={data} />

            <StatsOverview data={data} />

            <ContestPerformance data={data} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <DifficultyChart data={data} />
              <PercentileChart data={data} />
            </div>

            <div className="mb-8 w-full">
              <TopicChart data={data} />
            </div>

            <SubmissionHeatmap data={data} year={year} onYearChange={setYear} />

            <div className="w-full">
              <RecentSubmissions data={data} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
