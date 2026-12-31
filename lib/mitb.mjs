// SMU's MITB, the FTA track: what it asks for, what it teaches, how the internship works and where it leads.
// Facts, read by hand on the days below; every block names its source. Used by the main page and the CV page (the build copies this
// file into both). [English, Chinese] pairs throughout.
export const READ = ['30 December 2026', '2026 年 12 月 30 日'];
const SMU = 'https://masters.smu.edu.sg';
export const SRC = {
  page: SMU + '/programme/master-of-it-in-business',
  courses: SMU + '/sites/masters.smu.edu.sg/files/uploads/MITB-curriculum-2026-v3.pdf',
  report: SMU + '/sites/masters.smu.edu.sg/files/2025-07/MITB%20Employment%20Brochure-2025-Fi.pdf',
  pass: 'https://www.mom.gov.sg/passes-and-permits/work-pass-exemption-for-foreign-students',
  campus: 'https://admissions.smu.edu.sg/financial-aid/smu-work-study-grant',
  ai: 'https://www.swda.gov.sg/home/employers-industry-partners/jobs-transformation-maps/jobs-transformation-map-generative-ai',
  short: 'https://www.mom.gov.sg/-/media/mom/documents/work-passes-and-permits/compass/sol-guidebook-upcoming.pdf',
  paid: [['CCTV, 16 July 2026', '央视网 2026-07-16', 'https://edu.cctv.com/2026/07/16/ARTIBpFbfrx9MhmrjkZQtfNX260716.shtml'], ['People\'s Daily Online', '人民网', 'http://edu.people.com.cn/n1/2026/0716/c1006-40761665.html'], ['Education Ministry warning', '教育部提醒', 'https://www.bjfsh.gov.cn/zhxw/fsdt/202611/t20261112_40118870.shtml']],
};

