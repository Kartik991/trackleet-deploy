import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ChartContainer } from "../ui/ChartContainer";

export function PercentileChart({ data }: { data: any }) {
  if (!data || !data.matchedUser || !data.allQuestionsCount) return null;

  const stats = data.matchedUser.submitStats.acSubmissionNum;
  const totals = data.allQuestionsCount;

  const getPercentile = (difficulty: string) => {
    const solved = stats.find((s: any) => s.difficulty === difficulty)?.count || 0;
    const total = totals.find((t: any) => t.difficulty === difficulty)?.count || 1;
    return {
      solved,
      total,
      percentage: Math.min(100, Math.max(0, (solved / total) * 100)),
    };
  };

  const easy = getPercentile("Easy");
  const medium = getPercentile("Medium");
  const hard = getPercentile("Hard");

  const bars = [
    { label: "Easy", data: easy, color: "bg-easy", textColor: "text-easy" },
    { label: "Medium", data: medium, color: "bg-medium", textColor: "text-medium" },
    { label: "Hard", data: hard, color: "bg-hard", textColor: "text-hard" },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <SectionHeader title="Completion Progress" />
      <ChartContainer className="h-[250px] p-6 flex flex-col justify-center">
        <div className="flex flex-col gap-6">
          {bars.map((bar) => (
            <div key={bar.label} className="flex flex-col gap-2">
              <div className="flex justify-between items-end text-sm font-medium">
                <span className={`tracking-wider uppercase ${bar.textColor}`}>
                  {bar.label}
                </span>
                <span className="text-text-secondary">
                  <span className="text-text-primary">{bar.data.solved}</span> / {bar.data.total}
                </span>
              </div>
              <div className="w-full h-2 bg-border rounded-sm overflow-hidden">
                <div
                  className={`h-full ${bar.color} transition-all duration-1000 ease-out`}
                  style={{ width: `${bar.data.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </ChartContainer>
    </div>
  );
}
