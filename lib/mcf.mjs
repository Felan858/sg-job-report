// MyCareersFuture scraper used by the GitHub Actions job (scripts/refresh.mjs, Node 20+).
//
// What it collects: every live posting on MyCareersFuture (the Singapore government job portal, where employers must
// advertise before applying for an Employment Pass or S Pass) that
//   - is at Fresh/entry level, Junior Executive, Executive or Professional level,
//   - pays up to at least S$3,600 a month (the lowest S Pass salary from 2027; a lower job cannot support a pass),
//   - asks for at most MAX_EXP years of experience,
//   - is full-time, permanent or contract (internships, part-time and commission-only agent roles are dropped).
// Sales jobs for wealth or insurance products and direct-sales recruitment are kept in the data but marked (F.SALES
// from the description; titles and employers are judged by lib/sales.mjs), and the page leaves them out.
// Each posting keeps the employer's skill tags plus what its description says about languages, certificates,
// "Singaporeans only" and visa sponsorship.
//
// MyCareersFuture lists jobs newest first. A full scan reads every page; an incremental scan reads only the pages
// posted since the last run and merges them into the previous data.

import {salesText} from './sales.mjs';
import {groupOf, placeOf} from './firms.mjs';
import {KINDS, readKind} from './work.mjs';

export const API = 'https://api.mycareersfuture.gov.sg/v2';
export const LEVELS = ['Fresh/entry level', 'Junior Executive', 'Executive', 'Professional'];
export const MIN_SALARY = 3600;
export const MAX_EXP = 3;
// banks and financial firms call many starter jobs "Senior Executive" or "Manager": in these two categories those levels are read
// too, and an advert is kept when its employer is one the site lists (lib/firms.mjs) and it asks for three years or less
const MORE_LEVELS = ['Senior Executive', 'Manager', 'Non-executive'], MORE_CATS = ['Banking and Finance', 'Risk Management'];
export const DAY0 = Date.UTC(2020, 0, 1);

// flags (bit mask). LOCAL: only citizens and PRs (sometimes also LTVP holders) may apply; LOCALISH: they are preferred;
// SALES: the description shows wealth/insurance product or commission sales (lib/sales.mjs); LTVPOK: LTVP/LOC holders may apply.
// CONTACT: the ad text itself gives an e-mail address or a web page to apply to. Only citizens and PRs can apply through
// MyCareersFuture, so everyone else needs another way in; only the fact is kept, never the address.
export const F = {LOCAL: 1, LOCALISH: 2, PASSOK: 4, NOSPONSOR: 8, PERM: 16, CONTRACT: 32, FRESH: 64, AGENCY: 128, HIDDENCO: 256, SALES: 512, LTVPOK: 1024, CONTACT: 2048};
const CONTACT_RX = /[\w.+-]+\s?@\s?[\w-]+\.[a-z]{2,}|\b(?:apply|application|careers?|submit|send|resume|cv|register)\b[^.]{0,80}(?:https?:\/\/|www\.)\S+|(?:https?:\/\/|www\.)\S*(?:career|job|apply|recruit)\S*/i;

const LANG_RX = {
  zh: /\b(mandarin|chinese|putonghua)\b(?!\s+new\s+year)|普通话|中文|华语/i,
  yue: /\bcantonese\b|粤语/i, hok: /\bhokkien\b/i, ms: /\b(malay|bahasa melayu)\b/i, id: /\b(bahasa indonesia|indonesian)\b/i,
  ta: /\btamil\b/i, hi: /\bhindi\b/i, ja: /\bjapanese\b|日本語/i, ko: /\bkorean\b|한국어/i, th: /\bthai\b/i, vi: /\bvietnamese\b/i,
  tl: /\b(tagalog|filipino)\b/i, my: /\b(burmese|myanmar language)\b/i, fr: /\bfrench\b/i, de: /\bgerman\b/i, es: /\bspanish\b/i,
  it: /\bitalian\b/i, pt: /\bportuguese\b/i, ru: /\brussian\b/i, ar: /\barabic\b/i, nl: /\bdutch\b/i,
};
const LANG_CTX = /speak|spoken|fluen|proficien|written|writing|command of|language|bilingual|native|conversant|read(?:ing)? and writ|communicat|liaise with|speaking/i;

