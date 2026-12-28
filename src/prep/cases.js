// ---------- first-hand cases: who got in, and where graduates went ----------
// MITB offers published by the agency 指南者留学 (compassedu.hk), read on 27 December 2026; grades as they give them.
// [school, English name, field, English, kind, grade, IELTS or TOEFL, GMAT or GRE, years of work, case number]
const ADMITS = {'smu-master-of-it-in-business-mitb': {src: 'https://www.compassedu.hk/offer_p1i2k49412', asof: '2026-12-27', rows: [
  ['南京财经大学', 'Nanjing University of Finance and Economics', '金融工程', 'financial engineering', 'biz', '81.43', '6.5', '', 0, '49532'],
  ['宁波诺丁汉大学', 'University of Nottingham Ningbo', '金融财务与管理', 'finance and management', 'biz', '76.57', '7.5', '', 0, '23216'],
  ['浙江师范大学', 'Zhejiang Normal University', '国际经济与贸易', 'international trade', 'biz', '88', '6.5', '', 3, '24204'],
  ['大连理工大学', 'Dalian University of Technology', '工商管理', 'business administration', 'biz', '83', '7', '', 0, '18792'],
  ['西安交通大学', 'Xi\'an Jiaotong University', '工商管理', 'business administration', 'biz', 'GPA 3.0', 'TOEFL 97', 'GMAT 650', 0, '18437'],
  ['厦门大学', 'Xiamen University', '会计学', 'accounting', 'biz', 'GPA 3.54', '7', 'GMAT 680', 0, '18074'],
  ['浙江大学', 'Zhejiang University', '信息资源管理', 'information management', 'cs', '78.8', '7', '', 3, '22152'],
  ['河海大学', 'Hohai University', '物联网工程', 'internet of things', 'cs', '81.48', '7', '', 1, '26276'],
  ['华南农业大学', 'South China Agricultural University', '软件工程', 'software engineering', 'cs', '88.92', '6.5', '', 0, '41957'],
  ['华南农业大学', 'South China Agricultural University', '信息管理与信息系统', 'information systems', 'cs', '88.8', '7', '', 0, '25760'],
  ['上海对外经贸大学', 'Shanghai University of International Business and Economics', '信息管理与信息系统', 'information systems', 'cs', '88', '7', '', 0, '22207'],
  ['上海海洋大学', 'Shanghai Ocean University', '信息管理与信息系统（合作办学）', 'information systems (joint degree)', 'cs', '5.41', '6.5', '', 0, '52455'],
  ['西交利物浦大学', 'Xi\'an Jiaotong-Liverpool University', '精算数学', 'actuarial mathematics', 'math', '58.5', '', 'GRE 304', 0, '16614'],
]}};
function admitBox() {
  const d = ADMITS[PR.id];
  if (!d) return '';
  const mk = majorKind(), yrs = workAtIntake(targetIntake().d), same = d.rows.filter((r) => r[4] === mk).length, work = d.rows.filter((r) => r[8] >= 1).length, test = d.rows.filter((r) => r[7]).length;
  // most like you first: same kind of degree, then a similar amount of work
  const rows = d.rows.map((r) => [(r[4] === mk ? 2 : 0) + (yrs >= 2 && r[8] >= 2 ? 1.5 : yrs < 2 && r[8] < 2 ? 0.5 : 0), r]).sort((a, b) => b[0] - a[0]).map(([, r]) => r);
  const one = (r) => `<li><a href="https://www.compassedu.hk/newst_${r[9]}" target="_blank" rel="noopener">${esc(L(r[1], r[0]))}</a>${L(', ', '，')}${esc(L(r[3], r[2]))}${L(', grade ', '，成绩 ')}${esc(r[5])}${r[6] ? L(`, ${/TOEFL/.test(r[6]) ? '' : 'IELTS '}${r[6]}`, `，${/TOEFL/.test(r[6]) ? r[6].replace('TOEFL', '托福') : '雅思 ' + r[6]}`) : ''}${r[7] ? L(`, ${r[7]}`, `，${r[7]}`) : ''}${r[8] ? L(`, ${r[8] >= 3 ? '3+ years' : '1 year'} of work`, `，工作 ${r[8] >= 3 ? '3 年以上' : '1 年'}`) : ''}</li>`;
  return `<h3 id="admits">${L(`People who got in: ${d.rows.length} real cases`, `真实录取：${d.rows.length} 个案例`)}</h3>
    <p>${mk === 'biz' ? L(`${same} of them studied business or finance, like you.`, `其中 ${same} 个和你一样是商科、金融背景。`) : same ? L(`${same} of them have a background like yours.`, `其中 ${same} 个和你背景相近。`) : ''}${L(` Only ${work} had worked before, and only ${test} gave a GMAT or GRE score.`, `只有 ${work} 个有工作经验，只有 ${test} 个写了 GMAT 或 GRE 分数。`)}${yrs >= 2 ? L(` You will have about ${yrs} years of work, which SMU prefers.`, `你入学时约有 ${yrs} 年工作，正是 SMU 偏好的。`) : ''}</p>
    <ul>${rows.slice(0, 5).map(one).join('')}</ul><details class="small"><summary>${L(`The other ${rows.length - 5}`, `另外 ${rows.length - 5} 个`)}</summary><ul>${rows.slice(5).map(one).join('')}</ul></details>
    <p class="small mute">${L('Published by the agency 指南者留学; grades as given there, without the scale. Universities mark differently, so don\'t compare them directly with yours. ', '指南者留学公布的录取，成绩照它写的，没注明满分。各校打分松紧不同，别直接拿你的分数去比。')}<a href="${d.src}" target="_blank" rel="noopener">${L('All cases', '全部案例')}</a>${L(`, read on ${d.asof}`, `，${d.asof} 读取`)}</p>`;
}
// what students of a track did, from SMU's own pages and one interview
const GRADS = {fta: [
  [['An international student from management: payment operations in fintech, then business analyst at UOB.', '一位国际学生，管理背景：先做金融科技的支付运营，后来是大华银行（UOB）的业务分析师。'], 'https://masters.smu.edu.sg/programme/master_of_it_in_business/community-stories/jennifer_shi_financial_technology_analytics'],
  [['Finance degree, no coding before, but over 14 years in banks: interned at a payment-terminal company that belongs to Ant International, using SQL and Python on merchant payments.', '金融本科，入学前没写过代码，但在银行做过 14 年以上：在蚂蚁国际旗下的收款机公司实习，用 SQL 和 Python 处理商户付款问题。'], 'https://masters.smu.edu.sg/programme/master_of_it_in_business/community-stories/huang_mochen_financial_technology_analytics'],
], '*': [
  [['Economics graduate from Taiwan (MITB): found a six-month internship through SMU\'s own recruiting site, stayed to work in Singapore.', '台湾的经济系毕业生（MITB）：通过 SMU 校内招聘网找到六个月实习，毕业后留在新加坡工作。'], 'https://offerland.cc/en/forum/4f328578-ec20-4bf2-a29f-1949e9a70e64'],
]};
function gradBox() {
  if (!isMitb()) return '';
  const xs = [...(GRADS[trackFor().k] || []), ...GRADS['*']];
  return `<p><b>${L('What people before you did', '之前的人是怎么走的')}</b></p><ul>${xs.map(([t, u]) => `<li>${esc(L(...t))} <a href="${esc(u)}" target="_blank" rel="noopener">${L('Their story', '原文')}</a></li>`).join('')}</ul>`;
}
// adverts read one by one in December 2026: [company, role, period, what they ask for, link]
const ADS = {fta: {asof: ['December 2026', '2026 年 12 月'], rows: [
  [['Singapore Exchange', '新加坡交易所'], ['Exchange operations, with a KYC and money-laundering team', '交易所运营，其中一组专做客户审查和反洗钱'], ['January to June', '1–6 月'], ['Excel, using AI tools; Power Automate, VBA or Python is a plus', 'Excel、会用 AI 工具；会 Power Automate、VBA 或 Python 加分'], 'https://careers.sgx.com/job/Singapore-Intern-Exchange-Operations,-Issuance-and-Custody-(Spring-2027,-Jan-to-Jun)/1366758766'],
  [['ING', 'ING 银行'], ['Compliance: screening hits and customer checks', '合规：处理名单命中、审查客户'], ['January to June', '1–6 月'], ['attention to detail, fast learning; data analysis is a plus', '细心、学得快；会数据分析加分'], 'https://careers.ing.com/en/job/singapore/intern-compliance/3121/47226063744'],
  [['ByteDance payments', '字节跳动支付'], ['Money-laundering operations analyst', '反洗钱运营分析'], ['2027 start', '2027 年入职'], ['SQL, Excel, an earlier internship in payments or data', 'SQL、Excel，最好有支付或数据的实习'], 'https://joinbytedance.com/search/7668160776583563525'],
  [['Monee (Shopee\'s finance arm)', 'Monee（Shopee 的金融公司）'], ['Credit risk analyst', '信用风险分析'], ['January to May', '1–5 月'], ['SQL and Python', 'SQL 和 Python'], 'https://careers.monee.com/job-detail?id=J02099342&source_from=1'],
  [['OCBC', '华侨银行'], ['Many departments', '各个部门'], ['January to June or July to December', '1–6 月或 7–12 月'], ['at least six months, master\'s students welcome', '至少六个月，收硕士生'], 'https://www.ocbc.com/group/careers/students/internships/tertiary-internships.page'],
  [['DBS', '星展银行'], ['Business, support and technology units', '业务、支持和技术部门'], ['opens mid-October, closes in March', '10 月中开放，次年 3 月截止'], ['at least 12 weeks full-time, two online tests, master\'s students welcome', '全职至少 12 周，两个网上测试，收硕士生'], 'https://internship.sg/guide/how-to-get-dbs-internship-singapore'],
], note: ['The pages of the exchange and ING don\'t say whether foreigners can apply; ask the others too. Some KYC adverts elsewhere are marked for Singapore residents only.', '新交所和 ING 的页面没写外国人能不能投，其他几家也先问清楚。别处有的 KYC 广告写明只收本地人。'],
  also: [['Also look at the internship site of the Singapore FinTech Association, opened in 2026. It doesn\'t say whether foreigners can apply, so ask first:', '再看一个：新加坡金融科技协会 2026 年新开的实习网站。上面没写外国人能不能投，先问清楚：'], 'fintechinternships.sg', 'https://fintechinternships.sg/']}};
