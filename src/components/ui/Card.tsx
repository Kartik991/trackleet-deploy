import React from "react";

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`border border-border bg-surface/50 rounded-sm p-4 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}
