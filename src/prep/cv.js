// ---------- the CV: one page, written for the chosen programme and track, changed on the spot ----------
// Each line knows whether it is true today. What is not true yet is purple and names what has to be prepared first (PREP, prepare.js).
// The words come from this file; what the reader changes is kept apart (A.cv), so a better text here never overwrites their own.
const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const strs = (x) => (Array.isArray(x) ? x.filter((y) => typeof y === 'string') : []);
function cvS() {
  const c = A.cv = obj(A.cv);
  c.ed = Object.fromEntries(Object.entries(obj(c.ed)).filter(([, v]) => typeof v === 'string')); c.off = strs(c.off);
  c.add = (Array.isArray(c.add) ? c.add : []).filter((x) => x && typeof x.id === 'string' && SECS.some(([k]) => k === x.sec)).map((x) => Object.fromEntries(Object.entries(x).filter(([, v]) => typeof v === 'string' || v === true)));
  if (c.v !== 2) { c.v = 2; c.use = 'intern'; }   // the CV starts as the one for internships
  c.use = ['school', 'intern', 'job'].includes(c.use) ? c.use : 'intern'; c.view = c.view === 'now' ? 'now' : 'full'; c.short = !!c.short; c.all = !!c.all; c.focus = cvFocus()[c.focus] ? c.focus : '';
  return c;
}
// the sections, in the order an application in Singapore uses them
const SECS = [['edu', 'Education'], ['exp', 'Work Experience'], ['intern', 'Internship Experience'], ['sim', 'Job Simulations (Online)'], ['proj', 'Projects'], ['act', 'Extracurricular Activities'], ['sk', 'Skills & Interests']];

// what the reader is looking for, in one line at the top of a CV for internships and jobs
const CV_AIM = {fta: 'customer checks, payments or risk', dt: 'operations improvement or digital projects', dsa: 'data analytics', ai: 'applied AI or data', cyb: 'security or technology risk', gen: 'data or business analysis'};
// what a reader can ask to bring forward: [label], words for the line at the top, order of the work lines, of the projects and of the skills
const CV_FOCUS = {
  fta: {
    kyc: {n: ['customer checks, anti-money laundering', '客户审查、反洗钱'], aim: 'customer checks (KYC) and anti-money laundering', e: ['e1', 'e2', 'e5', 'e3', 'e4'], p: ['pa', 'pr', 'pc', 'pw', 'ci', 'cq'], s: ['kyc', 'sql', 'rec'], re: /kyc|aml|反洗钱|客户审查|客户调查|尽职|合规|complian|money.?launder|due.?diligence/i},
    pay: {n: ['payments, reconciliation', '支付、对账'], aim: 'payments and reconciliation', e: ['e2', 'e5', 'e1', 'e3', 'e4'], p: ['pr', 'pa', 'pc', 'pw', 'ci', 'cq'], s: ['rec', 'excel'], re: /支付|对账|结算|清算|payment|reconcil|settle/i},
    risk: {n: ['risk, credit, fraud', '风险、信贷、反欺诈'], aim: 'risk analysis', e: ['e1', 'e5', 'e2', 'e3', 'e4'], p: ['pc', 'pa', 'cq', 'pr', 'pw', 'ci'], s: ['credit', 'python', 'sql'], re: /风险|风控|信贷|信用|欺诈|诈骗|fraud|credit|\brisk/i},
    data: {n: ['data analysis', '数据分析'], aim: 'data analysis in finance', e: ['e5', 'e3', 'e1', 'e2', 'e4'], p: ['pa', 'pc', 'cq', 'pr', 'pw', 'ci'], s: ['sql', 'python', 'excel'], re: /数据|分析|sql|python|data|analy/i},
  },
  '*': {
    ops: {n: ['process improvement', '流程改进、运营'], aim: 'operations and process improvement', e: ['e3', 'e2', 'e5', 'e4', 'e1'], p: [], s: [], re: /流程|运营|效率|process|operation|improv/i},
    data: {n: ['data analysis', '数据分析'], aim: 'data analysis', e: ['e5', 'e3', 'e1', 'e2', 'e4'], p: ['pd', 'pt', 'cq', 'pw'], s: ['sql', 'python', 'excel'], re: /数据|分析|sql|python|data|analy/i},
    svc: {n: ['service, working with people', '服务、和人打交道'], aim: 'client-facing roles', e: ['e1', 'e2', 'e4', 'e5', 'e3'], p: [], s: [], re: /服务|沟通|客户|service|communicat|client|people/i},
  },
};
const cvFocus = () => CV_FOCUS[planKind()] || CV_FOCUS['*'];
const USES = {school: ['Applying to the programme', '申请学校'], intern: ['Internship', '投实习'], job: ['Full-time job', '投正职']};

