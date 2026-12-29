// Internship programmes that banks run in Singapore every year, for someone who starts SMU's MITB. Fixed facts, read by hand on
// the day below; the dates are those of the 2027 round and move a little every year. MITB plans one internship of six months, so
// the half-year ones come first. Used by the main page and the prep page (the build copies this file into both).
export const READ_ON = ['29 December 2026', '2026 年 12 月 29 日'];
// pass: yes = helps with the work pass; ask = says nothing, ask first; own = you need the right to work yourself; no = not for foreigners
export const PASS = {
  yes: ['helps with the pass', '帮忙办准证', 't-ok'], ask: ['pass not mentioned: ask first', '没写准证，先问', 't-mute'],
  own: ['you need the right to work yourself', '要自己有工作资格', 't-amb'], no: ['no passes for interns', '不给实习生办准证', 't-warn'],
};
export const PROGRAMMES = [
  {k: 'ocbc', half: true, en: 'OCBC', zh: '华侨银行', pass: 'ask',
    when: ['January to June or July to December, six months', '1–6 月或 7–12 月，半年'], apply: ['open now for 2027, more than 80 posts', '现在就在收 2027 年的，80 多个岗'],
    note: ['Exactly the length MITB asks for.', '时长正好是 MITB 要的。'], q: 'OCBC intern', src: ['internship.sg: OCBC guide', 'https://internship.sg/guide/ocbc-bank-internship-guide']},
  {k: 'dbs', half: true, en: 'DBS', zh: '星展银行', pass: 'ask',
    when: ['January to July, May to August or July to December', '1–7 月、5–8 月或 7–12 月'], apply: ['closes in March, filled as people apply', '3 月截止，边收边定'],
    note: ['Any degree, master\'s students too. SMU also runs a six-month DBS internship for MITB students.', '什么专业都收，硕士也收。SMU 还有给 MITB 学生的半年星展实习。'], url: 'https://dbs.wd3.myworkdayjobs.com/DBS_Careers?q=singapore%20intern', src: ['internship.sg: DBS guide', 'https://internship.sg/guide/how-to-get-dbs-internship-singapore'], src2: ['SMU: MITB', 'https://masters.smu.edu.sg/programme/master-of-it-in-business']},
  {k: 'bofa', en: 'Bank of America', zh: '美国银行', pass: 'yes',
    when: ['June to August, 10 weeks', '6–8 月，10 周'], apply: ['the summer and autumn before; at most two applications in Asia', '前一年的夏天到秋天；整个亚太最多投两个'],
    note: ['Banking operations: account-opening papers, payments, loans.', '银行运营：开户资料、付款、贷款。'], url: 'https://careers.bankofamerica.com/en-us/job-search?ref=search&start=0&rows=10&search=jobsByLocation&searchstring=Singapore', src: ['Bank of America: campus FAQ', 'https://campus.bankofamerica.com/content/bamlcampus/en/our-process.html']},
  {k: 'hsbc', en: 'HSBC', zh: '汇丰银行', pass: 'own',
    when: ['from May, 12 weeks', '5 月起，12 周'], apply: ['30 November to 28 February', '11 月 30 日到 2 月 28 日'],
    note: ['Ask whether a Student\'s Pass is enough.', '先问清楚：拿学生准证算不算。'], url: 'https://apply.careers.hsbc.com/search/?q=internship&locationsearch=Singapore', src: ['HSBC: Student Work Placement', 'https://apply.careers.hsbc.com/emergingtalent/job/Singapore-HSBC-Student-Work-Placement-Internship-018983/1378767157/']},
  {k: 'uob', en: 'UOB', zh: '大华银行', pass: 'ask',
    when: ['summer, 12 weeks', '暑期，12 周'], apply: ['closes in January', '1 月截止'], note: ['', ''], url: 'https://www.uobgroup.com/careers/index.page', src: ['internship.sg: banks', 'https://internship.sg/guide/banking-internship-salaries-singapore-2026']},
  {k: 'citi', en: 'Citi', zh: '花旗银行', pass: 'own',
    when: ['from June, 10 weeks', '6 月起，10 周'], apply: ['closes on 30 October', '10 月 30 日截止'],
    note: ['For people who graduate between December and June: MITB\'s December fits.', '要 12 月到次年 6 月毕业的人，MITB 12 月毕业正好。'], q: 'Citi summer analyst', src: ['Citi: Summer Analyst, Singapore', 'https://jobs.citi.com/job/singapore/banking-investment-banking-summer-analyst-singapore-apac-2027/287/98789719008']},
  {k: 'db', en: 'Deutsche Bank', zh: '德意志银行', pass: 'ask',
    when: ['summer', '暑期'], apply: ['the summer and autumn before', '前一年的夏天到秋天'],
    note: ['For people who finish between 1 December and 31 July: MITB\'s December fits.', '要 12 月 1 日到次年 7 月 31 日毕业的人，MITB 正好。'], q: 'Deutsche Bank internship', src: ['whogetsin.com: Singapore', 'https://whogetsin.com/markets/singapore']},
  {k: 'gs', en: 'Goldman Sachs', zh: '高盛', pass: 'ask',
    when: ['summer, 9 to 11 weeks', '暑期，9–11 周'], apply: ['closes in early October', '10 月初截止'],
    note: ['Bachelor\'s or master\'s students in the year before their last.', '本科或硕士倒数第二年。'], url: 'https://www.goldmansachs.com/careers/students/programs-and-internships/asia-pacific/summer-analyst', src: ['Goldman Sachs: Summer Analyst', 'https://www.goldmansachs.com/careers/students/programs-and-internships/asia-pacific/summer-analyst']},
  {k: 'ubs', en: 'UBS', zh: '瑞银', pass: 'ask',
    when: ['from June', '6 月起'], apply: ['early July to mid-September', '7 月初到 9 月中'],
    note: ['One team works on risk and regulation.', '有一个组专做风险和监管。'], q: 'UBS internship', src: ['UBS on Indeed', 'https://sg.indeed.com/viewjob?jk=ea05ea271ea61789']},
  {k: 'sc', en: 'Standard Chartered', zh: '渣打银行', pass: 'no',
    when: ['from June, 10 weeks', '6 月起，10 周'], apply: ['', ''], note: ['Asks for a permanent right to work. Skip it until you have one.', '要有永久工作资格。先不投。'], src: ['internship.sg: Standard Chartered guide', 'https://internship.sg/guide/standard-chartered-singapore-internship-guide']},
];
// employers SMU's page names as places where fintech-track students did their internship
export const PARTNERS = {
  bank: ['ANZ', 'Bank of Singapore', 'BNP Paribas', 'Citibank', 'DBS', 'J.P. Morgan', 'Maybank', 'OCBC', 'RHB', 'UOB'],
  small: ['AIDA Technologies', 'EuroFin', 'Finaxar', 'Kristal Advisors', 'Narwhal Financial Systems', 'Risikotek', 'Trilake Partners'],
  url: 'https://masters.smu.edu.sg/programme/master-of-it-in-business',
};
