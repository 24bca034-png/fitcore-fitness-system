import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/programs",
    "/yoga",
    "/trainers",
    "/membership",
    "/schedule",
    "/locations",
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: route === "" || route === "/schedule" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