// the projects of each track: name, role, lines [heading, text, how early it may give way when the page is full]
const CV_TRACK = {
  dt: () => ['Process Digitalisation Proposal', 'Independent Project', [['Process Mapping', 'Mapped one work process from start to finish, timed every stage and marked where people wait or type the same data twice', 0], ['Business Case', 'Designed a digital version that removes the slowest steps, with its costs, savings and risks on one page', 0]]],
  dsa: (av) => ['Delay Prediction Model', 'Independent Project (Python)', [['Modelling', `Predicted which ${av ? 'flights' : 'cases'} would be late from past records and tested the model on weeks it had not seen`, 0], ['Evaluation', 'Compared it with a simple baseline and explained which mistakes it still makes and what they would cost', 1]]],
  ai: (av) => [`${av ? 'Airline' : 'Customer'} Feedback Classifier`, 'Independent Project (Python)', [['Modelling', `Sorted ${av ? 'airline passengers\'' : 'customers\''} messages by topic of complaint, from a simple baseline to a stronger model, and measured the difference`, 0], ['Error Analysis', 'Read the messages it still got wrong, grouped them by cause and wrote down when a person has to decide', 1]]],
  cyb: () => ['Security Home Lab', 'Independent Project', [['Monitoring', 'Built a small home lab and reviewed its logs for suspicious activity', 0], ['Incident Report', 'Wrote an incident report with a timeline, the cause and the controls that would have stopped it', 1]]],
};
// short online simulations by employers. They are named as what they are: not internships
const CV_SIM = {
  dsa: [['s1', 'British Airways (Forage)', 'Job Simulation, Data Science', [['Data Modelling', 'Modelled how many passengers could use an airport lounge and wrote down the assumptions behind the numbers', 2]]]],
  cyb: [['s1', 'Commonwealth Bank (Forage)', 'Job Simulation, Introduction to Cybersecurity', [['Fraud Data & Incidents', 'Analysed fraud data in Splunk and worked through the response to a security incident', 2]]]],
};
// what the two internships of a longer programme could look like once they are done: the numbers are examples
const CV_INTERN = {
  fta: [['Compliance Intern (KYC and Transaction Monitoring)', [['Customer Due Diligence', 'Reviewed [10] new business customers a week: documents, owners, source of funds, risk rating', 0], ['Transaction Monitoring', 'Checked [20] alerts a day, closed the harmless ones with written reasons and passed on the rest', 0], ['Reporting', 'Replaced a manual weekly report with SQL and Excel, saving the team [3] hours a week', 0]]],
    ['Operations Intern (part-time)', [['Payments & Reconciliation', 'Matched [200] payments a day between two systems and found the cause of every difference', 0]]]],
  dt: [['Digital Transformation Intern', [['Process Mapping', 'Interviewed [8] users, mapped how [2] processes really run and wrote the requirements for a new system', 0], ['Testing & Rollout', 'Tested the new version against [30] cases, trained [20] users and collected what still had to be fixed', 0]]], ['Operations Intern (part-time)', [['Automation', 'Automated a weekly report, saving the team [3] hours a week', 0]]]],
  dsa: [['Data Analyst Intern', [['Analysis', 'Answered [10] business questions with SQL and Python and presented the results to managers', 0], ['Dashboards', 'Built a dashboard that [15] colleagues use every week instead of a manual report', 0]]], ['Data Intern (part-time)', [['Data Quality', 'Cleaned [5] data sources and wrote checks that catch missing and duplicate records', 0]]]],
  ai: [['AI Engineer Intern', [['Modelling', 'Built and tested a model that sorts [1,000] customer messages a day by topic', 0], ['Going Live', 'Added tests and monitoring, and agreed with users when a person has to check the result', 0]]], ['Data Intern (part-time)', [['Data Preparation', 'Labelled and cleaned [2,000] examples and measured how often people agree on the label', 0]]]],
  cyb: [['Technology Risk Intern', [['Controls Testing', 'Tested [12] access and change controls and wrote up the gaps with a suggested fix for each', 0], ['Monitoring', 'Reviewed [20] security alerts a day and passed real incidents on with a clear summary', 0]]], ['IT Support Intern (part-time)', [['Access Management', 'Handled [15] access requests a day and removed accounts that nobody used', 0]]]],
  gen: [['[Role] Intern', [['[Main Task]', '[What you did, with which tool, and what came out of it, with a number]', 0]]]],
};
const mmyy = (s) => (/^\d{4}-\d{2}/.test(s || '') ? `${s.slice(5, 7)}/${s.slice(0, 4)}` : ''), dmy = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`, upTo = (a, b) => [a, b].filter(Boolean).join('–');
// "Curtin University Singapore": the name on the left, the city on the right
const schoolParts = () => { const n = schoolEN(), m = /^(.*\bUniversity)[\s,]+(Singapore)$/i.exec(n); return m ? [m[1], 'Singapore'] : [n, '']; };

/** Every entry and line of the CV before the reader's own changes. Entries: {id, sec, ent, head, loc, role, dates}; lines: {id, sec, of, lead, text}.
 *  todo: what has to be prepared before it is true. opt: how early it gives way when the page is full (0: never). */
function cvLines() {
  const c = cvS(), kind = planKind(), F = cvFocus()[c.focus] || null, av = isAv(), out = [], list0 = prepTimes(prepList()), have = new Map(list0.map((g) => [g.k, g])), done = prepS().done, t0 = targetIntake().d, began = NOW >= workStart(), past = c.use !== 'school', plan = lenPlan(t0);
  const wait = (todo) => (todo || []).filter((k) => (k === 'start' ? !began : k === 'enrol' ? NOW < t0 : have.has(k) && !done[k]));
  const ent = (id, sec, head, loc, role, dates, todo, more) => out.push({id, sec, ent: true, head, loc, role, dates, todo: wait(todo), ...(more || {})});
  const add = (id, sec, of, lead, text, todo, opt = 0) => out.push({id, sec, of, lead, text, todo: wait(todo), opt});
  // the month something was finished, or is planned to be
  const when = (k) => (done[k] ? mmyy(done[k]) : have.has(k) ? dmy(have.get(k).end || have.get(k).from || NOW) : '');
  const real = [...new Set([...tools(), ...courseTools()])];
  if (past) out.push({id: 'aim', sec: 'top', text: `Looking for ${c.use === 'intern' ? 'a six-month internship' : 'a full-time role'} in ${F ? F.aim : CV_AIM[kind]}${c.use === 'job' ? ' in Singapore' : ''}`, todo: []});

  // education
  if (past) {
    ent('m', 'edu', uniFull().replace(/^the /, 'The '), 'Singapore', isMitb() ? `Master of IT in Business (${trackFor().en})` : progFull(), upTo(dmy(t0), c.use === 'intern' ? 'Present' : dmy(plan.end)), ['enrol'], {two: true, keep: true});
    if (isMitb()) add('m1', 'edu', 'm', 'Courses', TRK.MITB_TRACKS.find((t) => t.k === kind).core.join(', '), ['enrol'], 1);
  }
  if (P.school || P.major) {
    const [sn, sl] = schoolParts(), g = gradeLine(), mk = (x) => x.mark != null && x.mark >= 75 && !c.nograde;
    ent('deg', 'edu', sn, sl, degreeName(), upTo(mmyy(A.start), mmyy(A.grad)), [], {two: true, keep: true});
    if (g && !c.nograde) add('cwa', 'edu', 'deg', g.term === 'CWA' ? 'CWA (Course-Weighted Average)' : g.term === 'WAM' ? 'WAM (Weighted Average Mark)' : g.term || 'Grade', g.txt.replace(/^(?:CWA|WAM|GPA) /, ''), []);
    const cs = (P.courses || []).map((x) => [courseScore(x), x]).filter(([w]) => w > 0).sort((x, y) => y[0] - x[0]).slice(0, 6).map(([, x]) => x);
    // as many as two lines hold
    const names = [...cs.filter(mk).sort((x, y) => y.mark - x.mark).map((x) => `${x.title} (${x.mark})`), ...cs.filter((x) => !mk(x)).map((x) => x.title)]; while (names.length > 2 && names.join(', ').length > 205) names.pop();
    if (names.length) add('c2', 'edu', 'deg', 'Major Coursework', names.join(', '), []);
  }

  // work
  if (hasWork()) {
    ent('job', 'exp', companyEN(), placeEN(), jobEN(), upTo(mmyy(P.wstart), past ? dmy(addM(t0, -1)) : 'Present'), ['start'], {two: true, keys: {h: 'f:company', l: 'f:place', r: 'f:job'}});
    const v = (now, then) => (past ? then : now), who2 = av ? 'passengers' : 'customers', inL = langsAll().length > 1 ? ` in ${list(langsAll())}` : '';
    const e = {
      e1: av ? ['Identity & Document Checks', `${v('Check', 'Checked')} passports, visas and entry rules for about [150] passengers a shift, ${v('spot', 'spotted')} the detail that does not match and ${v('refer', 'referred')} doubtful cases to a supervisor before departure`.replace(past ? 'does not match' : '\0', 'did not match'), ['log'], 0]
        : ['Accuracy & Service', `${v('Handle', 'Handled')} about [40] customer requests a shift, ${v('check', 'checked')} each one against the rules and ${v('pass', 'passed')} doubtful cases to a supervisor`, ['log'], 0],
      e2: av ? ['Case Handling Across Teams', `${v('Solve', 'Solved')} about [300] delay, baggage and document cases a year with airline, immigration and ramp teams, and ${v('explain', 'explained')} each decision to passengers${inL}`, ['log'], 0]
        : ['Case Handling Across Teams', `${v('Solve', 'Solved')} about [200] cases a year together with other teams, and ${v('explain', 'explained')} each decision to customers${inL}`, ['log'], 0],
      ...(av ? {e6: ['Boarding & Enquiries', `${v('Run', 'Ran')} boarding at the gate for about [10] flights a week, from the first call to the final count, and ${v('answer', 'answered')} passengers' questions at the enquiry counter${inL}`, ['log'], 2]} : {}),
      e5: ['Records & Reporting', `${v('Keep', 'Kept')} an Excel log of cases by type, action and result, and ${v('use', 'used')} pivot tables to show the team which [3] problems ${v('come', 'came')} up most`, ['log', ...(kind === 'fta' ? ['recon'] : ['excel'])], 1],
      e3: ['Process Improvement', `Timed ${av ? 'check-in' : 'a daily process'} step by step, found the slowest step and proposed a fix that the team tried, saving [2] minutes ${av ? 'per passenger' : 'each time'} without dropping a single check`, ['fix'], 0],
      e4: ['Training', `Wrote a one-page guide to the ${av ? 'check' : 'task'} that newcomers get wrong most often and trained [3] new colleagues with it`, ['train'], 1],
    };
    const order1 = F && F.e.length ? F.e : kind === 'dt' ? ['e3', 'e5', 'e2', 'e4', 'e1'] : kind === 'dsa' || kind === 'ai' ? ['e5', 'e3', 'e1', 'e2', 'e4'] : ['e1', 'e2', 'e5', 'e3', 'e4'];
    for (const k of order1.flatMap((x) => (x === 'e2' && e.e6 ? ['e2', 'e6'] : [x]))) add(k, 'exp', 'job', e[k][0], e[k][1], ['start', ...e[k][2]], e[k][3]);
  }

  // internships come after enrolment; until then there are employers' online simulations, named as such
  if (c.use === 'job') CV_INTERN[kind].slice(0, plan.runs.length).forEach(([role, bs], i) => {
    const id = i ? 'i1' : 'i2';
    ent(id, 'intern', '[Company]', 'Singapore', role, upTo(...plan.runs[i].map(dmy)), ['enrol'], {two: true});
    bs.forEach(([lead, text, opt], j) => add(id + 'abc'[j], 'intern', id, lead, text, ['enrol'], opt));
  });
  else for (const [id, co, role, bs] of CV_SIM[kind] || []) {
    ent(id, 'sim', co, 'Online', role, when('sim'), ['sim'], {two: true});
    bs.forEach(([lead, text, opt], j) => add(id + 'abc'[j], 'sim', id, lead, text, ['sim'], opt));
  }

  // projects
  const p = {}, put = (id, name, role, dates, todo, bs) => { p[id] = {name, role, dates, todo, bs}; };
  if (kind === 'fta') {
    // [numbers in brackets] are examples until the reader has their own
    put('pa', 'Anti-Money-Laundering Monitoring', 'Independent Project (SQL, Python)', when('aml'), ['aml'], [['Detection', 'Wrote [five] SQL rules and a machine-learning model that search 9.5 million synthetic payments for 17 laundering patterns; with the same 100 alerts a day, both together found [60]% of the accounts and the rules alone [35]%', 0],
      ['Investigation', 'Worked [20] alerts to a decision with case notes, rated customer risk under MAS Notice 626 and drafted [three] suspicious transaction reports', 0], ['Thresholds', 'Tested every threshold above and below the line and wrote down why each was chosen', 3]]);
    put('pr', 'Three-Way Payment Reconciliation Tool', 'Independent Project (Python)', when('recon'), ['recon'], [['Matching', 'Built a tool that matches 50,000 simulated orders with the payment processor\'s payouts and the bank statement, including fees, refunds, batches and exchange rates', 0],
      ['Findings', 'Explained all 3,882 differences by 11 causes, among them a missing payout of S$52,126, and turned them into a one-page daily report', 0], ['Reliability', 'Wrote automatic tests and an ageing list of what is still open after each day', 3]]);
    put('pc', 'Credit Card Default Model', 'Independent Project (Python)', when('credit'), ['credit'], [['Modelling', 'Built a scorecard and two challenger models on 30,000 real, anonymous credit card customers and set the cut-off by expected loss', 0],
      ['Validation', 'Checked separation, calibration, stability and fairness, and wrote the model document a bank would keep', 1]]);
    if (done.quant) put('pv', 'Trading Strategy Test', 'Independent Project (Python)', mmyy(done.quant), [], [['Back-Testing', 'Tested a moving-average strategy on past prices with trading costs and showed why most of its profit was luck', 1]]);
  } else {
    if (CV_TRACK[kind]) put('pt', ...CV_TRACK[kind](av).slice(0, 2), when('track'), ['track'], CV_TRACK[kind](av)[2]);
    else for (const k of PT.proj.filter((x) => PROJ_CV[x]).slice(0, 1)) { const [n, bs] = PROJ_CV[k](); put('pt', n, 'Independent Project', when('track'), ['track'], bs.map((t) => ['', t.replace(/\.$/, ''), 0])); }
    if (have.has('data')) put('pd', av ? 'Airport Flight Punctuality Dashboard' : 'Data Dashboard on My Industry', `Independent Project (SQL, ${BI})`, when('data'), ['data'], [['Data Analysis', av ? 'Collected flight records from the airport\'s open data, cleaned them with SQL and compared delays by hour, weekday and airline' : 'Collected public data on the industry, cleaned it with SQL and compared it over time and by group', 0],
      ['Reporting', 'Built a one-page dashboard and wrote down in five lines what it shows and what to do about it', 2]]);
  }
  if (planState().own === 'site') put('pw', 'MITB Jobs in Singapore (Website)', 'Product Owner (felan858.github.io/sg-job-report)', '12/2026–Present', [], [['Product & Data Rules', 'Set the requirements for a free bilingual website that checks tens of thousands of public job adverts a day against work-pass rules and sorts them by the tracks of a master\'s programme; code written with an AI assistant', 0],
    ['Testing', 'Check every version against real adverts and official pages, and decide what the next one has to fix', 4]]);
  for (const x of P.courses || []) { const f = factOf(x); if (f && f.proj) put(f.proj.id, f.proj.n, 'Course Project', x.year || '', [], f.proj.b); }
  const order = [...new Set([...(F ? F.p : []), ...(kind === 'dt' || kind === 'gen' ? ['pt', 'pd', 'pw', 'ci', 'cm', 'cq'] : ['pa', 'pr', 'pc', 'pv', 'pt', 'pd', 'pw', 'ci', 'cq', 'cm'])])];
  for (const id of order) if (p[id]) { const x = p[id]; ent(id, 'proj', x.name, '', x.role, x.dates, x.todo); x.bs.forEach(([lead, text, opt], j) => add(id + (j + 1), 'proj', id, lead, text, x.todo, opt)); }

  // outside work and class
  const spoken = langsAll().filter((x) => x !== 'English'), scam = kind === 'fta' || kind === 'cyb';
  ent('x1', 'act', scam ? 'Anti-Scam Education' : 'Digital Skills for Older People', '', 'Volunteer', when('act'), ['act']);
  add('x1a', 'act', 'x1', '', `${scam ? 'Showed [30] older residents in [3] sessions how to spot scam calls and fake payment links' : 'Showed [30] older residents in [3] sessions how to pay, book and message safely on a phone'}${spoken.length ? `, in ${list(spoken.slice(0, 2))}` : ''}`, ['act'], 1);

  // skills, one row for each kind
  out.push({id: 'lang', sec: 'sk', row: 'Languages', text: langLine().replace(/; /g, ', '), todo: []});
  const sk = [['excel', 'Excel (pivot tables, XLOOKUP)', 'Excel'], ['sql', 'SQL', 'SQL'], ['python', 'Python', 'Python'], ['aml', 'SQL', 'SQL'], ['recon', 'Python', 'Python'], ['recon', 'Excel (pivot tables, XLOOKUP)', 'Excel'], ...(kind === 'dt' ? [['fix', 'process mapping'], ['tools', 'Power Automate']] : []), ['data', BI, BI]], seen = new Set(), rows = [];
  for (const [k, text, tool] of sk) { if (!have.has(k) || (tool && seen.has(tool))) continue; if (tool) seen.add(tool); rows.push([`s-${k}`, tool && real.includes(tool) && done[k] == null ? tool : text, tool && real.includes(tool) ? [] : [k], k]); }
  for (const x of real) if (!seen.has(x)) { seen.add(x); rows.push([`s-${x}`, x, [], '']); }
  // the skill most asked for in today's adverts for starters comes first (data/learn.json), after what the reader asked to bring forward
  const ask = {excel: ['excel'], sql: ['sql'], python: ['python'], aml: ['sql'], recon: ['python', 'excel'], data: ['dash', 'bitools', 'dataviz'], fix: ['process'], tools: ['rpa']};
  const rank = (k) => { const i = F ? F.s.indexOf(k) : -1; return i >= 0 ? i - 200 : needS(kind) && ask[k] ? -needPct(kind, ask[k])[1] : 50; };
  rows.sort((a, b) => rank(a[3]) - rank(b[3])).forEach(([id, text, todo]) => out.push({id, sec: 'sk', row: 'Technical Skills', inline: true, text, todo: wait(todo)}));
  if (kind === 'fta') {
    const val = (P.courses || []).some((x) => factOf(x) && factOf(x).proj && factOf(x).proj.id === 'ci');
    for (const [id, text, todo] of [['s-kyc', 'customer due diligence', ['aml']], ['s-aml', 'transaction monitoring (AML)', ['aml']], ['s-rec', 'payment reconciliation', ['recon']], ['s-crd', 'credit risk modelling', ['credit']], ...(val ? [['s-val', 'company valuation', []]] : [])].sort((a, b) => (F && F.s.includes('rec') && F.s[0] === 'rec' ? (a[0] === 's-rec' ? -1 : b[0] === 's-rec' ? 1 : 0) : 0))) out.push({id, sec: 'sk', row: 'Finance & Compliance', inline: true, text, todo: wait(todo)});
  }
  if (certNames().length) out.push({id: 'cert', sec: 'sk', row: 'Certifications', text: list(certNames()), todo: []});
  return out;
}
/** The lines on show: the reader's words, without what was taken out; everything or only what is true today; never more than one page */
const PART_OF = {b: 'lead', h: 'head', l: 'loc', r: 'role', d: 'dates'}, FIELDS5 = ['text', 'lead', 'head', 'loc', 'role', 'dates'];
function cvShown() {
  const c = cvS(), now = c.view === 'now', off = new Set(c.off);
  let xs = cvLines().filter((x) => !off.has(x.id) && !off.has(x.of) && !(now && x.todo.length));
  if (c.short) { const from = xs.some((x) => x.opt >= 2) ? 2 : 1; xs = xs.filter((x) => !(x.opt >= from)); }
  for (const m of c.add) {
    const x = {todo: [], ...m, own: true}, i = m.after ? xs.findIndex((y) => y.id === m.after) : m.of ? xs.map((y) => y.of).lastIndexOf(m.of) : -1;
    if (!x.ent && !x.text && !x.lead && ui.fresh !== x.id) continue;
    if (i >= 0) xs.splice(i + 1, 0, x); else xs.push(x);
  }
  // the page is full: the lines that matter least give way
  const give = new Set(ui.drop && !c.all ? xs.filter((x) => x.opt).map((x, i) => [x.opt, i, x.id]).sort((a, b) => b[0] - a[0] || b[1] - a[1]).slice(0, ui.drop).map((x) => x[2]) : []);
  xs = xs.filter((x) => !give.has(x.id));
  const ents = new Set(xs.filter((x) => x.ent).map((x) => x.id)), full = new Set(xs.filter((x) => x.of).map((x) => x.of));
  xs = xs.filter((x) => (x.of ? ents.has(x.of) : !x.ent || x.keep || x.own || full.has(x.id)));
  return xs.map((x) => { const y = {...x, gen: {}}; for (const f of FIELDS5) { y.gen[f] = x[f]; if (!x.own) { const k = f === 'text' ? x.id : `${x.id}:${Object.keys(PART_OF).find((q) => PART_OF[q] === f)}`; if (c.ed[k] != null) y[f] = c.ed[k]; } } return y; });
}

