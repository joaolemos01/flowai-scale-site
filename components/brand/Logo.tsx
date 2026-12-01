import { Mark } from "./Mark";

type LogoProps = { variant?: "full" | "mark"; className?: string };

export function Logo({ variant = "full", className = "" }: LogoProps) {
  if (variant === "mark") return <Mark className={className} title="FlowAI Scale" />;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="FlowAI Scale" role="img">
      <Mark className="h-8 w-auto" weight={26} />
      <span aria-hidden className="font-display text-[1.0625rem] leading-none tracking-[0.01em]">
        <span className="text-text">FLOWAI</span> <span className="text-accent">SCALE</span>
      </span>
    </span>
  );
}
