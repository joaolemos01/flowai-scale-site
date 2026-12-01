import { cacheLife } from "next/cache";
import { fetchLabRepos, type LabRepo } from "./github";

/** Feed do laboratório, revalidado a cada hora (Cache Components). */
export async function getLabRepos(): Promise<LabRepo[]> {
  "use cache";
  cacheLife("hours");
  return fetchLabRepos();
}
