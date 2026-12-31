// Refresh data/jobs.json, data/market.json and data/fx.json.
// Run by .github/workflows/refresh.yml every hour (a full scan once a day, otherwise only new postings);
// also runs locally: `node scripts/refresh.mjs` (add FULL=1 to force a full scan).
//
// The previous data is read from the published site (PAGES_URL) or, when run locally, from data/.
// If MyCareersFuture cannot be read, the previous data is written back unchanged so the site keeps working.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {groupOf, isPublic, placeOf, workOf, strictWork} from '../lib/firms.mjs';
import {F, scan, merge, pack, unpack, marketStats, appendHistory, sgDate, dayNum, scanInterns} from '../lib/mcf.mjs';
import {fetchBoards, fetchAdzuna} from '../lib/boards.mjs';
import {salesOut, salesTitle} from '../lib/sales.mjs';
import {dupesOut} from '../lib/dedupe.mjs';
import {VKEY, skillsIn} from '../lib/skills.mjs';
import {FTA_KINDS, exam, learnMore, noIntern, train} from '../lib/work.mjs';
import {DUTIES} from '../lib/duties.mjs';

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

const today = sgDate(), isFta = (w) => FTA_KINDS.includes(w);
const [prevJobs, prevMarket, prevFx, prevOther, prevLearn, prevInterns, learned] = await Promise.all(['jobs.json', 'market.json', 'fx.json', 'other.json', 'learn.json', 'interns.json', 'work-new.json'].map(readPrevious));

// the classifier that says what kind of work an advert is about (lib/work.mjs): trained now, from the hand-labelled adverts and, when they
// helped in the last exam, from the adverts it learned from on earlier days
const LABELS = JSON.parse(fs.readFileSync(path.join(root, 'lib', 'work-ads.json'), 'utf8')), extra = learned && learned.v === 1 && learned.used && learned.read === LABELS.read ? learned.rows : [];
const t0 = Date.now(), model = train([...LABELS.rows, ...extra]);
console.log(`classifier trained on ${LABELS.rows.length} labelled adverts${extra.length ? ` and ${extra.length} learned since` : ''} in ${((Date.now() - t0) / 1000).toFixed(1)} s`);

