// Opens the finished site in a real browser with the day's data, before it goes live, and uses it the way a reader would:
// loads the main page for a few made-up people, clicks every direction, opens the CV page (prep.html) and the mock test.
//   broken  -> a script error, an empty page, "undefined" or "NaN" in the text, a click that changes nothing:
//              the run stops and the version that is already online stays
//   odd     -> something breaks one of the site's own rules (a sales job or a technology giant in the list, a suggested direction with the fewest
//              openings...): written to the log as a warning
// Usage: node scripts/selfcheck.mjs _site      (needs playwright-core and Chrome; CHROME=/path/to/chrome)
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {chromium} from 'playwright-core';
import {salesTitle} from '../lib/sales.mjs';
import {groupOf} from '../lib/firms.mjs';

const ROOT = process.argv[2] || '_site';
const MIME = {'.html': 'text/html; charset=utf-8', '.json': 'application/json', '.mjs': 'text/javascript', '.js': 'text/javascript'};
const MITB = 'smu-master-of-it-in-business-mitb';
// made-up people, not real ones
const BASE = {v: 3, birth: '2004-06', rtw: 'pass', edu: 'bachelor', school: '', major: 'Finance', score: '3.4/4.0', scale: 'auto', tier: 'auto', engmed: true, ielts: 7,
  gmat: false, ownTest: true, exprel: 0, expother: 0, intern: 6, skills: ['Excel', 'Python'], langs: ['Mandarin'], kws: [], cats: [], cur: 'SGD', incCur: 'SGD',
  wstart: '2027-01', wyears: 3, inc: 4000, spend: 1500, sav: 0, job: 'Operations', plan: MITB};
