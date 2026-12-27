// SMU Master of IT in Business (MITB): its five tracks, and which job titles each one leads to.
// Shared by the main page and the prep page (the build copies this file into both). No AI service: fixed facts and rules.
//
// Facts come from SMU:
//   - core courses: "Graduation Requirements" of each track on the MITB programme page (checked December 2026);
//   - employed within 6 months and average starting pay a year: MITB Employment Report, Class of 2024 (the report heads its
//     pay table "Class of 2023 cohort"); the Cybersecurity track started in 2026, so it has no figures yet;
//   - every track has the same entry requirements, students pick the track at enrolment and may switch once, with approval.
export const MITB = 'smu-master-of-it-in-business-mitb';
export const TRACK_FACTS = {
  report: 'https://masters.smu.edu.sg/sites/masters.smu.edu.sg/files/2025-07/MITB%20Employment%20Brochure-2025-Fi.pdf',
  page: 'https://masters.smu.edu.sg/programme/master-of-it-in-business',
  sgShare: 75, payAll: 77260,
  common: ['Computational Thinking with Python', 'Statistical Thinking for Data Science', 'Spreadsheet Modelling for Decision Making'],
};
// code: how much programming the core courses need (1 little, 2 some, 3 a lot); q: job titles to search for; kw: the short word
// that finds these jobs on an employer's own career site; big: large employers to look at (lib/employers.mjs)
export const MITB_TRACKS = [
  {k: 'dsa', en: 'Data Science & Analytics', zh: '数据科学与分析', emp: 90, pay: 76341, code: 2,
    gist: ['Turn data into decisions: dashboards, forecasts and prediction models.', '用数据帮公司做决定：报表、预测、模型。'],
    kw: 'data analyst', big: ['shopee', 'tiktok', 'bytedance', 'grab', 'dbs', 'sc', 'hsbc', 'google', 'accenture', 'deloitte', 'pwc', 'ey'],
    q: ['Data Analyst', 'Business Intelligence Analyst', 'Data Scientist'],
    core: ['Data Analytics Lab', 'Data Science for Business', 'Applied Machine Learning', 'Query Processing & Optimisation']},
  {k: 'fta', en: 'Financial Technology & Analytics', zh: '金融科技与分析', emp: 89, pay: 69941, code: 2,
    gist: ['Digital banking, payments, fraud and risk systems.', '数字银行、支付、反欺诈和风控系统。'],
    kw: 'risk', big: ['dbs', 'sc', 'hsbc', 'shopee', 'grab', 'tiktok', 'deloitte', 'pwc', 'ey'],
    q: ['Risk Analyst', 'Fintech Product Analyst', 'AML Analyst'],
    core: ['Digital Banking & Trends', 'Fintech Innovations & Startups', 'Digital Payments & Innovations', 'RiskTech & RegTech']},
  {k: 'dt', en: 'Digital Transformation', zh: '数字化转型', emp: 100, pay: 86667, code: 1,
    gist: ['Redesign how a company works: processes, products and change projects.', '帮公司改流程、上系统、推动变革。'],
    kw: 'business analyst', big: ['accenture', 'deloitte', 'pwc', 'ey', 'dbs', 'sc', 'hsbc', 'grab', 'stengg', 'singtel', 'cag', 'sia'],
    q: ['Business Analyst', 'Product Manager', 'IT Project Executive'],
    core: ['Digital Transformation Strategy', 'Digital Organisation & Change Management', 'Agile & DevSecOps', 'Digital Product Management']},
  {k: 'ai', en: 'Artificial Intelligence', zh: '人工智能', emp: 92, pay: 97433, code: 3,
    gist: ['Build AI systems: machine learning, language models, recommendation.', '自己动手做 AI 系统：机器学习、大模型、推荐。'],
    kw: 'AI', big: ['bytedance', 'tiktok', 'shopee', 'grab', 'google', 'amazon', 'microsoft', 'dbs', 'accenture'],
    q: ['AI Engineer', 'Machine Learning Engineer', 'AI Analyst'],
    core: ['Algorithm Design & Implementation', 'Artificial Intelligence and Uncertainty Reasoning', 'Applied Machine Learning', 'Query Processing & Optimisation']},
  {k: 'cyb', en: 'Cybersecurity', zh: '网络安全', emp: null, pay: null, code: 3,
    gist: ['Protect systems and data: monitoring, incidents, security governance.', '保护系统和数据：监控、处理攻击、安全管理。'],
    kw: 'cyber', big: ['stengg', 'singtel', 'dbs', 'sc', 'hsbc', 'deloitte', 'pwc', 'ey', 'bytedance'],
    q: ['Cybersecurity Analyst', 'Technology Risk Analyst', 'SOC Analyst'],
    core: ['Cybersecurity Technology & Applications', 'Strategic Cybersecurity Management', 'Threat Intelligence & Incident Response', 'AI-Driven Security Analysis']},
];

