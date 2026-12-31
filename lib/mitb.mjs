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
// g: base = everyone; core = FTA core; fin = fintech elective; data = data elective; other = another track's, as a free choice.
// py: Python has to come first; half: worth half a credit. can: what you can do afterwards; w: the kinds of work (ROLES) it helps with.
// Names, credits and what has to come first are those of SMU's 2026 course book; what a course covers is from the 2026 book and, where that
// one says little, from the 2023 edition. In our own words.
const c = (k, g, n, what, tools = '', o = {}) => ({k, g, n, what, tools, py: !!o.py, half: !!o.half, can: o.can || null, w: (o.w || '').split(' ').filter(Boolean)});
export const COURSES = [
  c('py', 'base', 'Computational Thinking with Python', ['Python from the start: take a problem apart and write short programs.', '从零学 Python：把问题拆开，写成简短的程序。'], 'Python', {w: 'kyc ops risk'}),
  c('st', 'base', 'Statistical Thinking for Data Science', ['Describe data and draw conclusions from a sample. Half concepts, half Python in every class.', '描述数据，从一部分推断整体。每节课一半讲概念，一半用 Python 做。'], 'Python', {w: 'kyc risk'}),
  c('ss', 'base', 'Spreadsheet Modelling for Decision Making', ['Models in Excel: change an assumption, see what happens, simulate, report to a manager.', '用 Excel 建模型：改一个假设看结果怎么变，做模拟，做给经理看的报表。'], 'Excel', {w: 'ops risk'}),
  c('pd', 'base', 'Postgraduate Professional Development', ['Career skills.', '求职和职场技能。']),
  c('db', 'core', 'Digital Banking & Trends', ['The kinds of banks, what they sell and through which channels, their risks and rules. Then where each technology is used.', '银行有哪几种、卖什么、通过什么渠道，有哪些风险和规定；再看每种技术用在哪里。'], '',
    {w: 'kyc ops risk', can: ['Take a bank apart step by step: where the risks are, which system does what.', '把一家银行的业务一步步拆开，说出哪里有风险、用什么系统。']}),
  c('dp', 'core', 'Digital Payments & Innovations', ['How money moves between people, companies and banks, in Singapore and abroad: clearing, batch runs, cut-off times, what threatens a payment and how to protect it.', '个人、公司、银行之间的钱怎么走，新加坡的和国际的：清算、批量处理、截止时间，付款会遇到什么威胁、怎么防。'], 'NETS, FAST, SWIFT, Visa, PayPal, CLS, Alipay, Stripe, Wise',
    {w: 'ops kyc', can: ['Draw the path of a payment and say where it can get stuck. SMU aims it at people who want to work in a bank\'s technology and operations or at a payment firm.', '画出一笔付款的路线，说出会卡在哪。SMU 写明：给想去银行技术与运营部门、支付公司的人。']}),
  c('rr', 'core', 'RiskTech & RegTech', ['First market, credit and operational risk: how they are measured (value at risk) and with which systems. Then why banks are regulated, why compliance fails, and the tools that help.', '前半：市场、信用、操作三种风险怎么算（风险价值 VaR），用什么系统。后半：为什么要监管，合规为什么会失败，有哪些工具能帮忙。'], 'Python',
    {py: true, w: 'kyc risk', can: ['Work out how much a portfolio could lose, and say which compliance work a program can take over.', '算出一个投资组合可能亏多少，说出合规的活哪些能交给程序。']}),
  c('fi', 'core', 'Fintech Innovations & Startups', ['Founders, investors, incubators: how a fintech firm raises money, is valued and pitches. People from the industry come to speak.', '创始人、投资人、孵化器：金融科技公司怎么融资、怎么估值、怎么讲方案。会请业界的人来讲。'], '',
    {can: ['Explain how a fintech firm earns its money, and pitch an idea. A good place to get to know people.', '讲清楚一家金融科技公司靠什么赚钱，自己讲一个方案。也是认识人的好机会。']}),
  c('cc', 'fin', 'Corporate & Consumer Financial Technology', ['The systems inside a bank: accounts, channels, trade finance, foreign exchange, and what happens when one fails.', '银行里面的系统：账户、渠道、贸易融资、外汇，还有系统出事怎么撑住。'], '', {w: 'ops'}),
  c('fm', 'fin', 'Financial Markets Systems & Technology', ['Foreign exchange and shares: a trade from order to settlement, prices of futures and options, margins, market abuse. In class you play broker, trader and risk manager.', '外汇和股票：一笔交易从下单到交割，期货和期权的价格，保证金，怎么发现违规交易。课上轮流扮演经纪、交易员、风控。'], '', {w: 'ops risk'}),
  c('df', 'fin', 'Data Science in Financial Services', ['One AI project in finance from start to end: data, model, checks, explaining it, what the law allows. Labs, a group project and one of your own.', '一个金融 AI 项目从头做到尾：数据、模型、检验、解释、法律允许什么。有实验课、小组项目和个人项目。'], 'Python', {py: true, w: 'kyc risk'}),
  c('ff', 'fin', 'AI in Financial Markets Forecasting', ['Forecast markets with AI.', '用 AI 预测市场。'], '', {half: true}),
  c('cb', 'fin', 'Digitalised Currencies and CBDCs', ['Digital money issued by central banks.', '央行发行的数字货币。'], '', {half: true}),
  c('tk', 'fin', 'Tokenised Assets and NFTs', ['Assets kept as tokens on a blockchain.', '把资产做成区块链上的代币。'], '', {half: true}),
  c('qc', 'fin', 'Quantum Computing in Financial Services', ['How quantum computers work and which problems suit them; you program a real one. Far from the three kinds of work above.', '量子电脑怎么算、适合算什么题，会真的上机写程序。离上面三种工作比较远。']),
  c('dm', 'data', 'Data Management', ['SQL from the start: design a database and get the answers out of it, with a project.', '从零学 SQL：设计数据库，把要的数据查出来，有一个课程项目。'], 'SQL, MySQL', {w: 'kyc ops risk'}),
  c('va', 'data', 'Visual Analytics & Applications', ['Charts and dashboards people can click through; at the end one that runs on the web.', '做能点着看的图表和看板，最后做一个放在网上的。'], '', {w: 'ops risk'}),
  c('lab', 'data', 'Data Analytics Lab', ['Explore data, then predict and forecast, mostly by clicking instead of coding.', '先看数据，再做预测，大多用软件点，不用写很多代码。'], 'SAS JMP Pro, Enterprise Miner', {w: 'risk'}),
  c('dsb', 'data', 'Data Science for Business', ['Data science applied to business problems.', '用数据科学解决商业问题。'], 'Python', {py: true}),
  c('ml', 'data', 'Applied Machine Learning', ['Models that group, predict and recognise, from regression to deep learning.', '会分组、会预测、会识别的模型，从回归学到深度学习。'], 'Python', {py: true, w: 'risk'}),
  c('qp', 'data', 'Query Processing & Optimisation', ['Make database queries fast: how they run, and where an index helps.', '让数据库查得快：查询怎么跑，索引加在哪。'], 'MySQL, Hive, MongoDB'),
  c('ci', 'data', 'Applied Data Science for Customer Insights (SMU-X)', ['Group a company\'s customers and find the ones that matter. SMU-X means a project with a real organisation.', '给公司的客户分群，找出最重要的那批。SMU-X 课是和真实机构一起做项目。'], 'Python'),
  c('sn', 'data', 'Applied Data Science in Social Networks', ['Who is linked to whom: also how circles of accounts that launder money are found.', '谁和谁有关系：洗钱的账户圈子也是这样找出来的。'], 'Python', {w: 'kyc'}),
  c('bd', 'data', 'Big Data: Tools & Techniques', ['Data too large for one computer.', '一台电脑装不下的数据怎么处理。'], 'Hadoop, Hive, Spark, Kafka'),
  c('op', 'data', 'Applied Data Science in Operations', ['Improve daily operations with data.', '用数据改进日常运营。'], 'SAS', {w: 'ops'}),
  c('ta', 'data', 'Text Analytics & Applications', ['Find the meaning in reviews, reports and news.', '从评论、报告、新闻里找信息。']),
  c('llm', 'data', 'Generative AI with LLMs', ['Work with large language models.', '怎么用大模型做东西。'], 'Python', {py: true}),
  c('geo', 'data', 'Geospatial Analytics & Applications', ['Data on maps.', '分析地图和位置数据。']),
  c('pe', 'data', 'Prompt Engineering for LLMs', ['Ask large language models well.', '怎么给大模型提要求。'], '', {half: true}),
  c('hc', 'data', 'Applied Data Science in Healthcare', ['Data in hospitals.', '医院里的数据。'], '', {half: true}),
  c('gv', 'other', 'Digital Governance & Risk Management', ['Information security, data rules, and a risk plan for a firm that runs on IT.', '信息安全、数据制度，给一家靠 IT 运转的公司写风险方案。'], '', {w: 'kyc risk'}),
  c('pj', 'other', 'IT Project & Vendor Management', ['Run an IT project: scope, time, cost, contracts with suppliers.', '管一个 IT 项目：做多少、多久、多少钱，和供应商的合同。'], '', {w: 'ops'}),
  c('pr', 'other', '(Digital) Product Management', ['From an idea to a digital product: customers, prices, the team.', '从想法到数字产品：客户、定价、带团队。'], '', {w: 'ops'}),
  c('bc', 'other', 'Blockchain Technology', ['How blockchains and smart contracts work; you write a contract yourself.', '区块链和智能合约怎么运作，自己写一个合约。'], 'Solidity'),
];
// no internship by then: the project that counts the same
export const CAPSTONE = ['No internship by then? The Capstone Project also counts for 2 credits: applied research with a professor, sometimes for a company, with a report and a presentation.', '到时没拿到实习？用 Capstone Project 顶上，也是 2 个学分：跟一位教授做应用研究，题目有时由公司出，要交报告、做展示。'];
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
];