const onlyPhd = (t) => /\bph\.?\s?d\b|postdoc/i.test(t) && !/bachelor|master/i.test(t);
const QUANT = /\bquant|\btraders?\b|\bresearchers?\b|\bengineers?\b|\bdevelopers?\b|\btrading\b(?!.*(?:operation|support|complian|surveil|risk|document|service))/i;
function adsBox() {
  const d = ADS[planKind()], live = INTERNS && Array.isArray(INTERNS.list) ? INTERNS.list.filter((x) => (x.k || []).includes(planKind()) && !(x.fl & 1) && !onlyPhd(x.t)) : [];
  // research and trading desks want strong maths and programming: folded away for everyone who did not study that
  const hard = ['math', 'cs', 'eng'].includes(majorKind()) ? [] : live.filter((x) => QUANT.test(x.t)), fit = live.filter((x) => !hard.includes(x));
  const old = (p) => !p || (NOW - new Date(p)) / 864e5 > 365;
  const li = (x) => `<li><a href="${esc(/^https:/.test(x.u) ? x.u : '#')}" target="_blank" rel="noopener">${esc(x.t)}</a>${L(', ', '，')}${esc(x.co)} <span class="small mute">${old(x.p) ? L('always open', '常年开放') : esc(x.p)}</span></li>`;
  const liveHtml = live.length ? `<p><b>${fit.length ? L(`Open today on company sites: ${fit.length}`, `今天公司官网上开着的：${fit.length} 个`) : L('Open today on company sites: none that fits', '今天公司官网上没有合适的')}</b> <span class="small mute">${esc(INTERNS.date || '')}</span></p>${fit.length ? `<ul>${fit.slice(0, 20).map(li).join('')}</ul>` : ''}${hard.length ? `<details class="small"><summary>${L(`${hard.length} more in quantitative research, trading and engineering: they want strong maths and programming`, `另外 ${hard.length} 个是量化、交易、工程类，要很强的数学和编程`)}</summary><ul>${hard.slice(0, 20).map(li).join('')}</ul></details>` : ''}` : '';
  if (!d) return liveHtml;
  return `${liveHtml}<p><b>${L(`Real adverts, read in ${d.asof[0]}`, `真实广告，${d.asof[1]}看的`)}</b></p><ul class="ads">${d.rows.map(([co, role, when, ask, u]) => `<li><b><a href="${esc(u)}" target="_blank" rel="noopener">${esc(L(...co))}</a></b>${L(': ', '：')}${esc(L(...role))}<br><span class="small">${esc(L(...when))}${L('. Asks for: ', '。要：')}${esc(L(...ask))}</span></li>`).join('')}</ul><p class="small mute">${esc(L(...d.note))}</p>${d.also ? `<p class="small">${esc(L(...d.also[0]))} <a href="${esc(d.also[2])}" target="_blank" rel="noopener">${esc(d.also[1])}</a></p>` : ''}`;
}