// ---------- courses (15 credits; 1 each unless it says otherwise) ----------
// g: base = everyone; core = FTA core; fin = fintech elective; data = data elective. py: Python has to come first.
// [key, group, name, what you learn, tools, what it helps with]; half: worth half a credit
const c = (k, g, n, what, tools = '', py = false, half = false) => ({k, g, n, what, tools, py, half});
export const COURSES = [
  c('py', 'base', 'Computational Thinking with Python', ['Python from the start: take a problem apart and write short programs.', '从零学 Python：把问题拆开，写成简短的程序。'], 'Python'),
  c('st', 'base', 'Statistical Thinking for Data Science', ['Describe data and draw conclusions from a sample. Half concepts, half Python in every class.', '描述数据，从一部分推断整体。每节课一半讲概念，一半用 Python 做。'], 'Python'),
  c('ss', 'base', 'Spreadsheet Modelling for Decision Making', ['Build a model in a spreadsheet that helps a manager decide.', '用表格建模型，帮经理做决定。'], 'Excel'),
  c('pd', 'base', 'Postgraduate Professional Development', ['Career skills.', '求职和职场技能。']),
  c('db', 'core', 'Digital Banking & Trends', ['How a bank works: products, risk, compliance, and what digital banks change.', '银行怎么运作：产品、风险、合规，数字银行改变了什么。']),
  c('dp', 'core', 'Digital Payments & Innovations', ['The path a payment takes: cards, bank transfers, money sent abroad, and the checks on the way.', '一笔钱怎么走：刷卡、转账、跨境汇款，路上有哪些安全检查。'], 'Visa, SWIFT, FAST, NETS, Alipay, Stripe'),
  c('rr', 'core', 'RiskTech & RegTech', ['Measure market, credit and operational risk, and keep to the rules of the regulator with technology.', '算市场风险、信用风险、操作风险，用技术满足监管要求。'], 'Python', true),
  c('fi', 'core', 'Fintech Innovations & Startups', ['How fintech firms find an idea, raise money and pitch.', '金融科技公司怎么找点子、融资、讲方案。']),
  c('cc', 'fin', 'Corporate & Consumer Financial Technology', ['The systems inside a bank: accounts, open banking, trade finance, foreign exchange.', '银行里面的系统：账户、开放银行、贸易融资、外汇。']),
  c('fm', 'fin', 'Financial Markets Systems & Technology', ['A trade from order to settlement, with simulations.', '一笔交易从下单到结算的全过程，带模拟。']),
  c('df', 'fin', 'Data Science in Financial Services', ['Data and AI projects on financial problems.', '用数据和 AI 做金融项目。'], 'Python', true),
  c('ff', 'fin', 'AI in Financial Markets Forecasting', ['Forecast markets with AI.', '用 AI 预测市场。'], '', false, true),
  c('cb', 'fin', 'Digitalised Currencies and CBDCs', ['Digital money issued by central banks.', '央行发行的数字货币。'], '', false, true),
  c('tk', 'fin', 'Tokenised Assets and NFTs', ['Assets kept as tokens on a blockchain.', '把资产做成区块链上的代币。'], '', false, true),
  c('lab', 'data', 'Data Analytics Lab', ['Explore data, then predict and forecast, mostly by clicking instead of coding.', '先看数据，再做预测，大多用软件点，不用写很多代码。'], 'SAS JMP Pro, Enterprise Miner'),
  c('dsb', 'data', 'Data Science for Business', ['Data science applied to business problems.', '用数据科学解决商业问题。'], 'Python', true),
  c('ml', 'data', 'Applied Machine Learning', ['Models that group, predict and recognise, from regression to deep learning.', '会分组、会预测、会识别的模型，从回归学到深度学习。'], 'Python', true),
  c('qp', 'data', 'Query Processing & Optimisation', ['Make database queries fast: how they run, and where an index helps.', '让数据库查得快：查询怎么跑，索引加在哪。'], 'MySQL, Hive, MongoDB'),
  c('dm', 'data', 'Data Management', ['SQL from the start: get data out of a database, and design one.', '从零学 SQL：从数据库里取数，自己设计数据库。'], 'SQL, MySQL'),
  c('va', 'data', 'Visual Analytics & Applications', ['Charts and dashboards people can click through.', '做能点着看的图表和看板。']),
  c('ci', 'data', 'Applied Data Science for Customer Insights (SMU-X)', ['Group a company\'s customers and find the ones that matter. SMU-X means a project with a real organisation.', '给公司的客户分群，找出最重要的那批。SMU-X 课是和真实机构一起做项目。'], 'Python'),
  c('sn', 'data', 'Applied Data Science in Social Networks', ['Who is linked to whom: also how circles of accounts that launder money are found.', '谁和谁有关系：洗钱的账户圈子也是这样找出来的。'], 'Python'),
  c('bd', 'data', 'Big Data: Tools & Techniques', ['Data too large for one computer.', '一台电脑装不下的数据怎么处理。'], 'Hadoop, Hive, Spark, Kafka'),
  c('op', 'data', 'Applied Data Science in Operations', ['Improve daily operations with data.', '用数据改进日常运营。'], 'SAS'),
  c('ta', 'data', 'Text Analytics & Applications', ['Find the meaning in reviews, reports and news.', '从评论、报告、新闻里找信息。']),
  c('llm', 'data', 'Generative AI with LLMs', ['Work with large language models.', '怎么用大模型做东西。'], 'Python', true),
  c('geo', 'data', 'Geospatial Analytics & Applications', ['Data on maps.', '分析地图和位置数据。']),
  c('pe', 'data', 'Prompt Engineering for LLMs', ['Ask large language models well.', '怎么给大模型提要求。'], '', false, true),
  c('hc', 'data', 'Applied Data Science in Healthcare', ['Data in hospitals.', '医院里的数据。'], '', false, true),
];
// the 15 credits: shared courses, core, electives, free choice
export const RULES = [['Shared courses', '共同课', 4], ['FTA core', 'FTA 主课', 4], ['One fintech and two data electives', '1 门金融科技选修 + 2 门数据类选修', 3], ['Free choice (the internship counts here)', '自由选（实习算在这里）', 4]];
// The suggested 15 credits, term by term, with a six-month internship in the second term (August start) or third term (January start).
export const PLAN = {first: ['py', 'st', 'dp', 'db'], work: ['dm', 'rr'], mid: ['ss', 'fi', 'cc'], last: ['va', 'df', 'fm'],
  why: ['The free credits go to SQL, dashboards and data projects in finance: the same tools as in your own three projects.', '自由选的学分用在 SQL、看板和金融数据项目上，和你自己做的三个项目用的是同一套工具。']};

