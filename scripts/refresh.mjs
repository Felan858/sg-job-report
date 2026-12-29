// Refresh data/jobs.json, data/market.json and data/fx.json.
// Run by .github/workflows/refresh.yml every hour (a full scan once a day, otherwise only new postings);
// also runs locally: `node scripts/refresh.mjs` (add FULL=1 to force a full scan).
//
// The previous data is read from the published site (PAGES_URL) or, when run locally, from data/.
// If MyCareersFuture cannot be read, the previous data is written back unchanged so the site keeps working.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {groupOf, placeOf, workOf, internWork} from '../lib/firms.mjs';
import {F, scan, merge, pack, unpack, marketStats, appendHistory, sgDate, dayNum, scanInterns} from '../lib/mcf.mjs';
import {fetchBoards, fetchAdzuna} from '../lib/boards.mjs';
import {salesOut, salesTitle} from '../lib/sales.mjs';
import {dupesOut} from '../lib/dedupe.mjs';
import {tracksOf} from '../lib/tracks.mjs';
import {VKEY, skillsIn} from '../lib/skills.mjs';
import {TRACKS, learn} from '../lib/learn.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'data');
const PAGES_URL = (process.env.PAGES_URL || '').replace(/\/?$/, '/');
// a change of the code should be online in two minutes: it only reads everything again when the last full scan is two days old
const FULL_EVERY_HOURS = process.env.GITHUB_EVENT_NAME === 'push' ? 48 : 20;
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
      const r = await fetch(PAGES_URL + 'data/' + name + '?t=' + Date.now(), {signal: AbortSignal.timeout(60000)});
      if (r.ok) return await r.json();
    } catch (e) { /* first run, or the site is down */ }
  }
  try { return JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf8')); } catch (e) { return null; }
}
const write = (name, obj) => fs.writeFileSync(path.join(dataDir, name), JSON.stringify(obj));

