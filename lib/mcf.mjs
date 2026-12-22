// MyCareersFuture scraper shared by the GitHub Actions job (scripts/refresh.mjs, Node 20)
// and by the page's optional live refresh (through a proxy, see worker/proxy.js).
//
// What it collects: entry-level postings (Fresh/entry level, Junior Executive, Executive) in eight
// directions that suit a finance graduate, drops titles that never suit (senior roles, internships,
// engineering, commission-based sales and agency roles, other foreign languages), then reads each
// remaining posting's detail page for the experience requirement and what the job description asks for.
//
// Output rows: [uuid, direction, title, company, min salary, max salary, years of experience,
//               P/C/O (permanent / contract / other), posted date, JD codes "a,b,c", mandarin 0/1, python-or-sql 0/1]

export const DIRECTIONS = [
  ['K', ['compliance', 'kyc', 'aml', 'anti-money laundering', 'due diligence', 'onboarding', 'financial crime', 'sanctions'], /\b(kyc|aml|anti-money|compliance|onboarding|due diligence|cdd|edd|financial crime|sanctions?|screening|regulatory)\b/i],
  ['B', ['settlement', 'fund operations', 'treasury', 'investment', 'operations analyst', 'middle office', 'custody', 'securities', 'banking operations', 'payments', 'reconciliation'], /\b(settlements?|funds?|treasury|investments?|middle office|back office|custody|reconciliation|securities|payments?|banking|bank|wealth|asset|trade support|loans?|derivatives?|clearing)\b/i],
  ['R', ['credit', 'risk analyst', 'risk', 'fraud'], /\b(risk|credit|underwrit\w*|fraud)\b/i],
  ['F', ['financial analyst', 'finance analyst', 'financial planning', 'fp&a', 'commercial finance'], /\b(financial|finance|fp&a|fp & a|budget\w*|planning|commercial analyst|costing)\b/i],
  ['T', ['trade finance', 'trade operations', 'commodity', 'commodities', 'trading operations'], /\b(trade|trading|commodit\w*|chartering|bunker\w*|freight|letters? of credit|documentary)\b/i],
  ['D', ['data analyst', 'reporting analyst', 'business intelligence', 'analytics'], /\b(data|analytics|reporting|insights?|business intelligence)\b/i],
  ['E', ['sustainability', 'esg', 'climate', 'carbon'], /\b(esg|sustainab\w*|climate|carbon|environment\w*)\b/i],
  ['G', ['graduate programme', 'graduate', 'management associate', 'management trainee'], /\b(graduate|management associate|management trainee|trainee|fresh grad\w*)\b/i],
];

