import type { MetadataRoute } from "next";
import { privacy, terms } from "@/content/legal";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/escritorio`, changeFrequency: "monthly", priority: 0.5 },
    ...[privacy, terms].map((d) => ({ url: `${site.url}${d.path}`, changeFrequency: "yearly" as const, priority: 0.2 })),
    ...projects.map((p) => ({ url: `${site.url}/projetos/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