// internships on the same career sites (no extra requests) -> data/interns.json: which are open for someone who studies FTA, what they
// ask for, and in which month they were posted, so the page learns over the year when these internships come out
let boardInterns = null;
// The kinds of work of an internship: what the classifier read in the advert. Internships are few, so a plain title at a financial
// employer ("Compliance Intern") counts even when the advert is too short for the classifier to be sure.
const plainWords = (s) => String(s).toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ');
const EMPTY = new Set('intern interns internship internships program programme graduate summer spring winter off cycle offcycle long asia apac singapore non investment the of for and year month months jan feb mar apr may jun jul aug sep oct nov dec january june july december to'.split(' '));
function internKinds(j) {
  const out = new Set((j.wk || []).map(([k]) => k)), t = noIntern(j.title), w = workOf(t);
  if (['kyc', 'ops', 'risk'].includes(w) && (j.fin || strictWork(t))) out.add(w);
  // a bank's general internship programme: nothing in the title but the year, the season and the bank's own name
  const own = new Set(plainWords(j.co));
  if (!out.size && (['bank', 'branch'].includes(j.g) || /^gic\b|temasek/i.test(j.co)) && /intern/i.test(j.title) && plainWords(j.title).every((x) => EMPTY.has(x) || own.has(x)) && !/\(investment\)/i.test(j.title)) out.add('any');
  return [...out];
}
// internships on the government portal (the same feed as the jobs)
let portalCount = null;
async function portalInterns() {
  const got = await scanInterns({headers, model}).catch((e) => { console.log('internships on the portal not read:', e.message); return null; });
  if (!got) return null;
  const clean = got.list.filter((j) => !(j.flags & F.SALES) && !salesTitle(j.title, j.co) && !j.mature);
  const rows = clean.map((j) => ({...j, g: placeOf(j.co, (j.ci || [])[0], j.title)})).filter((j) => j.g !== 'big' && (!(j.flags & F.AGENCY) || isPublic(j.co)));
  portalCount = {all: got.list.length, pt: clean.filter((j) => j.pt).length};
  console.log(`internships on the portal: ${got.list.length} of ${got.total}; part-time possible (sales left out): ${portalCount.pt}; at banks, payment firms, funds and corporate services: ${rows.filter((j) => j.g).length}`);
  return rows.map((j) => ({id: j.id, title: j.title, co: j.co, url: j.url, posted: Date.parse(j.posted) || null, cats: j.cats, fin: !!j.g && j.g !== 'other', fl: j.flags, lg: j.langs, wk: j.wk, sv: j.sv || [], g: j.g || 'other', gov: isPublic(j.co) || /^84/.test((j.ci || [])[0] || ''), mo: j.mo, pt: j.pt, cr: j.cr, pay: j.pay, web: (j.ci || [])[2] || '', staff: (j.ci || [])[1] || 0}));
}
function internsToday(list, prev) {
  const seen = new Set((prev && prev.seen) || []), months = structuredClone((prev && prev.months) || {});
  const rows = list.map((j) => { const g = j.g || groupOf(j.co) || 'other', w = internKinds({...j, g}); return {t: j.title, co: j.co, u: j.url, p: j.posted ? sgDate(new Date(j.posted)) : '', w, k: w.includes('any') || w.some(isFta) ? ['fta'] : [], sk: (j.sv || (j.sk || []).map((i) => VKEY[i])).slice(0, 24), fl: j.fl || 0, id: j.id, g, ...(j.gov ? {gv: 1} : {}), ...(j.mo ? {mo: j.mo} : {}), ...(j.pt ? {pt: 1} : {}), ...(j.cr ? {cr: 1} : {}), ...(j.pay ? {pay: j.pay} : {}), ...((j.lg || []).length ? {lg: j.lg} : {}), ...(j.web ? {w3: j.web} : {}), ...(j.staff ? {st: j.staff} : {})}; }).filter((r) => r.g !== 'big' && r.k.length);
  for (const r of rows) if (!seen.has(r.id)) { seen.add(r.id); const m = (r.p || today).slice(0, 7); months[m] = months[m] || {n: 0}; months[m].n++; for (const k of r.k) months[m][k] = (months[m][k] || 0) + 1; }
  const n = {fta: rows.length};
  console.log(`internships open: ${rows.length}`);
  if (process.env.SHOW_LEARNED) for (const r of rows) console.log(`  ${r.w.join('+')} | ${r.t.slice(0, 80)} | ${r.co} | ${r.g}${r.pt ? ' part-time' : ''}`);
  return {v: 2, date: today, n, all: portalCount ? portalCount.all : (prev && prev.all) || 0, pt: portalCount ? portalCount.pt : (prev && prev.pt) || 0, list: rows.map(({id, ...r}) => r).slice(0, 400), months, seen: [...seen].slice(-3000)};
}

