// ---------- application materials written from your answers ----------
// Fixed rules and sentences: no AI service and nothing to pay. Every sentence comes from an answer;
// anything that has not happened yet is left out, never left as a blank to fill in.
const AKEY = 'sg-answers';
let A = {};
const saveA = () => save(AKEY, A);

// ---- small text helpers ----
const arr = (k) => (Array.isArray(A[k]) ? A[k] : []);
const has = (k, v) => arr(k).includes(v);
const one = (k) => (typeof A[k] === 'string' ? A[k] : '');
const list = (xs) => { const a = xs.filter(Boolean), ox = a.some((x) => / and /.test(x)) ? ',' : ''; return a.length < 2 ? (a[0] || '') : a.length === 2 ? `${a[0]}${ox} and ${a[1]}` : `${a.slice(0, -1).join(', ')}${ox} and ${a[a.length - 1]}`; };
const cap = (s) => { const t = String(s || ''); return t.charAt(0).toUpperCase() + t.slice(1); };
const wc = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const enOnly = (s) => { const t = String(s || '').trim(); return /[\u3400-\u9fff]/.test(t) ? '' : t; };   // free text goes into English materials only if it is in English
const enLine = (s) => enOnly(s).replace(/[.。!！?？\s]+$/, '');
const art = (w) => (/^(a|e|i|o|u|hono|hour)/i.test(String(w || '')) ? 'an' : 'a');
const isAv = () => !!IND && IND.k === 'aviation';
const MONTHS_LONG = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ymTxt = (s, long) => (/^\d{4}-\d{2}$/.test(s || '') ? `${(long ? MONTHS_LONG : MON)[+s.slice(5)]} ${s.slice(0, 4)}` : '');

// ---- the questions: [value, English label, Chinese label] ----
const Q = {
  duty: {
    aviation: [['checkin', 'Check-in counters', '值机柜台'], ['gate', 'Boarding gates', '登机口'], ['transfer', 'Transfer and arrival halls', '转机和到达大厅'], ['info', 'Flight information desks', '航班信息台'],
      ['bag', 'Baggage issues (delayed, lost, excess)', '行李问题（延误、丢失、超重）'], ['ticket', 'Ticketing and rebooking', '票务和改签'], ['prep', 'Pre- and post-flight preparation', '航班前后准备'], ['special', 'Passengers who need special assistance', '需要特殊协助的旅客']],
    general: [['serve', 'Serving customers face to face', '直接服务客户'], ['cases', 'Handling cases and complaints', '处理个案和投诉'], ['records', 'Processing records and transactions', '处理单据和交易'],
      ['reports', 'Preparing reports and figures', '做报表和数据'], ['coord', 'Coordinating with other teams', '和其他部门协调'], ['sales', 'Sales and targets', '销售和业绩指标']],
  },
  vol: [['30', '30+', '30+'], ['50', '50+', '50+'], ['100', '100+', '100+'], ['200', '200+', '200+']],
  win: [['fix', 'Improved a process with a tool or new method', '改进过一个流程（做了工具或新方法）'], ['disrupt', 'Handled big delays, cancellations or disruptions', '处理过大延误、取消或突发情况'],
    ['commend', 'Received written praise from customers', '收到过客户/旅客的表扬信'], ['train', 'Trained new colleagues', '带过新人'], ['lead', 'Acted as shift lead or team lead', '当过带班或组长'], ['award', 'A company award or top appraisal', '拿过公司嘉奖或考核优秀']],
  fixWhat: [['queue', 'Queues and waiting times', '排队和等候时间'], ['handover', 'Shift handovers', '交接班'], ['errors', 'Repeated errors', '反复出现的差错'], ['reports', 'Manual reports', '手工报表'], ['roster', 'Staffing at peak hours', '高峰时段的人手']],
  fixTool: [['excel', 'Excel', 'Excel'], ['python', 'Python', 'Python'], ['form', 'An online form', '在线表单'], ['checklist', 'A checklist or template', '清单或模板'], ['automate', 'Power Automate', 'Power Automate']],
  fixRes: [['10', 'Cut it by 10%+', '减少了 10% 以上'], ['20', 'Cut it by 20%+', '减少了 20% 以上'], ['30', 'Cut it by 30%+', '减少了 30% 以上'], ['used', 'The team now uses it', '团队现在在用'], ['trial', 'Still being trialled', '还在试行']],
  cert: [['gda', 'Google Data Analytics', 'Google Data Analytics'], ['ibm', 'IBM Data Analyst', 'IBM Data Analyst'], ['pl300', 'Microsoft PL-300 (Power BI)', '微软 PL-300（Power BI）'], ['gpm', 'Google Project Management', 'Google 项目管理'], ['psm1', 'Professional Scrum Master I', 'PSM I（敏捷）'], ['mls', 'Machine Learning Specialization', 'Machine Learning Specialization'], ['secplus', 'CompTIA Security+', 'CompTIA Security+'], ['frm1', 'FRM Part I (passed)', 'FRM 一级（已通过）'], ['gcyber', 'Google Cybersecurity', 'Google Cybersecurity'],
    ['cfa1', 'CFA Level I (passed)', 'CFA 一级（已通过）'], ['cfa1c', 'CFA Level I (registered)', 'CFA 一级（已报名）'], ['lss', 'Lean Six Sigma Green Belt', '精益六西格玛绿带']],
  tools: ['Excel', 'R', 'Python', 'SQL', 'Power BI', 'Tableau', 'VBA', 'Stata', 'Bloomberg', 'Process mapping', 'Power Automate', 'Agile', 'Git', 'Linux'],
  langs: ['Mandarin', 'Cantonese', 'Malay', 'Tamil', 'Hindi', 'Indonesian', 'Japanese', 'Korean', 'Vietnamese', 'Thai'],
  goal: {
    itbiz: [['indus', 'Data or business analyst in my industry', '本行业的数据/业务分析'], ['finsvc', 'Data analyst in banking or fintech', '银行/金融科技的数据分析'], ['dt', 'Digital transformation or IT project manager', '数字化转型/IT 项目管理'], ['product', 'Product manager', '产品经理'], ['consult', 'Technology consulting', '科技咨询'], ['ai', 'AI or machine-learning engineer', 'AI/机器学习工程师'], ['cyber', 'Cybersecurity or technology risk analyst', '网络安全/技术风险分析']],
    tech: [['ds', 'Data scientist', '数据科学家'], ['mle', 'Machine-learning engineer', '机器学习工程师'], ['swe', 'Software engineer', '软件工程师'], ['indus', 'Data analyst in my industry', '本行业的数据分析']],
    fin: [['ib', 'Corporate finance or investment banking', '企业金融/投行'], ['am', 'Investment research or asset management', '投资研究/资管'], ['wm', 'Wealth management or private banking', '财富管理/私人银行'], ['risk', 'Risk management', '风险管理']],
    quant: [['qr', 'Quantitative researcher', '量化研究'], ['qd', 'Quant developer or trader', '量化开发/交易'], ['risk', 'Risk or model validation', '风险/模型验证']],
    econ: [['policy', 'Economic research or policy', '经济研究/政策'], ['ds', 'Data analyst', '数据分析']],
    acct: [['audit', 'Audit and assurance', '审计'], ['fa', 'Financial analysis or FP&A', '财务分析'], ['acda', 'Accounting analytics', '会计数据分析']],
    ops: [['scm', 'Supply-chain or logistics analyst', '供应链/物流分析'], ['opsm', 'Operations manager', '运营管理']],
    mgmt: [['mt', 'Management trainee', '管理培训生'], ['consult', 'Consulting', '咨询'], ['mkt', 'Marketing or brand', '市场/品牌'], ['bd', 'Business development', '业务拓展']],
    other: [['field', 'A professional role in this field', '这个领域的专业岗位']],
  },
  why: [['switch', 'Moving from my degree into a new direction', '从本科转到新的方向'], ['seen', 'Problems at work that this could fix', '工作中看到能改进的问题'], ['sg', 'Building a career in Singapore', '想在新加坡发展'],
    ['courses', 'The courses and tracks', '看中课程和方向'], ['intern', 'The internship and career support', '看中实习和就业'], ['rank', 'The school\'s reputation', '学校的口碑和排名']],
  ps2: [['talent', 'Abilities my grades do not show', '成绩体现不出来的能力'], ['weak', 'My biggest weakness and how I worked on it', '最大的弱点和怎么改进']],
  abil: [['calm', 'Staying calm and solving problems when things go wrong', '出状况时冷静解决问题'], ['self', 'Teaching myself new tools', '自学新工具和技能'], ['bridge', 'Communicating across languages and teams', '跨语言、跨部门沟通'],
    ['people', 'Training and supporting others', '带新人、帮同事'], ['accurate', 'Staying accurate under pressure', '忙的时候也不出错']],
  weak: [['ask', 'Hesitating to ask for help or speak up', '不太敢开口问人、提意见'], ['perfect', 'Perfectionism that slowed me down', '追求完美，拖慢速度'], ['public', 'Nerves when speaking to a group', '当众发言紧张'], ['no', 'Taking on too much instead of saying no', '不会拒绝，揽太多事']],
  wfix: [['rule', 'Set myself a clear rule', '给自己定了具体规则'], ['practice', 'Looked for chances to practise', '主动找机会练习'], ['feedback', 'Asked my supervisor for regular feedback', '定期请上司给反馈']],
  story: [['disrupt', 'A day of big delays or disruption', '大延误或突发情况的那天'], ['help', 'Solving a hard problem for a customer', '帮客户/旅客解决了一个棘手问题'], ['fix', 'Spotting and fixing a process problem', '发现并改进了一个流程问题'], ['none', 'Nothing specific yet', '还没有特别的经历']],
  ref1t: [['Supervisor', 'Supervisor', '主管'], ['Team Leader', 'Team Leader', '组长'], ['Duty Manager', 'Duty Manager', '值班经理']],
  ref2: [['mgr', 'A more senior manager', '更高一级的经理'], ['lect', 'A university lecturer', '大学老师']],
  pron: [['he', 'He', 'He（他）'], ['she', 'She', 'She（她）'], ['they', 'They', 'They（不写性别）']],
};
const QL = (o) => L(o[1], o[2] || o[1]);

// answers that depend on the programme type or the programme itself
const goalKeys = () => { const raw = ((A.goalBy || {})[PTK]) || []; return isMitb() ? trackGoals(raw, trackFor()) : raw; };
function qGet(k) { if (k === 'goal') return goalKeys(); if (k === 'track') return normTrack(((A.trackBy || {})[PR.id]) || ''); return A[k]; }
function qSet(k, v) {
  if (k === 'goal') { A.goalBy = {...(A.goalBy || {}), [PTK]: v}; return; }
  if (k === 'track') { A.trackBy = {...(A.trackBy || {}), [PR.id]: v}; return; }
  A[k] = v;
}

