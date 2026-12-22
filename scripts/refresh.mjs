// Refresh data/mcf.json and data/market.json from MyCareersFuture.
// Run by .github/workflows/refresh.yml every 6 hours; also runs locally: `node scripts/refresh.mjs`
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {refresh, appendHistory} from '../lib/mcf.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'data');
const MIN_ROWS = 60;   // fewer than this means the site answered badly: keep yesterday's data

const headers = {
  accept: 'application/json',
  origin: 'https://www.mycareersfuture.gov.sg',
  referer: 'https://www.mycareersfuture.gov.sg/',
  'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 sg-job-report',
};

let last = '';
const result = await refresh({
  headers,
  onStep: (s) => { const k = s.replace(/\d+\/\d+$/, ''); if (k !== last) { last = k; console.log(s); } },
});
console.log('stats', JSON.stringify(result.stats));

if (result.rows.length < MIN_ROWS) {
  console.error(`Only ${result.rows.length} listings came back (minimum ${MIN_ROWS}); keeping the previous data.`);
  process.exit(1);
}

const marketPath = path.join(dataDir, 'market.json');
let old = {};
try { old = JSON.parse(fs.readFileSync(marketPath, 'utf8')); } catch { old = {}; }
const history = appendHistory(old.history, result);

fs.writeFileSync(path.join(dataDir, 'mcf.json'), JSON.stringify({date: result.date, updated: result.updated, rows: result.rows, skills: result.skills}));
fs.writeFileSync(marketPath, JSON.stringify({date: result.date, updated: result.updated, rows: result.market, history}));
const t = history[history.length - 1];
console.log(`OK ${result.date}: ${result.rows.length} listings; ${t.e} suitable entry-level postings, ${t.v} paying 4,000+; ${history.length} days of history.`);
