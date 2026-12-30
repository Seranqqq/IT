import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://techgajana.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${SITE_URL}/ITSupport/services/${service.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: `${SITE_URL}/ITSupport`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceEntries,
  ];
}