const CERT_RX = {
  cfa: /\bCFA\b/, frm: /\bFRM\b/, caia: /\bCAIA\b/, acca: /\bACCA\b/, cpa: /\bCPA\b|chartered accountant|\bISCA\b|\bICAEW\b/i, cima: /\bCIMA\b/,
  cia: /\bCIA\b(?! world)|certified internal auditor/i, cams: /\bA?CAMS\b|international compliance association/i, cmfas: /\bCMFAS\b/i,
  cfp: /\bCFP\b|\bChFC\b/, cisa: /\bCISA\b/, cissp: /\bCISSP\b/, cism: /\bCISM\b/, ceh: /\bCEH\b|\bOSCP\b/, comptia: /comptia|security\+|network\+/i,
  ccna: /\bCCN[AP]\b/, aws: /\bAWS certifi|AWS Certified|AWS Solutions Architect/i, azure: /\bAZ-\d{3}\b|azure (?:certifi|administrator|fundamentals)/i,
  gcp: /google cloud (?:certifi|professional)/i, pmp: /\bPMP\b|project management professional/i, prince2: /prince\s?2/i,
  scrum: /\b(?:CSM|PSM)\b|certified scrum|scrum master certif/i, itil: /\bITIL\b/, sixsigma: /six sigma|green belt|black belt/i,
  shrm: /\bSHRM\b|\bCIPD\b|\bIHRP\b/, cips: /\bCIPS\b|\bCSCP\b|\bCPSM\b|\bAPICS\b/, nebosh: /\bNEBOSH\b|\bWSHO\b|WSH officer/i,
  pe: /professional engineer(?:s)? (?:registration|licen)|\bPE registration|registered professional engineer/i,
  rn: /registered nurse|singapore nursing board|\bSNB\b/i, pharm: /registered pharmacist|singapore pharmacy council/i,
};

