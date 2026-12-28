// ---------- application prep: one programme, from where you stand to the first job ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let LANG = 'en';
try { LANG = localStorage.getItem('sg-lang') || 'en'; } catch (e) { LANG = 'en'; }
const ZH = () => LANG === 'zh';
const L = (en, zh) => (ZH() ? zh : en);
const T2 = (pair) => (pair ? (ZH() ? pair[1] : pair[0]) : '');
const PKEY = 'sg-report-profile', CKEY = 'sg-report-ctx', TKEY = 'sg-prep-ticks', CVKEY = 'sg-cv', EKEY = 'sg-essay', CVSKEY = 'sg-cvs', CVCKEY = 'sg-cv-contact', E2KEY = 'sg-essay2';
const MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = {jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12};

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
  const sc = String(P.score || '').trim(), m = /\d+(?:\.\d+)?/.exec(sc), n = m ? m[0] : '', v = m ? +n : NaN;
  if (!sc) return '';
  if (/curtin/i.test(P.school || '') && v > 5 && v <= 100) return {txt: `CWA ${n}/100`, term: 'CWA'};
  if (P.scale === 'wam' || /wam/i.test(sc) || (AU.test(P.school || '') && v > 40 && v <= 100)) return {txt: `WAM ${n}/100`, term: 'WAM'};
  const of = /\/\s*([45])(?:\.0+)?\s*$/.exec(sc);
  if ((P.scale === 'gpa4' || (of && of[1] === '4')) && v <= 4) return {txt: `GPA ${n}/4.0`, term: 'GPA'};
  if ((P.scale === 'gpa5' || (of && of[1] === '5')) && v <= 5) return {txt: `GPA ${n}/5.0`, term: 'GPA'};
  return {txt: sc};
}
// ---------- the courses on your transcript ----------
// paste from a transcript: lines with a course code (e.g. "FNCE2000 Introduction to Finance Principles 25.0 9 93") or "Course title 85"
const NOT_COURSE = /\b(university|bachelor|master of|award|conferred|registrar|weighted average|good standing|total credits|page \d|end of|this pdf|grading system|student number|date of issue)\b/i;
function parseCourses(text) {
  const rows = String(text || '').split(/\n+/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const coded = rows.some((x) => /\b[A-Z]{2,5}\s?\d{3,5}[A-Z]?\b/.test(x));
  const out = [];
  let lastCoded = false, year = '';
  for (const line of rows) {
    const y = /^(20\d\d)\b(?!\d)/.exec(line); if (y && line.length < 24) year = y[1];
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
    out.push({code: cm ? cm[1] + cm[2] : '', title, mark: mark != null && (coded ? ints.length >= 1 : true) ? mark : null, ...(year && coded ? {year} : {})});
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
const majorKind = () => TRK.majorKindOf(P.major);

// ---------- ticks (progress) ----------
const tickId = (id) => `${PR.id}|${id}`;
const isTicked = (id) => !!TICKS[tickId(id)];
function tick(id, label, extraCls = '') {
  return `<label class="tk ${extraCls}"><input type="checkbox" data-tick="${esc(id)}" ${isTicked(id) ? 'checked' : ''}> <span>${label}</span></label>`;
}

// ---------- texts shared by the sections ----------
function fill(s, lang) {
  const zh = lang ? lang === 'zh' : ZH(), pk = (pair) => (zh ? pair[1] : pair[0]);
  return String(s).replace(/\{IND\}/g, zh ? IND.zh : IND.en).replace(/\{Q\}/g, pk(IND.q)).replace(/\{WORK\}/g, pk(IND.work)).replace(/\{CO\}/g, pk(IND.co));
}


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

function watchNote() {
  if (!WATCH || !WATCH.checked) return '';
  const when = WATCH.checked.slice(0, 10);
  if (!WT) return PR.uni === 'SMU' ? '' : (WATCH.alive && [404, 410].includes(WATCH.alive[PR.id])) ? `<p class="hint warn">${esc(L(`The official page did not open in the weekly check (${when}); the link may have moved.`, `每周自动检查时（${when}）官网打不开，链接可能换了。`))}</p>` : '';
  if (!WT.hash) return `<p class="hint">${esc(L(`The weekly check could not read the official page (${when}).`, `每周自动检查（${when}）没能读到官网内容。`))}</p>`;
  const changed = WT.changed && WT.changed > '2026-12-31';
  return `<p class="hint ${changed ? 'warn' : 'ok'}">${esc(changed ? L(`The official "How to Apply" text changed on ${WT.changed}: read the new text below and check the dates and documents.`, `官网"How to Apply"内容在 ${WT.changed} 有变化：请看下面的新原文，核对日期和材料。`) : L(`Checked automatically against the official page every week (last ${WT.seen}); no change since ${WT.first}.`, `每周自动和官网核对（上次 ${WT.seen}），自 ${WT.first} 起没有变化。`))}</p>
    ${changed ? `<details class="box"><summary>${L('Official text now (English)', '官网现在的原文（英文）')}</summary><p class="small" style="white-space:pre-line">${esc(WT.text)}</p></details>` : ''}`;
}


const scoreNum = () => { const m = /\d+(?:\.\d+)?/.exec(String(P.score || '')); return m ? +m[0] : NaN; };
function ps2Default() { const v = scoreNum(); return (isFinite(v) && v < 75) || (PTK === 'itbiz' && majorKind() === 'biz') ? 'talent' : 'weak'; }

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
  const lead = P.rtw === 'ltvp' ? L('<b>Your LTVP because your spouse is a citizen or PR: keep it</b> and get the Pre-approved Letter of Consent before term starts. Then a company has nothing to arrange.', '<b>LTVP 是因为配偶是公民或 PR：留着它</b>，开学前把 PLOC（预先批准的同意书）办好，公司就什么都不用办。')
    : L('<b>The Student\'s Pass.</b> The university helps you get it, and an internship that the university runs and that counts towards the degree needs no work pass, so companies prefer it. After graduating you can stay up to a year to look for work, then the employer applies for an EP.', '<b>用学生准证。</b>学校帮你办；学校安排、算学分的实习不用另办工作准证，公司最愿意收。毕业后可以留一年找工作，找到了由公司办 EP。');
  return `<p>${lead}</p>${fam ? `<p class="small">${fam}</p>` : ''}<details class="dr"><summary>${L('The three passes side by side', '三种准证怎么比')}</summary><div class="scroll"><table class="ptab"><thead><tr><th></th><th>${L('Student\'s Pass', '学生准证')}</th><th>${L('LTVP: spouse is a citizen or PR', 'LTVP：配偶是公民或 PR')}</th><th>${L('LTVP or Dependant\'s Pass: spouse on a work pass, or parents (under 21 only)', 'LTVP 或 DP：配偶拿工作准证，或跟着父母（未满 21 岁）')}</th></tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td${i === mine ? ' class="me"' : ''}>${esc(c)}</td>` : `<th>${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="hint ok">${L('<b>Which to choose.</b> LTVP because your spouse is a citizen or PR: keep it and get the Pre-approved LOC before term starts; it is the easiest pass for interning and working. LTVP or DP through parents or a spouse on a work pass: take the Student\'s Pass for a full-time master\'s, or you will not be able to intern.', '<b>怎么选：</b>LTVP 是因为配偶是公民或 PR 的，留着它，开学前把 PLOC 办好，实习和上班都最省事。LTVP 或 DP 是跟着父母、或跟着拿工作准证的配偶的，读全日制就换学生准证，不然没法实习。')}</p>
    <p class="hint">${L('You would normally hold one pass at a time, so changing to a Student\'s Pass can mean giving up the LTVP. Ask ICA and the university\'s admissions office about your own case before you decide.', '一般同一时间只能拿一种准证，换成学生准证可能要放弃 LTVP。决定前把你的具体情况问清楚 ICA 和学校招生处。')}</p>
    <p class="small mute">${L('Sources', '来源')}: ${a(SRC_PASS.ica, L('ICA, Student\'s Pass', 'ICA 学生准证'))} · ${a(SRC_PASS.momStu, L('MOM, foreign students working', 'MOM 外国学生工作规定'))} · ${a(SRC_PASS.momLtvp, L('MOM, LTVP holders working', 'MOM：LTVP 持有人工作'))} · ${a(SRC_PASS.ihl, L('ICA, job-search LTVP after graduating', 'ICA 毕业后找工作的 LTVP'))} · ${a(SRC_PASS.icaLtvp, L('ICA, who can get an LTVP', 'ICA：谁能申请 LTVP'))} · ${a(SRC_PASS.momFam, L('MOM, passes for family', 'MOM：家属准证'))}</p></details>`;
}

// ---------- the page: the CV, changes on request, and four short parts that open one at a time ----------
const ui = {reply: '', hist: [], can: false, open: '', focusLine: '', fresh: '', drop: 0, over: false};
const PARTS = [
  ['prep', () => { const ls = prepTimes(prepList()), left = ls.filter((g) => !g.done), first = left.find((g) => !g.from); return [L('What to prepare, and how', '要准备什么，怎么准备'), left.length ? L(`${left.length} things${first ? `, start with: ${pname(first.k)[0]}` : ''}`, `${left.length} 件${first ? `，先做：${pname(first.k)[1]}` : ''}`) : L('all ready', '都准备好了')]; }, secPrep],
  ['docs', () => { const w = windowFor(targetIntake().d); return [L('Application documents', '申请材料'), L(`drafts included, open from ${ymd(w.open)}`, `草稿都写好了，${ymd(w.open)}开始交`)]; }, secDocs],
  ['after', () => [L('After you get in: internship, job, pass', '录取后：找实习、找工作、用哪种准证'), L(`first applications: ${ym(internWindows(targetIntake().d)[0].from)}`, `${ym(internWindows(targetIntake().d)[0].from)}就开始投`)], secAfter],
  ['len', () => [L('One year or one and a half?', '读一年还是一年半？'), L('one and a half; and how to intern at two companies', '选一年半；怎么在两家公司实习')], () => secLen(), () => isMitb()],
];
const partsOn = () => PARTS.filter((p) => !p[3] || p[3]());
function secHead() {
  const tk = trackFor(), d = targetIntake().d;
  const groups = ['SMU', 'NUS', 'NTU', 'SUTD', 'SIT', 'SUSS'].concat([...new Set(S.programmes.map((p) => p.uni))].filter((u) => !['SMU', 'NUS', 'NTU', 'SUTD', 'SIT', 'SUSS'].includes(u)))
    .map((u) => { const ps = S.programmes.filter((p) => p.uni === u); return ps.length ? `<optgroup label="${esc(u)}">${ps.map((p) => `<option value="${esc(p.id)}" ${p.id === PR.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>` : ''; }).join('');
  return `<div class="phead"><h1>${tk ? `MITB · ${esc(L(tk.en, tk.zh))}` : esc(PR.name)}</h1><p class="mute">${esc(PR.uni)} · ${L(`starting ${ym(d)}`, `${ym(d)}入学`)}</p>
    <details class="sw" ${ui.sw ? 'open' : ''} id="swbox"><summary>${L('Another direction or programme', '换方向或换项目')}</summary>
      ${isMitb() ? `<div class="qcs">${TRK.MITB_TRACKS.map((t) => `<button type="button" class="qc${t.k === tk.k ? ' on' : ''}" data-track="${t.k}" aria-pressed="${t.k === tk.k}">${esc(L(t.en, t.zh))}</button>`).join('')}</div>` : ''}
      <label class="f w"><span>${L('Programme', '项目')}</span><select id="progsel">${groups}</select></label></details></div>`;
}
const partHtml = (p) => { const [t, sub] = p[1](), on = ui.part === p[0]; return `<details class="part" id="s-${p[0]}" data-part="${p[0]}" ${on ? 'open' : ''}><summary><span class="pt">${esc(t)}</span><span class="small mute">${esc(sub)}</span></summary><div class="pb" id="b-${p[0]}">${on ? p[2]() : ''}</div></details>`; };
function render() {
  PT = PTYPES[PTK = ptypeOf(PR)];
  SD = SMU[PR.id] || null;
  WT = WATCH && WATCH.progs ? WATCH.progs[PR.id] || null : null;
  if (SD && WT && WT.hash && WT.periods && WT.periods.length) {
    const off = (m, intake) => (m >= intake ? -1 : 0);
    SD = {...SD, win: WT.periods.map((p) => ({m: p.intake, o: [p.o[0], p.o[1], off(p.o[0], p.intake)], c: [p.c[0], p.c[1], off(p.c[0], p.intake)], rounds: (SMU[PR.id].win.find((w) => w.m === p.intake) || {}).rounds, src: 'watch'}))};
  }
  IND = industryOf(P.job);
  document.title = `${L('CV', '简历')}: ${PR.name}`;
  $('main').innerHTML = `${secHead()}<section id="s-cv"></section><section class="box" id="s-req"><h2>${L('What should change?', '想改什么？')}</h2><div id="b-req"></div></section><div id="parts"></div>`;
  drawCv(); $('b-req').innerHTML = secReq(); drawParts();
}
const plainEdit = (() => { const d = document.createElement('div'); d.setAttribute('contenteditable', 'plaintext-only'); return d.contentEditable === 'plaintext-only'; })();
function drawCv() {
  cvFit(); $('s-cv').innerHTML = secCv();
  if (!plainEdit) document.querySelectorAll('.ce').forEach((e) => { e.contentEditable = 'true'; });
  if (ui.focusLine) { const e = document.querySelector(`[data-ce="${ui.focusLine}"]`); ui.focusLine = ''; if (e) { e.scrollIntoView({block: 'center'}); e.focus(); getSelection().selectAllChildren(e); } }
}
function drawParts() { $('parts').innerHTML = partsOn().map(partHtml).join(''); }
function redraw() { drawCv(); $('b-req').innerHTML = secReq(); drawParts(); }
function stay() { const y = window.scrollY; redraw(); window.scrollTo(0, y); }   // redraw without losing the place
function applyLang() {
  document.documentElement.lang = ZH() ? 'zh-CN' : 'en';
  $('lang').textContent = ZH() ? 'English' : '中文';
  document.querySelectorAll('[data-en]').forEach((e) => { e.textContent = ZH() ? e.dataset.zh : e.dataset.en; });
}

// ---- typing on the paper ----
const clean = (e) => (e.innerText || '').replace(/[\u00a0\s]+/g, ' ').trim();
function saveLine(e) {
  const k = e.dataset.ce, v = clean(e), i = k.lastIndexOf(':');
  if (k.startsWith('f:')) { const f = k.slice(2); if (f === 'job') A.jobEn = v; else if (v || A[f] != null) A[f] = v; }
  else { const f = PART_OF[k.slice(i + 1)], id = i > 0 && f ? k.slice(0, i) : k, x = cvS().add.find((y) => y.id === id) || cvShown().find((y) => y.id === id); if (x) setPart(x, i > 0 && f ? f : 'text', v); }
  saveA();
}
let typed = null;
document.addEventListener('focusin', (e) => { const t = e.target; if (t.classList && t.classList.contains('ce')) typed = {k: t.dataset.ce, v: clean(t), s: snap()}; });
document.addEventListener('input', (e) => { const t = e.target; if (t.classList && t.classList.contains('ce')) saveLine(t); });
document.addEventListener('focusout', (e) => {
  const t = e.target;
  if (!t.classList || !t.classList.contains('ce') || !typed) return;
  const was = typed; typed = null;
  const fresh = ui.fresh === was.k && !clean(t);
  if (clean(t) === was.v && !fresh) return;
  if (!fresh) { ui.hist.push(was.s); ui.can = true; ui.reply = L('Changed.', '改好了。'); }
  // a sentence that was emptied is taken out
  if (!clean(t) && !was.k.includes(':')) { delete cvS().ed[was.k]; cvDrop(was.k); saveA(); }
  if (ui.fresh === was.k) ui.fresh = '';
  setTimeout(() => { if (!document.activeElement || !document.activeElement.classList.contains('ce')) redraw(); }, 0);
});
document.addEventListener('keydown', (e) => { if (e.target.id === 'cvreq' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('cvask').requestSubmit(); return; } if (e.target.classList && e.target.classList.contains('ce') && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); newLine(e.target); } });
// Enter at the end of a line starts a new one below it, as in any editor; in a heading or a date it only finishes the change
function newLine(t) {
  const k = t.dataset.ce, x = cvShown().find((y) => y.id === k && y.of);
  if (!x || !clean(t)) { t.blur(); return; }
  const c = cvS(), id = 'x' + Date.now().toString(36), s = snap();
  if (typed && clean(t) !== typed.v) ui.hist.push(typed.s); else ui.hist.push(s);
  typed = null; c.add.push({id, sec: x.sec, of: x.of, after: x.id, lead: '', text: ''}); ui.fresh = id; ui.focusLine = id; saveA(); redraw();
}
document.addEventListener('paste', (e) => { const t = e.target.closest && e.target.closest('.ce'); if (!t) return; e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').replace(/\s+/g, ' ')); });

// ---- files: PDF through the browser's own print dialog, Word as a document Word opens and edits ----
// both come from a cleaned copy: no hints for empty places, no separators left over
function cvClean() {
  const d = $('cvpaper').cloneNode(true), gone = (q, f) => d.querySelectorAll(q).forEach((x) => { if (f(x)) x.remove(); });
  gone('.rm', () => true); gone('.ce,.paper b', (x) => !x.textContent.trim());
  d.querySelectorAll('mark').forEach((m) => m.replaceWith(m.textContent));
  gone('.hol', () => true); gone('.ld', (x) => !x.querySelector('.ce'));
  gone('i', (i) => { const p = i.previousElementSibling, n = i.nextElementSibling; return !p || (!n && !i.closest('.ld')) || (n && n.tagName === 'I'); });
  d.querySelectorAll('.ce').forEach((x) => x.replaceWith(...x.childNodes));
  return d;
}
window.addEventListener('beforeprint', () => { if (!$('cvpaper')) return; const d = cvClean(); if ($('cvprint')) $('cvprint').remove(); d.id = 'cvprint'; document.body.append(d); document.body.classList.add('pr'); });
window.addEventListener('afterprint', () => { if ($('cvprint')) $('cvprint').remove(); document.body.classList.remove('pr'); });
function cvWord() {
  const d = cvClean(), cell = (x, w, al) => `<td width="${w}%" align="${al}">${x ? x.outerHTML : ''}</td>`;
  d.querySelectorAll('.hd').forEach((h) => { const k = [...h.children], t = document.createElement('div'), one = h.classList.contains('one'); t.innerHTML = `<table width="100%" cellspacing="0" cellpadding="0"><tr>${one ? cell(k[0], 46, 'left') + cell(k.find((x) => x.tagName === 'EM'), 36, 'center') + cell(k.find((x) => x.classList.contains('dt')), 18, 'right') : cell(k[0] && !k[0].classList.contains('dt') ? k[0] : null, 70, 'left') + cell(k.find((x) => x.classList.contains('dt')), 30, 'right')}</tr></table>`; h.replaceWith(t); });
  d.querySelectorAll('.todo').forEach((x) => { x.style.color = '#6b3fa0'; });
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page{size:21cm 29.7cm;margin:1.2cm 1.4cm}body,td{font-family:"Times New Roman",Times,serif;font-size:10pt;line-height:1.1}.nm{font-size:16pt;font-weight:bold;text-align:center;margin:0}.ct,.ob{text-align:center;margin:0}.ob{font-style:italic}h4{font-size:11.5pt;text-transform:uppercase;border-bottom:1px solid #000;margin:6pt 0 2pt}p{margin:0}td b,td em{font-size:10.5pt}ul{margin:0 0 2pt 14pt;padding:0}li{margin:0;text-align:justify}i{font-style:normal}</style></head><body>${d.innerHTML}</body></html>`;
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob(['\ufeff', html], {type: 'application/msword'}));
  a.href = url; a.download = `CV ${enOnly(A.name) || 'draft'}.doc`.replace(/[^\w .-]+/g, ''); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}

document.addEventListener('toggle', (e) => {
  const t = e.target;
  if (t.id === 'swbox') { ui.sw = t.open; return; }
  if (t.dataset && t.dataset.group) { if (t.open) { ui.open = t.dataset.group; document.querySelectorAll('[data-group][open]').forEach((x) => { if (x !== t) x.open = false; }); } else if (ui.open === t.dataset.group) ui.open = ''; return; }
  const p = t.dataset && t.dataset.part && PARTS.find((x) => x[0] === t.dataset.part);
  if (!p) return;
  if (t.open) { ui.part = p[0]; const b = $('b-' + p[0]); if (!b.firstChild) b.innerHTML = p[2](); document.querySelectorAll('.part[open]').forEach((x) => { if (x !== t) { const y = t.getBoundingClientRect().top; x.open = false; window.scrollBy(0, t.getBoundingClientRect().top - y); } }); }
  else if (ui.part === p[0]) ui.part = '';
}, true);
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'progsel') { PR = S.programmes.find((p) => p.id === t.value); history.replaceState(null, '', '?p=' + encodeURIComponent(PR.id)); ui.hist = []; ui.reply = ''; ui.part = ''; ui.open = ''; render(); window.scrollTo(0, 0); return; }
  if (t.dataset.did) { const d = prepS().did; if (t.checked) d[t.dataset.did] = dayTxt(new Date()); else delete d[t.dataset.did]; saveA(); stay(); return; }
  if (t.dataset.tick) { TICKS[tickId(t.dataset.tick)] = t.checked; if (!t.checked) delete TICKS[tickId(t.dataset.tick)]; save(TKEY, TICKS); }
});
document.addEventListener('submit', (e) => { if (e.target.id !== 'cvask') return; e.preventDefault(); const v = $('cvreq').value; cvAsk(v); redraw(); if (!ui.focusLine && document.activeElement && !document.activeElement.classList.contains('ce')) $('cvreq').focus(); });
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'lang') { LANG = ZH() ? 'en' : 'zh'; try { localStorage.setItem('sg-lang', LANG); } catch (err) { /* private mode */ } ui.reply = ''; applyLang(); render(); return; }
  if (b.dataset.track) { qSet('track', b.dataset.track); saveA(); ui.reply = ''; ui.open = ''; history.replaceState(null, '', `?p=${encodeURIComponent(PR.id)}&t=${b.dataset.track}`); render(); return; }
  if (b.dataset.copyout) { const el = $(b.dataset.copyout), txt = [...el.querySelectorAll('p')].map((x) => x.textContent).join('\n\n') || el.textContent; try { await navigator.clipboard.writeText(txt); b.textContent = L('Copied', '已复制'); } catch (err) { b.textContent = L('Select the text to copy', '请手动选中复制'); } return; }
  const k = b.dataset.cv, v = b.dataset.v, c = k ? cvS() : null;
  if (!k) return;
  if (k === 'view') { c.view = v; saveA(); redraw(); return; }
  if (['off', 'use', 'focus', 'short'].includes(k)) ui.can = true;
  if (k === 'undo') { ui.can = false; ui.reply = cvUndo() ? L('Undone.', '已撤销。') : ''; saveA(); redraw(); return; }
  if (k === 'allin' || k === 'fit') { c.all = k === 'allin'; saveA(); redraw(); return; }
  if (k === 'off') { keep(); cvDrop(b.dataset.id); ui.reply = L('Taken out.', '去掉了。'); saveA(); redraw(); return; }
  if (k === 'use') { keep(); c.use = v; ui.reply = L(`This version is for: ${USES[v][0].toLowerCase()}.`, `换成「${USES[v][1]}」的版本了。`); saveA(); redraw(); return; }
  if (k === 'focus') { keep(); c.focus = c.focus === v ? '' : v; const f = cvFocus()[v]; ui.reply = c.focus ? L(`Now about ${f.n[0]} first: the order of the work, the projects and the skills has changed.`, `已突出${f.n[1]}：工作、项目和技能的顺序都跟着改了。`) : L('Back to a balanced version.', '换回均衡的版本了。'); saveA(); redraw(); return; }
  if (k === 'short') { keep(); c.short = !c.short; ui.reply = c.short ? L('Shorter: the strongest lines only.', '变短了：只留最有力的几句。') : L('The full version is back.', '换回完整版了。'); saveA(); redraw(); return; }
  if (k === 'say') { cvAsk(v); redraw(); return; }
  if (k === 'pdf') { window.print(); return; }
  if (k === 'word') { cvWord(); return; }
  if (k === 'pace') { prepS().pace = +v; saveA(); stay(); return; }
  if (k === 'ready') { const d = prepS().done; if (d[b.dataset.k]) delete d[b.dataset.k]; else d[b.dataset.k] = dayTxt(new Date()); ui.open = ''; saveA(); stay(); return; }
  if (k === 'logcols') { try { await navigator.clipboard.writeText(LOGCOLS()); b.textContent = L('Copied', '已复制'); } catch (err) { b.textContent = LOGCOLS().replace(/\t/g, ' | '); } }
});

