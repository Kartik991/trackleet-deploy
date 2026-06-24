import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Card } from "../ui/Card";
import { CheckCircle2 } from "lucide-react";

function formatRelativeTime(timestampStr: string) {
  const timestamp = parseInt(timestampStr) * 1000;
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // Calculate if it was strictly "yesterday"
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.getDate() === yesterday.getDate() && 
                      date.getMonth() === yesterday.getMonth() && 
                      date.getFullYear() === yesterday.getFullYear();

  if (diffHours < 24) {
    if (isYesterday) {
      return `Yesterday, ${diffHours} hours ago`;
    }
    if (diffHours === 0) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return `${diffMins || 1} minutes ago`;
    }
    return `${diffHours} hours ago`;
  }
  
  if (isYesterday && diffHours >= 24) {
    return "Yesterday";
  }
  
  if (diffDays <= 7) {
    return `${diffDays} days ago`;
  }
  
  return date.toLocaleDateString("default", { month: "short", day: "numeric", year: "numeric" });
}

export function RecentSubmissions({ data }: { data: any }) {
  if (!data || !data.recentAcSubmissionList) return null;

  const submissions = data.recentAcSubmissionList;

  return (
    <div className="w-full">
      <SectionHeader title="Recent Submissions" />
      <Card className="p-0 overflow-hidden">
        {data.recentAcSubmissionList.length === 0 ? (
          <div className="p-6 text-center text-text-muted">
            No recent submissions found.
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {data.recentAcSubmissionList.map((sub: Record<string, unknown>, index: number) => {
              const title = String(sub.title || "");
              const titleSlug = String(sub.titleSlug || "");
              const timestamp = String(sub.timestamp || "");
              
              return (
                <a
                  key={`${sub.id}-${index}`}
                  href={`https://leetcode.com/problems/${titleSlug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 hover:bg-surface-hover/30 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-easy shrink-0" />
                    <span className="font-medium text-sm text-text-primary group-hover:text-easy transition-colors">
                      {title}
                    </span>
                  </div>
                  <div className="text-xs text-text-muted whitespace-nowrap ml-4">
                    {formatRelativeTime(timestamp)}
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
