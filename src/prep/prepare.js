// ---------- what the CV still needs, what else to hand in, and what comes after ----------
// PREP: the things that turn purple lines black. Each one is a handful of tasks from plan.js; ticking it off makes its lines true.
const PNAME = {
  explain: ['Know what is already on it inside out', '把简历上已经有的讲熟'], excel: ['Excel', 'Excel'], sql: ['SQL: get the figures out of a database', 'SQL：从数据库里取数'],
  kyc: ['Customer checks (KYC): five practice files', '客户审查（KYC）：做 5 份练习档案'], aml: ['Project 1: monitor 9.5 million payments for money laundering', '项目一：反洗钱监控，950 万笔付款'], recon: ['Project 2: a reconciliation tool', '项目二：自动对账程序'], credit: ['Project 3: a credit card default model', '项目三：信用卡逾期模型'], python: ['Python', 'Python'],
  data: ['A data project of your own', '做一个自己的数据项目'], tools: ['Automate one small job', '让一件小事自动完成'], track: ['The project of your track', '你这个方向的专业项目'],
  sim: ['Online job simulations by employers', '做一两个公司出的网上模拟'], act: ['Volunteer: teach older people to spot scams', '当几次志愿者，教老人防骗'],
  log: ['Keep a log at work: this is where the numbers come from', '上班记录：简历上的数字从这里来'], fix: ['Improve one small thing at work', '在公司改好一件小事'], train: ['Train a newcomer', '带一个新人'],
};
const PGROUPS = {
  fta: [['aml', ['kyc2', 'sql1', 'sql2', 'sql3', 'aml1', 'py1', 'aml2', 'aml3', 'aml4']], ['recon', ['xl1', 'rec1', 'rec2', 'rec3']], ['credit', ['crd1', 'crd2', 'crd3']], ['explain'], ['act', ['vol1']], ['log', ['logset', 'log1', 'log2']], ['fix', ['map1', 'map2', 'biz1', 'fix2']], ['train', ['guide1']]],
  dt: [['explain'], ['act', ['vol2']], ['excel', EXCEL], ['sql', SQL], ['tools', ['auto1', 'ai1']], ['track', ['pm1', 'pm2']], ['data', [...CHART, ...DATA]], ['log', ['logset', 'log1', 'log2']], ['fix', ['map1', 'map2', 'biz1', 'fix1', 'fix2', 'fix3']], ['train', ['guide1']]],
  dsa: [['explain'], ['act', ['vol2']], ['excel', EXCEL], ['sql', SQL], ['sim', ['simba']], ['data', [...CHART, ...DATA]], ['python', ['py1', 'py2']], ['track', ['st1', 'ml1', 'ml2', 'ml3']], ['log', ['logset', 'log1', 'log2']], ['fix', ['map1', 'map2', 'biz1', 'fix2']], ['train', ['guide1']]],
  ai: [['explain'], ['act', ['vol2']], ['python', ['py1', 'py2', 'git1']], ['sql', SQL], ['track', ['ml1', 'ml2', 'nlp1', 'nlp2', 'nlp3']], ['log', ['logset', 'log1', 'log2']], ['fix', ['map1', 'map2', 'biz1', 'fix2']], ['train', ['guide1']]],
  cyb: [['explain'], ['act', ['vol1']], ['python', ['py1', 'py2']], ['sim', ['simcba']], ['track', ['sec1', 'lin1', 'lab1', 'lab2', 'lab3']], ['log', ['logset', 'log1', 'log2']], ['fix', ['map1', 'map2', 'biz1', 'fix2']], ['train', ['guide1']]],
  gen: [['explain'], ['act', ['vol2']], ['excel', EXCEL], ['sql', SQL], ['data', [...CHART, ...DATA]], ['track'], ['log', ['logset', 'log1', 'log2']], ['fix', ['map1', 'map2', 'biz1', 'fix2']], ['train', ['guide1']]],
};
const pname = (k) => (k === 'act' && !['fta', 'cyb'].includes(planKind()) ? ['Volunteer: teach older people to use a phone', '当几次志愿者，教老人用手机'] : PNAME[k]);
function prepS() { const p = A.prep = obj(A.prep); p.done = obj(p.done); p.did = obj(p.did); return p; }   // done: whole items; did: single tasks; pace: hours a week
// The reader's own course page, if a link brought its address along (kept in this browser only): the hours its lessons take for each group.
// The page opens the next lesson of a group at #go-<group>. The steps for learning alone are then folded away.
const LESSONS = {aml: 57, recon: 31, credit: 24};
const courseUrl = () => (planKind() === 'fta' ? logUrl(planState().n.course) : '');
function prepList() {
  const course = courseUrl(), kind = planKind(), by = new Map(planTasks().map((t) => [t.id, t])), work = hasWork(), fact = pickCourses().find((x) => factOf(x) && factOf(x).line) || pickCourses()[0];
  const ids = (k, xs) => (k === 'explain' ? [...(fact ? [uniId(fact)] : []), ...(planState().own === 'site' ? ['case1', 'case4', 'case8'] : [])] : k === 'track' && !xs ? [...by.keys()].filter((x) => x.startsWith('pj:')).slice(0, 1) : xs || []);
  const task = (id) => by.get(id) || (id.startsWith('uni:') ? uniTask(id) : TASKS[id] ? {id, ...TASKS[id], r: Array.isArray(TASKS[id].r) ? TASKS[id].r : []} : null);
  return PGROUPS[kind].filter(([k]) => work || !['log', 'fix', 'train'].includes(k)).map(([k, xs]) => { const own = ids(k, xs).map(task).filter(Boolean), l = course && own.length && LESSONS[k], ts = l ? [{id: `les-${k}`, h: l, t: [`Lessons: ${pname(k)[0]}`, `上课：${pname(k)[1]}`]}] : own; return {k, ts, alone: l ? own : null, h: ts.reduce((a, t) => a + t.h, 0)}; }).filter((g) => g.ts.length);
}
const prepHave = () => new Set(prepList().map((g) => g.k));
// how much time there is
const PACES = [[2.5, 'Two or three hours a week', '每周两三个小时'], [7, 'An hour a day', '每天一小时'], [17, 'Two or three hours a day', '每天两三个小时']];
const paceH = () => (PACES.some(([h]) => h === prepS().pace) ? prepS().pace : PACES[0][0]);
const leftH = (g) => g.ts.reduce((a, t) => a + (prepS().did[t.id] ? 0 : t.h), 0);
/** When each one can start and when it would be done at the reader's pace, one after the other */
function prepTimes(list) {
  const done = prepS().done; let free = +NOW;
  return list.map((g) => { const ds = g.ts.map(taskFrom).filter(Boolean), from = ds.length ? new Date(Math.min(...ds.map(Number))) : null, at = Math.max(+NOW, from ? +from : 0); if (done[g.k]) return {...g, done: done[g.k]}; if (from && from > NOW) return {...g, from}; const end = Math.max(free, at) + leftH(g) / paceH() * 7 * 864e5; free = end; return {...g, end: new Date(end)}; });
}
const hrs = (h) => L(`about ${Math.round(h)} hours`, `约 ${Math.round(h)} 小时`);
/** The tasks of the next weeks at that pace, in order. One that needs the job or the course to have started waits for it */
function prepWeeks(n = 4) {
  const p = prepS(), day = (i) => new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i);
  const todo = prepList().filter((g) => !p.done[g.k]).flatMap((g) => g.ts.filter((t) => !p.did[t.id]).map((t) => ({t, left: t.h, from: taskFrom(t)})));
  return Array.from({length: n}, (_, i) => {
    const from = day(i * 7), to = day(i * 7 + 6), row = []; let h = paceH();
    for (const x of todo) { if (h < 0.5) break; if (x.left < 0.25 || (x.from && x.from > to)) continue; const u = Math.min(h, x.left); row.push({t: x.t, h: u, again: x.left < x.t.h}); x.left -= u; h -= u; }
    return {from, to, row};
  }).filter((w) => w.row.length);
}
function prepPace() {
  // weeks that hold one and the same thing are one row
  const weeks = []; for (const w of prepWeeks()) { const p = weeks[weeks.length - 1]; if (p && p.row.length === 1 && w.row.length === 1 && p.row[0].t === w.row[0].t && p.row[0].h === w.row[0].h) { p.to = w.to; p.n++; } else weeks.push({...w, n: 1}); }
  const v = paceH(), md = (d) => (ZH() ? `${d.getMonth() + 1}月${d.getDate()}日` : `${d.getDate()} ${MON[d.getMonth() + 1]}`), hr = (h) => { const r = Math.max(0.5, Math.round(h * 2) / 2); return L(`${r} h`, `${r} 小时`); };
  return `<div class="qrow"><span class="small mute">${L('Time', '时间')}</span><div class="qcs">${PACES.map(([h, en, zh]) => `<button type="button" class="qc${h === v ? ' on' : ''}" data-cv="pace" data-v="${h}" aria-pressed="${h === v}">${L(en, zh)}</button>`).join('')}</div></div>
    ${weeks.length ? `<h3>${L('The next four weeks', '接下来四周做什么')}</h3><ol class="wk">${weeks.map((w) => `<li><b>${md(w.from)}–${md(w.to)}</b><ul>${w.row.map((x) => `<li>${esc(PL(x.t.t))} <span class="small mute">${w.n > 1 ? L(`${hr(x.h)} a week`, `每周 ${hr(x.h)}`) : hr(x.h)}${x.again && w.n < 2 ? L(', continued', '，接着做') : ''}</span></li>`).join('')}</ul></li>`).join('')}</ol><h3>${L('Everything, one by one', '全部，一件一件来')}</h3>` : ''}`;
}
function secPrep() {
  const list = prepTimes(prepList()), lines = cvLines(), url = logUrl(planState().n.logUrl), course = courseUrl();
  const task = (t) => `<div class="tkx"><h4>${esc(PL(t.t))} <span class="small mute">${esc(t.per ? PL(t.per) : hrs(t.h))}</span></h4><ol>${t.s.map((x) => `<li>${esc(PL(x))}</li>`).join('')}</ol>
    ${t.copy === 'log' ? `<div class="acts"><button type="button" class="btn sm" data-cv="logcols">${L('Copy the columns', '复制这几列')}</button>${url ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">${L('Open my log', '打开我的记录表')}</a>` : ''}</div>` : ''}
    ${(t.r || []).length ? `<p class="small"><b>${L('Go to: ', '去这里：')}</b>${t.r.map(([en, zh, u]) => `<a href="${esc(Array.isArray(u) ? u[ZH() ? 1 : 0] : u)}" target="_blank" rel="noopener">${esc(L(en, zh))}</a>`).join(' · ')}</p>` : ''}
    <p class="small"><b>${L('Done when you have: ', '做完手上有：')}</b>${esc(PL(t.o))}</p>
    <label class="tk small"><input type="checkbox" data-did="${esc(t.id)}" ${prepS().did[t.id] ? 'checked' : ''}><span>${L('Done', '这件做完了')}</span></label>
    ${(t.q || []).map((x) => `<details class="small"><summary>${L('They will ask: ', '面试会问：')}${esc(PL([x[0], x[1]]))}</summary><p>${esc(PL([x[2], x[3]]))}</p></details>`).join('')}</div>`;
  return `<p>${L('Each one makes a purple part of the CV true. From top to bottom. Say how much time you have and the dates follow.', '每做完一件，简历上就有一处从紫色变黑。从上往下做。点一下你有多少时间，日期就跟着变。')}${course ? L(' Pass the last lesson of a project, open the CV from the course page, and its part turns black by itself.', '一个项目的最后一课考过了，从训练页点“简历”过来，那一处自己就变黑。') : ''}</p>
    ${prepPace()}
    <ol class="steps2">${list.map((g) => { const ls = lines.filter((x) => x.todo.includes(g.k) && (x.ent || !x.of || !['sim', 'proj', 'act'].includes(x.sec))).slice(0, 3); return `<li class="${g.done ? 'dn' : ''}"><details ${ui.open === g.k ? 'open' : ''} data-group="${g.k}"><summary><b>${esc(L(...pname(g.k)))}</b> <span class="small mute">${g.done ? L('ready', '准备好了') : `${hrs(g.h)} · ${g.from ? L(`from ${ym(g.from)}`, `${ym(g.from)}开始`) : L(`done by ${ym(g.end)}`, `${ym(g.end)}能做完`)}`}</span></summary>
      ${ls.length ? `<p class="small"><b>${L('Makes this true: ', '对应简历上的：')}</b><span class="pp">${ls.map((x) => esc(x.lead || x.head || x.text)).join(L('; ', '；'))}</span></p>` : ''}
      ${g.alone ? `<p class="acts"><a class="btn pri" href="${esc(course)}#go-${g.k}" target="_blank" rel="noopener">${L('Open the lessons', '去上课')}</a></p><details class="dr"><summary>${L('Or learn it alone, step by step', '不上课，自己练的步骤')}</summary>${g.alone.map(task).join('')}</details>` : g.ts.map(task).join('')}<div class="acts"><button type="button" class="btn ${g.done || g.alone ? '' : 'pri'}" data-cv="ready" data-k="${g.k}">${g.done ? L('Not ready after all', '其实还没好') : L('Ready: turn it black', '准备好了，变黑')}</button></div></details></li>`; }).join('')}</ol>`;
}

// ---- application documents, matched to what is known about the reader ----
/** Statements and letters are drafted from the finished CV, so that they say the same: a line taken off the CV is not in them, and a real number typed on the CV is. Nothing is saved by this. */
function drafted(fn) {
  const real = A, have = prepHave(), c = cvS(), ls = cvLines().filter((x) => !c.off.includes(x.id) && !c.off.includes(x.of)), on = new Set(ls.map((x) => x.id)), prog = isMitb() ? 'track:' + planKind() : PT.proj.find((x) => PROJ_CV[x]);
  // a number counts once it is no longer an example in brackets
  const num = (id) => { const x = ls.find((y) => y.id === id), t = x ? c.ed[id] ?? x.text : '', m = /(\[)?(\d[\d,.]*)/.exec(t); return m && !m[1] ? m[2] : ''; };
  A = {...real, tools: [...new Set([...tools(), ...(have.has('excel') || have.has('recon') ? ['Excel'] : []), ...(have.has('sql') || have.has('aml') ? ['SQL'] : []), ...(have.has('python') || have.has('aml') ? ['Python'] : [])])],
    proj: [...new Set([...arr('proj'), ...((on.has('pa') || on.has('pt')) && prog ? [prog] : []), ...(on.has('pd') ? ['data'] : [])])],
    win: [...new Set([...arr('win'), ...(on.has('e3') ? ['fix'] : []), ...(on.has('e4') ? ['train'] : [])])], ...(on.has('e3') && !one('fixWhat') ? {fixWhat: 'steps', fixMin: num('e3')} : {}), vol: one('vol') || num('e1'),
    onCv: [...on], pend: ls.filter((x) => x.todo.length).map((x) => x.id)};
  try { return fn(); } finally { A = real; }
}
function secDocs() {
  const t0 = targetIntake().d, w = windowFor(t0), smu = PR.uni === 'SMU', list = SD ? ['form', ...SD.docs] : ['form', 'cv', 'trans', 'passport', 'ref2', 'ps'];
  if (!list.includes('eng')) list.push('eng');
  if (((smu && !(SD && SD.test && SD.test.none) && PR.test !== 'none') || PR.test === 'req') && !list.includes('test')) list.push('test');
  const enMed = P.engmed || AU.test(P.school || ''), ess = SD ? SD.essays : null, lim = ess && ess[0] && ess[0].w ? ess[0].w : '500–600', nums = (lim.match(/\d+/g) || ['500', '600']).map(Number);
  const box = (id, title, sub, paras) => `<details class="dr"><summary>${title}</summary>${sub ? `<p class="small mute">${esc(sub)}</p>` : ''}<div class="essay" id="${id}">${paras.map((x) => `<p>${esc(x).replace(/\u0001/g, '<span class="pp">').replace(/\u0002/g, '</span>')}</p>`).join('')}</div><button type="button" class="btn sm" data-copyout="${id}">${L('Copy', '复制')}</button></details>`;
  const D1 = drafted(() => ({p1: genPS1(nums[0], nums[1] || nums[0] + 100), p2: genPS2(nums[0], nums[1] || nums[0] + 100), l1: letterWork(), l2: one('ref2') === 'lect' ? letterLect() : letterMgr()}));
  const topic = Q.ps2.find((x) => x[0] === (one('ps2') || ps2Default())), noPs = SD && SD.noEssay && !(ess && ess.length), two = !ess || ess.length >= 2;
  const row = {
    form: [DOCS.form[0], DOCS.form[1], L(`Open from ${ymd(w.open)} to ${ymd(w.close)}${w.approx ? ' (roughly)' : ''}.${smu ? ' S$100. Places are given out as applications come in: hand in during the first weeks.' : ''}`, `${ymd(w.open)}到 ${ymd(w.close)}${w.approx ? '（大约）' : ''}。${smu ? '申请费 100 新币。名额边审边发，头几周就交。' : ''}`)],
    cv: ['CV', '简历', L('The one above, in the version "Applying to the programme".', '就是上面这份，用"申请学校"那一版。')],
    trans: [DOCS.trans[0], DOCS.trans[1], L(DOCS.trans[2], DOCS.trans[3])], degree: [DOCS.degree[0], DOCS.degree[1], L(DOCS.degree[2], DOCS.degree[3])], photo: [DOCS.photo[0], DOCS.photo[1], L(DOCS.photo[2], DOCS.photo[3])],
    passport: [DOCS.passport[0], DOCS.passport[1], L(`It has to be valid beyond ${ym(addM(t0, 18))}.`, `有效期要到 ${ym(addM(t0, 18))}以后。`)],
    ps: [two ? 'Two personal statements' : 'Personal statement', two ? '两篇个人陈述' : '个人陈述', L('Drafts written from the CV: change the CV and they change too. Purple is not true yet, so wait until it is.', '照简历写好的草稿，简历一改，这里跟着变。紫色的还没发生，做到了再交。'),
      noPs ? `<p class="small">${esc(T2(SD.noEssay))}</p>` : box('ps1out', L('Statement 1: your goals and why this programme', '第一篇：你的目标，为什么读这个项目'), ess && ess[0] ? L(ess[0].en, ess[0].zh) : '', D1.p1) + (two ? box('ps2out', L(`Statement 2: ${topic[1].toLowerCase()}`, `第二篇：${topic[2]}`), ess && ess[1] ? L(ess[1].en, ess[1].zh) : '', D1.p2) : '')],
    ref2: [DOCS.ref2[0], DOCS.ref2[1], L(`Your supervisor and one manager above. You give their names and emails${smu ? '; SMU emails each of them a form' : ''}. Ask them ${smu ? 'by ' + ym(addM(w.open, -2)) : 'two months before'}.`, `直接主管，加一位更高一级的经理。你填名字和邮箱${smu ? '，SMU 会发表格给他们' : ''}。${smu ? ym(addM(w.open, -2)) : '提前两个月'}联系好。`),
      box('ref1l', L('Sample letter 1, to help your supervisor remember', '样信一：帮主管回忆你的表现'), L('They have to rewrite it in their own words.', '他们要改成自己的话再填。'), D1.l1) + box('ref2l', L('Sample letter 2', '样信二'), '', D1.l2)],
    eng: ['Proof of English', '英语证明', enMed ? L('Your degree was taught in English: ask your university for a letter that says so. Then IELTS is not needed.', '你本科是英文授课：请学校开一封证明信，就不用交雅思。') : L(DOCS.eng[2], DOCS.eng[3])],
    test: ['Admission test', '入学考试', SD && SD.test && (SD.test.en || SD.test.zh) ? L(SD.test.en, SD.test.zh) : L('GMAT or GRE as the programme asks.', '按项目要求考 GMAT 或 GRE。'), smu && !(SD && SD.test && SD.test.none) ? `<p class="small"><a href="test.html">${L('Practise for the SMU test: full mock exams, free', '练 SMU 内测：整套模拟题，免费')}</a></p>` : ''],
  };
  const agent = `<div class="box"><h3 style="margin-top:0">${L('If an agent hands it in for you: check these first', '中介替你交之前，先核对这几样')}</h3><ol>
      <li>${L('Every job, internship and number on the CV is real. If a school finds false papers it cancels the place, and can take back the degree later.', '简历上每一份工作、每一段实习、每一个数字都是真的。学校查到假材料会取消录取，毕业了也能收回学位。')}</li>
      <li>${L('Your marks and English scores are the ones on the certificates.', '成绩和英语分数，和证书上的一模一样。')}</li>
      <li>${L('The referees fill in the form themselves, from their own email address, not from one the agent made.', '推荐表由推荐人自己填，用的是他们自己的邮箱，不是中介建的。')}</li>
      <li>${L('The application account runs on your own email address, and you know the password.', '申请账号用你自己的邮箱注册，密码在你手里。')}</li>
      <li>${L('You have a copy of everything, before and after it is handed in.', '交之前、交之后，全部材料你都有一份。')}</li></ol>
    <p class="small mute">${L('Sources: ', '来源：')}<a href="https://masters.nus.edu.sg/advisory" target="_blank" rel="noopener">${L('NUS: there is no guaranteed way in, and a degree can be revoked', 'NUS：没有“保证录取”这条路，学位可以收回')}</a> · <a href="https://www.ntu.edu.sg/admissions/graduate/gfreshmenguide/incoming-graduate-student-guide/condition-of-offer" target="_blank" rel="noopener">${L('NTU: an offer can be taken back', 'NTU：录取可以取消')}</a></p></div>`;
  return `${agent}<p>${SD && SD.src ? esc(L(`The list SMU admissions sent in December 2026.`, `SMU 招生处 2026 年 12 月给的清单。`)) : SD ? esc(L(`From SMU's official page (checked ${CHECKED[0]}).`, `来自 SMU 官网（${CHECKED[1]}核对）。`)) : L('The usual set in Singapore; check the official page for extras.', '新加坡硕士申请的常见材料，额外要求以官网为准。')}${SD && SD.mail ? ` ${L('Questions:', '有问题写信：')} <a href="mailto:${esc(SD.mail)}">${esc(SD.mail)}</a>` : ''}</p>${WT && WT.hash ? watchNote() : ''}
    <ul class="docs">${list.filter((k) => row[k]).map((k) => `<li>${tick('doc-' + k, `<b>${esc(L(row[k][0], row[k][1]))}</b>`)}<p class="small mute">${esc(row[k][2])}</p>${row[k][3] ? `<div class="sub">${row[k][3]}</div>` : ''}</li>`).join('')}</ul>`;
}

// ---- after you get in ----
function secAfter() {
  const d = targetIntake().d, kind = planKind(), av = isAv(), tk = trackFor();
  const mo = (x) => (ZH() ? `${x.getFullYear()}年${x.getMonth() + 1}月` : `${MON[x.getMonth() + 1]} ${x.getFullYear()}`), span = (x, y) => (x.getFullYear() === y.getFullYear() ? (ZH() ? `${x.getFullYear()}年${x.getMonth() + 1}–${y.getMonth() + 1}月` : `${MON[x.getMonth() + 1]}–${MON[y.getMonth() + 1]} ${x.getFullYear()}`) : `${mo(x)}${L(' to ', '到')}${mo(y)}`);
  const kinds = (INTERN[kind] || []).map((x) => `<li><b>${esc(L(x.en, x.zh))}</b>${x.rank[0] === 'First choice' ? ` <span class="tag t-main">${L('first', '先投')}</span>` : ''}<br><span class="small mute">${L('They ask for ', '要：')}${esc(PL(x.ask))}${L('.', '。')} ${esc(PL(typeof x.you === 'function' ? x.you(av, majorKind() === 'biz') : x.you))}</span>${linkRow(siteLinks(x.q[0]))}</li>`).join('');
  const titles = tk ? tk.q.slice(0, 3) : (SEARCH_BY_TYPE[PTK] || []).slice(0, 3), big = EMPL.employerLinks(tk ? tk.kw : 'analyst'), y = d.getFullYear(), aug = d.getMonth() === 7;
  // when to apply: the half-year internship that MITB asks for, small firms, and the banks' summer programmes
  const [half, summer] = aug ? [[D(y, 9), D(y + 1, 2)], [D(y, 6), D(y, 9)]] : [[D(y, 5), D(y, 10)], [D(y, 6), D(y, 9)]], [main] = lenPlan(d).runs;
  return `<h3 id="interns">${L('1. Find an internship', '1. 找实习')}</h3><ul>
      <li><b>${esc(span(...half))}</b>${L(`: the main round. Six months at a bank or a small firm, ${span(...main)}: that is what MITB asks for.`, `：主攻这一批。银行和中小公司的半年实习，${span(...main)}做，正好是 MITB 要的 6 个月。`)}</li>
      <li><b>${esc(span(...summer))}</b>${L(': the summer programmes of the big banks, 10 to 12 weeks, a year ahead. Ask SMU first whether one counts.', '：大银行的暑期项目，提前一年招，只做 10–12 周。先问学校算不算学分。')}</li>
      <li>${L('Small firms and branches of foreign banks post one or two months before the start. Look every week.', '中小公司和外国银行分行，开始前一两个月才登广告，每周看一次。')}</li>
      <li>${L('Where: the school\'s career portal first, then the banks\' own sites, LinkedIn and JobStreet. About five tailored applications a week.', '去哪投：先用学校的就业平台，再到银行官网、LinkedIn、JobStreet。每周认真投 5 份。')}</li></ul>
    ${isMitb() ? bankLine() : ''}${adsBox()}${kinds ? `<h4>${L('Which kinds', '投哪几种')}</h4><ul class="kd">${kinds}</ul>` : ''}
    <h3>${L('2. From internship to job', '2. 从实习到留下来')}</h3><ul>
      <li>${L('Pick the company where interns were kept before and that has obtained Employment Passes for foreigners. Ask both in the interview.', '选以前留过实习生、给外国人办过 EP 的公司。面试时两句都直接问。')}</li>
      <li>${L('In month 4 of the internship, ask whether they can take you on.', '实习第 4 个月就问：能不能留下。')}</li>
      <li>${L('Keep applying elsewhere until you have it in writing.', '拿到书面录用之前，别处继续投。')}</li></ul>
    ${titles.length || big.length ? `<details class="dr"><summary>${L('Full-time jobs open today', '今天在招的正职')}</summary>${titles.map((q) => `<div class="fr"><b>${esc(q)}</b>${linkRow(siteLinks(q))}</div>`).join('')}${big.length ? `<p class="small mute" style="margin-top:10px">${L('Banks\' own sites:', '银行自己的招聘网站：')}</p>${linkRow(big.map(([en, zh, u]) => [L(en, zh), u]))}` : ''}</details>` : ''}
    <h3 id="passes">${L('3. Which pass', '3. 用哪种准证')}</h3>${passGuide()}`;
}

// ---- one year or one and a half (MITB): SMU's own study plans, read on 27 December 2026 ----
/** When the internships and the end of the programme fall. runs: the last internship first */
function lenPlan(d) {
  const y = d.getFullYear(), aug = d.getMonth() === 7;
  if (!isMitb()) return {runs: [internWindows(d)[0].run], end: addM(d, 11)};
  return {runs: aug ? [[D(y + 1, 5), D(y + 1, 11)], [D(y, 12), D(y + 1, 4)]] : [[D(y + 1, 1), D(y + 1, 6)], [D(y, 7), D(y, 11)]], end12: aug ? D(y + 1, 8) : D(y, 12), end: aug ? D(y + 1, 12) : D(y + 1, 6), end5: aug ? D(y + 2, 4) : D(y + 1, 8)};
}
const LEN = {url: 'https://masters.smu.edu.sg/programme/master-of-it-in-business', fee: '56,680', extra: '2,725'};
function secLen() {
  const d = targetIntake().d, y = d.getFullYear(), aug = d.getMonth() === 7, a = (u, tx) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(tx)}</a>`;
  const {end12, end: end16, end5, runs: [co2, co1]} = lenPlan(d);
  const sp = ([p, q]) => (p.getFullYear() === q.getFullYear() ? (ZH() ? `${p.getFullYear()}年${p.getMonth() + 1}–${q.getMonth() + 1}月` : `${MON[p.getMonth() + 1]}–${MON[q.getMonth() + 1]} ${p.getFullYear()}`) : `${ym(p)}${L(' to ', '到')}${ym(q)}`);
  const rows = [
    [L('Classes', '上课'), L('3 terms, 4 courses each', '3 个学期，每学期 4 门'), L('4 terms: 4, 3, 3, then 2 courses', '4 个学期：4、3、3、2 门')],
    [L('Internship', '实习'), L('One, six months. It has to fit in beside four courses a term.', '一段，6 个月。要和每学期 4 门课挤在一起。'), aug ? L('One, six months, May to November: beside 3 and then 2 courses, and right before you graduate.', '一段，6 个月，排在 5–11 月：那两个学期只有 3 门和 2 门课，做完就毕业。') : L('One, six months, January to June: beside 2 courses, and right before you graduate.', '一段，6 个月，排在 1–6 月：那时只剩 2 门课，做完就毕业。')],
    [L('Tuition', '学费'), `S$${LEN.fee}`, L(`The same. Only from the 6th term on there is an extra S$${LEN.extra} a term.`, `一样。读到第 6 个学期起，每学期才加收 S$${LEN.extra}。`)],
    [L('Living costs', '生活费'), L('Four months less', '少 4 个月'), L('Four months more', '多 4 个月')], [L('Finished', '读完'), ym(end12), ym(end16)]];
  const mail = `Dear MITB team,\n\nI plan to join the ${trackFor().en} track full-time in ${MONTHS_LONG[d.getMonth() + 1]} ${y} and would like to complete the programme in 16 months. Could you please advise on three points?\n\n1. May a full-time student do two internships at two different companies, about six months each?\n2. If only one of them carries credit, can the university support the second one, so that I may do it full-time on a Student's Pass?\n3. What is the latest date on which an internship can start if I finish my courses in ${MONTHS_LONG[end16.getMonth() + 1]} ${end16.getFullYear()}?\n\nThank you very much.\n${enOnly(A.name) || '[Your name]'}`;
  return `<p><b>${L('Take the one and a half years.', '选一年半。')}</b> ${L('Same tuition, fewer courses at a time, and the full-time internship can sit right before you graduate, which is when a company can keep you.', '学费一样，每学期课少，全职实习可以排在毕业前，做完公司正好能把你留下。')}</p>
    <div class="scroll"><table class="ptab fit"><thead><tr><th></th><th>${L('One year (12 months)', '一年（12 个月）')}</th><th>${L('One and a half (16 months)', '一年半（16 个月）')}</th></tr></thead><tbody>${rows.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td class="me">${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>
    <h3>${L('Two companies, a year of internships?', '能不能实习一年，换两家公司？')}</h3><ul>
      <li>${L('SMU\'s page plans one internship: six months, two of the 15 credits. Whether a second full-time one is allowed is not written there. You have to ask.', 'SMU 官网排的是一段：6 个月，占 15 个学分里的 2 个。第二段全职行不行，官网没写，要问。')}</li>
      <li>${L('On a Student\'s Pass you can work without a work pass only in vacations, for up to 16 hours a week in term, or in an internship the university runs and that counts towards the degree. A second full-time internship without the university behind it is not allowed.', '拿学生准证，只有三种情况不用办工作准证：放假时、上课期间每周 16 小时以内、学校安排并且算学分的实习。所以第二段全职，学校不认就不能做。')}</li></ul>
    <p><b>${L('Two companies without asking for anything special:', '不用特批也能做两家的办法：')}</b></p><ol>
      <li>${L(`First company, ${sp(co1)}: full-time in the break, up to 16 hours a week once classes start.`, `第一家，${sp(co1)}：放假时全职，开课后每周 16 小时以内。`)}</li>
      <li>${L(`Second company, ${sp(co2)}: six months full-time, for credit. Choose the one you want to stay with.`, `第二家，${sp(co2)}：全职 6 个月，算学分。选你想留下的那家。`)}</li>
      <li>${L(`Finish in ${ym(end16)} and let them apply for your Employment Pass.`, `${ym(end16)}读完，由这家公司给你办 EP。`)}</li></ol>
    <p class="small mute">${L(`If SMU agrees to two full-time internships, there is time for both: you can study until ${ym(end5)} without an extra fee.`, `要是学校同意两段都全职，时间也够：读到 ${ym(end5)}都不加钱。`)}</p>
    <details class="dr"><summary>${L('Email to ask SMU, ready to send', '问 SMU 的邮件，写好了')}</summary><p class="small">${L('To:', '发到：')} <a href="mailto:mitb@smu.edu.sg">mitb@smu.edu.sg</a></p><div class="essay mail" id="lenmail">${esc(mail)}</div><button type="button" class="btn sm" data-copyout="lenmail">${L('Copy', '复制')}</button></details>
    <p class="small mute">${L('Sources', '来源')}: ${a(LEN.url, L('SMU, MITB programme calendar and fees', 'SMU：MITB 学期安排和费用'))} · ${a(SRC_PASS.momStu, L('MOM, foreign students working', 'MOM：外国学生工作规定'))}${L(', read on 27 December 2026', '，2026-12-27 看的')}</p>`;
}
