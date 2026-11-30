
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://cleidebeautysalao.com.br",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://cleidebeautysalao.com.br/politica-de-privacidade",
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
