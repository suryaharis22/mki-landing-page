import localFont from "next/font/local";
import StructuredData from "@/components/seo/StructuredData";
import { seo, siteUrl } from "@/data/seo";
import { company } from "@/data/site";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  title: { default: seo.title, template: `%s | ${company.name}` },
  description: seo.description,
  applicationName: company.name,
  openGraph: {
    title: seo.title,
    description: seo.description,
    siteName: company.name,
    locale: "id_ID",
    type: "website",
    ...(siteUrl && { url: "/" }),
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable} data-scroll-behavior="smooth">
      <body className="bg-white font-sans text-slate-600 antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
