import type { ReactNode } from "react";

export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-line bg-surface-2/60 px-3 py-1 text-[0.8125rem] text-muted ${className}`}>
      {children}
    </span>
  );
}
