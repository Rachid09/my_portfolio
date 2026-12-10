import type { MetadataRoute } from "next";
import { caseStudiesData } from "./[lang]/lib/data";

const BASE = "https://www.rachidahsoune.site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/en`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/case-studies/`, changeFrequency: "monthly", priority: 0.9 },
    ...caseStudiesData.map((cs) => ({
      url: `${BASE}/case-studies/${cs.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
