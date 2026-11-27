import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date() },
    { url: `${SITE_URL}/download`, lastModified: new Date() },
    { url: `${SITE_URL}/donate`, lastModified: new Date() },
    { url: `${SITE_URL}/privacy`, lastModified: new Date() },
  ];
}
