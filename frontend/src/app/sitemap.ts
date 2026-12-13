import type { MetadataRoute } from "next";
import { CONCEPT_PROJECTS } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://orbis-destroyers7.vercel.app";
  const now = new Date();

  const workRoutes: MetadataRoute.Sitemap = CONCEPT_PROJECTS.map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...workRoutes,
  ];
}
