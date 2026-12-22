// MyCareersFuture scraper used by the GitHub Actions job (scripts/refresh.mjs, Node 20+).
//
// What it collects: every live posting on MyCareersFuture (the Singapore government job portal, where employers must
// advertise before applying for an Employment Pass or S Pass) that
//   - is at Fresh/entry level, Junior Executive, Executive or Professional level,
//   - pays up to at least S$3,600 a month (the lowest S Pass salary from 2027; a lower job cannot support a pass),
//   - asks for at most MAX_EXP years of experience,
//   - is full-time, permanent or contract (internships, part-time and commission-only agent roles are dropped).
// Each posting keeps the employer's skill tags plus what its description says about languages, certificates,
// "Singaporeans only" and visa sponsorship.
//
// MyCareersFuture lists jobs newest first. A full scan reads every page; an incremental scan reads only the pages
// posted since the last run and merges them into the previous data.

export const API = 'https://api.mycareersfuture.gov.sg/v2';
export const LEVELS = ['Fresh/entry level', 'Junior Executive', 'Executive', 'Professional'];
export const MIN_SALARY = 3600;
export const MAX_EXP = 3;
export const DAY0 = Date.UTC(2020, 0, 1);

// flags (bit mask)
export const F = {LOCAL: 1, LOCALISH: 2, PASSOK: 4, NOSPONSOR: 8, PERM: 16, CONTRACT: 32, FRESH: 64, AGENCY: 128, HIDDENCO: 256};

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

const LOCAL_RX = [
  /\b(?:singapore(?:an)?s?|singapore citizens?|sc)\s*(?:\/|or|and|&)\s*(?:spr|prs?|permanent residents?)\s*(?:are\s+)?only\b/i,
  /\bonly\s+(?:open\s+to\s+|for\s+|accept(?:ing)?\s+)?(?:singapore(?:an)?s?|singapore citizens?|sc|local candidates?)\b/i,
  /\b(?:singapore(?:an)?s?|singapore citizens?|sc)\s+only\b/i,
  /\b(?:open|applicable|available)\s+(?:only\s+)?to\s+(?:singapore(?:an)?s?|singapore citizens?|sc)(?:\s*(?:\/|and|or|&)\s*(?:spr|prs?|permanent residents?))?\s+only\b/i,
  /\bmust\s+be\s+(?:a\s+)?(?:singapore(?:an)?|singapore citizen|sc|spr|singapore permanent resident)\b/i,
  /\b(?:no|not open to)\s+(?:foreigners?|work pass holders?|ep holders?|s ?pass holders?)\b/i,
  /\blocals?\s+only\b/i,
];
const LOCALISH_RX = /\b(?:singapore(?:an)?s?|singapore citizens?|sc)\s*(?:\/|or|and|&)\s*(?:spr|prs?|permanent residents?)\b/i;
const PASSOK_RX = /(?:employment pass|\bep\b|s ?pass|work pass|visa)(?: holders?)?(?: are| is)? (?:welcome|accepted|considered|can apply|may apply|sponsorship (?:is )?(?:available|provided))|(?:we|company) (?:will|can) sponsor|open to (?:all )?nationalit|all nationalities|foreigners? (?:are )?(?:welcome|may apply|can apply)/i;
const NOSPONSOR_RX = /no (?:visa |work pass |ep |employment pass )?sponsorship|not (?:able|in a position) to sponsor|unable to (?:provide )?sponsor|(?:does|do|will) not (?:provide|offer|support) (?:any )?(?:visa|work pass|sponsorship)|without (?:the need for )?sponsorship/i;
const FRESH_RX = /fresh grad|fresh graduates?|graduating students?|recent graduates?|entry[- ]level|no (?:prior |working |work |relevant )?experience (?:is )?(?:required|needed|necessary)|0\s*(?:-|to)\s*[12] years?|graduates are welcome/i;

// titles that are never a fit: internships, part-time, and commission-based agent roles
const DROP_TITLE = /\b(?:interns?|internship|summer analyst|industrial attachment|part[- ]time|(?:insurance|financial|wealth)\s+(?:agents?|consultants?|advis[eo]rs?|planners?|services consultants?|representatives?)|financial planning (?:consultant|associate|executive)s?|unit managers?|(?:real estate|property|housing)\s+(?:agents?|salesperson|negotiators?|consultants?)|remisiers?|trading representatives?|dealer representatives?|brand ambassadors?|promoters?|roadshow)\b/i;
const AGENCY_RX = /recruit|staffing|personnel|manpower|adecco|randstad|persolkelly|persol|kelly services|hays|michael page|robert walters|robert half|morgan mckinley|talent|search|placement|\bhr\b|employment|resources? centre|people ?profilers|peoplebank|consultancy|achieve career|gmp |recruitfirst|trust recruit|good job|links international|gravitas|scientec|search ?index|capita|manpowergroup|\beque\b|ambition|d ?l resources|\bstaff|outsourc|hudson|kerry consulting|charterhouse|cornerstone global|morgan philips|bgc group|beathchapman|quess|jac recruitment|pasona|primestaff|workforce|\bjobs?\b|jobster|wecruit|careers\b|flintex/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const decode = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
export const dayNum = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - DAY0) / 864e5) : 0; };
export const sgDate = (d = new Date()) => new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 10);

