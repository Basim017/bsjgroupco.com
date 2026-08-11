import type { MetadataRoute } from "next";
import { subsidiaries } from "@/content/subsidiaries";
import { agencies } from "@/content/agencies";

const baseUrl = "https://basim017.github.io/bsjgroupco.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/our-group", "/agencies", "/careers", "/contact", "/sitemap"];

  const subsidiaryRoutes = subsidiaries
    .filter((c) => !c.unlinked)
    .map((c) => `/our-group/${c.slug}`);

  const agencyRoutes = agencies.map((c) => `/agencies/${c.slug}`);

  return [...staticRoutes, ...subsidiaryRoutes, ...agencyRoutes].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));
}
