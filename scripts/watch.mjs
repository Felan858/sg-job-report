// Weekly check of the official programme pages (run by .github/workflows/refresh.yml; writes data/watch.json).
//   SMU: reads the "How to Apply" part of each programme page and keeps a fingerprint of its text, the application
//        periods, the SMU Admissions Test cut-off and the documents it names. When the text changes, the date is kept
//        and the application-prep page shows the new text; the parsed periods replace the built-in ones.
//   Other universities: checks that each programme page still opens.
// The previous result is read from the live site (nothing is committed). It runs at most once every 6.5 days unless
// WATCH_FORCE=1, so the daily data job can call it every time.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {fnv, sgDate} from '../lib/mcf.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'data');
const PAGES_URL = (process.env.PAGES_URL || '').replace(/\/?$/, '/');
const HEADERS = {'User-Agent': 'Mozilla/5.0 (compatible; sg-job-report/1.0; +https://felan858.github.io/sg-job-report/)', Accept: 'text/html,application/xhtml+xml'};
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
// full names and short forms (Aug, Sept), as the pages use both
const MON = '\\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\b';
const mIdx = (s) => MONTHS.findIndex((m) => m.startsWith(String(s).toLowerCase().slice(0, 3))) + 1;
const lastDay = (m) => new Date(Date.UTC(2001, m, 0)).getUTCDate();