// ---------- what SMU asks for ----------
export const APPLY = {
  fee: 56680, form: 100, cut: 56, tries: 4,
  // [what, the rule]
  exempt: ['Only graduates of SMU (3.0 of 4.0 or more) and of NUS, NTU, SUTD, SIT and SUSS (3.5 of 5.0 or more) from the last five years can use their grades instead.', '只有近五年从 SMU 毕业（GPA 3.0/4.0 以上），或从 NUS、NTU、SUTD、SIT、SUSS 毕业（3.5/5.0 以上）的人可以用成绩代替。'],
  // by start month: what does not agree on SMU's own pages
  dates: {
    aug: ['SMU\'s page gives two different opening dates (1 September in one place, 1 January in another). Look at the page in August and be ready for the earlier one.', 'SMU 官网自己写了两个开放日期（一处写 9 月 1 日，一处写 1 月 1 日）。8 月去看一眼，按早的那个准备。'],
    jan: ['SMU\'s page gives two different closing dates (31 October in one place, 30 November in another). Go by the earlier one.', 'SMU 官网自己写了两个截止日期（一处写 10 月 31 日，一处写 11 月 30 日）。按早的那个算。'],
  },
};

// ---------- what it costs ----------
// Singapore dollars at today's prices, read on 30 December 2026; the reader changes any of them. d: what the field starts with
export const COST = {
  // from the August 2027 intake every postgraduate pays a yearly fee (GST on top); the deposit is part of the tuition and not refunded
  yearly: {pass: 480, citizen: 400}, gst: 1.09, deposit: 8000,
  items: [
    {k: 'rent', d: 1000, en: 'Rent', zh: '房租', note: ['A room of your own in a public flat: 800–1,100. In a condominium about 1,300. Two people sharing a room: about 500 each.', '组屋里自己一间 800–1,100，公寓里一间约 1,300，两人合住一间每人约 500。'],
      src: [['Hozuko: room rents, June 2026', 'Hozuko：2026 年 6 月房租', 'https://www.hozuko.com/guides/average-room-rent-in-singapore-jun-2026'], ['Singapore Polytechnic', '新加坡理工学院', 'https://sp.edu.sg/sp/admissions/international-students/living-in-singapore']]},
    {k: 'food', d: 500, en: 'Food', zh: '吃饭', note: ['SMU reckons with 450–750.', 'SMU 估 450–750。'],
      src: [['SMU', 'SMU', 'https://masters.smu.edu.sg/programme/master-of-business-administration']]},
    {k: 'trans', d: 120, en: 'Transport', zh: '交通', note: ['Two trips a day of about 10 km, S$1.99 each. Master\'s students pay the adult fare.', '每天来回，10 公里一趟 1.99。硕士生买不了学生票，照成人价。'],
      src: [['fares since 26 December 2026', '2026 年 12 月 26 日起的车费', 'https://numbers.sg/singapore/bus-mrt-fares/']]},
    {k: 'other', d: 300, en: 'Everything else', zh: '其他', note: ['Phone, internet, electricity, daily needs, going out: 160–300 in the estimate of the National University.', '手机、网费、水电、日用、出去玩：国大估 160–300。'],
      src: [['NUS', '国大', 'https://mscbiz.nus.edu.sg/expenses/']]},
  ],
  // once, on arrival: a month's rent as deposit, and this much for the flight (about 210 one way from Guangzhou), the Student's Pass
  // (45 + 60 + 30 for the visa) and the medical check
  arrive: 500,
  src: {
    fee: ['SMU', 'SMU 官网', SMU + '/programme/master-of-it-in-business'],
    bill: ['SMU: billing', 'SMU：交费说明', 'https://matriculation.smu.edu.sg/postgraduate/2023/january/fees-financial-assistance'],
    pass: ['ICA: Student\'s Pass', '移民局：学生准证', 'https://www.ica.gov.sg/reside/STP/collect/institutes-of-higher-learning'],
    rent: ['HDB: deposit', '建屋局：押金', 'https://www.hdb.gov.sg/residential/renting-a-flat/renting-from-the-open-market/matters-relating-to-renting-out-flats'],
    fly: ['Cheapflights', 'Cheapflights 机票', 'https://www.cheapflights.com.sg/flights-to-Singapore-City/Guangzhou'],
  },
};

