// SMU Master of IT in Business (MITB): the two tracks this site is about, Data Science & Analytics (DA) and Financial Technology &
// Analytics (FTA), and which job titles lead from each. Shared by the main page, the CV page and the daily run (the build copies this
// file in). No AI service: fixed facts and rules.
//
// Facts come from SMU:
//   - core courses: "Graduation Requirements" of each track on the MITB programme page (checked December 2026);
//   - employed within 6 months and average starting pay a year: MITB Employment Report, Class of 2024 (the report heads its
//     pay table "Class of 2023 cohort");
//   - both tracks have the same entry requirements, students pick the track at enrolment and may switch once, with approval.
export const MITB = 'smu-master-of-it-in-business-mitb';
export const TRACK_FACTS = {
  report: 'https://masters.smu.edu.sg/sites/masters.smu.edu.sg/files/2025-07/MITB%20Employment%20Brochure-2025-Fi.pdf',
  page: 'https://masters.smu.edu.sg/programme/master-of-it-in-business',
  sgShare: 75, payAll: 77260, yearsAvg: 5.1,
  common: ['Computational Thinking with Python', 'Statistical Thinking for Data Science', 'Spreadsheet Modelling for Decision Making'],
};
// s: the short name; code: how much programming the core courses need (1 little, 2 some, 3 a lot); q: job titles to search for;
// qi: the same for internships
export const MITB_TRACKS = [
  {k: 'fta', s: 'FTA', en: 'Financial Technology & Analytics', zh: '金融科技与分析', emp: 89, pay: 69941, code: 1,
    gist: ['How banks and payment firms work: customer checks, payments, risk, with data as the tool.', '学银行和支付公司怎么运作：查客户、付款、风险，数据是工具。'],
    q: ['KYC Analyst', 'AML Analyst', 'Payment Operations', 'Settlement Analyst', 'Risk Analyst'], qi: ['Compliance Intern', 'KYC Intern', 'Payment Operations Intern', 'Risk Intern'],
    core: ['Digital Banking & Trends', 'Digital Payments & Innovations', 'RiskTech & RegTech', 'Fintech Innovations & Startups']},
  {k: 'dsa', s: 'DA', en: 'Data Science & Analytics', zh: '数据科学与分析', emp: 90, pay: 76341, code: 2,
    gist: ['How to turn data into decisions, in any industry: databases, dashboards, prediction models.', '学怎么用数据帮公司做决定，什么行业都行：数据库、报表、预测模型。'],
    q: ['Data Analyst', 'Business Intelligence Analyst', 'Reporting Analyst', 'Junior Data Scientist'], qi: ['Data Analyst Intern', 'Data Analytics Intern', 'Business Intelligence Intern'],
    core: ['Data Analytics Lab', 'Data Science for Business', 'Applied Machine Learning', 'Query Processing & Optimisation']},
];