// who may apply: citizens and PRs only (sometimes also LTVP holders), or citizens and PRs preferred
const CIT = String.raw`(?:singaporeans?|singapore citizens?(?:hip)?|s'?poreans?|\bs\.?c\.?s?\b|\bsg\b|\bcitizens?\b)`;
const PRT = String.raw`(?:(?:singapore |s'?pore )?(?:permanent residen(?:ts?|cy)|\bs?prs?\b)(?:\s*\(\s*s?prs?\s*\))?)`;
const LTV = String.raw`(?:(?:long[- ]term visit pass(?:es)?|\bltvp\+?(?:\s*\/\s*ltvp\+?)?|\bloc\b|letter of consent|\bploc\b)(?:\s*\([^)]{0,20}\))?(?:\s+holders?)?)`;
const SEP = String.raw`\s*(?:\/|,|&|\band\b|\bor\b|\+)\s*(?:and\s+|or\s+)?`;
const LIST = `${CIT}(?:\\s*\\([^)]{0,12}\\))?${SEP}${PRT}(?:${SEP}${LTV})?`;
const SOFTER = String.raw`(?:\s+holders?)?(?:\s+(?:are|is))?(?:\s+(?:warmly|strongly|highly|especially|also|most))?\s+(?:preferred|welcome|encouraged|invited|a (?:strong )?plus|an advantage|advantageous|given priority|prioriti)`;
const LOCAL_RX = [
  new RegExp(`${LIST}(?:\\s+holders?)?\\s*(?:are\\s+|is\\s+)?only\\b`, 'i'),
  new RegExp(`\\bonly\\s+(?:be\\s+)?(?:open(?:ed)?\\s+to\\s+|for\\s+|accept(?:ing|ed)?\\s+|consider(?:ing|ed)?\\s+|hir(?:e|ing)\\s+|employ(?:ing)?\\s+|recruit(?:ing)?\\s+|offered\\s+to\\s+)?(?:an?\\s+)?(?:${LIST}|${CIT}|local candidates?)`, 'i'),
  new RegExp(`(?:open|applicable|available|restricted|limited)\\s+(?:only\\s+)?to\\s+(?:${LIST})(?!${SOFTER})`, 'i'),
  new RegExp(`\\bmust\\s+be\\s+(?:an?\\s+)?(?:${LIST}|${CIT}|${PRT})`, 'i'),
  new RegExp(`${LIST}(?:\\s+holders?)?\\s+(?:are|is)\\s+(?:eligible|required)|${LIST}[^.]{0,40}\\beligib|\\beligib[^.]{0,50}${LIST}`, 'i'),
  new RegExp(`(?:if you are|you are|you're|candidates? (?:should|must) be|applicants? (?:should|must) be)\\s*:?\\s*(?:an?\\s+)?(?:${LIST})(?!${SOFTER})`, 'i'),
  new RegExp(`(?:looking for|requirements?|qualifications?|criteria|who can apply|eligibility)\\s*:?\\s*(?:[-\\u2022\\u00b7*]\\s*)?(?:an?\\s+)?(?:${LIST})(?!${SOFTER})`, 'i'),
  new RegExp(`\\b(?:singaporeans?|singapore citizens?|scs?)\\s+only\\b`, 'i'),
  /\b(?:no|not open to)\s+(?:foreigners?|foreign (?:candidates|applicants|nationals)|work pass holders?|ep holders?|s ?pass holders?|employment pass holders?)\b/i,
  /\blocals?\s+only\b|\blocal candidates?\s+only\b/i,
];
const LISTG = new RegExp(LIST, 'gi');
const LTV_RX = new RegExp(LTV, 'i');
const LTVOK_RX = new RegExp(`${LTV}\\s*(?:are\\s+|is\\s+)?(?:also\\s+)?(?:welcome|accepted|eligible|considered|encouraged|may apply|can apply|to apply)`, 'i');
const BENEFIT = /cpf|central provident|medisave|employer contribution|statutory contribution/i;
// an ad that also welcomes foreigners is not locals-only, whatever else it says about citizens and PRs
const FOREIGN_OK = /(?:eligible|qualified) foreign (?:candidates|applicants|nationals|talents?)|all nationalities|foreigners? (?:are )?(?:also )?(?:welcome|may apply|can apply|considered)|(?:ep|employment pass|s ?pass|work pass|visa) holders? (?:are )?(?:also )?(?:welcome|may apply|can apply|considered)/i;
/** {local, localish, ltvp}: only citizens/PRs (and maybe LTVP holders) may apply; citizens/PRs preferred; LTVP/LOC holders accepted. */
export function whoMayApply(text) {
  const s = String(text || '');
  let local = false, ltvp = LTVOK_RX.test(s);
  for (const rx of LOCAL_RX) { const m = rx.exec(s); if (m) { local = true; if (LTV_RX.test(m[0])) ltvp = true; } }
  if (local && FOREIGN_OK.test(s)) local = false;
  let localish = false;
  if (!local) for (const m of s.matchAll(LISTG)) { if (!BENEFIT.test(s.slice(Math.max(0, m.index - 60), m.index))) { localish = true; break; } }
  return {local, localish, ltvp};
}
export const PASSOK_RX = /(?:employment pass|\bep\b|s ?pass|work pass|visa)(?: holders?)?(?: are| is)? (?:welcome|accepted|considered|can apply|may apply|sponsorship (?:is )?(?:available|provided))|(?:we|company) (?:will|can) sponsor|open to (?:all )?nationalit|all nationalities|foreigners? (?:are )?(?:welcome|may apply|can apply)/i;
export const NOSPONSOR_RX = /no (?:visa |work pass |ep |employment pass )?sponsorship|not (?:able|in a position) to sponsor|unable to (?:provide )?sponsor|(?:does|do|will) not (?:provide|offer|support) (?:any )?(?:visa|work pass|sponsorship)|without (?:the need for )?sponsorship|sponsorship (?:is |will )?not (?:be )?(?:available|provided|offered|possible)|(?:not|unable to) (?:support|sponsor|provide) (?:any )?(?:visa|work pass|employment pass|ep|s ?pass)\b/i;
export const FRESH_RX = /fresh grad|fresh graduates?|graduating students?|recent grad(?:uate)?s?\b|new grad(?:uate)?s?\b|entry[- ]level|no (?:prior |working |work |relevant )?experience (?:is )?(?:required|needed|necessary)|0\s*(?:-|to)\s*[12] years?|graduates are welcome/i;

