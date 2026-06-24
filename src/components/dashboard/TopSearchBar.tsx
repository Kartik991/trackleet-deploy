import React, { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

export function TopSearchBar({ currentUsername }: { currentUsername: string }) {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && username.trim() !== currentUsername) {
      router.push(`/${username.trim()}`);
    }
  };

  return (
    <div className="w-full bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <h1 
            className="text-xl font-semibold tracking-tight text-text-primary cursor-pointer hover:text-accent transition-colors"
            onClick={() => router.push("/")}
          >
            TrackLeet
          </h1>
        </div>
        <form onSubmit={handleSubmit} className="flex-1 max-w-sm">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-4 h-4 text-text-muted" />
            </div>
            <input
              type="text"
              className="w-full bg-background border border-border text-text-primary text-sm rounded-sm focus:ring-1 focus:ring-surface-hover focus:border-surface-hover block pl-10 p-2 placeholder-text-muted outline-none transition-colors"
              placeholder="Search username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
        </form>
      </div>
    </div>
  );
}
