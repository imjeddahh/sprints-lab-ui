import type { MetadataRoute } from "next";
import { getItems } from "@/lib/registry";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    { url: `${SITE.url}/components` },
    ...getItems().map((item) => ({ url: `${SITE.url}/components/${item.name}` })),
  ];
}
