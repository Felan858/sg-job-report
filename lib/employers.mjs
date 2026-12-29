// Banks that take applications on their own career sites: each link opens the bank's own search for Singapore with the words filled
// in. Every link was opened and checked by hand (December 2026). Used by the prep page.
const e = (s) => encodeURIComponent(s), p = (s) => encodeURIComponent(s).replace(/%20/g, '+');
const EMPLOYERS = [
  ['DBS', '星展银行', (q) => `https://dbs.wd3.myworkdayjobs.com/DBS_Careers?q=${e('singapore ' + q)}`],
  ['Bank of America', '美国银行', () => 'https://careers.bankofamerica.com/en-us/job-search?ref=search&start=0&rows=10&search=jobsByLocation&searchstring=Singapore'],
  ['HSBC', '汇丰银行', (q) => `https://apply.careers.hsbc.com/search/?q=${p(q)}&locationsearch=Singapore`],
  ['Standard Chartered', '渣打银行', (q) => `https://jobs.standardchartered.com/search/?q=${p(q)}&locationsearch=Singapore`],
  ['UOB', '大华银行', () => 'https://www.uobgroup.com/careers/index.page'],
];
/** [[english name, chinese name, url]] with the search word filled in */
export const employerLinks = (q) => EMPLOYERS.map(([en, zh, u]) => [en, zh, u(q)]);