function langsNeeded(text) {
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
export function parseJob(j) {
  const title = (j.title || '').trim();
  if (!title || DROP_TITLE.test(title)) return null;
  const types = (j.employmentTypes || []).map((e) => e.employmentType || '');
  if (types.length && !types.some((t) => /full time|permanent|contract/i.test(t))) return null;
  const pay = monthly(j.salary);
  if (!pay || pay[1] < MIN_SALARY) return null;
  const [mn, mx] = pay;
  if ((mn <= 3000 && mx >= 2 * mn) || mx >= 3 * mn) return null;   // commission-style ranges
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
  const text = title + ' . ' + decode(j.description) + ' . ' + decode(j.otherRequirements);
  if (LOCAL_RX.some((rx) => rx.test(text))) flags |= F.LOCAL;
  else if (LOCALISH_RX.test(text)) flags |= F.LOCALISH;
  if (PASSOK_RX.test(text)) flags |= F.PASSOK;
  if (NOSPONSOR_RX.test(text)) flags |= F.NOSPONSOR;
  if (types.some((t) => /permanent|full time/i.test(t))) flags |= F.PERM;
  if (types.some((t) => /contract|temporary/i.test(t)) && !types.some((t) => /permanent/i.test(t))) flags |= F.CONTRACT;
  if (FRESH_RX.test(text) || exp === 0) flags |= F.FRESH;
  const eqa = /^\d{2}$/.test(String(j.ssecEqa || '')) ? +j.ssecEqa : 0;
  const certs = Object.entries(CERT_RX).filter(([, rx]) => rx.test(text)).map(([c]) => c);
  return {
    uuid: j.uuid, title, co, mn, mx, exp: exp == null ? null : exp, eqa, flags,
    cats: (j.categories || []).map((c) => c.id).filter((x) => x != null),
    skills: (j.skills || []).map((s) => (s.skill || '').trim()).filter(Boolean).slice(0, 15),
    posted: dayNum(meta.newPostingDate), expiry: dayNum(meta.expiryDate),
    langs: langsNeeded(text), certs, apps: meta.totalNumberJobApplication || 0,
    catNames: (j.categories || []).map((c) => [c.id, c.category]),
  };
}

async function getJson(url, headers, retries = 5) {
  for (let a = 0; ; a++) {
    try {
      const r = await fetch(url, {headers});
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

/**
 * Read MyCareersFuture.
 *   prev: the previous jobs.json (object) or null. With prev and incremental=true, stops once postings are older
 *         than prev.updated minus one day and merges.
 * Returns {jobs: Map uuid -> record, catNames: Map id -> name, mode, stats}.
 */
export async function scan({headers = {}, concurrency = 3, incremental = false, since = null, maxPages = Infinity, onStep = () => {}} = {}) {
  const jobs = new Map(), catNames = new Map();
  let pages = 0, seen = 0, kept = 0;
  const take = (res) => {
    for (const j of res) {
      seen++;
      const r = parseJob(j);
      if (!r) continue;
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
  return {jobs, catNames, mode: incremental ? 'incremental' : 'full', stats: {total, pages, seen, kept}};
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
  const cos = [], coIdx = new Map(), skills = [], skIdx = new Map();
  const id = (map, list, s) => { let i = map.get(s); if (i == null) { i = list.length; list.push(s); map.set(s, i); } return i; };
  const rows = [...jobs.values()].sort((a, b) => b.posted - a.posted || (a.uuid < b.uuid ? -1 : 1)).map((r) => [
    r.uuid, r.title, id(coIdx, cos, r.co), r.mn, r.mx, r.exp, r.eqa, r.flags, r.cats,
    r.skills.map((s) => id(skIdx, skills, s)), r.posted, r.expiry, r.langs.join(','), r.certs.join(','), r.apps]);
  return {v: 3, ...info, levels: LEVELS, minSalary: MIN_SALARY, maxExp: MAX_EXP, day0: '2020-01-01',
    cats: [...catNames.entries()].sort((a, b) => a[0] - b[0]), cos, skills, rows};
}

/** Expand a packed jobs.json back into records (used for incremental runs). */
export function unpack(data) {
  const m = new Map();
  for (const r of (data && data.rows) || []) {
    m.set(r[0], {uuid: r[0], title: r[1], co: data.cos[r[2]], mn: r[3], mx: r[4], exp: r[5], eqa: r[6], flags: r[7], cats: r[8],
      skills: r[9].map((i) => data.skills[i]), posted: r[10], expiry: r[11], langs: r[12] ? r[12].split(',') : [], certs: r[13] ? r[13].split(',') : [], apps: r[14] || 0});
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

export function appendHistory(history, date, jobs, keep = 400) {
  let n = 0, open = 0, fresh = 0;
  for (const r of jobs.values()) { n++; if (!(r.flags & F.LOCAL)) open++; if (r.exp != null && r.exp <= 1) fresh++; }
  const h = (history || []).filter((x) => x.d !== date && x.open != null);
  h.push({d: date, n, open, fresh});
  return h.slice(-keep);
}
