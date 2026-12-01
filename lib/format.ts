export function humanizeRepoName(name: string): string {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const DAY = 86_400_000;

export function relativeTimePtBR(iso: string, now: Date = new Date()): string {
  const then = new Date(iso);
  const diffMs = now.getTime() - then.getTime();
  const days = Math.floor(diffMs / DAY);
  if (days < 1 && now.getUTCDate() === then.getUTCDate()) return "atualizado hoje";
  if (days < 2) return "atualizado ontem";
  if (days < 30) return `atualizado há ${days} dias`;
  const months = Math.floor(days / 30);
  if (months < 12) return `atualizado há ${months} ${months === 1 ? "mês" : "meses"}`;
  const years = Math.floor(days / 365);
  return `atualizado há ${years} ${years === 1 ? "ano" : "anos"}`;
}