// what a known course's main assessment was (confirmed for Curtin's versions of these courses)
const COURSE_FACTS = {
  ECOM2001: {school: /curtin/i, label: 'Course project',
    cv: 'built minimum-risk and maximum-return portfolios in R for a conservative and an aggressive client from over ten years of monthly prices for 10 stocks. Estimated returns and variances with 95% confidence intervals, optimised weights by quadratic programming (solve.QP), tested them on a hold-out final year with t-tests, and recommended a blended portfolio in an R Markdown report.',
    ps: 'For a conservative and an aggressive client, I built optimal portfolios in R from more than ten years of stock prices, then tested them on a final year the model had never seen.',
    lesson: 'That test showed me that analysis is valuable only when it holds up on new data and changes a decision.',
    ref: 'The main assessment asked students to build optimal portfolios in R for a conservative and an aggressive client, and to test them on data the model had not seen. It demands both coding and careful statistical reasoning.',
    short: 'portfolio optimisation project in R', tools: ['R']},
  ISYS2013: {school: /curtin/i, label: 'Coursework',
    cv: 'stakeholder and risk registers, RACI matrices, earned-value analysis (CPI, SPI, EAC) and critical-path scheduling.',
    ps2: 'added the habits of defining scope, mapping stakeholders and planning for risk',
    ref: 'The course covers stakeholder and risk registers, RACI matrices, earned-value analysis and critical-path scheduling, assessed through applied case problems.',
    short: 'project management coursework'},
};
const goodMark = (c) => c.mark != null && c.mark >= 70;
const factOf = (c) => { const f = c && c.code ? COURSE_FACTS[c.code] : null; return f && f.school.test(P.school || '') ? f : null; };
// what a course usually covers, by kind (used as "Coursework" when nothing more specific is known)
const KIND_CV = {pm: 'stakeholder and risk registers, RACI matrices, earned-value analysis and critical-path scheduling.', quant: 'statistical analysis of business data: regression, hypothesis testing and forecasting.', is: 'information systems analysis: requirements, data modelling and system design.',
  corpfin: 'capital budgeting (NPV, IRR, payback), cost of capital and scenario analysis in Excel.', invest: 'valuation with DCF and peer multiples, portfolio construction and risk.', mkt: 'digital marketing plans with channels, budgets and KPIs.',
  entre: 'business planning: market sizing, customer research and financial forecasts.', econ: 'economic analysis of markets, trade and international business.', acct: 'financial statements, accounting standards and the analysis of accounting choices.', gen: ''};
const KIND_PS = {pm: 'taught me to plan scope, risks and schedules before anything is built', quant: 'showed me how statistics can turn messy data into a clear decision', is: 'showed me how information systems shape the way a business works', corpfin: 'showed me how investment decisions rest on careful models',
  invest: 'taught me to value assets and weigh risk against return', mkt: 'showed me how customer data drives digital decisions', entre: 'taught me to test an idea against real customers and numbers', econ: 'taught me to explain markets with evidence', acct: 'showed me how much decisions depend on reliable numbers', gen: ''};
const KIND_PS2 = {pm: 'added the habits of defining scope, mapping stakeholders and planning for risk', quant: 'added the statistical tools I now use to test ideas', is: 'added an understanding of how systems and data are designed', corpfin: 'added the discipline of building financial models',
  invest: 'added a feel for valuation and risk', mkt: 'added a customer view of digital services', entre: 'added the habit of testing ideas quickly', econ: 'added the economics behind the markets I follow', acct: 'added rigour with financial statements', gen: 'added a second perspective I still use'};
const KIND_REF = {pm: 'planning scope, schedules, budgets and risks for case projects', quant: 'statistical analysis of real data and clear interpretation of the results', is: 'analysing business requirements and designing information systems', corpfin: 'building and defending financial models',
  invest: 'valuation and portfolio analysis', mkt: 'turning customer data into a marketing plan', entre: 'building and testing a business plan', econ: 'economic reasoning backed by evidence', acct: 'accurate financial reporting and analysis', gen: 'careful analysis and clear written work'};

// ---- facts read from the answers ----
const jobEN = () => { const j = enOnly(A.jobEn) || enOnly(P.job); return j && j === j.toLowerCase() ? j.replace(/\b\w/g, (c) => c.toUpperCase()) : j; };
const companyEN = () => enOnly(A.company);
const placeEN = () => enOnly(A.place);
const majorEN = () => enOnly(P.major);
const schoolEN = () => String(P.school || '').replace(/\s*\(([^)]*campus[^)]*)\)/i, ', $1').replace(/\s*\([^)]*\)/g, '').trim();
const schoolShort = () => schoolEN().replace(/,.*$/, '');
const schoolThe = () => { const n = schoolShort(); return /^(university|institute|college|school|national university) of /i.test(n) ? `the ${n}` : n; };
// "Master of IT in Business (MITB)" → the MITB; "MSc (Business Analytics)" → the MSc in Business Analytics; "Juris Doctor (2-Year)" stays as it is
const isAbbr = (x) => /^[A-Z][A-Za-z&]{1,7}$/.test(x) && (x.match(/[A-Z]/g) || []).length >= 2;
function progFull() {
  const m = /\s*\(([^)]+)\)\s*$/.exec(PR.name);
  if (!m) return PR.name;
  const head = PR.name.slice(0, m.index);
  if (isAbbr(m[1])) return head;
  return /^(MSc|MA|MEng|LLM|MTech|MBA|MPA|MSocSci|MArch|MPhil|MComp|MPP|MSSc)$/i.test(head.trim()) && !/year|part-time|full-time/i.test(m[1]) ? `${head} in ${m[1]}` : PR.name;
}
const progShort = () => { const m = /\(([^)]+)\)\s*$/.exec(PR.name); return m && isAbbr(m[1]) ? `the ${m[1]}` : `the ${progFull()}`; };
const uniFull = () => ({SMU: 'Singapore Management University', NUS: 'the National University of Singapore', NTU: 'Nanyang Technological University', SUTD: 'the Singapore University of Technology and Design', SIT: 'the Singapore Institute of Technology', SUSS: 'the Singapore University of Social Sciences'})[PR.uni] || PR.uni;
const uniPoss = () => (PR.uni === 'SMU' ? 'SMU\'s' : `${PR.uni}'s`);
const langsAll = () => ['English', ...arr('langs').filter((x) => x !== 'English')];
const tools = () => arr('tools');
const techTools = () => tools().filter((t) => ['R', 'Python', 'SQL', 'Power BI', 'Tableau', 'VBA', 'Stata'].includes(t));
const courseTools = () => pickCourses().flatMap((c) => (factOf(c) && factOf(c).tools) || []);
// only tools people usually learn on their own count as self-taught (R, Stata and VBA are often coursework); never for computing graduates
const selfTaught = () => (majorKind() === 'cs' ? [] : techTools().filter((t) => ['Python', 'SQL', 'Power BI', 'Tableau'].includes(t) && !courseTools().includes(t)));
const projTools = () => { const all = tools().filter((t) => ['Python', 'R', 'SQL', 'Power BI', 'Tableau'].includes(t)), own = all.filter((t) => !courseTools().includes(t)); return own.length ? own : all; };
const coShort = () => companyEN().replace(/[,\s]+(pte\.?\s*)?(ltd\.?|limited|inc\.?|co\.?|corporation|corp\.?)$/i, '').trim();
// courses with a known main project first, so the strongest story leads
const coursesOrdered = () => { const lead = isMitb() ? trackFor().lead : ''; const w = (c) => (lead && lead !== 'quant' && courseKind(c).k === lead ? 2 : factOf(c) && factOf(c).ps ? 1 : 0); return pickCourses().slice().sort((a, b) => w(b) - w(a)); };
// projects for this programme in the order to do them; for MITB the order and the "track" project follow the track
const projOrder = () => (isMitb() ? trackFor().order : PT.proj);
const projOptions = () => projOrder().filter((k) => k !== 'workfix');
const projId = (k) => (k === 'track' && isMitb() ? `track:${trackFor().k}` : k);
const projOf = (k) => (k === 'track' && isMitb() ? trackFor().proj : PROJECTS[k]);
const projDone = (k) => projOptions().includes(k) && has('proj', projId(k));
const didDisrupt = () => has('win', 'disrupt') || one('story') === 'disrupt';
const fixOn = () => has('win', 'fix') && !!one('fixWhat');
const who = () => (isAv() ? 'passengers' : 'customers');
const CERT_NAME = {gda: 'Google Data Analytics Professional Certificate', ibm: 'IBM Data Analyst Professional Certificate', pl300: 'Microsoft Power BI Data Analyst Associate certification (PL-300)', gcyber: 'Google Cybersecurity Professional Certificate', gpm: 'Google Project Management Professional Certificate', psm1: 'Professional Scrum Master I (PSM I)', mls: 'Machine Learning Specialization (DeepLearning.AI and Stanford, Coursera)', secplus: 'CompTIA Security+ certification', frm1: 'FRM Part I (passed)', lss: 'Lean Six Sigma Green Belt'};
const certNames = () => arr('cert').map((k) => CERT_NAME[k]).filter(Boolean);
const cfaLine = () => (has('cert', 'cfa1') ? 'CFA Level I (passed)' : has('cert', 'cfa1c') ? 'CFA Level I candidate' : '');
function gradeLong() {
  const g = gradeLine();
  if (!g) return '';
  const v = String(P.score || '').trim();
  return g.term === 'CWA' ? `Course Weighted Average (CWA) ${v}/100` : g.term === 'WAM' ? `Weighted Average Mark (WAM) ${v}/100` : g.txt;
}
function gradeLevel() {
  const g = gradeLine(), v = parseFloat(P.score);
  if (!g || !isFinite(v)) return '';
  if (g.term === 'CWA' || g.term === 'WAM') return v >= 75 ? 'strong' : v >= 65 ? 'solid' : '';
  if (/\/4\.0/.test(g.txt)) return v >= 3.5 ? 'strong' : v >= 3 ? 'solid' : '';
  if (/\/5\.0/.test(g.txt)) return v >= 4 ? 'strong' : v >= 3.5 ? 'solid' : '';
  return '';
}
const termLong = () => { const g = gradeLine(); return !g ? '' : g.term === 'CWA' ? 'Course Weighted Average' : g.term === 'WAM' ? 'Weighted Average Mark' : g.term === 'GPA' ? 'GPA' : 'academic record'; };

