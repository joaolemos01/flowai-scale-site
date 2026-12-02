import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  external?: boolean;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-btn)] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px";
const variants = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  ghost: "border border-line bg-surface/40 text-text hover:border-accent/50 hover:text-accent",
};
const sizes = { md: "h-12 px-5 text-[0.98rem]", sm: "h-10 px-4 text-[0.9rem]" };

export function Button({ href, variant = "primary", size = "md", external, className = "", children, ...rest }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external || /^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
