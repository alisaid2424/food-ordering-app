import type { MetadataRoute } from "next";
import { DOMAIN } from "@/utils/constants";

const publicPaths = ["", "/menu", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ["en", "ar"].flatMap((locale) =>
    publicPaths.map((path) => ({
      url: `${DOMAIN}/${locale}${path}`,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7,
    })),
  );
}