// what an improvement at work was, in a few forms
const TOOLN = {excel: 'an Excel tracker', python: 'a Python script', form: 'an online form', checklist: 'a checklist', automate: 'an automated Power Automate flow'};
const FIX = {
  queue: {seen: (av) => (av ? 'the check-in queues build up at the same hours' : 'customers wait at the same busy hours'), past: (av) => (av ? 'that check-in queues built up at the same hours every day' : 'that customers waited longest at the same hours every day'),
    cv: (t, av) => `Measured ${av ? 'check-in queue times' : 'waiting times'} with ${t} and proposed staffing changes for the peak hours`, ps: (t, av) => `I measured ${av ? 'check-in queue times' : 'waiting times'} with ${t} and proposed staffing changes for the peak hours`, metric: 'average waiting time', short: (av) => (av ? 'check-in queue times' : 'waiting times')},
  handover: {seen: () => 'information go missing at shift handovers', past: () => 'that information was being lost at shift handovers',
    cv: (t) => `Created ${t} to standardise shift handovers`, ps: (t) => `I created ${t} to standardise shift handovers`, metric: 'handover time', short: () => 'shift handovers'},
  errors: {seen: () => 'the same small errors repeat', past: () => 'that the same small errors kept recurring',
    cv: (t, av) => `Introduced ${t} to catch recurring errors${av ? ' before flights close' : ''}`, ps: (t, av) => `I introduced ${t} to catch recurring errors${av ? ' before flights close' : ''}`, metric: 'these errors', short: () => 'recurring errors'},
  reports: {seen: () => 'colleagues retype the same figures into reports', past: () => 'that colleagues were retyping the same figures into reports',
    cv: (t) => `Replaced a manual report with ${t}`, ps: (t) => `I replaced a manual report with ${t}`, metric: 'the time it took', short: () => 'a manual report'},
  roster: {seen: () => 'staffing miss the busiest hours', past: () => 'that staffing did not match the busiest hours',
    cv: (t) => `Built ${t} to match staffing to the busiest hours`, ps: (t) => `I built ${t} to match staffing to the busiest hours`, metric: 'peak waiting times', short: () => 'peak-hour staffing'},
};
function fixRes(form) {
  const r = one('fixRes'), f = FIX[one('fixWhat')];
  if (/^\d+$/.test(r)) return form === 'ps' ? `, which cut ${f.metric} by more than ${r}%` : form === 'ref' ? `; it cut ${f.metric} by more than ${r}%` : `, cutting ${f.metric} by over ${r}%`;
  if (r === 'used') return form === 'ps' ? ', which my team now uses' : form === 'ref' ? '; the team now uses it every day' : '; now used by the team';
  if (r === 'trial') return form === 'ps' ? ', which my team is now trialling' : form === 'ref' ? '; we are now trialling it across the team' : '; now being trialled by the team';
  return '';
}

// ---- the CV ----
function workBullets() {
  const av = isAv(), b = [], langs = langsAll();
  if (fixOn()) b.push(FIX[one('fixWhat')].cv(TOOLN[one('fixTool')] || 'a simple tool', av) + fixRes('cv') + '.');
  if (av) {
    const locs = [['checkin', 'check-in counters'], ['gate', 'boarding gates'], ['transfer', 'transfer and arrival halls'], ['info', 'flight information desks']].filter(([k]) => has('duty', k)).map(([, t]) => t);
    const tasks = [has('duty', 'checkin') && 'documents and bags', has('duty', 'gate') && 'boarding', has('duty', 'transfer') && 'connections', has('duty', 'info') && 'flight enquiries'].filter(Boolean);
    if (locs.length) b.push(`Serve ${one('vol') ? `${one('vol')}+ passengers per shift` : 'passengers'} at ${list(locs)}, handling ${list(tasks)}.`);
    else if (one('vol')) b.push(`Serve ${one('vol')}+ passengers per shift.`);
    if (didDisrupt()) b.push('Helped rebook and re-route passengers during flight delays and cancellations.');
    const iss = [has('duty', 'bag') && 'baggage cases (delayed, lost or excess bags)', has('duty', 'ticket') && 'ticketing changes'].filter(Boolean);
    if (iss.length) b.push(`Resolve ${list(iss)}${langs.length > 1 ? ` in ${list(langs)}` : ''}.`);
    if (has('duty', 'prep')) b.push(`Support pre- and post-flight preparation, including passenger lists, ${has('duty', 'special') ? 'special-assistance requests' : 'gate readiness'} and connection checks, so flights depart safely and on time.`);
    else if (has('duty', 'special')) b.push('Assist passengers who need special assistance, such as wheelchair users and unaccompanied minors.');
  } else {
    const per = one('vol') ? `${one('vol')}+ ` : '';
    if (has('duty', 'serve')) b.push(`Serve ${per}customers a day face to face, resolving requests on the spot${langs.length > 1 ? ` in ${list(langs)}` : ''}.`);
    else if (per) b.push(`Handle ${per}customer requests or cases a day, accurately and on time.`);
    if (has('duty', 'cases')) b.push('Handle customer cases and complaints through to resolution.');
    if (didDisrupt()) b.push('Kept service running during peak periods and disruptions, coordinating with other teams.');
    if (has('duty', 'records')) b.push('Process records and transactions accurately against company procedures.');
    if (has('duty', 'reports')) b.push('Prepare regular reports and figures for the team and managers.');
    if (has('duty', 'coord')) b.push('Coordinate with other teams to resolve issues quickly.');
    if (has('duty', 'sales')) b.push('Work to individual sales targets.');
  }
  if (has('win', 'lead')) b.push(`Act as shift lead when needed, allocating ${av ? 'counters' : 'tasks'} and breaks across the team.`);
  if (has('win', 'train')) b.push(`Trained new colleagues on ${av ? 'check-in and boarding procedures' : 'core procedures'}.`);
  if (has('win', 'commend')) b.push(`Received written commendations from ${who()} for service.`);
  if (has('win', 'award')) b.push('Received a company service award.');
  return b.slice(0, 6);
}
const CO_FACTS = [[/menzies cnac/i, 'Ground handler for 60+ airlines and cargo operators at HKIA (formerly Jardine Aviation Services)']];
const coFact = () => { const c = companyEN(); const hit = c && CO_FACTS.find(([re]) => re.test(c)); return hit ? hit[1] : ''; };
const PROJ_CV = {
  ml: () => ['Machine-learning Project', ['Built a baseline and an improved model in Python and published the code with tests and a README.']],
  case: () => ['Consulting-style Company Case', ['Compared three growth or cost options for a listed company with public data and recommended one in an 8–10 slide deck.']],
  lead: () => ['Workplace Initiative', ['Led a small initiative with a measurable goal and kept a record of the result.']],
  dash: () => ['Business Dashboard', [`Built a one-page dashboard${projTools().length ? ` in ${list(projTools().filter((t) => /Power BI|Tableau/.test(t)).concat(['Excel']).slice(0, 1))}` : ''} with 4–6 charts and one key insight.`]],
  equity: () => ['Equity Research Report', ['Valued a listed company with DCF and peer multiples and wrote a 6–10 page report with a recommendation.']],
  backtest: () => ['Portfolio Backtest in Python', ['Backtested a simple investment strategy including trading costs; reported return, volatility and maximum drawdown.']],
  pricing: () => ['Option Pricing in Python', ['Implemented Black-Scholes and Monte Carlo pricers and checked that they agree; computed Value-at-Risk for a small portfolio.']],
  econ: () => ['Econometrics Project', ['Ran regressions on real data and wrote up the results and their limits.']],
  fsa: () => ['Financial Statement Analysis', ['Computed three years of key ratios for a listed company and explained the unusual items from the notes.']],
  recon: () => ['Reconciliation Automation', ['Rebuilt a manual reconciliation in Excel Power Query so that it runs faster and is easier to check.']],
  optim: () => ['Scheduling Optimisation', ['Modelled a staffing or scheduling decision in Excel Solver and compared it with the current plan.']],
  lean: () => ['Lean Improvement at Work', ['Mapped a work process, removed one source of waste and measured the change.']],
  research: () => ['Research Brief', ['Wrote a 4–6 page brief on a question in the field, with a recommendation.']],
};
function trackProj() {
  if (isMitb()) return trackFor().projCV(isAv());
  return ['Delay Prediction Model', [`Built a simple prediction model${has('tools', 'Python') ? ' in Python (scikit-learn)' : ''} on the ${isAv() ? 'flight' : 'project'} data and reported its accuracy honestly.`]];
}
function cvProjects() {
  const out = [], pt = projTools(), find = enLine(A.projFind);
  const addData = () => {
    const name = isAv() ? 'HKIA Flight Punctuality Dashboard' : `${cap(IND.k === 'general' ? 'Industry' : IND.en)} Data Analysis`;
    const first = isAv() ? 'Collected and cleaned flight records from the Airport Authority\'s open flight-information data (DATA.GOV.HK) and measured delays by airline, hour and destination.'
      : `Analysed public ${IND.k === 'general' ? '' : IND.en + ' '}data to answer: ${fill(IND.q[0], 'en').replace(/\?$/, '').replace(/^\w/, (c) => c.toLowerCase())}.`;
    out.push({name: `${name}${pt.length ? ` — ${pt.join(', ')}` : ''}`, dates: '', link: '', bullets: [first, `Built an interactive dashboard${find ? `; found that ${find}` : ''}.`].join('\n')});
  };
  for (const k of projOptions()) {
    if (!projDone(k)) continue;
    if (k === 'data') addData();
    if (k === 'track') { const [n, bs] = trackProj(); out.push({name: n, dates: '', link: '', bullets: bs.join('\n')}); }
  }
  for (const k of projOptions()) if (k !== 'data' && k !== 'track' && PROJ_CV[k] && projDone(k)) { const [n, bs] = PROJ_CV[k](); out.push({name: n, dates: '', link: '', bullets: bs.join('\n')}); }
  return out;
}
function eduLines() {
  const out = [], g = gradeLong(), cs = P.courses || [];
  const top = cs.filter((c) => c.mark != null).sort((a, b) => b.mark - a.mark).slice(0, 4);
  if (g || top.length) out.push([g ? g + '.' : '', top.length ? `Top marks: ${top.map((c) => `${c.title} (${c.mark})`).join(', ')}.` : ''].filter(Boolean).join(' '));
  for (const c of coursesOrdered()) {
    const f = factOf(c), mk = goodMark(c) ? ` (${c.mark}/100)` : '';
    if (f) out.push(`${f.label}, ${c.title}${mk}: ${f.cv}`);
    else { const t = KIND_CV[courseKind(c).k]; if (t) out.push(`Coursework, ${c.title}${mk}: ${t}`); }
  }
  return out;
}
function langLine() {
  const ls = langsAll(), eng = P.engmed || AU.test(P.school || '') ? 'English (professional; degree taught in English)' : 'English', rest = ls.slice(1);
  return [eng, rest.length ? `${list(rest)} (fluent)` : ''].filter(Boolean).join('; ');
}
function cvProfile() {
  const deg = majorEN() ? `${cap(majorEN())} graduate` : 'Graduate', sch = schoolShort() ? ` (${schoolShort()})` : '';
  const at = placeEN() ? ` at ${placeEN()}` : companyEN() ? ` at ${companyEN()}` : '';
  const role = jobEN() ? ` working as ${art(jobEN())} ${jobEN()}${at}` : '';
  const tt = [...techTools(), ...tools().filter((t) => t === 'Excel')];
  const g = goalKeys(), aim = g.length ? GOALS_AIM(g) : '';
  const use = tt.length ? `Uses ${list(tt)} to turn ${majorKind() === 'biz' && jobEN() ? 'operational and financial data' : 'data'} into decisions${aim ? `; aiming for ${aim}` : ''}.` : aim ? `Aiming for ${aim}.` : '';
  return [`${deg}${sch}${role}.`, use].filter(Boolean).join(' ');
}
function genCV() {
  const name = enOnly(A.name);
  return {name: name ? name.toUpperCase() : '', email: A.email || '', phone: A.phone || '', place: enOnly(A.city), links: A.link || '', summary: cvProfile(),
    exp: jobEN() ? [{role: jobEN(), org: companyEN(), place: [placeEN(), coFact()].filter(Boolean).join(' · '), dates: P.wstart ? `${ymTxt(P.wstart)} – Present` : '', bullets: workBullets().join('\n')}] : [],
    proj: cvProjects(),
    edu: [{school: schoolEN(), degree: degreeName(), dates: A.grad ? `Graduated ${ymTxt(A.grad)}` : '', grade: '', notes: eduLines().join('\n')}],
    skills: tools().join(', '), certs: [cfaLine(), ...certNames()].filter(Boolean).join('; '), langs: langLine()};
}

