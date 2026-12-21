import data from '../data/repos.json';
import { featured, hidden, overrides, extraProjects } from '../config';

export interface RepoData {
  name: string;
  description: string;
  readmeExcerpt: string;
  language: string | null;
  languages: Record<string, number>;
  topics: string[];
  stars: number;
  url: string;
  homepage: string;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}

export interface Project {
  name: string;
  title: string;
  description: string;
  languages: string[]; // diurutkan dari byte terbanyak
  topics: string[];
  tech: string[]; // bahasa + topics + tags, untuk filter
  stars: number;
  url: string;
  demo: string;
  createdAt: string;
  updatedAt: string;
  /** Keterangan pengganti ~/nama-repo, mis. untuk project magang. */
  note?: string;
}

const SPECIAL: Record<string, string> = {
  api: 'API', jwt: 'JWT', sql: 'SQL', php: 'PHP', css: 'CSS', html: 'HTML', js: 'JS', ml: 'ML',
  ai: 'AI', ui: 'UI', crud: 'CRUD', oop: 'OOP', pbo: 'PBO', cpp: 'C++', javascript: 'JavaScript',
  mars: 'MARS', tp01: 'TP01', github: 'GitHub', bigdata: 'Big Data',
};

/** "golang-latihan" -> "Golang Latihan", "node-jwt-auth" -> "Node JWT Auth" */
export function prettifyName(name: string): string {
  return name
    .replace(/[-_.]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim()
    .split(/\s+/)
    .map((w) => SPECIAL[w.toLowerCase()] ?? (w === w.toUpperCase() ? w : w[0].toUpperCase() + w.slice(1)))
    .join(' ');
}

const lower = (arr: string[]) => new Set(arr.map((s) => s.toLowerCase()));
const hiddenSet = lower(hidden);

function toProject(r: RepoData): Project {
  const o = overrides[r.name] ?? {};
  const languages = Object.entries(r.languages)
    .sort((a, b) => b[1] - a[1])
    .map(([l]) => l);
  if (!languages.length && r.language) languages.push(r.language);
  const topics = r.topics ?? [];
  const tags = o.tags ?? [];
  return {
    name: r.name,
    title: o.title ?? prettifyName(r.name),
    description: o.description ?? (r.description || r.readmeExcerpt || prettifyName(r.name)),
    languages,
    topics: [...new Set([...topics, ...tags])],
    tech: [...new Set([...languages, ...topics, ...tags])],
    stars: r.stars,
    url: r.url,
    demo: o.demo ?? r.homepage,
    createdAt: r.createdAt,
    updatedAt: r.pushedAt || r.updatedAt,
  };
}

export const fetchedAt: string | null = (data as { fetchedAt: string | null }).fetchedAt;

const extras: Project[] = extraProjects.map((e) => ({
  name: e.name,
  title: e.title,
  description: e.description,
  languages: e.tech,
  topics: [],
  tech: e.tech,
  stars: 0,
  url: e.url ?? '',
  demo: e.demo ?? '',
  createdAt: e.date,
  updatedAt: e.date,
  note: e.note,
}));

/** Jumlah repo GitHub publik yang ditampilkan (tanpa project tambahan). */
export const repoCount = ((data as { repos: RepoData[] }).repos ?? []).filter((r) => !hiddenSet.has(r.name.toLowerCase())).length;

export const projects: Project[] = [
  ...((data as { repos: RepoData[] }).repos ?? []).filter((r) => !hiddenSet.has(r.name.toLowerCase())).map(toProject),
  ...extras,
]
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

export const featuredProjects: Project[] = featured
  .map((n) => projects.find((p) => p.name.toLowerCase() === n.toLowerCase()))
  .filter((p): p is Project => Boolean(p));

/** Ringkasan skill: bahasa yang dipakai di semua repo, diurutkan dari jumlah repo terbanyak. */
export function skillSummary() {
  const map = new Map<string, { name: string; repos: number; bytes: number }>();
  for (const r of (data as { repos: RepoData[] }).repos ?? []) {
    if (hiddenSet.has(r.name.toLowerCase())) continue;
    for (const [lang, bytes] of Object.entries(r.languages)) {
      const s = map.get(lang) ?? { name: lang, repos: 0, bytes: 0 };
      s.repos++;
      s.bytes += bytes;
      map.set(lang, s);
    }
  }
  return [...map.values()].sort((a, b) => b.repos - a.repos || b.bytes - a.bytes);
}

/** Semua opsi filter teknologi beserta jumlah project-nya. */
export function techOptions() {
  const count = new Map<string, number>();
  for (const p of projects) for (const t of p.tech) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

const fmt = new Intl.DateTimeFormat('id-ID', { month: 'short', year: 'numeric' });
export const formatDate = (iso: string) => fmt.format(new Date(iso));
