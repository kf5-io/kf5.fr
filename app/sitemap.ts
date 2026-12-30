import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects/", ...getAllProjects().map((p) => `/projects/${p.slug}/`)].map((path) => ({ url: `https://kf5.fr${path}` }));
}
