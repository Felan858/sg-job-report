// Large employers in Singapore that take applications on their own career sites but publish no job feed for programs to read.
// So these are links only: each opens the employer's search with the words filled in and Singapore chosen, and the visitor
// applies there. Every link was opened and checked by hand (December 2026). Shared by the main page and the prep page.
const e = (s) => encodeURIComponent(s), p = (s) => encodeURIComponent(s).replace(/%20/g, '+');
// smaller career sites match every word, so they get one broad word
const broad = (q) => ({'data analyst': 'data', 'business analyst': 'analyst'})[q] || q;
export const EMPLOYERS = {
  dbs: ['DBS', '星展银行', (q) => `https://dbs.wd3.myworkdayjobs.com/DBS_Careers?q=${e('singapore ' + q)}`],
  sc: ['Standard Chartered', '渣打银行', (q) => `https://jobs.standardchartered.com/search/?q=${p(q)}&locationsearch=Singapore`],
  hsbc: ['HSBC', '汇丰银行', (q) => `https://apply.careers.hsbc.com/search/?q=${p(q)}&locationsearch=Singapore`],
  shopee: ['Shopee', 'Shopee', (q) => `https://careers.shopee.sg/jobs?name=${e(q)}`],
  tiktok: ['TikTok', 'TikTok', (q) => `https://lifeattiktok.com/search?keyword=${e(q)}&location_code_list=CT_163&limit=12&offset=0`],
  bytedance: ['ByteDance', '字节跳动', (q) => `https://joinbytedance.com/search?keyword=${e(q)}&location_code_list=CT_163&limit=12&offset=0`],
  grab: ['Grab', 'Grab', (q) => `https://www.grab.careers/en/jobs/?search=${p(q)}&country=Singapore`],
  accenture: ['Accenture', '埃森哲', (q) => `https://www.accenture.com/sg-en/careers/jobsearch?jk=${e(q)}`],
  deloitte: ['Deloitte', '德勤', (q) => `https://jobs.sea.deloitte.com/search/?q=${p(q)}&locationsearch=Singapore`],
  pwc: ['PwC', '普华永道', (q) => `https://pwc.wd3.myworkdayjobs.com/Global_Experienced_Careers?q=${e('singapore ' + q)}`],
  ey: ['EY', '安永', (q) => `https://careers.ey.com/search/?q=${p(q)}&locationsearch=Singapore`],
  google: ['Google', '谷歌', (q) => `https://www.google.com/about/careers/applications/jobs/results/?location=Singapore&q=${e(q)}`],
  microsoft: ['Microsoft', '微软', (q) => `https://apply.careers.microsoft.com/careers?query=${e(q)}&location=Singapore`],
  amazon: ['Amazon', '亚马逊', (q) => `https://www.amazon.jobs/en/search?base_query=${p(q)}&loc_query=Singapore&country=SGP`],
  stengg: ['ST Engineering', '新科工程', (q) => `https://careers.stengg.com/search/?q=${p(broad(q))}&locationsearch=Singapore`],
  singtel: ['Singtel', '新加坡电信', (q) => `https://groupcareers.singtel.com/search/?q=${p(broad(q))}&locationsearch=Singapore`],
  sia: ['Singapore Airlines', '新加坡航空', (q) => `https://careers.singaporeair.com/sia/search/?q=${p(broad(q))}`],
  cag: ['Changi Airport Group', '樟宜机场集团', (q) => `https://jobs.changiairport.com/cag/search/?q=${p(broad(q))}`],
  sats: ['SATS', 'SATS 新翔', () => 'https://www.sats.com.sg/careers/careers-in-singapore'],
};
// which of them suit an industry (MyCareersFuture category), and the word to search with
export const BY_CAT = {21: ['data analyst', ['shopee', 'tiktok', 'bytedance', 'grab', 'accenture', 'dbs', 'sc', 'hsbc']], 5: ['analyst', ['dbs', 'sc', 'hsbc', 'pwc', 'ey', 'deloitte']], 34: ['risk', ['dbs', 'sc', 'hsbc', 'pwc', 'ey', 'deloitte']],
  22: ['analyst', ['ey', 'pwc', 'deloitte']], 7: ['consultant', ['accenture', 'deloitte', 'pwc', 'ey']], 1: ['audit', ['deloitte', 'pwc', 'ey']], 39: ['network', ['bytedance', 'shopee', 'accenture']]};
// someone who works in aviation sees the airport and airline employers first
const AVIATION = ['sia', 'cag', 'sats', 'stengg'];
/** [[key, english name, chinese name, url]] for a list of employer keys. */
export const employerLinks = (keys, q, ind = '') => { const first = ind === 'aviation' ? AVIATION : [], all = [...first, ...(keys || []).filter((k) => !first.includes(k))]; return all.filter((k) => EMPLOYERS[k]).map((k) => [k, EMPLOYERS[k][0], EMPLOYERS[k][1], EMPLOYERS[k][2](q)]); };
