// Singapore jobs from employers' own career sites, read from the public job-board feeds that their recruiting
// systems publish for exactly this use (Greenhouse, Lever, Ashby, SmartRecruiters, Workable). No sign-in, no scraping.
// The daily run also reads each advert's text for the years asked for and for "locals only" or "no visa" (lib/adtext.mjs).
// Used by scripts/refresh.mjs (daily, published as data/other.json), by api/live.js (Refresh, through Vercel)
// and directly by the page when the Vercel relay is not set up (then the heavy Ashby feeds are skipped).

// [system, board id, employer, MyCareersFuture categories used when the job title says nothing clearer]
export const BOARDS = [
  ['gh', 'stripe', 'Stripe', [5, 21]], ['gh', 'adyen', 'Adyen', [5, 21]], ['gh', 'coinbase', 'Coinbase', [5, 21]],
  ['gh', 'binance', 'Binance', [5, 21]], ['gh', 'okx', 'OKX', [5, 21]], ['gh', 'ripple', 'Ripple', [5, 21]],
  ['gh', 'fireblocks', 'Fireblocks', [5, 21]], ['gh', 'bitgo', 'BitGo', [5, 21]], ['gh', 'blockchain', 'Blockchain.com', [5, 21]],
  ['gh', 'thunes', 'Thunes', [5, 21]], ['gh', 'xendit', 'Xendit', [5, 21]], ['gh', 'ebanx', 'EBANX', [5]],
  ['gh', 'payoneer', 'Payoneer', [5]], ['gh', 'robinhood', 'Robinhood', [5]],
  ['gh', 'point72', 'Point72', [5]], ['gh', 'drweng', 'DRW', [5]], ['gh', 'jumptrading', 'Jump Trading', [5]],
  ['gh', 'virtu', 'Virtu Financial', [5]], ['gh', 'towerresearchcapital', 'Tower Research Capital', [5]], ['gh', 'akunacapital', 'Akuna Capital', [5]],
  ['gh', 'datadog', 'Datadog', [21]], ['gh', 'databricks', 'Databricks', [21]], ['gh', 'mongodb', 'MongoDB', [21]],
  ['gh', 'gitlab', 'GitLab', [21]], ['gh', 'twilio', 'Twilio', [21]], ['gh', 'okta', 'Okta', [21]], ['gh', 'cloudflare', 'Cloudflare', [21]],
  ['gh', 'anthropic', 'Anthropic', [21]], ['gh', 'figma', 'Figma', [21]], ['gh', 'dropbox', 'Dropbox', [21]], ['gh', 'asana', 'Asana', [21]],
  ['gh', 'pinterest', 'Pinterest', [21, 26]], ['gh', 'reddit', 'Reddit', [21, 26]], ['gh', 'airbnb', 'Airbnb', [21, 40]], ['gh', 'agoda', 'Agoda', [21, 40]],
  ['gh', 'straitsx', 'StraitsX', [5, 21]], ['gh', 'alphasense', 'AlphaSense', [5, 21]], ['gh', 'yipitdata', 'YipitData', [21, 5]],
  ['gh', 'grasshopperasia', 'Grasshopper', [5]], ['gh', 'recordedfuture', 'Recorded Future', [21]], ['gh', 'neteasegames', 'NetEase Games', [21, 26]],
  ['lv', 'GoToGroup', 'GoTo Group', [21, 5]], ['sr', 'Wise', 'Wise', [5, 21]], ['wk', 'youtrip', 'YouTrip', [5, 21]],
  ['lv', 'crypto', 'Crypto.com', [5, 21]], ['lv', 'nium', 'Nium', [5, 21]], ['lv', 'ninjavan', 'Ninja Van', [24]], ['lv', 'lalamove', 'Lalamove', [24]],
  ['ash', 'airwallex', 'Airwallex', [5, 21]], ['ash', 'openai', 'OpenAI', [21]], ['ash', 'notion', 'Notion', [21]], ['ash', 'linear', 'Linear', [21]],
  ['sr', 'DeliveryHero', 'Delivery Hero (foodpanda)', [24, 21]], ['sr', 'AbbVie', 'AbbVie', [18]], ['sr', 'Experian', 'Experian', [5, 21]],
  ['sr', 'BoschGroup', 'Bosch', [11, 25]], ['sr', 'Vitol', 'Vitol', [42, 5]], ['sr', 'Ubisoft2', 'Ubisoft', [21, 12]],
];
export const ATS_NAME = {gh: 'Greenhouse', lv: 'Lever', ash: 'Ashby', sr: 'SmartRecruiters', wk: 'Workable', adzuna: 'Adzuna'};

