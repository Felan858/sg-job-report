// Opens the finished site in a real browser with the day's data, before it goes live, and uses it the way a reader would:
// loads the main page for a few made-up people, clicks through it, opens the CV page (prep.html) and the mock test.
//   broken  -> a script error, an empty page, "undefined" or "NaN" in the text, a click that changes nothing:
//              the run stops and the version that is already online stays
//   odd     -> something breaks one of the site's own rules (a sales job or a technology giant in the list, a job of another trade...):
//              written to the log as a warning
// Usage: node scripts/selfcheck.mjs _site      (needs playwright-core and Chrome; CHROME=/path/to/chrome)
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {chromium} from 'playwright-core';
import {salesTitle} from '../lib/sales.mjs';
import {groupOf} from '../lib/firms.mjs';
import {COURSES, PLAN} from '../lib/mitb.mjs';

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
  {who: 'the same, had picked another track before', lang: 'zh', w: 390, quick: true, p: {perm: true, dirBy: {[MITB]: 't:dsa'}}, ans: {trackBy: {[MITB]: 'dsa'}}},
  {who: 'works in Hong Kong, the other start month, chose a track this site no longer covers', lang: 'zh', w: 1280, quick: true, p: {wyears: 2.5, incCur: 'HKD', inc: 20000, spend: 8000}, ans: {trackBy: {[MITB]: 'cyb'}, goalBy: {itbiz: ['cyber']}}},
  {who: 'marketing graduate on a family pass, phone', lang: 'zh', w: 390, p: {rtw: 'ltvp', major: 'Marketing'}},
  {who: 'computing graduate; the browser still remembers a programme this site no longer covers', lang: 'en', w: 1280, p: {major: 'Computer Science', plan: 'nus-master-of-computing-general-track', unis: ['NUS'], skills: ['Python', 'SQL']}},
  {who: 'citizen, economics, phone', lang: 'en', w: 390, quick: true, p: {rtw: 'citizen', major: 'Economics'}},
];
const DEV = /\b(?:back[- ]?end|front[- ]?end|full[- ]?stack|devops|software (?:engineer|developer)|(?:ios|android|mobile|java|rust) (?:engineer|developer))\b/i;
const DEV_NOT = /\b(?:data|analytics|ai|machine learning|ml|security|cyber\w*|quant\w*|test\w*|qa|support)\b/i;
const LOCAL = /\b(?:singaporeans? only|sc\/?pr only|singapore citizens? only|locals? only)\b/i;
// other trades: what a wrong reading of an advert would let in
const OTHER_TRADE = /\b(?:chef|cook|nurse|driver|cleaner|waiter|waitress|barista|teacher|tutor|warehouse|storekeeper|electrician|plumber|beautician|receptionist|recruit\w*|property agent)\b/i;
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

