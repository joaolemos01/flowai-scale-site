import { useId } from "react";
import { MARK_PATHS, MARK_VIEWBOX } from "./markPaths";

export function Mark({ className, title, weight = 13 }: { className?: string; title?: string; weight?: number }) {
  const grad = `fg-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={grad} x1="40" y1="530" x2="730" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1943D3" />
          <stop offset="0.55" stopColor="#38A9E1" />
          <stop offset="1" stopColor="#A4F7FF" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${grad})`} strokeWidth={weight} strokeLinejoin="round" strokeLinecap="round">
        {MARK_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
