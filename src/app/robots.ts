import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/resend-setup", "/api/"],
    },
    sitemap: "https://arthixmediaworks.com/sitemap.xml",
  };
}