const FINCO = /bank|capital|securities|asset|fund|financ|invest|wealth|trust|insurance|exchange|markets|brokin|payment/i;
const BANK_TITLE = /\b(settlements?|funds?|treasury|investments?|middle office|custody|securities|banking|wealth|derivatives?|clearing)\b/i;
// graduate programmes only count when they sit in finance or business
const GBIZ = /financ|bank|account|audit|risk|compliance|treasury|invest|analyst|operations|business|commercial|strategy|data|trading|capital|markets|wealth|fund|consult|supply|procurement/i;
// seniority and unrelated words: dropped unless the title says it hires new graduates, or hires at both levels ("Executive / Senior Executive")
const BAD = /\b(senior|snr|sr\.?(?!&)|manager|mgr|vp|vice president|avp|director|head|lead|principal|chief|business partner|experienced|expert|intern|internship|engineer|developer|data scientist|scientist|machine learning|quant|quantitative|software|devops|architect|accountant|tax|financial consultant|financial adviser|financial advisor|financial planner|insurance|wealth planner|(?:sales|marketing) (?:executive|representative|consultant|specialist|manager|officer)|business development|real estate|property|teacher|tutor|nurse|driver|chef|receptionist|customer service|call centre|recruiter|hr|human resource|admin assistant|secretary|personal assistant|legal counsel|lawyer|counsel|japanese|korean|thai|vietnamese|bahasa|indonesian|tagalog|german|french|spanish|arabic|hindi)\b/i;
const JUNIOR = /graduate|fresh|entry[- ]level|junior|new analyst|trainee|management associate/i;
// always dropped
const HARD = /\b(intern|internship|engineer|developer|data scientist|scientist|machine learning|quant|quantitative|software|devops|relationship manager|japanese|korean|thai|vietnamese|bahasa|indonesian|tagalog|german|french|spanish|arabic|hindi|insurance|financial consultant|financial adviser|financial advisor|financial planner|wealth planner|(?:sales|marketing) (?:executive|representative|consultant|specialist|manager|officer)|business development|real estate|property|nurse|teacher|tutor|chef|psycholog\w*|therap\w*|pharmac\w*|technician|designer|clinical|medical|dental|radiograph\w*|laborator\w*|architect|lawyer|counsel|recruit\w*|career switch|financial representative|financial services consultant|life|brand crew|promoter|business trainee|summer|(?:investment|wealth|financial|insurance) (?:consultants?|advis[eo]rs?|planners?|planning (?:consultants?|associates?|trainees?)|managers?|executives?|trainees?|services consultants?)|ambassadors?|remisiers?|trading representatives?|dealer representatives?)\b/i;
const DUAL = /(executive|associate|analyst|officer|specialist)\s*\/\s*(senior|snr|sr)\b|^\s*senior\s*\//i;
// pay ranges typical of commission-based agency roles, and agency "graduate" schemes
const COMM = /wealth|advis|financial|insurance|life/i;
const G_AGENCY = /advis|wealth|financial pte|life|organi[sz]ation|\borg\b|marketing/i;

// what job descriptions ask for: [code, pattern]; the page turns these into skill shares per direction
export const KW = [
  ['excel', /\bexcel\b/i], ['xladv', /pivot|vlookup|xlookup|\bmacros?\b/i], ['vba', /\bvba\b/i], ['sql', /\bsql\b/i], ['python', /\bpython\b/i],
  ['pbi', /power\s?bi/i], ['tableau', /tableau/i], ['bbg', /bloomberg/i], ['sap', /\bsap\b/i], ['erp', /\boracle\b|\berp\b|netsuite/i], ['ppt', /powerpoint|\bppt\b/i],
  ['tradesys', /murex|calypso|\baladdin\b/i], ['swift', /\bswift\b/i], ['screen', /world-?check|actimize|lexis ?nexis|dow jones|refinitiv/i],
  ['cfa', /\bcfa\b/i], ['frm', /\bfrm\b/i], ['cams', /acams|\bcams\b/i], ['ica', /international compliance association|\bica (?:certificate|diploma|qualification)/i],
  ['acca', /\bacca\b|\bcpa\b|chartered accountant|\bisca\b/i], ['cmfas', /cmfas/i], ['ibf', /\bibf\b/i],
  ['kyc', /\bkyc\b|\bcdd\b|\bedd\b|due diligence/i], ['aml', /\baml\b|anti-money|\bcft\b|sanction/i], ['mas', /\bmas\b|monetary authority/i],
  ['fsa', /financial statement|balance sheet|ratio analysis|financial analysis/i], ['model', /financial model|modell?ing|valuation|\bdcf\b/i],
  ['budget', /budget|forecast/i], ['recon', /reconcil/i], ['settle', /settlement|trade life ?cycle|clearing|custody/i],
  ['mkts', /derivative|foreign exchange|\bfx\b|fixed income|\bbonds?\b|equities/i], ['credit', /credit (?:analysis|assessment|review|evaluation)|underwrit/i],
  ['risk', /risk management|market risk|credit risk|operational risk|risk assessment/i], ['tf', /letters? of credit|\blcs?\b|trade finance|documentary/i],
  ['ifrs', /ifrs|general ledger|journal entr|accounting standard/i], ['dataviz', /data analy|visuali[sz]|dashboard/i],
  ['esgfw', /\bgri\b|tcfd|issb|sasb|carbon accounting|\bghg\b|greenhouse/i], ['process', /process improvement|automation|streamlin/i],
  ['comm', /communication/i], ['detail', /attention to detail|detail[- ]oriented|meticulous/i], ['team', /team player|teamwork|in a team/i],
  ['stake', /stakeholder/i], ['analytic', /analytical/i], ['deadline', /deadline|time management|multi-?task|fast[- ]paced/i],
  ['mandarin', /mandarin|chinese|普通话|中文/i], ['cantonese', /cantonese/i],
  ['degree', /degree|bachelor/i], ['findeg', /(?:degree|bachelor)[^.]{0,60}(?:finance|accounting|accountancy|economics|business)/i],
  ['freshok', /fresh grad|fresh graduates|no (?:prior )?experience|entry[- ]level|graduates are welcome/i],
  ['local', /singaporeans?\s*(?:\/|or|and|&)\s*(?:spr|prs?|permanent residents?)\b|\b(?:sg|sc)\s*\/\s*(?:spr|pr)\b|citizens?\s*(?:and|or|\/|&)\s*(?:prs?|permanent residents?)|only\s+singaporeans?|singaporeans?\s+only|local candidates only/i],
  ['nosponsor', /no (?:visa |work pass )?sponsorship|not (?:able|in a position) to sponsor|unable to sponsor|does not (?:provide|offer) (?:visa|sponsorship)/i],
  ['passok', /(?:employment pass|\bep\b|s ?pass|work pass)(?: holders?)?(?: are)? (?:welcome|accepted|can apply|may apply)|open to (?:all )?nationalit|all nationalities/i],
];

