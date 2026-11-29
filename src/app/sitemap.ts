import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";
import { caseStudies } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/experience/`, priority: 0.9 },
    ...caseStudies.map((p) => ({ url: `${SITE_URL}/work/${p.slug}/`, priority: 0.8 })),
  ];
}