// first visit: carry over what the main page already knows
function ansInit() {
  let ch = false;
  const set = (k, v) => { if (A[k] == null && v) { A[k] = v; ch = true; } };
  set('name', CVC.name); set('email', CVC.email); set('phone', CVC.phone); set('city', CVC.place); set('link', CVC.links);
  const norm = (x) => ({'中文': 'Mandarin', '普通话': 'Mandarin', '汉语': 'Mandarin', '国语': 'Mandarin', '华语': 'Mandarin', '粤语': 'Cantonese', '广东话': 'Cantonese', '日语': 'Japanese', '韩语': 'Korean', '马来语': 'Malay', 'bahasa indonesia': 'Indonesian'})[String(x).trim().toLowerCase()] || cap(String(x).trim().toLowerCase());
  if (A.langs == null && Array.isArray(P.langs) && P.langs.length) { A.langs = [...new Set(P.langs.map(norm).filter(Boolean))]; ch = true; }
  if (A.tools == null && Array.isArray(P.skills)) { A.tools = P.skills.filter((x) => Q.tools.includes(x)); ch = true; }
  if (A.why == null) { A.why = ['sg', 'courses', 'intern']; ch = true; }
  if (ch) saveA();
}
async function boot() {
  applyLang();
  P = load(PKEY, {}) || {}; CTX = load(CKEY, null); TICKS = load(TKEY, {}) || {}; CVC = load(CVCKEY, null) || {}; A = obj(load(AKEY, {}));
  for (const k of OWN) if (A[k] != null && typeof A[k] !== 'string') delete A[k];
  // the day's figures: official pages, open internships, what adverts ask for. The page works without any of them
  [WATCH, INTERNS, LEARN] = await Promise.all(['watch', 'interns', 'learn'].map((f) => fetch(`data/${f}.json`, {cache: 'no-cache'}).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
  try { const r = await fetch('data/static.json'); S = await r.json(); } catch (e) { $('main').innerHTML = `<p>${L('The page data did not load. Please reload.', '数据没能载入，请刷新页面。')}</p>`; return; }
  const usp = new URLSearchParams(location.search), q = usp.get('p');
  PR = S.programmes.find((p) => p.id === q) || S.programmes.find((p) => p.id === P.plan) || S.programmes.find((p) => p.id === 'smu-master-of-it-in-business-mitb') || S.programmes[0];
  ansInit();
  // set once by a link: "this site is my own project", and where the reader keeps the work log
  if (usp.get('own') === 'site' || logUrl(usp.get('log'))) {
    if (usp.get('own') === 'site') planState().own = 'site';
    if (logUrl(usp.get('log'))) planState().n.logUrl = logUrl(usp.get('log'));
    saveA();
    const q2 = new URLSearchParams(location.search); q2.delete('own'); q2.delete('log');
    history.replaceState(null, '', `${location.pathname}?${q2}${location.hash}`);
  }
  // a link from the main page can carry the track to prepare for
  if (isMitb() && TRACK_PACK[normTrack(usp.get('t'))]) { qSet('track', normTrack(usp.get('t'))); saveA(); }
  const want = {'#s-docs': 'docs', '#s-ps': 'docs', '#s-ref': 'docs', '#s-prep': 'prep', '#s-plan': 'prep', '#s-after': 'after', '#s-jobs': 'after', '#interns': 'after', '#passes': 'after', '#s-len': 'len'}[location.hash];
  if (want) ui.part = want;
  render();
  if (want) { const el = $(location.hash.slice(1)) || $('s-' + want); if (el) el.scrollIntoView(); }
}
boot();