// ---- career goals, by programme type ----
const sgOn = () => has('why', 'sg');
const sgx = (a, b) => (sgOn() ? a : b);
const SG = () => (sgOn() ? ' in Singapore' : '');
const indName = () => (IND.k === 'general' ? 'my industry' : `the ${IND.en} industry`);
const GOALS = {
  itbiz: {
    indus: {aim: () => [`data analytics`, isAv() ? 'aviation' : IND.k === 'general' ? 'my industry' : IND.en],
      short: () => (isAv() ? `join ${sgx('Singapore\'s aviation sector', 'the aviation sector')} as a data or business analyst, for example in airline revenue management or airport operations analytics, where pricing, forecasting and passenger flow meet`
        : `work as a data or business analyst in ${indName()}${SG()}${jobEN() ? ', where I already understand how the work is done' : ''}`),
      long: () => (isAv() ? 'lead analytics and digital transformation projects that help airports and airlines run on connected data' : `lead analytics and digital transformation projects in ${indName()}`),
      sec: () => (isAv() ? 'analytics roles in aviation' : `analytics roles in ${indName()}`)},
    finsvc: {aim: () => ['data analytics', 'financial services'], short: () => `work as a data analyst in ${sgx('a Singapore bank or fintech firm', 'a bank or fintech firm')}, building the models and dashboards behind credit, payments and customer decisions`,
      long: () => 'lead an analytics team that makes financial services faster and fairer for customers', sec: () => 'analytics roles in banking and fintech'},
    dt: {aim: () => ['digital transformation', ''], short: () => `lead digital transformation projects${SG()} as a business analyst or IT project manager, turning manual processes into reliable digital ones`, long: () => 'lead transformation programmes for a large organisation in Asia', sec: () => 'digital transformation roles'},
    product: {aim: () => ['product management', ''], short: () => `work as a product manager for digital services${SG()}, deciding what to build from what users actually need`, long: () => 'lead a product team that builds services people rely on every day', sec: () => 'product roles'},
    consult: {aim: () => ['technology consulting', ''], short: () => `join a technology consulting team${SG()}, helping companies choose and adopt the right systems`, long: () => 'lead digital strategy work for clients across Asia', sec: () => 'technology consulting'},
    ai: {aim: () => ['AI engineering', ''], short: () => `work as an AI or machine-learning engineer${SG()}, building tools that frontline teams can rely on`, long: () => 'lead a team that builds AI products people trust', sec: () => 'AI roles'},
    cyber: {aim: () => ['cybersecurity and technology risk', ''], short: () => `work as a cybersecurity or technology risk analyst${SG()}, protecting the systems that ${isAv() ? 'airports, airlines' : 'organisations'} and their customers depend on`, long: () => 'lead security for an organisation that cannot afford to stop', sec: () => 'technology risk roles'},
  },
  tech: {
    ds: {aim: () => ['data science', ''], short: () => `work as a data scientist${SG()}, building models that teams actually use`, long: () => 'lead a data science team', sec: () => 'data science roles'},
    mle: {aim: () => ['machine-learning engineering', ''], short: () => `work as a machine-learning engineer${SG()}, taking models from notebooks into production`, long: () => 'lead the engineering of AI products', sec: () => 'machine-learning engineering'},
    swe: {aim: () => ['software engineering', ''], short: () => `work as a software engineer${SG()} on products that serve many users`, long: () => 'lead engineering teams', sec: () => 'software roles'},
    indus: {aim: () => ['data analytics', isAv() ? 'aviation' : IND.k === 'general' ? '' : IND.en], short: () => `work as a data analyst in ${indName()}${SG()}`, long: () => `lead analytics in ${indName()}`, sec: () => `analytics roles in ${indName()}`},
  },
  fin: {
    ib: {aim: () => ['corporate finance', ''], short: () => `work in corporate finance or investment banking${SG()}, building the models behind deals and financing decisions`, long: () => 'advise companies on their major financial decisions', sec: () => 'corporate finance roles'},
    am: {aim: () => ['investment research', ''], short: () => `work as an investment analyst${SG()}, researching companies and building portfolios`, long: () => 'manage portfolios for long-term investors', sec: () => 'investment research'},
    wm: {aim: () => ['wealth management', ''], short: () => `work in wealth management or private banking${SG()}, advising clients on their investments`, long: () => 'lead a team of advisers serving clients across Asia', sec: () => 'wealth management'},
    risk: {aim: () => ['risk management', ''], short: () => `work in risk management${SG()}, measuring and controlling financial risk`, long: () => 'lead a risk function at a financial institution', sec: () => 'risk management'},
  },
  quant: {
    qr: {aim: () => ['quantitative research', ''], short: () => `work as a quantitative researcher${SG()}, building and testing models of markets`, long: () => 'lead a quantitative research team', sec: () => 'quantitative research'},
    qd: {aim: () => ['quantitative development', ''], short: () => `work as a quant developer or trader${SG()}, turning models into trading systems`, long: () => 'run systematic strategies', sec: () => 'quant development'},
    risk: {aim: () => ['risk and model validation', ''], short: () => `work in model validation or market risk${SG()}`, long: () => 'lead a model risk team', sec: () => 'risk roles'},
  },
  econ: {
    policy: {aim: () => ['economic research', ''], short: () => `work in economic research or policy${SG()}, using data to answer questions that matter to people`, long: () => 'lead research that shapes economic policy', sec: () => 'research roles'},
    ds: {aim: () => ['data analytics', ''], short: () => `work as a data analyst${SG()}, applying economic thinking to business data`, long: () => 'lead an analytics team', sec: () => 'data analytics'},
  },
  acct: {
    audit: {aim: () => ['audit', ''], short: () => `join an audit firm${SG()}, where accuracy and judgement protect investors`, long: () => 'lead audit engagements as a chartered accountant', sec: () => 'audit'},
    fa: {aim: () => ['financial analysis', ''], short: () => `work in financial analysis or FP&A${SG()}, helping managers plan with reliable numbers`, long: () => 'become a finance director', sec: () => 'financial analysis'},
    acda: {aim: () => ['accounting analytics', ''], short: () => `work in accounting analytics${SG()}, automating reporting and finding risks in financial data`, long: () => 'lead finance transformation in a large company', sec: () => 'accounting analytics'},
  },
  ops: {
    scm: {aim: () => ['supply-chain analytics', ''], short: () => `work as a supply-chain or logistics analyst${SG()}, using data to make operations faster and cheaper`, long: () => 'lead supply-chain operations across Asia', sec: () => 'supply-chain analytics'},
    opsm: {aim: () => ['operations management', ''], short: () => `work as an operations manager${SG()}, running processes that teams and customers rely on`, long: () => 'lead operations for a regional business', sec: () => 'operations management'},
  },
  mgmt: {
    mt: {aim: () => ['general management', ''], short: () => `join a management trainee programme${SG()}, rotating through functions to learn how a business runs`, long: () => 'lead a business unit', sec: () => 'general management'},
    consult: {aim: () => ['consulting', ''], short: () => `join a consulting firm${SG()}, solving business problems for clients`, long: () => 'lead client engagements', sec: () => 'consulting'},
    mkt: {aim: () => ['marketing', ''], short: () => `work in marketing or brand management${SG()}, using customer data to build brands`, long: () => 'lead a brand', sec: () => 'marketing'},
    bd: {aim: () => ['business development', ''], short: () => `work in business development${SG()}, finding and winning new markets`, long: () => 'lead regional growth', sec: () => 'business development'},
  },
  other: {field: {aim: () => ['a professional role in this field', ''], short: () => `build a professional career in this field${SG()}`, long: () => 'take on leadership in it', sec: () => ''}},
};
const goalObj = (k) => (GOALS[PTK] || GOALS.other)[k] || null;
function GOALS_AIM(keys) {
  const parts = keys.map(goalObj).filter(Boolean).map((g) => g.aim());
  if (!parts.length) return '';
  if (parts.length === 2 && parts[0][0] === parts[1][0] && parts[0][1] && parts[1][1]) return `${parts[0][0]} roles in ${parts[0][1]} and ${parts[1][1]}`;
  if (parts.every(([, a]) => !a)) return `${parts.map(([r]) => r).join(' or ')} roles`;
  return list(parts.map(([r, a]) => `${r}${a ? ` roles in ${a}` : ' roles'}`));
}

// ---- statement 1: career and personal goals, and why this programme ----
const LESSON = {itbiz: 'good service depends as much on how information flows as on how hard people work', tech: 'the most useful answers are often hidden in data that nobody has had time to analyse', ops: 'a small delay in one step can ripple through a whole operation',
  fin: 'good decisions depend on reading the numbers clearly under pressure', quant: 'a model is only as good as its test against real data', econ: 'individual decisions add up to patterns worth explaining', acct: 'trust depends on numbers that are accurate and checked',
  mgmt: 'results depend on how well people are organised and led', other: 'real problems rarely fit neatly inside one discipline'};
const OPEN2 = {itbiz: 'My interest in data began at', tech: 'My interest in technology grew at', fin: 'My interest in finance took shape at', quant: 'My interest in quantitative work began at', econ: 'My interest in economics grew at', acct: 'My interest in accounting began at',
  ops: 'My interest in operations began at', mgmt: 'My interest in business took shape at', other: 'My interest in this field began at'};
