import { siteUrl } from "@/data/seo";

// Tambahkan entri di sini saat ada halaman baru.
export default function sitemap() {
  return siteUrl ? [{ url: `${siteUrl}/` }] : [];
}