// job title -> MyCareersFuture categories, so these jobs fall under the same directions as MyCareersFuture ones
const TITLE_CATS = [
  [/complian|\bkyc\b|\baml\b|sanction|financial crime|fraud|\brisk\b/i, [34, 5]],
  [/accountant|accounting|\bfinance\b|financial (analyst|planning|reporting|controller)|treasur|\btax\b|audit|fp&a|controller|payroll|billing/i, [1, 5]],
  [/trader|trading|quant|investment|portfolio|asset management|wealth|credit|banking|\bfund\b|actuar/i, [5]],
  [/\bdata\b|business analyst|analytics|scientist|machine learning|\bml\b|\bai\b/i, [21]],
  [/engineer|developer|software|devops|\bsre\b|security|cloud|infrastructure|\bit\b|technical|architect|qa\b/i, [21]],
  [/marketing|brand|content|growth|social media|communications|\bpr\b|community/i, [26]],
  [/sales|business development|account (executive|manager|director)|partnership|commercial|key account/i, [35]],
  [/operations|logistics|supply chain|procurement|warehouse|fulfil|fleet|delivery/i, [24]],
  [/\bhr\b|human resources|people|talent|recruit/i, [20]],
  [/legal|counsel|lawyer|paralegal/i, [23]],
  [/design|\bux\b|\bui\b/i, [9]],
  [/customer (support|service|success|experience)|support specialist/i, [8]],
  [/product manager|program manager|project manager|chief of staff|strategy/i, [16]],
  [/admin|assistant|office manager|executive assistant/i, [2]],
];
export function titleCats(title, fallback = []) {
  const out = new Set();
  for (const [rx, cats] of TITLE_CATS) if (rx.test(title)) cats.forEach((c) => out.add(c));
  return out.size ? [...out] : fallback.slice();
}
import {salesTitle} from './sales.mjs';
import {readAd} from './adtext.mjs';

// internships and part-time jobs, and pages that are not an opening (talent pools, general applications, events)
const DROP = /\bintern(ship)?s?\b|part[- ]?time|\bfreelance\b|talent (?:community|network|pool)|expressions? of interest|general (?:application|interest)|future opportunit|\bevent\)|^discover\b/i;
// internships are left out of the jobs but kept on their own: the preparation page shows which are open and what they ask for
const INTERN = /\bintern(?:ship)?s?\b|\bindustrial (?:placement|attachment)\b/i, NO_INTERN = /\binternal\b|\binternship (?:manager|programme lead|coordinator)\b/i;
const sgLoc = (s) => /singapore/i.test(String(s || ''));

async function getJson(url, ms = 25000) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, {signal: c.signal}); return r.ok ? await r.json() : null; } catch (e) { return null; } finally { clearTimeout(t); }
}
const each = async (list, n, fn) => { let i = 0; await Promise.all(Array.from({length: Math.min(n, list.length)}, async () => { while (i < list.length) await fn(list[i++]); })); };
// each reader returns [{id, title, loc, url, posted, type, level, text}]; text (the advert itself) only when asked for
const READ = {
  gh: async (id, text) => {
    const j = await getJson(`https://boards-api.greenhouse.io/v1/boards/${id}/jobs${text ? '?content=true' : ''}`, text ? 70000 : 25000);
    return j && (j.jobs || []).filter((x) => sgLoc(x.location && x.location.name)).map((x) => ({id: 'gh:' + x.id, title: x.title, loc: x.location.name, url: x.absolute_url, posted: Date.parse(x.first_published || x.updated_at) || null, text: text ? x.content || '' : null}));
  },
  lv: async (id, text) => {
    const j = await getJson(`https://api.lever.co/v0/postings/${id}?mode=json&location=Singapore`);
    return Array.isArray(j) && j.map((x) => ({id: 'lv:' + x.id, title: x.text, loc: (x.categories || {}).location || 'Singapore', url: x.hostedUrl, posted: x.createdAt || null, type: (x.categories || {}).commitment || '',
      text: text ? [x.descriptionPlain, ...(x.lists || []).map((l) => `${l.text}: ${l.content}`), x.additionalPlain].filter(Boolean).join(' . ') : null}));
  },
  ash: async (id, text) => {
    const j = await getJson(`https://api.ashbyhq.com/posting-api/job-board/${id}`, 70000);
    return j && (j.jobs || []).filter((x) => x.isListed !== false && (sgLoc(x.location) || (x.secondaryLocations || []).some((l) => sgLoc(l.location))))
      .map((x) => ({id: 'ash:' + x.id, title: x.title, loc: x.location, url: x.jobUrl, posted: Date.parse(x.publishedAt) || null, type: x.employmentType || '', text: text ? x.descriptionPlain || x.descriptionHtml || '' : null}));
  },
  sr: async (id, text) => {
    const j = await getJson(`https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(id)}/postings?country=sg&limit=100`);
    const rows = j && (j.content || []).map((x) => ({id: 'sr:' + x.id, title: x.name, loc: [x.location && x.location.city, 'Singapore'].filter(Boolean).join(', '),
      url: `https://jobs.smartrecruiters.com/${encodeURIComponent(id)}/${x.id}`, posted: Date.parse(x.releasedDate) || null, level: (x.experienceLevel || {}).id || '', type: (x.typeOfEmployment || {}).id || '', text: null, pid: x.id}));
    // the list has no advert text: one more request for each job
    if (rows && text) await each(rows, 5, async (r) => {
      const d = await getJson(`https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(id)}/postings/${r.pid}`), sec = d && d.jobAd && d.jobAd.sections;
      if (sec) r.text = ['jobDescription', 'qualifications', 'additionalInformation'].map((k) => (sec[k] || {}).text || '').join(' . ');
    });
    return rows && rows.map(({pid, ...r}) => r);
  },
  wk: async (id, text) => {
    const j = await getJson(`https://apply.workable.com/api/v1/widget/accounts/${id}?details=true`);
    return j && (j.jobs || []).filter((x) => sgLoc(x.country) || sgLoc(x.city)).map((x) => ({id: 'wk:' + x.shortcode, title: x.title, loc: 'Singapore', url: x.url || x.shortlink, posted: Date.parse(x.published_on || x.created_at) || null,
      level: /entry|intern/i.test(x.experience || '') ? 'entry_level' : '', type: x.employment_type || '', text: text ? x.description || '' : null}));
  },
};