const LIMIT = {itbiz: 'I can clean data and build simple models, but I lack the foundations in data management, machine learning and system design that an organisation needs before it trusts a tool with live operations.',
  tech: 'I can build working prototypes, but I need deeper foundations in algorithms, statistics and machine learning to build systems that last.', ops: 'I can measure and improve one process, but I lack the analytics and optimisation methods to improve a whole network.',
  fin: 'I can build basic models, but I need the depth in valuation, markets and risk that only rigorous training gives.', quant: 'I can implement standard models, but I need deeper training in stochastic calculus, numerical methods and statistics.',
  econ: 'I can run basic regressions, but I need stronger econometric methods to answer causal questions properly.', acct: 'I understand the basics, but I need a full grounding in accounting standards, audit and analytics.',
  mgmt: 'I can organise people and tasks, but I need frameworks in strategy, finance and leadership to run a business.', other: 'I have made a start, but I need structured training to go further.'};
const WHYP = {itbiz: 'it combines technical courses with business application, so I would learn both to build solutions and to make them work inside an organisation', tech: 'it offers the technical depth I am missing, from programming and statistics to machine learning',
  ops: 'it teaches the analytics and optimisation methods that operations at scale depend on', fin: 'it gives the rigorous grounding in valuation, markets and risk that finance roles expect', quant: 'it combines the mathematics, statistics and programming that quantitative roles demand',
  econ: 'it trains economists to work with real data and causal methods', acct: 'it provides the complete accounting grounding the profession requires', mgmt: 'it builds the business foundations and leadership practice I need', other: 'it gives the structured training this field requires'};
const PERSONAL = {itbiz: () => `My personal goal is to become a bridge between frontline teams and technology teams: someone who can explain a model to ${isAv() ? 'a duty manager' : 'an operations manager'} and ${isAv() ? 'a counter problem' : 'a frontline problem'} to an engineer.`,
  tech: () => 'My personal goal is to become an engineer who understands the people who use what I build.', ops: () => 'My personal goal is to become the person a team trusts to fix what slows it down.',
  fin: () => 'My personal goal is to become a professional whose analysis clients trust because it is honest about both returns and risks.', quant: () => 'My personal goal is to become a researcher who is as rigorous about testing ideas as about creating them.',
  econ: () => 'My personal goal is to explain economic questions clearly enough that people outside economics can act on the answers.', acct: () => 'My personal goal is to become a professional whose numbers others can rely on without a second check.',
  mgmt: () => 'My personal goal is to become a leader who brings out the best in a team.', other: () => 'My personal goal is to keep learning and to become an expert others can rely on.'};
const PROJ_PS = {ml: 'In my own time I built a machine-learning project in Python, starting from a simple baseline and improving it step by step.', case: 'In my own time I worked through a consulting-style case on a listed company, comparing three options and recommending one.',
  lead: 'At work I also led a small initiative with a measurable goal.', dash: 'I also built a one-page business dashboard to track the numbers my team cares about.', equity: 'In my own time I wrote an equity research report, valuing a listed company with DCF and peer multiples.',
  backtest: 'I also backtested a simple investment strategy in Python, including trading costs, and learned how easily results can be overfitted.', pricing: 'In my own time I implemented Black-Scholes and Monte Carlo option pricers in Python and checked that they agree.',
  econ: 'I also ran an econometrics project on real data and wrote up both the results and their limits.', maths: 'I refreshed my calculus, linear algebra and statistics through graded online courses.',
  fsa: 'I also analysed three years of a listed company\'s financial statements and explained the unusual items from the notes.', recon: 'At work I rebuilt a manual reconciliation in Excel Power Query, which made it faster and easier to check.',
  acctcourse: 'I also completed an introductory financial accounting course.', optim: 'I also modelled a scheduling decision in Excel Solver and compared the result with the current plan.', lean: 'At work I mapped one process, removed a source of waste and measured the change.',
  research: 'I also wrote a short research brief on a question in this field, with a recommendation.', course: 'I also completed a graded online course in the core subject of this programme.'};

function hookPara() {
  const st = one('story'), job = jobEN(), co = coShort(), at = co ? ` at ${co}` : '', place = placeEN(), lesson = isMitb() ? (st === 'disrupt' && trackFor().lessonBad) || trackFor().lesson : LESSON[PTK] || LESSON.other, line = enLine(A.storyLine), pr = progShort();
  const asJob = job ? `As ${art(job)} ${job}${at}, ` : '';
  if (st === 'disrupt') {
    return isAv() ? [[`On the days when flights are delayed or cancelled, the queues at ${place || 'the airport'} grow faster than any team can clear them.`, 1], [line ? `${cap(line)}.` : '', 2],
      [job ? `${asJob}I have helped passengers through days like these, while they waited for answers about new flights, hotels and bags.` : '', 1], [`Those days taught me that ${lesson}.`, 1], [`That lesson is why I am applying to ${pr}.`, 1]]
      : [['The busiest and most disrupted days at work show how much depends on getting the right information to the right person.', 1], [line ? `${cap(line)}.` : '', 2], [job ? `${asJob}I have worked through many of them with my team.` : '', 1], [`They taught me that ${lesson}.`, 1], [`That lesson is why I am applying to ${pr}.`, 1]];
  }
  if (st === 'help') {
    return [[line ? `${cap(line)}.` : `${isAv() ? 'A passenger' : 'A customer'} once reached my ${isAv() ? 'counter' : 'desk'} with a problem that had no quick answer.`, 1], ['Solving it meant finding the right information fast and explaining the options clearly.', 1],
      [job ? `${asJob}I meet versions of that problem every week, and they have taught me that ${lesson}.` : `Moments like that taught me that ${lesson}.`, 1], [`That is why I am applying to ${pr}.`, 1]];
  }
  if (st === 'fix' && fixOn()) {
    return [[`Every week ${place ? `at ${place}` : 'at work'}, I watched ${FIX[one('fixWhat')].seen(isAv())}.`, 1], [line ? `${cap(line)}.` : '', 2], [`${asJob}I decided to measure the problem instead of accepting it.`, 1], [`It taught me that ${lesson}.`, 1], [`That lesson is why I am applying to ${pr}.`, 1]];
  }
  if (job) {
    return isAv() ? [[`After a degree in ${majorEN() || 'business'}, I chose to start my career at ${place || 'the airport'} as ${art(job)} ${job} because I wanted to see how a large, time-critical operation actually works.`, 1], [`${co ? `At ${co}, I` : 'I'} see every day that ${lesson}.`, 1], [`That is why I am applying to ${pr}.`, 1]]
      : [[`After a degree in ${majorEN() || 'my field'}, I chose to start my career as ${art(job)} ${job}${at} to see how a real organisation works from the inside.`, 1], [`Every day I see that ${lesson}.`, 1], [`That is why I am applying to ${pr}.`, 1]];
  }
  return [[`During my degree${majorEN() ? ` in ${majorEN()}` : ''}${schoolShort() ? ` at ${schoolThe()}` : ''}, I learned that ${lesson}.`, 1], [`That is why I am applying to ${pr}.`, 1]];
}
function academicPara() {
  const cs = coursesOrdered(), sch = schoolThe() || 'university', maj = majorEN(), open = isMitb() ? trackFor().open : OPEN2[PTK] || OPEN2.other, out = [[`${open} ${sch}${maj ? `, where I studied ${maj}` : ''}.`, 1]];
  if (!cs.length) return out;
  const [c1, c2] = cs, f1 = factOf(c1);
  if (f1 && f1.ps) { out.push([`The course that changed my direction was ${c1.title}.`, 1], [f1.ps, 1], [f1.lesson || '', 2]); }
  else { const k = KIND_PS[courseKind(c1).k]; out.push([`The course that pulled me in this direction was ${c1.title}${goodMark(c1) ? `, where I scored ${c1.mark}` : ''}${k ? `; it ${k}` : ''}.`, 1]); }
  if (c2) { const f2 = factOf(c2), add = (f2 && f2.ps2) || KIND_PS2[courseKind(c2).k] || KIND_PS2.gen; out.push([`${c2.title}${goodMark(c2) ? `, in which I scored ${c2.mark},` : ''} ${add}.`, 2]); }
  return out;
}
function dataSentence() {
  const pt = projTools(), find = enLine(A.projFind);
  if (isAv()) return `In my own time I built a dashboard of flight punctuality at Hong Kong International Airport from the Airport Authority's open data${pt.length ? `, using ${list(pt)}` : ''}${find ? `; it showed that ${find}` : ''}.`;
  return `In my own time I analysed public ${IND.k === 'general' ? '' : IND.en + ' '}data to answer a question I care about: ${fill(IND.q[0], 'en').replace(/\?$/, '').replace(/^\w/, (c) => c.toLowerCase())}${find ? `. I found that ${find}` : ''}.`;
}
function trackSentence() {
  if (isMitb()) return trackFor().projPS(isAv());
  return `I then built a simple prediction model${has('tools', 'Python') ? ' in Python' : ''} to see what the data could and could not tell me.`;
}
function donePara() {
  const out = [], fx = fixOn(), certs = certNames();
  if (fx) out.push([jobEN() ? 'At work I began to use these skills on real problems.' : '', 2], [FIX[one('fixWhat')].ps(TOOLN[one('fixTool')] || 'a simple tool', isAv()) + fixRes('ps') + '.', 1]);
  for (const k of projOptions()) if (projDone(k)) { if (k === 'data') out.push([dataSentence(), 1]); if (k === 'track') out.push([trackSentence(), 1]); }
  for (const k of projOptions()) if (k !== 'data' && k !== 'track' && PROJ_PS[k] && projDone(k)) out.push([PROJ_PS[k], 2]);
  if (certs.length) out.push([`I also completed the ${list(certs)}.`, 2]);
  const nProj = (fx ? 1 : 0) + projOptions().filter(projDone).length, anyProj = nProj > 0;
  if (!anyProj && selfTaught().length) out.push([`Outside work I have been teaching myself ${list(selfTaught())}.`, 1]);
  if (out.some(([t]) => t)) { out.push([`${nProj > 1 ? 'Together, these projects showed me my limits' : nProj === 1 ? 'It also showed me my limits' : 'This also showed me how far I still have to go'}: ${isMitb() ? trackFor().limit : LIMIT[PTK] || LIMIT.other}`, 1]); return out; }
  if (jobEN()) {
    const d = isAv() ? [has('duty', 'checkin') && 'work at the check-in counters', has('duty', 'gate') && 'manage boarding at the gates', (has('duty', 'bag') || has('duty', 'ticket')) && 'resolve baggage and ticketing problems', has('duty', 'prep') && 'prepare flights before and after departure'].filter(Boolean)
      : [has('duty', 'serve') && 'serve customers', has('duty', 'cases') && 'resolve cases and complaints', has('duty', 'reports') && 'prepare reports', has('duty', 'coord') && 'coordinate with other teams'].filter(Boolean);
    out.push([`In my role I ${d.length ? list(d) : `work closely with ${who()} and colleagues every day`}, which gives me a close view of how ${isAv() ? 'airport operations' : 'the operation'} really work${isAv() ? '' : 's'}.`, 1], ['What I do not yet have is the training to improve them with data and technology.', 1]);
  }
  return out;
}
function whyPara(gap) {
  const t = trackFor(), maj = majorEN(), g = goalKeys(), pr = progShort(), out = [];
  if (t) {
    out.push([gap ? `${cap(pr)} is built for this gap.` : `${cap(pr)} is the right next step for me.`, 1], [`In the ${t.en} track, ${t.why}.`, 1]);
    if (g.includes('finsvc') && t.k === 'dsa') out.push([`I also plan to take Data Science in Financial Services as an elective, to connect analytics with my ${maj ? maj.toLowerCase() + ' ' : ''}degree.`, 2]);
    if (g.includes('indus') && (t.k === 'fta' || t.k === 'dt') && jobEN()) out.push(['I also plan to take Applied Data Science in Operations as an elective, to bring these methods back to the operations I know.', 2]);
    out.push([`${has('why', 'intern') ? 'Most importantly' : 'Just as important'}, the internship would let me test these skills inside a Singapore company before I graduate.`, has('why', 'intern') ? 1 : 2]);
    out.push(['Learning alongside classmates from engineering and computing would also challenge how I approach problems.', 3]);
  } else {
    out.push([`${cap(pr)} at ${uniFull()} is ${gap ? 'built for this gap' : 'the right next step for me'}: ${WHYP[PTK] || WHYP.other}.`, 1]);
    out.push(['I would use every applied project and internship opportunity the programme offers to practise on real problems before I graduate.', 2]);
    out.push(['Learning alongside classmates from different backgrounds would also challenge how I approach problems.', 3]);
  }
  return out;
}
function goalsPara() {
  const ks = goalKeys(), def = (Q.goal[PTK] || Q.goal.other)[0][0], g1 = goalObj(ks[0] || def) || goalObj(def), g2 = ks[1] ? goalObj(ks[1]) : null, maj = majorEN(), out = [];
  out.push([`After ${progShort()}, I aim to ${g1.short()}.`, 1]);
  const fitTxt = PTK === 'itbiz' && (ks[0] || def) === 'indus' && isAv() && majorKind() === 'biz' && maj ? `My ${maj.toLowerCase()} training makes revenue analytics a natural fit` : isMitb() && trackFor().k === 'fta' && majorKind() === 'biz' && maj ? `My ${maj.toLowerCase()} degree already gives me the language of this industry` : isMitb() && trackFor().k === 'dt' && jobEN() ? 'Working on the front line has taught me which problems are worth solving first' : '';
  if (fitTxt || (g2 && g2.sec())) out.push([fitTxt ? `${fitTxt}${g2 && g2.sec() ? `, and the same skills keep ${g2.sec()} open to me` : ''}.` : `The same skills would keep ${g2.sec()} open to me.`, 2]);
  out.push([`In the long term, I want to ${g1.long()}.`, 1]);
  return out;
}
function closePara() {
  const tk = isMitb() ? trackFor() : null, out = [[tk ? tk.personal(isAv()) : (PERSONAL[PTK] || PERSONAL.other)(), 1]];
  if (PTK === 'itbiz' && isAv() && didDisrupt() && (!tk || ['dsa', 'dt', 'ai'].includes(tk.k))) out.push(['On the next day of delays, I want the agent at the counter to see every option on one screen, and I want to be one of the people who made that possible.', 2]);
  else out.push([`${cap(progShort())} is the step that turns that goal into a plan.`, 2]);
  return out;
}
// keep a statement inside its word limit: drop optional sentences when long, add true filler when short
function fitWords(paras, min, max, fillers) {
  const text = () => paras.map((p) => p.map(([t]) => t).filter(Boolean).join(' ')).filter(Boolean);
  let n = wc(text().join(' '));
  for (const lvl of [3, 2]) for (let i = paras.length - 1; i >= 0 && n > max; i--) for (let j = paras[i].length - 1; j >= 0 && n > max; j--) if (paras[i][j][1] === lvl && paras[i][j][0]) { n -= wc(paras[i][j][0]); paras[i][j] = ['', lvl]; }
  for (const [pi, f] of fillers || []) { if (n >= min) break; const t = f(); if (t && paras[pi] && paras[pi].some(([x]) => x)) { paras[pi].push([t, 3]); n += wc(t); } }
  return text();
}
function genPS1(min = 500, max = 600) {
  const done = donePara(), paras = [hookPara(), academicPara(), done, whyPara(done.some(([t]) => t)), goalsPara(), closePara()];
  return fitWords(paras, min, max, [
    [3, () => (jobEN() ? `In class, I can bring ${isAv() || has('duty', 'serve') ? 'a frontline' : 'a practical'} view of how ${isAv() ? 'an airport' : IND.k === 'banking' ? 'a bank' : 'a real organisation'} works, which complements classmates from ${['itbiz', 'tech'].includes(PTK) ? 'technical' : 'other'} backgrounds.` : '')],
    [3, () => (langsAll().length > 1 ? `Working in ${list(langsAll())} has also prepared me for a class, and a career, that cross cultures.` : '')],
    [4, () => (sgOn() ? `Singapore, where ${isAv() ? 'aviation, finance and technology meet' : 'so many regional teams are based'}, is where I want to build that career.` : '')],
    [2, () => `Before the programme starts, I will keep practising ${techTools().length ? list(techTools()) : 'the tools I use'} so that I can contribute from the first week.`],
  ]);
}