// ---------- the internship ----------
export const INTERN_FACTS = [
  ['One internship of six months counts: 2 of the 15 credits. It is optional, for full-time students, and places are competitive.', '一段 6 个月的实习算学分：15 分里的 2 分。自愿做，只给全日制学生，要竞争。', 'page'],
  ['It runs from January to June or from May to November. You work by day and take your remaining classes in the evening.', '一般排在 1–6 月或 5–11 月。白天上班，剩下的课晚上上。', 'page'],
  ['With a Student\'s Pass you may work full-time without a work pass in such an internship, because it counts towards the degree.', '学生准证可以做这段全职实习，不用另办工作准证，因为它算毕业学分。', 'pass'],
  ['Any other job in term time: at most 16 hours a week. In the vacation there is no limit.', '学期里做别的工作：每周最多 16 小时。放假期间不限。', 'pass'],
];
// where interns really came from: first-hand
export const CASES = [
  {en: 'An MITB student who came from engineering got an internship at the Singapore Exchange in risk policy (written up by SMU in September 2026).', zh: '一位从工程行业转来的 MITB 学生，进了新加坡交易所做风险政策实习（SMU 2026 年 9 月的报道）。', src: ['SMU blog', 'SMU 官网文章', 'https://blog.smu.edu.sg/story/how-mentorship-helped-smu-mitb-student-see-his-career-more-clearly']},
  {en: 'HSBC Singapore asked a compliance analyst candidate for the three stages of money laundering, what a politically exposed person is, and which countries are under sanctions.', zh: '汇丰新加坡面试合规分析师时问：洗钱分哪三步？什么是政治敏感人物？哪些国家受制裁？', src: ['Glassdoor', 'Glassdoor', 'https://www.glassdoor.com/Interview/HSBC-Compliance-Analyst-Interview-Questions-EI_IE3482.0,4_KO5,23.htm']},
];

// ---------- kinds of work ----------
// The kinds of FTA work the daily run recognises in adverts (lib/work.mjs), and where each leads
export const ROLES = [
  {k: 'kyc', en: 'Customer checks, compliance', zh: '查客户、反洗钱、合规', names: 'KYC Analyst, AML Analyst, Compliance Officer, Transaction Monitoring Analyst',
    does: ['Check who a customer is before the account opens and again every few years; look into payments that raised an alarm and write up the case.', '开户前和每隔几年，核对客户是谁；查触发警报的付款，写成个案报告。'], next: ['Senior analyst, then team lead or compliance manager', '高级分析师 → 组长或合规经理'], q: 'KYC Analyst'},
  {k: 'ops', en: 'Payments, settlement, reconciliation', zh: '支付、结算、对账、运营', names: 'Payment Operations, Settlement Analyst, Fund Operations, Treasury Operations',
    does: ['Make sure money and securities arrive: match the books, find what is missing, fix failed payments.', '保证钱和证券准时到账：对账、找出差异、处理失败的付款。'], next: ['Senior operations, then product or project work', '高级运营 → 产品或项目'], q: 'Payment Operations'},
  {k: 'risk', en: 'Risk, credit', zh: '风险、信贷', names: 'Credit Analyst, Risk Analyst, Operational Risk',
    does: ['Judge who can be lent to and what could go wrong, and watch the limits every day.', '判断谁能借、哪里会出问题，每天盯着限额。'], next: ['Senior credit or risk manager', '高级信贷或风险经理'], q: 'Risk Analyst'},
];