// ---- drawing it ----
const marked = (s) => esc(s).replace(/\[([^\]]{1,80})\]/g, '<mark>[$1]</mark>');
const ce = (key, text, ph, cls = '') => `<span class="ce ${cls}" contenteditable="plaintext-only" spellcheck="false" data-ce="${esc(key)}" ${ph ? `data-ph="${esc(ph)}"` : ''}>${marked(text || '')}</span>`;
const rmBtn = (id) => `<button type="button" class="rm" data-cv="off" data-id="${esc(id)}" title="${L('Remove', '删掉')}" aria-label="${L('Remove this line', '删掉这句')}">×</button>`;
function cvPaper(id = '') {
  const c = cvS(), xs = cvShown(), now = c.view === 'now', cls = (x) => (x.todo.length ? ' todo' : ''), hint = (en, zh) => (now ? '' : L(en, zh));
  const line = (x) => `<li class="ln${cls(x)}" data-line="${esc(x.id)}">${x.lead || x.own ? `<b class="ld">${ce(x.id + ':b', x.lead, L('Heading', '小标题'))}<i>:</i></b> ` : ''}${ce(x.id, x.text, L('What you did, with a number', '做了什么，带上数字'))}${rmBtn(x.id)}</li>`;
  const entry = (x) => {
    const k = (p) => (x.keys && x.keys[p]) || `${x.id}:${p}`, bs = xs.filter((y) => y.of === x.id);
    const h = `<b>${ce(k('h'), x.head, hint(x.sec === 'exp' ? 'Employer' : 'Name', x.sec === 'exp' ? '公司' : '名称'))}</b>`, r = `<em>${ce(k('r'), x.role, hint('Role', '职位'))}</em>`, d = `<span class="dt">${ce(k('d'), x.dates, hint('Dates', '时间'))}</span>`;
    return `<div class="en" data-line="${esc(x.id)}"><div class="ln${cls(x)}">${x.two ? `<p class="hd">${h}<b class="dt">${ce(k('l'), x.loc, hint('City', '地点'))}</b></p><p class="hd">${r}${d}</p>` : `<p class="hd one">${h}${r}${d}</p>`}${x.keep ? '' : rmBtn(x.id)}</div>${bs.length ? `<ul>${bs.map(line).join('')}</ul>` : ''}</div>`;
  };
  const F = (k, v, ph) => (now && !v ? '' : ce('f:' + k, v || '', ph));
  const contact = [F('phone', A.phone, L('Phone', '电话')), F('email', A.email, L('Email', '邮箱')), enOnly(A.city) ? F('city', enOnly(A.city), '') : '', F('link', A.link || (planState().own === 'site' ? 'github.com/Felan858' : ''), 'LinkedIn')].filter(Boolean);
  const rows = [], sk = xs.filter((x) => x.sec === 'sk'), row = (n) => { const r = sk.filter((x) => (x.row || 'Technical Skills') === n); return r.length ? `<p class="skr"><b>${n}:</b> ${r.map((x) => `<span class="ln${cls(x)}" data-line="${esc(x.id)}">${ce(x.id, x.text)}</span>`).join('<i>, </i>')}</p>` : ''; };
  for (const n of [...new Set(['Languages', 'Technical Skills', 'Finance & Compliance', 'Certifications', ...sk.map((x) => x.row).filter(Boolean)])]) rows.push(row(n));
  if (A.interests || !now) rows.push(`<p class="skr${A.interests ? '' : ' hol'}"><b>Interests:</b> ${ce('f:interests', enOnly(A.interests), L('two or three things you really do', '真的在做的两三样，用英文'))}</p>`);
  const top = xs.find((x) => x.sec === 'top');
  return `<div class="paper" ${id ? `id="${id}"` : ''} lang="en"><p class="nm">${ce('f:name', enOnly(A.name), L('Your name', '你的英文名'))}</p><p class="ct">${contact.join('<i> | </i>')}</p>${top ? `<p class="ob">${ce(top.id, top.text)}</p>` : ''}
    ${SECS.map(([k, en]) => { if (k === 'sk') return `<h4>${en}</h4>${rows.join('')}`; const es = xs.filter((x) => x.sec === k && x.ent); return es.length ? `<h4>${en}</h4>${es.map(entry).join('')}` : ''; }).join('')}</div>`;
}
// one A4 page between its margins is 1,031 px high. What does not fit gives way, least important first; ui.drop counts how many lines did
const PAGE_H = 1022;
function cvFit() {
  let m = $('cvm');
  if (!m) { m = document.createElement('div'); m.id = 'cvm'; m.setAttribute('aria-hidden', 'true'); m.inert = true; document.body.append(m); }
  const high = () => { m.innerHTML = cvPaper(); const s = getComputedStyle(m.firstElementChild); return m.firstElementChild.offsetHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) - parseFloat(s.borderTopWidth) * 2; };
  ui.drop = 0; let h = high();
  if (!cvS().all) for (let k = 1; h > PAGE_H && k <= 16; k++) { ui.drop = k; const h2 = high(); if (h2 === h && k > 14) break; h = h2; }
  m.innerHTML = ''; ui.over = h > PAGE_H + 8;
}
const cvOpen = () => cvShown().filter((x) => x.todo.length && !x.ent).length;
function secCv() {
  const c = cvS(), n = cvOpen();
  return `<div class="bar"><div class="seg" role="group" aria-label="${L('Which version', '看哪一版')}">${[['full', 'When it is finished', '写完的样子'], ['now', 'What you can send today', '今天就能用的']].map(([k, en, zh]) => `<button type="button" data-cv="view" data-v="${k}" aria-pressed="${c.view === k}" class="${c.view === k ? 'on' : ''}">${L(en, zh)}</button>`).join('')}</div>
      <div class="acts"><button type="button" class="btn sm" data-cv="pdf">${L('Save as PDF', '存成 PDF')}</button><button type="button" class="btn sm" data-cv="word">${L('Download for Word', '下载 Word')}</button></div></div>
    <div class="paperwrap">${cvPaper('cvpaper')}</div>
    <p class="small mute">${n ? L(`<b class="pp">Purple</b>: ${n} parts that are not true yet, so don't send this version. What to prepare is below.`, `<b class="pp">紫色</b>：还没做到的 ${n} 处，先别投出去。要准备什么在下面。`) : L('Everything on this version is true today.', '这一版每一句现在都是真的。')} ${L('Click any word to change it, press Enter for a new line. Kept in this browser only.', '点哪里都能直接改，按回车加一条。只存在这个浏览器里。')}${ui.over ? ` <b>${L('It is longer than one page now.', '现在超过一页了。')}</b> <button type="button" class="lnk" data-cv="fit">${L('Fit it on one page', '收回一页')}</button>` : ui.drop ? ` ${L(`${ui.drop} smaller points are left out to keep it to one page.`, `为了只占一页，先收起了 ${ui.drop} 条次要的。`)} <button type="button" class="lnk" data-cv="allin">${L('Show them', '放上来')}</button>` : ''}</p>`;
}
function secReq() {
  const c = cvS(), chip = (act, v, label, on) => `<button type="button" class="qc${on ? ' on' : ''}" data-cv="${act}" data-v="${esc(v)}" ${on == null ? '' : `aria-pressed="${!!on}"`}>${esc(label)}</button>`;
  return `<form class="ask" id="cvask"><textarea id="cvreq" rows="1" autocomplete="off" aria-label="${L('What should change?', '想改什么？')}" placeholder="${L('For example: more about payments', '直接说，比如：突出反洗钱')}"></textarea><button type="submit" class="btn pri">${L('Change it', '改')}</button></form>
    <div class="reply" id="cvreply" aria-live="polite">${ui.reply ? `<p>${esc(ui.reply)}${ui.can && ui.hist.length ? ` <button type="button" class="lnk" data-cv="undo">${L('Undo', '撤销')}</button>` : ''}</p>` : ''}</div>
    <div class="qrow"><span class="small mute">${L('For', '用来')}</span><div class="qcs">${Object.entries(USES).map(([k, t]) => chip('use', k, L(...t), c.use === k)).join('')}</div></div>
    <div class="qrow"><span class="small mute">${L('More about', '突出')}</span><div class="qcs">${Object.entries(cvFocus()).map(([k, f]) => chip('focus', k, L(...f.n), c.focus === k)).join('')}</div></div>
    <div class="qrow"><span class="small mute">${L('Also', '其他')}</span><div class="qcs">${chip('short', '', L('Shorter', '更短'), c.short)}${chip('say', L('add an internship', '加一段实习'), L('Add an internship', '加一段实习'))}${chip('say', L('add a project', '加一个项目'), L('Add a project', '加一个项目'))}${chip('say', L('add an activity', '加一个课外活动'), L('Add an activity', '加课外活动'))}${chip('say', L('start over', '恢复原样'), L('Start over', '恢复原样'))}</div></div>
    ${(P.courses || []).length && A.name && A.email ? '' : `<p class="small mute">${L('Have an old CV or a transcript? Copy the whole page and paste it into the box: name, contact, dates and courses are filled in.', '有旧简历或成绩单？整页复制，贴进上面的框，名字、联系方式、时间、课程就自动填好。')}</p>`}`;
}