// titles that are never a fit: internships, part-time, and commission-based agent roles
const DROP_TITLE = /\b(?:interns?|internship|summer analyst|industrial attachment|part[- ]time|(?:insurance|financial|wealth)\s+(?:agents?|consultants?|advis[eo]rs?|planners?|services consultants?|representatives?)|financial planning (?:consultant|associate|executive)s?|unit managers?|(?:real estate|property|housing)\s+(?:agents?|salesperson|negotiators?|consultants?)|remisiers?|trading representatives?|dealer representatives?|brand ambassadors?|promoters?|roadshow)\b/i;
const AGENCY_RX = /recruit|staffing|personnel|manpower|adecco|randstad|persolkelly|persol|kelly services|\bhays\b|michael page|robert walters|robert half|morgan mckinley|talent|\bsearch\b|placement|\bhr\b|employment|resources? centre|people ?profilers|peoplebank|consultancy|achieve career|gmp |recruitfirst|trust recruit|good job|links international|gravitas|scientec|search ?index|\bcapita\b|manpowergroup|\beque\b|ambition|d ?l resources|\bstaff|outsourc|hudson|kerry consulting|charterhouse|cornerstone global|morgan philips|bgc group|beathchapman|quess|jac recruitment|pasona|primestaff|workforce|\bjobs?\b|jobster|wecruit|careers\b|flintex/i;

// an agency has to print its licence number (like 12C3456) and its consultant's registration number (R1234567) in the ad
export const EA_RX = /\bEA\s*(?:licen[cs]e|lic\b|reg|personnel|no\b)|\b(?:licen[cs]e|lic|EA)\b[^a-z0-9]{0,4}(?:no|number)?[^a-z0-9]{0,4}\d{2}[CS]\d{4}\b|\breg(?:istration)?\b.{0,24}\bR\d{7,8}\b/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const decode = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
// FNV-1a: a short fingerprint of an ad's text or of the account that posted it (for duplicates; the raw values are not kept)
export const fnv = (str) => { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
export const dayNum = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - DAY0) / 864e5) : 0; };
export const sgDate = (d = new Date()) => new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 10);

export function langsNeeded(text) {
  const out = [];
  for (const [code, rx] of Object.entries(LANG_RX)) {
    const g = new RegExp(rx.source, rx.flags.includes('g') ? rx.flags : rx.flags + 'g');
    let m;
    while ((m = g.exec(text))) {
      const ctx = text.slice(Math.max(0, m.index - 90), m.index + m[0].length + 90);
      if (LANG_CTX.test(ctx) || /speaking/i.test(text.slice(m.index + m[0].length, m.index + m[0].length + 12))) { out.push(code); break; }
    }
  }
  return out;
}

function monthly(sal) {
  if (!sal || !sal.minimum || !sal.maximum) return null;
  const t = (sal.type && sal.type.salaryType) || 'Monthly';
  if (/month/i.test(t)) return [sal.minimum, sal.maximum];
  if (/ann|year/i.test(t)) return [Math.round(sal.minimum / 12), Math.round(sal.maximum / 12)];
  return null;
}

/** Turn one MyCareersFuture job into a compact record, or null when it is out of scope. */
// what the portal says about the employer itself: official industry code (SSIC), number of staff, website
function aboutCo(j, co) {
  const c = [j.hiringCompany, j.postedCompany].find((x) => x && x.name === co);
  if (!c) return null;
  const web = String(c.companyUrl || '').trim();
  return [String(c.ssicCode2020 || c.ssicCode || ''), +c.employeeCount || 0, /^https?:\/\/[\w.-]+\.[a-z]{2,}(?:\/\S*)?$/i.test(web) ? web.slice(0, 120) : ''];
}

