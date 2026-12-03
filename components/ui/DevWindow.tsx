import type { ReactNode } from "react";

type DevWindowProps = {
  title: string;
  status?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
};

/** Moldura de janela/terminal: três pontos, título em mono e status opcional. Só aparência. */
export function DevWindow({ title, status, className = "", bodyClassName = "", children }: DevWindowProps) {
  return (
    <div className={`overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface/80 backdrop-blur-md ${className}`}>
      <div className="flex h-9 items-center gap-3 border-b border-line px-3.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-[0.72rem] text-muted">{title}</span>
        {status ? <span className="shrink-0 font-mono text-[0.72rem] text-muted">{status}</span> : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function LiveDot() {
  return <span aria-hidden className="inline-block size-1.5 rounded-full bg-accent shadow-[0_0_8px_1px_rgb(185_252_1/0.6)]" />;
}
