import React from "react";
import { Card } from "../ui/Card";
import Image from "next/image";

export function ProfileHeader({ data }: { data: any }) {
  if (!data || !data.matchedUser) return null;

  const { profile, username, badges } = data.matchedUser;

  return (
    <Card className="w-full mb-8 overflow-hidden bg-surface border border-border">
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 gap-6">
        <div className="relative shrink-0">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-easy/30">
            {profile.userAvatar ? (
              <img
                src={profile.userAvatar}
                alt={`${username} avatar`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-surface-hover flex items-center justify-center text-text-muted">
                ?
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left min-w-0">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <h1 className="text-2xl font-bold text-text-primary truncate">
              {profile.realName || username}
            </h1>
            {profile.realName && (
              <span className="text-text-muted text-lg">({username})</span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-text-secondary">Rank:</span>
              <span className="text-text-primary font-medium">
                {profile.ranking.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-text-secondary">Reputation:</span>
              <span className="text-easy font-medium">
                {profile.reputation.toLocaleString()}
              </span>
            </div>
          </div>

          {badges && badges.length > 0 && (
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-4">
              {badges.map((badge: any) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-1.5 bg-background/50 border border-border rounded-full px-2.5 py-1 transition-colors hover:border-text-muted group"
                  title={badge.displayName}
                >
                  <img
                    src={badge.icon.startsWith("/") ? `https://leetcode.com${badge.icon}` : badge.icon}
                    alt={badge.displayName}
                    className="w-4 h-4 object-contain"
                  />
                  <span className="text-xs text-text-secondary group-hover:text-accent-hover truncate max-w-[150px]">
                    {badge.displayName}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
