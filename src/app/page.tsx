"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      router.push(`/${username.trim()}`);
    }
  };

  return (
    <main className="flex-1 w-full flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center justify-center text-center w-full max-w-md px-4 pb-32">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary mb-4">
          TrackLeet
        </h1>
        <p className="text-text-secondary mb-8">
          Track and visualize your LeetCode progress through clean analytics and insights.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex w-full items-center space-x-2"
        >
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-4 h-4 text-text-muted" />
            </div>
            <input
              type="text"
              className="w-full bg-surface border border-border text-text-primary text-sm rounded-sm focus:ring-1 focus:ring-surface-hover focus:border-surface-hover block pl-10 p-3 placeholder-text-muted outline-none transition-colors"
              placeholder="LeetCode Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={username.trim() === ""}
            className="text-background bg-accent hover:bg-accent-hover focus:ring-4 focus:outline-none focus:ring-surface-hover font-medium rounded-sm text-sm px-6 py-3 text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
          >
            Analyze
          </button>
        </form>
      </div>
    </main>
  );
}
