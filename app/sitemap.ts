import type { MetadataRoute } from "next";
import { getAllPapers, getAllTracks } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ai-atlas.vercel.app";

  const staticRoutes = [
    "",
    "/tracks",
    "/math",
    "/math/linear-algebra",
    "/library",
    "/resources",
    "/glossary",
    "/guides",
  ];

  const trackRoutes = getAllTracks().flatMap((track) => [
    `/tracks/${track.slug}`,
    ...track.modules.map((module) => `/tracks/${track.slug}/${module.id}`),
  ]);

  const paperRoutes = getAllPapers().map(
    (paper) => `/library/${paper.slug}`
  );

  return [...staticRoutes, ...trackRoutes, ...paperRoutes].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
