import React, { useState } from "react";
import { Search } from "lucide-react";

export function HeroSection({
  onAnalyze,
  isLoading,
}: {
  onAnalyze: (username: string) => void;
  isLoading: boolean;
}) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onAnalyze(username.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center border-b border-border">
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary mb-4">
        TrackLeet
      </h1>
      <p className="text-text-secondary max-w-md mx-auto mb-8">
        Track and visualize your LeetCode progress through clean analytics and insights.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm items-center space-x-2"
      >
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-text-muted" />
          </div>
          <input
            type="text"
            className="w-full bg-surface border border-border text-text-primary text-sm rounded-sm focus:ring-1 focus:ring-surface-hover focus:border-surface-hover block pl-10 p-2.5 placeholder-text-muted outline-none transition-colors"
            placeholder="LeetCode Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={Boolean(isLoading || username.trim() === "")}
          className="text-background bg-accent hover:bg-accent-hover focus:ring-4 focus:outline-none focus:ring-surface-hover font-medium rounded-sm text-sm px-5 py-2.5 text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
        >
          {isLoading ? "Analyzing..." : "Analyze"}
        </button>
      </form>
    </div>
  );
}
