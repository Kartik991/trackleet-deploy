import React, { useState } from "react";
import { Card } from "../ui/Card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface SubmissionHeatmapProps {
  data: any;
  year: number | undefined;
  onYearChange: (year: number | undefined) => void;
}

export function SubmissionHeatmap({ data, year, onYearChange }: SubmissionHeatmapProps) {
  const [viewMode, setViewMode] = useState<"daily" | "weekly" | "monthly">("daily");
  const [monthIndex, setMonthIndex] = useState<number>(11);

  if (!data || !data.matchedUser || !data.matchedUser.userCalendar) {
    return null;
  }

  const calendar = data.matchedUser.userCalendar;
  const activeYears: number[] = calendar.activeYears || [];
  const calendarData = JSON.parse(calendar.submissionCalendar || "{}");

  const countsByDate = new Map<string, number>();

  Object.entries(calendarData).forEach(([timestamp, count]) => {
    const date = new Date(parseInt(timestamp) * 1000);
    const dateStr = date.toISOString().split("T")[0];
    const c = count as number;

    countsByDate.set(dateStr, (countsByDate.get(dateStr) || 0) + c);
  });

  let startDate: Date;
  let totalDays: number;

  if (year === undefined) {
    const today = new Date();
    startDate = new Date(today);

    startDate.setDate(today.getDate() - 364);
    totalDays = 365;

  } else {
    startDate = new Date(year, 0, 1);
    const isLeap = new Date(year, 1, 29).getMonth() === 1;

    totalDays = isLeap ? 366 : 365;
  }

  const paddedDays: (Date | null)[] = [];
  const startDayOfWeek = startDate.getDay();

  for (let i = 0; i < startDayOfWeek; i++) {
    paddedDays.push(null);
  }

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(startDate);

    d.setDate(startDate.getDate() + i);
    paddedDays.push(d);
  }

  const numCols = Math.ceil(paddedDays.length / 7);
  const monthLabels: { month: string; colIndex: number }[] = [];
  let lastMonth = -1;

  for (let col = 0; col < numCols; col++) {
    const dayIndex = col * 7 + 3;

    if (dayIndex < paddedDays.length) {
      const d = paddedDays[dayIndex];

      if (d && d.getMonth() !== lastMonth) {
        monthLabels.push({
          month: d.toLocaleString("default", { month: "short" }),
          colIndex: col,
        });

        lastMonth = d.getMonth();
      }
    }
  }

  const getColorClass = (count: number) => {
    if (count === 0) return "bg-surface-hover/60";
    if (count <= 2) return "bg-easy/30";
    if (count <= 5) return "bg-easy/50";
    if (count <= 8) return "bg-easy/80";

    return "bg-easy";
  };

  const validDays = paddedDays.filter((d) => d !== null) as Date[];
  
  const monthsData: { id: string, label: string, days: Date[] }[] = [];

  validDays.forEach(d => {
    const id = `${d.getFullYear()}-${d.getMonth()}`;
    let m = monthsData.find(x => x.id === id);

    if (!m) {
      m = { id, label: d.toLocaleString('default', { month: 'long', year: 'numeric' }), days: [] };
      monthsData.push(m);
    }

    m.days.push(d);
  });

  const currentMonthIndex = Math.min(monthIndex, Math.max(0, monthsData.length - 1));

  let graphData: Record<string, unknown>[] = [];
  let graphMaxCount = 0;

  if (viewMode === "daily") {
    graphData = validDays.map((d) => {
      const dateStr = d.toISOString().split("T")[0];
      const count = countsByDate.get(dateStr) || 0;

      if (count > graphMaxCount) graphMaxCount = count;

      return {
        date: dateStr,
        count,
        displayDate: d.toLocaleDateString(),
      };
    });

  } else if (viewMode === "weekly") {
    const weeks: Record<string, unknown>[] = [];

    for (let i = 0; i < validDays.length; i += 7) {
      const weekDays = validDays.slice(i, i + 7);
      const count = weekDays.reduce((sum, d) => sum + (countsByDate.get(d.toISOString().split("T")[0]) || 0), 0);

      if (count > graphMaxCount) graphMaxCount = count;

      const endD = weekDays[weekDays.length - 1];

      weeks.push({
        date: endD.toISOString().split("T")[0],
        count,
        displayDate: `Week of ${weekDays[0].toLocaleDateString()}`
      });
    }

    graphData = weeks;

  } else if (viewMode === "monthly") {
    const activeMonth = monthsData[currentMonthIndex];

    if (activeMonth) {
      graphData = activeMonth.days.map((d) => {
        const dateStr = d.toISOString().split("T")[0];
        const count = countsByDate.get(dateStr) || 0;

        if (count > graphMaxCount) graphMaxCount = count;

        return {
          date: dateStr,
          count,
          displayDate: d.toLocaleDateString(),
        };
      });
    }
  }

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary border-b border-border pb-2">
            Submission Calendar
          </h2>
        </div>
        <select
          value={year === undefined ? "current" : year}
          onChange={(e) =>
            onYearChange(
              e.target.value === "current" ? undefined : parseInt(e.target.value)
            )
          }
          className="bg-surface border border-border text-text-primary text-xs rounded-sm px-2 py-1 outline-none focus:border-surface-hover cursor-pointer"
        >
          <option value="current">Past One Year</option>
          {activeYears.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <Card className="p-6 overflow-hidden">
        <div className="w-full overflow-x-auto pb-4">
          <div className="min-w-[750px]">
            <div className="relative h-6 text-xs text-text-muted ml-8 mb-1">
              {monthLabels.map(({ month, colIndex }) => (
                <span
                  key={`${month}-${colIndex}`}
                  className="absolute"
                  style={{ left: `${colIndex * 16}px` }}
                >
                  {month}
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="flex flex-col justify-between text-xs text-text-muted py-1 h-[104px]">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div className="grid grid-rows-7 grid-flow-col gap-1 flex-1">
                {paddedDays.map((date, i) => {
                  if (!date) {
                    return (
                      <div
                        key={`empty-${i}`}
                        className="w-3 h-3 rounded-sm bg-transparent"
                      />
                    );
                  }
                  const dateStr = date.toISOString().split("T")[0];
                  const count = countsByDate.get(dateStr) || 0;

                  return (
                    <div
                      key={dateStr}
                      title={`${count} submissions on ${dateStr}`}
                      className={`w-3 h-3 rounded-sm ${getColorClass(
                        count
                      )} hover:ring-1 hover:ring-text-secondary transition-all cursor-crosshair`}
                    />
                  );
                })}
              </div>
            </div>
            <div className="flex justify-end items-center gap-2 mt-4 text-xs text-text-muted">
              <span>Less</span>
              <div className={`w-3 h-3 rounded-sm ${getColorClass(0)}`} />
              <div className={`w-3 h-3 rounded-sm ${getColorClass(2)}`} />
              <div className={`w-3 h-3 rounded-sm ${getColorClass(5)}`} />
              <div className={`w-3 h-3 rounded-sm ${getColorClass(8)}`} />
              <div className={`w-3 h-3 rounded-sm ${getColorClass(10)}`} />
              <span>More</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
            <h3 className="text-sm font-medium text-text-primary uppercase tracking-wider">Activity Overview</h3>
            
            <div className="flex items-center gap-4">
              <div className="flex bg-surface border border-border rounded-sm overflow-hidden text-xs">
                <button onClick={() => setViewMode('daily')} className={`px-3 py-1.5 transition-colors ${viewMode === 'daily' ? 'bg-surface-hover text-text-primary' : 'text-text-muted hover:text-text-primary hover:bg-surface-hover/50'}`}>Daily</button>
                <button onClick={() => setViewMode('weekly')} className={`px-3 py-1.5 border-l border-border transition-colors ${viewMode === 'weekly' ? 'bg-surface-hover text-text-primary' : 'text-text-muted hover:text-text-primary hover:bg-surface-hover/50'}`}>Weekly</button>
                <button onClick={() => setViewMode('monthly')} className={`px-3 py-1.5 border-l border-border transition-colors ${viewMode === 'monthly' ? 'bg-surface-hover text-text-primary' : 'text-text-muted hover:text-text-primary hover:bg-surface-hover/50'}`}>Monthly</button>
              </div>
            </div>
          </div>

          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={graphData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-easy)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--color-easy)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid)" vertical={true} horizontal={true} />
                <XAxis 
                  dataKey="date" 
                  stroke="var(--color-text-muted)"
                  tick={viewMode === 'monthly' ? false : { fill: "var(--color-text-secondary)", fontSize: 10 }}
                  tickFormatter={(val) => {
                    const d = new Date(val);
                    return d.toLocaleString('default', { month: 'short' });
                  }}
                  tickLine={false}
                  axisLine={false}
                  minTickGap={30}
                />
                <YAxis 
                  stroke="var(--color-text-muted)"
                  tick={{ fill: "var(--color-text-secondary)", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                  domain={[0, graphMaxCount > 0 ? graphMaxCount * 1.2 : 10]} 
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-chart-tooltip-bg)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "4px",
                    color: "var(--color-text-primary)",
                  }}
                  labelStyle={{ color: "var(--color-text-secondary)", marginBottom: "4px" }}
                  itemStyle={{ color: "var(--color-easy)" }}
                  labelFormatter={(label, payload) => {
                    if (payload && payload.length > 0) {
                      return payload[0].payload.displayDate;
                    }
                    return label;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="var(--color-easy)"
                  fillOpacity={1}
                  fill="url(#colorCount)"
                  strokeWidth={2}
                  activeDot={{ r: 6, fill: "var(--color-text-primary)", strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {viewMode === "monthly" && monthsData.length > 0 && (
            <div className="flex items-center justify-center gap-4 mt-2">
              <button onClick={() => setMonthIndex(Math.max(0, currentMonthIndex - 1))} disabled={currentMonthIndex === 0} className="text-text-muted hover:text-text-primary disabled:opacity-30 text-sm transition-colors uppercase tracking-widest">&larr; Prev</button>
              <span className="text-xs text-text-primary font-semibold w-32 text-center uppercase tracking-widest">{monthsData[currentMonthIndex]?.label}</span>
              <button onClick={() => setMonthIndex(Math.min(monthsData.length - 1, currentMonthIndex + 1))} disabled={currentMonthIndex === monthsData.length - 1} className="text-text-muted hover:text-text-primary disabled:opacity-30 text-sm transition-colors uppercase tracking-widest">Next &rarr;</button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
