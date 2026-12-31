// ---------- FTA at a glance, the plan, what SMU asks for, courses, internships, work ----------
// Facts: lib/mitb.mjs and lib/banks.mjs. Everything with today's date in it is worked out from the day's adverts.
const lk = (u, tx) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(tx)}</a>`;
const roleOf = (k) => MITBX.ROLES.find((r) => r.k === k), roleName = (k) => { const r = roleOf(k); return r ? L(r.en, r.zh) : k === 'grad' ? L('graduate programme', '应届生项目') : ''; };
const crs = new Map(MITBX.COURSES.map((x) => [x.k, x]));
const D1 = (y, m) => new Date(y, m - 1, 1);
const span = ([a, b]) => (a.getFullYear() === b.getFullYear() ? (+a === +b ? ym(a) : ZH() ? `${a.getFullYear()} 年 ${a.getMonth() + 1}–${b.getMonth() + 1} 月` : `${MON[a.getMonth()]}–${MON[b.getMonth()]} ${a.getFullYear()}`) : `${ym(a)}${L(' to ', '到 ')}${ym(b)}`);
/** The terms and the internship rounds for a start in August or January: 16 months, one internship for credit */
function cal(d) {
  const y = d.getFullYear(), pr = R && R.plan && R.plan.prog, win = pr && pr.applyWin && pr.applyWin.ps.find((q) => q.intake === d.getMonth() + 1), at = (m) => D1(y - (m >= d.getMonth() + 1 ? 1 : 0), m);
  const c = d.getMonth() >= 6
    ? {aug: true, first: [D1(y, 8), D1(y, 11)], vac: [D1(y, 12), D1(y, 12)], full: [D1(y + 1, 1), D1(y + 1, 6)], fullBy: [D1(y, 8), D1(y, 12)], alt: [D1(y + 1, 7), D1(y + 1, 12)], altBy: [D1(y + 1, 2), D1(y + 1, 5)], mid: [D1(y + 1, 5), D1(y + 1, 8)], last: [D1(y + 1, 8), D1(y + 1, 11)], jobs: [D1(y + 1, 8), D1(y + 1, 12)], end: D1(y + 1, 12), open: D1(y - 1, 9), close: D1(y, 5), r: 'jan', altR: 'jul'}
    : {aug: false, first: [D1(y, 1), D1(y, 4)], vac: null, full: [D1(y, 7), D1(y, 12)], fullBy: [D1(y, 2), D1(y, 5)], alt: [D1(y + 1, 1), D1(y + 1, 6)], altBy: [D1(y, 8), D1(y, 12)], mid: [D1(y, 5), D1(y, 8)], last: [D1(y + 1, 1), D1(y + 1, 4)], jobs: [D1(y, 11), D1(y + 1, 4)], end: D1(y + 1, 4), open: D1(y - 1, 6), close: D1(y - 1, 10), r: 'jul', altR: 'jan'};
  if (win) { c.open = at(win.o[0]); c.close = at(win.c[0]); }   // the periods on SMU's page, read every week (scripts/watch.mjs)
  return c;
}
const intake = () => (R.plan && (R.plan.planIntake || R.plan.earliest)) || D1(NOW.getFullYear() + 1, 8);

// ---------- today's figures ----------
// adverts of one kind of work on the whole market: all of them, those for people starting out (a year or less), and their pay
function kindStats(k) {
  const l = JOBS.filter((j) => j.kd.some((x) => x === k)), low = l.filter((j) => j.exp != null && Math.max(j.exp, j.sen) <= 1), up = l.filter((j) => j.exp != null && Math.max(j.exp, j.sen) > 1);
  const med = (x) => { const m = x.map((j) => j.mid).sort((a, b) => a - b); return m.length >= 5 ? m[m.length >> 1] : null; };
  return {k, n: l.length, low: low.length, own: low.filter((j) => !(j.flags & (FL.AGENCY | FL.HIDDENCO))).length, pay1: med(low), pay3: med(up)};
}
const jobsOf = () => openList(R.focus, 'after').rows.filter((r) => SITE_OK.includes(r.k));
function ftaStats() {
  const ks = MITBX.ROLES.map((r) => kindStats(r.k)), sum = (f) => ks.reduce((n, x) => n + x[f], 0);
  return {ks, jobs: jobsOf(), ints: internRows(), n: sum('n'), low: sum('low'), own: sum('own')};
}
const payRange = (s, f) => { const l = s.ks.map((x) => x[f]).filter(Boolean); return !l.length ? '—' : Math.min(...l) === Math.max(...l) ? `S$${fmt(l[0])}` : `S$${fmt(Math.min(...l))}–${fmt(Math.max(...l))}`; };
// the middle of what today's internships pay a month
function internPay() { const m = R.st.ints.filter((r) => r.mn).map((r) => (r.mn + (r.mx || r.mn)) / 2).sort((a, b) => a - b); return m.length >= 5 ? Math.round(m[m.length >> 1] / 50) * 50 : 1000; }

// ---------- FTA at a glance ----------
function renderPick() {
  const s = R.st = ftaStats(), tk = TRK.FTA;
  const rows = [
    [L('What you study', '学什么'), esc(L(...tk.gist))],
    [L('Four core courses', '4 门主课'), tk.core.map((x) => esc(x)).join('<br>')],
    [L('Programming', '写代码'), esc(L('A little. One of the four core courses needs Python first; the shared courses teach it from the start.', '要会一点。4 门主课里只有 1 门要先会 Python，共同课会从零教。'))],
    [L('Work it leads to', '毕业做什么'), MITBX.ROLES.map((r) => `<a href="#s-work" data-role="${r.k}">${esc(L(r.en, r.zh))}</a>`).join('<br>')],
    [L('Whole market: adverts that ask for a year or less', '整个市场：只要 0–1 年经验的广告'), `<b>${fmt(s.low)}</b> <span class="small mute">${esc(L(`${fmt(s.own)} posted by the employer itself, the rest by agencies`, `${fmt(s.own)} 个是公司自己招的，其余是中介`))}</span>`],
    [L('Pay in those adverts, a month', '这些广告的月薪'), `<b>${payRange(s, 'pay1')}</b> <span class="small mute">${esc(L(`${payRange(s, 'pay3')} with two or three years`, `有 2–3 年经验：${payRange(s, 'pay3')}`))}</span>`],
    ...(R.plan.need == null ? [] : [[L('What it costs altogether', '读完一共要'), `<b>${money$(R.plan.need, P.cur)}</b> <span class="small mute">${esc((() => { const h = R.M.fundsAt(R.plan.planIntake), g = R.plan.need - h; return g > 0 ? L(`tuition, living and everything else; ${money$(g, P.cur)} still missing by ${ym(R.plan.planIntake)}`, `学费、生活费都在里面；到 ${ym(R.plan.planIntake)}还差 ${money$(g, P.cur)}`) : L('tuition, living and everything else; you will have it in time', '学费、生活费都在里面；到时候够'); })())}</span> <a href="#s-money">${esc(L('Change it', '改数字'))}</a>`]]),
    [L('SMU\'s own figures', 'SMU 官方数字'), `${esc(L(`${tk.emp}% employed within six months, S$${fmt(tk.pay)} a year on average`, `半年内就业 ${tk.emp}%，平均年薪 S$${fmt(tk.pay)}`))} ${lk(MITBX.SRC.report, L('report', '报告'))}<br><span class="small mute">${esc(L(`The average includes people with years of work behind them (${TRK.TRACK_FACTS.yearsAvg} on average), so a first job pays less.`, `里面有工作多年的人（平均 ${TRK.TRACK_FACTS.yearsAvg} 年），刚毕业会低一些。`))}</span>`],
  ];
  $('dirpick').innerHTML = `<dl class="glance">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>
    <p class="small mute">${esc(L(`Counts are from ${J.date}: government portal and company sites, for your situation. Technology giants, the Big Four, agencies and sales are left out.`, `数字是 ${J.date} 的：政府招聘网加公司官网，按你的情况算。不含科技大厂、四大、中介和销售。`))}</p>`;
  $('dirbar').hidden = false;
  $('dirbar').innerHTML = `<div class="in">${TOC().map(([id, tx]) => `<a class="tocl" href="#${id}">${esc(tx)}</a>`).join('')}</div>`;
  $('toc').innerHTML = TOC().map(([id, tx]) => `<a class="chip" href="#${id}">${esc(tx)}</a>`).join('');
}
const TOC = () => [['s-work', L('The work', '三种工作')], ['s-courses', L('Courses', '课程')], ['s-money', L('Money', '多少钱')], ['s-plan', L('Plan', '规划')], ['s-intern', L('Internships', '实习')], ['s-jobs', L('Open today', '在招')], ['s-apply', L('Applying', '申请')]];
// Keep the reader's place while the content changes: the button just pressed stays under the finger; otherwise the part being read
function holdPlace(fn, btn) {
  const at = () => { const e = btn ? document.querySelector(btn) : top; return e ? e.getBoundingClientRect().top : null; };
  const top = [...document.querySelectorAll('#rep > section, #rep > details')].filter((e) => e.getBoundingClientRect().top <= 130).pop(), y = at();
  fn();
  const z = at();
  if (y != null && z != null) scrollBy(0, z - y);
}
function renderSummary() {
  const s = R.st;
  $('kicker').textContent = L(`Adverts of ${J ? J.date : '—'}, matched to your situation`, `${J ? J.date : '—'} 的招聘广告，按你的情况算`);
  $('headline').textContent = L(`FTA: ${fmt(s.ints.length)} internships and ${fmt(s.jobs.length)} jobs you could apply to today`, `FTA：今天有 ${fmt(s.ints.length)} 个实习、${fmt(s.jobs.length)} 个正职你能投`);
  $('lede').textContent = L('Financial Technology & Analytics: how banks and payment firms check their customers, move money and control risk. SQL and Python are the tools.', '金融科技与分析：学银行和支付公司怎么查客户、怎么付款、怎么管风险，SQL 和 Python 是工具。');
}

// ---------- the plan ----------
const PROJ = MITBX.PROJECTS;
// the two buttons about the visa, and the two ways on after the contract: the plan and the money follow
function setHK(d) {
  const at = d.tied != null ? `[data-tied="${d.tied}"]` : `[data-way="${d.way}"]`;
  if (d.tied != null) P.tied = d.tied === '1'; else P.after = d.way;
  moneyLabels(); queueSave(); holdPlace(render, '#planbody ' + at);
  const b = document.querySelector('#planbody ' + at); if (b) b.focus({preventScroll: true});
}
/** After the first Hong Kong contract: a job at home, or a renewal. Side by side, then what to do for the one picked */
function contractStep(it, end) {
  const M = R.M, H = MITBX.HK, need = R.plan.need, cut = M.cut, cur = P.cur, s = R.st, c = cal(it), home = (w) => w === 'home', src = (x) => lk(x[2], L(x[0], x[1])), more = (l) => `<span class="lk sm">${linkRow(l.map(([en, zh, u]) => [L(en, zh), u]))}</span>`, when = (a, b) => (b ? span([addM(cut, a), addM(cut, b)]) : ym(addM(cut, a)));
  const rows = [
    [L('On the CV', '简历上'), (w) => esc(home(w) ? L('more than a year of real finance work', '多一年多真的金融工作') : L('the same job as before', '还是现在这份工作'))],
    [L('Adverts you can answer when you graduate (today\'s count)', '毕业时能投的广告（按今天的数）'), (w) => `<b>${fmt(home(w) ? s.n : s.low)}</b> <span class="small mute">${esc(home(w) ? L('up to three years asked: worth a try', '要 3 年以内经验的，都可以试') : L('a year or less asked', '只要 0–1 年经验的'))}</span>`],
    [L('What they pay a month', '这些广告的月薪'), (w) => esc(payRange(s, home(w) ? 'pay3' : 'pay1'))],
    ...(need != null && M.save ? [[L(`Saved by ${ym(it)}`, `到 ${ym(it)}存到`), (w) => `<b>${money$(M.both[w](it), cur)}</b>`],
      [L(`The programme takes ${money$(need, cur)}`, `读完要 ${money$(need, cur)}`), (w) => { const g = need - M.both[w](it); return g > 0 ? `<span class="need">${esc(L(`short by ${money$(g, cur)}`, `还差 ${money$(g, cur)}`))}</span>` : `<span class="have">✓ ${L('enough', '够了')}</span>`; }]] : []),
    [L('Who decides', '谁说了算'), (w) => esc(home(w) ? L('you: you look for it yourself', '你：自己去找') : L('the firm: it has to apply for the quota again', '公司：要重新申请名额'))]];
  const names = {home: [L('A job at home', '回内地上班'), L('customer checks, anti-money-laundering, payments', '查客户、反洗钱、付款')], renew: [L('Renew in Hong Kong', '在香港续约'), L('the same firm, the same post', '同一家公司、同一个岗位')]};
  const table = `<div class="cmp2 way"><div class="cl cl0"></div>${['home', 'renew'].map((w) => `<button type="button" class="ch${M.way === w ? ' on' : ''}" data-way="${w}" aria-pressed="${M.way === w}"><b>${esc(names[w][0])}</b> ${home(w) ? `<span class="tag t-main">${L('suggested', '推荐')}</span>` : ''}<span class="small">${esc(names[w][1])}</span></button>`).join('')}${rows.map(([k, fn]) => `<div class="cl">${esc(k)}</div>${['home', 'renew'].map((w) => `<div class="cv">${fn(w)}</div>`).join('')}`).join('')}</div>`;
  const li = (t, tx, tail = '') => `<b>${esc(t)}${L(': ', '：')}</b>${esc(tx)}${tail}`;
  const todo = M.way === 'home' ? [
    li(when(-6), L('Ask the firm about a renewal, as a fallback. Get a foreign degree certified online; employers at home often ask for it.', '问公司续不续，留作后备。国外的学历先在网上办好认证，内地的公司多半会要。'), ' ' + src(H.cert)),
    li(when(-3, -1), L('Apply, and cross the border for interviews on your days off. First the service centres of HSBC (Foshan, Guangzhou) and AIA (Guangzhou), then staffing firms that hire for foreign banks (they train beginners), then alert review at payment firms. Adverts in Guangzhou mostly offer 6,000–10,000 yuan a month; HSBC\'s fraud job asked for fluent Cantonese, Mandarin and English. Look at what is open when the time comes.', '投简历，休息日过关去面试。先投汇丰（佛山、广州）和友邦（广州）的服务中心，再投帮外资银行招人的外包公司（新人也教），最后投支付公司的反洗钱审核。广州这类岗位的广告，月薪多在 6,000–10,000 元；汇丰的反欺诈岗要会流利的粤语、普通话和英语。到时先看还招不招。'), ' ' + more(H.home)),
    li(L('Before you leave', '走之前'), L('Ask your manager to be a referee and write down their work e-mail; SMU sends the form there. Get a letter with your post and dates. Take your own totals with you, never the firm\'s files.', '请主管答应当推荐人，记下他的工作邮箱，SMU 的表会发到那里。拿一份写明职位和起止日期的工作证明。只带走你自己记的总数，不带公司的资料。')),
    li(when(0), L(`Start the job. The manager there can be your second referee when applications open in ${ym(c.open)}.`, `上班。${ym(c.open)}开放申请时，那边的经理可以当第二位推荐人。`)),
  ] : [
    li(when(-6), L('Ask the firm. It has to apply for the quota and the visa again, and you go home in between.', '问公司。名额和签证都要公司重新申请，中间你要先回去。'), ' ' + src(H.guide)),
    li(L('Before you sign', '签之前'), L(`The new contract may run past ${ym(it)}, when you start in Singapore. Ask how much notice you have to give and whether leaving early costs money.`, `新合同可能超过 ${ym(it)}，而你那时要去新加坡。先问清楚：提前多久说、提前走要不要赔钱。`)),
    li(L('On the CV', '简历上'), L('It stays the same job, so the three projects and your real numbers matter even more.', '还是同一份工作，所以三个项目和真实数字更要紧。')),
  ];
  return [span([cut, end]), L('Contract over: two ways on', '合同到期后：两条路'), todo, table];
}
/** The years of work before the programme */
function workSteps(it, pj) {
  const M = R.M, H = MITBX.HK, start = M.start, end = M.wEnd >= it ? addM(it, -1) : M.wEnd, from = start > THIS_MONTH ? start : THIS_MONTH, tied = isTied(), cut = M.cut, src = (x) => lk(x[2], L(x[0], x[1])), more = (l) => `<span class="lk sm">${linkRow(l.map(([en, zh, u]) => [L(en, zh), u]))}</span>`;
  if (M.wEnd <= addM(start, 2)) return [];
  const log = esc(L('Once a month, write down what you handled and what you improved. The numbers on the CV come from here.', '每月记一次：处理了多少、改好了什么。简历上的数字从这里来。')), fix = esc(L('Improve one thing at work: time it, change it, time it again.', '在公司真的改好一件事：先计时，改完再计时。')),
    two = esc(pj[1]) + L('; ', '；') + esc(ZH() ? pj[2] : pj[2][0].toLowerCase() + pj[2].slice(1)) + L('.', '。'), jobs = L(': customer checks or payment operations. Paid work of the kind you want to do beats any bought internship.', '：查客户、付款运营。拿着工资做对口的事，比买来的实习强。');
  const pick = inHK() ? `<div class="chips" role="group">${[[1, L('My visa is tied to the firm', '签证绑在公司')], [0, L('I can change jobs freely', '能自由换公司')]].map(([v, tx]) => `<button type="button" class="chip" data-tied="${v}" aria-pressed="${tied === !!v}">${esc(tx)}</button>`).join('')}</div>` : '';
  if (!tied) return [[span([from, end]), L('While working: real numbers, two more projects', '上班这几年：攒真实数字，再做两个项目'), [log, fix, two,
    `<b>${esc(L('After a year, try to move into a bank or a payment firm', '做满一年，试着换进银行或支付公司'))}</b>${esc(jobs)}${inHK() ? ` ${more(H.jobs)}<span class="small mute">${esc(L('Hong Kong pays HK$264,000–456,000 a year for up to three years of experience (PERSOLKELLY guide, 2025).', '香港 0–3 年经验的年薪约 26.4–45.6 万港币（PERSOLKELLY 2025 年薪资指南）。'))} ${src(H.salary)}</span>` : ''}`], pick]];
  const out = [[span([from, cut ? addM(cut, -1) : end]), cut ? L('In Hong Kong, first contract: real numbers, two more projects', '在香港上班，第一份合同：攒真实数字，再做两个项目') : L('In Hong Kong: real numbers, two more projects', '在香港上班：攒真实数字，再做两个项目'), [
    `<b>${esc(L('Take no other work.', '别的工作一律不接。'))}</b> ${esc(L('The visa is tied to the firm: no second employer unless the Immigration Department approves. Stay away from bought internships too. Studying and projects of your own are fine.', '签证绑在公司，没有入境处批准，不能再受雇于别的公司。付费实习也别碰。自己学习、自己做项目没问题。'))} ${src(H.side)}`,
    `<b>${esc(L('Ask for the tasks closest to bank work', '主动多做和银行最像的活'))}</b>${esc(L(': checking documents, takings and daily balancing, writing up odd cases.', '：核对证件、收款和日结、把异常情况写成记录。'))}`, log, fix, two,
    esc(L(`An imported-worker visa runs for ${TRK.HK_MONTHS} months at most. Then you go home, and only the firm can apply for a new one.`, `"输入劳工"签证一次最长 ${TRK.HK_MONTHS} 个月，到期要先回去，想再来得由公司重新申请。`)) + ' ' + src(H.guide)], pick]];
  if (cut) out.push(contractStep(it, end));
  return out;
}
function paidBox() {
  const P0 = MITBX.PAID, li = (l) => l.map((x) => `<li>${esc(L(...x))}</li>`).join('');
  return `<div class="box2"><h3>${esc(L(...P0.lead))}</h3><ol class="small">${li(isTied() ? [P0.visa, ...P0.why] : P0.why)}</ol><p><b>${esc(L('Do this instead:', '换成这三样：'))}</b></p><ol class="small">${li(P0.instead)}</ol><p class="small mute">${esc(L('Sources: ', '出处：'))}${MITBX.SRC.paid.map(([en, zh, u]) => lk(u, L(en, zh))).join(' · ')}</p></div>`;
}
function renderPlan() {
  const it = intake(), c = cal(it), M = R.M, pj = PROJ.map((x) => L(...x)), prep = (tx, h = 's-prep') => `<a href="prep.html#${h}">${esc(tx)}</a>`, to = (id, tx) => `<a href="#${id}">${esc(tx)}</a>`;
  const banks = (r) => BANKS.PROGRAMMES.filter((x) => x.half && x.r.includes(r)).map((x) => L(x.en, x.zh).replace(/[（(].*/, '').trim()).join(L(', ', '、')), start = M.start, before = start > THIS_MONTH;
  const steps = [
    before ? [span([THIS_MONTH, addM(start, -1)]), L('Before the job starts: SQL, Python and the first project', '上班之前：学 SQL、Python，做第一个项目'), [esc(pj[0]) + L('.', '。'), L('How to do it, hour by hour: ', '一步一步怎么做：') + prep(L('My CV', '我的简历'))]] : null,
    ...workSteps(it, pj),
    [span([addM(c.open, -6), c.close]), L('Apply', '申请'), [esc(L(`Six months before: practise for SMU's test. Two months before: ask the two referees. Hand in during the first weeks after applications open (${ym(c.open)}).`, `提前半年：练 SMU 入学考试。提前两个月：找好两位推荐人。${ym(c.open)}一开放，头几周就交。`)), esc(L(`Have S$${fmt(MITBX.COST.deposit)} ready: it is due when you accept the offer, counts towards the tuition and is not refunded.`, `先备好 S$${fmt(MITBX.COST.deposit)}：接受录取的时候就要交，算在学费里，不退。`)), to('s-apply', L('Everything SMU asks for', '学校要的全部材料'))]],
    [span([addM(it, -3), addM(it, -1)]), L('Before classes: look for the part-time job, get the CV ready', '开学前：找兼职，简历定稿'), [esc(L('Write to small firms and to professors; part-time places are few (see below).', '给小公司和教授写信。兼职的位置很少（下面有数字）。')), esc(L(`Applications for the ${c.aug ? 'January' : 'July'} internships open as soon as you arrive, so the projects have to be on the CV by now.`, `${c.aug ? '1 月' : '7 月'}入职的实习，一开学就开始招，所以项目这时要已经写在简历上。`))]],
    [span(c.first), L('First term: classes, part-time work, applications', '第一学期：上课、兼职、投全职实习'), [
      `<b>${esc(L('Part-time, up to 16 hours a week', '兼职，每周最多 16 小时'))}</b>${esc(c.vac ? L(': a small firm, or data work for a professor. Nothing found? Use the winter vacation (no limit on hours), and do not let it hold up the next line.', '：小公司，或者帮教授处理数据。找不到就用寒假（放假不限时数），别耽误下一件事。') : L(': a small firm, or data work for a professor. Do not let it hold up the next line.', '：小公司，或者帮教授处理数据。找不到也别耽误下一件事。'))}`,
      `<b>${esc(L(`Apply for the full-time internship: ${span(c.fullBy)}`, `投全职实习：${span(c.fullBy)}`))}</b>${esc(L(`. This is the important one. ${banks(c.r)}. Five good applications a week, first on the school's job portal.`, `。这件最要紧。${banks(c.r)}。每周认真投 5 份，先看学校的招聘平台。`))}`]],
    [span(c.full), L('Second term: full-time internship for credit', c.aug ? '第二学期：全职实习，算学分' : '第二、三学期：全职实习，算学分'), [esc(L('Work by day, two courses in the evening. Counts for 2 of the 15 credits.', '白天上班，晚上上 2 门课。算 15 个学分里的 2 个。')), esc(L('In month four, ask whether they can keep you after graduation.', '第四个月就问：毕业后能不能留下。')), esc(L(`Nothing by ${ym(c.fullBy[1])}? Take the round ${span(c.alt)}: ${banks(c.altR)}. Apply ${span(c.altBy)}. Nothing in either round: the Capstone Project with a professor counts the same 2 credits.`, `到 ${ym(c.fullBy[1])}还没有？改投 ${span(c.alt)}那一批：${banks(c.altR)}，${span(c.altBy)}投。两批都没有，就跟教授做 Capstone Project，也是 2 个学分。`))]],
    [span([c.aug ? c.mid[0] : c.last[0], c.last[1]]), L('Last terms: finish the courses, apply for jobs', c.aug ? '第三、四学期：修完课，投正职' : '最后一个学期：修完课，投正职'), [esc(L('When the internship ends, go on part-time, best at the same firm: up to 16 hours a week in term.', '全职实习结束后继续兼职，最好留在同一家：学期里每周最多 16 小时。')), esc(L(`Apply for full-time jobs ${span(c.jobs)}. Banks' graduate programmes open early: those for 2027 were up in December 2026.`, `${span(c.jobs)}投正职。银行的应届生项目开得早：2027 年的，2026 年 12 月就挂出来了。`))]],
    [ym(c.end) + L(' on', '起'), L('Graduated: a year to find the job', '毕业：有一年时间找工作'), [esc(R.cit ? L('You need no work pass.', '你不需要工作准证。') : R.ltvp ? L('You work with a Letter of Consent, no salary minimum.', '你凭同意书（LOC）上班，没有工资门槛。') : L(`A pay of S$${fmt(EP_FOLK)} or more within a year of graduating is enough for an EP. SMU graduates can stay up to a year to look for work.`, `毕业一年内找到月薪 S$${fmt(EP_FOLK)} 以上的工作就能办 EP。SMU 毕业生可以留下找工作，最长一年。`)), to('s-work', L('Which work, what it pays', '有哪些工作，多少钱'))]],
  ].filter(Boolean);
  $('plan-h').textContent = L('Your plan', '你的规划');
  $('plan-lead').textContent = L(`For a start in ${ym(it)}, 16 months. Change the dates under "Your situation" and the plan moves.`, `按 ${ym(it)}入学、读 16 个月算。在"你的情况"里改时间，规划会跟着变。`);
  $('planbody').innerHTML = `<ol class="tl big">${steps.map(([when, h, l, top]) => `<li><time>${esc(when)}</time><b>${esc(h)}</b>${top || ''}<ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ol>
    <details class="mk" data-mk="paid" open><summary>${esc(L('Pay for an internship, or do your own projects?', '付费实习，还是自己做项目？'))}</summary>${paidBox()}</details>`;
}

// ---------- what SMU asks for ----------
function renderApply() {
  const x = R.plan, pr = x.prog, p = R.p, A0 = MITBX.APPLY, c = cal(intake()), ad = R.adm, ok = (tx) => `<span class="have">✓ ${esc(tx)}</span>`, todo = (tx) => `<span class="need">${esc(tx)}</span>`, w = (p.exprel || 0) + (p.expother || 0) + R.M.worked(intake()) / 12, ch = x.chance ? CHANCE[x.chance] : null;
  const sg = ad && ad.sgPublic;
  const rows = [
    [L('A bachelor\'s degree', '本科学位'), L('In any subject. Business and finance make up about a third of the class.', '什么专业都行。商科、金融大约占三分之一。'), isDegree(p.edu) ? ok(L('you have one', '你有')) : todo(L('needed first', '要先有'))],
    [L('Grades', '成绩'), L('SMU gives no minimum. What people who got in had:', 'SMU 没公布最低分。录取的人大概是：') + ' ' + needText(x), ch ? `<span class="tag ${ch[0]}">${esc(L(ch[1], ch[2]))}</span>` : todo(L('fill in your grades above', '在上面填成绩'))],
    [L('Admission test', '入学考试'), L(`SMU Admissions Test (a score of ${A0.cut} or more, up to ${A0.tries} tries for each intake), or GMAT, or GRE. `, `SMU 入学考试（${A0.cut} 分以上，每个入学批次最多考 ${A0.tries} 次），或 GMAT、GRE。`) + L(...A0.exempt), sg ? ok(L('your grades may do instead', '可能用成绩代替')) : todo(L('you have to take it', '你要考')) + `<br><a href="test.html">${L('Practise: free mock exams', '去练：免费模拟题')}</a>`],
    [L('English', '英语'), L('IELTS 6.5 or TOEFL 90, only if your degree was not taught in English.', '雅思 6.5 或托福 90。本科是英文授课就不用交。'), p.engmed ? ok(L('not needed: ask your university for a letter saying it was taught in English', '不用考：请学校开一封英文授课证明')) : (p.ielts || 0) >= 6.5 ? ok(L(`you have ${p.ielts}; it has to be less than two years old when you apply`, `你有 ${p.ielts}；申请时不能超过两年`)) : todo(L('you have to take it', '你要考'))],
    [L('Work experience', '工作经验'), L('Not compulsory. Two years or more is preferred; internships and part-time work count.', '不是硬性要求，最好有两年以上；实习、兼职也算。'), w >= 2 ? ok(L(`about ${w.toFixed(1)} years by then`, `到时约 ${w.toFixed(1)} 年`)) : esc(L(`${w.toFixed(1)} years by then`, `到时 ${w.toFixed(1)} 年`))],
    [L('Documents', '材料'), L('CV; degree certificate and transcripts; passport; two statements of 500–600 words (your goals and why MITB; one question from a list); proof of English teaching.', '简历；学位证和成绩单；护照；两篇个人陈述，每篇 500–600 词（你的目标和为什么读 MITB；另一篇从给的题里选）；英文授课证明。'), `<a href="prep.html#s-docs">${L('Drafts and a checklist', '草稿和核对清单')}</a>`],
    [L('Two referees', '两位推荐人'), L('Two different people. SMU sends each a form by e-mail, which they fill in themselves.', '要两个不同的人。SMU 发邮件给他们，由他们自己填表。'), esc(L('your manager and a second manager, or a lecturer', '直接主管，加另一位经理或老师'))],
    [L('Interview', '面试'), L('With the programme director, if you are shortlisted.', '进入候选后，由项目主任面试。'), ''],
    [L('Dates', '时间'), `${L(`For ${ym(intake())}: apply from ${ym(c.open)} to ${ym(c.close)}.`, `${ym(intake())}入学：${ym(c.open)}到 ${ym(c.close)}申请。`)} ${L(...A0.dates[c.aug ? 'aug' : 'jan'])}`, `<b>${esc(L(`hand in in ${ym(c.open)}`, `${ym(c.open)}就交`))}</b>`],
    [L('Cost', '费用'), L(`Tuition S$${fmt(pr.fee || A0.fee)} with tax, the same for 12 or 16 months. Application S$${A0.form}.`, `学费 S$${fmt(pr.fee || A0.fee)}（含税），读 12 个月或 16 个月一样。申请费 S$${A0.form}。`), `<a href="#s-money">${L('When will you have enough?', '你什么时候够钱')}</a>`],
  ];
  $('applybody').innerHTML = `<div class="scroll"><table class="stack req"><thead><tr><th></th><th>${L('What SMU asks for', '学校的要求')}</th><th>${L('You', '你')}</th></tr></thead><tbody>${rows.map(([k, r, y]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(r)}</td><td>${y}</td></tr>`).join('')}</tbody></table></div>
    <p class="small mute">${esc(L(`You choose the FTA track when you enrol. From SMU's page, read on ${MITBX.READ[0]}, and SMU admissions' own list (December 2026). An agent can hand in for you, but use your own e-mail address for the account and check every line.`, `FTA 方向是入学时选的，申请时不用另外考。来自 SMU 官网（${MITBX.READ[1]}看的）和 SMU 招生处给的清单（2026 年 12 月）。中介可以替你交，但账号用你自己的邮箱，每一行都自己核对。`))} ${lk(MITBX.SRC.page, L('SMU: MITB', 'SMU：MITB 官网'))}</p>`;
}

// ---------- the three kinds of work ----------
const roleShort = (k) => { const r = roleOf(k); return r ? L(...r.short) : k; }, pickRole = () => (roleOf(ui.role) ? ui.role : 'kyc'), openTo = (k) => R.st.jobs.filter((x) => x.w === k);
const barRow = (name, pct, sub = '') => `<div class="skr${sub ? ' sub' : ''}"><span>${name}</span><div class="bar"><i style="width:${Math.min(100, Math.round(pct))}%"></i></div><span class="small n">${Math.round(pct)}%</span>${sub ? `<span class="small mute">${sub}</span>` : ''}</div>`;
/** What the day's adverts for one kind of work ask for, most asked first, and how to learn each */
function roleSkills(k) {
  const need = (LEARN && LEARN.need && LEARN.need[k]) || {n: 0, s: {}}, have = R.have || (R.have = haveSkills()), course = (x) => { const c = crs.get(x); return c ? `<a href="#c-${x}">${esc(c.n)}</a>` : ''; };
  const how = (key) => { const h = MITBX.HOW[key]; if (have.has(key)) return `<span class="have">✓ ${esc(L('you have it', '你会'))}</span>`; if (!h) return esc(L('learn it on the job', '上班以后学')); const l = [];
    if (h.c) l.push(L('course: ', '课：') + h.c.map(course).filter(Boolean).join(L(', ', '、'))); if (h.p != null) l.push(`${L('your ', '自己做：')}<a href="prep.html#s-prep">${esc(L(PROJ[h.p][2], PROJ[h.p][3]))}</a>`); if (h.x) l.push(esc(L(...h.x))); return l.join(L('; ', '；')); };
  return {n: need.n, list: Object.entries(need.s).filter(([key, v]) => !SOFT.has(key) && v >= 8).sort((a, b) => b[1] - a[1]).slice(0, 9).map(([key, v]) => ({key, v, how: how(key)}))};
}
/** Certificates and languages in the adverts for one kind of work that are open to the reader */
function roleExtras(k) {
  const l = JOBS.filter((j) => j.kd.includes(k) && !closedTo(j, {citizen: R.cit, ltvp: R.ltvp})), top = (f, name, has) => { const n = new Map(); for (const j of l) for (const x of j[f] || []) n.set(x, (n.get(x) || 0) + 1); return [...n].filter(([, c]) => l.length >= 10 && c / l.length >= 0.03).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([x, c]) => `${name(x)} ${Math.round(100 * c / l.length)}%${has(x) ? L(' (you have it)', '（你会）') : ''}`); };
  return {certs: top('certs', certName, (x) => R.u.certs.has(x)), langs: top('langs', langName, (x) => R.u.langs.has(x))};
}
function renderWork() {
  const on = pickRole(), r = roleOf(on), s = R.st, pay = (n) => (n ? `S$${fmt(n)}` : '—'), stat = (k) => s.ks.find((x) => x.k === k), duties = DUTY.DUTIES[on], does = (LEARN && LEARN.does && LEARN.does[on]) || null, sk = roleSkills(on), ex = roleExtras(on), st = stat(on);
  $('work-h').textContent = L('After FTA: three kinds of work', '毕业做什么：三种工作');
  $('work-lead').textContent = L('Pick one and see what you do all day, what you have to know, what they ask in the interview and who is hiring. The site reads every advert to tell the kinds apart, because titles mislead.', '点一种，看每天做什么、要会什么、面试问什么、谁在招。网站会读完每条广告再分类，因为光看职位名称会看错。');
  const tab = (x) => { const k = stat(x.k); return `<button type="button" class="kind" data-role="${x.k}" aria-pressed="${x.k === on}"><b>${esc(L(x.en, x.zh))}</b><span>${esc(L(`${pay(k.pay1)} a month to start`, `起步月薪 ${pay(k.pay1)}`))}</span><span>${esc(L(`${fmt(k.low)} adverts for a year or less`, `${fmt(k.low)} 个广告只要 0–1 年经验`))}</span><span>${esc(L(`${fmt(openTo(x.k).length)} open to you`, `你能投 ${fmt(openTo(x.k).length)} 个`))}</span></button>`; };
  const cos = (l) => { const u = [...new Set(l.map((x) => x.co))]; return esc(u.slice(0, 8).join(L(', ', '、')) + (u.length > 8 ? L(` and ${u.length - 8} more`, ` 等 ${u.length} 家`) : '')); }, jobs = openTo(on), ints = s.ints.filter((x) => x.w === on);
  const ask = r.ask.map(([q, a, src, who]) => `<details><summary>${esc(L(...q))} <span class="small mute">${esc(L(...who))}</span></summary><p>${esc(L(...a))}</p><p class="small mute">${esc(L('Source: ', '出处：'))}${src.map((x) => lk(x[2], L(x[0], x[1]))).join(' · ')}</p></details>`).join('');
  $('workbody').innerHTML = `<div class="kinds" role="group" aria-label="${esc(L('Kind of work', '哪种工作'))}">${MITBX.ROLES.map(tab).join('')}</div>
    <div class="kindp"><p class="say">${esc(L(...r.say))}</p><p class="small mute">${esc(L('Titles: ', '职位名：'))}${esc(r.names)}</p>
    <div class="sk"><div><h3>${esc(L('What you do', '每天做什么'))}</h3>${does ? `<p class="small mute">${esc(L(`Share of ${fmt(does.n)} adverts for people starting out that name it.`, `今天 ${fmt(does.n)} 个招新手的广告里，写到这件事的占多少。`))}</p>` : ''}${does ? duties.map((d) => barRow(esc(L(d[1], d[2])), does.s[d[0]] || 0)).join('') : `<ul>${duties.map((d) => `<li>${esc(L(d[1], d[2]))}</li>`).join('')}</ul>`}</div>
      <div><h3>${esc(L('What you have to know', '要会什么'))}</h3><p class="small mute">${esc(does ? L('Share of the same adverts that ask for it, and how to learn it.', '同样这些广告里，要会它的占多少；下面写着怎么学会。') : L(`Share of ${fmt(sk.n)} adverts for people starting out that ask for it, and how to learn it.`, `今天 ${fmt(sk.n)} 个招新手的广告里，要会它的占多少；下面写着怎么学会。`))}</p>${sk.list.map((x) => barRow(`<b>${esc(skName(x.key))}</b>`, x.v, x.how)).join('')}
        <p class="small">${ex.certs.length ? esc(L(`Certificates: ${ex.certs.join(', ')}.`, `证书：${ex.certs.join('、')}。`)) : esc(L('Certificates: hardly any advert asks for one.', '证书：几乎没有广告要。'))} ${ex.langs.length ? esc(L(`Languages besides English: ${ex.langs.join(', ')}.`, `英语以外的语言：${ex.langs.join('、')}。`)) : ''}</p></div></div>
    <div class="two"><div><h3>${esc(L('The courses that help most', '最有用的课'))}</h3><ol>${r.learn.map((k) => `<li><a href="#c-${k}">${esc(crs.get(k).n)}</a></li>`).join('')}</ol></div>
      <div><h3>${esc(L('The project that proves it', '拿什么证明你会'))}</h3><p>${esc(L(...PROJ[r.proj]))}${L('.', '。')} <a href="prep.html#s-prep">${esc(L('How to do it, step by step', '一步一步怎么做'))}</a></p><h3>${esc(L('Where it leads', '往后怎么走'))}</h3><p>${esc(L(...r.next))}${L('.', '。')} ${esc(L(`With two or three years of experience the adverts pay ${pay(st.pay3)} a month.`, `有 2–3 年经验，广告月薪 ${pay(st.pay3)}。`))}</p></div></div>
    <h3>${esc(L('What interviews ask', '面试问什么'))}</h3><div class="ask3">${ask}</div>
    <h3>${esc(L('Who is hiring today', '今天谁在招'))}</h3><p>${jobs.length ? `<b>${esc(L(`${fmt(jobs.length)} jobs open to you`, `你能投的正职 ${fmt(jobs.length)} 个`))}</b>${L(': ', '：')}${cos(jobs)}${L('.', '。')} ` : esc(L('No job open to you today.', '今天没有你能投的正职。')) + ' '}${ints.length ? `<b>${esc(L(`${fmt(ints.length)} internships`, `实习 ${fmt(ints.length)} 个`))}</b>${L(': ', '：')}${cos(ints)}${L('.', '。')}` : ''}</p>
    <p class="chips">${jobs.length ? `<button type="button" class="btn" data-seek="${on}">${esc(L('See these jobs', '看这些职位'))}</button>` : ''}${ints.length ? `<a class="btn" href="#s-intern">${esc(L('See the internships', '看实习'))}</a>` : ''}</p></div>
    <p class="small mute">${esc(L('Pay is the middle of the advertised range; — means fewer than five adverts. "Open to you" leaves out agencies, technology giants, the Big Four, locals-only adverts and pay too low for a pass.', '月薪是广告范围的中间数；— 表示不到 5 个广告。"你能投"去掉了中介、科技大厂、四大、只招本地人的，还有工资办不了准证的。'))}</p>`;
}

// ---------- courses ----------
function renderCourses() {
  const c = cal(intake()), pl = MITBX.PLAN, seq = c.aug ? ['first', 'work', 'mid', 'last'] : ['first', 'mid', 'work', 'last'], when = {first: c.first, work: c.full, mid: c.mid, last: c.last};
  const gtag = {base: ['t-mute', 'everyone', '都要上'], core: ['t-main', 'FTA core', 'FTA 主课'], fin: ['t-ok', 'fintech elective', '金融选修'], data: ['t-ok', 'data elective', '数据选修'], other: ['t-mute', 'another track\'s', '别的方向的课']};
  const helps = (x) => (x.w.length === 3 ? L('all three kinds of work', '三种工作都用得上') : x.w.length ? L('helps with: ', '用在：') + x.w.map(roleShort).join(L(', ', '、')) : ''), py = (x) => (x.py ? L('Python course first', '要先学 Python') : ''), foot = (x) => [helps(x), py(x), x.py && x.tools === 'Python' ? '' : x.tools].filter(Boolean).join(' · ');
  const one = (k, id = true) => { const x = crs.get(k), g = gtag[x.g]; return `<li${id && x.g !== 'core' ? ` id="c-${k}"` : ''}><b>${esc(x.n)}</b> <span class="tag ${g[0]}">${esc(L(g[1], g[2]))}</span>${x.half ? ` <span class="small mute">${L('half a credit', '半个学分')}</span>` : ''}${x.g === 'core' ? '' : `<br><span class="small">${esc(L(...x.what))}</span>${foot(x) ? `<br><span class="small mute">${esc(foot(x))}</span>` : ''}`}</li>`; };
  const card = (x) => `<div class="cc" id="c-${x.k}"><h4>${esc(x.n)}</h4><p class="small">${esc(L(...x.what))}</p><p class="small"><b>${esc(L('Afterwards you can: ', '学完能：'))}</b>${esc(L(...x.can))}</p><p class="small mute">${esc(foot(x))}</p></div>`;
  const used = new Set(seq.flatMap((k) => pl[k])), rest = MITBX.COURSES.filter((x) => !used.has(x.k) && x.k !== 'pd');
  $('courses-lead').textContent = L('15 credits: one course is one credit, the internship is two.', '一共 15 个学分：一门课 1 分，实习 2 分。');
  $('coursebody').innerHTML = `<p class="small">${MITBX.RULES.map((r) => `${esc(L(r[0], r[1]))} <b>${r[2]}</b>`).join(' · ')}</p>
    <h3>${esc(L('The four FTA core courses', '4 门 FTA 主课'))}</h3><div class="two rd">${MITBX.COURSES.filter((x) => x.g === 'core').map(card).join('')}</div>
    <h3>${esc(L('All 15 credits, term by term', '15 个学分，一个学期一个学期排好'))}</h3><p class="small mute">${esc(L(...pl.why))} ${esc(L('The order is this site\'s suggestion; which term a course runs in is on the school\'s timetable each year.', '放在哪个学期是本站的建议，每年开课时间以学校课表为准。'))}</p>
    <div class="two">${seq.map((s, i) => `<div class="cc${s === 'work' ? ' on' : ''}"><h3>${esc(L(`Term ${i + 1}`, `第 ${i + 1} 学期`))} <span class="small mute">${esc(span(when[s]))}</span></h3><ul class="cl2">${s === 'work' ? `<li class="hl"><b>${esc(L('Full-time internship', '全职实习'))}</b> <span class="tag t-amb">${esc(L('2 credits', '2 学分'))}</span><br><span class="small">${esc(L(...MITBX.CAPSTONE))}</span></li>` : ''}${pl[s].map((k) => one(k)).join('')}</ul></div>`).join('')}</div>
    <p class="small mute">${esc(L('Plus one credit of career skills (Postgraduate Professional Development), spread over the terms.', '另外 1 个学分是职业技能课（Postgraduate Professional Development），分散在各学期。'))}</p>
    <details class="mk" data-mk="more"${ui.open.has('mk:more') ? ' open' : ''}><summary>${esc(L(`${rest.length} more electives you could swap in`, `还能换的 ${rest.length} 门选修课`))}</summary><ul class="cl2 cols">${rest.map((x) => one(x.k)).join('')}</ul></details>
    <p class="small mute">${esc(L(`Names, credits and what has to come first: SMU's 2026 course book, read on ${MITBX.READ[0]}. What each course covers: the same book and its 2023 edition, in our own words.`, `课名、学分、先修要求照 SMU 2026 年课程手册（${MITBX.READ[1]}看的）；每门课讲什么，参考同一本手册和 2023 年版，用自己的话写的。`))} ${lk(MITBX.SRC.courses, L('SMU\'s course book (PDF)', 'SMU 课程手册（PDF）'))} · ${lk(MITBX.SRC.page, L('SMU: MITB', 'SMU：MITB 官网'))}</p>`;
}

// ---------- internships ----------
function internTable() {
  const key = 'i:t:fta', all = R.st.ints, n = ui.siteN.get(key) || 10;
  const row = (r) => `<tr><td><span class="jt">${esc(r.t)}</span><br><span class="small mute">${esc([r.co, grpName(r.g), roleName(r.w)].filter(Boolean).join(' · '))}${r.n > 1 ? esc(L(` · ${r.n} ads with this name`, ` · 同名的有 ${r.n} 个`)) : ''}</span>${r.lg.some(zhU) || r.pt || r.cr ? `<br>${r.lg.some(zhU) ? `<span class="tag t-main">${L('Chinese needed: you have it', '要会中文，你有优势')}</span> ` : ''}${r.pt ? `<span class="tag t-ok">${L('part-time possible', '可以兼职')}</span> ` : ''}${r.cr ? `<span class="tag t-ok">${L('for credit', '写明算学分')}</span>` : ''}` : ''}</td><td class="n">${r.mo ? `${r.mo[0] === r.mo[1] ? r.mo[0] : r.mo.join('–')} ${L('months', '个月')}${r.mo[1] >= 6 ? `<br><span class="tag t-ok">${L('long enough for MITB', '够 MITB 要的半年')}</span>` : ''}` : L('not stated', '没写')}</td><td class="n">${payTxt(r)}</td><td class="small nw">${esc(agoMs(r.at))}</td><td>${applyLinks(r)}</td></tr>`;
  const table = (l) => `<div class="scroll"><table class="stack"><thead><tr><th>${L('Internship', '实习')}</th><th class="n">${L('How long', '多久')}</th><th class="n">${L('Pay a month', '月薪')}</th><th>${L('Posted', '发布')}</th><th>${L('Where to apply', '去哪投')}</th></tr></thead><tbody>${l.map(row).join('')}</tbody></table></div>`;
  const fr = [[L('Every internship in banking', '银行金融业的全部实习'), bankInterns()], ...TRK.FTA.qi.map((x) => [x, siteLinks(x, true, JS_BANK)])];
  return (all.length ? table(all.slice(0, n)) + (all.length > n ? `<button class="more" type="button" data-moresite="${esc(key)}">${esc(L(`Show more (${fmt(all.length - n)} left)`, `再显示一些（还有 ${fmt(all.length - n)} 个）`))}</button>` : '') : `<p class="mute">${esc(L('None today. The banks above and the searches below have more.', '今天没有。看上面的银行和下面的搜索。'))}</p>`)
    + `<h3 class="sub">${esc(L('Most are only on the job sites. One click opens the results:', '更多的只登在招聘网站上，点开就是结果：'))}</h3><div class="find">${fr.map(([x, l]) => `<div class="fr"><b>${esc(x)}</b><span class="lk">${linkRow(l)}</span></div>`).join('')}</div>`;
}
function renderInterns() {
  const c = cal(intake()), F0 = MITBX.INTERN_FACTS, IN = INTERNS || {}, rounds = [[c.r, c.full, c.fullBy, true], [c.altR, c.alt, c.altBy, false]];
  const line = (x) => { const ps = BANKS.PASS[x.pass], u = x.url || `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(x.q || x.en + ' intern')}&location=Singapore&geoId=102454443`; return `<tr><td><b>${esc(L(x.en, x.zh))}</b>${x.note[0] ? `<br><span class="small mute">${esc(L(...x.note))}</span>` : ''}</td><td>${esc(L(...x.when))}</td><td>${x.apply[0] ? esc(L(...x.apply)) : '—'}</td><td>${R.cit ? '' : `<span class="tag ${ps[2]}">${esc(L(ps[0], ps[1]))}</span><br>`}<span class="small">${lk(u, L('Openings', '看职位'))} · ${lk(x.src[1], L('source', '出处'))}</span></td></tr>`; };
  const table = (l) => `<div class="scroll"><table class="stack"><thead><tr><th>${L('Employer', '公司')}</th><th>${L('When', '什么时候做')}</th><th>${L('Apply', '几月投')}</th><th>${R.cit ? L('Links', '链接') : L('Work pass', '准证')}</th></tr></thead><tbody>${l.map(line).join('')}</tbody></table></div>`;
  const mine = BANKS.PROGRAMMES.filter((x) => x.half), sum = BANKS.PROGRAMMES.filter((x) => !x.half), names = (r) => mine.filter((x) => x.r.includes(r)).map((x) => L(x.en, x.zh).replace(/[（(].*/, '').trim()).join(L(', ', '、')), pt = BANKS.PARTNERS;
  const cases = MITBX.CASES.map((x) => `<li>${esc(L(x.en, x.zh))} ${lk(x.src[2], L(x.src[0], x.src[1]))}</li>`).join('');
  $('intern-h').textContent = L('Internships', '实习');
  $('internbody').innerHTML = `<h3 class="sub">${esc(L('The rules', '规则'))}</h3><ul>${F0.map(([en, zh, s]) => `<li>${esc(L(en, zh))} ${lk(MITBX.SRC[s], s === 'pass' ? L('Manpower Ministry', '人力部') : 'SMU')}</li>`).join('')}</ul>
    <h3>${esc(L(`1. Part-time in the first term (${span(c.first)})`, `1. 第一学期兼职（${span(c.first)}）`))}</h3><p>${esc(IN.all ? L(`Hard to find: of ${fmt(IN.all)} internships on the government portal today, ${fmt(IN.pt)} mention part-time, and nearly all of those are shops, tuition centres and events.`, `不好找：今天政府招聘网上 ${fmt(IN.all)} 个实习，写了可以兼职的只有 ${fmt(IN.pt)} 个，几乎都是店铺、补习班和活动公司。`) : L('Hard to find: hardly any advert offers it.', '不好找：很少有广告写可以兼职。'))} ${esc(L('What works:', '可行的办法：'))}</p><ul>
      <li>${esc(L('Data work for a professor or a research centre at SMU: up to 16 hours a week in term. Research assistants there report about S$16 an hour.', '在 SMU 帮教授或研究中心处理数据：学期里每周最多 16 小时。做过研究助理的人说，一小时约 S$16。'))} ${lk(MITBX.SRC.campus, L('SMU: work on campus', 'SMU：校内工作'))} · ${lk('https://glassdoor.sg/Hourly-Pay/Singapore-Management-University-Research-Assistant-Hourly-Pay-E342146_D_KO32,50.htm', 'Glassdoor')}</li>
      <li>${esc(L('Small payment firms, funds and corporate-service firms: write to them two or three months before classes and offer two fixed days a week.', '小的支付公司、基金、公司服务：开学前两三个月写信，说清楚每周固定来两天。'))} ${lk(`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent('compliance finance intern')}&location=Singapore&geoId=102454443&f_JT=P`, L('part-time on LinkedIn', 'LinkedIn 上的兼职'))} · ${lk('https://sg.jobstreet.com/finance-intern-jobs/part-time', L('part-time on JobStreet', 'JobStreet 上的兼职'))}</li>
      ${c.vac ? `<li>${esc(L('The winter vacation, from late November to early January: full-time is allowed.', '寒假（11 月底到 1 月初）：可以全职。'))}</li>` : ''}</ul>
    <h3>${esc(L('2. Full-time for credit', '2. 全职，算学分'))}</h3><div class="two rd">${rounds.map(([r, w, by, main]) => `<div class="cc${main ? ' on' : ''}"><h4>${esc(span(w))} ${main ? `<span class="tag t-main">${L('aim for this', '先冲这一批')}</span>` : `<span class="tag t-mute">${L('second chance', '没拿到再投')}</span>`}</h4><p class="small"><b>${esc(L('Apply ', '投递：'))}${esc(span(by))}</b><br>${esc(names(r) || L('small firms', '中小公司'))}</p><p class="small mute">${esc(main === c.aug ? L('More banks take interns in this round, and you still have two terms to use what you learned. It ends half a year before you graduate, so ask early about staying.', '这一批收实习生的银行更多，做完还有两个学期。但离毕业还有半年，要早点问能不能留。') : L('Fewer banks, but it ends right when you graduate: the best moment to be kept.', '银行少一些，但做完正好毕业，最容易留下。'))}</p></div>`).join('')}</div>
    <h3 class="sub">${esc(L('Who takes interns for half a year, every year', '每年固定招半年实习的'))}</h3>${table(mine)}
    <details class="mk" data-mk="banks"${ui.open.has('mk:banks') ? ' open' : ''}><summary>${esc(L(`Summer programmes of ${sum.length} large banks: 10 to 12 weeks, too short for credit unless SMU agrees`, `${sum.length} 家大银行的暑期项目：只有 10–12 周，算不算学分要先问学校`))}</summary>${table(sum)}</details>
    <p class="small mute">${esc(L(`Dates are those of the 2027 round, read on ${BANKS.READ_ON[0]}. SMU's page names these places where MITB students did their internship: ${[...pt.bank, ...pt.small].join(', ')}.`, `时间是 2027 年这一轮的，${BANKS.READ_ON[1]}看的。SMU 官网列过的 MITB 学生实习单位：${[...pt.bank, ...pt.small].join('、')}。`))} ${lk(pt.url, 'SMU')}</p>
    ${cases ? `<h3 class="sub">${esc(L('How a student got in', '真实的例子'))}</h3><ul>${cases}</ul>` : ''}
    <h3>${esc(L('3. Open today', '3. 今天开着的'))}</h3>${internTable()}`;
}

// ---------- open today ----------
const chosenWk = (rows) => (ui.wk && rows.some((r) => r.w === ui.wk) ? ui.wk : '');
function wkChips(rows) {
  const on = chosenWk(rows), n = (k) => rows.filter((r) => r.w === k).length, chip = (k, tx, c) => `<button type="button" class="chip" data-wk="${k}" aria-pressed="${on === k}">${esc(tx)} ${fmt(c)}</button>`;
  return `<div class="chips" role="group" aria-label="${esc(L('Kind of work', '哪种工作'))}">${chip('', L('All work', '全部工作'), rows.length)}${MITBX.ROLES.map((r) => (n(r.k) ? chip(r.k, L(r.en, r.zh), n(r.k)) : '')).join('')}${n('grad') ? chip('grad', roleName('grad'), n('grad')) : ''}</div>`;
}
function renderJobs() {
  const d = R.focus, all = openList(d, 'after'), ok0 = all.rows.filter((r) => SITE_OK.includes(r.k)), wk = chosenWk(ok0), ok = ok0.filter((r) => !wk || r.w === wk);
  $('jobs-h').textContent = L('Jobs open today', '今天在招的职位');
  $('jobs-lead').textContent = L(`${fmt(ok0.length)} you could apply for as a fresh graduate, banks and financial firms first.`, `按刚毕业算，你能投 ${fmt(ok0.length)} 个；银行和金融公司排前面。`);
  const lead = R.cit ? '' : `<p class="small mute">${esc(L('Most of these come from the government portal, where only citizens and PRs can press Apply. Use the links in each row to find the same job on JobStreet, LinkedIn or the company\'s site. If it is on none of them, write to the company.', '名单里大部分来自政府招聘网，那边的"申请"按钮只有公民和 PR 能用。点每行的链接，在 JobStreet、LinkedIn 或公司官网找同一个岗位投。都搜不到，就直接写邮件给公司。'))}</p>`;
  $('dirlist').innerHTML = `${wkChips(ok0)}${grpChips(ok)}${lead}${jobTable(d, wk ? {...all, rows: all.rows.filter((r) => r.w === wk)} : all, !!wk)}${extLinks()}${firmList()}`;
  const sites = OTHER ? (OTHER.sources || []).filter((x) => x.n > 0).length : 0;
  $('othlead').textContent = L(`Read by itself every day: the government portal (${hm(J.updated)}) and the own sites of ${sites} payment and trading firms.`, `每天自动读：政府招聘网（${hm(J.updated)}），和 ${sites} 家支付、交易公司的官网。`);
}