// ---- asking for a change in plain words: rules, no AI service ----
const OWN = ['name', 'email', 'phone', 'city', 'link', 'company', 'place', 'start', 'grad', 'jobEn', 'interests'];
const snap = () => JSON.stringify({cv: A.cv, f: OWN.map((k) => [k, A[k] ?? null])});
function keep() { ui.hist.push(snap()); if (ui.hist.length > 30) ui.hist.shift(); }
function cvUndo() { const s = ui.hist.pop(); if (!s) return false; const x = JSON.parse(s); A.cv = x.cv; for (const [k, v] of x.f) { if (v == null) delete A[k]; else A[k] = v; } return true; }
const FIELDS = [['name', /^(?:我的)?(?:英文)?(?:名字|姓名|名)|^(?:my )?name/i], ['email', /^(?:我的)?(?:邮箱|电邮|邮件地址)|^(?:my )?e-?mail/i], ['phone', /^(?:我的)?(?:电话|手机号?|联系电话)|^(?:my )?(?:phone|mobile)/i], ['company', /^(?:我的)?(?:公司|雇主)(?:名字|名)?|^(?:my )?(?:company|employer)/i], ['jobEn', /^(?:我的)?(?:职位|岗位|职务)(?:名字|名)?|^(?:my )?(?:job title|title|position)/i],
  ['place', /^(?:工作)?地点|^(?:work )?place/i], ['city', /^(?:我的)?(?:所在)?城市|^(?:my )?city/i], ['link', /^(?:我的)?(?:linkedin|github|链接)/i], ['grad', /^(?:我的)?毕业(?:时间|日期)?|^graduat(?:ed|ion)/i], ['start', /^(?:我的)?入学(?:时间|日期)?|^enrol(?:led|ment)/i], ['interests', /^(?:我的)?(?:兴趣|爱好)(?:爱好)?|^(?:my )?interests?/i]];
