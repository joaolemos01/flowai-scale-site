import type { ReactNode } from "react";

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[0.875rem] text-muted ${className}`}>
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgb(56_169_225/0.55)]" aria-hidden />
      {children}
    </span>
  );
}