// the advert's text as the classifier reads it (lib/work.mjs)
const plain = (h) => decode(decode(h)).replace(/\s+/g, ' ').trim();
const bodyOf = (j) => plain(j.description) + ' ' + plain(j.otherRequirements);
/** model: the classifier for the kind of work (lib/work.mjs); without it the page goes by the title */
export function parseJob(j, model = null) {
  const title = (j.title || '').trim();
  if (!title || DROP_TITLE.test(title)) return null;
  const types = (j.employmentTypes || []).map((e) => e.employmentType || '');
  if (types.length && !types.some((t) => /full time|permanent|contract/i.test(t))) return null;
  const pay = monthly(j.salary);
  if (!pay || pay[1] < MIN_SALARY) return null;
  const [mn, mx] = pay;
  const exp = j.minimumYearsExperience;
  if (exp != null && exp > MAX_EXP) return null;
  const meta = j.metadata || {};
  let co = (j.postedCompany && j.postedCompany.name) || '';
  let flags = 0;
  if (meta.isPostedOnBehalf) {
    flags |= F.AGENCY;
    if (j.hiringCompany && j.hiringCompany.name && !meta.isHideHiringEmployerName) co = j.hiringCompany.name;
    else flags |= F.HIDDENCO;
  } else if (AGENCY_RX.test(co)) flags |= F.AGENCY;
  const about = aboutCo(j, co);
  // a very wide range usually means commission; banks give the whole pay band of a grade
  if (((mn <= 3000 && mx >= 2 * mn) || mx >= 3 * mn) && !['bank', 'branch'].includes(groupOf(co, (about || [])[0]))) return null;
  const text = title + ' . ' + decode(j.description) + ' . ' + decode(j.otherRequirements);
  if (EA_RX.test(text)) flags |= F.AGENCY;
  const who = whoMayApply(text);
  if (who.local) flags |= F.LOCAL;
  else if (who.localish) flags |= F.LOCALISH;
  if (who.ltvp) flags |= F.LTVPOK;
  if (salesText(text, title, co)) flags |= F.SALES;
  if (PASSOK_RX.test(text)) flags |= F.PASSOK;
  if (NOSPONSOR_RX.test(text)) flags |= F.NOSPONSOR;
  if (types.some((t) => /permanent|full time/i.test(t))) flags |= F.PERM;
  if (types.some((t) => /contract|temporary/i.test(t)) && !types.some((t) => /permanent/i.test(t))) flags |= F.CONTRACT;
  if (FRESH_RX.test(text) || exp === 0) flags |= F.FRESH;
  if (CONTACT_RX.test(text)) flags |= F.CONTACT;
  const eqa = /^\d{2}$/.test(String(j.ssecEqa || '')) ? +j.ssecEqa : 0;
  const certs = Object.entries(CERT_RX).filter(([, rx]) => rx.test(text)).map(([c]) => c);
  const kind = model ? readKind(model, {title, text: bodyOf(j), co, ssic: (about || [])[0]}) : null;
  const body = decode(j.description).toLowerCase().replace(/[^a-z]+/g, ' ').trim().slice(0, 600);
  return {
    uuid: j.uuid, title, co, ci: about, mn, mx, exp: exp == null ? null : exp, eqa, flags,
    cats: (j.categories || []).map((c) => c.id).filter((x) => x != null),
    skills: (j.skills || []).map((s) => (s.skill || '').trim()).filter(Boolean).slice(0, 15),
    posted: dayNum(meta.newPostingDate), expiry: dayNum(meta.expiryDate),
    langs: langsNeeded(text), certs, apps: meta.totalNumberJobApplication || 0,
    // for duplicates and long-reposted ads (lib/dedupe.mjs): text fingerprint, posting account, reposts, first posted, vacancies
    fp: body.length > 60 ? fnv(body) : '', by: meta.createdBy ? fnv(String(meta.createdBy)).slice(0, 6) : '', rep: meta.repostCount || 0,
    orig: dayNum(meta.originalPostingDate) || dayNum(meta.newPostingDate), vac: j.numberOfVacancies || 1,
    catNames: (j.categories || []).map((c) => [c.id, c.category]), wk: kind ? kind.wk : null, sv: kind && kind.wk.length ? [...kind.v, ...kind.du] : null, read: kind && kind.ps ? kind : null,
  };
}

// a page that does not answer within `wait` ms is asked for again
async function getJson(url, headers, retries = 5, wait = 40000) {
  for (let a = 0; ; a++) {
    try {
      const r = await fetch(url, {headers, signal: AbortSignal.timeout(wait)});
      if (r.ok) return await r.json();
      if (a >= retries || (r.status < 500 && r.status !== 429)) throw new Error('HTTP ' + r.status + ' for ' + url);
    } catch (e) {
      if (a >= retries) throw e;
    }
    await sleep(1500 * (a + 1) * (a + 1));
  }
}

function listUrl(page, limit = 100) {
  const lv = LEVELS.map((l) => '&positionLevels=' + encodeURIComponent(l)).join('');
  return `${API}/jobs?limit=${limit}&page=${page}&salary=${MIN_SALARY}${lv}`;
}

