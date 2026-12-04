import * as icons from "simple-icons";
import { Info } from "lucide-react";
import { stackGroups, stackHint, type StackItem } from "@/content/stack";

type SimpleIcon = { path: string; title: string };

function iconFor(slug: string): SimpleIcon | undefined {
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}` as keyof typeof icons;
  return icons[key] as SimpleIcon | undefined;
}

function ItemMark({ item, small = false }: { item: StackItem; small?: boolean }) {
  const icon = item.icon ? iconFor(item.icon) : undefined;
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={`${small ? "size-4" : "size-6"} fill-current`}>
        <path d={icon.path} />
      </svg>
    );
  }
  return (
    <span aria-hidden className={`font-display tracking-normal ${small ? "text-[0.7rem]" : "text-[0.8rem]"}`}>
      {item.monogram}
    </span>
  );
}

const slug = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/**
 * Cada habilidade é focável: ao passar o mouse, tocar (no celular o toque foca) ou navegar pelo teclado,
 * o card amplia e mostra um resumo em linguagem simples. Tudo em CSS; o resumo está sempre no HTML
 * e é ligado ao card por aria-describedby, então leitores de tela o anunciam.
 */
function StackTile({ item }: { item: StackItem }) {
  const id = `stack-${slug(item.name)}`;
  return (
    <li
      data-reveal=""
      tabIndex={0}
      aria-describedby={`${id}-resumo`}
      className="group relative min-h-[8.5rem] rounded-[var(--radius-card)] outline-none hover:z-20 focus:z-20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <div className="stack-tile relative flex h-full min-h-[8.5rem] flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-line bg-bg/70 p-5">
        <span className="flex items-start justify-between">
          <span className="inline-flex size-10 items-center justify-center rounded-[10px] border border-line text-muted">
            <ItemMark item={item} />
          </span>
          <Info aria-hidden className="size-4 text-muted/60" />
        </span>
        <span>
          <span data-stack-name={item.name} className="block font-semibold">
            {item.name}
          </span>
          {item.note ? (
            <span className="mt-0.5 block font-mono text-[0.75rem] text-muted">
              {"// "}
              {item.note}
            </span>
          ) : null}
        </span>

        {/* painel do resumo: cobre o card e pode crescer para baixo se o texto pedir */}
        <div
          id={`${id}-resumo`}
          data-testid="stack-summary"
          className="stack-summary absolute inset-x-0 top-0 flex min-h-full flex-col gap-2 rounded-[var(--radius-card)] border border-accent/45 bg-surface-2 p-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8),0_0_0_4px_rgb(185_252_1/0.06)]"
        >
          <span className="flex items-center gap-2 font-semibold text-text">
            <span className="text-accent">
              <ItemMark item={item} small />
            </span>
            {item.name}
          </span>
          <span className="text-[0.86rem] leading-snug text-text/85">{item.summary}</span>
        </div>
      </div>
    </li>
  );
}

export function Stack() {
  return (
    <div className="space-y-14">
      <p className="-mt-6 flex items-center gap-2 text-[0.95rem] text-muted">
        <Info aria-hidden className="size-4 shrink-0 text-accent" />
        {stackHint}
      </p>
      {stackGroups.map((g) => (
        <div key={g.title}>
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-semibold">{g.title}</h3>
            <p className="text-[0.95rem] text-muted">{g.description}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {g.items.map((item) => (
              <StackTile key={item.name} item={item} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
