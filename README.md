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
| Warna brand dan font | `@theme` di `src/app/globals.css` |
| Logo | `src/components/ui/Logo.jsx`, `src/app/icon.svg` |
| Ilustrasi Cloud & Hosting | `public/images/cloud-hosting.svg` |

Formulir konsultasi tidak memakai backend: data disusun menjadi pesan lalu dibuka di WhatsApp perusahaan.