// the parts of the main page
const PARTS = ['s-work', 's-courses', 's-money', 's-plan', 's-intern', 's-jobs', 's-apply'];
// what is on the page now
const LOOK = (parts) => {
  const T = (q) => { const e = document.querySelector(q); return e && !e.hidden ? e.innerText : ''; }, first = (e, q) => { const x = e.querySelector(q); return x ? x.textContent : ''; };
  const rowsOf = (q) => [...document.querySelectorAll(q + ' table.stack tbody tr')].filter((r) => r.querySelector('.jt')).map((r) => ({t: first(r, '.jt'), co: first(r, '.small.mute'), tag: first(r, '.tag'), fold: (r.closest('details.mk[data-mk]') || {dataset: {}}).dataset.mk || '', links: r.querySelectorAll('a[href]').length}));
  return {head: T('#headline'), lede: T('#lede'), nums: (T('#headline').match(/\d[\d,]*/g) || []), cells: [...document.querySelectorAll('#dirpick .glance dd')].map((x) => x.innerText.trim()),
    parts: Object.fromEntries(parts.map((id) => [id, T('#' + id)])), steps: document.querySelectorAll('#planbody > ol > li').length, courses: document.querySelectorAll('#coursebody .cc li > b').length, banks: document.querySelectorAll('#internbody table.stack tbody tr').length,
    interns: rowsOf('#internbody'), jobs: rowsOf('#dirlist'), chips: [...document.querySelectorAll('#dirlist [data-grp]')].map((x) => x.dataset.grp),
    text: document.body.innerText, wide: document.documentElement.scrollWidth - innerWidth,
    links: [...document.querySelectorAll('#rep a[href]')].map((a) => a.getAttribute('href')).filter((h) => !/^(https?:\/\/|mailto:)/.test(h)).filter((h) => (h[0] === '#' ? !document.getElementById(h.slice(1)) : !/^(prep|test)\.html(\?|#|$)/.test(h))).slice(0, 5)};
};
const badText = (where, text) => { const m = BAD_TEXT.exec(text); if (m) bad(`${where}: "${flat(text.slice(Math.max(0, m.index - 60), m.index + 40))}"`); };

// the page with the CV: it has to be complete, change when asked, stay on one page, and every part below it has to open
async function cvPage(page, where, show) {
  await page.goto(base + 'prep.html'); await page.waitForTimeout(1200);
  const look = () => page.evaluate(() => { const c = document.getElementById('cvpaper'); return {h: (document.querySelector('h1') || {innerText: ''}).innerText, cv: c ? c.innerText : '', n: c ? c.querySelectorAll('li').length : 0, todo: c ? c.querySelectorAll('.todo').length : 0, parts: [...document.querySelectorAll('.part')].map((x) => x.id), live: typeof LEARN !== 'undefined' && !!(LEARN && LEARN.need), text: document.body.innerText, wide: document.documentElement.scrollWidth - innerWidth}; });
  const press = (q) => page.evaluate((x) => { const e = document.querySelector(x); if (e) e.click(); return !!e; }, q);
  const t = await look();
  if (!t.h || t.n < 8 || t.parts.length < 4) bad(`${where}: the CV or the parts below it are missing (${t.n} lines, ${t.parts.length} parts)`);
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

async function person({who, lang, w, show, quick, p, ans}) {
  const ctx = await browser.newContext({viewport: {width: w, height: 900}, serviceWorkers: 'block'});
  // only the site itself: the result depends on the day's data, and no other site is contacted
  await ctx.route((u) => !u.href.startsWith(base), (r) => r.abort());
  await ctx.addInitScript(([prof, l, an]) => { if (!localStorage.getItem('sg-report-profile')) { localStorage.setItem('sg-report-profile', prof); localStorage.setItem('sg-lang', l); if (an) localStorage.setItem('sg-answers', an); } }, [JSON.stringify({...BASE, ...p}), lang, ans ? JSON.stringify(ans) : '']);
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await page.goto(base + 'index.html');
  await page.waitForFunction(() => document.querySelectorAll('#dirpick .glance dd').length && (document.getElementById('headline').innerText || '').length > 4, null, {timeout: 30000}).catch(() => bad(`${who}: the main page stays empty`));
  await page.waitForTimeout(1500);
  const look = () => page.evaluate(LOOK, PARTS), a = await look();
  badText(`${who}, main page`, a.text);
  if (a.wide > 1) bad(`${who}: the main page is ${a.wide}px wider than the screen`);
  console.log(`\n== ${who}: ${flat(a.head)}`); console.log('   ' + flat(a.lede));
  if (a.nums.length !== 2 || a.cells.length < 6 || a.cells.some((x) => !x)) bad(`${who}: the headline has ${a.nums.length} numbers and the summary ${a.cells.length} rows, ${a.cells.filter((x) => !x).length} of them empty`);
  // the parts that are folded away: work pass, sources
  const folds = await page.evaluate(() => [...document.querySelectorAll('#rep > details')].map((e) => { e.open = true; const t = {id: e.id, text: e.innerText, wide: document.documentElement.scrollWidth - innerWidth}; e.open = false; return t; }));
  if (folds.length < 2) bad(`${who}: ${folds.length} folded parts instead of 2`);
  for (const f of folds) { if (f.text.length < 120) bad(`${who}: ${f.id} is empty`); badText(`${who}, ${f.id}`, f.text); if (f.wide > 1) bad(`${who}, ${f.id}: ${f.wide}px wider than the screen`); }

  // everything on the page, with all folds open
  {
    const show1 = (l, n) => l.slice(0, n).forEach((r) => console.log(`      ${flat(r.tag)} · ${r.t} · ${flat(r.co)}`));
    await page.evaluate(() => document.querySelectorAll('#rep > section details').forEach((e) => { e.open = true; })); await page.waitForTimeout(80);
    const b = await look(), w = who;
    badText(w, b.text);
    if (/\bDA\b|Data Science & Analytics|数据科学与分析/.test(b.text)) bad(`${w}: the page still speaks of another track`);
    if (b.wide > 1) bad(`${w}: ${b.wide}px wider than the screen`);
    if (b.links.length) bad(`${w}: links that lead nowhere: ${b.links.join(' ')}`);
    for (const id of PARTS) if ((b.parts[id] || '').length < 250) bad(`${w}: ${id} is empty`);
    if (b.steps < 5) bad(`${w}: the plan has only ${b.steps} steps`); if (b.courses < 13) bad(`${w}: only ${b.courses} courses in the course plan`); if (b.banks < 5) bad(`${w}: the table with the banks' yearly internships is missing`);
    const all = [...b.interns, ...b.jobs], near = b.jobs.filter((r) => r.fold !== 'far');
    if (all.some((r) => !r.links)) bad(`${w}: an advert without a link: ${all.find((r) => !r.links).t}`);
    if (!b.interns.length) warn(`${w}: no internship today`); if (!near.length) warn(`${w}: no job today`);
    const flagged = all.filter((r) => salesTitle(r.t, r.co)); if (flagged.length) warn(`${w}: sales jobs in the list: ${flagged.map((r) => r.t).slice(0, 3).join('; ')}`);
    const big = all.filter((r) => groupOf(r.co.split(' · ')[0]) === 'big'); if (big.length) warn(`${w}: large technology or consulting firms in the list: ${big.map((r) => r.co).slice(0, 3).join('; ')}`);
    const other = all.filter((r) => OTHER_TRADE.test(r.t)); if (other.length) warn(`${w}: jobs of another trade in the list: ${other.map((r) => r.t).slice(0, 3).join('; ')}`);
    if (p.rtw !== 'citizen') { const loc = [...b.interns, ...near].filter((r) => LOCAL.test(r.t)); if (loc.length) warn(`${w}: locals-only jobs in the list: ${loc.map((r) => r.t).slice(0, 3).join('; ')}`); }
    const dev = all.filter((r) => DEV.test(r.t) && !DEV_NOT.test(r.t)); if (dev.length) warn(`${w}: software jobs in the list: ${dev.map((r) => r.t).slice(0, 3).join('; ')}`);
    console.log(`   ${b.interns.length} internships and ${near.length} jobs on the page`);
    if (show) { show1(b.interns, 14); console.log('      jobs:'); show1(near, 14); }
  }
  // the buttons above the list: each kind of employer shows its own jobs, "all" brings everything back
  {
    const all = await look(), names = (x) => x.jobs.filter((r) => r.fold !== 'far').map((r) => r.t + r.co).join('|');
    for (const g of all.chips.filter(Boolean).slice(0, 2)) {
      await page.evaluate((k) => document.querySelector(`#dirlist [data-grp="${k}"]`).click(), g); await page.waitForTimeout(150);
      if (names(await look()) === names(all) && all.chips.length > 2) bad(`${who}: the button for ${g} does not change the list`);
      await page.evaluate(() => document.querySelector('#dirlist [data-grp=""]').click()); await page.waitForTimeout(150);
    }
    if (names(await look()) !== names(all)) bad(`${who}: "all" does not bring the whole list back`);
  }
  // the three kinds of work: each shows its own duties, skills, courses and questions, and leads to its own jobs
  {
    const seen = new Set(), n0 = (await look()).jobs.filter((r) => r.fold !== 'far').length;
    for (const k of ['ops', 'risk', 'kyc']) {
      await page.evaluate((x) => document.querySelector(`.kind[data-role="${x}"]`).click(), k); await page.waitForTimeout(120);
      const x = await page.evaluate(() => { const l = [...document.querySelectorAll('.kindp .sk > div')]; return {on: document.querySelectorAll('.kind[aria-pressed="true"]').length, text: document.querySelector('.kindp').innerText, does: l[0].querySelectorAll('.skr, li').length, skills: l[1].querySelectorAll('.skr').length, how: [...l[1].querySelectorAll('.skr')].filter((y) => !y.lastElementChild.textContent.trim()).length, asks: document.querySelectorAll('.ask3 details').length, zero: [...l[0].querySelectorAll('.n')].filter((y) => y.textContent === '0%').length, wide: document.documentElement.scrollWidth - innerWidth}; });
      if (x.on !== 1 || seen.has(x.text) || x.does < 8 || x.skills < 5 || x.how || x.asks !== 3 || x.zero > 3) bad(`${who}: the part about ${k} is incomplete (${x.does} duties, ${x.zero} of them never named, ${x.skills} skills, ${x.how} without a way to learn it, ${x.asks} questions)`);
      seen.add(x.text); badText(`${who}, ${k}`, x.text); if (x.wide > 1) bad(`${who}, ${k}: ${x.wide}px wider than the screen`);
      if (await page.evaluate(() => { const b = document.querySelector('[data-seek]'); if (b) b.click(); return !!b; })) {
        await page.waitForTimeout(150); const n = (await look()).jobs.filter((r) => r.fold !== 'far').length; if (!n || n > n0) bad(`${who}: "see these jobs" for ${k} shows ${n} of ${n0}`);
        await page.evaluate(() => document.querySelector('#dirlist [data-wk=""]').click()); await page.waitForTimeout(100);
      }
    }
  }
  // the money: the rows add up to the total, a figure typed in changes it at once, and it is still there after a reload
  {
    const read = () => page.evaluate(() => { const v = (e) => +((e.textContent.match(/-?[\d,]+/) || ['x'])[0].replace(/,/g, '')); return {rows: [...document.querySelectorAll('#cf .cr:not(.all) output')].map(v), all: v(document.getElementById('s-all')), top: document.getElementById('costtot').innerText, once: +document.getElementById('once').value, rent: document.getElementById('rent').value}; });
    const m = await read(), sum = (x) => x.rows.reduce((n, v) => n + v, 0);
    if (m.rows.length < 9 || m.rows.some((v) => !(v >= 0)) || Math.abs(sum(m) - m.all) > 2 || m.all < 60000) bad(`${who}: what it takes does not add up: ${m.rows.join(' + ')} is not ${m.all}`);
    await page.fill('#rent', '1300'); const now = await read(); await page.waitForTimeout(900); const then = await read();
    if (now.all <= m.all || now.top === m.top || then.all !== now.all || Math.abs(sum(then) - then.all) > 2) bad(`${who}: typing another rent does not change the total at once`);
    badText(`${who}, money`, now.top + then.top); await page.reload(); await page.waitForFunction(() => document.querySelectorAll('#dirpick .glance dd').length, null, {timeout: 30000}).catch(() => {}); await page.waitForTimeout(700);
    const back = await read(); if (back.all !== then.all || back.rent !== '1300') bad(`${who}: the figures typed in are gone after a reload`);
  }
  // someone working in Hong Kong: with a visa tied to the employer the plan ends the first contract after two years; free to move, it doesn't
  if (p.incCur === 'HKD') {
    const tap = async (q) => { const ok = await page.evaluate((x) => { const e = document.querySelector('#planbody ' + x); if (e) e.click(); return !!e; }, q); await page.waitForTimeout(500); return ok ? page.evaluate(() => ({plan: document.getElementById('planbody').innerText, n: document.querySelectorAll('#planbody > ol > li').length, money: document.getElementById('have-lead').textContent, wide: document.documentElement.scrollWidth - innerWidth})) : null; };
    const free = await tap('[data-tied="0"]'), tied = await tap('[data-tied="1"]'), renew = await tap('[data-way="renew"]'), home = await tap('[data-way="home"]'), all = [free, tied, renew, home];
    if (all.some((x) => !x) || tied.n !== free.n + 1 || renew.plan === home.plan || renew.money === home.money || home.plan !== tied.plan) bad(`${who}: the plan and the money do not follow the kind of visa and what comes after the contract`);
    else { badText(`${who}, plan`, all.map((x) => x.plan + x.money).join(' ')); if (all.some((x) => x.wide > 1)) bad(`${who}: the plan is wider than the screen`); }
  }
  // the CV page; an old link that picked another track opens the same page
  if (!quick) {
    await page.goto(base + 'index.html?d=t:dsa'); await page.waitForTimeout(1200); if (await page.evaluate(() => location.search)) bad(`${who}: an old link keeps its track in the address`);
    await cvPage(page, 'CV page', show);
    if (await page.evaluate(() => document.querySelectorAll('[data-track]').length)) bad('CV page: buttons for tracks are still there');
    // a link from a course page marks what has been learnt: those lines turn black, and the address keeps nothing
    await page.goto(base + 'prep.html?t=dsa'); await page.waitForTimeout(900); const purple = () => page.evaluate(() => document.querySelectorAll('#cvpaper .todo').length), n0 = await purple();
    await page.goto(base + 'prep.html?t=fta&from=course#done=aml:2027-01-31,recon:2027-02-28'); await page.waitForTimeout(900);
    if (await purple() >= n0) bad(`${who}: what a course link marks as learnt stays purple`); if (await page.evaluate(() => location.hash)) bad(`${who}: the course link stays in the address`);
    await page.goto(base + 'test.html'); await page.waitForTimeout(800);
    const t = await page.evaluate(() => ({n: document.querySelectorAll('button').length, text: document.body.innerText}));
    if (!t.n || t.text.length < 300) bad('mock test: the page is empty'); badText('mock test', t.text);
  }
  if (errs.length) bad(`${who}: script errors: ${[...new Set(errs)].slice(0, 3).join(' / ')}`);
  await ctx.close();
}

// the course plan adds up to the 15 credits SMU asks for: courses, 2 for the internship, 1 for career skills
{
  const ks = ['first', 'work', 'mid', 'last'].flatMap((x) => PLAN[x]), n = ks.reduce((t, x) => { const c = COURSES.find((y) => y.k === x); if (!c) bad(`course plan: no course called ${x}`); return t + (c && c.half ? 0.5 : 1); }, 0);
  if (n + 3 !== 15 || new Set(ks).size !== ks.length) bad(`course plan: ${n + 3} credits instead of 15, or a course twice`);
}
const fixed = broken.slice();
for (let go = 1; go <= 2; go++) {
  broken.length = 0; broken.push(...fixed);
  for (const x of PEOPLE) { try { await person(x); } catch (e) { bad(`${x.who}: ${String(e.message || e).split('\n')[0]}`); } }
  if (!broken.length) break;
  if (go === 1) console.log('\nsomething is broken; checking once more');
}
await browser.close(); server.close();
console.log(`\nselfcheck: ${PEOPLE.length} people, ${broken.length} broken, ${odd.length} odd`);
if (broken.length) { console.log('::error::the new version is not published; the one online stays. ' + broken.slice(0, 5).join(' ; ')); process.exit(1); }