export function htmlText(html) {
  return String(html || '')
    .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(p|li|tr|td|th|div|h\d|section|ul|ol|table)>/gi, ' \n ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&lsquo;|&#8217;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;|&#8211;/g, '–').replace(/&mdash;|&#8212;/g, '—').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#?\w+;/g, ' ')
    .replace(/[ \t\r\f\v]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').trim();
}
// the "How to Apply" part of an SMU programme page
export function howToApply(html) {
  const s = String(html || '');
  let a = s.indexOf('id="how-to-apply"');
  if (a < 0) a = s.indexOf('id="admissions-tab"');
  if (a < 0) return '';
  const ends = ['id="faq-tab"', 'id="faqs"', 'id="section-', '<footer'].map((m) => s.indexOf(m, a + 20)).filter((x) => x > a);
  const b = ends.length ? Math.min(...ends) : a + 80000;
  return htmlText(s.slice(Math.max(0, s.lastIndexOf('<', a)), Math.min(b, a + 120000)));
}
// "August 1 September to 31 May" / "August Intake: 1 September – 31 May" / "August September to May each year"
// Application periods, one per intake month, as {intake, o: [month, day], c: [month, day]} (months 1-12). The SMU pages
// write them in several ways:
//   "August | 1 September to 31 May", "Aug Intake: 1 September – 31 May"           (days given)
//   "August 2027 | September 2026 to May 2027"                                     (months with years)
//   "January | February to October each year", "August 2027 | September to May each year"
//   "The online application for the August 2027 intake starts 1 September 2026 … Phase 3 - 1 Apr to 30 Jun 2027"
// Pages that give only deadlines (MBA rounds, "Now to 31 May") are left to the built-in dates.
export function parsePeriods(text) {
  const t = String(text || '').replace(/\s+/g, ' '), out = [], seen = new Set();
  const add = (p) => {
    if (!p.intake || !p.o[0] || !p.c[0] || p.o[1] < 1 || p.o[1] > 31 || p.c[1] < 1 || p.c[1] > 31 || seen.has(p.intake)) return;
    seen.add(p.intake); out.push(p);
  };
  const Y = '(?:\\s+\\d{4})?', TO = '\\s*(?:to|-|–|—|until)\\s*', HEAD = `${Y}(?:\\s+intake)?\\s*:?\\s*`;
  const re1 = new RegExp(`${MON}${HEAD}(\\d{1,2})\\s+${MON}${Y}${TO}(\\d{1,2})\\s+${MON}`, 'gi');
  const re3 = new RegExp(`${MON}\\s+(\\d{4})(?:\\s+intake)?\\s*:?\\s*${MON}\\s+(\\d{4})${TO}${MON}\\s+(\\d{4})`, 'gi');
  const re2 = new RegExp(`${MON}${HEAD}${MON}${TO}${MON}\\s+each\\s+year`, 'gi');
  const re4 = new RegExp(`for the ${MON}\\s+\\d{4}\\s+intake\\s+(?:starts|opens|begins)(?:\\s+on)?\\s+(\\d{1,2})\\s+${MON}`, 'gi');
  let m;
  while ((m = re1.exec(t))) add({intake: mIdx(m[1]), o: [mIdx(m[3]), +m[2]], c: [mIdx(m[5]), +m[4]]});
  while ((m = re3.exec(t))) {
    const [yi, yo, yc] = [+m[2], +m[4], +m[6]];
    if (yo <= yc && yc <= yi && yi - yo <= 2) add({intake: mIdx(m[1]), o: [mIdx(m[3]), 1], c: [mIdx(m[5]), lastDay(mIdx(m[5]))]});
  }
  while ((m = re2.exec(t))) add({intake: mIdx(m[1]), o: [mIdx(m[2]), 1], c: [mIdx(m[3]), lastDay(mIdx(m[3]))]});
  while ((m = re4.exec(t))) {
    const tail = t.slice(m.index + m[0].length, m.index + m[0].length + 600);
    const ph = [...tail.matchAll(new RegExp(`phase\\s*\\d+\\s*[-–:]\\s*\\d{1,2}\\s+${MON}${Y}${TO}(\\d{1,2})\\s+${MON}`, 'gi'))];
    if (ph.length) { const last = ph[ph.length - 1]; add({intake: mIdx(m[1]), o: [mIdx(m[3]), +m[2]], c: [mIdx(last[3]), +last[2]]}); }
  }
  return out;
}
export function parseFacts(text) {
  const t = String(text || '').replace(/\s+/g, ' '), f = {};
  const words = {one: 1, two: 2, three: 3};
  let m;
  if ((m = /cut[- ]?off is (?:an? )?overall score of (\d{2})/i.exec(t))) f.cut = +m[1];
  if ((m = /t-?score of (\d{2})\s*\/\s*80/i.exec(t))) f.tscore = +m[1];
  if ((m = /\b(\d|one|two|three)\s+personal statements?/i.exec(t))) f.ps = words[m[1].toLowerCase()] || +m[1];
  else if (/personal statement|statement of purpose/i.test(t)) f.ps = 1;
  if ((m = /\b(\d|one|two|three)\s+(?:references|referees|referee reports?|recommendation letters?|reference letters?)/i.exec(t))) f.refs = words[m[1].toLowerCase()] || +m[1];
  if ((m = /(\d{3})\s*(?:-|–|to)\s*(\d{3})\s*words/i.exec(t))) f.words = `${m[1]}–${m[2]}`;
  if ((m = /maximum of (\d) test attempts/i.exec(t))) f.attempts = +m[1];
  return f;
}

async function get(url, ms = 30000) {
  const ac = new AbortController(), timer = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, {headers: HEADERS, redirect: 'follow', signal: ac.signal});
    return {status: r.status, html: r.ok ? await r.text() : ''};
  } catch (e) {
    return {status: 0, html: '', err: e.name === 'AbortError' ? 'timeout' : e.message};
  } finally { clearTimeout(timer); }
}
async function pool(items, n, fn) {
  const out = new Array(items.length);
  let k = 0;
  await Promise.all(Array.from({length: n}, async () => { while (k < items.length) { const i = k++; out[i] = await fn(items[i], i); } }));
  return out;
}
async function readPrevious() {
  if (PAGES_URL.startsWith('http')) {
    try { const r = await fetch(PAGES_URL + 'data/watch.json', {headers: {'Cache-Control': 'no-cache'}}); if (r.ok) return await r.json(); } catch (e) { /* first run */ }
  }
  try { return JSON.parse(fs.readFileSync(path.join(dataDir, 'watch.json'), 'utf8')); } catch (e) { return null; }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const prev = await readPrevious();
  const write = (obj) => fs.writeFileSync(path.join(dataDir, 'watch.json'), JSON.stringify(obj));
  if (prev && prev.checked && process.env.WATCH_FORCE !== '1' && (Date.now() - Date.parse(prev.checked)) / 864e5 < 6.5) {
    write(prev);
    console.log(`official pages checked ${prev.checked.slice(0, 10)}; next check after a week`);
    process.exit(0);
  }
  const S = JSON.parse(fs.readFileSync(path.join(dataDir, 'static.json'), 'utf8'));
  const today = sgDate(), progs = {}, alive = {};
  const smu = S.programmes.filter((p) => p.id === 'smu-master-of-it-in-business-mitb' && p.url), others = [];   // the site covers the MITB only; put other programmes back here if it covers them again
  await pool(smu, 2, async (p) => {
    const r = await get(p.url, 45000), was = prev && prev.progs && prev.progs[p.id];
    const text = howToApply(r.html);
    if (!text) { progs[p.id] = {...(was || {}), status: r.status, err: r.err || 'no "How to Apply" part found', lastTry: today}; return; }
    const hash = fnv(text.replace(/\s+/g, ' '));
    progs[p.id] = {status: r.status, hash, first: (was && was.first) || today, changed: was && was.hash && was.hash !== hash ? today : (was && was.changed) || null,
      seen: today, periods: parsePeriods(text), facts: parseFacts(text), text: text.slice(0, 2500)};
  });
  await pool(others, 6, async (p) => { const r = await get(p.url, 25000); alive[p.id] = r.status || r.err || 0; });
  const ok = Object.values(progs).filter((x) => x.hash).length, changed = Object.entries(progs).filter(([, x]) => x.changed === today).map(([id]) => id);
  const dead = Object.entries(alive).filter(([, s]) => s === 404 || s === 410), blocked = Object.entries(alive).filter(([, s]) => [401, 403, 429].includes(s)).length;
  write({checked: new Date().toISOString(), progs, alive});
  console.log(`SMU pages read: ${ok}/${smu.length}; changed this week: ${changed.join(', ') || 'none'}; other programme pages gone (404/410): ${dead.length}/${others.length}${dead.length ? ' (' + dead.map(([id]) => id).join(', ') + ')' : ''}; turned the check away (401/403/429): ${blocked}`);
  for (const [id, x] of Object.entries(progs)) console.log(' ', id, x.status, x.periods ? JSON.stringify(x.periods) : x.err, JSON.stringify(x.facts || {}));
}
