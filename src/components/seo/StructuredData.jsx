import { buildStructuredData } from "@/data/seo";

export default function StructuredData() {
  const json = JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
