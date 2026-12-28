import { siteUrl } from "@/data/seo";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteUrl && { sitemap: `${siteUrl}/sitemap.xml` }),
  };
}