// ---- statement 2: abilities the grades do not show, or a weakness ----
const ABIL = {
  calm: {short: 'staying calm and useful when a plan falls apart', link: 'Intensive terms and internship deadlines reward people who stay calm and keep moving.', measure: 'whether I can find a way forward when a plan falls apart'},
  self: {short: 'teaching myself whatever a problem requires', link: 'Projects and internships reward people who can pick up a new tool quickly instead of waiting to be taught.', measure: 'whether I can learn what a problem requires'},
  bridge: {short: 'communicating across languages and teams', link: 'Group projects with classmates from different countries and fields need someone who can listen, translate between viewpoints and keep a team moving under deadlines.', measure: 'whether I can bring people with different needs to the same answer'},
  people: {short: 'helping others learn and succeed', link: 'Group projects work best with teammates who help others succeed, not only themselves.', measure: 'whether I can help a team succeed'},
  accurate: {short: 'staying accurate when the pressure is on', link: 'Technical courses reward the habit of checking work before trusting it.', measure: 'whether my work holds up when it matters'},
};
const FOCUS = {itbiz: 'analysis', tech: 'technology', fin: 'finance', quant: 'quantitative work', econ: 'economics', acct: 'accounting', ops: 'operations', mgmt: 'business', other: 'this field'};
function abilities() {
  const pick = arr('abil').filter((k) => ABIL[k]).slice(0, 2);
  const pref = ['calm', 'self', 'bridge', 'people', 'accurate'].filter((k) => !pick.includes(k));
  const evid = {self: projDone('data') || selfTaught().length || certNames().length, bridge: langsAll().length > 1, people: has('win', 'train') || has('win', 'lead'), calm: true, accurate: true};
  for (const k of pref) { if (pick.length >= 2) break; if (evid[k]) pick.push(k); }
  return pick;
}
function abilPara(k, ord) {
  const av = isAv(), pt = projTools();
  if (k === 'calm') return [[`The ${ord} is clearest ${av ? 'at the transfer desk and on disrupted days' : 'when work goes wrong'}.`, 1],
    ['In moments like this, the job is not only to sympathise but to turn panic into options.', 1], [`I keep a simple routine: confirm the facts first, then list every option, then explain the choice in the ${av ? 'passenger' : 'customer'}'s own language.`, 1],
    ['It sounds basic, but it stops me from promising what I cannot deliver.', 2], ['I have also learned to say clearly what I do not know yet, and to come back with an answer rather than guess.', 3], [has('win', 'commend') ? `${av ? 'Passengers' : 'Customers'} have written to thank me for this kind of help.` : '', 2],
    [didDisrupt() ? `On days of ${av ? 'delays and cancellations' : 'peaks and disruptions'}, the same routine keeps me steady through a long queue.` : '', 3], ['Calm, for me, is not the absence of pressure; it is having a method when the pressure arrives.', 3]];
  if (k === 'self') return [[`The ${ord} ability is learning on my own.`, 1],
    [projDone('data') ? `When I decided to analyse ${av ? 'flight delays' : `${IND.k === 'general' ? 'public' : IND.en} data`}, I had to learn the tools myself${pt.length ? `, starting with ${list(pt)}` : ''}.` : '', 1],
    [projDone('data') ? `I worked through online courses and documentation, and fixed my own errors, until I could collect, clean and chart real records from ${av ? 'the Airport Authority\'s open data' : 'public sources'}.` : '', 1],
    [certNames().length ? `I also completed the ${list(certNames())} in my own time.` : '', 2],
    [!projDone('data') && selfTaught().length ? `Outside work, I have been teaching myself ${list(selfTaught())} from online courses and documentation.` : '', 1],
    [!projDone('data') && !selfTaught().length && !certNames().length ? 'When a task needs a tool I do not know, I learn it from documentation and online courses instead of waiting to be taught.' : '', 1],
    [`This taught me to break an unfamiliar problem into steps, find reliable sources and keep going when ${projDone('data') ? 'the code fails' : 'progress is slow'}.`, 1],
    [fixOn() ? `I used the same approach at work when I built ${TOOLN[one('fixTool')] || 'a simple tool'} for ${FIX[one('fixWhat')].short(av)}.` : '', 2],
    ['No course assigned these tasks; I took them on because a problem in front of me needed solving.', 2], ['I keep notes of what I learn, so that the next problem starts from a higher base.', 3]];
  if (k === 'bridge') { const others = av ? 'passengers, airline staff and colleagues' : 'customers, colleagues and other teams'; return [[`The ${ord} is communicating across languages and teams.`, 1],
    [langsAll().length > 1 ? `Working in ${list(langsAll())}, I often translate between ${others}.` : `At work I often translate between ${others}, who rarely want the same thing.`, 1],
    ['I have learned to listen for what someone needs, not only what they say, and to repeat it back in words the other side understands.', 1],
    [`Switching languages is the easy part; the harder skill is switching viewpoints, so that ${av ? 'a passenger, a ramp team and an airline agent' : 'a customer, a manager and a technical team'} each hear what matters to them.`, 3],
    [has('win', 'lead') ? 'As a shift lead, I use the same skill to turn a busy situation into clear instructions for the team.' : '', 2], ['In a team, that makes me the person who turns a messy request into clear next steps.', 2]]; }
  if (k === 'people') return [[`The ${ord} is helping others learn and succeed.`, 1],
    [has('win', 'train') ? `I have trained new colleagues on ${av ? 'check-in and boarding procedures' : 'our core procedures'}, which taught me to break a routine I know by heart into steps a newcomer can follow.` : 'Colleagues often come to me when they are unsure how to handle a case, and I make time to explain rather than simply take over.', 1],
    ['I check understanding instead of assuming it, and I let people try before I step in.', 2], ['Teaching others has also made me better at my own job, because explaining a procedure exposes the parts I had never really understood.', 3], [has('win', 'lead') ? 'As a shift lead, I share out tasks and breaks so that nobody is left alone at the busiest moments.' : '', 2]];
  return [[`The ${ord} is staying accurate when the pressure is on.`, 1],
    [av ? 'At the airport, a wrong name, document or bag tag can strand a passenger, so I double-check the details that cannot be undone, even when the queue is long.' : 'In my job, a small error in a record can cost a customer time or money, so I double-check the details that cannot be undone, even at peak times.', 1],
    ['I keep short checklists for the steps where mistakes are most likely, and I review my own work before it leaves my hands.', 2], [`Speed matters ${av ? 'at a counter' : 'at work'}, but a mistake that has to be undone later costs everyone more time.`, 3],
    [fixOn() && one('fixWhat') === 'errors' ? `That habit led me to build ${TOOLN[one('fixTool')] || 'a checklist'} that catches recurring errors for the whole team.` : '', 2]];
}
const PAIR = {calmself: 'Staying calm with people shows me what users actually experience; learning on my own lets me build something that helps them.', calmbridge: 'Staying calm lets me think; communicating well lets everyone else act on what I find.',
  selfbridge: 'Learning on my own lets me build solutions; communicating well makes sure they are understood and used.', calmpeople: 'Staying calm keeps me steady; helping others keeps the whole team steady.',
  selfaccurate: 'Learning new tools makes me faster; checking my work makes sure that speed does not cost accuracy.'};
