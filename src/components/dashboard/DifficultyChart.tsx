import React, { useState } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ChartContainer } from "../ui/ChartContainer";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import { motion, AnimatePresence } from "framer-motion";

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        style={{ outline: 'none', cursor: 'pointer' }}
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 4}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

export function DifficultyChart({ data }: { data: any }) {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);

  if (!data || !data.matchedUser) return null;

  const stats = data.matchedUser.submitStats.acSubmissionNum;
  const beatsStats = data.matchedUser.problemsSolvedBeatsStats || [];

  const easy = stats.find((s: any) => s.difficulty === "Easy")?.count || 0;
  const medium = stats.find((s: any) => s.difficulty === "Medium")?.count || 0;
  const hard = stats.find((s: any) => s.difficulty === "Hard")?.count || 0;

  const totalSolved = easy + medium + hard;
  const totalQuestions = data.allQuestionsCount?.find((q: any) => q.difficulty === "All")?.count || 0;

  const getBeats = (diff: string) => beatsStats.find((s: any) => s.difficulty === diff)?.percentage || 0;

  const chartData = [
    { name: "Easy", value: easy, beats: getBeats("Easy"), color: "var(--color-easy)" },
    { name: "Medium", value: medium, beats: getBeats("Medium"), color: "var(--color-medium)" },
    { name: "Hard", value: hard, beats: getBeats("Hard"), color: "var(--color-hard)" },
  ].filter((item) => item.value > 0);

  return (
    <div className="w-full">
      <SectionHeader title="Difficulty Breakdown" />
      <ChartContainer className="h-[250px] relative">
        {chartData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  // @ts-expect-error recharts type issue with activeIndex
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(undefined)}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} style={{ outline: 'none', cursor: 'pointer' }} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-2">
              <AnimatePresence mode="wait">
                {activeIndex !== undefined && chartData[activeIndex].beats > 0 ? (
                  <motion.div
                    key={`beats-${activeIndex}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="flex flex-col items-center justify-center"
                  >
                    <span
                      className="text-3xl font-bold tracking-tight"
                      style={{ color: chartData[activeIndex].color }}
                    >
                      {chartData[activeIndex].beats}%
                    </span>
                    <span className="text-sm font-medium text-text-secondary mt-1 uppercase tracking-widest">Beats</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="total"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="flex flex-col items-center justify-center"
                  >
                    <div className="flex items-baseline gap-1">
                      <span className="text-[32px] font-bold text-text-primary">{totalSolved}</span>
                      <span className="text-sm font-medium text-text-secondary">/{totalQuestions}</span>
                    </div>
                    <span className="text-sm font-medium text-easy mt-1 uppercase tracking-widest">✓ Solved</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-text-muted text-sm">
            No data available
          </div>
        )}
      </ChartContainer>
    </div>
  );
}