/** Read every board. light: skip Ashby, whose feeds carry full descriptions and run to many megabytes; text: also read the adverts. */
export async function fetchBoards({light = false, text = false, concurrency = 8} = {}) {
  const list = BOARDS.filter((b) => !(light && b[0] === 'ash'));
  const jobs = [], sources = [], interns = [];
  await each(list, concurrency, async ([ats, id, name, cats]) => {
    const rows = await READ[ats](id, text).catch(() => null);
    sources.push({ats, id, name, cats, n: rows ? rows.length : -1});
    for (const {text: body, ...r} of rows || []) {
      if (r.title && r.url && !NO_INTERN.test(r.title) && (INTERN.test(r.title) || /^intern/i.test(r.type || '')) && !salesTitle(r.title, name)) {
        interns.push({id: r.id, title: r.title.trim(), co: name, url: r.url, posted: r.posted, cats: titleCats(r.title, cats), fin: cats[0] === 5, ...(body ? readAd(body, r.title) : {})});
        continue;
      }
      if (!r.title || !r.url || DROP.test(r.title) || salesTitle(r.title, name) || /part[- ]?time|intern/i.test(r.type || '')) continue;
      const row = {...r, title: r.title.trim(), co: name, src: ats, cats: titleCats(r.title, cats)};
      if (body) Object.assign(row, readAd(body, r.title));
      jobs.push(row);
    }
  });
  // the same title twice at one employer is one job: keep the newest
  const best = new Map();
  for (const j of jobs.sort((a, b) => (b.posted || 0) - (a.posted || 0))) { const k = j.co + '|' + j.title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ').trim(); if (!best.has(k)) best.set(k, j); }
  const once = new Map(interns.sort((a, b) => (b.posted || 0) - (a.posted || 0)).map((j) => [j.co + '|' + j.title.toLowerCase(), j]));
  return {updated: new Date().toISOString(), sources, jobs: [...best.values()], interns: [...once.values()]};
}

/** Adzuna (job search engine with an official API). Needs a free key: https://developer.adzuna.com */
export async function fetchAdzuna(appId, appKey, {pages = 3} = {}) {
  if (!appId || !appKey) return null;
  const jobs = [];
  for (let p = 1; p <= pages; p++) {
    const j = await getJson(`https://api.adzuna.com/v1/api/jobs/sg/search/${p}?app_id=${encodeURIComponent(appId)}&app_key=${encodeURIComponent(appKey)}&results_per_page=50&sort_by=date&content-type=application/json`);
    if (!j || !Array.isArray(j.results)) break;
    for (const x of j.results) {
      const title = String(x.title || '').replace(/<[^>]+>/g, '').trim();
      if (!title || DROP.test(title) || salesTitle(title, (x.company || {}).display_name || '')) continue;
      jobs.push({id: 'adzuna:' + x.id, title, co: (x.company || {}).display_name || '', loc: (x.location || {}).display_name || 'Singapore', url: x.redirect_url,
        posted: Date.parse(x.created) || null, src: 'adzuna', cats: titleCats(title, []), mn: x.salary_min || null, mx: x.salary_max || null, predicted: x.salary_is_predicted === '1' || x.salary_is_predicted === 1});
    }
    if (j.results.length < 50) break;
  }
  return jobs;
}
