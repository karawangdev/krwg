import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const WEB_DIR = path.resolve(import.meta.dirname, '..');
const ORG_DIR = path.resolve(WEB_DIR, '..', '..');
const DATA_DIR = path.join(WEB_DIR, 'src', 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

function writeJson(name, data) {
  fs.writeFileSync(path.join(DATA_DIR, name), JSON.stringify(data, null, 2) + '\n');
}

function readExisting(name, fallback) {
  const p = path.join(DATA_DIR, name);
  if (fs.existsSync(p)) {
    try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch {}
  }
  return fallback;
}

// 1. krwg-tap/pkgs/*.pkg
const tapPkgsDir = path.join(ORG_DIR, 'krwg-tap', 'pkgs');
if (fs.existsSync(tapPkgsDir)) {
  const pkgs = [];
  for (const fn of fs.readdirSync(tapPkgsDir).sort()) {
    if (!fn.endsWith('.pkg')) continue;
    const raw = fs.readFileSync(path.join(tapPkgsDir, fn), 'utf8');
    const rec = {};
    for (const line of raw.split(/\r?\n/)) {
      const tr = line.trim();
      if (!tr || tr.startsWith('#')) continue;
      const eq = tr.indexOf('=');
      if (eq > 0) rec[tr.slice(0, eq).trim()] = tr.slice(eq + 1).trim();
    }
    if (rec.name) {
      pkgs.push({
        name: rec.name,
        repo: rec.repo || '',
        lang: rec.lang || 'wg',
        kind: rec.kind || (rec.type === 'lib' ? 'lib' : rec.type === 'app' ? 'app' : 'tool'),
        category: rec.category || 'cli',
        version: rec.version || '',
        license: rec.license || '',
        author: rec.author || '',
        desc: (rec.desc || '').replace(/\s*—\s*/g, ': '),
        homepage: rec.homepage || rec.repo || '',
        ai_hint: (rec.ai_hint || '').replace(/\s*—\s*/g, ': '),
      });
    }
  }
  writeJson('krwg-tap.json', pkgs);
  console.log(`Synced krwg-tap.json (${pkgs.length} packages)`);
}

// 2. silo/packages/*.toml (minimal flat [package] TOML parser)
const siloDir = path.join(ORG_DIR, 'silo', 'packages');
if (fs.existsSync(siloDir)) {
  const libs = [];
  for (const fn of fs.readdirSync(siloDir).sort()) {
    if (!fn.endsWith('.toml')) continue;
    const raw = fs.readFileSync(path.join(siloDir, fn), 'utf8');
    const rec = {};
    for (const line of raw.split(/\r?\n/)) {
      const tr = line.trim();
      if (!tr || tr.startsWith('#') || tr.startsWith('[')) continue;
      const eq = tr.indexOf('=');
      if (eq > 0) {
        const k = tr.slice(0, eq).trim();
        let v = tr.slice(eq + 1).trim();
        if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
        rec[k] = v;
      }
    }
    if (rec.name) libs.push(rec);
  }
  writeJson('silo.json', libs);
  console.log(`Synced silo.json (${libs.length} libraries)`);
}

// 3. Versions from local git tags
function latestTag(repoDir, fallback) {
  if (!fs.existsSync(repoDir)) return fallback;
  try {
    const out = execSync(`git -C "${repoDir}" tag --sort=-v:refname`, { encoding: 'utf8' }).trim();
    const first = out.split('\n').find((t) => /^v\d+\.\d+\.\d+$/.test(t));
    return first ? first.slice(1) : fallback;
  } catch {
    return fallback;
  }
}

const existingVersions = readExisting('versions.json', { wang: '0.1.130', kara: '1.1.1', krwg: '1.0.0', updated: '2026-12-31' });
writeJson('versions.json', {
  wang: latestTag(path.join(ORG_DIR, 'wang'), existingVersions.wang),
  kara: latestTag(path.join(ORG_DIR, 'kara'), existingVersions.kara),
  krwg: latestTag(path.join(ORG_DIR, 'krwg'), existingVersions.krwg),
  updated: new Date().toISOString().slice(0, 10),
});
console.log('Synced versions.json');

// 4. Real contributors across the 8 core karawangdev/* repos (via gh CLI or fetch)
const CORE_REPOS = ['wang', 'kara', 'krwg', 'krwg-tap', 'silo', 'wgpu', 'wview', 'numbawang'];
const existingContribs = readExisting('contributors.json', { repos: CORE_REPOS, updated: '2026-12-31', members: [] });

async function fetchRepoContributors(repo) {
  try {
    const raw = execSync(`gh api "repos/karawangdev/${repo}/contributors?per_page=50"`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return JSON.parse(raw);
  } catch {
    if (process.env.GITHUB_TOKEN) {
      const r = await fetch(`https://api.github.com/repos/karawangdev/${repo}/contributors?per_page=50`, {
        headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'User-Agent': 'krwg-web' },
      });
      if (r.ok) return await r.json();
    }
    return null;
  }
}

const byLogin = new Map();
let fetchedAny = false;
for (const repo of CORE_REPOS) {
  const rows = await fetchRepoContributors(repo);
  if (!Array.isArray(rows)) continue;
  fetchedAny = true;
  for (const row of rows) {
    if (!row || !row.login || row.type === 'Bot') continue;
    if (!byLogin.has(row.login)) {
      byLogin.set(row.login, {
        login: row.login,
        avatar_url: row.avatar_url,
        html_url: row.html_url,
        total_commits: 0,
        repos: {},
      });
    }
    const entry = byLogin.get(row.login);
    entry.total_commits += Number(row.contributions || 0);
    entry.repos[repo] = (entry.repos[repo] || 0) + Number(row.contributions || 0);
  }
}

if (fetchedAny) {
  const members = [...byLogin.values()].sort((a, b) => b.total_commits - a.total_commits);
  writeJson('contributors.json', {
    repos: CORE_REPOS,
    updated: new Date().toISOString().slice(0, 10),
    members,
  });
  console.log(`Synced contributors.json (${members.length} contributor(s), fetched live)`);
} else {
  console.log(`Kept cached contributors.json (${existingContribs.members.length} contributor(s))`);
}
