
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: "/",
    },
    sitemap: "http://localhost:3000/",
  };
}
