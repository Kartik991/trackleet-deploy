import React from "react";

export function SectionHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col gap-1 mb-6">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary border-b border-border pb-2">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-text-muted mt-2">{description}</p>
      )}
    </div>
  );
}
