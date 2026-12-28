import { company, services } from "@/data/site";

function resolveSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return value ? new URL(value).origin : null;
}

// null jika domain belum diisi: canonical dan sitemap sengaja dikosongkan
// supaya mesin pencari tidak menerima alamat yang salah.
export const siteUrl = resolveSiteUrl();

export const seo = {
  title: `${company.name} | Solusi Konektivitas Enterprise`,
  description:
    "Authorized Enterprise Partner Telkomsel untuk internet dedicated, MPLS/VPN, IoT, SIM korporat, cloud hosting, dan managed service di seluruh Indonesia.",
};

export function buildStructuredData() {
  const id = (name) => `${siteUrl ?? ""}/#${name}`;
  const url = siteUrl ? { url: `${siteUrl}/` } : {};

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": id("organization"),
        ...url,
        name: company.name,
        slogan: company.tagline,
        description: seo.description,
        foundingDate: "2017",
        telephone: company.phoneLink.replace("tel:", ""),
        email: company.email,
        ...(siteUrl && {
          logo: `${siteUrl}/icon-512.png`,
          image: `${siteUrl}/icon-512.png`,
        }),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Tamini Square lt. UG Blok US.9 No.6, Jl. Taman Mini Raya, Pinang Ranti",
          addressLocality: "Jakarta Timur",
          addressCountry: "ID",
        },
        areaServed: { "@type": "Country", name: "Indonesia" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan Unggulan",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        ...url,
        name: company.name,
        inLanguage: "id-ID",
        publisher: { "@id": id("organization") },
      },
    ],
  };
}
