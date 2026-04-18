import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { articles } from "@/lib/articles";
import { stories } from "@/lib/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/programs/detox",
    "/programs/rehabilitation",
    "/programs/family",
    "/programs/aftercare",
    "/methods",
    "/team",
    "/gallery",
    "/reviews",
    "/prices",
    "/faq",
    "/contacts",
    "/articles",
    "/glossary",
    "/downloads",
    "/ethics",
    "/privacy",
    "/license",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${site.url}/articles/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const storyRoutes = stories.map((s) => ({
    url: `${site.url}/stories/${s.slug}`,
    lastModified: new Date(s.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...articleRoutes, ...storyRoutes];
}
