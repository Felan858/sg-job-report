// Internship programmes that banks (and the exchange) run in Singapore every year, for someone who starts SMU's MITB. Fixed facts, read by hand on
// the day below; the dates are those of the 2027 round and move a little every year. MITB plans one internship of six months, so
// the half-year ones come first. Used by the main page and the prep page (the build copies this file into both).
// for: which track's work they offer; r: the rounds, jan = January to June, jul = July to December, sum = 10 to 12 weeks in summer
export const READ_ON = ['30 December 2026', '2026 年 12 月 30 日'];
// pass: yes = helps with the work pass; may = people who need a pass may apply; ask = says nothing, ask first; own = you need the right to work yourself; no = not for foreigners
export const PASS = {
  yes: ['helps with the pass', '帮忙办准证', 't-ok'], may: ['open to people who need a pass', '要办准证的也能投', 't-ok'], ask: ['pass not mentioned: ask first', '没写准证，先问', 't-mute'],
  own: ['you need the right to work yourself', '要自己有工作资格', 't-amb'], no: ['no passes for interns', '不给实习生办准证', 't-warn'],
};
export const PROGRAMMES = [
  {k: 'ocbc', half: true, for: ['fta', 'dsa'], r: ['jan', 'jul'], en: 'OCBC', zh: '华侨银行', pass: 'ask',
    when: ['January to June or July to December, six months', '1–6 月或 7–12 月，半年'], apply: ['open now for 2027, more than 80 posts', '现在就在收 2027 年的，80 多个岗'],
    note: ['Exactly the length MITB asks for. Master\'s students welcome.', '时长正好是 MITB 要的，收硕士生。'], url: 'https://www.ocbc.com/group/careers/students/internships/tertiary-internships.page', src: ['internship.sg: OCBC guide', 'https://internship.sg/guide/ocbc-bank-internship-guide']},
  {k: 'dbs', half: true, for: ['fta', 'dsa'], r: ['jan', 'jul', 'sum'], en: 'DBS', zh: '星展银行', pass: 'ask',
    when: ['January to July, May to August or July to December', '1–7 月、5–8 月或 7–12 月'], apply: ['mid-October to March, filled as people apply', '10 月中到 3 月，边收边定'],
    note: ['Any degree, master\'s students welcome. SMU also has a six-month DBS internship for MITB students. The AI and data science one runs only from May to August.', '什么专业都收，收硕士生。SMU 还有给 MITB 学生的半年星展实习。专门的 AI 和数据科学那个只有 5–8 月。'], url: 'https://dbs.wd3.myworkdayjobs.com/DBS_Careers?q=singapore%20intern', src: ['internship.sg: DBS guide', 'https://internship.sg/guide/how-to-get-dbs-internship-singapore']},
  {k: 'uob', half: true, for: ['dsa'], r: ['jan', 'jul'], en: 'UOB', zh: '大华银行', pass: 'ask',
    when: ['January to June or July, or July to December', '1–6 月、1–7 月或 7–12 月'], apply: ['December 2026: adverts for January to July still online', '2026 年 12 月还挂着 1–7 月的广告'],
    note: ['Data analytics interns: basic SQL and Excel; Python, Power BI or Tableau help. One of them takes any degree.', '数据分析实习：要基础 SQL 和 Excel，会 Python、Power BI、Tableau 加分。其中一个不限专业。'], url: 'https://www.uobgroup.com/careers/index.page', q: 'UOB data analytics intern', src: ['Dreamwork: UOB, January to July 2027', 'https://www.dreamworkhq.com/job/a87512e8-32e2-4786-a8b4-43873c746171']},
  {k: 'temasek', half: true, for: ['dsa'], r: ['jan'], en: 'Temasek (state investment company)', zh: '淡马锡（国家投资公司）', pass: 'ask',
    when: ['January to June, at least 20 weeks', '1–6 月，至少 20 周'], apply: ['December 2026: advert for January', '2026 年 12 月在招 1 月入职的'],
    note: ['Data analytics for investment performance: wants Python, R and SQL, so it is a stretch.', '投资业绩的数据分析：要会 Python、R、SQL，要求高。'], q: 'Temasek data analytics intern', src: ['Freehire: Temasek, January to June 2027', 'https://freehire.me/jobs/data-analytics-intern-performance-analytics-jan-jun-2027-temasek-7suywaqn']},
  {k: 'bnp', half: true, for: ['fta'], r: ['jan'], en: 'BNP Paribas', zh: '法国巴黎银行', pass: 'ask',
    when: ['January to June, six months', '1–6 月，半年'], apply: ['August to November the year before; one application only', '前一年 8–11 月，只能投一个'],
    note: ['Fund accounting, compliance, customer checks, operations. The 2027 adverts say undergraduates: ask about master\'s students.', '基金核算、合规、查客户、运营都有。2027 年的广告写的是本科生，先问硕士收不收。'], url: 'https://group.bnpparibas/en/careers/all-job-offers/trainee-internship/singapore', src: ['BNP Paribas: 2027 APAC Long Internship', 'https://careers.cib.bnpparibas/jobs/2027-apac-long-internship-jan-jun-information-technology-operations-singapore/']},
  {k: 'ing', half: true, for: ['fta'], r: ['jan'], en: 'ING (Dutch bank, Singapore branch)', zh: 'ING（荷兰的银行，新加坡分行）', pass: 'ask',
    when: ['January to June', '1–6 月'], apply: ['December 2026: still open for January', '2026 年 12 月还在招 1 月入职的'],
    note: ['Compliance: checks name-screening hits and customers.', '合规岗：处理名单命中、审查客户。'], url: 'https://careers.ing.com/en/job/singapore/intern-compliance/3121/47226063744', src: ['ING: Intern Compliance', 'https://careers.ing.com/en/job/singapore/intern-compliance/3121/47226063744']},
  {k: 'sgx', half: true, for: ['fta'], r: ['jan'], en: 'Singapore Exchange', zh: '新加坡交易所', pass: 'ask',
    when: ['January to June', '1–6 月'], apply: ['December 2026: still open for January', '2026 年 12 月还在招 1 月入职的'],
    note: ['One team does customer checks and money-laundering controls.', '其中一组专做客户审查和反洗钱。'], url: 'https://careers.sgx.com/job/Singapore-Intern-Exchange-Operations,-Issuance-and-Custody-(Spring-2027,-Jan-to-Jun)/1366758766', src: ['SGX: Intern, Exchange Operations', 'https://careers.sgx.com/job/Singapore-Intern-Exchange-Operations,-Issuance-and-Custody-(Spring-2027,-Jan-to-Jun)/1366758766']},
  {k: 'bofa', for: ['fta'], r: ['sum'], en: 'Bank of America', zh: '美国银行', pass: 'yes',
    when: ['June to August, 10 weeks', '6–8 月，10 周'], apply: ['the summer and autumn before; at most two applications in Asia', '前一年的夏天到秋天；整个亚太最多投两个'],
    note: ['Banking operations: account-opening papers, payments, loans.', '银行运营：开户资料、付款、贷款。'], url: 'https://careers.bankofamerica.com/en-us/job-search?ref=search&start=0&rows=10&search=jobsByLocation&searchstring=Singapore', src: ['Bank of America: campus FAQ', 'https://campus.bankofamerica.com/content/bamlcampus/en/our-process.html']},
  {k: 'jpm', for: ['fta', 'dsa'], r: ['sum'], en: 'J.P. Morgan', zh: '摩根大通', pass: 'may',
    when: ['June to August', '6–8 月'], apply: ['by 30 September the year before', '前一年 9 月 30 日截止'],
    note: ['There is also a trading desk internship of 3 to 6 months: it wants strong maths.', '另有 3–6 个月的量化交易实习，要很强的数学。'], q: 'J.P. Morgan internship', src: ['internship.sg: J.P. Morgan guide', 'https://internship.sg/guide/jp-morgan-singapore-internship-guide']},
  {k: 'hsbc', for: ['fta', 'dsa'], r: ['sum'], en: 'HSBC', zh: '汇丰银行', pass: 'own',
    when: ['from May, 12 weeks', '5 月起，12 周'], apply: ['30 November to 28 February', '11 月 30 日到 2 月 28 日'],
    note: ['Ask whether a Student\'s Pass is enough.', '先问清楚：拿学生准证算不算。'], url: 'https://apply.careers.hsbc.com/search/?q=internship&locationsearch=Singapore', src: ['HSBC: Student Work Placement', 'https://apply.careers.hsbc.com/emergingtalent/job/Singapore-HSBC-Student-Work-Placement-Internship-018983/1378767157/']},
  {k: 'citi', for: ['fta'], r: ['sum'], en: 'Citi', zh: '花旗银行', pass: 'own',
    when: ['from June, 10 weeks', '6 月起，10 周'], apply: ['closes on 30 October', '10 月 30 日截止'],
    note: ['For people who graduate between December and June: MITB\'s December fits.', '要 12 月到次年 6 月毕业的人，MITB 12 月毕业正好。'], q: 'Citi summer analyst', src: ['Citi: Summer Analyst, Singapore', 'https://jobs.citi.com/job/singapore/banking-investment-banking-summer-analyst-singapore-apac-2027/287/98789719008']},
  {k: 'db', for: ['fta'], r: ['sum'], en: 'Deutsche Bank', zh: '德意志银行', pass: 'ask',
    when: ['summer', '暑期'], apply: ['the summer and autumn before', '前一年的夏天到秋天'],
    note: ['For people who finish between 1 December and 31 July: MITB\'s December fits.', '要 12 月 1 日到次年 7 月 31 日毕业的人，MITB 正好。'], q: 'Deutsche Bank internship', src: ['whogetsin.com: Singapore', 'https://whogetsin.com/markets/singapore']},
  {k: 'gs', for: ['fta'], r: ['sum'], en: 'Goldman Sachs', zh: '高盛', pass: 'ask',
    when: ['summer, 9 to 11 weeks', '暑期，9–11 周'], apply: ['closes in early October', '10 月初截止'],
    note: ['Bachelor\'s or master\'s students in the year before their last.', '本科或硕士倒数第二年。'], url: 'https://www.goldmansachs.com/careers/students/programs-and-internships/asia-pacific/summer-analyst', src: ['Goldman Sachs: Summer Analyst', 'https://www.goldmansachs.com/careers/students/programs-and-internships/asia-pacific/summer-analyst']},
  {k: 'ubs', for: ['fta'], r: ['sum'], en: 'UBS', zh: '瑞银', pass: 'ask',
    when: ['from June', '6 月起'], apply: ['early July to mid-September', '7 月初到 9 月中'],
    note: ['One team works on risk and regulation.', '有一个组专做风险和监管。'], q: 'UBS internship', src: ['UBS on Indeed', 'https://sg.indeed.com/viewjob?jk=ea05ea271ea61789']},
  {k: 'sc', for: ['fta', 'dsa'], r: ['sum'], en: 'Standard Chartered', zh: '渣打银行', pass: 'no',
    when: ['from June, 10 weeks', '6 月起，10 周'], apply: ['', ''], note: ['Asks for a permanent right to work. Skip it until you have one.', '要有永久工作资格。先不投。'], src: ['internship.sg: Standard Chartered guide', 'https://internship.sg/guide/standard-chartered-singapore-internship-guide']},
];
// employers SMU's page names as places where MITB students did their internship, those in finance
export const PARTNERS = {
  bank: ['ANZ', 'Bank of Singapore', 'BNP Paribas', 'Citibank', 'DBS', 'J.P. Morgan', 'Maybank', 'OCBC', 'RHB', 'UOB'],
  small: ['AIDA Technologies', 'EuroFin', 'Finaxar', 'Kristal Advisors', 'Narwhal Financial Systems', 'Risikotek', 'Trilake Partners'],
  url: 'https://masters.smu.edu.sg/programme/master-of-it-in-business',
};