const CLOSE2 = {itbiz: (p) => `At ${p}, I hope to turn it into a career of solving operational problems with data${isAv() ? ', rather than one counter at a time' : ''}.`, tech: (p) => `At ${p}, I hope to turn it into a career of building technology people rely on.`,
  fin: (p) => `At ${p}, I hope to turn it into a career of making sound financial decisions under pressure.`, quant: (p) => `At ${p}, I hope to turn it into rigorous quantitative work.`, econ: (p) => `At ${p}, I hope to turn it into research that explains real problems.`,
  acct: (p) => `At ${p}, I hope to turn it into a career built on trustworthy numbers.`, ops: (p) => `At ${p}, I hope to turn it into a career of running operations that work.`, mgmt: (p) => `At ${p}, I hope to turn it into a career of leading people well.`, other: (p) => `At ${p}, I hope to build on it.`};
function talentParas() {
  const [a1, a2] = abilities(), g = gradeLine(), lvl = gradeLevel();
  const tops = pickCourses().filter((c) => c.mark != null).sort((x, y) => y.mark - x.mark);
  const intro = [[`My transcript records ${g ? (lvl ? `${art(lvl)} ${lvl} ${termLong()}` : `my ${termLong()}`) : 'what I learned in class'}${tops.length ? `, with my best marks in the courses closest to ${isMitb() ? trackFor().focus : FOCUS[PTK] || 'this field'}, such as ${list(tops.map((c) => `${c.title} (${c.mark})`))}` : ''}.`, 1],
    [`What it cannot show are two abilities I have built outside the exam hall: ${ABIL[a1].short}, and ${ABIL[a2].short}.`, 1]];
  const link = [['These two abilities reinforce each other.', 2], [PAIR[a1 + a2] || PAIR[a2 + a1] || 'Together they let me understand a problem and then do something about it.', 2], [`Both matter at ${progShort()}.`, 1], [ABIL[a1].link, 1], [ABIL[a2].link, 1]];
  const close = [['Grades measure how well I perform in an exam.', 1], [`${isAv() ? 'The airport' : jobEN() ? 'Work' : 'Life outside class'} has measured something else: ${ABIL[a1].measure}.`, 1],
    [`That is the ability I want to bring to ${PR.uni === 'SMU' ? 'SMU' : uniFull()}.`, 1], [isMitb() ? trackFor().close2(progShort(), isAv()) : (CLOSE2[PTK] || CLOSE2.other)(progShort()), 2]];
  return [intro, abilPara(a1, 'first'), abilPara(a2, 'second'), link, close];
}
const WEAK = {
  ask: {desc: 'hesitating to ask for help or to speak up', ctx: 'For a long time I hesitated to ask questions or raise problems, because I did not want to look unprepared.', cost: 'It cost me time: I would spend an hour looking for an answer a colleague could have given me in a minute, and small problems grew before anyone else knew about them.',
    why: 'Looking back, it came from a good intention: I wanted to solve things myself. But in a team, a problem raised early is cheaper for everyone.', res: 'Today I raise problems early and learn faster from colleagues', habit: 'ask early, share problems with the team and learn from classmates whose skills differ from mine'},
  perfect: {desc: 'perfectionism', ctx: 'I used to treat every task as if it had to be perfect before anyone saw it.', cost: 'It slowed me down: I polished details that did not matter while more important work waited, and I shared drafts too late for others to help.',
    why: 'Care for quality is useful, but I had confused it with control: I did not trust a draft to be seen until it was finished.', res: 'Today I deliver on time and put my care where it matters most', habit: 'share early, take feedback and put my effort where it counts'},
  public: {desc: 'nerves when speaking to a group', ctx: 'Speaking to one person has never been hard for me, but speaking to a group used to make me freeze.', cost: 'It meant my ideas often went unheard in meetings, even when I had prepared them carefully.',
    why: 'I realised the problem was not what I had to say but how little practice I had saying it to more than one person.', res: 'Today I can brief a team clearly and calmly', habit: 'speak up in class discussions and present our team\'s work'},
  no: {desc: 'taking on too much instead of saying no', ctx: 'I used to accept every request, because saying no felt unhelpful.', cost: 'The result was too many half-finished tasks, late evenings and, sometimes, work that was not my best.',
    why: 'I had to accept that saying yes to everything is not the same as being reliable.', res: 'Today I take on what I can do well and finish it', habit: 'agree clear roles in group work and deliver what I promise'},
};
const WFIX = {rule: {ask: 'I set myself a simple rule: if I am stuck for more than fifteen minutes, I ask.', perfect: 'I set myself a simple rule: share a first version when it is about seventy per cent ready, and improve it with feedback.',
  public: 'I set myself a simple rule: speak at least once in every meeting, even briefly.', no: 'I set myself a simple rule: before accepting a task, I check what it would push aside, and I say so.'},
  practice: {ask: 'I looked for low-risk chances to speak up, such as raising one issue at each team briefing.', perfect: 'I practised working to time limits on small tasks, so that I learned where good enough really is.',
    public: 'I volunteered for short briefings in front of colleagues to practise.', no: 'I practised saying no politely, offering an alternative time or a colleague who could help.'},
  feedback: {all: 'I asked my supervisor for regular feedback on whether I was improving.'}};
function weakParas() {
  const w = WEAK[one('weak')] ? one('weak') : 'ask', W = WEAK[w], fx = arr('wfix').length ? arr('wfix') : ['rule'];
  const acts = fx.map((k) => (k === 'feedback' ? WFIX.feedback.all : WFIX[k] && WFIX[k][w])).filter(Boolean);
  const extra = [w === 'ask' && has('win', 'train') ? ', and new colleagues now come to me with their own questions' : '', w === 'public' && has('win', 'lead') ? ', and as a shift lead I brief the team at the start of each shift' : ''].join('');
  return [[[`My biggest weakness has been ${W.desc}.`, 1], [W.ctx, 1]], [[W.cost, 1], [W.why, 2]], [['I decided to change it.', 1], ...acts.map((a) => [a, 1])],
    [[`${W.res}${extra}.`, 1], ['The change is not finished, but it is real, and I can see it in how I work every week.', 2]],
    [[`At ${progShort()}, with its group projects and demanding pace, I will keep the same habit: ${W.habit}.`, 1], ['I would rather show a weakness honestly, together with the work I have done on it, than pretend I do not have one.', 2]]];
}
function genPS2(min = 500, max = 600) {
  const paras = one('ps2') === 'weak' ? weakParas() : talentParas();
  return fitWords(paras, min, max, [
    [paras.length - 2, () => (langsAll().length > 1 && !abilities().includes('bridge') ? `Working in ${list(langsAll())} has also taught me to explain the same thing in more than one way until it lands.` : '')],
    [paras.length - 2, () => (jobEN() ? 'Often, the most useful thing I can bring to a team is a clear account of what is actually happening on the ground.' : '')],
    [paras.length - 2, () => (one('ps2') !== 'weak' ? 'Both abilities grew out of work rather than coursework, which is exactly why my transcript cannot show them.' : '')],
    [1, () => (isAv() && one('ps2') !== 'weak' ? 'Hong Kong International Airport is one of the busiest airports in Asia, and it has been a demanding place to learn this.' : '')],
  ]);
}