// employers' own career sites (public job-board feeds) and, when a key is set, Adzuna -> data/other.json
async function refreshOther(prev) {
  try {
    const b = await fetchBoards({text: true, model});
    if (b.sources.filter((x) => x.n >= 0).length > b.sources.length / 2) boardInterns = b.interns;   // most sites answered
    // an advert that could not be read this time keeps what was read from it before
    const seen = new Map(((prev && prev.jobs) || []).filter((j) => 'fl' in j).map((j) => [j.id, j]));
    for (const j of b.jobs) if (!('fl' in j) && seen.has(j.id)) { const o = seen.get(j.id); j.x = o.x; j.fl = o.fl; j.lg = o.lg; j.sk = o.sk; j.wk = o.wk; if (o.du) j.du = o.du; }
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
const wantFull = process.env.FULL === '1' || !prevJobs || prevJobs.v !== 6 || described < 0.5 || !lastFull || (Date.now() - lastFull) / 3600e3 > FULL_EVERY_HOURS;

let last = '';
const onStep = (s) => { if (s !== last) { last = s; console.log(s); } };
let jobs, catNames, info, fresh = null;
try {
  const res = await scan({headers, incremental: !wantFull, since: prevJobs && prevJobs.updated, onStep, model, newer: dayNum(LABELS.read)});
  console.log('scan', res.mode, JSON.stringify(res.stats));
  if (res.mode === 'full') {
    if (res.jobs.size < MIN_JOBS) throw new Error(`only ${res.jobs.size} jobs came back (minimum ${MIN_JOBS})`);
    jobs = res.jobs; fresh = res.day;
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
  if (learned) write('work-new.json', learned);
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
// the figures of the day for FTA work, and the classifier's exam. After a full scan it also learns from the new adverts
try { write('learn.json', learnToday(clean, other, prevLearn)); } catch (e) { console.log('learning step failed, keeping the previous one:', e.message); if (prevLearn) write('learn.json', prevLearn); }
if (other) write('other.json', other);
const portal = await portalInterns();
try { if (boardInterns && portal) write('interns.json', internsToday([...boardInterns, ...portal], prevInterns)); else if (prevInterns) write('interns.json', prevInterns); } catch (e) { console.log('internships: keeping the previous list:', e.message); if (prevInterns) write('interns.json', prevInterns); }
// how many of the day's adverts are at the kinds of employers the page lists
if (process.env.SHOW_LEARNED) {
  const list = [...clean.values()].map((r) => ({r, g: placeOf(r.co, (r.ci || [])[0], r.title)})).filter((x) => x.g && x.g !== 'big');
  const by = {}; for (const x of list) by[x.g] = (by[x.g] || 0) + 1;
  console.log(`employers described: ${[...clean.values()].filter((r) => r.ci).length} of ${clean.size} ads; at the kinds of employers listed: ${list.length} ${JSON.stringify(by)}`);
}
const size = fs.statSync(path.join(dataDir, 'jobs.json')).size;
console.log(`OK ${today} ${info.mode}: ${packed.rows.length} jobs, ${packed.skills.length} skill tags, ${packed.cos.length} employers, ${(size / 1e6).toFixed(1)} MB`);

function learnToday(market, sites, prev) {
  // the exam and, after a full scan, tomorrow's lesson
  let test = prev && prev.v === 3 && prev.read === LABELS.read ? prev.exam : null, more = learned;
  if (fresh || !test) {
    const base = exam(LABELS.rows), got = fresh ? learnMore(LABELS.rows, fresh, extra, base) : null;
    test = extra.length ? (learned.exam || base) : base;
    if (got) { more = {v: 1, read: LABELS.read, date: today, used: got.used, exam: got.exam, rows: got.rows}; console.log(`learned from ${got.rows.length} new adverts of ${fresh.length} read: exam ${JSON.stringify(got.exam)}, ${got.used ? 'used from the next run on' : 'not better, not used'}`); }
    console.log(`classifier exam without them: ${JSON.stringify(base)}`);
  }
  if (more) write('work-new.json', more);
  const site = ((sites && sites.jobs) || []).filter((j) => j.sk), tagSkills = new Map(), ofTag = (t) => { let v = tagSkills.get(t); if (!v) tagSkills.set(t, v = skillsIn(t).map((i) => VKEY[i])); return v; };
  const isDuty = (k) => k.startsWith('d:');   // kept next to the skills an advert asks for; the bare 'd:' says it was read for them
  const rows = [...[...market.values()].map((r) => ({r, s: 'm', wk: r.wk || [], x: r.exp, v: r.sv ? r.sv.filter((k) => !isDuty(k)) : [...new Set(r.skills.flatMap(ofTag))], du: r.sv && r.sv.includes('d:') ? r.sv.filter(isDuty) : null})), ...site.map((j) => ({j, s: 'c', wk: j.wk || [], x: j.x, v: j.sk.map((i) => VKEY[i]), du: j.du || null}))];
  const day = {d: today}, t = dayNum(today), tops = {}, need = {}, kinds = {}, share = (list) => { const n = {}; for (const x of list) for (const k of x.v) n[k] = (n[k] || 0) + 1; for (const k in n) n[k] /= list.length; return n; };
  const all = share(rows.filter((x) => x.s === 'm'));
  // the skills FTA adverts ask for, and those of each kind of work: how many percent of the adverts for people starting out (two years
  // asked for at most) name each. Moves slowly (a fifth of today, four fifths of before), so one odd day changes nothing
  const before = (prev && prev.v === 3 && prev.need) || {}, needOf = (d, list) => {
    const young = list.filter((x) => x.x == null || x.x <= 2), now = share(young), old = before[d] && before[d].s, s = {};
    if (young.length < 10) return before[d] || {n: 0, s: {}};
    for (const key of VKEY) { const v = old ? 0.8 * (old[key] || 0) + 20 * (now[key] || 0) : 100 * (now[key] || 0); if (v >= 1) s[key] = Math.round(v * 10) / 10; }
    return {n: young.length, s};
  };
  // what people do in each kind of work: how many percent of the same adverts name each duty (lib/duties.mjs). Smoothed like the skills
  const did = (prev && prev.v === 3 && prev.does) || {}, does = {}, doesOf = (k, list) => {
    const l = list.filter((x) => x.du && (x.x == null || x.x <= 2)), old = did[k] && did[k].s; if (l.length < 10) return did[k] || null;
    return {n: l.length, s: Object.fromEntries(DUTIES[k].map(([key]) => { const now = 100 * l.filter((x) => x.du.includes('d:' + key)).length / l.length, was = old && old[key]; return [key, Math.round(10 * (was == null ? now : 0.8 * was + 0.2 * now)) / 10]; }))};
  };
  for (const k of FTA_KINDS) { const l = rows.filter((x) => x.wk.some(([w]) => w === k)), a = doesOf(k, l); kinds[k] = [l.filter((x) => x.s === 'm').length, l.filter((x) => x.s === 'c').length]; need[k] = needOf(k, l); if (a) does[k] = a; }
  const mine = rows.filter((x) => x.wk.some(([w]) => isFta(w))), m = mine.filter((x) => x.s === 'm').map((x) => x.r), mids = m.map((r) => (r.mn + r.mx) / 2).sort((a, b) => a - b);
  let g = 0;
  for (const r of m) if (!(r.flags & (F.LOCAL | F.NOSPONSOR)) && (r.mn + r.mx) / 2 >= 4000 && (r.exp == null || r.exp <= 1)) g += (r.flags & F.LOCALISH ? 0.5 : 1) / (1 + (r.apps || 0) / Math.max(7, t - r.posted));
  day.fta = [m.length, mine.length - m.length, Math.round(mids[mids.length >> 1] || 0), Math.round(g * 10) / 10];
  // the skills that set FTA work apart from all other adverts
  tops.fta = Object.entries(share(mine)).map(([key, a]) => [key, a, all[key] || 0]).filter(([, a, b]) => a >= 0.06 && a >= 1.5 * b).sort((a, b) => (b[1] - b[2]) - (a[1] - a[2])).slice(0, 14).map(([key, a, b]) => [key, Math.round(a * 100), Math.round(b * 100)]);
  need.fta = needOf('fta', mine);
  for (const k in does) console.log(`${k}: duties named (${does[k].n} ads for starters): ${Object.entries(does[k].s).map((x) => x.join(' ')).join(', ')}`);
  for (const d of ['fta', ...FTA_KINDS]) console.log(`${d}: ${JSON.stringify(d === 'fta' ? day.fta : kinds[d])}; asked for (${need[d].n} ads for starters): ${Object.entries(need[d].s).sort((x, y) => y[1] - x[1]).slice(0, 25).map((x) => x.join(' ')).join(', ')}`);
  if (process.env.SHOW_LEARNED) for (const x of mine) console.log(`  ${x.wk.map((w) => w.join(' ')).join(', ')} | ${(x.r || x.j).title.slice(0, 80)} | ${(x.r || x.j).co}`);
  const hist = [...((prev && prev.v === 3 && prev.hist) || []).filter((x) => x.d !== today), day].slice(-200);
  return {v: 3, date: today, read: LABELS.read, n: LABELS.rows.length, more: extra.length, exam: test, kinds, tops, need, does, hist};
}
