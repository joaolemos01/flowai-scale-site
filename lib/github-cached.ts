import { cacheLife } from "next/cache";
import { loadLabFeed, type LabFeed } from "./github";

const MIN = 60;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

/**
 * Feed do laboratório, revalidado a cada hora (Cache Components). `fetchedAt` serve de "agora" para datas relativas.
 * Se o build ficou sem o GitHub, tenta de novo em 5 minutos. `expire` longo: enquanto as revalidações falham,
 * a última versão boa continua sendo servida.
 */
export async function getLabRepos(): Promise<LabFeed> {
  "use cache";
  const { feed, degraded } = await loadLabFeed(process.env.NEXT_PHASE === "phase-production-build");
  cacheLife({ stale: 5 * MIN, revalidate: degraded ? 5 * MIN : HOUR, expire: 30 * DAY });
  return feed;
}
