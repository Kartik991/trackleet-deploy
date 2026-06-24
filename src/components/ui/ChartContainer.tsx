import React from "react";
import { Card } from "./Card";

export function ChartContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`relative w-full overflow-hidden ${className}`}>
      {children}
    </Card>
  );
}
