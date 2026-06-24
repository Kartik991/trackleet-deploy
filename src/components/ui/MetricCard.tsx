import React from "react";
import { Card } from "./Card";

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ElementType;
}) {
  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-text-secondary">
        <span className="text-sm font-medium uppercase tracking-wider">
          {title}
        </span>
        {Icon && <Icon className="w-4 h-4" />}
      </div>
      <div className="text-3xl font-semibold text-text-primary">{value}</div>
      {subtitle && <div className="text-sm text-text-muted">{subtitle}</div>}
    </Card>
  );
}
