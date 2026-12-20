# Portofolio Fizh

Situs portofolio statis (Astro + Tailwind CSS; mode gelap bergaya cyberpunk Neo-Tokyo, mode terang bergaya Jepang washi; warna diatur di `src/styles/global.css`) yang datanya diambil otomatis dari GitHub [`fizu10`](https://github.com/fizu10) saat build.

## Menjalankan di lokal

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run fetch     # ambil data repo terbaru ke src/data/repos.json
npm run dev       # buka http://localhost:4321
npm run build     # fetch + build ke folder dist/
npm run preview   # lihat hasil build
```

Opsional: salin `.env.example` menjadi `.env` lalu isi `GITHUB_TOKEN` supaya tidak kena limit 60 request/jam.
Tanpa token pun tetap jalan, karena data `/languages` dan README dipakai ulang dari `repos.json` kalau repo tidak berubah.
Kalau fetch gagal (offline atau kena limit), build tetap jalan memakai `repos.json` terakhir.

## File yang perlu diedit

| Apa | File |
| --- | --- |
| Nama panggilan, nama lengkap, peran, "Tentang Saya", kontak | `src/config.ts` → `profile`, `contacts` |
| Project unggulan | `src/config.ts` → `featured` |
| Repo yang disembunyikan | `src/config.ts` → `hidden` |
| Judul/deskripsi/link demo manual | `src/config.ts` → `overrides` |
| Foto (otomatis dikompres ke WebP dan ditampilkan hitam-putih) | `src/assets/foto.jpg` (boleh .png/.webp) |
| CV (tombol "Unduh CV" muncul otomatis kalau file ada) | `public/cv.pdf` |

## Deploy ke GitHub Pages

1. Buat repo baru di GitHub, lalu push kode ini ke branch `main`.
2. Di repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan build dan deploy setiap ada push ke `main`, juga build ulang setiap hari (07:00 WIB) supaya repo baru ikut muncul. Bisa juga dijalankan manual dari tab **Actions**.

Alamat situs bergantung pada nama repo (workflow mengatur `site`/`base` otomatis):

| Nama repo | Alamat | `base` |
| --- | --- | --- |
| `fizu10.github.io` | `https://fizu10.github.io/` | `/` |
| nama lain, mis. `portofolio` | `https://fizu10.github.io/portofolio/` | `/portofolio` |

## Alternatif: Vercel / Netlify

Import repo dari dashboard Vercel atau Netlify. Framework terdeteksi sebagai Astro.

- Build command: `npm run build`
- Output directory: `dist`
- (Opsional) env `GITHUB_TOKEN`

`base` otomatis `/`, jadi tidak ada yang perlu diubah. Untuk update harian, pakai *Deploy Hook* yang dipanggil oleh cron (mis. GitHub Actions terjadwal).