// ---- referees: sample letters for them to adapt, and the emails to ask them ----
const PRON = {he: {s: 'he', o: 'him', p: 'his', r: 'himself', has: 'has', is: 'is'}, she: {s: 'she', o: 'her', p: 'her', r: 'herself', has: 'has', is: 'is'}, they: {s: 'they', o: 'them', p: 'their', r: 'themselves', has: 'have', is: 'are'}};
const pron = () => PRON[one('pron')] || PRON.they;
const s3 = (v) => (/[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : /(s|sh|ch|x|z|o)$/.test(v) ? v + 'es' : v + 's');
const vb = (v) => (pron().s === 'they' ? v : s3(v));
function refCourse() {
  const picks = pickCourses().filter((c) => c.mark != null), all = (P.courses || []).filter((c) => c.mark != null);
  return picks.find((c) => factOf(c) && factOf(c).ps) || picks.slice().sort((a, b) => b.mark - a.mark)[0] || all.slice().sort((a, b) => b.mark - a.mark)[0] || null;
}
const refTitle1 = () => one('ref1t') || 'Supervisor';
const refTitle2 = () => (one('ref2') === 'lect' ? 'Lecturer' : isAv() ? 'Duty Manager' : 'Manager');
function letterWork() {
  const nm = enOnly(A.name) || 'the applicant', p = pron(), job = jobEN() || 'team member', co = coShort(), t = refTitle1(), av = isAv(), out = [];
  out.push(`I am pleased to recommend ${nm} for the ${progFull()} at ${uniFull()}. As ${art(t)} ${t}${co ? ` at ${co}` : ''}, I have supervised ${nm}'s work as ${art(job)} ${job}${P.wstart ? ` since ${ymTxt(P.wstart, true)}` : ''}.`);
  const locs = av ? [['checkin', 'check-in counters'], ['gate', 'boarding gates'], ['transfer', 'transfer and arrival halls'], ['info', 'flight information desks']].filter(([k]) => has('duty', k)).map(([, x]) => x) : [];
  const iss = av ? [has('duty', 'bag') && 'baggage problems', has('duty', 'ticket') && 'ticketing changes'].filter(Boolean) : [has('duty', 'cases') && 'customer cases and complaints', has('duty', 'records') && 'records and transactions'].filter(Boolean);
  const d = [locs.length ? `${cap(p.s)} ${vb('work')} at our ${list(locs)}.` : '', iss.length ? `${cap(p.s)} ${locs.length ? 'also ' : ''}${vb('handle')} ${list(iss)}.` : '',
    one('vol') ? (av ? `${cap(p.s)} regularly ${vb('serve')} more than ${one('vol')} passengers in a shift without losing accuracy.` : `${cap(p.s)} regularly ${vb('handle')} more than ${one('vol')} requests or cases a day without losing accuracy.`) : '',
    didDisrupt() ? `On disrupted days, ${p.s} ${vb('stay')} calm, ${vb('follow')} procedure and ${vb('keep')} ${who()} informed.` : '',
    has('win', 'commend') ? `${cap(who())} have written to commend ${p.p} service.` : ''].filter(Boolean);
  if (isMitb()) d.push(trackFor().ref(cap(p.s), p.s));
  out.push(d.length ? d.join(' ') : `${cap(p.s)} ${p.is} reliable, careful and consistent in ${p.p} daily work.`);
  if (fixOn()) out.push(`What sets ${nm} apart is initiative. ${cap(p.s)} noticed ${FIX[one('fixWhat')].past(av)}, measured it with ${TOOLN[one('fixTool')] || 'a simple tool'} and proposed a practical change${fixRes('ref')}.`);
  if (projDone('data') || selfTaught().length || certNames().length) {
    const bits = [projDone('data') ? `In ${p.p} own time, ${p.s} built ${av ? 'a dashboard of flight punctuality at our airport from public data' : `an analysis of public ${IND.k === 'general' ? '' : IND.en + ' '}data`}${projTools().length ? ` using ${list(projTools())}` : ''}.` : selfTaught().length ? `${cap(p.s)} ${p.has} taught ${p.r} ${list(selfTaught())} outside work.` : '',
      certNames().length ? `${cap(p.s)} also completed the ${list(certNames())} while working full time.` : ''].filter(Boolean);
    out.push(`${nm} also brings an unusual interest in data and technology${av || has('duty', 'serve') ? ' for a frontline role' : ''}. ${bits.join(' ')} This curiosity and persistence are exactly what a demanding ${['itbiz', 'tech', 'quant', 'econ'].includes(PTK) ? 'technical ' : ''}programme needs.`);
  }
  const pp = [langsAll().length > 1 ? `${cap(p.s)} ${vb('communicate')} clearly in ${list(langsAll())}, which makes ${p.o} a natural point of contact for ${who()} and colleagues alike.` : '',
    has('win', 'train') ? `${cap(p.s)} also ${vb('help')} train new colleagues, patiently and thoroughly.` : '', has('win', 'lead') ? `When needed, ${p.s} ${vb('act')} as shift lead, and the team trusts ${p.o}.` : ''].filter(Boolean);
  out.push(pp.length ? pp.join(' ') : `${cap(p.s)} ${vb('work')} well with colleagues across teams and ${vb('take')} feedback seriously.`);
  out.push(`I recommend ${nm} without reservation. ${cap(p.s)} ${p.has} the reliability, initiative and curiosity to do well in the ${progFull()} and to contribute to the class.`);
  return ['To the Admissions Committee,', ...out, `${enOnly(A.ref1Name) ? enOnly(A.ref1Name) + '\n' : ''}${t}${av ? ', Passenger Services' : ''}${co ? `, ${co}` : ''}`];
}
function letterMgr() {
  const nm = enOnly(A.name) || 'the applicant', p = pron(), job = jobEN() || 'team member', co = coShort(), t = refTitle2(), av = isAv(), out = [];
  out.push(`I am writing in support of ${nm}'s application to the ${progFull()} at ${uniFull()}. As ${art(t)} ${t}${co ? ` at ${co}` : ''}, I oversee the team in which ${nm} has worked as ${art(job)} ${job}${P.wstart ? ` since ${ymTxt(P.wstart, true)}` : ''}.`);
  out.push(fixOn() ? `Among the staff I oversee, ${nm} stands out for initiative. ${cap(p.s)} did not simply accept ${FIX[one('fixWhat')].short(av)} as part of the job: ${p.s} measured the problem, built ${TOOLN[one('fixTool')] || 'a simple tool'} and proposed a change${fixRes('ref')}. That is the kind of thinking we want more of.`
    : `Among the staff I oversee, ${nm} stands out for reliability. ${cap(p.s)} ${vb('do')} the basics well every day${didDisrupt() ? ` and ${vb('stay')} composed when operations are disrupted` : ''}.`);
  if (projDone('data') || selfTaught().length || certNames().length) out.push(`${nm} combines frontline experience with a genuine interest in data and technology${projDone('data') ? `: in ${p.p} own time ${p.s} built ${av ? 'a flight-punctuality dashboard from public airport data' : 'a data analysis project on public data'}` : selfTaught().length ? `, and ${p.has} taught ${p.r} ${list(selfTaught())}` : certNames().length ? `, and ${p.has} completed the ${list(certNames())}` : ''}. ${cap(p.s)} ${vb('understand')} both how our operation really works and how better information could improve it, a rare combination at ${p.p} stage of career.`);
  out.push(`${has('win', 'train') || has('win', 'lead') ? `${cap(p.s)} ${p.has} also taken on responsibility beyond ${p.p} role, ${has('win', 'lead') ? 'acting as shift lead' : 'helping to train new colleagues'}. ` : ''}I am confident that ${nm} will make the most of the ${progFull()} and contribute actively to class discussions and group work.`);
  out.push(`I support ${p.p} application with enthusiasm.`);
  return ['To the Admissions Committee,', ...out, `${enOnly(A.ref2Name) ? enOnly(A.ref2Name) + '\n' : ''}${t}${co ? `, ${co}` : ''}`];
}
function letterLect() {
  const nm = enOnly(A.name) || 'the applicant', p = pron(), c = refCourse(), f = c ? factOf(c) : null, out = [], job = jobEN(), co = coShort();
  out.push(`I am pleased to recommend ${nm}, who studied ${majorEN() || 'at our university'}${majorEN() && schoolShort() ? ` at ${schoolThe()}` : ''}${c ? ` and took my course ${c.title}${c.code ? ` (${c.code})` : ''}${c.mark != null ? `, in which ${p.s} scored ${c.mark}/100` : ''}` : ''}.`);
  if (c) out.push(f && f.ref ? `${f.ref} ${nm}'s work showed both the technical skill and the reasoning the task requires.` : `The course required ${KIND_REF[courseKind(c).k] || KIND_REF.gen}, and ${nm}'s mark reflects solid work in both.`);
  if (job) out.push(`I understand that since graduating, ${nm} has been working as ${art(job)} ${job}${co ? ` at ${co}` : ''}${projDone('data') ? ` and has taken on data projects in ${p.p} own time` : ''}. That combination of practical experience and continued learning is a good foundation for a demanding master's programme.`);
  out.push(`I believe ${nm} has the analytical ability and motivation to succeed in the ${progFull()} at ${uniFull()}, and I recommend ${p.o} for admission.`);
  return ['To the Admissions Committee,', ...out, `${enOnly(A.ref2Name) ? enOnly(A.ref2Name) + '\n' : ''}Lecturer${schoolShort() ? `, ${schoolShort()}` : ''}`];
}
const greet = (name) => (enOnly(name) ? `Dear ${enOnly(name)},` : 'Hello,');
function mailWork() {
  const nm = enOnly(A.name) || '', t = targetIntake().d, w = windowFor(t), form = addM(w.open, 1), since = ymTxt(P.wstart, true);
  return [`Subject: Would you be my referee for ${uniPoss()} ${progFull()}?`, greet(A.ref1Name),
    `I am applying to ${uniFull()}'s ${progFull()} for the ${MONTHS_LONG[t.getMonth() + 1]} ${t.getFullYear()} intake. As you have supervised my work${since ? ` since ${since}` : ''}, I would be grateful if you would act as one of my two referees. The university will email you a short online form after I submit, likely in ${MONTHS_LONG[form.getMonth() + 1]} ${form.getFullYear()}.`,
    `To make it easy, I have attached my CV and a short summary of my work${fixOn() ? `, including my work on ${FIX[one('fixWhat')].short(isAv())} and its results` : ''}. The programme is most interested in my reliability, problem-solving and ability to work with ${['itbiz', 'tech', 'ops'].includes(PTK) ? 'data and technology' : 'numbers and people'}.`,
    'Thank you very much for your support.', `Best regards,\n${nm}`].join('\n\n');
}
function mailSecond() {
  const nm = enOnly(A.name) || '', t = targetIntake().d, intake = `${MONTHS_LONG[t.getMonth() + 1]} ${t.getFullYear()}`;
  if (one('ref2') === 'lect') {
    const c = refCourse(), f = c ? factOf(c) : null, job = jobEN(), co = coShort(), started = /^\d{4}-\d{2}$/.test(P.wstart || '') && D(+P.wstart.slice(0, 4), +P.wstart.slice(5)) <= NOW;
    return [`Subject: Request to be my referee for ${uniPoss()} ${progFull()}`, greet(A.ref2Name),
      c ? `I hope you are well. I was in your ${c.title}${c.code ? ` (${c.code})` : ''} class at ${schoolThe() || 'university'}${c.mark != null ? `, where I scored ${c.mark}` : ''}${f ? ` and completed the ${f.short}` : ''}.` : `I hope you are well. I was one of your students at ${schoolThe() || 'university'}.`,
      `${[A.grad ? `I graduated in ${ymTxt(A.grad, true)}` : '', job ? `${A.grad ? '' : 'I '}${started ? 'now work' : `will start${P.wstart ? ` in ${ymTxt(P.wstart, true)}` : ''}`} as ${art(job)} ${job}${co ? ` at ${co}` : ''}` : ''].filter(Boolean).join(' and ')}${A.grad || job ? '. ' : ''}I plan to apply to ${uniFull()}'s ${progFull()} for the ${intake} intake, and I would be very grateful if you would be willing to act as one of my two referees. The university would send you a short online form after I submit.`,
      'I will send you my CV and a short summary of my work closer to the time. May I keep you updated in the meantime?', `Kind regards,\n${nm}`].join('\n\n');
  }
  return [`Subject: Would you support my application to ${uniPoss()} ${progFull()}?`, greet(A.ref2Name),
    `I am applying to ${uniFull()}'s ${progFull()} for the ${intake} intake, and I would be honoured if you would act as one of my two referees, alongside my direct supervisor. The university will email you a short online form after I submit.`,
    `I have attached my CV and a one-page summary${fixOn() ? ` of my work on ${FIX[one('fixWhat')].short(isAv())} and its results` : ' of my work'}, so you have the details to hand.`, 'Thank you for considering it.', `Best regards,\n${nm}`].join('\n\n');
}
