#!/usr/bin/env node
/**
 * Ambil data repo publik dari GitHub dan simpan ke src/data/repos.json.
 *
 * - Pakai env GITHUB_TOKEN kalau ada (limit 5000 req/jam), kalau tidak tetap jalan (60 req/jam).
 * - Fork dan repo yang diarsipkan dilewati.
 * - Data /languages dan cuplikan README dipakai ulang dari repos.json lama kalau repo
 *   tidak berubah (pushed_at sama), supaya hemat kuota API.
 * - Kalau gagal (offline, kena limit, dsb.), script TIDAK membuat build gagal:
 *   repos.json lama tetap dipakai. Pakai `--strict` kalau ingin exit code 1 saat gagal.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(root, 'src/data/repos.json');
const CONFIG = resolve(root, 'src/config.ts');
const STRICT = process.argv.includes('--strict');

// Muat .env sederhana (tanpa dependensi) kalau ada.
if (existsSync(resolve(root, '.env'))) {
  const env = await readFile(resolve(root, '.env'), 'utf8');
  for (const line of env.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

async function getUsername() {
  if (process.env.GITHUB_USERNAME) return process.env.GITHUB_USERNAME;
  const cfg = await readFile(CONFIG, 'utf8');
  const m = cfg.match(/githubUsername\s*=\s*['"]([^'"]+)['"]/);
  if (!m) throw new Error('githubUsername tidak ditemukan di src/config.ts');
  return m[1];
}

const token = process.env.GITHUB_TOKEN?.trim();
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'portfolio-build-script',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

class RateLimitError extends Error {}

async function gh(url, { raw = false } = {}) {
  const res = await fetch(url, {
    headers: raw ? { ...headers, Accept: 'application/vnd.github.raw+json' } : headers,
    signal: AbortSignal.timeout(15000),
  });
  if (res.status === 404) return null;
  if (res.status === 403 || res.status === 429) {
    if (res.headers.get('x-ratelimit-remaining') === '0') {
      const reset = new Date(Number(res.headers.get('x-ratelimit-reset')) * 1000);
      throw new RateLimitError(`Limit GitHub API habis (reset ${reset.toLocaleTimeString('id-ID')}). Set GITHUB_TOKEN untuk limit lebih besar.`);
    }
  }
  if (!res.ok) throw new Error(`GitHub API ${res.status} untuk ${url}`);
  return raw ? res.text() : res.json();
}

/** Ambil paragraf pertama README, buang markdown/gambar/badge/HTML, maks ~160 karakter. */
export function readmeExcerpt(md, max = 160) {
  if (!md) return '';
  let text = md
    .replace(/\r\n/g, '\n')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, '\n\n')
    .replace(/~~~[\s\S]*?~~~/g, '\n\n');
  const blocks = text.split(/\n\s*\n/);
  for (let block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter((l) =>
        l &&
        !/^#{1,6}\s/.test(l) &&           // judul
        !/^(=+|-+)$/.test(l) &&           // garis bawah judul setext
        !/^\|/.test(l) &&                 // tabel
        !/^([-*_]\s*){3,}$/.test(l) &&    // garis horizontal
        !/^>\s*\[!/.test(l)               // callout GitHub
      );
    if (!lines.length) continue;
    let p = lines.join(' ')
      .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '') // badge berlink
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')               // gambar
      .replace(/!\[[^\]]*\]\[[^\]]*\]/g, '')
      .replace(/<img[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ' ')                           // tag HTML lain
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')           // link -> teks
      .replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
      .replace(/^\s*([-*+]|\d+\.)\s+/, '')               // penanda list
      .replace(/^>\s*/, '')
      .replace(/(\*\*|__|\*|_|`|~~)/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
    // lewati blok yang tinggal simbol/terlalu pendek (sisa badge, dsb.)
    if (p.replace(/[^\p{L}\p{N}]/gu, '').length < 4) continue;
    if (p.length > max) {
      const cut = p.slice(0, max);
      const sp = cut.lastIndexOf(' ');
      p = (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,.;:–—-]+$/, '') + '…';
    }
    return p;
  }
  return '';
}

async function main() {
  const user = await getUsername();
  console.log(`[fetch] Mengambil repo publik milik "${user}"${token ? ' (dengan token)' : ' (tanpa token)'}…`);

  let previous = [];
  if (existsSync(OUT)) {
    try { previous = JSON.parse(await readFile(OUT, 'utf8')).repos ?? []; } catch { /* abaikan */ }
  }
  const prevByName = new Map(previous.map((r) => [r.name, r]));

  const all = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await gh(`https://api.github.com/users/${user}/repos?per_page=100&page=${page}&type=owner&sort=updated`);
    if (!batch) throw new Error(`User GitHub "${user}" tidak ditemukan`);
    all.push(...batch);
    if (batch.length < 100) break;
  }

  const source = all.filter((r) => !r.fork && !r.archived && !r.private);
  console.log(`[fetch] ${all.length} repo ditemukan, ${source.length} dipakai (tanpa fork/arsip).`);

  let reused = 0, requested = 0, rateLimited = false;
  const repos = [];
  for (const r of source) {
    const prev = prevByName.get(r.name);
    const unchanged = prev && prev.pushedAt === r.pushed_at && prev.updatedAt === r.updated_at;

    let languages = unchanged ? prev.languages : null;
    let readme = unchanged ? prev.readmeExcerpt ?? '' : null;
    const needReadme = !r.description?.trim();

    if (!rateLimited && (languages === null || (needReadme && readme === null))) {
      try {
        if (languages === null) {
          requested++;
          languages = (await gh(r.languages_url)) ?? {};
        }
        if (needReadme && readme === null) {
          requested++;
          readme = readmeExcerpt(await gh(`https://api.github.com/repos/${r.full_name}/readme`, { raw: true }));
        }
      } catch (err) {
        if (err instanceof RateLimitError) { rateLimited = true; console.warn(`[fetch] ⚠ ${err.message}`); }
        else console.warn(`[fetch] ⚠ ${r.name}: ${err.message}`);
      }
    } else if (unchanged) reused++;

    // fallback: data lama, lalu bahasa utama saja
    languages ??= prev?.languages ?? (r.language ? { [r.language]: 1 } : {});
    readme ??= prev?.readmeExcerpt ?? '';

    repos.push({
      name: r.name,
      description: r.description?.trim() || '',
      readmeExcerpt: needReadme ? readme : '',
      language: r.language,
      languages,
      topics: r.topics ?? [],
      stars: r.stargazers_count,
      url: r.html_url,
      homepage: r.homepage?.trim() || '',
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      pushedAt: r.pushed_at,
    });
  }

  const data = { user, fetchedAt: new Date().toISOString(), repos };
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`[fetch] ✓ ${repos.length} repo disimpan ke src/data/repos.json (${requested} request detail, ${reused} dari cache).`);
}

try {
  await main();
} catch (err) {
  const msg = err?.cause?.code ? `${err.message} (${err.cause.code})` : err?.message;
  console.warn(`[fetch] ⚠ Gagal mengambil data GitHub: ${msg}`);
  if (existsSync(OUT)) console.warn('[fetch]   Memakai src/data/repos.json yang terakhir.');
  else {
    await mkdir(dirname(OUT), { recursive: true });
    await writeFile(OUT, JSON.stringify({ user: '', fetchedAt: null, repos: [] }, null, 2) + '\n');
    console.warn('[fetch]   repos.json belum ada — dibuat kosong supaya build tetap jalan.');
  }
  // Pakai exitCode, bukan process.exit(): di Windows, exit paksa saat koneksi fetch
  // masih ditutup bisa membuat Node crash (assertion libuv) dan menggagalkan build.
  process.exitCode = STRICT ? 1 : 0;
}
