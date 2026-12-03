import * as icons from "simple-icons";
import { stackGroups, type StackItem } from "@/content/stack";

type SimpleIcon = { path: string; title: string };

function iconFor(slug: string): SimpleIcon | undefined {
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}` as keyof typeof icons;
  return icons[key] as SimpleIcon | undefined;
}

function ItemMark({ item }: { item: StackItem }) {
  const icon = item.icon ? iconFor(item.icon) : undefined;
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-current">
        <path d={icon.path} />
      </svg>
    );
  }
  return (
    <span aria-hidden className="font-display text-[0.8rem] tracking-normal">
      {item.monogram}
    </span>
  );
}

export function Stack() {
  return (
    <div className="space-y-14">
      {stackGroups.map((g) => (
        <div key={g.title}>
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-semibold">{g.title}</h3>
            <p className="text-[0.95rem] text-muted">{g.description}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {g.items.map((item) => (
              <li key={item.name} data-reveal="" className="group flex min-h-[7.5rem] flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-line bg-bg/70 p-5 transition-colors hover:border-white/15 hover:bg-surface">
                <span className="inline-flex size-10 items-center justify-center rounded-[10px] border border-line text-muted transition-colors group-hover:text-accent">
                  <ItemMark item={item} />
                </span>
                <span>
                  <span data-stack-name={item.name} className="block font-semibold">{item.name}</span>
                  {item.note ? <span className="mt-0.5 block font-mono text-[0.75rem] text-muted">{"// "}{item.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
