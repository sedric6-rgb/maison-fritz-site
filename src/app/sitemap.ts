import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...NAV.map((n) => n.href), "/devis"].map((p) => ({ url: `${SITE.url}${p}` }));
}