// ---- which track suits someone better ----
// The site's rule is "first the chance of staying in Singapore". So it starts from today's openings that someone in this situation
// could really get (market: {k: {real, site}}, worked out by the main page every time the data changes): twice as many are worth a
// point and a half, and each level of programming still to learn leaves less than half of them within reach. Then come how the track
// fits the bachelor's field, the work, what they marked on the job list (taste, from -1 to 1) and, as a smaller part, SMU's outcomes.
// mk: biz, cs, eng, math or other. ind: aviation, banking, tech or ''.
const BY_MAJOR = {biz: {fta: 0.6, dsa: 0.4}, cs: {dsa: 0.6, fta: 0.3}, eng: {dsa: 0.5, fta: 0.2}, math: {dsa: 0.6, fta: 0.4}, other: {dsa: 0.3, fta: 0.3}};
const BY_WORK = {aviation: {dsa: 0.3, fta: 0.2}, banking: {fta: 0.6, dsa: 0.2}, tech: {dsa: 0.3, fta: 0.1}};
// typed skills that mean someone can already program a little
const CODES = /^(?:python|r|r (?:language|programming|studio)|rstudio|sql|mysql|sas|stata|matlab|vba|java|javascript|typescript|c\+\+|c#|c|go|golang|scala|julia)$/i;
export function rankTracks({mk = 'other', tools = [], ind = '', market = null, taste = null} = {}) {
  const base = {cs: 3, eng: 2, math: 2}[mk] || 1;
  const have = Math.min(3, base + (base < 3 && tools.some((t) => CODES.test(String(t).trim())) ? 1 : 0));
  const amount = (k) => { const m = market && market[k]; return m ? (m.real || 0) + 0.5 * (m.site || 0) : 0; };
  const real = (k) => ((market && market[k]) || {}).real || 0, byReal = MITB_TRACKS.map((t) => t.k).sort((a, b) => real(b) - real(a) || amount(b) - amount(a));
  return MITB_TRACKS.map((t) => {
    const gap = Math.max(0, t.code - have), byMajor = (BY_MAJOR[mk] || BY_MAJOR.other)[t.k] || 0, byWork = (BY_WORK[ind] || {})[t.k] || 0, liked = (taste && taste[t.k]) || 0;
    const score = (market ? 1.5 * Math.log2(1 + amount(t.k) * 0.45 ** gap) : 0) + byMajor + byWork - 0.3 * gap + liked + (t.emp - 90) / 40 + (t.pay - 76000) / 100000;
    return {k: t.k, gap, score: Math.round(score * 100) / 100, major: byMajor >= 0.5, work: byWork >= 0.3, liked: liked >= 0.25, place: market ? byReal.indexOf(t.k) + 1 : null};
  }).sort((a, b) => b.score - a.score);
}
/** Why a track fits or not, in one line: [English, Chinese]. */
export function trackWhy(r, {mk = 'other', ind = ''} = {}) {
  const en = [], zh = [], add = (a, b) => { en.push(a); zh.push(b); };
  if (r.place === 1) add('more openings you could really get today', '今天你真能拿到的职位更多');
  if (r.major) add({biz: 'fits a business or finance degree', cs: 'fits your computing degree', eng: 'fits your engineering degree', math: 'fits your maths degree', other: 'open to any degree'}[mk], {biz: '和商科、金融本科接得上', cs: '和计算机本科接得上', eng: '和工科本科接得上', math: '和数学本科接得上', other: '不挑本科专业'}[mk]);
  if (r.work) add(ind === 'aviation' ? 'flight delays and passenger flow are ready-made data for a project' : ind === 'banking' ? 'your finance work counts directly' : 'your tech work counts directly', ind === 'aviation' ? '机场的延误和客流正好拿来做数据项目' : ind === 'banking' ? '你在金融业的工作直接加分' : '你的技术工作直接加分');
  if (r.liked) add('you marked many of its jobs as suitable', '你标"合适"的职位多在这边');
  if (r.gap === 1) add('learn more programming first', '要先补一点编程');
  if (r.gap >= 2) add('a lot of programming to learn first', '要先补很多编程');
  if (r.place === MITB_TRACKS.length) add('fewer openings you could get today', '今天你能拿到的职位更少');
  return [en.join('; '), zh.join('；')];
}
/** The word next to a track: [tag class, English, Chinese]. at: its place in the suggested order. */
export const trackTag = (r, at) => (at === 0 ? ['t-main', 'Suggested', '推荐'] : ['t-ok', 'Second choice', '第二选择']);
/** Kind of bachelor's field, from what they typed: biz, cs, eng, math or other. */
export function majorKindOf(major) {
  const m = String(major || '').toLowerCase();
  if (/financ|account|econ|business|commerce|management|marketing|金融|会计|经济|商|管理/.test(m)) return 'biz';
  if (/comput|software|information|data|cyber|计算机|软件|信息|数据/.test(m)) return 'cs';
  if (/engineer|工程/.test(m)) return 'eng';
  if (/math|statist|physics|数学|统计|物理/.test(m)) return 'math';
  return 'other';
}
export const workKind = (job) => (/airport|airline|aviation|ground (?:staff|crew|handling)|check-?in|cabin|flight|passenger services?|baggage|机场|機場|航空|地勤|空乘|值机/i.test(job || '') ? 'aviation'
  : /bank|financ|insur|audit|account|银行|金融|保险|会计|审计/i.test(job || '') ? 'banking' : /software|develop|engineer|\bit\b|data|程序|开发|工程师|数据/i.test(job || '') ? 'tech' : '');

// ---- working in Hong Kong before the master's ----
// Someone whose visa is tied to the employer (assumed for pay in Hong Kong dollars until they say otherwise: tied false) gets a contract of
// 24 months at most as an imported worker (Immigration Department, guide ID(C) 1031) and goes home when it ends. When the work is meant to
// last clearly longer, a job at home follows (home), or the firm renews (after: 'renew'). null: this does not concern the reader
export const HK_MONTHS = 24;
export function afterContract(p, start, end) {
  const cut = new Date(start.getFullYear(), start.getMonth() + HK_MONTHS, 1), late = new Date(start.getFullYear(), start.getMonth() + HK_MONTHS + 3, 1);
  return p.incCur === 'HKD' && p.tied !== false && end > late ? {cut, way: p.after === 'renew' ? 'renew' : 'home'} : null;
}

// ---- job titles → tracks ----
// Titles are compared in lower case with everything but letters, digits, + and # turned into single spaces. A job can lead
// from both tracks. Selling, recruiting and teaching jobs are left out. The daily run reads the whole advert (lib/work.mjs) and uses
// these rules only as a second opinion; the page falls back on them for adverts fetched since then.
const rx = (...a) => new RegExp(' (?:' + a.join('|') + ') ');
const NOT_JOB = rx('sales', 'presales', 'pre sales', 'business development', 'account (?:managers?|executives?|directors?)', 'telesales', 'telemarket\\w*', 'recruit\\w*', 'talent acquisition', 'tutors?', 'teachers?', 'trainers?', 'lecturers?', 'instructors?', 'professors?',
  'data entry', 'promoters?', 'ambassadors?', 'drivers?', 'technicians?', 'electricians?', 'accounts? payable', 'accounts? receivable', 'customer service (?:officers?|executives?|associates?)');
const DSA = rx('data analysts?', 'data analytics?', 'analytics', 'data scientists?', 'data science', 'data engineers?', 'data engineering', 'business intelligence', 'bi', 'power ?bi', 'tableau', 'reporting analysts?', 'reporting specialists?', 'mis', 'insights?', 'statisticians?', 'statistical',
  'data (?:management|governance|stewards?|stewardship|quality|visuali[sz]ation|model\\w*|warehous\\w*|architects?|operations|specialists?|executives?|officers?|consultants?|managers?|leads?|platforms?|products?|migration|integration)', 'big data', 'etl', 'decision science',
  'operations? research\\w*', 'forecasting', 'revenue (?:management|analysts?)', 'pricing analysts?', 'geospatial', 'gis', 'quantitative analysts?');
const FTA_ANY = rx('fin ?tech', 'digital bank\\w*', 'digital assets?', 'digital payments?', 'e ?payments?', 'payments? (?:operations?|product|solutions?|systems?|specialists?|analysts?|risk|compliance|strategy|partnerships?|gateway|network|platform)', 'crypto\\w*', 'blockchain', 'web3', 'web 3', 'tokeni[sz]\\w*', 'stablecoins?', 'wealth ?tech', 'insur ?tech', 'reg ?tech', 'risk ?tech',
  'transaction monitoring', 'financial crimes?', 'fraud', 'aml', 'kyc', 'cdd', 'anti money', 'sanctions', 'murex', 'calypso', 'core bank\\w*', 'finacle', 'temenos', 'swift', 'open banking', 'remittance', 'merchant acquiring', 'algo\\w* trading', 'quant', 'quants', 'quantitative (?:researchers?|analysts?|traders?|developers?|strateg\\w*|research|trading|risk|finance|model\\w*)',
  'credit risk', 'market risk', 'liquidity risk', 'model (?:validation|risk)', 'regulatory (?:reporting|technology|change)', 'trade surveillance', 'trading (?:systems?|technology|support)');
const FTA_FIN = rx('payments?', 'risk (?:analysts?|analytics|model\\w*|managers?|management|officers?|specialists?|executives?|associates?|consultants?|technology|data)', 'operational risk', 'credit (?:analysts?|model\\w*|analytics|officers?|executives?)', 'compliance (?:analysts?|officers?|executives?|specialists?|associates?|managers?|technology|monitoring)', 'treasury',
  'trading (?:operations|analysts?)', 'trade (?:support|operations)', 'bank(?:ing)? (?:systems?|technology|digital|analysts?|operations|applications?)', 'cards? (?:operations|payments?|products?)', 'financial (?:data|systems?|technology|analytics|analysts?)', 'finance (?:transformation|systems?|data|analytics|technology)', 'investment (?:analytics|data|operations|technology|analysts?|performance)', 'middle office', 'product control\\w*');
const FIN_CATS = [5, 22, 34];
export const trackTitle = (t) => ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim() + ' ';
export function tracksOf(title, cats) {
  const t = trackTitle(title), cs = cats || [], inCats = (list) => cs.some((c) => list.includes(c)), out = [];
  if (NOT_JOB.test(t)) return out;
  if (DSA.test(t)) out.push('dsa');
  if (FTA_ANY.test(t) || (FTA_FIN.test(t) && inCats(FIN_CATS))) out.push('fta');
  return out;
}