// ---- which track suits someone ----
// The site's rule is "first the chance of staying in Singapore". So the order starts from today's openings that someone in
// this situation could really get (market: {k: {real, site}}, worked out by the main page every time the data changes):
// twice as many are worth a point and a half, and each level of programming still to learn leaves less than half of them
// within reach. Then come how the track fits the bachelor's field, the work and the job they want, what they marked on the
// job list (taste, from -1 to 1) and, as a smaller part, SMU's reported outcomes.
// mk: biz, cs, eng, math or other. ind: aviation, banking, tech or ''. goals: answers from the prep page.
const BY_MAJOR = {biz: {fta: 0.6, dt: 0.5, dsa: 0.4}, cs: {ai: 0.6, cyb: 0.5, dsa: 0.5}, eng: {dsa: 0.5, ai: 0.4, dt: 0.3, cyb: 0.3}, math: {dsa: 0.6, ai: 0.5, fta: 0.4}, other: {dt: 0.4, dsa: 0.3}};
const BY_WORK = {aviation: {dt: 0.4, dsa: 0.3}, banking: {fta: 0.6, dsa: 0.2}, tech: {ai: 0.2, cyb: 0.2, dsa: 0.2}};
// what someone may want to do after MITB (asked on both pages); BY_GOAL says which tracks lead there
export const GOALS = [['indus', 'Data analyst in my own industry', '本行业的数据分析'], ['finsvc', 'Data analyst in banking or fintech', '银行/金融科技的数据分析'], ['dt', 'Digital transformation or IT projects', '数字化转型/IT 项目'], ['product', 'Product manager', '产品经理'], ['consult', 'Technology consulting', '科技咨询'], ['ai', 'AI or machine learning', 'AI/机器学习'], ['cyber', 'Cybersecurity', '网络安全']];
// typed skills that mean someone can already program a little
const CODES = /^(?:python|r|r (?:language|programming|studio)|rstudio|sql|mysql|sas|stata|matlab|vba|java|javascript|typescript|c\+\+|c#|c|go|golang|scala|julia)$/i;
const BY_GOAL = {indus: ['dsa'], finsvc: ['fta', 'dsa'], dt: ['dt'], product: ['dt'], consult: ['dt'], ai: ['ai'], cyber: ['cyb']};
export function rankTracks({mk = 'other', tools = [], goals = [], ind = '', market = null, taste = null} = {}) {
  const base = {cs: 3, eng: 2, math: 2}[mk] || 1;
  const have = Math.min(3, base + (base < 3 && tools.some((t) => CODES.test(String(t).trim())) ? 1 : 0));
  // without a goal or market figures (the prep page opened on its own) data analysis in one's own industry is assumed
  const gs = goals.length || market ? goals : ['indus'], w = goals.length ? [1.2, 0.6] : [0.5];
  const amount = (k) => { const m = market && market[k]; return m ? (m.real || 0) + 0.5 * (m.site || 0) : 0; };
  const real = (k) => ((market && market[k]) || {}).real || 0, byReal = MITB_TRACKS.map((t) => t.k).sort((a, b) => real(b) - real(a) || amount(b) - amount(a));
  return MITB_TRACKS.map((t) => {
    const gap = Math.max(0, t.code - have);
    const byMajor = (BY_MAJOR[mk] || BY_MAJOR.other)[t.k] || 0, byWork = (BY_WORK[ind] || {})[t.k] || 0, liked = (taste && taste[t.k]) || 0;
    let score = (market ? 1.5 * Math.log2(1 + amount(t.k) * 0.45 ** gap) : -0.6 * gap) + byMajor + (BY_WORK[ind] ? byWork : {dt: 0.2, dsa: 0.2}[t.k] || 0) - 0.3 * gap + liked
      + (t.emp == null ? -0.2 : (t.emp - 90) / 40) + (t.pay ? (t.pay - 76000) / 100000 : 0), goal = false;
    gs.slice(0, 2).forEach((g, i) => { const ts = BY_GOAL[g] || []; if (ts.includes(t.k)) { score += (w[i] || 0) * (ts[0] === t.k ? 1 : 0.6); if (goals.length) goal = true; } });
    return {k: t.k, gap, score: Math.round(score * 100) / 100, goal, major: byMajor >= 0.5, work: byWork >= 0.3, liked: liked >= 0.25, place: market ? byReal.indexOf(t.k) + 1 : null};
  }).sort((a, b) => b.score - a.score);
}
/** Why a track is where it is in the order, in one line: [English, Chinese]. */
export function trackWhy(r, {mk = 'other', ind = ''} = {}) {
  const t = MITB_TRACKS.find((x) => x.k === r.k), en = [], zh = [], add = (a, b) => { en.push(a); zh.push(b); };
  if (r.goal) add('matches the work you want', '对得上你想做的工作');
  if (r.liked) add('you marked many of its jobs as suitable', '你标"合适"的职位多在这个方向');
  if (r.place === 1) add('the most realistic openings today', '今天的真实机会最多');
  if (r.place === 2) add('the second most realistic openings today', '今天的真实机会第二多');
  if (t.emp === Math.max(...MITB_TRACKS.map((x) => x.emp || 0))) add('the highest employment rate at SMU', 'SMU 官方就业率最高');
  if (r.major) add({biz: 'fits a business or finance degree', cs: 'fits your computing degree', eng: 'fits your engineering degree', math: 'fits your maths degree', other: 'open to any degree'}[mk], {biz: '和你的商科、金融本科接得上', cs: '和你的计算机本科接得上', eng: '和你的工科本科接得上', math: '和你的数学本科接得上', other: '不挑本科专业'}[mk]);
  if (r.work) add(ind === 'aviation' ? (r.k === 'dt' ? 'check-in, baggage and boarding are real processes you can improve and write about' : 'flight delays and passenger flow at your airport are ready-made data for a project') : ind === 'banking' ? 'your finance work counts directly' : 'your tech work counts directly',
    ind === 'aviation' ? (r.k === 'dt' ? '值机、行李、登机这些流程正好拿来做改进项目' : '机场的延误和客流数据正好拿来做项目') : ind === 'banking' ? '你在金融业的工作直接加分' : '你的技术工作直接加分');
  if (t.code === 1) add('needs the least programming', '编程要求最低');
  if (r.gap === 1) add('learn more programming first', '要先补编程');
  if (r.gap >= 2) add('a lot of programming to learn first', '要补很多编程，先别选');
  if (r.place === MITB_TRACKS.length) add('but the fewest realistic openings today', '但今天的真实机会最少');
  if (t.emp == null) add('new in 2026, so no employment figures yet', '2026 年新开，还没有就业数据');
  return [en.join('; '), zh.join('；')];
}
/** The word next to a track: [tag class, English, Chinese]. at: its place in the suggested order. */
export const trackTag = (r, at) => (at === 0 ? ['t-main', 'Suggested first', '最推荐'] : at === 1 && r.gap < 2 ? ['t-ok', 'Second choice', '第二选择'] : r.gap ? ['t-amb', 'More programming needed', '要先补编程'] : ['t-mute', 'Also possible', '也可以选']);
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

// ---- job titles → tracks ----
// Titles are compared in lower case with everything but letters, digits, + and # turned into single spaces. A job can lead
// from more than one track (a data scientist from DSA and AI). Selling, recruiting and teaching jobs are left out.
const rx = (...a) => new RegExp(' (?:' + a.join('|') + ') ');
const NOT_JOB = rx('sales', 'presales', 'pre sales', 'business development', 'account (?:managers?|executives?|directors?)', 'telesales', 'telemarket\\w*', 'recruit\\w*', 'talent acquisition', 'tutors?', 'teachers?', 'trainers?', 'lecturers?', 'instructors?', 'professors?',
  'data entry', 'promoters?', 'ambassadors?', 'drivers?', 'technicians?', 'electricians?', 'accounts? payable', 'accounts? receivable', 'customer service (?:officers?|executives?|associates?)');
const AI = rx('ai', 'a i', 'artificial intelligence', 'machine learning', 'ml', 'mlops', 'llmops', 'deep learning', 'computer vision', 'nlp', 'natural language', 'llms?', 'gen ?ai', 'generative', 'agentic', 'prompt engineer\\w*', 'data scientists?', 'data science', 'applied scientists?', 'algorithm engineers?', 'recommendation algorithm');
const DSA = rx('data analysts?', 'data analytics?', 'analytics', 'data scientists?', 'data science', 'data engineers?', 'data engineering', 'business intelligence', 'bi', 'power ?bi', 'tableau', 'reporting analysts?', 'reporting specialists?', 'mis', 'insights?', 'statisticians?', 'statistical',
  'data (?:management|governance|stewards?|stewardship|quality|visuali[sz]ation|model\\w*|warehous\\w*|architects?|operations|specialists?|executives?|officers?|consultants?|managers?|leads?|platforms?|products?|migration|integration)', 'big data', 'etl', 'decision science',
  'operations? research\\w*', 'forecasting', 'revenue (?:management|analysts?)', 'pricing analysts?', 'geospatial', 'gis', 'quantitative analysts?');
const CYB = rx('cyber', 'cyber ?security', 'information security', 'info ?sec', 'info security', '(?:it|ict|network|cloud|application|app|product|data|infrastructure|platform|ot) security', 'security (?:analysts?|architects?|consultants?|testers?|testing|researchers?|specialists?|engineers?|assurance|governance|compliance)',
  'security operations? (?:cent(?:re|er)|analysts?|engineers?)', 'soc', 'penetration', 'pen ?test\\w*', 'red team\\w*', 'blue team\\w*', 'vulnerabilit\\w*', 'threats?', 'incident response', 'iam', 'identity (?:and )?access', 'siem', 'grc', 'devsecops', 'digital forensics?', 'cryptograph\\w*', 'pki',
  'it audit\\w*', 'it risk', 'tech(?:nology)? risk', 'data protection', 'data privacy');
const CYB_NOT = rx('cctv', 'elv', 'guards?', 'security officers?', 'security supervisors?', 'physical security', 'aviation security', 'alarms?', 'soc (?:design|verification|integration|architect\\w*|validation)', 'rtl', 'asic', 'fpga', 'silicon', 'chip', 'verification', 'social security');
const DT = rx('digital transformation', 'digitali[sz]ation', 'transformation', '(?:it )?business analysts?', 'business systems? analysts?', 'business process\\w*', 'systems? analysts?', 'product (?:managers?|owners?|analysts?|management)', 'digital (?:product|strategy|strategist|consultants?|project|projects|business|solutions?|innovation|operations|experience|services?|lead|manager)',
  '(?:it|ict|technology|digital|software|systems?|application|erp|implementation|technical|data) (?:project|programme|program) (?:managers?|executives?|coordinators?|leads?|officers?|management|analysts?|consultants?)', 'project managers? (?:it|ict|digital|software|technology|erp|sap)', 'scrum(?: masters?)?', 'agile', 'pmo', 'change management',
  'process (?:improvement|excellence|automation|analysts?|transformation|innovation|re ?engineering)', 'continuous improvement', 'operational excellence', 'rpa', 'automation (?:analysts?|consultants?|specialists?)',
  '(?:technology|it|digital|functional|erp|sap|oracle|salesforce|crm|workday|servicenow|dynamics|netsuite|solutions?|implementation|systems?) (?:\\w+ )?consult(?:ants?|ing)', 'sap (?:\\w+ )?(?:analysts?|specialists?|functional)', 'implementation (?:specialists?|managers?|executives?|analysts?)', 'enterprise architects?', 'innovation (?:managers?|executives?|specialists?|analysts?)', 'smart nation');
const FTA_ANY = rx('fin ?tech', 'digital bank\\w*', 'digital assets?', 'digital payments?', 'e ?payments?', 'payments? (?:operations?|product|solutions?|systems?|specialists?|analysts?|risk|compliance|strategy|partnerships?|gateway|network|platform)', 'crypto\\w*', 'blockchain', 'web3', 'web 3', 'tokeni[sz]\\w*', 'stablecoins?', 'wealth ?tech', 'insur ?tech', 'reg ?tech', 'risk ?tech',
  'transaction monitoring', 'financial crimes?', 'fraud', 'aml', 'kyc', 'cdd', 'anti money', 'sanctions', 'murex', 'calypso', 'core bank\\w*', 'finacle', 'temenos', 'swift', 'open banking', 'remittance', 'merchant acquiring', 'algo\\w* trading', 'quant', 'quants', 'quantitative (?:researchers?|analysts?|traders?|developers?|strateg\\w*|research|trading|risk|finance|model\\w*)',
  'credit risk', 'market risk', 'liquidity risk', 'model (?:validation|risk)', 'regulatory (?:reporting|technology|change)', 'trade surveillance', 'trading (?:systems?|technology|support)');
const FTA_FIN = rx('payments?', 'risk (?:analysts?|analytics|model\\w*|managers?|management|officers?|specialists?|executives?|associates?|consultants?|technology|data)', 'operational risk', 'credit (?:analysts?|model\\w*|analytics|officers?|executives?)', 'compliance (?:analysts?|officers?|executives?|specialists?|associates?|managers?|technology|monitoring)', 'treasury',
  'trading (?:operations|analysts?)', 'trade (?:support|operations)', 'bank(?:ing)? (?:systems?|technology|digital|analysts?|operations|applications?)', 'cards? (?:operations|payments?|products?)', 'financial (?:data|systems?|technology|analytics|analysts?)', 'finance (?:transformation|systems?|data|analytics|technology)', 'investment (?:analytics|data|operations|technology|analysts?|performance)', 'middle office', 'product control\\w*');
const FACTORY = rx('chemical', 'plant', 'manufacturing', 'production', 'factory', 'mechanical', 'wafer', 'process engineers?', 'maintenance');
const FIN_CATS = [5, 22, 34], ALL_CATS = [5, 7, 21, 22, 34, 39];
const TECHY = rx('digital', 'it', 'ict', 'tech\\w*', 'data', 'software', 'systems?', 'app', 'apps', 'platforms?', 'saas', 'cloud', 'ai', 'erp', 'sap', 'fin ?tech', 'e ?commerce', 'web', 'mobile');
export const trackTitle = (t) => ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim() + ' ';
export function tracksOf(title, cats) {
  const t = trackTitle(title), cs = cats || [], inCats = (list) => cs.some((c) => list.includes(c)), out = [];
  if (NOT_JOB.test(t)) return out;
  if (DSA.test(t)) out.push('dsa');
  if (FTA_ANY.test(t) || (FTA_FIN.test(t) && inCats(FIN_CATS))) out.push('fta');
  // words such as "transformation" or "product manager" also appear in factories and shops: they count when the ad is filed
  // under IT, finance or consulting, or the title itself has a digital word
  if (DT.test(t) && !FACTORY.test(t) && (inCats(ALL_CATS) || TECHY.test(t))) out.push('dt');
  if (AI.test(t)) out.push('ai');
  if (CYB.test(t) && !CYB_NOT.test(t)) out.push('cyb');
  return out;
}
