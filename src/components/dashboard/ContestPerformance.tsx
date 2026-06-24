import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Card } from "../ui/Card";
import { ChartContainer } from "../ui/ChartContainer";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function ContestPerformance({ data }: { data: any }) {
  if (!data || !data.userContestRanking) return null;

  const ranking = data.userContestRanking;
  const history = data.userContestRankingHistory?.filter(
    (h: any) => h.attended === true
  ) || [];

  const chartData = history.map((item: any) => ({
    name: item.contest.title,
    rating: Math.round(item.rating),
    date: new Date(item.contest.startTime * 1000).toLocaleDateString(),
  }));

  return (
    <div className="w-full mb-8">
      <SectionHeader title="Contest Performance" />
      <Card className="flex flex-col lg:flex-row gap-6 lg:gap-12">
        <div className="flex flex-col sm:flex-row lg:flex-col gap-6 justify-between lg:justify-start lg:min-w-[200px]">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Contest Rating
            </div>
            <div className="text-3xl font-semibold text-text-primary mt-1">
              {Math.round(ranking.rating).toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Global Ranking
            </div>
            <div className="text-xl font-medium text-text-primary mt-1">
              {ranking.globalRanking.toLocaleString()}{" "}
              <span className="text-sm text-text-muted">
                (Top {ranking.topPercentage}%)
              </span>
            </div>
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Attended
            </div>
            <div className="text-xl font-medium text-text-primary mt-1">
              {ranking.attendedContestsCount}
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 h-[200px] border-l-0 lg:border-l border-border lg:pl-12 pt-6 lg:pt-0 border-t lg:border-t-0 mt-6 lg:mt-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="date" hide />
              <YAxis
                domain={["auto", "auto"]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-chart-tooltip-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                  color: "var(--color-text-primary)",
                }}
                labelStyle={{ color: "var(--color-text-secondary)", marginBottom: "4px" }}
                itemStyle={{ color: "var(--color-text-primary)" }}
                labelFormatter={(label, payload) => {
                  if (payload && payload.length > 0) {
                    return payload[0].payload.name + " (" + label + ")";
                  }
                  return label;
                }}
              />
              <Line
                type="monotone"
                dataKey="rating"
                stroke="var(--color-medium)"
                strokeWidth={2}
                dot={{ fill: "var(--color-medium)", strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 0, fill: "var(--color-text-primary)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