async function refreshFx(prev) {
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/SGD', {signal: AbortSignal.timeout(20000)});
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
const [prevJobs, prevMarket, prevFx, prevOther, prevLearn, prevInterns] = await Promise.all(['jobs.json', 'market.json', 'fx.json', 'other.json', 'learn.json', 'interns.json'].map(readPrevious));

// internships on the same career sites (no extra requests) -> data/interns.json: which are open for each MITB track, what they
// ask for, and in which month they were posted, so the page learns over the year when each track's internships come out
let boardInterns = null;
// internships have looser titles than jobs ("Compliance Intern", "Operations Intern" at a payments firm); fin: the employer is in finance
function internTracks(title, cats, fin) {
  const k = new Set(tracksOf(title, cats)), finance = fin || cats.includes(5);
  if (/complian|financial crime|\bkyc\b|\baml\b|payment|\brisk\b|fraud|treasury|settlement|reconcil|digital (?:asset|bank)|fintech/i.test(title) || (finance && /operations|product (?!design)|strategy|partnership|\bfinancial\b|investment|data analy|analytics/i.test(title))) k.add('fta');
  if (/product (?!design)|operations|project|process|transformation|business analy|strategy|programme|program\b|digital (?!marketing|design|asset)/i.test(title)) k.add('dt');
  if (/\bdata\b|analytics|business intelligence/i.test(title)) k.add('dsa');
  return [...k];
}
// internships on the government portal (the same feed as the jobs), at banks and the smaller firms around them only
async function portalInterns() {
  const got = await scanInterns({headers}).catch((e) => { console.log('internships on the portal not read:', e.message); return null; });
  if (!got) return null;
  const rows = got.list.map((j) => ({...j, g: placeOf(j.co, (j.ci || [])[0], j.title)})).filter((j) => j.g && j.g !== 'big' && !(j.flags & (F.AGENCY | F.SALES)) && !salesTitle(j.title, j.co));
  console.log(`internships on the portal: ${got.list.length} of ${got.total}; at banks, payment firms, funds and corporate services: ${rows.length}`);
  return rows.map((j) => ({id: j.id, title: j.title, co: j.co, url: j.url, posted: Date.parse(j.posted) || null, cats: j.cats, fin: true, fl: j.flags, lg: j.langs, sk: [...new Set(j.skills.flatMap(skillsIn))], g: j.g, mo: j.mo, pay: j.pay, web: (j.ci || [])[2] || '', staff: (j.ci || [])[1] || 0}));
}
function internsToday(list, prev) {
  const seen = new Set((prev && prev.seen) || []), months = structuredClone((prev && prev.months) || {});
  const rows = list.map((j) => ({t: j.title, co: j.co, u: j.url, p: j.posted ? sgDate(new Date(j.posted)) : '', k: internTracks(j.title.replace(/\b(?:intern(?:ship)?s?|industrial (?:placement|attachment))\b/gi, ' '), j.cats, j.fin), sk: (j.sk || []).map((i) => VKEY[i]), fl: j.fl || 0, id: j.id, g: j.g || groupOf(j.co) || 'other', ...(j.mo ? {mo: j.mo} : {}), ...(j.pay ? {pay: j.pay} : {}), ...((j.lg || []).length ? {lg: j.lg} : {}), ...(j.web ? {w: j.web} : {}), ...(j.staff ? {st: j.staff} : {})})).filter((r) => r.g !== 'big').map((r) => (internWork(r.t) && !r.k.includes('fta') ? {...r, k: [...r.k, 'fta']} : !internWork(r.t) ? {...r, k: r.k.filter((k) => k !== 'fta')} : r));
  for (const r of rows) if (!seen.has(r.id)) { seen.add(r.id); const m = (r.p || today).slice(0, 7); months[m] = months[m] || {n: 0}; months[m].n++; for (const k of r.k) months[m][k] = (months[m][k] || 0) + 1; }
  const n = Object.fromEntries(TRACKS.map((k) => [k, rows.filter((r) => r.k.includes(k)).length]));
  console.log(`internships open: ${rows.length}, by track ${JSON.stringify(n)}`);
  return {v: 1, date: today, n, list: rows.map(({id, ...r}) => r).slice(0, 400), months, seen: [...seen].slice(-3000)};
}

// employers' own career sites (public job-board feeds) and, when a key is set, Adzuna -> data/other.json
async function refreshOther(prev) {
  try {
    const b = await fetchBoards({text: true});
    if (b.sources.filter((x) => x.n >= 0).length > b.sources.length / 2) boardInterns = b.interns;   // most sites answered
    // an advert that could not be read this time keeps what was read from it before
    const seen = new Map(((prev && prev.jobs) || []).filter((j) => 'fl' in j).map((j) => [j.id, j]));
    for (const j of b.jobs) if (!('fl' in j) && seen.has(j.id)) { const o = seen.get(j.id); j.x = o.x; j.fl = o.fl; j.lg = o.lg; j.sk = o.sk; }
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
// employers described (industry code, staff, website): a scan of everything fills the gaps when most of them are unknown
const described = prevJobs && prevJobs.about ? prevJobs.about.filter(Boolean).length / Math.max(1, prevJobs.cos.length) : 0;
const wantFull = process.env.FULL === '1' || !prevJobs || prevJobs.v !== 5 || described < 0.5 || !lastFull || (Date.now() - lastFull) / 3600e3 > FULL_EVERY_HOURS;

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
  if (boardInterns) write('interns.json', internsToday(boardInterns, prevInterns)); else if (prevInterns) write('interns.json', prevInterns);
  if (prevLearn) write('learn.json', prevLearn);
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
// learn which skills go with each MITB track from today's adverts (lib/learn.mjs), then find the jobs whose title does not
// show their track; one line a day of figures for each track shows how it moves
try { write('learn.json', learnToday(clean, other, prevLearn)); } catch (e) { console.log('learning step failed, keeping the previous one:', e.message); if (prevLearn) write('learn.json', prevLearn); }
if (other) write('other.json', other);
const portal = await portalInterns();
try { if (boardInterns && portal) write('interns.json', internsToday([...boardInterns, ...portal], prevInterns)); else if (prevInterns) write('interns.json', prevInterns); } catch (e) { console.log('internships: keeping the previous list:', e.message); if (prevInterns) write('interns.json', prevInterns); }
// what the page lists: every advert of the day at the kinds of employers it covers (for checking by eye)
if (process.env.SHOW_LEARNED) {
  const list = [...clean.values()].map((r) => ({r, g: placeOf(r.co, (r.ci || [])[0], r.title)})).filter((x) => x.g && x.g !== 'big');
  const by = {}; for (const x of list) by[x.g] = (by[x.g] || 0) + 1;
  console.log(`employers described: ${[...clean.values()].filter((r) => r.ci).length} of ${clean.size} ads; at the kinds of employers listed: ${list.length} ${JSON.stringify(by)}`);
  for (const {r, g} of list) if (workOf(r.title) || g === 'other') console.log('DUMP ' + JSON.stringify({g, w: workOf(r.title), ...r}));
  try { for (const x of JSON.parse(fs.readFileSync(path.join(dataDir, 'interns.json'), 'utf8')).list) console.log('DUMPI ' + JSON.stringify(x)); } catch (e) { /* not written this time */ }
  if (other) for (const x of other.jobs) console.log('DUMPO ' + JSON.stringify(x));
}
const size = fs.statSync(path.join(dataDir, 'jobs.json')).size;
console.log(`OK ${today} ${info.mode}: ${packed.rows.length} jobs, ${packed.skills.length} skill tags, ${packed.cos.length} employers, ${(size / 1e6).toFixed(1)} MB`);

function learnToday(market, sites, prev) {
  const tagSkills = new Map(), ofTag = (t) => { let v = tagSkills.get(t); if (!v) tagSkills.set(t, v = skillsIn(t)); return v; };
  const plain = (t) => String(t).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9+#.]+/g, ' ').trim();
  const srcCats = new Map(((sites && sites.sources) || []).map((x) => [x.name, x.cats || []])), site = ((sites && sites.jobs) || []).filter((j) => j.sk);
  const rows = [
    ...[...market.values()].map((r) => ({id: r.uuid, r, title: r.title, v: [...new Set(r.skills.flatMap(ofTag))], tags: [...r.skills.map(plain), ...r.cats.map((c) => 'industry ' + c)], y: tracksOf(r.title, r.cats), s: 'm'})),
    ...site.map((j) => ({id: j.id, j, title: j.title, v: j.sk, y: tracksOf(j.title, [...(j.cats || []), ...(srcCats.get(j.co) || [])]), s: 'c'})),
  ];
  const got = learn(rows), extra = {}, checks = {}, tops = {}, need = {};
  for (const x of rows) { x.g = []; if (x.j) delete x.j.tk; }
  for (const k of TRACKS) for (const s of ['m', 'c']) for (const i of got[k][s].add) rows[i].g.push(k);
  for (const x of rows) if (x.g.length) { if (x.s === 'c') x.j.tk = x.g; else extra[x.id] = x.g; }
  // figures of the day for each track: ads, company-site jobs, median pay, and openings for a new graduate who needs a pass
  const day = {d: today}, t = dayNum(today), share = (list) => { const n = new Array(VKEY.length).fill(0); for (const x of list) for (const f of x.v) n[f]++; return n.map((c) => c / Math.max(1, list.length)); };
  const allM = share(rows.filter((x) => x.s === 'm')), allC = share(rows.filter((x) => x.s === 'c'));
  for (const k of TRACKS) {
    const mine = rows.filter((x) => x.y.includes(k) || x.g.includes(k)), m = mine.filter((x) => x.s === 'm').map((x) => x.r), mids = m.map((r) => (r.mn + r.mx) / 2).sort((a, b) => a - b);
    let g = 0;
    for (const r of m) if (!(r.flags & (F.LOCAL | F.NOSPONSOR)) && (r.mn + r.mx) / 2 >= 4000 && (r.exp == null || r.exp <= 1)) g += (r.flags & F.LOCALISH ? 0.5 : 1) / (1 + (r.apps || 0) / Math.max(7, t - r.posted));
    day[k] = [m.length, mine.filter((x) => x.s === 'c').length, Math.round(mids[mids.length >> 1] || 0), Math.round(g * 10) / 10];
    // the skills that set the track apart: how often its ads ask for them, against all ads (portal and company sites averaged)
    const sm = share(mine.filter((x) => x.s === 'm')), sc = share(mine.filter((x) => x.s === 'c'));
    tops[k] = VKEY.map((key, i) => [key, (sm[i] + sc[i]) / 2, (allM[i] + allC[i]) / 2]).filter(([, a, b]) => a >= 0.06 && a >= 1.5 * b).sort((a, b) => (b[1] - b[2]) - (a[1] - a[2])).slice(0, 14).map(([key, a, b]) => [key, Math.round(a * 100), Math.round(b * 100)]);
    // what the plan on the preparation page is ordered by: how many percent of the track's ads for people starting out (two years
    // asked for at most) name each skill. Moves slowly (a fifth of today, four fifths of before), so one odd day changes nothing
    const young = mine.filter((x) => { const y = x.s === 'm' ? x.r.exp : x.j.x; return y == null || y <= 2; }), ma = young.filter((x) => x.s === 'm'), ca = young.filter((x) => x.s === 'c');
    const a = share(ma), c2 = share(ca), wm = ma.length < 10 ? 0 : 1, wc = ca.length < 10 ? 0 : 1, old = prev && prev.need && prev.need[k] && prev.need[k].s;
    if (wm + wc) {
      const s = {};
      VKEY.forEach((key, i) => { const now = 100 * (a[i] * wm + c2[i] * wc) / (wm + wc), v = old ? 0.8 * (old[key] || 0) + 0.2 * now : now; if (v >= 1) s[key] = Math.round(v * 10) / 10; });
      need[k] = {n: ma.length + ca.length, s};
      console.log(`asked for ${k} (${ma.length} portal, ${ca.length} career-site ads for starters): ${Object.entries(s).sort((x, y) => y[1] - x[1]).slice(0, 40).map((x) => x.join(' ')).join(', ')}`);
    } else if (prev && prev.need && prev.need[k]) need[k] = prev.need[k];
    checks[k] = {m: {...got[k].m, add: got[k].m.add.length}, c: {...got[k].c, add: got[k].c.add.length}};
    console.log(`learned ${k}: portal ${JSON.stringify(checks[k].m)}, company sites ${JSON.stringify(checks[k].c)}; day ${JSON.stringify(day[k])}; skills ${tops[k].map((x) => x.join(' ')).join(', ')}`);
    if (process.env.SHOW_LEARNED) for (const s of ['m', 'c']) console.log(`  ${k} ${s}: ${got[k][s].add.slice(0, 60).map((i) => rows[i].title.slice(0, 64)).join(' | ')}`);
  }
  const hist = [...((prev && prev.hist) || []).filter((x) => x.d !== today), day].slice(-200);
  return {v: 2, date: today, checks, extra, tops, need, hist};
}
