# MKI Landing Page

Landing page PT Media Kreasi Infotama. Next.js (App Router), JavaScript, Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
npm run start   # jalankan hasil build
```

| Yang ingin diubah | Lokasi |
| --- | --- |
| Teks, layanan, kontak, menu | `src/data/site.js` |
| Judul, deskripsi, data terstruktur SEO | `src/data/seo.js` |
| Warna brand dan font | `@theme` di `src/app/globals.css` |
| Logo | `src/components/ui/Logo.jsx`, `src/app/icon.svg` |
| Ilustrasi Cloud & Hosting | `public/images/cloud-hosting.svg` |

Formulir konsultasi tidak memakai backend: data disusun menjadi pesan lalu dibuka di WhatsApp perusahaan.

## SEO

1. Salin `.env.example` menjadi `.env.local`, isi `NEXT_PUBLIC_SITE_URL` dengan domain resmi, lalu build ulang. Di hosting, isi lewat menu environment variables.
2. Daftarkan domain di Google Search Console. Jika memakai verifikasi tag HTML, isi `GOOGLE_SITE_VERIFICATION`.
3. Kirim `https://domain-anda/sitemap.xml` di Search Console.

Gambar pratinjau link: `src/app/opengraph-image.jpg` (1200x630).
