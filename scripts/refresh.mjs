// Refresh data/jobs.json, data/market.json and data/fx.json.
// Run by .github/workflows/refresh.yml every 6 hours (a full scan once a day, otherwise only new postings);
// also runs locally: `node scripts/refresh.mjs` (add FULL=1 to force a full scan).
//
// The previous data is read from the published site (PAGES_URL) or, when run locally, from data/.
// If MyCareersFuture cannot be read, the previous data is written back unchanged so the site keeps working.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {scan, merge, pack, unpack, marketStats, appendHistory, sgDate} from '../lib/mcf.mjs';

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
const FX_CURRENCIES = ['SGD', 'CNY', 'HKD', 'USD', 'EUR', 'GBP', 'AUD', 'MYR', 'INR', 'IDR', 'PHP', 'VND', 'THB', 'KRW', 'JPY', 'TWD'];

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
    const rates = Object.fromEntries(FX_CURRENCIES.filter((c) => j.rates[c]).map((c) => [c, j.rates[c]]));
    return {asof: sgDate(new Date((j.time_last_update_unix || Date.now() / 1000) * 1000)), base: 'SGD', rates, source: 'open.er-api.com'};
  } catch (e) {
    console.log('fx not updated:', e.message);
    return prev;
  }
}

const today = sgDate();
const [prevJobs, prevMarket, prevFx] = await Promise.all([readPrevious('jobs.json'), readPrevious('market.json'), readPrevious('fx.json')]);
const lastFull = prevJobs && prevJobs.full ? new Date(prevJobs.full) : null;
const wantFull = process.env.FULL === '1' || !prevJobs || prevJobs.v !== 3 || !lastFull || (Date.now() - lastFull) / 3600e3 > FULL_EVERY_HOURS;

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
  console.log('kept the previous data');
  process.exit(0);
}

const packed = pack(jobs, catNames, info);
write('jobs.json', packed);
write('market.json', {date: today, updated: info.updated, cats: marketStats(jobs), history: appendHistory(prevMarket && prevMarket.history, today, jobs)});
const fx = await refreshFx(prevFx);
if (fx) write('fx.json', fx);
const size = fs.statSync(path.join(dataDir, 'jobs.json')).size;
console.log(`OK ${today} ${info.mode}: ${packed.rows.length} jobs, ${packed.skills.length} skill tags, ${packed.cos.length} employers, ${(size / 1e6).toFixed(1)} MB`);
