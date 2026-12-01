import { cacheLife } from "next/cache";
import { fetchLabRepos, type LabRepo } from "./github";

/** Feed do laboratório, revalidado a cada hora (Cache Components). `fetchedAt` serve de "agora" para datas relativas. */
export async function getLabRepos(): Promise<{ repos: LabRepo[]; fetchedAt: string }> {
  "use cache";
  cacheLife("hours");
  return { repos: await fetchLabRepos(), fetchedAt: new Date().toISOString() };
}