// the other levels, in the financial categories only (see MORE_LEVELS); cutoff: stop at adverts older than this day
async function scanMore(headers, cutoff, jobs, model) {
  let n = 0;
  for (let p = 0; p < 30; p++) {
    const q = [...MORE_LEVELS.map((x) => 'positionLevels=' + encodeURIComponent(x)), ...MORE_CATS.map((x) => 'categories=' + encodeURIComponent(x))].join('&');
    const j = await getJson(`${API}/jobs?limit=100&page=${p}&salary=${MIN_SALARY}&${q}`, headers, 3), res = j.results || [];
    if (!p && (j.total || 0) > 6000) return -1;   // the feed ignored the question
    for (const x of res) {
      const r = parseJob(x, model), g = r && placeOf(r.co, (r.ci || [])[0], r.title);
      if (!g || g === 'big' || jobs.has(r.uuid)) continue;
      delete r.catNames; delete r.read; jobs.set(r.uuid, r); n++;
    }
    if (res.length < 100 || Math.min(...res.map((x) => dayNum((x.metadata || {}).newPostingDate) || 1e9)) < cutoff) break;
    await sleep(150);
  }
  return n;
}

/**
 * Read MyCareersFuture.
 *   prev: the previous jobs.json (object) or null. With prev and incremental=true, stops once postings are older
 *         than prev.updated minus one day and merges.
 * model: the classifier for the kind of work; newer: adverts first posted after this day also come back in `day`, as it read them.
 * Returns {jobs: Map uuid -> record, catNames: Map id -> name, day, mode, stats}.
 */
export async function scan({headers = {}, concurrency = 3, incremental = false, since = null, maxPages = Infinity, onStep = () => {}, model = null, newer = Infinity} = {}) {
  const day = [];   // adverts first posted after that day, for the classifier to learn from
  const jobs = new Map(), catNames = new Map();
  let pages = 0, seen = 0, kept = 0;
  const take = (res) => {
    for (const j of res) {
      seen++;
      const r = parseJob(j, model);
      if (!r) continue;
      if (r.read && r.orig > newer) day.push(r.read);
      delete r.read;
      for (const [id, name] of r.catNames) catNames.set(id, name);
      delete r.catNames;
      if (!jobs.has(r.uuid)) { jobs.set(r.uuid, r); kept++; }
    }
  };
  const first = await getJson(listUrl(0), headers);
  pages++;
  take(first.results || []);
  const total = first.total || 0;
  const last = Math.min(Math.ceil(total / 100) - 1, maxPages - 1);
  onStep(`total ${total}, ${last + 1} pages`);
  if (incremental) {
    // newest first: stop at the first page that reaches back before the day of the last update
    // (the UTC date of `since`, which is never later than its Singapore date)
    const cutoff = since ? dayNum(since) : 0;
    // read `concurrency` pages at a time until a page reaches back past the cutoff
    for (let p = 1, done = false; p <= last && !done; p += concurrency) {
      const batch = [];
      for (let q = p; q < p + concurrency && q <= last; q++) batch.push(getJson(listUrl(q), headers));
      for (const r of await Promise.all(batch)) {
        pages++;
        const res = r.results || [];
        take(res);
        const oldest = Math.min(...res.map((j) => dayNum((j.metadata || {}).newPostingDate) || 1e9));
        if (!res.length || oldest < cutoff) done = true;
      }
      onStep(`page ${Math.min(p + concurrency - 1, last) + 1}`);
    }
  } else {
    let next = 1, failed = 0;
    const worker = async () => {
      while (next <= last) {
        const p = next++;
        try { take((await getJson(listUrl(p), headers)).results || []); pages++; } catch (e) { failed++; }
        if (p % 25 === 0) onStep(`page ${p + 1} of ${last + 1}`);
        await sleep(150);
      }
    };
    await Promise.all(Array.from({length: concurrency}, worker));
    if (failed > Math.max(3, (last + 1) * 0.05)) throw new Error(failed + ' pages failed');
  }
  const more = await scanMore(headers, incremental && since ? dayNum(since) : 0, jobs, model).catch((e) => String(e.message));
  return {jobs, catNames, day, mode: incremental ? 'incremental' : 'full', stats: {total, pages, seen, kept, more}};
}

