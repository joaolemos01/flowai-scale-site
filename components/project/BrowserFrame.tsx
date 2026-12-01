import { Lock } from "lucide-react";
import type { ReactNode } from "react";

export function BrowserFrame({ host, children }: { host: string; children: ReactNode }) {
  return (
    <div data-testid="browser-frame" className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface-2 shadow-[0_40px_120px_-40px_rgb(25_67_211/0.45)]">
      <div className="flex h-11 items-center gap-3 border-b border-line px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex h-7 min-w-0 max-w-md flex-1 items-center justify-center gap-1.5 rounded-md bg-bg/70 px-3 text-[0.8rem] text-muted">
          <Lock aria-hidden className="size-3 shrink-0" />
          <span className="truncate">{host}</span>
        </div>
        <div className="w-[42px]" aria-hidden />
      </div>
      {children}
    </div>
  );
}