const PEOPLE = [
  {who: 'finance graduate', lang: 'zh', w: 1280, show: true, p: {}},
  {who: 'finance graduate, permanent jobs only, phone', lang: 'zh', w: 390, quick: true, p: {perm: true}},
  {who: 'the same, wants data analysis', lang: 'zh', w: 390, quick: true, p: {perm: true}, ans: {goalBy: {itbiz: ['finsvc', 'indus']}}},
  {who: 'marketing graduate on a family pass, phone', lang: 'zh', w: 390, p: {rtw: 'ltvp', major: 'Marketing'}},
  {who: 'computing graduate; the browser still remembers a programme this site no longer covers', lang: 'en', w: 1280, tech: true, p: {major: 'Computer Science', plan: 'nus-master-of-computing-general-track', unis: ['NUS'], skills: ['Python', 'SQL']}},
  {who: 'citizen, economics, phone', lang: 'en', w: 390, quick: true, p: {rtw: 'citizen', major: 'Economics'}},
];
const DEV = /\b(?:back[- ]?end|front[- ]?end|full[- ]?stack|devops|software (?:engineer|developer)|(?:ios|android|mobile|java|rust) (?:engineer|developer))\b/i;
const DEV_NOT = /\b(?:data|analytics|ai|machine learning|ml|security|cyber\w*|quant\w*|test\w*|qa|support)\b/i;
const LOCAL = /\b(?:singaporeans? only|sc\/?pr only|singapore citizens? only|locals? only)\b/i;
const BAD_TEXT = /\bundefined\b|\bNaN\b|\[object |\bInfinity\b|\bnull\b/;

const broken = [], odd = [];
const bad = (m) => { broken.push(m); console.log('BROKEN', m); };
const warn = (m) => { odd.push(m); console.log('::warning::selfcheck: ' + m); };
const flat = (s) => String(s || '').replace(/\s*\n+\s*/g, ' | ').trim();

const server = http.createServer(async (q, s) => {
  try {
    const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^([/\\]|\.\.)+/, '') || 'index.html';
    const body = await readFile(join(ROOT, path));
    s.writeHead(200, {'content-type': MIME[extname(path)] || 'application/octet-stream'}); s.end(body);
  } catch { s.writeHead(404); s.end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox']});

// what is on the page now
const LOOK = () => {
  const T = (q) => { const e = document.querySelector(q); return e && !e.hidden ? e.innerText : ''; };
  const g = document.querySelector('#dirlist > details.dir');
  const rows = g ? [...g.querySelectorAll('table tbody tr')].filter((r) => r.querySelector('.jt')).map((r) => ({t: r.querySelector('.jt').textContent, co: (r.querySelector('.small.mute') || {textContent: ''}).textContent, tag: (r.querySelector('.tag') || {textContent: ''}).textContent, site: !r.closest('details.mk[data-mk]:not([data-mk=far])') && !!r.querySelector('a[data-open]')})) : [];
  return {head: T('#headline'), tiles: [...document.querySelectorAll('#tiles .tile')].map((x) => x.innerText), key: g ? g.dataset.key : '', sum: g ? g.querySelector('summary').innerText : '', rows,
    skills: T('#skills-lead'), picks: [...document.querySelectorAll('#dirpick .dp')].map((x) => ({k: x.dataset.dir, on: x.getAttribute('aria-pressed') === 'true', t: x.innerText})),
    text: document.body.innerText, wide: document.documentElement.scrollWidth - innerWidth, tk: (JSON.parse(localStorage.getItem('sg-report-ctx') || '{}') || {}).tk || null,
    banks: g ? [...g.querySelectorAll('h3.sub')].filter((h) => /every year|每年/.test(h.innerText)).length : 0, chips: g ? [...g.querySelectorAll('[data-grp]')].map((x) => x.dataset.grp) : [], pass: g ? g.querySelectorAll('[data-mk=banks] tr').length : 0,
    links: [...document.querySelectorAll('#dirlist a[href]')].map((a) => a.getAttribute('href')).filter((h) => !/^(https?:\/\/|#)/.test(h)).slice(0, 5)};
};
const badText = (where, text) => { const m = BAD_TEXT.exec(text); if (m) bad(`${where}: "${flat(text.slice(Math.max(0, m.index - 60), m.index + 40))}"`); };

// the page with the CV: it has to be complete, change when asked, stay on one page, and every part below it has to open
async function cvPage(page, where, show) {
  await page.goto(base + 'prep.html'); await page.waitForTimeout(1200);
  const look = () => page.evaluate(() => { const c = document.getElementById('cvpaper'); return {h: (document.querySelector('h1') || {innerText: ''}).innerText, cv: c ? c.innerText : '', n: c ? c.querySelectorAll('li').length : 0, todo: c ? c.querySelectorAll('.todo').length : 0, parts: [...document.querySelectorAll('.part')].map((x) => x.id), live: typeof LEARN !== 'undefined' && !!(LEARN && LEARN.need), text: document.body.innerText, wide: document.documentElement.scrollWidth - innerWidth}; });
  const press = (q) => page.evaluate((x) => { const e = document.querySelector(x); if (e) e.click(); return !!e; }, q);
  const t = await look();
  if (!t.h || t.n < 8 || t.parts.length < 3) bad(`${where}: the CV or the parts below it are missing (${t.n} lines, ${t.parts.length} parts)`);
  badText(where, t.text); if (t.wide > 1) bad(`${where}: ${t.wide}px wider than the screen`);
  if (!t.live) warn(`${where}: the order of the skills does not use the day's adverts`);
  // a request in plain words, and back
  await page.fill('#cvreq', 'shorter'); await press('#cvask button'); const short = await look();
  if (short.cv === t.cv) bad(`${where}: asking for a shorter CV changes nothing`);
  if (!await press('[data-cv=undo]') || (await look()).cv !== t.cv) bad(`${where}: undo does not bring the CV back`);
  await press('[data-cv=focus]'); const foc = await look(); if (foc.cv === t.cv) warn(`${where}: the first focus changes nothing`); badText(`${where}, focus`, foc.text); await press('[data-cv=focus]');
  for (const u of ['school', 'job', 'intern']) { await press(`[data-cv=use][data-v=${u}]`); const x = await look(); badText(`${where}, ${u}`, x.text); if (x.n < 8) bad(`${where}, ${u}: the CV is nearly empty`); const pages = ((await page.pdf({preferCSSPageSize: true})).toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length; if (pages !== 1) warn(`${where}, ${u}: the CV prints on ${pages} pages`); }
  // only what is true today
  await press('[data-cv=view][data-v=now]'); const now = await look(); if (now.todo || /\[/.test(now.cv)) bad(`${where}: the version for today shows things that are not true yet`); await press('[data-cv=view][data-v=full]');
  for (const id of t.parts) {
    const x = await page.evaluate(async (q) => { const e = document.getElementById(q); e.open = true; await new Promise((r) => setTimeout(r, 80)); e.querySelectorAll('details').forEach((y) => { y.open = true; }); return {text: e.innerText, wide: document.documentElement.scrollWidth - innerWidth, ps: (document.getElementById('ps1out') || {innerText: ''}).innerText}; }, id);
    if (x.text.length < 200) bad(`${where}: ${id} is empty`); badText(`${where}, ${id}`, x.text); if (x.wide > 1) bad(`${where}, ${id}: ${x.wide}px wider than the screen`);
    if (id === 's-docs' && x.ps) { const w = x.ps.split(/\s+/).length; if (w < 250 || w > 1100) warn(`${where}: the first statement has ${w} words`); }
  }
  // more time a week has to move the dates, and the next weeks have to be filled
  if (t.parts.includes('s-prep')) {
    const plan = () => page.evaluate(() => ({all: (document.getElementById('b-prep') || {innerText: ''}).innerText, weeks: document.querySelectorAll('#b-prep .wk > li').length}));
    await page.evaluate(async () => { const e = document.getElementById('s-prep'); e.open = false; await new Promise((r) => setTimeout(r, 40)); e.open = true; await new Promise((r) => setTimeout(r, 80)); });
    await press('[data-cv=pace][data-v="2.5"]'); const slow = await plan(); await press('[data-cv=pace][data-v="17"]'); const fast = await plan();
    if (slow.all === fast.all) bad(`${where}: more time a week does not move the dates`); if (!slow.weeks || !fast.weeks) warn(`${where}: nothing to do in the next four weeks`); badText(`${where}, four weeks`, fast.all);
    await press('[data-cv=pace][data-v="2.5"]');
  }
  if (show) console.log(`   ${where}: ${flat(t.cv).slice(0, 220)}`);
  return t.h + '|' + t.cv;
}

async function person({who, lang, w, show, tech, quick, p, ans}) {
  const ctx = await browser.newContext({viewport: {width: w, height: 900}, serviceWorkers: 'block'});
  // only the site itself: the result depends on the day's data, and no other site is contacted
  await ctx.route((u) => !u.href.startsWith(base), (r) => r.abort());
  await ctx.addInitScript(([prof, l, an]) => { if (!localStorage.getItem('sg-report-profile')) { localStorage.setItem('sg-report-profile', prof); localStorage.setItem('sg-lang', l); if (an) localStorage.setItem('sg-answers', an); } }, [JSON.stringify({...BASE, ...p}), lang, ans ? JSON.stringify(ans) : '']);
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await page.goto(base + 'index.html');
  await page.waitForFunction(() => document.querySelector('#dirlist > details.dir') && (document.getElementById('headline').innerText || '').length > 4, null, {timeout: 30000}).catch(() => bad(`${who}: the main page stays empty`));
  await page.waitForTimeout(1500);
  const a = await page.evaluate(LOOK);
  badText(`${who}, main page`, a.text);
  if (a.wide > 1) bad(`${who}: the main page is ${a.wide}px wider than the screen`);
  if (a.links.length) bad(`${who}: links that lead nowhere: ${a.links.join(' ')}`);
  if (!a.tiles.length) bad(`${who}: no figures under the headline`);
  console.log(`\n== ${who}: ${flat(a.head)}`);
  a.picks.forEach((x) => console.log('   ' + (x.on ? '* ' : '  ') + flat(x.t)));

  if (a.picks.length !== 5) bad(`${who}: ${a.picks.length} tracks to pick from instead of 5`);
  // the parts that are folded away: work pass, money, programme, sources
  const folds = await page.evaluate(() => [...document.querySelectorAll('#rep > details')].map((e) => { e.open = true; const t = {id: e.id, text: e.innerText, wide: document.documentElement.scrollWidth - innerWidth}; e.open = false; return t; }));
  if (folds.length < 4) bad(`${who}: ${folds.length} folded parts instead of 4`);
  for (const f of folds) { if (f.text.length < 120) bad(`${who}: ${f.id} is empty`); badText(`${who}, ${f.id}`, f.text); if (f.wide > 1) bad(`${who}, ${f.id}: ${f.wide}px wider than the screen`); }

  // every direction: the page has to follow the click
  const dirs = a.picks.filter((x) => x.k), seen = [];
  for (const d of dirs) {
    await page.evaluate((k) => document.querySelector(`#dirpick [data-dir="${k}"]`).click(), d.k);
    await page.waitForTimeout(500);
    const b = await page.evaluate(LOOK), on = b.picks.find((x) => x.on);
    if (!on || on.k !== d.k) bad(`${who}: clicking "${flat(d.t).slice(0, 40)}" does not select it`);
    if (d.k !== 'all' && b.key !== d.k) bad(`${who}: after picking ${d.k} the job list still shows ${b.key || 'nothing'}`);
    badText(`${who}, ${d.k}`, b.text);
    if (b.wide > 1) bad(`${who}, ${d.k}: ${b.wide}px wider than the screen`);
    const flagged = b.rows.filter((r) => salesTitle(r.t, r.co)); if (flagged.length) warn(`${who}, ${d.k}: sales jobs in the list: ${flagged.map((r) => r.t).slice(0, 3).join('; ')}`);
    const big = b.rows.filter((r) => r.site && groupOf(r.co.split(' · ')[0]) === 'big'); if (big.length) warn(`${who}, ${d.k}: large technology or consulting firms in the list: ${big.map((r) => r.co).slice(0, 3).join('; ')}`);
    if (!b.banks || b.pass < 5) bad(`${who}, ${d.k}: the table with the banks' yearly internships is missing`);
    if (p.rtw !== 'citizen') { const loc = b.rows.filter((r) => LOCAL.test(r.t)); if (loc.length) warn(`${who}, ${d.k}: locals-only jobs in the list: ${loc.map((r) => r.t).slice(0, 3).join('; ')}`); }
    if (!tech) { const dev = b.rows.filter((r) => DEV.test(r.t) && !DEV_NOT.test(r.t)); if (dev.length) warn(`${who}, ${d.k}: software jobs shown to someone without a programming background: ${dev.map((r) => r.t).slice(0, 3).join('; ')}`); }
    seen.push(JSON.stringify([b.head, b.tiles, b.sum, b.rows.map((r) => r.t)]));
    if (show) {
      console.log(`   -- ${flat(b.head)}`); console.log('      ' + b.tiles.map(flat).join(' ; ')); console.log('      ' + flat(b.sum));
      b.rows.filter((r) => r.site).slice(0, 16).forEach((r) => console.log(`      ${flat(r.tag)} · ${r.t} · ${flat(r.co)}`));
      console.log('      market: ' + b.rows.filter((r) => !r.site).slice(0, 12).map((r) => r.t.slice(0, 60)).join(' ; '));
    }
  }
  // the buttons above the list: each kind of employer shows its own jobs, "all" brings everything back
  {
    await page.evaluate(() => document.querySelector('#dirpick [data-dir="t:fta"]').click()); await page.waitForTimeout(500);
    const all = await page.evaluate(LOOK), names = (x) => x.rows.filter((r) => r.site).map((r) => r.t + r.co).join('|');
    if (!all.rows.some((r) => r.site)) warn(`${who}: no internship and no job at banks and small firms today`);
    for (const g of all.chips.filter(Boolean).slice(0, 2)) {
      await page.evaluate((k) => document.querySelector(`#dirlist [data-grp="${k}"]`).click(), g); await page.waitForTimeout(150);
      const one = await page.evaluate(LOOK); if (names(one) === names(all) && all.chips.length > 2) bad(`${who}: the button for ${g} does not change the list`);
      await page.evaluate(() => document.querySelector('#dirlist [data-grp=""]').click()); await page.waitForTimeout(150);
    }
    if (names(await page.evaluate(LOOK)) !== names(all)) bad(`${who}: "all" does not bring the whole list back`);
  }
  if (dirs.length > 1 && new Set(seen).size < dirs.length) bad(`${who}: ${dirs.length} directions but only ${new Set(seen).size} different pages`);
  // first suggestion: the chance of staying comes first, so it can't be the direction with the fewest realistic openings
  if (a.tk && dirs.length === 5) {
    const real = Object.fromEntries(Object.entries(a.tk).map(([k, v]) => ['t:' + k, v[3] || 0])), first = dirs[0].k, vals = Object.values(real);
    console.log('   realistic openings', JSON.stringify(real));
    if (Math.max(...vals) > 0 && real[first] === Math.min(...vals) && vals.filter((v) => v === real[first]).length < vals.length) warn(`${who}: the suggested direction ${first} has the fewest realistic openings`);
  }

  // the CV page follows the direction
  if (!quick) {
    const seenCv = new Set();
    for (const d of dirs) {
      await page.goto(base + 'index.html?d=' + d.k); await page.waitForTimeout(1200);
      seenCv.add(await cvPage(page, `CV page, ${d.k}`, show));
    }
    if (seenCv.size < dirs.length) bad(`CV page: ${seenCv.size} of ${dirs.length} directions follow the main page`);
    // a link from a course page marks what has been learnt: those lines turn black, and the address keeps nothing
    await page.goto(base + 'prep.html?t=fta'); await page.waitForTimeout(900); const purple = () => page.evaluate(() => document.querySelectorAll('#cvpaper .todo').length), n0 = await purple();
    await page.goto(base + 'prep.html?t=fta&from=course#done=aml:2027-01-31,recon:2027-02-28'); await page.waitForTimeout(900);
    if (await purple() >= n0) bad(`${who}: what a course link marks as learnt stays purple`); if (await page.evaluate(() => location.hash)) bad(`${who}: the course link stays in the address`);
    await page.goto(base + 'test.html'); await page.waitForTimeout(800);
    const t = await page.evaluate(() => ({n: document.querySelectorAll('button').length, text: document.body.innerText}));
    if (!t.n || t.text.length < 300) bad('mock test: the page is empty'); badText('mock test', t.text);
  }
  if (errs.length) bad(`${who}: script errors: ${[...new Set(errs)].slice(0, 3).join(' / ')}`);
  await ctx.close();
}

for (let go = 1; go <= 2; go++) {
  broken.length = 0;
  for (const x of PEOPLE) { try { await person(x); } catch (e) { bad(`${x.who}: ${String(e.message || e).split('\n')[0]}`); } }
  if (!broken.length) break;
  if (go === 1) console.log('\nsomething is broken; checking once more');
}
await browser.close(); server.close();
console.log(`\nselfcheck: ${PEOPLE.length} people, ${broken.length} broken, ${odd.length} odd`);
if (broken.length) { console.log('::error::the new version is not published; the one online stays. ' + broken.slice(0, 5).join(' ; ')); process.exit(1); }
