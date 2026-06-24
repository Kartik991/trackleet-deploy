import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ChartContainer } from "../ui/ChartContainer";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList
} from "recharts";

export function TopicChart({ data }: { data: any }) {
  if (!data || !data.matchedUser || !data.matchedUser.tagProblemCounts) {
    return null;
  }

  const tagCounts = data.matchedUser.tagProblemCounts;

  const processTopics = (topics: any[]) => {
    if (!topics) return [];
    return topics
      .sort((a, b) => b.problemsSolved - a.problemsSolved)
      .map((tag) => ({
        name: tag.tagName,
        solved: tag.problemsSolved,
      }));
  };

  const advanced = processTopics(tagCounts.advanced);
  const intermediate = processTopics(tagCounts.intermediate);
  const fundamental = processTopics(tagCounts.fundamental);

  const renderCard = (title: string, topics: any[], color: string) => {
    const hasTopics = topics.length > 0;
    const chartHeight = Math.max(topics.length * 32, 150);

    return (
      <ChartContainer className="h-[300px] p-0 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border/50 bg-surface/50">
          <h3 className="text-sm font-semibold text-text-primary uppercase tracking-widest">{title}</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {hasTopics ? (
            <div style={{ height: chartHeight, width: "100%" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topics}
                  layout="vertical"
                  margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
                >
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    axisLine={false}

                    tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                    width={70}
                  />
                  <Tooltip
                    cursor={{ fill: "var(--color-surface-hover)" }}
                    contentStyle={{
                      backgroundColor: "var(--color-chart-tooltip-bg)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "4px",
                      color: "var(--color-text-primary)",
                    }}
                    itemStyle={{ color: "var(--color-text-primary)" }}
                  />
                  <Bar dataKey="solved" fill={color} radius={[0, 2, 2, 0]} barSize={10}>
                    <LabelList
                      dataKey="solved"
                      position="right"
                      fill="var(--color-text-primary)"
                      fontSize={12}
                      fontWeight={500}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-text-muted text-sm">
              No data available
            </div>
          )}
        </div>
      </ChartContainer>
    );
  };

  const hasData = advanced.length > 0 || intermediate.length > 0 || fundamental.length > 0;

  if (!hasData) return null;

  return (
    <div className="w-full">
      <SectionHeader title="Topics Breakdown" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {renderCard("Fundamental", fundamental, "var(--color-easy)")}
        {renderCard("Intermediate", intermediate, "var(--color-medium)")}
        {renderCard("Advanced", advanced, "var(--color-hard)")}
      </div>
    </div>
  );
}
