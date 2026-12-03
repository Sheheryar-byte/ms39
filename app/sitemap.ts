import type { MetadataRoute } from "next";
import { BRANCHES, ROUTES, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ROUTES.pillar,
    ROUTES.screening,
    ROUTES.cost,
    ...BRANCHES.map((b) => `/locations/${b.slug}/`),
    ROUTES.book,
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly", priority: p === ROUTES.pillar ? 1 : 0.8 }));
}
