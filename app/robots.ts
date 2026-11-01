import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/yonetim", "/api", "/*?q=*"],
      },
    ],
    host: url,
    sitemap: `${url}/sitemap.xml`,
  };
}
