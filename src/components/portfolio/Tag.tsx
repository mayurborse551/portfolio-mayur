import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-detail text-xs font-medium text-muted-foreground transition-colors duration-200 hover:border-teal/50 hover:text-teal",
        className,
      )}
    >
      {children}
    </span>
  );
}