// how many months an internship takes, from its advert: [least, most] or null
const MONTHS_RX = [/(\d{1,2})\s*(?:-|–|to|~)\s*(\d{1,2})[\s-]*months?/i, /(?:minimum|min\.?|at least|commit(?:ment)? (?:of|to|for)|duration[^a-z0-9]{0,4}(?:of )?|period of|for)\s*(?:a )?(?:minimum (?:of )?)?(\d{1,2})\s*(?:full )?[\s-]*months?/i, /(\d{1,2})[\s-]*months?[\s-]*(?:full[- ]time )?(?:intern|attachment|period|commitment|duration|contract)/i];
function monthsOf(text, title = '') { const t = /(\d{1,2})\s*-?\s*months?/i.exec(title); if (t && +t[1] >= 1 && +t[1] <= 12) return [+t[1], +t[1]]; for (const rx of MONTHS_RX) { const m = rx.exec(text); if (m) { const a = +m[1], b = +(m[2] || m[1]); if (a >= 1 && a <= 12 && b >= a && b <= 18) return [a, b]; } } return null; }

// can it be done beside classes (part-time, or a few days a week), and does the advert say it can count for credit?
const PART_RX = /part[- ]?time|\b(?:[123]|one|two|three)(?: ?(?:-|to|–|or) ?(?:[34]|three|four))? ?(?:full |working )?days? (?:a|per|each|\/) ?week|\b(?:1[0-9]|20) ?(?:(?:-|to|–) ?\d+ )?hours? (?:a|per|\/) ?week/i, NOT_PART = /part[- ]?time (?:stud|course|degree|undergrad|uni)|\bno part[- ]?time|not (?:a |for )?part[- ]?time/i;
export const partTime = (text) => PART_RX.test(text) && !NOT_PART.test(text);
export const CREDIT_RX = /credit[- ]bearing|(?:for|academic|earn|receive|obtain) credits?\b|part of (?:their|your|the) (?:academic |school |university )?(?:curriculum|degree|course)|(?:school|university)[- ](?:required|mandated|accredited) (?:intern|attachment)/i;

/** One internship advert, or null. No lower limit on pay: interns are paid less than any work pass asks for. */
export function parseIntern(j, model = null) {
  const title = (j.title || '').trim(), types = (j.employmentTypes || []).map((e) => e.employmentType || '');
  if (!title || !types.some((t) => /intern|attachment/i.test(t))) return null;
  const meta = j.metadata || {}, onBehalf = meta.isPostedOnBehalf, co = (onBehalf && j.hiringCompany && j.hiringCompany.name && !meta.isHideHiringEmployerName ? j.hiringCompany.name : (j.postedCompany || {}).name) || '';
  const text = title + ' . ' + decode(j.description) + ' . ' + decode(j.otherRequirements), who = whoMayApply(text), pay = monthly(j.salary);
  let flags = who.local ? F.LOCAL : who.localish ? F.LOCALISH : 0;
  if (onBehalf || AGENCY_RX.test(co) || EA_RX.test(text)) flags |= F.AGENCY;
  if (salesText(text, title, co)) flags |= F.SALES;
  if (CONTACT_RX.test(text)) flags |= F.CONTACT;
  const ci = aboutCo(j, co), kind = model ? readKind(model, {title, text: bodyOf(j), co, ssic: (ci || [])[0], intern: true}) : null;
  return {id: 'mcf:' + j.uuid, title, co, ci, wk: kind ? kind.wk : null, sv: kind ? kind.v : null, flags, pt: partTime(text), cr: CREDIT_RX.test(text), mature: /mid-career pathways|career conversion programme|mature mid-career/i.test(text), pay: pay && pay[1] <= 5000 ? pay : null, mo: monthsOf(text, title), cats: (j.categories || []).map((c) => c.id).filter((x) => x != null),
    skills: (j.skills || []).map((s) => (s.skill || '').trim()).filter(Boolean).slice(0, 15), posted: meta.newPostingDate || '', expiry: dayNum(meta.expiryDate), langs: langsNeeded(text), url: `https://www.mycareersfuture.gov.sg/job/${j.uuid}`};
}

/** Internships on the portal: the same feed, asked for this one type. null when the feed did not answer the question. */
export async function scanInterns({headers = {}, maxPages = 40, model = null} = {}) {
  const out = new Map(); let total = 0;
  for (let p = 0; p < maxPages; p++) {
    const j = await getJson(`${API}/jobs?limit=100&page=${p}&employmentTypes=${encodeURIComponent('Internship/Attachment')}`, headers, 3), res = j.results || [];
    total = j.total || total;
    const got = res.map((x) => parseIntern(x, model)).filter(Boolean);
    if (!p && got.length < res.length * 0.8) return null;   // the feed ignored the question and sent all jobs
    for (const r of got) out.set(r.id, r);
    if (res.length < 100) break;
    await sleep(150);
  }
  return {total, list: [...out.values()]};
}

