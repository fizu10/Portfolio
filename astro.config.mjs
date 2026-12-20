// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Pengaturan alamat situs untuk GitHub Pages.
 *
 * - Repo bernama "fizu10.github.io"  -> situs di https://fizu10.github.io/        -> BASE_PATH = "/"
 * - Repo dengan nama lain, mis. "portofolio" -> https://fizu10.github.io/portofolio/ -> BASE_PATH = "/portofolio"
 *
 * Workflow .github/workflows/deploy.yml mengisi SITE_URL dan BASE_PATH otomatis
 * sesuai nama repo. Untuk Vercel/Netlify/lokal, biarkan default ("/").
 */
const site = process.env.SITE_URL || 'https://fizu10.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
