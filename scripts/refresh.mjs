// Refresh data/jobs.json, data/market.json and data/fx.json.
// Run by .github/workflows/refresh.yml every hour (a full scan once a day, otherwise only new postings);
// also runs locally: `node scripts/refresh.mjs` (add FULL=1 to force a full scan).
//
// The previous data is read from the published site (PAGES_URL) or, when run locally, from data/.
// If MyCareersFuture cannot be read, the previous data is written back unchanged so the site keeps working.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {F, scan, merge, pack, unpack, marketStats, appendHistory, sgDate, dayNum} from '../lib/mcf.mjs';
import {fetchBoards, fetchAdzuna} from '../lib/boards.mjs';
import {salesOut} from '../lib/sales.mjs';
import {dupesOut} from '../lib/dedupe.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'data');
const PAGES_URL = (process.env.PAGES_URL || '').replace(/\/?$/, '/');
const FULL_EVERY_HOURS = 20;
const MIN_JOBS = 2000;   // a full scan with fewer jobs than this means the site answered badly

const headers = {
  accept: 'application/json',
  origin: 'https://www.mycareersfuture.gov.sg',
  referer: 'https://www.mycareersfuture.gov.sg/',
  'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 sg-job-report',
};

async function readPrevious(name) {
  if (PAGES_URL.length > 1) {
    try {
      const r = await fetch(PAGES_URL + 'data/' + name + '?t=' + Date.now());
      if (r.ok) return await r.json();
    } catch (e) { /* first run, or the site is down */ }
  }
  try { return JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf8')); } catch (e) { return null; }
}
const write = (name, obj) => fs.writeFileSync(path.join(dataDir, name), JSON.stringify(obj));

async function refreshFx(prev) {
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/SGD');
    const j = await r.json();
    if (j.result !== 'success') throw new Error('fx result ' + j.result);
    // every currency the feed has (about 160), so anyone can plan in their own currency
    const rates = Object.fromEntries(Object.entries(j.rates).filter(([c, v]) => /^[A-Z]{3}$/.test(c) && v > 0));
    return {asof: sgDate(new Date((j.time_last_update_unix || Date.now() / 1000) * 1000)), base: 'SGD', rates, source: 'open.er-api.com'};
  } catch (e) {
    console.log('fx not updated:', e.message);
    return prev;
  }
}

const today = sgDate();
const [prevJobs, prevMarket, prevFx, prevOther] = await Promise.all([readPrevious('jobs.json'), readPrevious('market.json'), readPrevious('fx.json'), readPrevious('other.json')]);

// employers' own career sites (public job-board feeds) and, when a key is set, Adzuna -> data/other.json
async function refreshOther(prev) {
  try {
    const b = await fetchBoards({text: true});
    // an advert that could not be read this time keeps what was read from it before
    const seen = new Map(((prev && prev.jobs) || []).filter((j) => 'fl' in j).map((j) => [j.id, j]));
    for (const j of b.jobs) if (!('fl' in j) && seen.has(j.id)) { const o = seen.get(j.id); j.x = o.x; j.fl = o.fl; j.lg = o.lg; }
    const read = b.jobs.filter((j) => 'fl' in j), n = (bit) => read.filter((j) => j.fl & bit).length;
    console.log(`career-site adverts read: ${read.length} of ${b.jobs.length}; years given ${read.filter((j) => j.x != null).length}, citizens/PRs only ${n(F.LOCAL)}, no sponsorship ${n(F.NOSPONSOR)}, sponsorship offered ${n(F.PASSOK)}`);
    const az = await fetchAdzuna(process.env.ADZUNA_APP_ID, process.env.ADZUNA_APP_KEY).catch(() => null);
    const jobs = [...b.jobs, ...(az || [])];
    if (jobs.length < 50 && prev && prev.jobs && prev.jobs.length > 200) { console.log('other sources: too few answered, keeping the previous list'); return prev; }
    console.log(`other sources: ${b.jobs.length} jobs from ${b.sources.filter((x) => x.n > 0).length} career sites${az ? `, ${az.length} from Adzuna` : ''}`);
    return {updated: b.updated, sources: b.sources, adzuna: !!az, jobs};
  } catch (e) {
    console.log('other sources not updated:', e.message);
    return prev;
  }
}
const otherP = refreshOther(prevOther);
const lastFull = prevJobs && prevJobs.full ? new Date(prevJobs.full) : null;
const wantFull = process.env.FULL === '1' || !prevJobs || prevJobs.v !== 5 || !lastFull || (Date.now() - lastFull) / 3600e3 > FULL_EVERY_HOURS;

let last = '';
const onStep = (s) => { if (s !== last) { last = s; console.log(s); } };
let jobs, catNames, info;
try {
  const res = await scan({headers, incremental: !wantFull, since: prevJobs && prevJobs.updated, onStep});
  console.log('scan', res.mode, JSON.stringify(res.stats));
  if (res.mode === 'full') {
    if (res.jobs.size < MIN_JOBS) throw new Error(`only ${res.jobs.size} jobs came back (minimum ${MIN_JOBS})`);
    jobs = res.jobs;
  } else {
    jobs = merge(unpack(prevJobs), res.jobs, today);
  }
  catNames = new Map([...(prevJobs ? prevJobs.cats : []), ...res.catNames]);
  const now = new Date().toISOString();
  info = {date: today, updated: now, full: res.mode === 'full' ? now : prevJobs.full, mode: res.mode, stats: res.stats};
} catch (e) {
  console.error('MyCareersFuture could not be read:', e.message);
  if (!prevJobs) process.exit(1);
  write('jobs.json', {...prevJobs, stale: true});
  if (prevMarket) write('market.json', prevMarket);
  write('fx.json', (await refreshFx(prevFx)) || prevFx || {});
  const other = await otherP;
  if (other) write('other.json', other);
  console.log('kept the previous data');
  process.exit(0);
}

const packed = pack(jobs, catNames, info);
write('jobs.json', packed);
// the per-industry counts and the daily totals leave out the sales jobs the page leaves out (lib/sales.mjs)
const all = [...jobs.values()], {out: salesIdx} = salesOut(all);
const kept = all.filter((_, i) => !salesIdx.has(i));
// duplicates and long-reposted ads are counted once / left out, as on the page (lib/dedupe.mjs)
const dd = dupesOut(kept, dayNum(today));
const clean = new Map(kept.filter((_, i) => !dd.dup.has(i) && !dd.ghost.has(i)).map((r) => [r.uuid, r]));
console.log(`sales jobs left out on the page: ${salesIdx.size} of ${all.length}`);
console.log(`duplicates left out: ${dd.dup.size} (${JSON.stringify(dd.n)}); long-reposted ads left out: ${dd.ghost.size} (reposted ${dd.lim.rep}+ times, or first posted ${dd.lim.age}+ days ago and reposted twice)`);
write('market.json', {date: today, updated: info.updated, cats: marketStats(clean), history: appendHistory(prevMarket && prevMarket.history, today, clean)});
const fx = await refreshFx(prevFx);
if (fx) write('fx.json', fx);
const other = await otherP;
if (other) write('other.json', other);
const size = fs.statSync(path.join(dataDir, 'jobs.json')).size;
console.log(`OK ${today} ${info.mode}: ${packed.rows.length} jobs, ${packed.skills.length} skill tags, ${packed.cos.length} employers, ${(size / 1e6).toFixed(1)} MB`);