export function bad(title) {
  const t = title || '';
  if (HARD.test(t)) return true;
  if (!BAD.test(t)) return false;
  if (JUNIOR.test(t)) return false;
  if (DUAL.test(t) && !BAD.test(t.replace(/\b(senior|snr|sr)\b/ig, ' '))) return false;
  return true;
}

const companyOf = (j) => (j.postedCompany && j.postedCompany.name) || '';
const mid = (s) => (s && s.minimum && s.maximum) ? (s.minimum + s.maximum) / 2 : null;
function commission(j) {
  const s = j.salary;
  if (!(s && s.minimum && s.maximum)) return false;
  return (s.minimum <= 3000 && s.maximum >= 2 * s.minimum) || (s.maximum >= 2.2 * s.minimum && COMM.test((j.title || '') + ' ' + companyOf(j)));
}
export function suitable(j, code) {
  const co = companyOf(j);
  return !bad(j.title) && !commission(j) && !(code === 'G' && G_AGENCY.test(co) && !/bank|broker|trust/i.test(co));
}
function inDirection(j, code, re) {
  const t = j.title || '', co = companyOf(j);
  return re.test(t) && (code !== 'B' || BANK_TITLE.test(t) || FINCO.test(co)) && (code !== 'G' || GBIZ.test(t) || FINCO.test(co));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJson(url, opts, retries) {
  for (let a = 0; ; a++) {
    try {
      const r = await fetch(url, opts);
      if (r.ok) return await r.json();
      if (a >= retries || (r.status < 500 && r.status !== 429)) throw new Error('HTTP ' + r.status + ' for ' + url);
    } catch (e) {
      if (a >= retries) throw e;
    }
    await sleep(1000 * (a + 1) * (a + 1));
  }
}

/**
 * Collect today's listings.
 * api: base URL of the MyCareersFuture API, or of a proxy in front of it.
 * headers: extra request headers (Node can send the site's origin; a browser cannot).
 * onStep: progress callback with a short text.
 */
export async function refresh({api = 'https://api.mycareersfuture.gov.sg/v2', headers = {}, concurrency = 4, retries = 3, onStep = () => {}} = {}) {
  const levels = ['Fresh/entry level', 'Junior Executive', 'Executive'];
  const seen = new Map(), groupSets = {};
  let searches = 0;
  for (const [code, keywords, re] of DIRECTIONS) {
    groupSets[code] = new Map();
    for (const kw of keywords) {
      for (let page = 0; page < 6; page++) {
        onStep(`搜索 ${code} · ${kw} · 第 ${page + 1} 页`);
        const r = await getJson(api + '/search?limit=100&page=' + page, {method: 'POST', headers: {'content-type': 'application/json', ...headers},
          body: JSON.stringify({search: kw, positionLevels: levels, sortBy: ['new_posting_date']})}, retries);
        searches++;
        const res = (r && r.results) || [];
        for (const j of res) {
          if (!inDirection(j, code, re)) continue;
          groupSets[code].set(j.uuid, j);
          if (!seen.has(j.uuid)) seen.set(j.uuid, {j, g: code});
        }
        if (!res.length || (page + 1) * 100 >= (r.total || 0)) break;
      }
    }
  }
  // market: [code, entry-level postings in this direction, of which suitable, suitable & midpoint >= 4000, suitable & midpoint >= 3600]
  const market = DIRECTIONS.map(([code]) => {
    const all = [...groupSets[code].values()], ok = all.filter((j) => suitable(j, code));
    return [code, all.length, ok.length, ok.filter((j) => (mid(j.salary) || 0) >= 4000).length, ok.filter((j) => (mid(j.salary) || 0) >= 3600).length];
  });
  const eligible = [...seen.values()].filter(({j, g}) => (mid(j.salary) || 0) >= 3600 && suitable(j, g));
  const rows = [], skillAgg = {};
  let next = 0, failed = 0;
  const worker = async () => {
    while (next < eligible.length) {
      const {j, g} = eligible[next++];
      onStep(`读取职位详情 ${next}/${eligible.length}`);
      let d;
      try { d = await getJson(api + '/jobs/' + j.uuid, {headers}, retries); } catch (e) { failed++; continue; }
      const exp = d.minimumYearsExperience;
      if (exp == null || exp > 2) continue;
      const tags = (d.skills || []).map((x) => x.skill).filter(Boolean);
      const text = (j.title || '') + ' ' + String(d.description || '').replace(/<[^>]+>/g, ' ') + ' ' + tags.join(' ; ');
      const agg = skillAgg[g] || (skillAgg[g] = {});
      for (const t of tags) agg[t] = (agg[t] || 0) + 1;
      const et = (j.employmentTypes || []).map((e) => e.employmentType).join('/');
      rows.push([j.uuid, g, j.title, companyOf(j), j.salary.minimum, j.salary.maximum, exp,
        /permanent|full time/i.test(et) ? 'P' : /contract|temporary|freelance/i.test(et) ? 'C' : 'O',
        (j.metadata && j.metadata.newPostingDate) || '', KW.filter(([, re]) => re.test(text)).map(([c]) => c).join(','),
        /mandarin|chinese|中文|普通话|bilingual/i.test(text) ? 1 : 0, /python|\bsql\b/i.test(text) ? 1 : 0]);
    }
  };
  await Promise.all(Array.from({length: concurrency}, worker));
  rows.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const skills = Object.fromEntries(Object.entries(skillAgg).map(([g, m]) => [g, Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 30)]));
  const now = new Date();
  return {
    date: new Date(now.getTime() + 8 * 3600e3).toISOString().slice(0, 10),   // Singapore date
    updated: now.toISOString(),
    market, rows, skills,
    stats: {searches, scanned: seen.size, eligible: eligible.length, detailFailed: failed},
  };
}

/** Append today's totals to the history kept in data/market.json (one entry per day, newest last). */
export function appendHistory(history, result, keep = 400) {
  const h = (history || []).filter((x) => x.d !== result.date);
  h.push({d: result.date, e: result.market.reduce((s, m) => s + m[2], 0), v: result.market.reduce((s, m) => s + m[3], 0), n: result.rows.length});
  return h.slice(-keep);
}
