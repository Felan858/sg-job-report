// ---------- the two tracks side by side, the plan, what SMU asks for, courses, internships, work ----------
// Facts: lib/mitb.mjs and lib/banks.mjs. Everything with today's date in it is worked out from the day's adverts.
const lk = (u, tx) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(tx)}</a>`;
const tkOf = (k) => TRK.MITB_TRACKS.find((x) => x.k === k), sName = (d) => (d ? d.tg.tk.s : '');
const both = () => TRK.MITB_TRACKS.map((tk) => R.dirs.find((d) => d.tg.id === tk.k)).filter(Boolean);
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
const jobsOf = (d) => openList(d, 'after').rows.filter((r) => SITE_OK.includes(r.k)), easy = (l) => l.filter((r) => !(roleOf(r.w) || {}).hard);
function trackStats(d) {
  const ks = MITBX.ROLES.filter((r) => r.t === d.tg.id).map((r) => ({...kindStats(r.k), hard: !!r.hard})), soft = ks.filter((x) => !x.hard), sum = (l, f) => l.reduce((n, x) => n + x[f], 0);
  const jobs = jobsOf(d), ints = internRows(d);
  return {ks, soft, jobs, ints, n: sum(soft, 'n'), low: sum(soft, 'low'), own: sum(soft, 'own'), hardLow: sum(ks.filter((x) => x.hard), 'low'), easy: easy(jobs).length, intsEasy: easy(ints).length};
}

// ---------- side by side ----------
function renderPick() {
  const ds = both(), box = $('dirpick'), st = new Map(ds.map((d) => [d.tg.id, trackStats(d)])), foc = R.focus, rec = R.suit[0].k, cell = (fn) => ds.map((d) => `<div class="cv">${fn(d, st.get(d.tg.id), d.tg.tk)}</div>`).join('');
  R.st = st;
  const more = (n) => (n > 0 ? ` <span class="small mute">${esc(L(`+ ${fmt(n)} for strong programmers`, `另有 ${fmt(n)} 个要很强的编程`))}</span>` : '');
  const rows = [
    [L('What you study', '学什么'), (d, s, tk) => esc(L(...tk.gist))],
    [L('Its four core courses', '4 门主课'), (d, s, tk) => `<ul class="plain">${tk.core.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`],
    [L('Programming', '写代码'), (d) => esc(d.tg.id === 'fta' ? L('Less. One of the four core courses needs Python first.', '少一些。4 门主课里，1 门要先学 Python。') : L('More. Three of the four core courses are Python or databases.', '多一些。4 门主课里，3 门是 Python 或数据库。'))],
    [L('Work it leads to', '毕业做什么'), (d) => MITBX.ROLES.filter((r) => r.t === d.tg.id && !r.hard).map((r) => esc(L(r.en, r.zh))).join('<br>') + (d.tg.id === 'dsa' ? `<br><span class="small mute">${esc(L('Data science and data engineering too, but most of those want strong programmers', '也有数据科学、数据工程，但多数要很强的编程'))}</span>` : '')],
    [L('Internships open today', '今天开着的实习'), (d, s) => `<b class="big">${fmt(s.intsEasy)}</b>${more(s.ints.length - s.intsEasy)}`],
    [L('Jobs you could apply to today', '今天你能投的正职'), (d, s) => `<b class="big">${fmt(s.easy)}</b>${more(s.jobs.length - s.easy)}`],
    [L('Whole market: adverts that ask for a year or less', '整个市场：只要 0–1 年经验的广告'), (d, s) => `<b>${fmt(s.low)}</b> <span class="small mute">${esc(L(`${fmt(s.own)} posted by the employer itself, the rest by agencies`, `${fmt(s.own)} 个是公司自己招的，其余是中介`))}</span>`],
    [L('Pay in those adverts, a month', '这些广告的月薪'), (d, s) => `<b>${payRange(s, 'pay1')}</b><br><span class="small mute">${esc(L(`${payRange(s, 'pay3')} with two or three years`, `有 2–3 年经验：${payRange(s, 'pay3')}`))}</span>`],
    [L('SMU\'s own figures', 'SMU 官方数字'), (d, s, tk) => `${esc(L(`${tk.emp}% employed within six months, S$${fmt(tk.pay)} a year on average`, `半年内就业 ${tk.emp}%，平均年薪 S$${fmt(tk.pay)}`))}`],
    [L('For you', '对你来说'), (d) => esc(L(...TRK.trackWhy(d.tg.suit, R.suitC)))],
  ];
  const head = ds.map((d) => { const on = d === foc, tk = d.tg.tk; return `<button type="button" class="ch${on ? ' on' : ''}" data-dir="${esc(d.tg.key)}" aria-pressed="${on}"><b>${tk.s}</b> ${tk.k === rec ? `<span class="tag t-main">${L('suggested', '推荐')}</span>` : ''}<span class="small">${esc(L(tk.en, tk.zh))}</span></button>`; }).join('');
  box.innerHTML = `<div class="cmp2"><div class="cl cl0"></div>${head}${rows.map(([k, fn]) => `<div class="cl">${esc(k)}</div>${cell(fn)}`).join('')}</div>
    <p class="small mute">${esc(L(`Counts are from ${J.date}: government portal and company sites, for your situation; technology giants, the Big Four, agencies and sales are left out of what you can apply to. SMU's averages include people with years of work behind them (${TRK.TRACK_FACTS.yearsAvg} on average), so a first job pays less.`, `数字是 ${J.date} 的：政府招聘网加公司官网，按你的情况算；"你能投的"不含科技大厂、四大、中介和销售。SMU 的平均年薪里有工作多年的人（平均 ${TRK.TRACK_FACTS.yearsAvg} 年），刚毕业会低一些。`))} ${lk(MITBX.SRC.report, L('SMU report', 'SMU 就业报告'))}</p>
    <details class="mk" data-mk="same"${ui.open.has('mk:same') ? ' open' : ''}><summary>${esc(L('What is the same for both', '两边一样的'))}</summary><ul class="small"><li>${esc(L('Tuition, length, entry requirements, internship rules, and 8 of the 15 credits. You choose the track when you enrol and may switch once, with approval.', '学费、时长、申请要求、实习规则，还有 15 个学分里的 8 个。入学时选方向，经批准可以换一次。'))} ${lk(MITBX.SRC.page, 'SMU')}</li>
      <li>${esc(L('Work pass: neither gets extra points at graduation. "Data scientist" is on the shortage list only for people with three years in such a job; data analyst, compliance and payments are not on it.', '工作准证：毕业时都没有额外加分。紧缺职业名单上有"数据科学家"，但要做满三年；数据分析、合规、支付都不在名单上。'))} ${lk(MITBX.SRC.short, L('Manpower Ministry', '人力部'))}</li>
      <li>${esc(L('AI: an official study puts data analysts, customer-check analysts, compliance and operations analysts in the same group: their work grows and changes.', 'AI 的影响：官方研究把数据分析、查客户、合规、运营分析放在同一组：活会变多，也会变样。'))} ${lk(MITBX.SRC.ai, L('MAS, IBF and SWDA', '金管局等三家机构'))}</li></ul></details>`;
  $('dirbar').hidden = false;
  $('dirbar').innerHTML = `<div class="in">${ds.map((d) => `<button type="button" class="chip" data-dir="${esc(d.tg.key)}" aria-pressed="${d === foc}">${sName(d)}</button>`).join('')}<span class="sep"></span>${TOC().map(([id, tx]) => `<a class="tocl" href="#${id}">${esc(tx)}</a>`).join('')}</div>`;
  $('toc').innerHTML = TOC().map(([id, tx]) => `<a class="chip" href="#${id}">${esc(tx)}</a>`).join('');
}
const TOC = () => [['s-plan', L('Plan', '规划')], ['s-apply', L('Applying', '申请')], ['s-courses', L('Courses', '课程')], ['s-intern', L('Internships', '实习')], ['s-jobs', L('Work', '工作')], ['s-skills', L('Skills', '技能')]];
// Keep the reader's place while the content changes: the button just pressed stays under the finger; from the bar at the top, the part being read
function holdPlace(fn, btn) {
  const at = () => { const e = btn ? document.querySelector(btn) : top; return e ? e.getBoundingClientRect().top : null; };
  const top = [...document.querySelectorAll('#rep > section, #rep > details')].filter((e) => e.getBoundingClientRect().top <= 130).pop(), y = at();
  fn();
  const z = at();
  if (y != null && z != null) scrollBy(0, z - y);
}
function pickDir(key, from) {
  if (!R || !R.plan) return;
  if (key === (R.focus && R.focus.tg.key) && R.chosen) return;
  holdPlace(() => { saveDir(R.plan.prog.id, key); ui.siteN.clear(); ui.grp = ''; render(); const n = $('dirmsg'); n.hidden = false; n.textContent = L(`Now ${sName(R.focus)}. The plan, courses, internships and work below follow it.`, `已换成 ${sName(R.focus)}，下面的规划、课程、实习、工作都跟着换了。`); }, from && from !== '#dirbar' ? `${from} [data-dir="${key}"]` : '');
  const b = from && document.querySelector(`${from} [data-dir="${key}"]`);
  if (b) b.focus({preventScroll: true});
}
function renderSummary() {
  const ds = both(), rec = R.suit[0].k, a = ds.find((d) => d.tg.id === rec), b = ds.find((d) => d !== a), sa = R.st.get(a.tg.id), sb = R.st.get(b.tg.id);
  $('kicker').textContent = L(`Adverts of ${J ? J.date : '—'}, matched to your situation`, `${J ? J.date : '—'} 的招聘广告，按你的情况算`);
  $('headline').textContent = L(`${sName(a)} opens more doors for you: ${fmt(sa.intsEasy)} internships and ${fmt(sa.easy)} jobs today, against ${fmt(sb.intsEasy)} and ${fmt(sb.easy)} for ${sName(b)}`, `${sName(a)} 的机会更多：今天有 ${fmt(sa.intsEasy)} 个实习、${fmt(sa.easy)} 个正职你能投；${sName(b)} 是 ${fmt(sb.intsEasy)} 个和 ${fmt(sb.easy)} 个`);
  $('lede').textContent = L(`The two differ in only a few courses. ${rec === 'fta' ? 'Take FTA and spend the free credits on SQL and dashboards, and you can apply for data analyst jobs as well.' : 'Take DA and spend the free credits on payments and banking, and you can apply to banks as well.'}`, `两个方向只差几门课。${rec === 'fta' ? '选 FTA，把自由选的学分用在 SQL 和看板上，数据分析的岗位也能投。' : '选 DA，把自由选的学分用在支付和银行上，银行的岗位也能投。'}`);
}

// ---------- the plan ----------
const PROJ = {
  fta: [['Anti-money-laundering monitoring: find the laundering in 9.5 million simulated payments (SQL, Python)', '反洗钱监控：从 950 万笔模拟付款里找出洗钱（SQL、Python）'], ['A program that reconciles payments with the bank statement (Python, Excel)', '自动对账程序：付款和银行流水自动对上（Python、Excel）'], ['A credit card default model (Python)', '信用卡逾期模型（Python）']],
  dsa: [['Anti-money-laundering monitoring: SQL on 9.5 million simulated payments, with a dashboard', '反洗钱监控：用 SQL 查 950 万笔模拟付款，再做成看板'], ['A credit card default model on 30,000 real, anonymous customers (Python)', '信用卡逾期模型：3 万个真实匿名客户（Python）'], ['A dashboard on public data of your own industry (SQL, Power BI)', '用你这一行的公开数据做一个看板（SQL、Power BI）']],
};
// the two buttons about the visa, and the two ways on after the contract: the plan and the money follow
function setHK(d) {
  const at = d.tied != null ? `[data-tied="${d.tied}"]` : `[data-way="${d.way}"]`;
  if (d.tied != null) P.tied = d.tied === '1'; else P.after = d.way;
  moneyLabels(); queueSave(); holdPlace(render, '#planbody ' + at);
  const b = document.querySelector('#planbody ' + at); if (b) b.focus({preventScroll: true});
}
const payRange = (s, f) => { const l = s.soft.map((x) => x[f]).filter(Boolean); return !l.length ? '—' : Math.min(...l) === Math.max(...l) ? `S$${fmt(l[0])}` : `S$${fmt(Math.min(...l))}–${fmt(Math.max(...l))}`; };
// the middle of what today's internships in a track pay a month
function internPay(d) { const m = internRows(d).filter((r) => r.mn).map((r) => (r.mn + (r.mx || r.mn)) / 2).sort((a, b) => a - b); return m.length >= 5 ? Math.round(m[m.length >> 1] / 50) * 50 : 1000; }
/** After the first Hong Kong contract: a job at home, or a renewal. Side by side, then what to do for the one picked */
function contractStep(it, end) {
  const M = R.M, H = MITBX.HK, need = R.plan.need, cut = M.cut, cur = P.cur, d = R.focus, fta = d.tg.id === 'fta', s = R.st.get(d.tg.id), c = cal(it), home = (w) => w === 'home', src = (x) => lk(x[2], L(x[0], x[1])), more = (l) => `<span class="lk sm">${linkRow(l.map(([en, zh, u]) => [L(en, zh), u]))}</span>`, when = (a, b) => (b ? span([addM(cut, a), addM(cut, b)]) : ym(addM(cut, a)));
  const rows = [
    [L('On the CV', '简历上'), (w) => esc(home(w) ? (fta ? L('more than a year of real finance work', '多一年多真的金融工作') : L('more than a year of real data or finance work', '多一年多真的数据或金融工作')) : L('the same job as before', '还是现在这份工作'))],
    [L('Adverts you can answer when you graduate (today\'s count)', '毕业时能投的广告（按今天的数）'), (w) => `<b>${fmt(home(w) ? s.n : s.low)}</b> <span class="small mute">${esc(home(w) ? L('up to three years asked: worth a try', '要 3 年以内经验的，都可以试') : L('a year or less asked', '只要 0–1 年经验的'))}</span>`],
    [L('What they pay a month', '这些广告的月薪'), (w) => esc(payRange(s, home(w) ? 'pay3' : 'pay1'))],
    ...(need != null && M.save ? [[L(`Saved by ${ym(it)}`, `到 ${ym(it)}存到`), (w) => `<b>${money$(M.both[w](it), cur)}</b>`],
      [L(`The programme takes ${money$(need, cur)}`, `读完要 ${money$(need, cur)}`), (w) => { const g = need - M.both[w](it); return g > 0 ? `<span class="need">${esc(L(`short by ${money$(g, cur)}`, `还差 ${money$(g, cur)}`))}</span>` : `<span class="have">✓ ${L('enough', '够了')}</span>`; }]] : []),
    [L('Who decides', '谁说了算'), (w) => esc(home(w) ? L('you: you look for it yourself', '你：自己去找') : L('the firm: it has to apply for the quota again', '公司：要重新申请名额'))]];
  const names = {home: [L('A job at home', '回内地上班'), fta ? L('customer checks, anti-money-laundering, payments', '查客户、反洗钱、付款') : L('data analysis, anti-money-laundering', '数据分析、反洗钱')], renew: [L('Renew in Hong Kong', '在香港续约'), L('the same firm, the same post', '同一家公司、同一个岗位')]};
  const table = `<div class="cmp2 way"><div class="cl cl0"></div>${['home', 'renew'].map((w) => `<button type="button" class="ch${M.way === w ? ' on' : ''}" data-way="${w}" aria-pressed="${M.way === w}"><b>${esc(names[w][0])}</b> ${home(w) ? `<span class="tag t-main">${L('suggested', '推荐')}</span>` : ''}<span class="small">${esc(names[w][1])}</span></button>`).join('')}${rows.map(([k, fn]) => `<div class="cl">${esc(k)}</div>${['home', 'renew'].map((w) => `<div class="cv">${fn(w)}</div>`).join('')}`).join('')}</div>`;
  const li = (t, tx, tail = '') => `<b>${esc(t)}${L(': ', '：')}</b>${esc(tx)}${tail}`;
  const todo = M.way === 'home' ? [
    li(when(-6), L('Ask the firm about a renewal, as a fallback. Get a foreign degree certified online; employers at home often ask for it.', '问公司续不续，留作后备。国外的学历先在网上办好认证，内地的公司多半会要。'), ' ' + src(H.cert)),
    li(when(-3, -1), (fta ? '' : L('Look for data analyst and reporting jobs first; anti-money-laundering and fraud also fit, because they work with data all day. ', '先找数据分析、报表的岗位；反洗钱、反欺诈也对得上，每天都在看数据。')) + L('Apply, and cross the border for interviews on your days off. First the service centres of HSBC (Foshan, Guangzhou) and AIA (Guangzhou), then staffing firms that hire for foreign banks (they train beginners), then alert review at payment firms. Adverts in Guangzhou mostly offer 6,000–10,000 yuan a month; HSBC\'s fraud job asked for fluent Cantonese, Mandarin and English. Look at what is open when the time comes.', '投简历，休息日过关去面试。先投汇丰（佛山、广州）和友邦（广州）的服务中心，再投帮外资银行招人的外包公司（新人也教），最后投支付公司的反洗钱审核。广州这类岗位的广告，月薪多在 6,000–10,000 元；汇丰的反欺诈岗要会流利的粤语、普通话和英语。到时先看还招不招。'), ' ' + more(H.home)),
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
  const d = R.focus, tk = d.tg.tk, fta = tk.k === 'fta', it = intake(), c = cal(it), p = R.p, M = R.M, pj = PROJ[tk.k].map((x) => L(...x)), prep = (tx, h = 's-prep') => `<a href="prep.html?p=${encodeURIComponent(TRK.MITB)}&amp;t=${tk.k}#${h}">${esc(tx)}</a>`, to = (id, tx) => `<a href="#${id}">${esc(tx)}</a>`;
  const banks = (r) => BANKS.PROGRAMMES.filter((x) => x.half && x.r.includes(r) && x.for.includes(tk.k)).map((x) => L(x.en, x.zh).replace(/[（(].*/, '').trim()).join(L(', ', '、')), start = M.start, before = start > THIS_MONTH;
  const steps = [
    before ? [span([THIS_MONTH, addM(start, -1)]), L('Before the job starts: SQL, Python and the first project', '上班之前：学 SQL、Python，做第一个项目'), [esc(pj[0]) + L('. It counts for both tracks, so start with it even if you have not decided.', '。两个方向都用得上，没定方向也先做它。'), L('How to do it, hour by hour: ', '一步一步怎么做：') + prep(L('My CV', '我的简历'))]] : null,
    ...workSteps(it, pj),
    [span([addM(c.open, -6), c.close]), L('Apply', '申请'), [esc(L(`Six months before: practise for SMU's test. Two months before: ask the two referees. Hand in during the first weeks after applications open (${ym(c.open)}).`, `提前半年：练 SMU 入学考试。提前两个月：找好两位推荐人。${ym(c.open)}一开放，头几周就交。`)), to('s-apply', L('Everything SMU asks for', '学校要的全部材料'))]],
    [span([addM(it, -3), addM(it, -1)]), L('Before classes: look for the part-time job, get the CV ready', '开学前：找兼职，简历定稿'), [esc(L('Write to small firms and to professors; part-time places are few (see below).', '给小公司和教授写信。兼职的位置很少（下面有数字）。')), esc(L(`Applications for the ${c.aug ? 'January' : 'July'} internships open as soon as you arrive, so the projects have to be on the CV by now.`, `${c.aug ? '1 月' : '7 月'}入职的实习，一开学就开始招，所以项目这时要已经写在简历上。`))]],
    [span(c.first), L('First term: classes, part-time work, applications', '第一学期：上课、兼职、投全职实习'), [
      `<b>${esc(L('Part-time, up to 16 hours a week', '兼职，每周最多 16 小时'))}</b>${esc(c.vac ? L(': a small firm, or data work for a professor. Nothing found? Use the winter vacation (no limit on hours), and do not let it hold up the next line.', '：小公司，或者帮教授处理数据。找不到就用寒假（放假不限时数），别耽误下一件事。') : L(': a small firm, or data work for a professor. Do not let it hold up the next line.', '：小公司，或者帮教授处理数据。找不到也别耽误下一件事。'))}`,
      `<b>${esc(L(`Apply for the full-time internship: ${span(c.fullBy)}`, `投全职实习：${span(c.fullBy)}`))}</b>${esc(L(`. This is the important one. ${banks(c.r)}. Five good applications a week, first on the school's job portal.`, `。这件最要紧。${banks(c.r)}。每周认真投 5 份，先看学校的招聘平台。`))}`]],
    [span(c.full), L('Second term: full-time internship for credit', c.aug ? '第二学期：全职实习，算学分' : '第二、三学期：全职实习，算学分'), [esc(L('Work by day, two courses in the evening. Counts for 2 of the 15 credits.', '白天上班，晚上上 2 门课。算 15 个学分里的 2 个。')), esc(L('In month four, ask whether they can keep you after graduation.', '第四个月就问：毕业后能不能留下。')), esc(L(`Nothing by ${ym(c.fullBy[1])}? Take the round ${span(c.alt)}: ${banks(c.altR)}. Apply ${span(c.altBy)}.`, `到 ${ym(c.fullBy[1])}还没有？改投 ${span(c.alt)}那一批：${banks(c.altR)}，${span(c.altBy)}投。`))]],
    [span([c.aug ? c.mid[0] : c.last[0], c.last[1]]), L('Last terms: finish the courses, apply for jobs', c.aug ? '第三、四学期：修完课，投正职' : '最后一个学期：修完课，投正职'), [esc(L('When the internship ends, go on part-time, best at the same firm: up to 16 hours a week in term.', '全职实习结束后继续兼职，最好留在同一家：学期里每周最多 16 小时。')), esc(L(`Apply for full-time jobs ${span(c.jobs)}. Banks' graduate programmes open early: those for 2027 were up in December 2026.`, `${span(c.jobs)}投正职。银行的应届生项目开得早：2027 年的，2026 年 12 月就挂出来了。`))]],
    [ym(c.end) + L(' on', '起'), L('Graduated: a year to find the job', '毕业：有一年时间找工作'), [esc(R.cit ? L('You need no work pass.', '你不需要工作准证。') : R.ltvp ? L('You work with a Letter of Consent, no salary minimum.', '你凭同意书（LOC）上班，没有工资门槛。') : L(`A pay of S$${fmt(EP_FOLK)} or more within a year of graduating is enough for an EP. SMU graduates can stay up to a year to look for work.`, `毕业一年内找到月薪 S$${fmt(EP_FOLK)} 以上的工作就能办 EP。SMU 毕业生可以留下找工作，最长一年。`)), to('s-jobs', L('Which jobs, what they pay', '有哪些工作，多少钱'))]],
  ].filter(Boolean);
  $('plan-h').textContent = L(`Your plan with ${tk.s}`, `你的规划：${tk.s}`);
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
    [L('Documents', '材料'), L('CV; degree certificate and transcripts; passport; two statements of 500–600 words (your goals and why MITB; one question from a list); proof of English teaching.', '简历；学位证和成绩单；护照；两篇个人陈述，每篇 500–600 词（你的目标和为什么读 MITB；另一篇从给的题里选）；英文授课证明。'), `<a href="prep.html?p=${encodeURIComponent(TRK.MITB)}&amp;t=${R.focus.tg.id}#s-docs">${L('Drafts and a checklist', '草稿和核对清单')}</a>`],
    [L('Two referees', '两位推荐人'), L('Two different people. SMU sends each a form by e-mail, which they fill in themselves.', '要两个不同的人。SMU 发邮件给他们，由他们自己填表。'), esc(L('your manager and a second manager, or a lecturer', '直接主管，加另一位经理或老师'))],
    [L('Interview', '面试'), L('With the programme director, if you are shortlisted.', '进入候选后，由项目主任面试。'), ''],
    [L('Dates', '时间'), `${L(`For ${ym(intake())}: apply from ${ym(c.open)} to ${ym(c.close)}.`, `${ym(intake())}入学：${ym(c.open)}到 ${ym(c.close)}申请。`)} ${L(...A0.dates[c.aug ? 'aug' : 'jan'])}`, `<b>${esc(L(`hand in in ${ym(c.open)}`, `${ym(c.open)}就交`))}</b>`],
    [L('Cost', '费用'), L(`Tuition S$${fmt(pr.fee || A0.fee)} with tax, the same for 12 or 16 months. Application S$${A0.form}.`, `学费 S$${fmt(pr.fee || A0.fee)}（含税），读 12 个月或 16 个月一样。申请费 S$${A0.form}。`), `<a href="#s-money">${L('When will you have enough?', '你什么时候够钱')}</a>`],
  ];
  $('applybody').innerHTML = `<div class="scroll"><table class="stack req"><thead><tr><th></th><th>${L('What SMU asks for', '学校的要求')}</th><th>${L('You', '你')}</th></tr></thead><tbody>${rows.map(([k, r, y]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(r)}</td><td>${y}</td></tr>`).join('')}</tbody></table></div>
    <p class="small mute">${esc(L(`Both tracks ask for the same. From SMU's page, read on ${MITBX.READ[0]}, and SMU admissions' own list (December 2026). An agent can hand in for you, but use your own e-mail address for the account and check every line.`, `两个方向要求一样。来自 SMU 官网（${MITBX.READ[1]}看的）和 SMU 招生处给的清单（2026 年 12 月）。中介可以替你交，但账号用你自己的邮箱，每一行都自己核对。`))} ${lk(MITBX.SRC.page, L('SMU: MITB', 'SMU：MITB 官网'))}</p>`;
}

// ---------- courses ----------
function renderCourses() {
  const c = cal(intake()), seq = c.aug ? ['first', 'work', 'mid', 'last'] : ['first', 'mid', 'work', 'last'], when = {first: c.first, work: c.aug ? c.full : [c.full[0], c.full[1]], mid: c.mid, last: c.last}, ds = both(), foc = R.focus.tg.id;
  const gtag = {base: ['t-mute', 'everyone', '都要上'], fta: ['t-main', 'FTA core', 'FTA 主课'], dsa: ['t-main', 'DA core', 'DA 主课'], ftaE: ['t-ok', 'fintech elective', '金融选修'], dsaE: ['t-ok', 'data elective', '数据选修']};
  const one = (k) => { const x = crs.get(k), g = gtag[x.g]; return `<li><b>${esc(x.n)}</b> <span class="tag ${g[0]}">${esc(L(g[1], g[2]))}</span><br><span class="small">${esc(L(...x.what))}</span>${x.tools ? `<br><span class="small mute">${esc(x.tools)}</span>` : ''}</li>`; };
  const col = (d) => { const pl = MITBX.PLAN[d.tg.id]; return `<div class="cc${d.tg.id === foc ? ' on' : ''}"><h3>${sName(d)} <span class="small mute">${esc(L(d.tg.tk.en, d.tg.tk.zh))}</span></h3><p class="small">${esc(L(...pl.why))}</p>${seq.map((s, i) => `<h4>${esc(L(`Term ${i + 1}`, `第 ${i + 1} 学期`))} <span class="small mute">${esc(span(when[s]))}</span></h4><ul class="cl2">${s === 'work' ? `<li class="hl"><b>${esc(L('Full-time internship', '全职实习'))}</b> <span class="tag t-amb">${esc(L('2 credits', '2 学分'))}</span></li>` : ''}${pl[s].map(one).join('')}</ul>`).join('')}</div>`; };
  const used = new Set(ds.flatMap((d) => Object.values(MITBX.PLAN[d.tg.id]).flat())), rest = MITBX.COURSES.filter((x) => !used.has(x.k) && x.k !== 'pd');
  $('courses-lead').textContent = L('15 credits. One course is one credit, the internship is two. Read from SMU\'s 2026 course book; the term order is this site\'s suggestion, and which term a course runs in is on the school\'s timetable each year.', '一共 15 个学分。一门课 1 分，实习 2 分。课程来自 SMU 2026 年课程手册；放在哪个学期是本站的建议，每年开课时间以学校课表为准。');
  $('coursebody').innerHTML = `<div class="scroll"><table class="cred"><thead><tr><th></th>${ds.map((d) => `<th class="n">${sName(d)}</th>`).join('')}</tr></thead><tbody>${[0, 1, 2, 3].map((i) => `<tr><td>${ds.map((d) => MITBX.RULES[d.tg.id][i]).map((r) => esc(L(r[0], r[1]))).filter((v, j, a) => a.indexOf(v) === j).join(' / ')}</td>${ds.map((d) => `<td class="n">${MITBX.RULES[d.tg.id][i][2]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="two">${ds.map(col).join('')}</div><p class="small mute">${esc(L('Plus one credit of career skills (Postgraduate Professional Development), spread over the terms.', '另外 1 个学分是职业技能课（Postgraduate Professional Development），分散在各学期。'))}</p>
    <details class="mk" data-mk="more"${ui.open.has('mk:more') ? ' open' : ''}><summary>${esc(L(`${rest.length} more electives you could swap in`, `还能换的 ${rest.length} 门选修课`))}</summary><ul class="cl2 cols">${rest.map((x) => one(x.k).replace('</b>', `</b>${x.half ? ` <span class="small mute">${L('half a credit', '半个学分')}</span>` : ''}`)).join('')}</ul></details>
    <p class="small">${lk(MITBX.SRC.courses, L('SMU\'s course book (PDF)', 'SMU 课程手册（PDF）'))} · ${lk(MITBX.SRC.page, L('SMU: MITB', 'SMU：MITB 官网'))}</p>`;
}

// ---------- internships ----------
const dirTabs = (n) => `<div class="chips tabs" role="group">${both().map((d) => `<button type="button" class="chip" data-dir="${esc(d.tg.key)}" aria-pressed="${d === R.focus}">${sName(d)} ${fmt(n(d))}</button>`).join('')}</div>`;
function internTable(d) {
  const key = 'i:' + d.tg.key, all = internRows(d), soft = all.filter((r) => !(roleOf(r.w) || {}).hard), hard = all.filter((r) => (roleOf(r.w) || {}).hard), n = ui.siteN.get(key) || 10;
  const row = (r) => `<tr><td><span class="jt">${esc(r.t)}</span><br><span class="small mute">${esc([r.co, grpName(r.g), roleName(r.w)].filter(Boolean).join(' · '))}${r.n > 1 ? esc(L(` · ${r.n} ads with this name`, ` · 同名的有 ${r.n} 个`)) : ''}</span>${r.lg.some(zhU) || r.pt || r.cr ? `<br>${r.lg.some(zhU) ? `<span class="tag t-main">${L('Chinese needed: you have it', '要会中文，你有优势')}</span> ` : ''}${r.pt ? `<span class="tag t-ok">${L('part-time possible', '可以兼职')}</span> ` : ''}${r.cr ? `<span class="tag t-ok">${L('for credit', '写明算学分')}</span>` : ''}` : ''}</td><td class="n">${r.mo ? `${r.mo[0] === r.mo[1] ? r.mo[0] : r.mo.join('–')} ${L('months', '个月')}${r.mo[1] >= 6 ? `<br><span class="tag t-ok">${L('long enough for MITB', '够 MITB 要的半年')}</span>` : ''}` : L('not stated', '没写')}</td><td class="n">${payTxt(r)}</td><td class="small nw">${esc(agoMs(r.at))}</td><td>${applyLinks(r)}</td></tr>`;
  const table = (l) => `<div class="scroll"><table class="stack"><thead><tr><th>${L('Internship', '实习')}</th><th class="n">${L('How long', '多久')}</th><th class="n">${L('Pay a month', '月薪')}</th><th>${L('Posted', '发布')}</th><th>${L('Where to apply', '去哪投')}</th></tr></thead><tbody>${l.map(row).join('')}</tbody></table></div>`;
  const q = (x) => siteLinks(x, true, d.tg.id === 'fta' ? JS_BANK : ''), fr = [...(d.tg.id === 'fta' ? [[L('Every internship in banking', '银行金融业的全部实习'), bankInterns()]] : []), ...d.tg.tk.qi.map((x) => [x, q(x)])];
  return (soft.length ? table(soft.slice(0, n)) + (soft.length > n ? `<button class="more" type="button" data-moresite="${esc(key)}">${esc(L(`Show more (${fmt(soft.length - n)} left)`, `再显示一些（还有 ${fmt(soft.length - n)} 个）`))}</button>` : '') : `<p class="mute">${esc(L('None today. The banks above and the searches below have more.', '今天没有。看上面的银行和下面的搜索。'))}</p>`)
    + (hard.length ? `<details class="mk" data-mk="ihard"${ui.open.has('mk:ihard') ? ' open' : ''}><summary>${esc(L(`${hard.length} more that want strong programming`, `另有 ${hard.length} 个，要很强的编程`))}</summary>${table(hard)}</details>` : '')
    + `<h3 class="sub">${esc(L('Most are only on the job sites. One click opens the results:', '更多的只登在招聘网站上，点开就是结果：'))}</h3><div class="find">${fr.map(([x, l]) => `<div class="fr"><b>${esc(x)}</b><span class="lk">${linkRow(l)}</span></div>`).join('')}</div>`;
}
function renderInterns() {
  const d = R.focus, tk = d.tg.tk, c = cal(intake()), F0 = MITBX.INTERN_FACTS, IN = INTERNS || {}, rounds = [[c.r, c.full, c.fullBy, true], [c.altR, c.alt, c.altBy, false]];
  const line = (x) => { const ps = BANKS.PASS[x.pass], u = x.url || `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(x.q || x.en + ' intern')}&location=Singapore&geoId=102454443`; return `<tr><td><b>${esc(L(x.en, x.zh))}</b>${x.for.length > 1 ? '' : ` <span class="tag t-mute">${tkOf(x.for[0]).s}</span>`}${x.note[0] ? `<br><span class="small mute">${esc(L(...x.note))}</span>` : ''}</td><td>${esc(L(...x.when))}</td><td>${x.apply[0] ? esc(L(...x.apply)) : '—'}</td><td>${R.cit ? '' : `<span class="tag ${ps[2]}">${esc(L(ps[0], ps[1]))}</span><br>`}<span class="small">${lk(u, L('Openings', '看职位'))} · ${lk(x.src[1], L('source', '出处'))}</span></td></tr>`; };
  const table = (l) => `<div class="scroll"><table class="stack"><thead><tr><th>${L('Employer', '公司')}</th><th>${L('When', '什么时候做')}</th><th>${L('Apply', '几月投')}</th><th>${R.cit ? L('Links', '链接') : L('Work pass', '准证')}</th></tr></thead><tbody>${l.map(line).join('')}</tbody></table></div>`;
  const mine = BANKS.PROGRAMMES.filter((x) => x.half && x.for.includes(tk.k)), sum = BANKS.PROGRAMMES.filter((x) => !x.half), names = (r) => mine.filter((x) => x.r.includes(r)).map((x) => L(x.en, x.zh).replace(/[（(].*/, '').trim()).join(L(', ', '、')), pt = BANKS.PARTNERS;
  const cases = MITBX.CASES.filter((x) => x.t === tk.k).map((x) => `<li>${esc(L(x.en, x.zh))} ${lk(x.src[2], L(x.src[0], x.src[1]))}</li>`).join('');
  $('intern-h').textContent = L(`Internships: ${tk.s}`, `实习：${tk.s}`);
  $('internbody').innerHTML = `<h3 class="sub">${esc(L('The rules', '规则'))}</h3><ul>${F0.map(([en, zh, s]) => `<li>${esc(L(en, zh))} ${lk(MITBX.SRC[s], s === 'pass' ? L('Manpower Ministry', '人力部') : 'SMU')}</li>`).join('')}</ul>
    <h3>${esc(L(`1. Part-time in the first term (${span(c.first)})`, `1. 第一学期兼职（${span(c.first)}）`))}</h3><p>${esc(IN.all ? L(`Hard to find: of ${fmt(IN.all)} internships on the government portal today, ${fmt(IN.pt)} mention part-time, and nearly all of those are shops, tuition centres and events.`, `不好找：今天政府招聘网上 ${fmt(IN.all)} 个实习，写了可以兼职的只有 ${fmt(IN.pt)} 个，几乎都是店铺、补习班和活动公司。`) : L('Hard to find: hardly any advert offers it.', '不好找：很少有广告写可以兼职。'))} ${esc(L('What works:', '可行的办法：'))}</p><ul>
      <li>${esc(L('Data work for a professor or a research centre at SMU: up to 16 hours a week in term. Research assistants there report about S$16 an hour.', '在 SMU 帮教授或研究中心处理数据：学期里每周最多 16 小时。做过研究助理的人说，一小时约 S$16。'))} ${lk(MITBX.SRC.campus, L('SMU: work on campus', 'SMU：校内工作'))} · ${lk('https://glassdoor.sg/Hourly-Pay/Singapore-Management-University-Research-Assistant-Hourly-Pay-E342146_D_KO32,50.htm', 'Glassdoor')}</li>
      <li>${esc(L('Small payment firms, funds and corporate-service firms: write to them two or three months before classes and offer two fixed days a week.', '小的支付公司、基金、公司服务：开学前两三个月写信，说清楚每周固定来两天。'))} ${lk(`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(tk.k === 'fta' ? 'compliance finance intern' : 'data analyst intern')}&location=Singapore&geoId=102454443&f_JT=P`, L('part-time on LinkedIn', 'LinkedIn 上的兼职'))} · ${lk(`https://sg.jobstreet.com/${tk.k === 'fta' ? 'finance' : 'data'}-intern-jobs/part-time`, L('part-time on JobStreet', 'JobStreet 上的兼职'))}</li>
      ${c.vac ? `<li>${esc(L('The winter vacation, from late November to early January: full-time is allowed.', '寒假（11 月底到 1 月初）：可以全职。'))}</li>` : ''}</ul>
    <h3>${esc(L('2. Full-time for credit', '2. 全职，算学分'))}</h3><div class="two rd">${rounds.map(([r, w, by, main]) => `<div class="cc${main ? ' on' : ''}"><h4>${esc(span(w))} ${main ? `<span class="tag t-main">${L('aim for this', '先冲这一批')}</span>` : `<span class="tag t-mute">${L('second chance', '没拿到再投')}</span>`}</h4><p class="small"><b>${esc(L('Apply ', '投递：'))}${esc(span(by))}</b><br>${esc(names(r) || L('small firms', '中小公司'))}</p><p class="small mute">${esc(main === c.aug ? L('More banks take interns in this round, and you still have two terms to use what you learned. It ends half a year before you graduate, so ask early about staying.', '这一批收实习生的银行更多，做完还有两个学期。但离毕业还有半年，要早点问能不能留。') : L('Fewer banks, but it ends right when you graduate: the best moment to be kept.', '银行少一些，但做完正好毕业，最容易留下。'))}</p></div>`).join('')}</div>
    <h3 class="sub">${esc(L('Who takes interns for half a year, every year', '每年固定招半年实习的'))}</h3>${table(mine)}
    <details class="mk" data-mk="banks"${ui.open.has('mk:banks') ? ' open' : ''}><summary>${esc(L(`Summer programmes of ${sum.length} large banks: 10 to 12 weeks, too short for credit unless SMU agrees`, `${sum.length} 家大银行的暑期项目：只有 10–12 周，算不算学分要先问学校`))}</summary>${table(sum)}</details>
    <p class="small mute">${esc(L(`Dates are those of the 2027 round, read on ${BANKS.READ_ON[0]}. SMU's page names these places where MITB students did their internship: ${[...pt.bank, ...pt.small].join(', ')}.`, `时间是 2027 年这一轮的，${BANKS.READ_ON[1]}看的。SMU 官网列过的 MITB 学生实习单位：${[...pt.bank, ...pt.small].join('、')}。`))} ${lk(pt.url, 'SMU')}</p>
    ${cases ? `<h3 class="sub">${esc(L('What people were asked, and how they got in', '真实的例子'))}</h3><ul>${cases}</ul>` : ''}
    <h3>${esc(L('3. Open today', '3. 今天开着的'))}</h3>${dirTabs((x) => easy(internRows(x)).length)}${internTable(d)}`;
}

// ---------- work ----------
function renderJobs() {
  const d = R.focus, tk = d.tg.tk, all = openList(d, 'after'), rows = all.rows, ok = rows.filter((r) => SITE_OK.includes(r.k)), soft = easy(ok);
  $('jobs-h').textContent = L('Work after graduation', '毕业后的工作');
  const cnt = new Map(both().flatMap((x) => { const l = jobsOf(x); return MITBX.ROLES.filter((r) => r.t === x.tg.id).map((r) => [r.k, l.filter((y) => y.w === r.k).length]); }));
  const role = (r) => { const s = kindStats(r.k), v = (n) => (n ? `S$${fmt(n)}` : '—'); return `<tr class="${r.t === tk.k ? '' : 'dim'}"><td><span class="tag ${r.t === tk.k ? 't-main' : 't-mute'}">${tkOf(r.t).s}</span> <b>${esc(L(r.en, r.zh))}</b><br><span class="small mute">${esc(r.names)}</span></td><td class="small">${esc(L(...r.does))}<br><span class="mute">${esc(L('Then: ', '往后：'))}${esc(L(...r.next))}</span></td><td class="n">${fmt(s.low)} <span class="small mute">/ ${fmt(s.n)}</span></td><td class="n">${v(s.pay1)}</td><td class="n">${v(s.pay3)}</td><td class="n"><b>${fmt(cnt.get(r.k) || 0)}</b></td></tr>`; };
  $('jobs-lead').textContent = L('What each kind of work is, what it pays today, and how many of its adverts you could answer. The site reads every advert to tell the kinds apart, because titles mislead.', '每种工作做什么、今天给多少钱、有几个你能投。网站会读完每条广告再分类，因为光看职位名称会看错。');
  $('rolebody').innerHTML = `<div class="scroll"><table class="stack roles"><thead><tr><th>${L('Kind of work', '工作')}</th><th>${L('What you do', '做什么')}</th><th class="n">${L('Adverts for a year or less / up to three', '广告数：0–1 年 / 3 年以内')}</th><th class="n">${L('Pay, 0–1 year', '月薪，0–1 年')}</th><th class="n">${L('Pay, 2–3 years', '月薪，2–3 年')}</th><th class="n">${L('Open to you', '你能投')}</th></tr></thead><tbody>${[...MITBX.ROLES].sort((a, b) => (a.t === tk.k ? 0 : 1) - (b.t === tk.k ? 0 : 1)).map(role).join('')}</tbody></table></div><p class="small mute">${esc(L('Pay is the middle of the advertised range; — means fewer than five adverts. "Open to you" leaves out agencies, technology giants, the Big Four, locals-only adverts and pay too low for a pass.', '月薪是广告范围的中间数；— 表示不到 5 个广告。"你能投"去掉了中介、科技大厂、四大、只招本地人的，还有工资办不了准证的。'))}</p>`;
  const lead = R.cit ? '' : `<p class="small mute">${esc(L('Most of these come from the government portal, where only citizens and PRs can press Apply. Use the links in each row to find the same job on JobStreet, LinkedIn or the company\'s site. If it is on none of them, write to the company.', '名单里大部分来自政府招聘网，那边的"申请"按钮只有公民和 PR 能用。点每行的链接，在 JobStreet、LinkedIn 或公司官网找同一个岗位投。都搜不到，就直接写邮件给公司。'))}</p>`;
  $('dirlist').innerHTML = `<h3>${esc(L('Open today', '今天在招的'))}</h3>${dirTabs((x) => easy(jobsOf(x)).length)}${grpChips(soft)}${lead}${jobTable(d, all)}${extLinks(d)}${firmList()}`;
  const sites = OTHER ? (OTHER.sources || []).filter((x) => x.n > 0).length : 0;
  $('othlead').textContent = L(`Read by itself every day: the government portal (${hm(J.updated)}) and the own sites of ${sites} payment and trading firms.`, `每天自动读：政府招聘网（${hm(J.updated)}），和 ${sites} 家支付、交易公司的官网。`);
}
