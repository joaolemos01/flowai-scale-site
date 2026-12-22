import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/escritorio`, changeFrequency: "monthly", priority: 0.5 },
    ...projects.map((p) => ({ url: `${site.url}/projetos/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
