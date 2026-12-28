// ---------- application prep: one programme, from where you stand to the first job ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = (n) => (n == null || !isFinite(n)) ? '—' : Math.round(n).toLocaleString('en-US');
let LANG = 'en';
try { LANG = localStorage.getItem('sg-lang') || 'en'; } catch (e) { LANG = 'en'; }
const ZH = () => LANG === 'zh';
const L = (en, zh) => (ZH() ? zh : en);
const T2 = (pair) => (pair ? (ZH() ? pair[1] : pair[0]) : '');
const PKEY = 'sg-report-profile', CKEY = 'sg-report-ctx', TKEY = 'sg-prep-ticks', CVKEY = 'sg-cv', EKEY = 'sg-essay', CVSKEY = 'sg-cvs', CVCKEY = 'sg-cv-contact', E2KEY = 'sg-essay2';
const MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = {jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12};
const CH = {safe: ['t-main', 'Likely', '稳'], good: ['t-ok', 'Good chance', '有机会'], reach: ['t-amb', 'Reach', '冲刺'], hard: ['t-warn', 'Very hard', '很难']};
const STY = {hi: ['t-main', 'High', '高'], mid: ['t-ok', 'Medium', '中'], lo: ['t-amb', 'Low', '低']};

let S = null, P = {}, CTX = null, PR = null, PT = null, PTK = 'other', IND = IND_DEFAULT, SD = null, TICKS = {}, CV = null, ES = {}, ES2 = {}, CVS = {}, CVC = {}, WATCH = null, WT = null;
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
function saveProfile() { const cur = load(PKEY, {}); save(PKEY, {...cur, job: P.job || '', wstart: P.wstart || cur.wstart || '', intake: P.intake || '', plan: P.plan || cur.plan || '', courses: P.courses || [], courseSel: P.courseSel || {}}); }

// ---------- dates ----------
const D = (y, m, d = 1) => new Date(y, m - 1, d);
const addM = (dt, n) => new Date(dt.getFullYear(), dt.getMonth() + n, Math.min(dt.getDate(), 28));
const ym = (dt) => (ZH() ? `${dt.getFullYear()}年${dt.getMonth() + 1}月` : `${MON[dt.getMonth() + 1]} ${dt.getFullYear()}`);
const ymd = (dt) => (ZH() ? `${dt.getFullYear()}年${dt.getMonth() + 1}月${dt.getDate()}日` : `${dt.getDate()} ${MON[dt.getMonth() + 1]} ${dt.getFullYear()}`);
const NOW = new Date();
function intakeMonths() {
  if (SD) return [...new Set(SD.win.map((w) => w.m))].sort((a, b) => a - b);
  const s = String(PR.intake || 'Aug').toLowerCase(), out = [];
  for (const [k, v] of Object.entries(MONTH)) if (s.includes(k)) out.push(v);
  return out.length ? out : [8];
}
function readyDate() {
  const w = /^\d{4}-\d{2}$/.test(P.wstart || '') ? D(+P.wstart.slice(0, 4), +P.wstart.slice(5)) : D(NOW.getFullYear(), NOW.getMonth() + 1);
  return addM(w, Math.round((+P.wyears || 0) * 12));
}
function intakeOptions() {
  const ms = intakeMonths(), out = [];
  for (let y = NOW.getFullYear(); y <= NOW.getFullYear() + 9; y++) for (const m of ms) { const d = D(y, m); if (d > addM(NOW, 3)) out.push(d); }
  return out;
}
function targetIntake() {
  const opts = intakeOptions();
  if (/^\d{4}-\d{2}$/.test(P.intake || '')) { const d = D(+P.intake.slice(0, 4), +P.intake.slice(5)); const hit = opts.find((o) => +o === +d); if (hit) return {d: hit, auto: false}; }
  const r = readyDate();
  return {d: opts.find((o) => o >= r) || opts[0], auto: true};
}
// application window for an intake: SMU from our table; others from the programme's listed dates, moved to the right year
function windowFor(intake) {
  const y = intake.getFullYear(), m = intake.getMonth() + 1;
  if (SD) {
    const w = SD.win.find((x) => x.m === m) || SD.win[0];
    return {open: D(y + w.o[2], w.o[0], w.o[1]), close: D(y + w.c[2], w.c[0], w.c[1]), approx: !!w.approx && w.src !== 'watch', rounds: (w.rounds || []).map((r) => D(y + r[2], r[0], r[1])), src: w.src || 'smu'};
  }
  const ms = intakeMonths(), txt = String(PR.apply || '');
  const rgx = /(\d{1,2})\/(\d{1,2})\/(\d{4})\s*-\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/g;
  let mm;
  while ((mm = rgx.exec(txt))) {
    const st = D(+mm[3], +mm[2], +mm[1]), en = D(+mm[6], +mm[5], +mm[4]);
    let served = null;
    for (let yy = en.getFullYear(); yy <= en.getFullYear() + 1 && !served; yy++) for (const im of ms) { const c = D(yy, im); if (c > en && (!served || c < served)) served = c; }
    if (served && served.getMonth() + 1 === m) { const sh = y - served.getFullYear(); return {open: D(st.getFullYear() + sh, st.getMonth() + 1, st.getDate()), close: D(en.getFullYear() + sh, en.getMonth() + 1, en.getDate()), src: 'listed'}; }
  }
  const cm = /closes\s+(?:in\s+)?(?:(\d{1,2})\s+)?([A-Za-z]{3})/i.exec(txt);
  if (cm && MONTH[cm[2].toLowerCase()]) { const mo = MONTH[cm[2].toLowerCase()], close = D(mo < m ? y : y - 1, mo, +cm[1] || 28); return {open: addM(close, -8), close, approx: true, src: 'text'}; }
  return {open: addM(intake, -11), close: addM(intake, -4), approx: true, src: 'guess'};
}

