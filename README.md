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

## Docker

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://domain-anda -t mki-landing-page .
docker run -d --name mki -p 3000:3000 --restart unless-stopped mki-landing-page
```

`NEXT_PUBLIC_SITE_URL` dan `GOOGLE_SITE_VERIFICATION` dibaca saat build, bukan saat `docker run`.

### Rilis otomatis ke ghcr.io

Workflow `.github/workflows/docker-publish.yml` berjalan saat ada push ke `main`, push tag versi, atau dijalankan manual dari tab Actions.

| Pemicu | Tag image |
| --- | --- |
| Push ke `main` | `latest`, `sha-xxxxxxx` |
| Tag `v1.2.3` | `1.2.3`, `1.2`, `latest`, `sha-xxxxxxx` |

1. Folder ini harus menjadi root repository GitHub.
2. Isi `NEXT_PUBLIC_SITE_URL` di Settings > Secrets and variables > Actions > Variables.
3. Rilis versi: `git tag v1.0.0 && git push origin v1.0.0`

```bash
docker pull ghcr.io/OWNER/NAMA-REPO:latest
```

Package pertama kali dibuat sebagai private. Server perlu `docker login ghcr.io`, atau ubah visibilitasnya di pengaturan package.
