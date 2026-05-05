import { MetadataRoute } from "next";

const base = "https://alignedassetmgmt.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/what-we-do`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/how-we-work`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/team`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.7 },
  ];
}
