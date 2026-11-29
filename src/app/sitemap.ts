import type { MetadataRoute } from "next";
import { publicPageUrls } from "@/lib/siteMetadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPageUrls().map((url) => ({ url }));
}
