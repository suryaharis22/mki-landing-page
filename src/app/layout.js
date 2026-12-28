import localFont from "next/font/local";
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

const title = `${company.name} | Enterprise Connectivity Solutions`;

export const metadata = {
  title,
  description: company.description,
  openGraph: {
    title,
    description: company.description,
    siteName: company.name,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable} data-scroll-behavior="smooth">
      <body className="bg-white font-sans text-slate-600 antialiased">{children}</body>
    </html>
  );
}