// ---------- kinds of work ----------
// The kinds of FTA work the daily run recognises in adverts (lib/work.mjs). say: what it is; next: where it leads; learn: the courses that help
// most; proj: the project that proves it (the CV page explains how); ask: questions people were really asked, with an answer in our own words
const GD = (q) => ['Glassdoor', 'Glassdoor', q];
const MASG = ['MAS Notice 626', '金管局 626 号通知', 'https://www.mas.gov.sg/regulation/notices/notice-626'], STR5 = ['Allen & Gledhill, July 2025', 'Allen & Gledhill，2025 年 7 月', 'https://www.allenandgledhill.com/sg/publication/articles/30884/mas-publishes-revised-amlcft-notices-and-guidelines-for-financial-institutions-and-variable-capital-companies'];
export const ROLES = [
  {k: 'kyc', en: 'Customer checks, compliance', zh: '查客户、反洗钱、合规', short: ['customer checks', '查客户'], names: 'KYC Analyst, AML Analyst, Compliance Officer, Transaction Monitoring Analyst', q: 'KYC Analyst',
    say: ['A bank has to know whose money it holds. You check customers before they join, go on checking them, and look into payments that do not fit.', '银行必须知道手里的钱是谁的。你在开户前查客户，之后继续查；有付款对不上，就去弄清楚。'],
    next: ['Senior analyst, then team lead or compliance manager', '高级分析师 → 组长或合规经理'], learn: ['rr', 'db', 'dp', 'df'], proj: 0,
    ask: [
      [['What are the three stages of money laundering?', '洗钱分哪三步？'], ['Placement: cash enters a bank. Layering: it is moved around until nobody sees where it came from. Integration: it is used like normal income.', '放进去：现金进入银行。转来转去：转到看不出从哪来。变干净：像正常收入一样拿出来用。'], [GD('https://www.glassdoor.com/Interview/HSBC-Compliance-Analyst-Interview-Questions-EI_IE3482.0,4_KO5,23.htm')], ['HSBC Singapore', '汇丰新加坡']],
      [['What is a politically exposed person, and what if you find one?', '什么是政治敏感人物？查到了怎么办？'], ['Someone with an important public role, his family and people close to him. Not forbidden, but checked harder: where the wealth and the money come from, a yes from senior management, closer watch afterwards.', '担任重要公职的人，还有他的家人和亲近的人。不是不能开户，是要多查：财富和资金从哪来，要高层点头，以后盯得更紧。'], [GD('https://www.glassdoor.com/Interview/HSBC-Compliance-Analyst-Interview-Questions-EI_IE3482.0,4_KO5,23.htm'), MASG], ['HSBC Singapore', '汇丰新加坡']],
      [['A customer\'s payments suddenly change. What do you do?', '一个客户的付款突然变样了，你怎么查？'], ['Compare them with his job or business and with earlier payments; ask for papers; write down why it is fine, or pass it on. Once there is a suspicion, the report is due within five business days, and the customer must not be told.', '先和他的工作、生意、以前的付款比；再要证明文件；没问题就写清楚理由，有问题就往上报。一旦认定可疑，5 个工作日内要交报告，而且不能告诉客户。'], [GD('https://www.glassdoor.co.nz/Interview/Wise-Interview-E637715-RVW98373356.htm'), STR5], ['Wise Singapore asks about cases like this, 2025', 'Wise 新加坡爱问这种情景题，2025 年']],
    ]},
  {k: 'ops', en: 'Payments, settlement, reconciliation', zh: '支付、结算、对账、运营', short: ['payments', '支付对账'], names: 'Payment Operations, Settlement Analyst, Fund Operations, Treasury Operations', q: 'Payment Operations',
    say: ['Money and securities have to arrive in the right place on the right day. You process them, match the books, and bring back what went wrong.', '钱和证券要在对的日子到对的地方。你处理它们、对账，把出了差错的追回来。'],
    next: ['Senior operations, then product or project work', '高级运营 → 产品或项目'], learn: ['dp', 'cc', 'fm', 'db'], proj: 1,
    ask: [
      [['How does a transfer get from one person to another?', '一个人转钱给另一个人，中间经过哪些步骤？'], ['With PayNow: the phone number finds the account; the payer\'s bank checks the balance and takes the money off; the message goes through FAST; the other bank adds it within seconds; the two banks settle with each other later. GIRO takes up to three working days, very large sums go through MEPS+.', '以 PayNow 为例：用手机号找到账户 → 付款银行查余额、扣钱 → 消息走 FAST → 收款银行几秒内入账 → 两家银行之后再互相结清。GIRO 最多三个工作日；大额走金管局的 MEPS+。'], [GD('https://www.glassdoor.co.uk/Interview/Visa-Inc-Interview-E3035-RVW103090302.htm'), ['How transfers work here', '新加坡转账方式', 'https://www.airwallex.com/sg/blog/bank-transfers-singapore']], ['Visa Singapore, January 2026', 'Visa 新加坡，2026 年 1 月']],
      [['The books and the bank statement differ by one payment. How do you find it?', '公司的账和银行流水差一笔，你怎么找？'], ['Match by amount, date and reference. What is left usually came after the cut-off, had a fee taken off, was refunded, or was booked twice or not at all. Write down the cause, get it corrected, then close it.', '按金额、日期、编号一笔一笔配。配不上的，常见原因是：过了截止时间、第二天才到，扣了手续费，退款，记了两次或漏记。写下原因，让对方改正，对上了才关掉。'], [['startup.jobs', 'startup.jobs', 'https://startup.jobs/interview-questions/payment-operations-analyst']], ['typical for this work', '这种工作常问']],
      [['What are the steps of a trade?', '一笔交易从下单到交割有哪几步？'], ['Order, execution, booking, confirmation with the other side, clearing, settlement (money against securities), reconciliation.', '下单 → 成交 → 录入系统 → 和对方确认 → 清算 → 交割（一手交钱，一手交券）→ 对账。'], [GD('https://www.glassdoor.co.in/Interview/Deutsche-Bank-Interview-E3150-RVW97368802.htm')], ['Deutsche Bank, settlements analyst', '德意志银行，结算分析师']],
    ]},
  {k: 'risk', en: 'Risk, credit', zh: '风险、信贷', short: ['risk', '风险信贷'], names: 'Credit Analyst, Risk Analyst, Operational Risk', q: 'Risk Analyst',
    say: ['Before a bank lends or trades, someone has to judge what can go wrong. You read the figures, set the limits and watch them.', '银行借钱、做交易以前，要有人判断会出什么问题。你看报表、定限额、天天盯着。'],
    next: ['Senior credit or risk manager', '高级信贷或风险经理'], learn: ['rr', 'df', 'fm', 'ss'], proj: 2,
    ask: [
      [['Here are a company\'s accounts. Would you lend to it?', '给你一家公司的财务报表，你借不借？'], ['Cash first: does the business earn enough to pay interest and principal? Then debt, profit, what secures the loan, and how it paid before. End with an answer: how much, how long, on what conditions.', '先看现金：生意赚的钱够不够还本付息。再看欠了多少、赚不赚、拿什么抵押、以前还得怎么样。最后给结论：借多少、多久、什么条件。'], [GD('https://www.glassdoor.ie/Interview/HSBC-Interview-E3482-RVW62012240.htm')], ['HSBC, credit analyst: a written case', '汇丰信贷分析师：笔试案例']],
      [['How are the three financial statements linked?', '三张财务报表怎么连在一起？'], ['Profit goes into retained earnings on the balance sheet. The cash flow statement starts from profit, adds back depreciation, corrects for receivables, stock and payables, and ends with the cash on the balance sheet.', '利润进入资产负债表的留存收益。现金流量表从利润开始，加回折旧，再调整应收、存货、应付，最后得出的就是资产负债表上的现金。'], [GD('https://www.glassdoor.com.au/Interview/HSBC-Interview-E3482-RVW15481368.htm')], ['HSBC, credit analyst', '汇丰，信贷分析师']],
      [['Credit, market and operational risk: what is the difference?', '信用风险、市场风险、操作风险有什么不同？'], ['Credit: the other side does not pay. Market: prices move against you. Operational: people, systems or processes fail.', '信用：对方不还钱。市场：价格往不利的方向走。操作：人、系统或流程出错。'], [GD('https://www.glassdoor.co.in/Interview/Deutsche-Bank-Interview-E3150-RVW97368802.htm')], ['Deutsche Bank', '德意志银行']],
    ]},
];
// how to learn what the adverts ask for (keys of lib/skills.mjs): c = courses that teach it, p = the project that trains it (0 money laundering,
// 1 reconciliation, 2 credit card default), x = something else to do
export const HOW = {
  comp: {c: ['rr', 'db']}, aml: {c: ['rr'], p: 0}, kyc: {c: ['db'], p: 0}, fraud: {c: ['dp'], p: 0}, risk: {c: ['rr']}, credit: {c: ['rr'], p: 2}, privacy: {c: ['gv']},
  recon: {c: ['fm'], p: 1}, pay: {c: ['dp'], p: 1}, treasury: {c: ['cc']}, trading: {c: ['fm']}, crypto: {c: ['cb', 'tk']}, mktdata: {c: ['fm']},
  acct: {x: ['read one bank\'s annual report with its three statements', '找一家银行的年报，对着三张报表读一遍']}, finmodel: {c: ['ss'], p: 2},
  excel: {c: ['ss'], p: 1}, python: {c: ['py'], p: 0}, sql: {c: ['dm'], p: 0}, stats: {c: ['st'], p: 2}, analysis: {c: ['st', 'df'], p: 0}, dash: {c: ['va'], p: 0}, dataviz: {c: ['va']}, powerbi: {c: ['va']}, tableau: {c: ['va']}, bitools: {c: ['va']},
  ml: {c: ['ml'], p: 2}, forecast: {c: ['lab']}, sas: {c: ['lab']}, swdev: {c: ['py'], p: 1}, algo: {c: ['py']}, dgov: {c: ['gv']}, llm: {c: ['llm']}, datamodel: {c: ['dm']}, api: {c: ['py']}, pm: {c: ['pj']}, prod: {c: ['pr']}, req: {c: ['pj']},
  process: {x: ['improve one thing in the job you have now, and time it before and after', '在现在的工作里真的改好一件事，前后都计时']}, uat: {p: 1, x: ['write a short test plan for your own program', '给自己的程序写一份简单的测试单']}, rpa: {p: 1}, digital: {c: ['db']}, change: {c: ['pj']},
};
export const PROJECTS = [
  ['Anti-money-laundering monitoring: find the laundering in 9.5 million simulated payments (SQL, Python)', '反洗钱监控：从 950 万笔模拟付款里找出洗钱（SQL、Python）', 'money-laundering project', '反洗钱项目'],
  ['A program that reconciles payments with the bank statement (Python, Excel)', '自动对账程序：付款和银行流水自动对上（Python、Excel）', 'reconciliation project', '对账项目'],
  ['A credit card default model (Python)', '信用卡逾期模型（Python）', 'credit card project', '信用卡项目'],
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