const FNAME = {name: ['name', '名字'], email: ['email', '邮箱'], phone: ['phone', '电话'], company: ['employer', '公司'], jobEn: ['job title', '职位'], place: ['place of work', '工作地点'], city: ['city', '城市'], link: ['link', '链接'], grad: ['graduation date', '毕业时间'], start: ['first month at university', '入学时间'], interests: ['interests', '兴趣']};
const LANGN = {日语: 'Japanese', 韩语: 'Korean', 法语: 'French', 德语: 'German', 西班牙语: 'Spanish', 马来语: 'Malay', 泰语: 'Thai', 越南语: 'Vietnamese', 印尼语: 'Indonesian', 粤语: 'Cantonese', 普通话: 'Mandarin', 中文: 'Mandarin', 闽南语: 'Hokkien', 客家话: 'Hakka', 潮州话: 'Teochew', 俄语: 'Russian', 阿拉伯语: 'Arabic'};
const ZHN = {一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6};
const EDVERB = /改|换|加|添|补|删|去掉|不要|移除|突出|强调|侧重|偏|短|精简|压缩|详细|恢复|还原|撤销|change|replace|add|remove|delete|shorter|focus|more about|emphasi[sz]e|undo|start over|reset/i;
const isQ = (s) => /[?？]\s*$|怎么(?:写|办|说|改|放)|为什么|要不要|能不能|需不需要|是不是|行不行|(?:需要|可以|应该|会|有).{0,14}[吗么]\s*$|^(?:how|why|what|should|do i|can i|is it|will)\b/i.test(s);
const FAQ = [
  [/空档|空窗|空白期|\bgap\b/i, ['The months between graduating and your job don\'t need a line. If they ask, one sentence is enough: what you learned, what you built, and that you then chose this job.', '毕业到上班之间的空档不用写在简历上。面试问到，一句话说清楚：那段时间学了什么、做了什么，然后选了这份工作。']],
  [/中介|代理|agent|agency/i, ['Let the agent hand it in, but read everything first: the list is under "Application documents" at the bottom.', '可以让中介去交，但每样都先自己看过：要核对什么，在最下面"申请材料"里。']],
  [/照片|相片|年龄|性别|婚|\bphoto|\bage\b|marital/i, ['Leave them out. A Singapore CV carries no photo, age or marital status.', '都不放。新加坡的简历不写照片、年龄、婚姻状况。']],
  [/gmat|gre\b|标化/i, ['Not on the CV. For the MITB you can take SMU\'s own admissions test instead of the GMAT or GRE.', '不用写在简历上。申请 MITB 可以考 SMU 自己的入学测试，代替 GMAT 或 GRE。']],
  [/雅思|托福|ielts|toefl/i, ['If your degree was taught in English, a letter from your university is enough and the score can stay off the CV. A high score, 7.5 or more, is worth a word next to English.', '本科是英文授课的话，学校开的证明就够了，简历上不用写分数。分数很高（7.5 以上）再写在 English 后面。']],
  [/成绩|分数|绩点|gpa|cwa|\bgrade|\bmarks?\b/i, ['Write it exactly as on your transcript. If you would rather not show it, say "remove the grade", but SMU sees your transcript anyway.', '照成绩单原样写，不要换算。不想放就说"去掉成绩"，不过申请时学校一样会看到成绩单。']],
  [/几页|多长|一页|两页|how long|pages?/i, ['One page. Yours fits.', '一页。你这份正好一页。']],
  [/推荐人|推荐信|referee|reference/i, ['Referees don\'t go on the CV. Their letters are under "Application documents" below.', '推荐人不写在简历上。推荐信的样稿在下面"申请材料"里。']],
  [/编|假|造|夸大|包装|lie|fake|invent/i, ['Only what really happened. A false statement for an Employment Pass can mean a fine of up to S$20,000 or two years in prison. Better wording is fine; new facts are not.', '只能写真的做过的事。办 EP 时资料造假，最高罚 2 万新币或坐牢两年。换更好的说法可以，编经历不行。']],
  [/没有?实习|没有?经验|no (?:internship|experience)/i, ['Your job at the front line is experience, and a few deep projects show the skills. Never write an internship you did not do. Real ones come after you enrol: see "After you get in" below.', '一线工作就是经验，几个做得深的项目证明本事。没做过的实习不要写。真实习等入学后做，看下面"录取后"。']],
  [/紫|方括号|中括号|\[|purple|bracket/i, ['Purple is not true yet. Numbers in brackets are examples: replace them with your own once you have counted.', '紫色是还没做到的。方括号里的数字是示例，自己数过之后换成真的。']],
  [/网站|ai ?写|website|written with/i, ['Say it as it is: you set the requirements, checked every version against real data and decided what to change; an AI assistant wrote the code.', '照实说：要求是你定的，每一版你拿真数据检查、决定改什么，代码由 AI 助手写。']],
  [/英文|中文|语言|translate|language of/i, ['The CV stays in English: SMU and employers in Singapore read it in English.', '简历用英文，SMU 和新加坡的公司都看英文。']],
  [/ats|机器|筛选|keyword|关键词/i, ['Plain text, common headings and the exact words of the advert are what screening software reads. This layout does that; for each job, use the advert\'s own words for the skills you really have.', '筛选软件认的是普通文字、常见标题和广告里的原词。这个版式就是这样排的；投每一份时，把你真会的技能换成广告里用的那个词。']],
];
function setNum(id, n) { const x = cvShown().find((y) => y.id === id); if (!x) return false; const t = /\[[\d,.]+\]/.test(x.text) ? x.text.replace(/\[[\d,.]+\]/, n) : x.text.replace(/\d[\d,.]*/, n); if (t === x.text) return false; cvS().ed[id] = t; return true; }
// one part of an entry or a line, typed on the paper or changed by a request. Own details live in A, the rest in A.cv
function setPart(x, f, v) { const c = cvS(), own = c.add.find((y) => y.id === x.id), q = f === 'text' ? x.id : `${x.id}:${Object.keys(PART_OF).find((p) => PART_OF[p] === f)}`, k = (x.keys && x.keys[q.split(':')[1]]) || q; if (own) own[f] = v; else if (k.startsWith('f:')) A[{job: 'jobEn'}[k.slice(2)] || k.slice(2)] = v; else if (v === (x.gen || {})[f]) delete c.ed[k]; else c.ed[k] = v; }
/** One request. Returns what to tell the reader, or '' if it was not understood. */
function cvOne(s) {
  const c = cvS(), say = (en, zh) => L(en, zh), q = s.replace(/^(?:请|麻烦|帮我|把简历|简历|please)\s*/i, '').trim(), low = q.toLowerCase();
  let m;
  if (/恢复原样|恢复|还原|重来|重新开始|start over|reset/i.test(q)) { A.cv = {v: 2, use: c.use, view: c.view}; return say('Back to the original text.', '已恢复原样。'); }
  // own details: "公司 Marriott", "名字改成 Tan Wei Ming"
  for (const [k, re] of FIELDS) {
    m = re.exec(q); if (!m) continue;
    const v = q.slice(m[0].length).replace(/^\s*(?:是|为|叫做?|改成|改为|换成|填|写|:|：|=|is|to)\s*/i, '').replace(/["“”「」]/g, '').trim();
    if (!v || /^(?:去掉|删)/.test(v)) continue;
    if (k === 'grad' || k === 'start') { const d = /(\d{4})\D+(\d{1,2})/.exec(v) || (/(\d{1,2})\D+(\d{4})/.exec(v) || []).reverse().concat([]).slice(0, 2).reduce((a, x, i) => (a[i + 1] = x, a), [null]); if (!d || !d[2]) continue; A[k] = `${d[1]}-${String(+d[2]).padStart(2, '0')}`; delete c.ed['deg:d']; return say(`Your ${FNAME[k][0]} is in.`, `${FNAME[k][1]}改好了。`); }
    const en = k === 'jobEn' ? enOnly(v) || jobFromZh(v) : v;
    A[k] = en || v;
    return /[\u3400-\u9fff]/.test(A[k]) ? say('Put in, but the CV is in English: please type it in English.', `${FNAME[k][1]}填好了，不过简历是英文的，请再用英文写一次。`) : say(`Your ${FNAME[k][0]} is in.`, `${FNAME[k][1]}填好了：${A[k]}`);
  }
  // "Credit Card Default Model 的时间 08/2027"
  const when = '((?:\\d{1,2}\\/)?\\d{4}(?:\\s*[-–—~至到]\\s*(?:(?:\\d{1,2}\\/)?\\d{4}|present|至今))?)$';
  m = new RegExp('^把?\\s*["“「]?(.+?)["”」]?\\s*的?(?:时间|日期)\\s*(?:改成|改为|换成|是|为|写|[:：])?\\s*' + when, 'i').exec(q) || new RegExp('^(?:change )?(?:the )?dates? of (.+?)(?: to|:)\\s*' + when, 'i').exec(q);
  if (m) {
    const x = cvShown().find((y) => y.ent && y.head && y.head.toLowerCase().includes(m[1].trim().toLowerCase()));
    if (x) { setPart(x, 'dates', m[2].replace(/\s*[-—~至到]\s*/, '–').replace('至今', 'Present')); return say('Dates changed.', '时间改好了。'); }
  }
  // "把 A 改成 B"
  m = /^把?\s*["“「']?(.+?)["”」']?\s*(?:改成|改为|换成|换为|变成)\s*["“「']?(.+?)["”」']?$/.exec(q) || /^(?:change|replace)\s+["“']?(.+?)["”']?\s+(?:to|with|by|into)\s+["“']?(.+?)["”']?$/i.exec(q);
  if (m) {
    const [, from, to] = m, num = /^[\d,.]+$/.test(to.trim());
    const kind = /旅客|乘客|客人|客户|passenger|customer/i.test(from) ? 'e1' : /个案|案件|case/i.test(from) ? 'e2' : /分钟|minute/i.test(from) ? 'e3' : /新人|同事|colleague/i.test(from) ? 'e4' : '';
    if (num && kind && setNum(kind, to.trim())) return say(`Changed to ${to.trim()}.`, `改成 ${to.trim()} 了。`);
    const want = from.trim().toLowerCase(), inF = (y) => FIELDS5.find((f) => y[f] && y[f].toLowerCase().includes(want)), x = cvShown().find(inF);
    if (x) { const f = inF(x), cur = x[f], i = cur.toLowerCase().indexOf(want), next = cur.slice(0, i) + to.trim() + cur.slice(i + from.trim().length); setPart(x, f, num ? next.replace(`[${to.trim()}]`, to.trim()) : next); return say(`Changed "${from.trim()}" to "${to.trim()}".`, `已把"${from.trim()}"改成"${to.trim()}"。`); }
    return say(`"${from.trim()}" is not on the CV. Copy the exact words from it, or click them and type.`, `简历里没找到"${from.trim()}"。照简历上的英文原词写，或者直接点那个词改。`);
  }
  // a number on its own: "每班 180 个旅客", "trained 5 colleagues"
  m = /(\d[\d,.]*)\s*(?:个|位|名|件|宗|班|趟|new\s+)?\s*(旅客|乘客|客人|客户|个案|案件|分钟|新人|同事|航班|passengers?|customers?|cases?|minutes?|colleagues?|flights?)/i.exec(q) || (/(旅客|乘客|客人|客户|个案|案件|分钟|新人|同事|航班)\D{0,6}(\d[\d,.]*)/.exec(q) || []).reverse().slice(0, 2).reduce((a, x, i) => (a[i + 1] = x, a), [null]);
  if (m && m[1] && m[2] && !/[加删去]/.test(q)) { const id = /旅客|乘客|客人|客户|passenger|customer/i.test(m[2]) ? 'e1' : /案|case/i.test(m[2]) ? 'e2' : /分钟|minute/i.test(m[2]) ? 'e3' : /航班|flight/i.test(m[2]) ? 'e6' : 'e4'; if (setNum(id, m[1])) return say(`Number changed to ${m[1]}.`, `数字改成 ${m[1]} 了。`); }
  // taking something out
  if (/去掉|删掉|删除|删了|不要|移除|拿掉|remove|delete|take out|drop\b|without/i.test(q)) {
    const what = q.replace(/把|请|去掉|删掉|删除|删了|不要|移除|拿掉|remove|delete|take out|drop|without|the\b|那?一?[句段条个](?:话)?/gi, ' ').trim(), xs = cvShown(), ps = xs.filter((x) => x.sec === 'proj' && x.ent);
    if (/成绩|分数|绩点|grade|cwa|gpa|mark/i.test(q)) { c.nograde = true; return say('Grade and marks taken out.', '成绩和分数去掉了。'); }
    const nth = /第\s*([一二三四五六\d])\s*个?\s*(?:个人|课程)?项目/.exec(q) || /(first|second|third) project/i.exec(q), last = /最后一/.test(q) || /last/i.test(q);
    const map = [[/网站|website/i, ['pw']], [/逾期|信用卡|信贷|default|credit/i, ['pc']], [/反洗钱|可疑|监控|\baml\b|launder|monitoring/i, ['pa']], [/量化|策略|strategy|trading/i, ['pv']], [/对账|reconcil/i, ['pr']], [/看板|航班|dashboard/i, ['pd']], [/模拟|simulation|forage/i, ['s1', 's2']], [/志愿|义工|课外|活动|volunteer|extracurricular|activit/i, ['x1']], [/估值|投资案例|valuation|investment case/i, ['ci']], [/投资组合|portfolio/i, ['cq']], [/营销|marketing/i, ['cm']], [/课程项目|课程作业|大作业|course project/i, ['ci', 'cq', 'cm']],
      [/语言|language/i, ['lang']], [/兴趣|爱好|interest/i, []], [/主修课|课程|coursework|course/i, ['c2']], [/带新人|培训|指南|train|guide/i, ['e4']], [/记录|报表|record|report/i, ['e5']], [/计时|流程|timed|process/i, ['e3']], [/登机|问询|gate|boarding|enquir/i, ['e6']]];
    let ids = [];
    if (nth) { const i = nth[1] in ZHN ? ZHN[nth[1]] : {first: 1, second: 2, third: 3}[String(nth[1]).toLowerCase()] || +nth[1]; if (ps[i - 1]) ids = [ps[i - 1].id]; }
    else if (last && ps.length) ids = [(/项目|project/i.test(q) ? ps : xs.filter((x) => x.of)).at(-1).id];
    else { if (/兴趣|爱好|interest/i.test(q)) { A.interests = ''; return say('Taken out.', '去掉了。'); } const hit = map.find(([re]) => re.test(q)); if (hit) ids = xs.filter((x) => hit[1].includes(x.id)).map((x) => x.id); if (!ids.length && what.length > 1) ids = xs.filter((x) => FIELDS5.some((f) => x[f] && x[f].toLowerCase().includes(what.toLowerCase()))).slice(0, 1).map((x) => x.id); }
    if (!ids.length) return say('I could not find that on the CV. Click the × at the end of a line to take it out.', '简历里没找到这一句。点那句后面的 × 就能删掉。');
    ids.forEach(cvDrop);
    return say('Taken out.', '去掉了。');
  }
  // adding something
  if (/^(?:再)?(?:加|添|补|写)(?:上|入|进|一|个|段|条|点)?|^add\b|\badd (?:an?|my)\b/i.test(q)) {
    const id = 'x' + Date.now().toString(36) + c.add.length, body = (/[:：]\s*(.+)$/.exec(q) || /["“「](.+)["”」]/.exec(q) || [])[1] || '';
    const back = [[/网站|website/i, 'pw'], [/逾期|信用卡|信贷|default|credit/i, 'pc'], [/反洗钱|可疑|监控|\baml\b|launder|monitoring/i, 'pa'], [/对账|reconcil/i, 'pr'], [/模拟|simulation/i, 's1'], [/志愿|课外|volunteer/i, 'x1'], [/估值|投资案例|valuation/i, 'ci'], [/投资组合|portfolio/i, 'cq'], [/营销|marketing/i, 'cm'], [/成绩|分数|grade|mark/i, 'cwa']].find(([re, k]) => re.test(q) && (c.off.includes(k) || k === 'cwa'));
    if (back) { c.off = c.off.filter((x) => x !== back[1] && !(back[1] === 's1' && x === 's2')); if (back[1] === 'cwa') c.nograde = false; return say('Back on the CV.', '加回来了。'); }
    const lang = Object.entries(LANGN).find(([zh, en]) => q.includes(zh) || low.includes(en.toLowerCase()));
    if (/语言|language/i.test(q) || lang) { if (!lang) return say('Which language? For example "add Japanese".', '加哪种语言？比如"加日语"。'); A.langs = [...new Set([...arr('langs'), lang[1]])]; delete c.ed.lang; return say(`${lang[1]} added. Only list languages you can really use.`, `加上了${lang[0]}。真的会用才写。`); }
    const own = body && !/[\u3400-\u9fff]/.test(body) ? body : '', block = (sec, head, role, loc, lead, text) => { c.add.push({id, sec, ent: true, ...(loc == null ? {} : {two: true, loc}), head, role, dates: '[MM/YYYY–MM/YYYY]'}, {id: id + 'a', sec, of: id, lead, text}); ui.focusLine = `${id}:h`; };
    if (/志愿|义工|社团|课外|活动|volunteer|club|activit/i.test(q)) { block('act', own || '[Activity]', '[Your role]', null, '', '[What you did, for how many people, and what came out of it]'); return say('Added under Extracurricular Activities. Click it and type your own words.', '加在课外活动里了，点进去改成你自己的。'); }
    if (/实习|intern/i.test(q)) { block('intern', own || '[Company]', '[Role] Intern', '[City]', '[Main Task]', '[What you did, with which tool, and what came out of it, with a number]'); return say('Internship section added. Click it and type your own words, only what you really did.', '实习加好了，点进去改成你自己的，只写真做过的。'); }
    if (/工作|经历|兼职|\bjob|\bwork|experience/i.test(q)) { block('exp', own || '[Organisation]', '[Role]', '[City]', '[Main Task]', '[What you did, for whom, and what changed, with a number]'); return say('Added under Work Experience. Click it and type your own words.', '加在工作经历里了，点进去改成你自己的。'); }
    if (/项目|作品|project/i.test(q)) { block('proj', own || '[Project name]', '[Your role (tools)]', null, '[Main Task]', '[What question you answered, with what data, and what you found]'); return say('Project added. Click it and type your own words.', '项目加好了，点进去改成你自己的。'); }
    if (/课|奖|course|award|prize/i.test(q)) { c.add.push({id, sec: 'edu', of: 'deg', lead: 'Award', text: own || '[Course or award, year, and one line on what it shows]'}); ui.focusLine = id; return say('Added under Education.', '加在 Education 下面了。'); }
    ui.focusLine = id;
    const what = (body || q.replace(/^(?:再)?(?:加|添|补|写)(?:上|入|进)?(?:一?[个项门种])?|^add\b/i, '').replace(/技能|证书|skills?|certificates?|(?:^|\s)(?:a|an|the|my)\s/gi, ' ')).trim();
    if (what && !/[\u3400-\u9fff]/.test(what) && what.length < 80) { c.add.push({id, sec: 'sk', inline: true, row: /证书|证|certificat/i.test(q) ? 'Certifications' : 'Technical Skills', text: what}); return say(`${what} added to Skills.`, `${what} 加进 Skills 了。`); }
    ui.focusLine = '';
    return what ? say('Please type it in English, for example "add skill Tableau".', '简历是英文的，请用英文写，比如"加技能 Tableau"。') : say('Add what? An internship, a job, a project, a skill, a certificate or a language.', '加什么？实习、工作、项目、技能、证书、语言都可以。');
  }
  // what it is for
  if (/申请|学校|录取|admission|school|programme/i.test(q) && !/实习|intern/i.test(q)) { c.use = 'school'; return say('This version is for the application to the programme.', '换成申请学校的版本了。'); }
  if (/实习|intern/i.test(q)) { c.use = 'intern'; return say('This version is for internships: the master\'s is on it and the line at the top says what you are looking for.', '换成投实习的版本了：写上硕士，最上面一句说明你要找什么实习。'); }
  if (/正职|全职|找工作|full.?time|job\b/i.test(q)) { c.use = 'job'; return say('This version is for full-time jobs, with the two internships you will have by then.', '换成投正职的版本了：带上到时候做完的两段实习。'); }
  if (/更长|详细|完整|longer|more detail|full version/i.test(q)) { c.short = false; return say('The full version is back.', '换回完整版了。'); }
  if (/短|精简|压缩|简洁|少一点|shorter|cut|concise|brief/i.test(q)) { c.short = true; return say('Shorter: the strongest lines only.', '变短了：只留最有力的几句。'); }
  const f = Object.entries(cvFocus()).find(([, x]) => x.re.test(q));
  if (f) { c.focus = f[0]; return say(`Now about ${f[1].n[0]} first: the order of the work, the projects and the skills has changed.`, `已突出${f[1].n[1]}：工作、项目和技能的顺序都跟着改了。`); }
  return '';
}
// taking out an entry, a line or something the reader added
function cvDrop(id) { const c = cvS(); if (c.add.some((x) => x.id === id)) c.add = c.add.filter((x) => x.id !== id && x.of !== id); else if (!c.off.includes(id)) c.off.push(id); }
// an old CV, pasted whole: name, contact, dates and interests are read from it. Jobs and internships are not copied over: only the reader knows which of them can be proved
function cvRead(t) {
  const heads = (t.match(/^\s*(?:EDUCATION|(?:WORK |INTERNSHIP |PROFESSIONAL )?EXPERIENCE|PROJECTS?|SKILLS\b.*|EXTRACURRICULAR.*|教育(?:背景|经历)|(?:工作|实习|项目)经[历验]|(?:专业)?技能.*)\s*$/gim) || []).length, mail = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/.exec(t);
  if (heads < 2 || !mail) return '';
  const top = t.split(/^\s*(?:EDUCATION|教育)/im)[0], got = [], set = (k, v, en, zh) => { if (v) { A[k] = v; got.push(L(en, zh)); } }, pad = (y, m) => (y && m ? `${y}-${String(+m).padStart(2, '0')}` : '');
  set('name', (top.split(/\n+/).map((x) => x.trim()).find((x) => /^[A-Za-z][A-Za-z .'-]{2,40}$/.test(x) && !/curriculum|resume|\bcv\b/i.test(x)) || ''), 'name', '名字');
  const tel = /\+?\d[\d \t()-]{6,}\d/;
  set('phone', ((tel.exec(top.replace(mail[0], '')) || tel.exec(t.slice(0, 900).replace(mail[0], '').replace(/\d{1,2}[./]\d{4}\s*[-–—]\s*\d{1,2}[./]\d{4}/g, '')) || [''])[0]).trim(), 'phone', '电话');
  set('email', mail[0], 'email', '邮箱');
  const edu = (t.split(/^\s*(?:EDUCATION|教育).*$/im)[1] || '').slice(0, 400), d = /(\d{1,2})[./](\d{4})\s*(?:[-–—~至到]\s*(\d{1,2})[./](\d{4}))?/.exec(edu);
  if (d) { A.start = pad(d[2], d[1]); if (d[4]) A.grad = pad(d[4], d[3]); delete cvS().ed['deg:d']; got.push(L('university dates', '读书时间')); }
  set('interests', ((/^\s*interests?\s*[:：]\s*(.+)$/im.exec(t) || [])[1] || '').trim(), 'interests', '兴趣');
  return L(`Read: ${got.join(', ')}. Jobs and internships are not copied over: if you really did one and can prove it, say "add an internship".`, `读好了：${got.join('、')}。工作和实习没有自动搬：真做过、拿得出证明的，说"加一段实习"再填。`);
}
function cvAsk(text) {
  const t = String(text || '').trim();
  if (!t) return;
  if (/\n/.test(t)) { const s = snap(), r = cvRead(t); if (r) { ui.hist.push(s); ui.can = true; ui.reply = r; saveA(); return; } }
  // a transcript has course codes, or is mostly lines with a course and a mark; a list of requests is neither
  const cs = /\n/.test(t) ? parseCourses(t) : [], rows = t.split(/\n+/).map((x) => x.trim()).filter(Boolean), asks = rows.some((x) => EDVERB.test(x) || FIELDS.some(([, re]) => re.test(x)));
  if (cs.length >= 3 && (cs.filter((x) => x.code).length >= 3 || (!asks && cs.length >= rows.length / 2))) { P.courses = cs; P.courseSel = {}; saveProfile(); ui.reply = L(`Transcript read: ${cs.length} courses. The ones that fit best are on the CV.`, `成绩单读好了：${cs.length} 门课，最合适的已经写进简历。`); return; }
  ui.can = false;
  if (/^(?:撤销|撤回|undo)/i.test(t)) { ui.reply = cvUndo() ? L('Undone.', '已撤销。') : L('Nothing to undo.', '没有可以撤销的。'); return; }
  const hit = (isQ(t) || !EDVERB.test(t)) && FAQ.find(([re]) => re.test(t));
  if (isQ(t) && hit) { ui.reply = L(...hit[1]); return; }
  keep();
  const said = [];
  // one request on each line, or several in one sentence
  const lines = t.split(/\n+/).map((x) => x.trim()).filter(Boolean), whole = lines.length > 1 || /^(?:我的)?(?:兴趣|爱好|(?:my )?interests?)/i.test(t);
  for (const l of lines) {
    const r0 = whole ? cvOne(l) : ''; if (r0) { said.push(r0); continue; }
    for (const part of l.split(/[，；;。]+|,(?!\d)|(?<!\d),|然后|并且|同时/).map((x) => x.trim()).filter(Boolean)) { const r = cvOne(part); if (r) said.push(r); }
  }
  if (said.length) ui.can = true; else ui.hist.pop();
  ui.reply = said.length > 4 ? L(`Done: ${said.length} changes.`, `都改好了，一共 ${said.length} 处。`) : said.length ? said.join(L(' ', '')) : hit ? L(...hit[1]) : L('I did not get that. Try: "more about payments", "shorter", "add an internship", "remove the website", "change 150 to 180". Or click any word on the CV and type.', '这句我没看懂。可以这样说："突出支付""更短""加一段实习""去掉网站那句""把 150 改成 180"。也可以直接点简历上的字改。');
  saveA();
}