// ---------- paying for an internship ----------
export const PAID = {
  lead: ['Do not pay for an internship.', '付费实习：不要买。'],
  why: [
    ['It can be fake: in July 2026 state media reported six people sentenced for selling made-up "paid remote internships" worth over 24 million yuan. In other cases an insider takes the money and the intern never appears in the company\'s records.', '可能是假的：2026 年 7 月官媒报道，六个人因为卖编出来的"付费远程实习"被判刑，涉案 2,400 多万元。还有的是内部员工私下收钱，实习生根本不在公司的人事系统里。'],
    ['It gets found out: a judge quoted there says bought internships and certificates come to light in background checks. Banks check every line of a CV.', '会被查出来：报道里法官说，买来的实习和证明，背景调查一查就露馅。银行正好每一条都查。'],
    ['It teaches little, and the interview is about details you would not know.', '学不到东西，面试一问细节就答不上来。'],
  ],
  instead: [
    ['Your own projects: free, true, and you can show them.', '自己做项目：不花钱，是真的，能拿出来给人看。'],
    ['One thing at work that you really improved, with numbers.', '在现在的工作里真的改好一件事，有数字。'],
    ['A job in customer checks or payment operations, as soon as your visa allows it. That is real experience, and they pay you.', '签证允许的时候，找一份查客户或付款运营的工作：是真经历，还有工资拿。'],
  ],
  // for someone whose visa is tied to the employer
  visa: ['Your visa does not allow it: it is tied to your employer, and working for any other firm needs approval first.', '签证不允许：绑在公司的签证，不能再受雇于别的公司，要先得到入境处批准。'],
};

// ---------- before the master's, for people working in Hong Kong ----------
// Read on 30 December 2026. Imported workers (sector schemes, the airport among them): a contract of 24 months at most, no change of
// employer, post or place, home when it ends, and the employer applies again for a renewal (paragraphs 11, 15-17 and 23-24 of the guide).
// People on the General Employment Policy or the talent schemes: no change of job and no sideline without approval.
export const HK = {
  save: 3000,   // yuan a month someone may put aside back home: an example, the reader can change it
  cert: ['Service Centre for Scholarly Exchange', '教育部留学服务中心', 'http://zwfw.cscse.edu.cn/'],
  guide: ['Immigration Department: guide', '入境处指南', 'https://www.immd.gov.hk/pdforms/ID(C)1031.pdf'],
  side: ['Immigration Department', '入境处', 'https://www.immd.gov.hk/eng/faq/non-local-graduates-return-employment-arrangement.html'],
  salary: ['source', '出处', 'https://www.datocms-assets.com/133435/1734427316-final_hk-salary-guide-2025_singlepage.pdf'],
  jobs: [['Hong Kong: customer checks', '香港：查客户', 'https://hk.jobsdb.com/kyc-cdd-analyst-jobs/full-time'], ['Hong Kong: payments', '香港：付款运营', 'https://hk.jobsdb.com/payment-operations-jobs']],
  // the same work in Guangdong: adverts on Liepin (Guangzhou, 2026) and on HSBC's own recruitment page (undated copies), seen on 30 December 2026
  home: [['Guangzhou: anti-money-laundering jobs', '广州：反洗钱职位', 'https://www.liepin.com/city-gz/zpfanxiqianguanli/'], ['HSBC\'s centres: search for openings', '汇丰服务中心：搜现在的职位', 'https://www.google.com/search?q=' + encodeURIComponent('汇丰环球客户服务(广东) 客户尽职调查 反欺诈 招聘')]],
};