// ---------- the profile, read in plain terms ----------
const AU = /curtin|monash|unsw|new south wales|melbourne|sydney|queensland|\buwa\b|western australia|rmit|james cook|\bjcu\b|deakin|macquarie|adelaide|griffith|swinburne|newcastle|wollongong|murdoch|edith cowan|la trobe|flinders|tasmania|canberra|\banu\b/i;
function gradeLine() {
  const sc = String(P.score || '').trim();
  if (!sc) return '';
  const v = parseFloat(sc);
  if (/curtin/i.test(P.school || '') && v > 0 && v <= 100) return {txt: `CWA ${sc}/100`, term: 'CWA'};
  if (P.scale === 'wam' || /wam/i.test(sc) || (AU.test(P.school || '') && v > 40 && v <= 100)) return {txt: `WAM ${sc}/100`, term: 'WAM'};
  if (P.scale === 'gpa4' && v <= 4) return {txt: `GPA ${sc}/4.0`, term: 'GPA'};
  if (P.scale === 'gpa5' && v <= 5) return {txt: `GPA ${sc}/5.0`, term: 'GPA'};
  return {txt: sc};
}
// ---------- the courses on your transcript ----------
// paste from a transcript: lines with a course code (e.g. "FNCE2000 Introduction to Finance Principles 25.0 9 93") or "Course title 85"
const NOT_COURSE = /\b(university|bachelor|master of|award|conferred|registrar|weighted average|good standing|total credits|page \d|end of|this pdf|grading system|student number|date of issue)\b/i;
function parseCourses(text) {
  const rows = String(text || '').split(/\n+/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const coded = rows.some((x) => /\b[A-Z]{2,5}\s?\d{3,5}[A-Z]?\b/.test(x));
  const out = [];
  let lastCoded = false;
  for (const line of rows) {
    if (NOT_COURSE.test(line)) { lastCoded = false; continue; }
    const cm = /\b([A-Z]{2,5})\s?(\d{3,5}[A-Z]?)\b/.exec(line);
    let rest = cm ? line.slice(cm.index + cm[0].length) : line;
    const ints = [...rest.matchAll(/(?<![\d.])(\d{1,3})(?![\d.])/g)].map((m) => +m[1]).filter((n) => n <= 100);
    const title = rest.replace(/(?<![A-Za-z])\d+(?:\.\d+)?(?![A-Za-z])/g, ' ').replace(/\s+/g, ' ').replace(/^[-–:·,;\s]+|[-–:·,;\s]+$/g, '').trim();
    if (!cm && coded) {   // a wrapped title from the line above
      if (lastCoded && out.length && !ints.length && /^[A-Za-z]/.test(title)) out[out.length - 1].title += ' ' + title;
      lastCoded = false;
      continue;
    }
    if (!/[A-Za-z]{3}/.test(title) || title.length < 4 || (!coded && !ints.length)) { lastCoded = false; continue; }
    const mark = ints.length ? ints[ints.length - 1] : null;
    out.push({code: cm ? cm[1] + cm[2] : '', title, mark: mark != null && (coded ? ints.length >= 1 : true) ? mark : null});
    lastCoded = !!cm;
  }
  const seen = new Set();
  return out.filter((c) => { const k = (c.code || c.title).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
}
const courseKey = (c) => (c.code || c.title);
const courseKind = (c) => COURSE_KINDS.find((k) => k.re.test(c.title)) || COURSE_KINDS[COURSE_KINDS.length - 1];
function courseScore(c) {
  const w = ((isMitb() && TRACK_KW[trackFor().k]) || COURSE_KW[PTK] || COURSE_KW.other).reduce((a, [re, x]) => (re.test(c.title) ? Math.max(a, x) : a), 0);
  return w * (c.mark != null ? (0.5 + c.mark / 200) * (c.mark < 65 ? 0.75 : 1) : 0.45);   // a weak mark is not worth pointing at
}
// which courses were picked by hand: kept per programme, and per track for MITB (the first track keeps the older choice)
const selKey = () => (isMitb() && trackFor().k !== 'dsa' ? `${PR.id}:${trackFor().k}` : PR.id);
function pickCourses() {
  const cs = P.courses || [];
  const sel = ((P.courseSel || {})[selKey()] || []).map((k) => cs.find((c) => courseKey(c) === k)).filter(Boolean);
  if (sel.length) return sel.slice(0, 2);
  const ranked = cs.map((c) => [courseScore(c), c]).filter(([x]) => x > 0).sort((a, b) => b[0] - a[0]).map(([, c]) => c);
  const out = [];
  for (const c of ranked) { if (out.length === 2) break; if (!out.length || courseKind(out[0]).k !== courseKind(c).k || ranked.length < 3) out.push(c); }
  for (const c of ranked) { if (out.length === 2) break; if (!out.includes(c)) out.push(c); }
  return out;
}
const degreeName = () => (/curtin/i.test(P.school || '') && /financ/i.test(P.major || '') ? 'Bachelor of Commerce (Finance)' : P.major ? `Bachelor's degree in ${P.major}` : "Bachelor's degree");
const workDates = () => (/^\d{4}-\d{2}$/.test(P.wstart || '') ? `${MON[+P.wstart.slice(5)]} ${P.wstart.slice(0, 4)} – Present` : '');
function workAtIntake(intake) {
  let y = (+P.exprel || 0) + (+P.expother || 0);
  const w = /^\d{4}-\d{2}$/.test(P.wstart || '') ? D(+P.wstart.slice(0, 4), +P.wstart.slice(5)) : D(NOW.getFullYear(), NOW.getMonth() + 1);
  const end = Math.min(+readyDate(), +intake);
  if (end > +w) y += (end - +w) / (365.25 * 864e5);
  return Math.round(y * 10) / 10;
}
const hasSkill = (name) => (P.skills || []).some((s) => s.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(s.toLowerCase()));
const majorKind = () => TRK.majorKindOf(P.major);

// ---------- ticks (progress) ----------
const tickId = (id) => `${PR.id}|${id}`;
const isTicked = (id) => !!TICKS[tickId(id)];
function tick(id, label, extraCls = '') {
  return `<label class="tk ${extraCls}"><input type="checkbox" data-tick="${esc(id)}" ${isTicked(id) ? 'checked' : ''}> <span>${label}</span></label>`;
}

// ---------- sections ----------
function secHead() {
  const c = CTX && CTX.progs && CTX.progs[PR.id];
  const tags = [];
  if (c && c.ch && CH[c.ch]) tags.push(`<span class="tag ${CH[c.ch][0]}">${L('Admission: ', '录取：')}${esc(L(CH[c.ch][1], CH[c.ch][2]))}</span>`);
  if (c && c.st && STY[c.st]) tags.push(`<span class="tag ${STY[c.st][0]}">${L('Stay in Singapore: ', '留新：')}${esc(L(STY[c.st][1], STY[c.st][2]))}</span>`);
  tags.push(`<span class="tag t-mute">${esc(L(PT.en, PT.zh))}</span>`);
  const meta = [PR.months ? `${PR.months} ${L('months', '个月')}` : '', PR.fee ? `${L('Tuition', '学费')} S$${fmt(PR.fee)}` : '', `${L('Intakes', '入学')} ${intakeMonths().map((m) => MON[m]).join('/')}`].filter(Boolean).join(' · ');
  const opts = ['SMU', 'NUS', 'NTU', 'SUTD', 'SIT', 'SUSS'].concat([...new Set(S.programmes.map((p) => p.uni))].filter((u) => !['SMU', 'NUS', 'NTU', 'SUTD', 'SIT', 'SUSS'].includes(u)))
    .map((u) => { const ps = S.programmes.filter((p) => p.uni === u); return ps.length ? `<optgroup label="${esc(u)}${u === 'SMU' ? L(' (detailed)', '（详细版）') : ''}">${ps.map((p) => `<option value="${esc(p.id)}" ${p.id === PR.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>` : ''; }).join('');
  const planned = P.plan === PR.id;
  return `<div class="phead"><p class="kicker">${esc(PR.uni)} · ${SD ? L('Detailed guide', '详细版攻略') : L('General guide', '通用版攻略')}</p><h1>${esc(PR.name)}</h1>
    <p class="mute">${esc(meta)}</p><div class="tags">${tags.join('')}</div>
    <div class="pick"><label class="f w"><span>${L('Switch programme', '换个项目')}</span><select id="progsel">${opts}</select></label>
    <div class="acts">${PR.url ? `<a class="btn" href="${esc(PR.url)}" target="_blank" rel="noopener">${L('Official page', '项目官网')}</a>` : ''}${planned ? `<span class="tag t-main">${L('Your chosen plan', '你选的方案')}</span>` : `<button type="button" class="btn" id="setplan">${L('Make this my plan', '设为我的方案')}</button>`}</div></div>
    ${SD ? '' : `<p class="hint">${L('SMU programmes have the full detailed guide; for this one the steps are general and the dates come from the programme listing. Check the official page for its exact documents.', 'SMU 的项目是详细版；这个项目是通用版，日期来自项目列表，具体材料以官网为准。')}</p>`}</div>`;
}
const LANG_ZH = {Mandarin: '普通话', Cantonese: '粤语', Malay: '马来语', Tamil: '泰米尔语', Hindi: '印地语', Indonesian: '印尼语', Japanese: '日语', Korean: '韩语', Vietnamese: '越南语', Thai: '泰语'};
function secAsk() {
  const t = targetIntake(), opts = intakeOptions().slice(0, 12);
  const inp = (k, label, ph, val, type = 'text') => `<label class="f"><span>${label}</span><input type="${type}" data-a="${k}" value="${esc(val ?? '')}" placeholder="${esc(ph || '')}"></label>`;
  return `<details class="box me ask" id="askbox" ${ui.askOpen === false ? '' : 'open'}><summary>${L('Answer a few questions: your CV, statements and reference letters below are written from them', '回答几个问题：下面的简历、个人陈述和推荐信会按答案自动写好')}</summary>
    <p class="hint ok">${L('Mostly one click each. Tick only what is true: nothing you have not done is written in, and when you do more, come back, tick it and everything updates. Text boxes go into the materials only when written in English.', '大多点一下就行。只勾真实做到的：没做到的不会写进去；以后做到了回来勾上，材料自动更新。文字框要用英文写才会写进材料。')}</p>
    <h4>${L('1. About you', '1. 你的基本信息')}</h4>
    <div class="qgrid">${inp('name', L('Full name (English)', '英文全名'), 'Tan Wei Ming', A.name)}${inp('email', 'Email', 'name@gmail.com', A.email, 'email')}${inp('phone', L('Phone (optional)', '电话（可选）'), '+852 …', A.phone)}
      ${inp('city', L('City (optional)', '所在城市（可选）'), 'Hong Kong', A.city)}${inp('link', L('LinkedIn or GitHub (optional)', 'LinkedIn 或 GitHub（可选）'), 'linkedin.com/in/…', A.link)}${inp('grad', L('Graduated (month)', '毕业时间'), '2025-11', A.grad, 'month')}</div>
    <h4>${L('2. Your job', '2. 你的工作')}</h4>
    <div class="qgrid"><label class="f"><span>${L('Job title', '职位')}</span><input id="job" type="text" value="${esc(P.job || '')}" placeholder="Passenger Services Officer"></label>
      ${inp('company', L('Company (English)', '公司（英文）'), 'ABC Aviation Services Ltd', A.company)}${inp('place', L('Where (optional)', '工作地点（可选）'), 'Hong Kong International Airport', A.place)}
      <label class="f"><span>${L('Started (month)', '入职时间')}</span><input id="wstart" type="month" value="${esc(P.wstart || '')}"></label>
      <label class="f"><span>${L('Planned intake', '打算哪一期入学')}</span><select id="intake"><option value="">${L('Automatic: ', '自动：')}${esc(ym(t.auto ? t.d : (intakeOptions().find((o) => o >= readyDate()) || t.d)))}</option>${opts.map((o) => `<option value="${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, '0')}" ${!t.auto && +o === +t.d ? 'selected' : ''}>${esc(ym(o))}</option>`).join('')}</select></label></div>
    <p class="hint" id="indhint">${indHint()}</p>
    <h4>${L('3. Click what applies', '3. 点选适合你的')}</h4>
    <div id="qchips">${qChips()}</div>
    <h4>${L('4. Your transcript (optional)', '4. 成绩单（可选）')}</h4>
    <label class="f w"><span>${L('Open your transcript, select all, copy and paste here. The two courses that fit this programme best go into your CV and statement.', '打开成绩单，全选复制粘贴到这里。会自动挑最适合这个项目的 2 门课，写进简历和个人陈述。')}</span><textarea id="courses" rows="3" placeholder="ECOM2001 Quantitative Techniques for Business 81">${esc(ui.coursePaste || '')}</textarea></label>
    <p class="small" id="coursesum">${courseSummary()}</p>
    <p class="small"><a href="index.html">${L('School, grades and work plan are set on the main page', '学校、成绩和工作计划在主页修改')}</a></p></details>`;
}
function chipRow(key, opts, mode, cur) {
  const on = (v) => (mode === 'single' ? cur === v : (cur || []).includes(v));
  return `<div class="qcs">${opts.map((o) => `<button type="button" class="qc${on(o[0]) ? ' on' : ''}" data-q="${key}" data-v="${esc(o[0])}" data-mode="${mode}" aria-pressed="${on(o[0])}">${esc(QL(o))}</button>`).join('')}</div>`;
}
const qg = (label, body, note) => `<div class="qg"><p class="ql">${label}${note ? ` <span class="small mute">· ${note}</span>` : ''}</p>${body}</div>`;
function qChips() {
  const av = isAv(), out = [], ps2 = one('ps2') || ps2Default();
  if (/[\u3400-\u9fff]/.test(P.job || '')) out.push(qg(L('Your job title in English', '职位的英文名'), `<input class="qin" type="text" data-a="jobEn" value="${esc(A.jobEn || '')}" placeholder="Passenger Services Officer">`, L('the materials are in English', '材料是英文的')));
  out.push(qg(L('What you do at work', '你平时做哪些事'), chipRow('duty', Q.duty[av ? 'aviation' : 'general'], 'multi', arr('duty'))));
  out.push(qg(av ? L('Passengers you serve in a shift, roughly', '每班大概服务多少旅客') : L('Customers or cases a day, roughly', '每天大概服务多少客户或处理多少单'), chipRow('vol', Q.vol, 'single', one('vol'))));
  out.push(qg(L('What you have done (only what is true)', '你做到过哪些（只勾真的）'), chipRow('win', Q.win, 'multi', arr('win'))));
  if (has('win', 'fix')) out.push(`<div class="qsub">${qg(L('What you improved', '改进的是什么'), chipRow('fixWhat', Q.fixWhat, 'single', one('fixWhat')))}${qg(L('With what', '用了什么'), chipRow('fixTool', Q.fixTool, 'single', one('fixTool')))}${qg(L('The result', '结果'), chipRow('fixRes', Q.fixRes, 'single', one('fixRes')))}</div>`);
  out.push(qg(L('Projects you have finished', '做完了的项目'), chipRow('proj', projOptions().map((k) => [projId(k), fill(projOf(k).en, 'en'), fill(projOf(k).zh, 'zh')]), 'multi', arr('proj')), L('only finished ones; how to do them: section 7', '没做完先别勾；怎么做见第 7 部分')));
  if (projDone('data')) out.push(`<div class="qsub">${qg(L('What did it show? (optional, one line in English)', '发现了什么？（可选，用英文写一句）'), `<input class="qin" type="text" data-a="projFind" value="${esc(A.projFind || '')}" placeholder="${esc(av ? 'evening departures ran 18 minutes later than morning ones' : 'most late orders came from one supplier')}">`)}</div>`);
  out.push(qg(L('Certificates you have', '已经拿到的证书'), chipRow('cert', Q.cert, 'multi', arr('cert'))));
  out.push(qg(L('Tools you can use', '会用的工具'), chipRow('tools', Q.tools.map((x) => [x, x, SKILL_NAMES[x] || x]), 'multi', arr('tools'))));
  out.push(qg(L('Languages besides English', '除英语外会的语言'), chipRow('langs', Q.langs.map((x) => [x, x, LANG_ZH[x] || x]), 'multi', arr('langs'))));
  const gopts = (Q.goal[PTK] || Q.goal.other).map((o) => (o[0] === 'indus' && IND.k !== 'general' ? [o[0], `Data or business analyst in ${IND.en}`, `${IND.zh}行业的数据/业务分析`] : o));
  out.push(qg(L('The job you want after the programme', '读完想做什么'), chipRow('goal', gopts, 'two', goalKeys()), isMitb() && !rawGoals().length ? L('suggested from the track; click to change, up to 2', '按方向默认选的，可以改，最多 2 个') : L('up to 2; the first one you click is your main goal', '最多 2 个，先点的是主要目标')));
  out.push(qg(L('Why this programme', '为什么读这个项目'), chipRow('why', Q.why, 'multi', arr('why'))));
  out.push(qg(L('Statement 2: what to write about', '第二篇个人陈述写什么'), chipRow('ps2', Q.ps2, 'single', ps2)));
  out.push(ps2 === 'weak' ? `<div class="qsub">${qg(L('Your weakness', '你的弱点'), chipRow('weak', Q.weak, 'single', one('weak') || 'ask'))}${qg(L('What you did about it', '你是怎么改的'), chipRow('wfix', Q.wfix, 'multi', arr('wfix')))}</div>`
    : `<div class="qsub">${qg(L('Your two abilities', '你的两种能力'), chipRow('abil', Q.abil, 'two', abilities()), L('pick 2', '选 2 个'))}</div>`);
  out.push(qg(L('A real moment to open your statement with (optional)', '个人陈述开头用的真实经历（可选）'), chipRow('story', Q.story, 'single', one('story'))));
  if (one('story') && one('story') !== 'none') out.push(`<div class="qsub">${qg(L('One line about it, in English (optional)', '用英文写一句（可选）'), `<input class="qin" type="text" data-a="storyLine" value="${esc(A.storyLine || '')}" placeholder="${esc(av ? 'One evening I rebooked a family of four who had missed their connection to Toronto' : 'I sorted out a delivery that had gone to the wrong city')}">`)}</div>`);
  out.push(qg(L('Referee 1: your supervisor\'s title', '推荐人 1：主管的职位'), chipRow('ref1t', Q.ref1t, 'single', one('ref1t') || 'Supervisor')));
  out.push(qg(L('Referee 2', '推荐人 2'), chipRow('ref2', Q.ref2, 'single', one('ref2') || 'mgr')));
  out.push(qg(L('In the letters, call you', '推荐信里怎么称呼你'), chipRow('pron', Q.pron, 'single', one('pron') || 'they')));
  return out.join('');
}
function courseSummary() {
  const cs = P.courses || [];
  if (!cs.length) return L('No courses yet.', '还没有课程。');
  const withMark = cs.filter((c) => c.mark != null).length;
  return esc(L(`${cs.length} courses read (${withMark} with a mark): `, `已读到 ${cs.length} 门课（${withMark} 门有分数）：`)) + cs.slice(0, 40).map((c) => `<span class="chip">${esc(c.code ? c.code + ' ' : '')}${esc(c.title)}${c.mark != null ? ` <b>${c.mark}</b>` : ''}</span>`).join(' ');
}
function indHint() { return esc(L(`Automatic = the first intake after your planned work (from ${P.wstart || 'this month'}, ${P.wyears || 0} years). Projects fitted to: ${IND.en}.`, `自动＝按你的工作计划（${P.wstart || '从这个月'}起 ${P.wyears || 0} 年）之后的第一期。项目按「${IND.zh}」定制。`)); }
function progress() {
  const all = [...document.querySelectorAll('[data-tick]')], done = all.filter((e) => e.checked).length;
  $('prog').innerHTML = all.length ? `<div class="pbar"><i style="width:${Math.round(done / all.length * 100)}%"></i></div><p class="small">${L(`${done} of ${all.length} steps ticked`, `已完成 ${done} / ${all.length} 步`)}</p>` : '';
}

// 1 · where you stand
const SKILL_NAMES = {Statistics: '统计', 'Process mapping': '画流程图', Agile: '敏捷方法', Networking: '网络基础', 'Information Security': '信息安全基础', 'Machine Learning': '机器学习'};
const SKILL_ZH = (s) => (ZH() && SKILL_NAMES[s]) || s;
function secGap() {
  const t = targetIntake(), c = CTX && CTX.progs && CTX.progs[PR.id], rows = [];
  // grades
  if (c && c.ch) rows.push([c.ch === 'safe' || c.ch === 'good' ? 'ok' : 'todo', L('Grades and school', '成绩和学校'), `${L(CH[c.ch][1], CH[c.ch][2])}${L('. ', '。')}${T2(c.need)}`, c.ch === 'safe' || c.ch === 'good' ? '' : L('A strong test score and projects matter more for you; apply to one or two safer programmes too.', '你更要靠考试分数和项目加分；同时申请一两个更稳的项目。')]);
  else rows.push(['chk', L('Grades and school', '成绩和学校'), L('Open the main page once with this university ticked, and your admission chance shows here.', '在主页勾选这所大学、打开一次主页后，这里会显示录取把握。'), `<a href="index.html">${L('Open the main page', '打开主页')}</a>`]);
  // background
  const mk = majorKind();
  if (PTK === 'itbiz') rows.push([mk === 'cs' || mk === 'eng' || mk === 'math' ? 'ok' : 'todo', L('Background', '背景'), SD && PR.id.includes('mitb') ? L('Any degree is accepted; business/finance is the biggest group in past classes (35%).', '任何专业都收；往届最多的是商科/金融背景（35%）。') : L('Business and technology programmes take most degrees.', '商科＋科技项目大多不限专业。'),
    mk === 'biz' || mk === 'other' ? L('Show you can handle the technical courses: Python/SQL, a data project (section 7) and the admission test.', '要证明跟得上技术课：Python/SQL、数据项目（第 7 部分）和入学考试。') : '']);
  else if (PTK === 'quant' || PTK === 'econ') rows.push([mk === 'math' || mk === 'cs' || mk === 'eng' ? 'ok' : 'todo', L('Background', '背景'), L('Expects solid maths and statistics.', '需要扎实的数学和统计。'), mk === 'math' || mk === 'cs' || mk === 'eng' ? '' : L('Take a graded maths/statistics course before applying and mention your best quantitative grades.', '申请前上一门有成绩的数学/统计课，并写出你最好的量化课成绩。')]);
  else if (c && c.soft) rows.push(['todo', L('Background', '背景'), c.soft > 1 ? L('This is a technical programme that asks for a computing, engineering or science background, which lowers your chance two levels.', '这是技术类项目，要计算机或理工科背景，录取把握降两档。') : L('This programme usually takes students from a different background, which lowers your chance one level.', '这个项目一般招别的背景的人，录取把握降一档。'), L('Explain the switch clearly in your CV and essay, and show related work.', '在简历和文书里讲清楚为什么转，并拿出相关经历。')]);
  else rows.push(['ok', L('Background', '背景'), L('No special background needed.', '没有特别的背景要求。'), '']);
  // test
  const test = SD ? SD.test : null;
  if (test && test.none) rows.push(['ok', L('Admission test', '入学考试'), L(test.en, test.zh), '']);
  else if (PR.uni === 'SMU' && PR.test !== 'none') rows.push([P.ownTest ? 'todo' : 'chk', L('Admission test', '入学考试'), test ? L(test.en, test.zh) : L('GMAT, GRE or the SMU Admissions Test.', 'GMAT、GRE 或 SMU 内测。'),
    P.gmat ? L('Use your GMAT/GRE if it is 600+; otherwise plan the SMU test.', 'GMAT/GRE 有 600 以上就用；否则准备内测。') : L('Plan the SMU Admissions Test (section 8 has a full practice test).', '准备 SMU 内测（第 8 部分有完整模拟考）。')]);
  else if (PR.test === 'req') rows.push([P.gmat ? 'ok' : 'warn', L('Admission test', '入学考试'), L(`Required: ${PR.test_note || 'GMAT or GRE'}.`, `必须考：${PR.test_note || 'GMAT 或 GRE'}。`), P.gmat ? '' : L('You said you would rather not take GMAT/GRE: this programme needs it.', '你说过不想考 GMAT/GRE：这个项目要求考。')]);
  else if (PR.test === 'opt') rows.push(['ok', L('Admission test', '入学考试'), L('GMAT/GRE optional: a good score helps but is not needed.', 'GMAT/GRE 可选：考得好加分，不考也行。'), '']);
  else rows.push(['ok', L('Admission test', '入学考试'), L('No admission test listed.', '没有要求入学考试。'), '']);
  // English
  const need = SD && SD.eng ? T2(SD.eng) : PR.ielts ? L(`IELTS ${PR.ielts} if your degree was not taught in English (most Singapore universities waive it otherwise; check the page).`, `本科不是英文授课要雅思 ${PR.ielts}（多数新加坡大学英文授课可免，以官网为准）。`) : L('Check the page for English rules.', '英语要求以官网为准。');
  if (P.engmed && PR.uni === 'SMU') rows.push(['todo', L('English', '英语'), L('Upload proof that your degree was taught in English. SMU admissions say the programme office decides whether you can skip IELTS/TOEFL after you submit.', '上传英文授课证明。SMU 招生处说，能不能免雅思/托福由项目老师在你提交申请后评估。'), L(`Ask your university for an English-medium letter now. Just in case, leave time to take IELTS (${PR.ielts || 6.5} needed; results last 2 years).`, `现在就向学校要英文授课证明。以防万一，留出考雅思的时间（要 ${PR.ielts || 6.5} 分，成绩有效 2 年）。`)]);
  else if (P.engmed) rows.push(['ok', L('English', '英语'), L('Your degree was taught in English, so IELTS/TOEFL is usually waived.', '你本科英文授课，一般可以免雅思/托福。'), L('Get a letter or transcript note from your university that says so; the programme decides.', '向学校要一份英文授课证明（信或成绩单上的说明），最终由项目决定。')]);
  else if (P.ielts && PR.ielts && +P.ielts >= +PR.ielts) rows.push(['ok', L('English', '英语'), need, L('IELTS results are valid for 2 years: retake if yours will be older at application.', '雅思成绩有效期 2 年，申请时过期就要重考。')]);
  else rows.push(['todo', L('English', '英语'), need, L('Book IELTS early enough to retake once if needed.', '雅思尽早考，留出重考一次的时间。')]);
  // work
  const yrs = workAtIntake(t.d), w = SD ? SD.work : {pref: PR.work || 0};
  const wtxt = SD ? L(w.en, w.zh) : PR.work ? L(`About ${PR.work} year(s) of work experience expected.`, `要求约 ${PR.work} 年工作经验。`) : L('No work experience required.', '不要求工作经验。');
  if (w.max != null && yrs > w.max) rows.push(['warn', L('Work experience', '工作经验'), wtxt, L(`You will have about ${yrs} years: more than this programme allows.`, `你到时约有 ${yrs} 年，超过了这个项目的上限。`)]);
  else if ((w.pref || 0) > yrs) rows.push([w.strict ? 'warn' : 'todo', L('Work experience', '工作经验'), wtxt, L(`You will have about ${yrs} years by ${ym(t.d)}.`, `到 ${ym(t.d)} 你约有 ${yrs} 年。`)]);
  else rows.push(['ok', L('Work experience', '工作经验'), wtxt, yrs ? L(`You will have about ${yrs} years by ${ym(t.d)}.`, `到 ${ym(t.d)} 你约有 ${yrs} 年。`) + (PTK === 'itbiz' && IND.k !== 'tech' ? L(' Frame it around operations and the problems you fixed; the work-fix project (section 7) turns it into "business + technology" experience.', '把它讲成运营经验和你解决过的问题；第 7 部分的"工作改进项目"能把它变成"商业＋技术"经历。') : '') : '']);
  // skills
  const tk = trackFor(), skAll = tk ? tk.skills : PT.skills, sk = skAll.filter((s) => !hasSkill(s) && !tools().includes(s));
  if (tk) rows.push([tk.code > 2 && majorKind() !== 'cs' ? 'warn' : sk.length > 2 ? 'todo' : 'ok', L(`This track: ${tk.en}`, `这个方向：${tk.zh}`), L(`Core courses: ${tk.core.join(', ')}. Everyone also takes Python, statistics and spreadsheet modelling.`, `核心课：${tk.core.join('、')}。所有方向还要上 Python、统计和表格建模。`), T2(tk.learn)]);
  if (skAll.length) rows.push([sk.length > 2 ? 'todo' : 'ok', L('Skills that help here', '这个项目看重的技能'), skAll.map((s) => SKILL_ZH(s)).join(ZH() ? '、' : ', '), sk.length ? L(`Not on your profile yet: ${sk.join(', ')}. Pick them up through the projects in section 7${tk ? `. Certificate worth having: ${tk.cert[0]}` : ''}.`, `你还没有：${sk.map((s) => SKILL_ZH(s)).join('、')}。通过第 7 部分的项目补上${tk ? `。值得考的证书：${tk.cert[1]}` : ''}。`) : L('You list them all.', '你都有了。')]);
  const ic = {ok: '✓', todo: '!', warn: '✕', chk: '?'};
  return `<p class="lead2">${L('What this programme looks for, next to where you are now. "!" = something to work on, "✕" = a real problem.', '项目要求和你现在的情况对照。"!"＝要补的，"✕"＝真问题。')}</p>
    <div class="gap">${rows.map(([s, k, v, a]) => `<div class="gr ${s}"><span class="ic" aria-hidden="true">${ic[s]}</span><div><b>${esc(k)}</b><p>${esc(v)}</p>${a ? `<p class="act">${a.startsWith('<a') ? a : esc(a)}</p>` : ''}</div></div>`).join('')}</div>
    ${admitBox()}
    ${SD && SD.extra ? `<h3>${L('Worth knowing', '值得知道')}</h3><ul>${SD.extra.map((x) => `<li>${esc(T2(x))}</li>`).join('')}</ul>` : ''}`;
}

// 2 · timeline
function secTime() {
  const t = targetIntake(), win = windowFor(t.d), W = win.open;
  const items = [];
  const add = (dt, id, en, zh, note) => items.push({dt, id, en, zh, note});
  const startProj = NOW > addM(W, -15) ? NOW : addM(W, -15);
  add(NOW, 'tl-profile', 'Fill in your job above and read this whole page once', '在上面填好工作，把这页从头看一遍');
  const pr = projOrder().map(projOf);
  add(startProj, 'tl-p1', `Latest start for project 1: ${fill(pr[0].en, 'en')}`, `最晚这时开始项目 1：${fill(pr[0].zh, 'zh')}`, L(`${pr[0].weeks} weeks`, `${pr[0].weeks} 周`));
  add(addM(W, -9), 'tl-p2', `By now project 1 is done; start project 2: ${fill(pr[1].en, 'en')}`, `最晚这时做完项目 1，开始项目 2：${fill(pr[1].zh, 'zh')}`);
  add(addM(W, -6), 'tl-check', 'Re-read the official requirements (they change every year) and pick 3–5 programmes', '重新看一遍官网要求（每年会变），定下 3–5 个要申请的项目');
  add(addM(W, -4), 'tl-p3', `By now project 2 is done; project 3 if time allows: ${fill(pr[2].en, 'en')}`, `最晚这时做完项目 2；有时间做项目 3：${fill(pr[2].zh, 'zh')}`);
  add(addM(W, -3), 'tl-docs', 'Final CV; first draft of essays; ask your two referees; request transcripts and an English-medium letter', '定稿简历；写文书初稿；联系两位推荐人；申请成绩单和英文授课证明');
  if (PR.uni === 'SMU' && !(SD && SD.test && SD.test.none)) add(addM(W, -1), 'tl-mock', 'Do at least 5 full practice tests (section 8)', '至少做 5 套完整模拟考（第 8 部分）');
  add(W, 'tl-apply', `Applications open: submit in the first weeks${PR.uni === 'SMU' ? ' (SMU admits on a rolling basis)' : ''}`, `申请开放：头几周就交${PR.uni === 'SMU' ? '（SMU 滚动录取）' : ''}`, win.approx ? L('date approximate', '日期为估计') : '');
  if (PR.uni === 'SMU' && !(SD && SD.test && SD.test.none)) add(addM(W, 0.5), 'tl-test', 'Pay the S$125 test fee in Applicant Self Service, email the programme office, take the SMU test within about 2 weeks', '在 Applicant Self Service 付 125 新币考试费，发邮件给项目办公室，约 2 周内考完内测');
  add(addM(W, 1), 'tl-iv', 'Interview: prepare with section 9', '面试：用第 9 部分准备');
  (win.rounds || []).forEach((r, i) => add(r, 'tl-r' + i, `Round ${i + 1} deadline`, `第 ${i + 1} 轮截止`));
  add(win.close, 'tl-close', 'Applications close (aim to be done well before this)', '申请截止（最好远早于这天交完）');
  add(addM(W, 2), 'tl-offer', `Offer${PR.uni === 'SMU' ? ' (rolling: often 3–4 weeks after the interview)' : ''}: accept it and pay the registration fee`, `拿到录取${PR.uni === 'SMU' ? '（滚动录取：面试后常 3–4 周出结果）' : ''}：确认入读、交注册费`);
  add(addM(t.d, -3), 'tl-pass', P.rtw === 'citizen' ? 'Housing and flights' : P.rtw === 'ltvp' ? 'Check that your LTVP covers the whole course and ask ICA for a Pre-approved LOC; housing and flights' : 'Student\'s Pass, housing and flights', P.rtw === 'citizen' ? '找住处、订机票' : P.rtw === 'ltvp' ? '确认 LTVP 有效期够读完，向 ICA 申请 PLOC；找住处、订机票' : '办学生准证、找住处、订机票', P.rtw === 'citizen' ? '' : L('which pass: section 10', '选哪种准证见第 10 部分'));
  add(addM(t.d, -1), 'tl-arrive', 'Arrive in Singapore; orientation', '到新加坡，参加新生活动');
  add(t.d, 'tl-start', `Programme starts (${ym(t.d)}); start the internship search in the first term`, `开学（${ym(t.d)}），第一学期就开始找实习`);
  items.sort((a, b) => a.dt - b.dt);
  const watched = win.src === 'watch' && WT ? L(` (from the official page, checked ${WT.seen})`, `（来自官网，${WT.seen} 自动核对）`) : '';
  const winTxt = win.src === 'guess' ? L('The listing gives no dates, so these are estimates: check the official page.', '项目列表没写日期，下面是估计，以官网为准。')
    : L(`Applications for ${ym(t.d)}: ${ymd(win.open)} to ${ymd(win.close)}${win.approx ? ' (approximate)' : ''}${win.src === 'listed' ? ', moved from this year\'s listed dates; check them when the year comes' : ''}.`,
      `${ym(t.d)} 入学的申请期：${ymd(win.open)} 至 ${ymd(win.close)}${win.approx ? '（估计）' : ''}${win.src === 'listed' ? '，按今年公布的日期推算，到时以官网为准' : ''}。`) + watched;
  return `<p class="lead2">${esc(winTxt)}</p><ol class="tl">${items.map((x) => `<li class="${x.dt < NOW && x.id !== 'tl-profile' ? 'past' : ''}"><span class="when">${esc(ym(x.dt < NOW ? NOW : x.dt))}</span>${tick(x.id, esc(L(x.en, x.zh)) + (x.note ? ` <span class="small mute">(${esc(x.note)})</span>` : ''))}</li>`).join('')}</ol>`;
}
function fill(s, lang) {
  const zh = lang ? lang === 'zh' : ZH(), pk = (pair) => (zh ? pair[1] : pair[0]);
  return String(s).replace(/\{IND\}/g, zh ? IND.zh : IND.en).replace(/\{Q\}/g, pk(IND.q)).replace(/\{WORK\}/g, pk(IND.work)).replace(/\{CO\}/g, pk(IND.co));
}

// 3 · documents
const DOCS = {
  form: ['Online application form and fee', '网上申请表和申请费', 'Create the account early; save as you go. SMU\'s fee is S$100.', '早点注册账号，边填边存。SMU 申请费 100 新币。'],
  cv: ['CV (1 page, 2 at most)', '简历（1 页，最多 2 页）', 'Written from your answers in section 4.', '第 4 部分已按你的答案写好。'],
  trans: ['Transcripts and degree certificate', '成绩单和学位证', 'Scans are enough to apply; originals are checked when you enrol. Ask your university for official copies early.', '申请时交扫描件，入学时核对原件。尽早向学校申请正式成绩单。'],
  degree: ['Degree scroll (certificate)', '学位证书', 'A clear scan of the certificate itself.', '学位证书本身的清晰扫描件。'],
  passport: ['Passport (and NRIC/FIN if you have one)', '护照（有新加坡身份证/FIN 的一起）', 'Make sure it is valid well past the start date.', '确保护照有效期远超开学日期。'],
  photo: ['Passport-style photo', '证件照', 'Uploaded through Applicant Self Service.', '在 Applicant Self Service 上传。'],
  ref2: ['Two referees', '两位推荐人', 'You enter their names and emails; the system emails them a form. Who to ask and sample letters: section 6.', '填他们的名字和邮箱，系统会发表格给他们。找谁和推荐信样稿见第 6 部分。'],
  ps: ['Personal statement(s)', '个人陈述', 'Written from your answers in section 5.', '第 5 部分已按你的答案写好。'],
  test: ['Admission test score', '入学考试成绩', 'Section 8.', '见第 8 部分。'],
  eng: ['English: proof of English-medium degree, or IELTS/TOEFL', '英语：英文授课证明，或雅思/托福', 'A letter or transcript note from your university; otherwise an IELTS/TOEFL report.', '学校开的证明信或成绩单说明；否则交雅思/托福成绩。'],
};
function secDocs() {
  const list = SD ? ['form', ...SD.docs] : ['form', 'cv', 'trans', 'passport', 'ref2', 'ps'];
  if (!list.includes('eng')) list.push('eng');
  if (((PR.uni === 'SMU' && !(SD && SD.test && SD.test.none) && PR.test !== 'none') || PR.test === 'req') && !list.includes('test')) list.push('test');
  const common = PR.uni === 'SMU' ? [SMU_COMMON.fee, SMU_COMMON.eng, SMU_COMMON.rolling, SMU_COMMON.pass] : [];
  return `<p class="lead2">${SD ? L(`From SMU's official page (checked ${CHECKED[0]}).`, `来自 SMU 官网（${CHECKED[1]}核对）。`) : L('The usual set for Singapore master\'s programmes; check the official page for extras such as a financial statement or portfolio.', '新加坡硕士申请的常见材料；资金证明、作品集等额外要求以官网为准。')}${SD && SD.mail ? ` ${L('Questions:', '有问题可以发邮件：')} <a href="mailto:${esc(SD.mail)}">${esc(SD.mail)}</a>` : ''}</p>
    ${SD && SD.src ? `<p class="hint ok">${esc(T2(SD.src))}</p>` : ''}${watchNote()}
    <ul class="docs">${list.map((k) => { const d = DOCS[k]; return d ? `<li>${tick('doc-' + k, `<b>${esc(L(d[0], d[1]))}</b>`)}<p class="small mute">${esc(L(d[2], d[3]))}</p></li>` : ''; }).join('')}</ul>
    ${common.length ? `<h3>${L('SMU rules that apply to every programme', 'SMU 所有项目通用的规定')}</h3><ul>${common.map((x) => `<li>${esc(T2(x))}</li>`).join('')}</ul>` : ''}`;
}

function watchNote() {
  if (!WATCH || !WATCH.checked) return '';
  const when = WATCH.checked.slice(0, 10);
  if (!WT) return PR.uni === 'SMU' ? '' : (WATCH.alive && [404, 410].includes(WATCH.alive[PR.id])) ? `<p class="hint warn">${esc(L(`The official page did not open in the weekly check (${when}); the link may have moved.`, `每周自动检查时（${when}）官网打不开，链接可能换了。`))}</p>` : '';
  if (!WT.hash) return `<p class="hint">${esc(L(`The weekly check could not read the official page (${when}).`, `每周自动检查（${when}）没能读到官网内容。`))}</p>`;
  const changed = WT.changed && WT.changed > '2026-12-31';
  return `<p class="hint ${changed ? 'warn' : 'ok'}">${esc(changed ? L(`The official "How to Apply" text changed on ${WT.changed}: read the new text below and check the dates and documents.`, `官网"How to Apply"内容在 ${WT.changed} 有变化：请看下面的新原文，核对日期和材料。`) : L(`Checked automatically against the official page every week (last ${WT.seen}); no change since ${WT.first}.`, `每周自动和官网核对（上次 ${WT.seen}），自 ${WT.first} 起没有变化。`))}</p>
    ${changed ? `<details class="box"><summary>${L('Official text now (English)', '官网现在的原文（英文）')}</summary><p class="small" style="white-space:pre-line">${esc(WT.text)}</p></details>` : ''}`;
}

// 4 · CV (written from the answers; see gen.js)
function cvTips() {
  const t = [];
  if (!enOnly(A.name) || !A.email) t.push(L('Add your English name and email at the top to complete the header.', '在最上面填英文名和邮箱，简历抬头才完整。'));
  if (!jobEN()) t.push(L('Add your job title in English at the top.', '在最上面填英文职位名。'));
  else if (!arr('duty').length) t.push(L('Tick what you do at work: each tick becomes a line in your experience.', '勾选你平时做的事，每一项都会变成工作经历里的一行。'));
  if (!(P.courses || []).length) t.push(L('Paste your transcript at the top: the two courses that fit best are written into Education.', '在最上面贴成绩单，会把最相关的 2 门课写进教育经历。'));
  if (!cvProjects().length) t.push(L('When you finish a project from section 7, tick it at the top: it becomes a Projects section.', '做完第 7 部分的项目后，回到上面勾上，简历会多一个项目部分。'));
  if (!A.grad) t.push(L('Add your graduation month at the top.', '在最上面填毕业时间。'));
  return t;
}
function secCV() {
  CV = genCV();
  const tips = cvTips(), cs = pickCourses(), all = (P.courses || []).filter((c) => c.mark != null), selKeys = (P.courseSel || {})[selKey()] || [];
  return `<p class="lead2">${L('Written from your answers at the top: change an answer and it updates. Save it as a PDF, or copy the text into Word.', '按最上面的答案自动写好，改答案就会更新。可以存成 PDF，或复制文字到 Word 再排版。')}</p>
    ${tips.length ? `<p class="small"><b>${L('To make it stronger:', '想让简历更强：')}</b></p><ul class="tips">${tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <div class="cvone"><div id="cvsheet">${cvSheet()}</div></div>
    <div class="acts"><button type="button" class="btn pri" id="cvprint">${L('Save as PDF / print', '保存为 PDF / 打印')}</button><button type="button" class="btn" id="cvcopy">${L('Copy as text', '复制文字')}</button></div>
    ${all.length > 2 ? `<details class="small"><summary>${L('Use other courses (tick 2)', '换别的课（勾 2 门）')}</summary><div class="csel">${all.slice().sort((a, b) => courseScore(b) - courseScore(a)).map((c) => `<label><input type="checkbox" data-csel="${esc(courseKey(c))}" ${selKeys.includes(courseKey(c)) || (!selKeys.length && cs.includes(c)) ? 'checked' : ''}> ${esc(c.title)} <b>${c.mark}</b></label>`).join('')}</div></details>` : ''}
    <details class="box"><summary>${L('Already have a CV? Paste it here to check it', '已有简历？贴进来检查')}</summary>${cvCheckPane()}</details>`;
}
const lines = (s) => String(s || '').split(/\n+/).map((x) => x.replace(/^[\s•\-*·]+/, '').trim()).filter(Boolean);
function cvSheet() {
  const c = CV, workFirst = workAtIntake(targetIntake().d) >= 2;
  const contact = [c.email, c.phone, c.place, c.links].filter(Boolean).map(esc).join(' · ');
  const ul = (txt) => (lines(txt).length ? `<ul>${lines(txt).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : '');
  const edu = c.edu.filter((e) => e.school || e.degree).map((e) => `<div class="cvi"><div class="cvl"><b>${esc(e.school)}</b><span>${esc(e.dates)}</span></div><div class="cvl"><i>${esc(e.degree)}</i><span>${esc(e.grade)}</span></div>${ul(e.notes)}</div>`).join('');
  const exp = c.exp.filter((e) => e.role || e.org).map((e) => `<div class="cvi"><div class="cvl"><b>${esc(e.role)}${e.org ? ', ' + esc(e.org) : ''}</b><span>${esc(e.dates)}</span></div>${e.place ? `<div class="cvl"><i>${esc(e.place)}</i></div>` : ''}${ul(e.bullets)}</div>`).join('');
  const proj = c.proj.filter((e) => e.name).map((e) => `<div class="cvi"><div class="cvl"><b>${esc(e.name)}</b><span>${esc(e.dates)}</span></div>${e.link ? `<div class="cvl"><i>${esc(e.link)}</i></div>` : ''}${ul(e.bullets)}</div>`).join('');
  const sk = [['Skills', c.skills], ['Certificates', c.certs], ['Languages', c.langs]].filter(([, v]) => v).map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join('');
  const blocks = {edu: edu ? `<h4>Education</h4>${edu}` : '', exp: exp ? `<h4>Experience</h4>${exp}` : '', proj: proj ? `<h4>Projects</h4>${proj}` : '', sk: sk ? `<h4>Skills</h4>${sk}` : ''};
  const ord = workFirst ? ['exp', 'proj', 'edu', 'sk'] : ['edu', 'exp', 'proj', 'sk'];
  return `<h3 class="cvname">${c.name ? esc(c.name) : `<span style="color:#999">${L('YOUR NAME', '你的英文名')}</span>`}</h3><p class="cvc">${contact}</p>${c.summary ? `<p>${esc(c.summary)}</p>` : ''}${ord.map((k) => blocks[k]).join('')}`;
}
function cvText() {
  const c = CV, workFirst = workAtIntake(targetIntake().d) >= 2, out = [c.name, [c.email, c.phone, c.place, c.links].filter(Boolean).join(' | ')];
  if (c.summary) out.push('', c.summary);
  const sec = {
    exp: () => (c.exp.length ? ['', 'WORK EXPERIENCE', ...c.exp.flatMap((e) => [`${e.role}${e.org ? ', ' + e.org : ''}  ${e.dates}`, ...(e.place ? [e.place] : []), ...lines(e.bullets).map((b) => '• ' + b)])] : []),
    proj: () => (c.proj.length ? ['', 'PROJECTS', ...c.proj.flatMap((e) => [`${e.name}  ${e.dates}`.trim(), ...lines(e.bullets).map((b) => '• ' + b)])] : []),
    edu: () => ['', 'EDUCATION', ...c.edu.flatMap((e) => [`${e.school}  ${e.dates}`.trim(), e.degree, ...lines(e.notes).map((b) => '• ' + b)])],
    sk: () => ['', 'SKILLS', ...[['Skills', c.skills], ['Certificates', c.certs], ['Languages', c.langs]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)],
  };
  (workFirst ? ['exp', 'proj', 'edu', 'sk'] : ['edu', 'exp', 'proj', 'sk']).forEach((k) => out.push(...sec[k]()));
  return out.filter((x) => x != null).join('\n');
}
function cvCheckPane() {
  return `<label class="f w"><span>${L('Paste your CV text here (English)', '把简历文字粘贴到这里（英文）')}</span><textarea id="cvtext" rows="12">${esc(ui.cvpaste || '')}</textarea></label>
    <div class="acts"><button type="button" class="btn pri" id="cvrun">${L('Check it', '开始检查')}</button></div><div id="cvout">${ui.cvpaste ? cvReport(ui.cvpaste) : ''}</div>`;
}
function cvReport(text) {
  const raw = String(text || ''), out = [], good = [];
  if (/[\u4e00-\u9fff]/.test(raw) && raw.replace(/[^\u4e00-\u9fff]/g, '').length > 20) out.push(['bad', L('Write the CV in English: Singapore programmes read English CVs.', '简历要用英文写：新加坡的项目看英文简历。')]);
  const words = raw.split(/\s+/).filter(Boolean).length;
  if (words < 180) out.push(['warn', L(`Only ${words} words: too thin for a page. Add results and a project.`, `只有 ${words} 个词，一页太空。补上成果和项目。`)]);
  else if (words > 800) out.push(['warn', L(`${words} words: likely over 2 pages. Cut older or weaker lines.`, `${words} 个词，大概超过 2 页。删掉早期或弱的内容。`)]);
  else good.push(L(`Length is fine (${words} words).`, `长度合适（${words} 个词）。`));
  if (!/[\w.+-]+@[\w-]+\.[\w.]+/.test(raw)) out.push(['bad', L('No email address found.', '没找到邮箱。')]);
  if (!/(\+?\d[\d\s-]{7,})/.test(raw)) out.push(['warn', L('No phone number found.', '没找到电话。')]);
  if (!/linkedin|github/i.test(raw)) out.push(['warn', L('Add a LinkedIn or GitHub link (projects live there).', '加上 LinkedIn 或 GitHub 链接（项目放在那里）。')]);
  for (const re of CVW.personal) if (re.test(raw)) { out.push(['warn', L('Remove personal details such as date of birth, age, gender, marital status, religion, nationality or ID numbers: not needed and not usual in Singapore.', '删掉出生日期、年龄、性别、婚姻、宗教、国籍、证件号这类个人信息：新加坡不需要也不常见。')]); break; }
  const ls = raw.split(/\n/).map((x) => x.trim()).filter(Boolean);
  const heads = Object.entries(CVW.heads).filter(([, re]) => ls.some((l) => re.test(l.replace(/[^A-Za-z\s-]/g, '').trim()))).map(([k]) => k);
  if (!heads.includes('edu')) out.push(['bad', L('No Education section found.', '没找到教育经历部分。')]);
  if (!heads.includes('exp')) out.push(['warn', L('No Experience section found.', '没找到工作经历部分。')]);
  if (!heads.includes('proj') && ['itbiz', 'tech', 'quant', 'econ'].includes(PTK)) out.push(['warn', L('No Projects section: for this programme a project is often your best evidence (section 7).', '没有项目部分：这个项目最好的证据往往是项目经历（第 7 部分）。')]);
  if (!heads.includes('skill')) out.push(['warn', L('No Skills section found.', '没找到技能部分。')]);
  const bullets = ls.filter((l) => /^[•\-*·▪●◦]/.test(l)).map((l) => l.replace(/^[•\-*·▪●◦]\s*/, ''));
  const pool = bullets.length ? bullets : ls.filter((l) => l.split(/\s+/).length >= 6 && !/@/.test(l));
  const weak = [], noNum = [], fp = [];
  for (const b of pool) {
    const low = b.toLowerCase(), first = low.split(/\s+/)[0].replace(/[^a-z]/g, '');
    if (CVW.weak.some((w) => low.startsWith(w)) || (!CVW.verbs.includes(first) && !/ed$/.test(first) && bullets.length)) weak.push(b);
    if (!/\d/.test(b)) noNum.push(b);
    if (/\b(i|my|me)\b/i.test(b)) fp.push(b);
  }
  if (pool.length) {
    const nn = Math.round(noNum.length / pool.length * 100);
    if (nn > 50) out.push(['warn', L(`${nn}% of your lines have no number. Add counts, %, time or money saved, people served.`, `${nn}% 的条目没有数字。加上数量、百分比、省下的时间或钱、服务人数。`)]);
    else good.push(L('Most lines have a number in them.', '大部分条目有数字。'));
  }
  if (weak.length) out.push(['warn', L(`${weak.length} line(s) start weakly (e.g. "responsible for", "helped"). Start with a strong past-tense verb.`, `${weak.length} 条开头太弱（比如 "responsible for"、"helped"）。用有力的过去式动词开头。`), weak.slice(0, 4).map(rewrite)]);
  if (fp.length) out.push(['warn', L('Drop "I", "my", "me" from bullet points.', '条目里去掉 "I"、"my"、"me"。')]);
  const fl = CVW.fluff.filter((f) => raw.toLowerCase().includes(f));
  if (fl.length) out.push(['warn', L(`Self-praise words without proof: ${fl.join(', ')}. Replace them with an example.`, `空洞的自夸词：${fl.join('、')}。换成具体例子。`)]);
  const kw = PT.kw.filter((k) => new RegExp('\\b' + k.replace(/[+]/g, '\\+') + '\\b', 'i').test(raw)), miss = PT.kw.filter((k) => !kw.includes(k));
  out.push(['info', L(`Words this programme looks for that appear: ${kw.join(', ') || 'none'}. Missing: ${miss.slice(0, 8).join(', ')}. Only add ones that are true for you.`, `出现了的关键词：${kw.join('、') || '没有'}。还没有：${miss.slice(0, 8).join('、')}。只加真实的。`)]);
  const g = gradeLine();
  if (g && g.term && !new RegExp('\\b' + g.term + '\\b').test(raw)) out.push(['info', L(`Write your grade as your transcript does: "${g.txt}".`, `成绩按成绩单原样写："${g.txt}"。`)]);
  if (/\bdistinction\b/i.test(raw) && g && g.term === 'CWA') out.push(['warn', L('Only write "Distinction" if your degree certificate says "with Distinction"; otherwise it reads as an honour you did not get.', '只有学位证上写了 "with Distinction" 才能写 Distinction，否则会被当成你没拿到的荣誉。')]);
  const cls = {bad: 'bad', warn: 'warn', info: 'info'};
  return `<div class="cvrep">${out.map(([k, m, ex]) => `<div class="cvm ${cls[k]}"><p>${esc(m)}</p>${ex ? `<ul class="rw">${ex.join('')}</ul>` : ''}</div>`).join('')}${good.length ? `<div class="cvm ok"><p>${good.map(esc).join(' ')}</p></div>` : ''}</div>`;
}
function rewrite(b) {
  const low = b.toLowerCase();
  const verb = /colleague|new staff|team|junior/.test(low) ? 'Supported' : /complain|feedback|issue|problem/.test(low) ? 'Resolved' : /check-?in|boarding|booking|order|payment|claim/.test(low) ? 'Processed' : /data|report|analys|excel|dashboard/.test(low) ? 'Analysed' : /process|system|procedure|workflow/.test(low) ? 'Streamlined' : /schedule|roster|shift/.test(low) ? 'Coordinated' : /customer|passenger|client|guest/.test(low) ? 'Served' : 'Delivered';
  const rest = b.replace(/^(responsible for|duties included?:?|helped( to)?|assisted( with| in)?|worked on|involved in|participated in|tasked with|in charge of|handled( various)?|did)\s*/i, '');
  return `<li><span class="mute">${esc(b)}</span><br>→ ${L('e.g. ', '比如：')}<b>${verb}</b> ${esc(rest)} <i>${L('+ how (tool, method) + result with a number', '＋怎么做（工具、方法）＋带数字的结果')}</i></li>`;
}
// 5 · personal statements (written from the answers; see gen.js)
function ps2Default() { const v = parseFloat(P.score); return (isFinite(v) && v < 75) || (PTK === 'itbiz' && majorKind() === 'biz') ? 'talent' : 'weak'; }
function outBox(id, title, sub, paras, extra) {
  return `<div class="out"><h3>${title}</h3>${sub || ''}<div class="essay" id="${id}">${paras.map((x) => `<p>${esc(x)}</p>`).join('')}</div><div class="acts"><button type="button" class="btn sm" data-copyout="${id}">${L('Copy', '复制')}</button></div>${extra || ''}</div>`;
}
function gist1() {
  const t = trackFor(), g = goalKeys().map(goalObj).filter(Boolean), st = Q.story.find((x) => x[0] === one('story'));
  return `<p class="small mute">${esc(L('How it runs: ', '这篇的思路：'))}${esc([st && st[0] !== 'none' ? L(`opening: ${st[1].toLowerCase()}`, `开头：${st[2]}`) : L('opening: why you chose your job', '开头：为什么选这份工作'), L('the course that turned you towards this field', '让你转向这个方向的课'), L('what you have done and what you still lack', '做过什么、还缺什么'), t ? L(`why the ${t.en} track`, `为什么选${t.zh}方向`) : L('why this programme', '为什么选这个项目'), L('your goals', '你的目标'), L('your personal goal', '个人目标')].join(' → '))}</p>`;
}
function secPS() {
  const ess = SD ? SD.essays : null;
  if (SD && SD.noEssay && !(ess && ess.length)) return `<p>${esc(T2(SD.noEssay))}</p>`;
  const lim = ess && ess[0] && ess[0].w ? ess[0].w : '500–600', nums = (lim.match(/\d+/g) || ['500', '600']).map(Number), mn = nums[0], mx = nums[1] || nums[0] + 100;
  const two = !ess || ess.length >= 2, p1 = genPS1(mn, mx), p2 = two ? genPS2(mn, mx) : null;
  const count = (paras) => { const n = wc(paras.join(' ')); return `<p class="small ${n < mn ? 'warnc' : 'okc'}">${n} ${L('words', '词')} · ${L('target', '目标')} ${esc(lim)}${n < mn ? esc(L(' — tick more of what you have really done at the top and it grows', '：在上面多勾几项真实做到的事，篇幅会自动变长')) : ''}</p>`; };
  const prompt = (i) => (ess && ess[i] ? `<p class="small mute">${esc(L(ess[i].en, ess[i].zh))}</p>` : '');
  const topic = Q.ps2.find((x) => x[0] === (one('ps2') || ps2Default()));
  return `<p class="lead2">${L('Written from your answers at the top. Read them aloud and change any word that does not sound like you: the interview will ask about everything in them.', '按最上面的答案自动写好。读出声，把不像你说的词改掉：面试会问到里面的每件事。')}</p>
    ${SD && SD.essayNote ? `<p class="hint">${esc(T2(SD.essayNote))}</p>` : !SD ? `<p class="hint">${L('Check the official page for this programme\'s exact questions.', '这个项目的准确题目以官网为准。')}</p>` : ''}
    ${outBox('ps1out', L('Statement 1: career goals and why this programme', '第一篇：职业目标和为什么读'), prompt(0) + count(p1), p1, gist1())}
    ${two ? outBox('ps2out', L(`Statement 2: ${topic[1].toLowerCase()}`, `第二篇：${topic[2]}`), prompt(1) + count(p2), p2, '') : ''}
    ${PR.id !== 'smu-master-of-it-in-business-mitb' ? `<p class="hint">${L('For a stronger "why this programme" paragraph, name one or two courses from the official page that you want to take.', '想让"为什么选这个项目"更有力，就从官网找一两门你最想上的课，写进那一段。')}</p>` : ''}`;
}

// 6 · referees (sample letters written from the answers; see gen.js)
function secRef() {
  const second = one('ref2') || 'mgr', c = refCourse();
  const card = (id, title, why, letter, mail, tk) => `<div class="out"><h3>${title}</h3><p class="small">${why}</p>
    <details open><summary>${L('Sample letter, for them to adapt', '推荐信样稿（给推荐人参考）')}</summary><div class="essay letter" id="${id}l">${letter.map((x) => `<p>${esc(x)}</p>`).join('')}</div><button type="button" class="btn sm" data-copyout="${id}l">${L('Copy', '复制')}</button></details>
    <details><summary>${L('Email to ask them (English)', '请他帮忙的邮件（英文）')}</summary><div class="essay mail" id="${id}m">${esc(mail)}</div><button type="button" class="btn sm" data-copyout="${id}m">${L('Copy', '复制')}</button></details>
    ${tick(tk, L('Asked, and my CV sent', '已联系，并发了简历'))}</div>`;
  const w2 = second === 'lect' ? (c ? L(`The lecturer of ${c.title}${c.mark != null ? ` (your mark: ${c.mark})` : ''}. Contact them now and keep in touch: the longer you wait, the less they remember.`, `${c.title} 的老师${c.mark != null ? `（你考了 ${c.mark} 分）` : ''}。现在就联系、保持联络：拖得越久老师越记不得你。`) : L('A lecturer whose course you did well in.', '你考得好的那门课的老师。'))
    : L('Someone above your supervisor who has seen your work, ideally the one who approved or used your improvement.', '比主管更高一级、看过你工作的人，最好是批准过或用过你改进成果的那位。');
  return `<p class="lead2">${PR.uni === 'SMU' ? L('SMU needs two different referees. You enter their names and emails; the system emails each of them a form, which they fill in themselves.', 'SMU 要两位不同的推荐人：你填他们的名字和邮箱，系统把表格发给他们，由他们自己填写提交。') : L('Most programmes ask for two referees; check the official page for how they submit.', '大多数项目要两位推荐人；怎么提交以官网为准。')} ${L('Ask 6–8 weeks before you submit.', '提交前 6–8 周联系。')}</p>
    <p class="hint">${L('The sample letters help your referees remember what you did. They should rewrite them in their own words; the form must come from them.', '样信是帮推荐人回忆你的表现用的，他们要改成自己的话；推荐表必须由他们本人填写。')}</p>
    ${trackFor() ? `<p class="hint ok">${L(`For the ${trackFor().en} track, ask them to mention ${trackFor().refAsk[0]}.`, `申请「${trackFor().zh}」方向，请他们多写：${trackFor().refAsk[1]}。`)}</p>` : ''}
    <div class="refs">${card('rw', L(`Referee 1: your ${refTitle1().toLowerCase()}`, `推荐人 1：你的${(Q.ref1t.find((x) => x[0] === refTitle1()) || ['', '', '主管'])[2]}`), L('Sees your work every day: reliability, service and how you handle pressure.', '每天看你工作：能证明你靠得住、服务好、扛得住压力。'), letterWork(), mailWork(), 'ref-work')}
    ${card('r2', second === 'lect' ? L('Referee 2: a lecturer', '推荐人 2：大学老师') : L('Referee 2: a more senior manager', '推荐人 2：更高一级的经理'), w2, second === 'lect' ? letterLect() : letterMgr(), mailSecond(), 'ref-uni')}</div>`;
}

// 6 · projects
function secProj() {
  const tk = trackFor();
  const cards = projOrder().map((k, i) => {
    const pj = projOf(k), id = projId(k).replace(':', '-');
    const steps = pj.steps.map((s, j) => `<li>${tick(`pj-${id}-${j}`, esc(fill(T2(s))))}</li>`).join('');
    const src = pj.links && pj.links.length ? pj.links : (k === 'data' || k === 'dash' || k === 'econ') ? IND.data : [];
    const data = src.length ? `<p class="small"><b>${L('Useful links: ', '用得上的链接：')}</b>${src.map(([en, zh, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(L(en, zh))}</a>`).join(' · ')}</p>` : '';
    return `<details class="pj" ${i === 0 ? 'open' : ''}><summary><span class="num">${i + 1}</span> ${esc(fill(L(pj.en, pj.zh)))} <span class="small mute">· ${pj.weeks} ${L('weeks', '周')}</span></summary>
      <p>${esc(T2(pj.why))}</p><ol class="steps">${steps}</ol>${data}
      ${pj.note ? `<p class="hint warn">${esc(T2(pj.note))}</p>` : ''}
      <p class="small"><b>${L('What to show: ', '拿出来的成果：')}</b>${esc(T2(pj.out))}</p>
      <p class="small"><b>${L('CV line (fill the brackets with your real numbers): ', '简历写法（括号里填真实数字）：')}</b><code>${esc(fill(pj.cv[0], 'en'))}</code></p>
      <p class="small"><b>${L('In the interview: ', '面试时：')}</b>${esc(T2(pj.iv))}</p></details>`;
  }).join('');
  return `<p class="lead2">${tk ? L(`For the ${tk.en} track, in the order that helps most. Do them while working; one finished project beats three half-done ones. Certificate worth having: ${tk.cert[0]}.`, `按「${tk.zh}」方向挑的，按最有用的顺序排。边工作边做，做完一个比做一半三个强。值得考的证书：${tk.cert[1]}。`) : L(`Two or three projects you can finish while working, chosen for ${PT.en.toLowerCase()} programmes and fitted to ${IND.en}. Do them in order; one finished project beats three half-done ones.`, `边工作边能做完的 2–3 个项目，按「${PT.zh}」类项目挑选，并按「${IND.zh}」定制。按顺序做；做完一个比做一半三个强。`)}</p>
    ${IND.k === 'general' ? `<p class="hint">${L('Type your job in "Your situation" above to get ideas and data sources for your industry.', '在上面「你的情况」填工作，会给出你所在行业的点子和数据来源。')}</p>` : ''}${cards}`;
}

// 7 · admission test
function secTest() {
  const smu = PR.uni === 'SMU';
  if (SD && SD.test && SD.test.none) return `<p>${esc(L(SD.test.en, SD.test.zh))}</p>`;
  if (!smu) {
    if (PR.test === 'req') return `<p>${esc(L(`This programme requires ${PR.test_note || 'GMAT or GRE'}. Plan 2–3 months of study and book a date that leaves time for a retake before the deadline.`, `这个项目要求 ${PR.test_note || 'GMAT 或 GRE'}。留 2–3 个月准备，考试日期要留出截止前重考一次的时间。`))}</p>`;
    if (PR.test === 'opt') return `<p>${L('A GMAT/GRE score is optional here. Skip it unless your grades are below the usual range, and put the time into projects.', '这里 GMAT/GRE 可选。成绩不低于一般水平就不用考，把时间花在项目上。')}</p>`;
    return `<p>${L('No admission test is listed for this programme.', '这个项目没有要求入学考试。')}</p><p class="small"><a href="test.html">${L('The SMU Admissions Test practice is still here if you apply to SMU too.', '如果也申请 SMU，可以用 SMU 内测模拟考。')}</a></p>`;
  }
  let hist = [];
  try { hist = JSON.parse(localStorage.getItem('sg-smuat-hist') || '[]'); } catch (e) { hist = []; }
  const last = hist.slice(-3).reverse();
  return `<p class="lead2">${esc(SD && SD.test ? L(SD.test.en, SD.test.zh) : L('GMAT, GRE or the SMU Admissions Test.', 'GMAT、GRE 或 SMU 内测。'))}</p>
    <div class="cards">${SMUAT.parts.map((p) => `<div class="tile2"><b>${esc(L(p.en, p.zh))}</b><span>${p.min} ${L('min', '分钟')} · ${p.n} ${L('questions', '题')}</span><p class="small">${esc(T2(p.what))}</p><a class="btn sm" href="test.html?part=${p.k}&mode=practice">${L('Practise', '练习')}</a></div>`).join('')}</div>
    <div class="acts"><a class="btn pri" href="test.html?part=all">${L('Full practice test, timed like the real one', '完整模拟考，按真实考试计时')}</a><a class="btn" href="test.html">${L('All practice options', '所有练习方式')}</a></div>
    ${last.length ? `<p class="small">${L('Your last attempts: ', '你最近的练习：')}${last.map((x) => `${({num: L('numerical', '数字'), verb: L('verbal', '文字'), ind: L('inductive', '图形')})[x.part]} ${x.net % 1 ? x.net.toFixed(1) : x.net}/${x.n}`).join(' · ')}</p>` : ''}
    ${tick('test-mock5', L('5 full practice tests done', '做完 5 套完整模拟'))}${tick('test-book', L('Test booked (after submitting the application)', '已预约考试（交申请后）'))}
    <h3>${L('Facts from SMU', 'SMU 官方信息')}</h3><ul>${SMUAT.facts.map((f) => `<li>${esc(T2(f))}</li>`).join('')}</ul>
    <h3>${L('How to score well', '怎么考好')}</h3><ul>${SMUAT.tips.map((f) => `<li>${esc(T2(f))}</li>`).join('')}</ul>
    <p class="small">${L('Official candidate guide (format and sample questions): ', '官方考生指南（题型和样题）：')}<a href="${esc(SMUAT.guide)}" target="_blank" rel="noopener">SMUAT Candidate Guide (PDF)</a>${L('. ', '。')}${L('Our practice questions are newly written in the same format; the real test uses its own.', '这里的练习题是按同样格式新出的，真实考试有自己的题。')}</p>`;
}

// 8 · interview
function ivPool() { const tk = trackFor(); return [...(tk ? tk.iv : []), ...IVQ.common, ...(IVQ[PT.iv] || [])]; }
function personalHints() {
  const h = [], mk = majorKind(), g = gradeLine();
  if (PTK === 'itbiz' && mk === 'biz') h.push(L(`Expect "Why move from ${P.major || 'business'} to IT?" Link your degree and your ${IND.en} job to one problem technology can fix, then the project you did about it.`, `一定会问"为什么从 ${P.major || '商科'} 转 IT？"把你的专业和${IND.zh}工作连到一个技术能解决的问题，再讲你为此做的项目。`));
  if (IND.k === 'aviation') h.push(L('Use airport stories: a delay or complaint you handled, a step you made faster, how you work under time pressure with many teams.', '用机场的故事：你处理过的延误或投诉、你让哪个环节变快了、你怎么在时间压力下和多个部门配合。'));
  const cs = pickCourses().filter((c) => c.mark != null);
  if (g && g.txt) h.push(L(`If grades come up, say "${g.txt}"${cs.length ? `, then point to ${cs.map((c) => `${c.title} (${c.mark})`).join(' and ')}` : ''} and your test score and projects.`, `被问成绩时说"${g.txt}"${cs.length ? `，再提 ${cs.map((c) => `${c.title}（${c.mark} 分）`).join(' 和 ')}` : ''}，以及你的考试分数和项目。`));
  if ((P.langs || []).length) h.push(L(`Mention your languages (${['English', ...P.langs].join(', ')}): useful for regional roles in Singapore.`, `提到你的语言（${['英语', ...P.langs.map((x) => ({Mandarin: '普通话', Cantonese: '粤语'})[x] || x)].join('、')}）：在新加坡做区域岗位很有用。`));
  if (P.rtw === 'ltvp') h.push(L('You can work in Singapore on a Letter of Consent: say so if asked about staying after graduation.', '你凭 LTVP 可以申请 LOC 在新加坡工作：被问到毕业后去留时可以说明。'));
  return h;
}
function secIv() {
  const pool = ivPool(), q = ui.ivq != null ? pool[ui.ivq % pool.length] : null;
  return `<p class="lead2">${esc(SD && SD.interview ? T2(SD.interview) : L('Most Singapore programmes interview shortlisted applicants for 20–30 minutes, in person or by video.', '大多数新加坡项目会面试候选人 20–30 分钟，到校或视频。'))}</p>
    ${personalHints().length ? `<h3>${L('For you in particular', '针对你')}</h3><ul>${personalHints().map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${feedNotes()}
    <h3>${L('Practise out loud', '大声练习')}</h3>
    <div class="ivbox">${q ? `<p class="ivq">${esc(L(q[0], q[1]))}</p><p class="small"><b>${L('They are checking: ', '考察的是：')}</b>${esc(L(q[2], q[3]))} · <b>${L('How to answer: ', '怎么答：')}</b>${esc(L(q[4], q[5]))}</p><p class="timer2" id="ivtimer">2:00</p>` : `<p class="small mute">${L('Press the button for a random question, answer out loud in under 2 minutes, then check yourself.', '点按钮抽一道题，大声在 2 分钟内回答，再自查。')}</p>`}
    <div class="acts"><button type="button" class="btn pri" id="ivnext">${q ? L('Next question', '下一题') : L('Give me a question', '给我一道题')}</button>${q ? `<button type="button" class="btn" id="ivstart">${L('Start the 2-minute timer', '开始 2 分钟计时')}</button>` : ''}${q && window.MediaRecorder && navigator.mediaDevices ? `<button type="button" class="btn" id="ivrec">${ui.rec ? L('Stop recording', '停止录音') : L('Record my answer', '录下我的回答')}</button>` : ''}</div>
    <div id="ivplay"></div>
    ${q ? `<p class="small">${L('Check yourself: clear structure? One example with a number? Linked back to this programme? Under 2 minutes?', '自查：结构清楚吗？有带数字的例子吗？连回这个项目了吗？2 分钟以内吗？')}</p>` : ''}</div>
    <p class="small mute">${L('Recordings stay on your device and are not uploaded.', '录音只在你的设备上，不会上传。')}</p>
    <h3>${L('All questions to prepare', '要准备的全部问题')}</h3>
    <ol class="ivlist">${pool.map((x, i) => `<li>${tick('iv-' + i, `<b>${esc(L(x[0], x[1]))}</b>`)}<p class="small mute">${esc(L(x[4], x[5]))}</p></li>`).join('')}</ol>`;
}

// 10 · internships, jobs and passes
const SRC_PASS = {ica: 'https://www.ica.gov.sg/reside/STP', momStu: 'https://www.mom.gov.sg/passes-and-permits/work-pass-exemption-for-foreign-students', momLtvp: 'https://www.mom.gov.sg/passes-and-permits/work-passes-for-holders-of-long-term-visit-passes-issued-by-ica', ihl: 'https://www.ica.gov.sg/visitor/studentpass/ihl',
  icaLtvp: 'https://www.ica.gov.sg/reside/LTVP/apply', momFam: 'https://www.mom.gov.sg/passes-and-permits/employment-pass/passes-for-family'};
function passGuide() {
  if (P.rtw === 'citizen') return `<p>${L('As a citizen or PR you can study, intern and work without any pass.', '你是公民或 PR，读书、实习、工作都不用准证。')}</p>`;
  const a = (u, tx) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(tx)}</a>`;
  const rows = [
    [L('Full-time master\'s', '读全日制硕士'), L('Yes. The university helps you apply.', '可以，学校协助你申请。'), L('Yes. You don\'t need a Student\'s Pass while your LTVP is valid. If it expires or is cancelled halfway, you must apply for one.', '可以，LTVP 有效期内不用学生准证；中途到期或被取消，就要改办学生准证。'), L('Same as the column on the left.', '和左边一样。')],
    [L('Internship and part-time work', '实习和兼职'), L('No work pass needed in vacations, for up to 16 hours a week in term, or for an internship that the university runs and that counts towards your degree. That is why companies prefer it.', '假期、学期中每周 16 小时以内、或学校安排并计入毕业要求的实习，都不用办工作准证。所以公司更愿意要。'), L('Not on the LTVP alone. You need a Letter of Consent. Ask for a Pre-approved LOC when you apply for or renew the LTVP: then a company has nothing to do.', '光有 LTVP 不行，要有 LOC（同意书）。申请或续签 LTVP 时一起申请 PLOC（预先批准的 LOC），公司就什么都不用办。'), L('Not allowed, unless a company applies for a work pass for you. Almost none will for an intern.', '不行，除非公司专门给你办工作准证。为实习生办的公司极少。')],
    [L('Part-time evening master\'s', '读晚上的非全日制'), L('No Student\'s Pass for part-time courses.', '非全日制不能办学生准证。'), L('Yes. With a Pre-approved LOC you could even work in the day and study at night, but the MITB internship is for full-time students only.', '可以。有 PLOC 甚至能白天上班、晚上读书，但 MITB 的实习只给全日制学生。'), L('Yes, but without the right to work.', '可以，但不能工作。')],
    [L('After graduating', '毕业以后'), L('Up to one year on a job-search LTVP (no work on it), then the employer applies for an EP or S Pass.', '可以申请最长一年找工作的 LTVP（不能用它上班），找到工作由公司办 EP 或 S Pass。'), L('You stay on your LTVP and work with the LOC: no salary minimum, quota or levy.', '继续用 LTVP，凭 LOC 上班：没有工资门槛，公司不占名额、不交外劳税。'), L('The employer applies for an EP or S Pass, like for other foreigners.', '和其他外国人一样，由公司办 EP 或 S Pass。')],
  ];
  const mine = P.rtw === 'ltvp' ? 2 : 0;
  // through parents, both ICA (LTVP) and MOM (Dependant's Pass) stop at 21; a spouse's route has no age limit
  const b = /^(\d{4})-(\d{2})/.exec(P.birth || ''), d0 = targetIntake().d, age = b && d0 ? Math.floor((d0.getFullYear() * 12 + d0.getMonth() - (+b[1] * 12 + +b[2] - 1)) / 12) : null;
  const fam = P.rtw === 'ltvp' ? '' : age != null && age >= 21
    ? L(`<b>Is a family pass open to you?</b> Through parents, an LTVP or Dependant's Pass is generally only for unmarried children under 21. You will be ${age} when the programme starts, so what is left is a spouse: one who is a citizen or PR, or one who holds an EP or S Pass. With neither, take the Student's Pass.`,
      `<b>先看家属准证你能不能拿：</b>跟着父母的 LTVP 或 DP，一般只给未满 21 岁、未婚的子女。你入学时 ${age} 岁，所以只剩配偶这条路：配偶是公民或 PR，或者配偶拿 EP 或 S Pass。两种都不是，就办学生准证。`)
    : L("<b>Is a family pass open to you?</b> Through parents, an LTVP or Dependant's Pass is generally only for unmarried children under 21.", '<b>先看家属准证你能不能拿：</b>跟着父母的 LTVP 或 DP，一般只给未满 21 岁、未婚的子女。');
  return `${fam ? `<p>${fam}</p>` : ''}<div class="scroll"><table class="ptab"><thead><tr><th></th><th>${L('Student\'s Pass', '学生准证')}</th><th>${L('LTVP: spouse is a citizen or PR', 'LTVP：配偶是公民或 PR')}</th><th>${L('LTVP or Dependant\'s Pass: spouse on a work pass, or parents (under 21 only)', 'LTVP 或 DP：配偶拿工作准证，或跟着父母（未满 21 岁）')}</th></tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td${i === mine ? ' class="me"' : ''}>${esc(c)}</td>` : `<th>${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="hint ok">${L('<b>Which to choose.</b> LTVP because your spouse is a citizen or PR: keep it and get the Pre-approved LOC before term starts; it is the easiest pass for interning and working. LTVP or DP through parents or a spouse on a work pass: take the Student\'s Pass for a full-time master\'s, or you will not be able to intern.', '<b>怎么选：</b>LTVP 是因为配偶是公民或 PR 的，留着它，开学前把 PLOC 办好，实习和上班都最省事。LTVP 或 DP 是跟着父母、或跟着拿工作准证的配偶的，读全日制就换学生准证，不然没法实习。')}</p>
    <p class="hint">${L('You would normally hold one pass at a time, so changing to a Student\'s Pass can mean giving up the LTVP. Ask ICA and the university\'s admissions office about your own case before you decide.', '一般同一时间只能拿一种准证，换成学生准证可能要放弃 LTVP。决定前把你的具体情况问清楚 ICA 和学校招生处。')}</p>
    <p class="small mute">${L('Sources', '来源')}: ${a(SRC_PASS.ica, L('ICA, Student\'s Pass', 'ICA 学生准证'))} · ${a(SRC_PASS.momStu, L('MOM, foreign students working', 'MOM 外国学生工作规定'))} · ${a(SRC_PASS.momLtvp, L('MOM, LTVP holders working', 'MOM：LTVP 持有人工作'))} · ${a(SRC_PASS.ihl, L('ICA, job-search LTVP after graduating', 'ICA 毕业后找工作的 LTVP'))} · ${a(SRC_PASS.icaLtvp, L('ICA, who can get an LTVP', 'ICA：谁能申请 LTVP'))} · ${a(SRC_PASS.momFam, L('MOM, passes for family', 'MOM：家属准证'))}</p>`;
}
function secJobs() {
  const smuIntern = SD && SD.extra ? SD.extra.map(T2).filter((x) => /intern|实习/i.test(x)) : [], tk = trackFor(), n = tk && CTX && CTX.tk ? CTX.tk[tk.k] : null;
  const titles = tk ? tk.q : SEARCH_BY_TYPE[PTK] || [], zhU = (P.langs || []).some((x) => /mandarin|chinese|中文|普通话|cantonese|粤/i.test(x)) || has('langs', 'Mandarin');
  const rows = [...titles.map((x) => [x, x]), ...(zhU && titles.length ? [[L(`${titles[0]}, Mandarin needed`, `${titles[0]}（要会中文的）`), 'mandarin ' + titles[0]]] : []), ...(titles.length ? [[L(`${titles[0]} internship`, `${titles[0]} 实习`), titles[0] + ' intern']] : [])];
  const big = tk ? EMPL.employerLinks(tk.big, tk.kw, IND.k === 'aviation' ? 'aviation' : '') : [];
  return `${internGuide()}<h3>${tk ? L(`Jobs this track leads to: ${tk.en}`, `「${tk.zh}」方向能找的工作`) : L('Where to look', '去哪找')}</h3>
    ${n ? `<p>${esc(L(`Today: ${fmt(n[0])} jobs on company sites that you could apply to, ${fmt(n[1])} similar ads on the market${n[2] ? `, median pay S$${fmt(n[2])} a month` : ''}.`, `今天：公司官网你能投 ${fmt(n[0])} 个，市场上同类广告 ${fmt(n[1])} 个${n[2] ? `，中位月薪 S$${fmt(n[2])}` : ''}。`))}</p>` : ''}
    ${rows.length ? `<p class="small mute">${L('One click opens today\'s results in Singapore:', '点开就是今天新加坡的搜索结果：')}</p><div class="find">${rows.map(([lb, q]) => `<div class="fr"><b>${esc(lb)}</b>${linkRow(siteLinks(q))}</div>`).join('')}</div>` : ''}
    ${big.length ? `<p class="small" style="margin-top:12px"><b>${L('Large employers that hire on their own sites', '自己官网招人的大公司')}</b></p>${linkRow(big.map(([, en, zh, u]) => [L(en, zh), u]))}` : ''}
    <div class="acts"><button type="button" class="btn pri" id="seejobs">${tk ? L('See the list of open jobs for this track (main page)', '看这个方向正在招的职位清单（主页）') : L('See the jobs this programme leads to (main page)', '看这个项目对应的职位（主页）')}</button></div>
    <h3>${L('How to go about it', '怎么找')}</h3><ul>
    <li>${L('Start in the first term: big firms recruit interns and graduates months ahead, many between August and November.', '第一学期就开始：大公司提前几个月招实习生和毕业生，很多在 8 到 11 月。')}</li>
    ${smuIntern.map((x) => `<li>${esc(x)}</li>`).join('')}
    <li>${P.rtw === 'citizen' ? L('Where to look: the school\'s career portal and coaches, MyCareersFuture, LinkedIn, company graduate programmes, career fairs.', '去哪找：学校的就业平台和职业顾问、MyCareersFuture、LinkedIn、公司的毕业生项目、招聘会。') : L('Where to apply: the school\'s career portal and coaches, LinkedIn, JobStreet, company sites, career fairs. On the government portal MyCareersFuture only citizens and PRs can apply.', '去哪投：学校的就业平台和职业顾问、LinkedIn、JobStreet、公司官网、招聘会。政府网站 MyCareersFuture 只有公民和 PR 能申请。')}</li>
    <li>${L('Each week: about 5 tailored applications, 2 messages to alumni on LinkedIn, and track everything in one sheet.', '每周：约 5 份针对性申请、在 LinkedIn 联系 2 位校友，所有进度记在一张表里。')}</li></ul>
    <h3 id="passes">${L('Studying, interning, working: which pass', '读书、实习、工作：用哪种准证')}</h3>${passGuide()}`;
}

// ---------- page assembly ----------
const ui = {trkOpen: null, help: '', need: false, feedAll: false, ytAll: false, plan: '', planAll: false, tcv: true, restore: null, cvpaste: '', ivq: null, rec: false, coursePaste: '', askOpen: true};
const SECS = [['gap', ['Where you stand', '差距检查'], secGap], ['time', ['Timeline', '时间表'], secTime], ['docs', ['Documents', '材料清单'], secDocs], ['cv', ['CV', '简历'], secCV], ['ps', ['Personal statements', '个人陈述'], secPS], ['ref', ['Referees', '推荐人'], secRef],
  ['proj', ['Projects to build', '要打造的项目'], secProj], ['test', ['Admission test', '入学考试'], secTest], ['iv', ['Interview', '面试'], secIv], ['jobs', ['After you get in: internships, jobs and passes', '录取后：找实习、找工作、用哪种准证'], secJobs]];
function render() {
  PT = PTYPES[PTK = ptypeOf(PR)];
  SD = SMU[PR.id] || null;
  WT = WATCH && WATCH.progs ? WATCH.progs[PR.id] || null : null;
  if (SD && WT && WT.hash && WT.periods && WT.periods.length) {
    const off = (m, intake) => (m >= intake ? -1 : 0);
    SD = {...SD, win: WT.periods.map((p) => ({m: p.intake, o: [p.o[0], p.o[1], off(p.o[0], p.intake)], c: [p.c[0], p.c[1], off(p.c[0], p.intake)], rounds: (SMU[PR.id].win.find((w) => w.m === p.intake) || {}).rounds, src: 'watch'}))};
  }
  IND = industryOf(P.job);
  document.title = `${L('Application prep', '申请准备')}: ${PR.name}`;
  $('main').innerHTML = secHead() + trackPicker() + `<section class="box" id="s-plan">${secPlan()}</section><div id="b-tcv">${targetBox()}</div><section class="box" id="s-feed">${feedBox()}</section>` + secAsk() + `<div id="prog"></div><nav class="toc" aria-label="${L('Sections', '目录')}"><a href="#s-plan">${L('Plan', '准备计划')}</a>${SECS.map(([k, t], i) => `<a href="#s-${k}">${i + 1}. ${esc(L(t[0], t[1]))}</a>`).join('')}</nav>` +
    SECS.map(([k, t, f], i) => `<section class="sec" id="s-${k}"><h2><span class="num">${i + 1}</span>${esc(L(t[0], t[1]))}</h2><div id="b-${k}">${f()}</div></section>`).join('');
  progress();
}
function rerender(k) { const s = SECS.find((x) => x[0] === k); $('b-' + k).innerHTML = s[2](); progress(); }
function applyLang() {
  document.documentElement.lang = ZH() ? 'zh-CN' : 'en';
  $('lang').textContent = ZH() ? 'English' : '中文';
  document.querySelectorAll('[data-en]').forEach((e) => { e.textContent = ZH() ? e.dataset.zh : e.dataset.en; });
}
function setByPath(obj, path, val) { const ks = path.split('.'); let o = obj; for (let i = 0; i < ks.length - 1; i++) o = o[isNaN(ks[i]) ? ks[i] : +ks[i]]; o[ks[ks.length - 1]] = val; }

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'progsel') { const id = t.value; PR = S.programmes.find((p) => p.id === id); history.replaceState(null, '', '?p=' + encodeURIComponent(id)); ui.ivq = null; render(); window.scrollTo(0, 0); return; }
  if (t.id === 'intake') { P.intake = t.value; saveProfile(); render(); return; }
  if (t.id === 'wstart') { P.wstart = t.value; saveProfile(); ['gap', 'time'].forEach(rerender); refreshOut(); return; }
  if (t.dataset.csel) {
    const cur = ((P.courseSel || {})[selKey()] || pickCourses().map(courseKey)).filter((k) => k !== t.dataset.csel);
    const next = t.checked ? [...cur, t.dataset.csel].slice(-2) : cur;
    P.courseSel = {...(P.courseSel || {}), [selKey()]: next}; saveProfile(); refreshOut(); return;
  }
  if (t.dataset.tick) { TICKS[tickId(t.dataset.tick)] = t.checked; if (!t.checked) delete TICKS[tickId(t.dataset.tick)]; save(TKEY, TICKS); progress(); }
});
let jobTimer = null, courseTimer = null, outTimer = null;
function refreshOut() { ['cv', 'ps', 'ref', 'iv'].forEach(rerender); $('b-tcv').innerHTML = targetBox(); }
let numTimer = null;
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'job') { P.job = t.value; clearTimeout(jobTimer); jobTimer = setTimeout(() => { saveProfile(); const keep = document.activeElement && document.activeElement.id === 'job'; const pos = t.selectionStart; IND = industryOf(P.job); $('indhint').innerHTML = indHint(); $('qchips').innerHTML = qChips(); ['gap', 'time', 'proj'].forEach(rerender); refreshOut(); if (keep) { $('job').focus(); try { $('job').setSelectionRange(pos, pos); } catch (err) { /* ignore */ } } }, 600); return; }
  if (t.dataset.fnote) { feedHold(); feedState().note[t.dataset.fnote] = t.value; saveA(); return; }
  if (t.dataset.pn) { planState().n[t.dataset.pn] = t.value; saveA(); clearTimeout(numTimer); numTimer = setTimeout(() => { if (planDone('dat3')) planSync(); refreshOut(); }, 450); return; }
  if (t.dataset.a) { A[t.dataset.a] = t.value; saveA(); clearTimeout(outTimer); outTimer = setTimeout(refreshOut, 450); return; }
  if (t.id === 'courses') { ui.coursePaste = t.value; clearTimeout(courseTimer); courseTimer = setTimeout(() => { const cs = parseCourses(t.value); if (cs.length) { P.courses = cs; saveProfile(); } $('coursesum').innerHTML = courseSummary(); refreshOut(); }, 700); return; }
  if (t.id === 'cvtext') ui.cvpaste = t.value;
});
document.addEventListener('toggle', (e) => { const id = e.target && e.target.id; if (id === 'askbox') ui.askOpen = e.target.open; if (id === 'tcvbox') ui.tcv = e.target.open; if (id === 'planall') ui.planAll = e.target.open; if (id === 'needbox') ui.need = e.target.open; if (id === 'feedall') ui.feedAll = e.target.open; if (id === 'ytall') ui.ytAll = e.target.open; if (id === 'trackbox') ui.trkOpen = e.target.open; }, true);
let ivTimer = null, rec = null, chunks = [];
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) { if (e.target.closest('#s-feed .now a')) { feedHold(); saveA(); } return; }
  if (b.dataset.pl) { planClick(b); return; }
  if (b.dataset.fd) { feedClick(b); return; }
  if (b.dataset.track) { const y = window.scrollY; ui.trkOpen = true; ui.plan = ''; qSet('track', b.dataset.track); saveA(); ui.ivq = null; history.replaceState(null, '', `?p=${encodeURIComponent(PR.id)}&t=${b.dataset.track}`); render(); window.scrollTo(0, y); const on = document.querySelector('.tkc.on'); if (on) on.focus({preventScroll: true}); return; }
  if (b.id === 'lang') { LANG = ZH() ? 'en' : 'zh'; try { localStorage.setItem('sg-lang', LANG); } catch (err) { /* private mode */ } applyLang(); render(); return; }
  if (b.id === 'setplan') { P.plan = PR.id; saveProfile(); render(); return; }
  if (b.id === 'cvprint') { window.print(); return; }
  if (b.dataset.copy) { const el = $(b.dataset.copy); try { await navigator.clipboard.writeText(el.value); b.textContent = L('Copied', '已复制'); } catch (err) { el.select(); b.textContent = L('Selected: press Ctrl/Cmd+C', '已选中：按 Ctrl/Cmd+C 复制'); } return; }
  if (b.dataset.copyout || b.id === 'cvcopy') { const el = b.id === 'cvcopy' ? null : $(b.dataset.copyout); const txt = el ? [...el.querySelectorAll('p')].map((x) => x.textContent).join('\n\n') || el.textContent : cvText(); try { await navigator.clipboard.writeText(txt); b.textContent = L('Copied', '已复制'); } catch (err) { b.textContent = L('Select the text to copy', '请手动选中复制'); } return; }
  if (b.classList.contains('qc')) {
    const k = b.dataset.q, v = b.dataset.v, mode = b.dataset.mode;
    let cur = k === 'abil' ? abilities() : k === 'ps2' ? (one('ps2') || ps2Default()) : qGet(k);
    if (mode === 'single') cur = cur === v && !['ps2', 'ref1t', 'ref2', 'pron'].includes(k) ? '' : v;
    else { cur = Array.isArray(cur) ? cur.slice() : []; if (cur.includes(v)) cur = cur.filter((x) => x !== v); else if (mode === 'two' && cur.length >= 2) cur = [cur[0], v]; else cur.push(v); }
    qSet(k, cur); saveA(); $('qchips').innerHTML = qChips(); refreshOut();
    const again = document.querySelector(`.qc[data-q="${k}"][data-v="${CSS.escape(v)}"]`); if (again) again.focus();
    return;
  }
  if (b.id === 'cvrun') { ui.cvpaste = $('cvtext').value; $('cvout').innerHTML = cvReport(ui.cvpaste); return; }
  if (b.id === 'ivnext') { clearInterval(ivTimer); ui.ivq = Math.floor(Math.random() * ivPool().length); rerender('iv'); return; }
  if (b.id === 'ivstart') { clearInterval(ivTimer); let left = 120; const el = $('ivtimer'); ivTimer = setInterval(() => { left--; if (!el.isConnected) return clearInterval(ivTimer); el.textContent = `${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`; el.classList.toggle('low', left <= 15); if (left <= 0) clearInterval(ivTimer); }, 1000); return; }
  if (b.id === 'ivrec') {
    if (ui.rec && rec) { rec.stop(); ui.rec = false; b.textContent = L('Record my answer', '录下我的回答'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio: true});
      chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = (ev) => chunks.push(ev.data);
      rec.onstop = () => { stream.getTracks().forEach((tr) => tr.stop()); const url = URL.createObjectURL(new Blob(chunks, {type: rec.mimeType || 'audio/webm'})); $('ivplay').innerHTML = `<audio controls src="${url}"></audio>`; };
      rec.start(); ui.rec = true; b.textContent = L('Stop recording', '停止录音');
    } catch (err) { $('ivplay').innerHTML = `<p class="small mute">${L('The microphone is not available in this browser.', '这个浏览器用不了麦克风。')}</p>`; }
    return;
  }
  if (b.id === 'seejobs') { P.plan = PR.id; saveProfile(); const tk = trackFor(); location.href = `index.html${tk ? '?d=t:' + tk.k : ''}#s-jobs`; }
});

