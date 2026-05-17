import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://yudujiazhuang.com";
  const routes = [
    "",
    "/baike",
    "/gallery",
    "/material",
    "/service",
    "/budget",
    "/community",
    "/user",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