/** Merge an incremental scan into the previous records and drop expired postings. */
export function merge(prevJobs, fresh, today) {
  const t = dayNum(today);
  const out = new Map();
  for (const [k, v] of prevJobs) if (!v.expiry || v.expiry >= t) out.set(k, v);
  for (const [k, v] of fresh) out.set(k, v);
  return out;
}

/** Compact jobs.json: dictionaries for companies and skills, one array per job. */
export function pack(jobs, catNames, info) {
  const cos = [], coIdx = new Map(), skills = [], skIdx = new Map(), about = [];
  const id = (map, list, s) => { let i = map.get(s); if (i == null) { i = list.length; list.push(s); map.set(s, i); } return i; };
  const rows = [...jobs.values()].sort((a, b) => b.posted - a.posted || (a.uuid < b.uuid ? -1 : 1)).map((r) => [
    r.uuid, r.title, id(coIdx, cos, r.co), r.mn, r.mx, r.exp, r.eqa, r.flags, r.cats,
    r.skills.map((s) => id(skIdx, skills, s)), r.posted, r.expiry, r.langs.join(','), r.certs.join(','), r.apps, r.fp || '', r.by || '', r.rep || 0, r.orig || 0, r.vac || 1, r.wk ? r.wk.map(([k, p]) => KINDS.indexOf(k) * 100 + p) : 0, ...(r.sv ? [r.sv.join(' ')] : [])]);
  // the employer's industry code, staff and website, in the order of `cos`
  for (const r of jobs.values()) { const i = coIdx.get(r.co); if (r.ci && (!about[i] || r.ci[1] > about[i][1])) about[i] = r.ci; }
  for (let i = 0; i < cos.length; i++) about[i] = about[i] || 0;
  return {v: 6, ...info, levels: LEVELS, minSalary: MIN_SALARY, maxExp: MAX_EXP, day0: '2020-01-01',
    cats: [...catNames.entries()].sort((a, b) => a[0] - b[0]), cos, about, skills, rows};
}

/** Expand a packed jobs.json back into records (used for incremental runs). */
export function unpack(data) {
  const m = new Map();
  for (const r of (data && data.rows) || []) {
    m.set(r[0], {uuid: r[0], title: r[1], co: data.cos[r[2]], ci: (data.about || [])[r[2]] || null, mn: r[3], mx: r[4], exp: r[5], eqa: r[6], flags: r[7], cats: r[8],
      skills: r[9].map((i) => data.skills[i]), posted: r[10], expiry: r[11], langs: r[12] ? r[12].split(',') : [], certs: r[13] ? r[13].split(',') : [], apps: r[14] || 0,
      fp: r[15] || '', by: r[16] || '', rep: r[17] || 0, orig: r[18] || 0, vac: r[19] || 1,
      wk: Array.isArray(r[20]) ? r[20].map((n) => [KINDS[Math.floor(n / 100)], n % 100]) : null, sv: r[21] ? r[21].split(' ') : null});
  }
  return m;
}

/** Per-category counts for the chart, and one history point per day. */
export function marketStats(jobs) {
  const by = new Map();
  for (const r of jobs.values()) {
    for (const c of r.cats) {
      const s = by.get(c) || {n: 0, open: 0, fresh: 0, mids: []};
      s.n++;
      if (!(r.flags & F.LOCAL)) s.open++;
      if (r.exp != null && r.exp <= 1) s.fresh++;
      s.mids.push((r.mn + r.mx) / 2);
      by.set(c, s);
    }
  }
  return [...by.entries()].sort((a, b) => a[0] - b[0]).map(([c, s]) => {
    s.mids.sort((a, b) => a - b);
    return [c, s.n, s.open, s.fresh, Math.round(s.mids[Math.floor(s.mids.length / 2)] || 0)];
  });
}

// s: 1 marks points counted without the sales jobs the site leaves out (lib/sales.mjs); older points are dropped
export function appendHistory(history, date, jobs, keep = 400) {
  let n = 0, open = 0, fresh = 0;
  for (const r of jobs.values()) { n++; if (!(r.flags & F.LOCAL)) open++; if (r.exp != null && r.exp <= 1) fresh++; }
  const h = (history || []).filter((x) => x.d !== date && x.open != null && x.s === 1);
  h.push({d: date, n, open, fresh, s: 1});
  return h.slice(-keep);
}