// first visit: carry over what the page already knows
function ansInit() {
  let ch = false;
  const set = (k, v) => { if (A[k] == null && v) { A[k] = v; ch = true; } };
  set('name', CVC.name); set('email', CVC.email); set('phone', CVC.phone); set('city', CVC.place); set('link', CVC.links);
  const norm = (x) => ({'中文': 'Mandarin', '普通话': 'Mandarin', '汉语': 'Mandarin', '国语': 'Mandarin', '华语': 'Mandarin', '粤语': 'Cantonese', '广东话': 'Cantonese', '日语': 'Japanese', '韩语': 'Korean', '马来语': 'Malay', 'bahasa indonesia': 'Indonesian'})[String(x).trim().toLowerCase()] || ({'中文': 'Mandarin', '普通话': 'Mandarin', '粤语': 'Cantonese', '广东话': 'Cantonese'})[String(x).trim()] || cap(String(x).trim().toLowerCase());
  if (A.langs == null && Array.isArray(P.langs) && P.langs.length) { A.langs = [...new Set(P.langs.map(norm).filter(Boolean))]; ch = true; }
  if (A.tools == null && Array.isArray(P.skills)) { A.tools = P.skills.filter((x) => Q.tools.includes(x)); ch = true; }
  if (A.why == null) { A.why = ['sg', 'courses', 'intern']; ch = true; }
  if (ch) saveA();
}
async function boot() {
  applyLang();
  P = load(PKEY, {}) || {};
  CTX = load(CKEY, null);
  TICKS = load(TKEY, {}) || {};
  ES = load(EKEY, {}) || {};
  ES2 = load(E2KEY, {}) || {};
  CVS = load(CVSKEY, {}) || {};
  CVC = load(CVCKEY, null) || {};
  A = load(AKEY, {}) || {};
  // the day's figures: official pages, what adverts ask for, open internships. The page works without any of them
  [WATCH, LEARN, INTERNS] = await Promise.all(['watch', 'learn', 'interns'].map((f) => fetch(`data/${f}.json`, {cache: 'no-cache'}).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
  try { const r = await fetch('data/static.json'); S = await r.json(); } catch (e) { $('main').innerHTML = `<p>${L('The page data did not load. Please reload.', '数据没能载入，请刷新页面。')}</p>`; return; }
  const usp = new URLSearchParams(location.search), q = usp.get('p');
  PR = S.programmes.find((p) => p.id === q) || S.programmes.find((p) => p.id === P.plan) || S.programmes.find((p) => p.id === 'smu-master-of-it-in-business-mitb') || S.programmes[0];
  // older versions kept one CV and one set of essay notes for every programme: move them to the chosen plan
  const old = load(CVKEY, null), home = P.plan || PR.id;
  if (old) {
    CONTACT.forEach((k) => { if (old[k] && !CVC[k]) CVC[k] = old[k]; });
    const {name, email, phone, place, links, ...body} = old;
    const touched = body.summary || body.certs || (body.exp || []).some((e) => e.bullets || e.org) || (body.proj || []).some((e) => e.name || e.bullets) || (body.edu || []).some((e) => e.notes || e.dates);
    if (touched && !CVS[home]) { CVS[home] = body; save(CVSKEY, CVS); }
    save(CVCKEY, CVC); localStorage.removeItem(CVKEY);
  }
  ansInit();
  planReadLink();
  addEventListener('hashchange', () => { if (/^#b=/.test(location.hash)) location.reload(); });   // a progress link opened in the same tab
  // set once by a link: "this site is my own project", and where the reader keeps the work log
  if (usp.get('own') === 'site' || logUrl(usp.get('log'))) {
    if (usp.get('own') === 'site') planState().own = 'site';
    if (logUrl(usp.get('log'))) planState().n.logUrl = logUrl(usp.get('log'));
    saveA();
    const q = new URLSearchParams(location.search); q.delete('own'); q.delete('log');
    history.replaceState(null, '', `${location.pathname}?${q}${location.hash}`);
  }
  // a link from the main page can carry the track to prepare for
  if (isMitb() && TRACK_PACK[normTrack(usp.get('t'))]) { qSet('track', normTrack(usp.get('t'))); saveA(); }
  render();
  if (location.hash) { const el = $(location.hash.slice(1)); if (el) el.scrollIntoView(); }
}
boot();
