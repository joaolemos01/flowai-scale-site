import { cacheLife } from "next/cache";
import { fetchLabRepos, type LabFeed } from "./github";

/**
 * Feed do laboratório, revalidado a cada hora (Cache Components). `fetchedAt` serve de "agora" para datas relativas.
 * Lança em falha: uma revalidação com erro não substitui a última versão boa em cache.
 */
export async function getLabRepos(): Promise<LabFeed> {
  "use cache";
  cacheLife("hours");
  return { repos: await fetchLabRepos(), fetchedAt: new Date().toISOString() };
}
