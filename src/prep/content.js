// ---------- application-prep content ----------
// Written for this site. Facts about SMU come from SMU's official programme pages, fact sheet and candidate guide
// (checked December 2026); anything we could not confirm says so and points to the official page.
const CHECKED = ['Dec 2026', '2026 年 12 月'];


const SMU = {
  'smu-master-of-it-in-business-mitb': {
    mail: 'mitb@smu.edu.sg',
    win: [{m: 8, o: [9, 1, -1], c: [5, 31, 0]}, {m: 1, o: [6, 1, -1], c: [10, 31, -1]}],
    test: {cut: 56, att: 4, en: 'GMAT, GRE or the SMU Admissions Test (cut-off T-score 56, up to 4 attempts per intake). Graduates of SMU and the other Singapore public universities can use a high GPA instead.', zh: 'GMAT、GRE 或 SMU 内测（要求 T 分数 56 以上，每个入学批次最多考 4 次）。SMU 和新加坡其他公立大学毕业、GPA 够高的可以免考。'},
    eng: ['IELTS 6.5 or TOEFL 90, only if your degree was not taught in English.', '雅思 6.5 或托福 90，只有本科不是英文授课才要。'],
    work: {pref: 2, en: 'Preferably 2+ years in a business or technology role. Not compulsory; part-time work and internships also count.', zh: '最好有 2 年以上商业或技术类工作经验；不是硬性要求，兼职和实习也算。'},
    docs: ['cv', 'trans', 'passport', 'ps', 'ref2', 'eng', 'test'],
    // what SMU admissions told an applicant in December 2026 (the programme page itself lists no essay)
    src: ['List confirmed by SMU admissions in December 2026: CV, degree certificate and transcripts, passport, two personal statements, two different referees, proof of English-medium study, GMAT/GRE or the SMU Admissions Test. (The programme page itself does not mention the statements.)', '清单经 SMU 招生处 2026 年 12 月确认：简历、学位证和成绩单、护照、两篇个人陈述、两位不同的推荐人、英文授课证明、GMAT/GRE 或 SMU 内测。（项目官网页面上没写个人陈述。）'],
    engWaive: true,
    essays: [
      {w: '500–600', en: 'Your career and personal goals, and why you want the MITB.', zh: '你的职业和个人目标，以及为什么想读 MITB。', check: true},
      {w: '500–600', en: 'Pick one: your biggest weakness and how you have worked on it; talents and abilities your grades do not show; or the most ethically complex situation you have faced and how you helped resolve it.', zh: '三选一：你最大的弱点和你怎么改进；成绩体现不出来的才能和能力；或者你遇到过最难的道德两难，你怎么帮忙解决。', check: true},
    ],
    essayNote: ['SMU admissions did not give the topics; these are SMU\'s usual two questions (used by its business programmes). Check the wording on the form when applications open.', '招生处没给题目；这里用的是 SMU 常用的两道题（商学院各项目在用）。申请开放后以申请表上的题目为准。'],
    interview: ['After you apply, the admissions team contacts you; shortlisted applicants are interviewed by the programme director.', '交申请后招生组会联系你，进入候选的人由项目主任面试。'],
    extra: [
      ['SMU says it weighs work experience, aptitude, test score, referees, past grades and the interview.', 'SMU 写明看：工作经验、能力倾向、考试分数、推荐人评价、以往成绩和面试表现。'],
      ['Past classes by first degree: business/financial services 35%, engineering 26%, computing 16%, science 14%. Average work experience about 4 years.', '往届学生本科背景：商科/金融 35%、工程 26%、计算机 16%、理科 14%；平均工作约 4 年。'],
      ['Full-time students can do a 6-month internship arranged with the programme\'s industry partners.', '全日制学生可以做 6 个月实习，项目有专人对接企业。'],
    ],
  },
};

// programme types: what to stress, which projects, which questions
const PTYPES = {
  itbiz: {en: 'Business + technology', zh: '商科＋科技',
    show: ['Proof you can handle the technical side: a data or automation project, Python/SQL, a quantitative course or the SMU test.', 'Business problems you understood and fixed, with numbers.'],
    showZh: ['证明你跟得上技术课：做过数据或自动化项目、会 Python/SQL、上过量化课程或内测分数好。', '你看懂并解决过的业务问题，带数字。'],
    kw: ['python', 'sql', 'data', 'analytics', 'analysis', 'dashboard', 'automation', 'automate', 'excel', 'power bi', 'tableau', 'process', 'digital', 'machine learning', 'ai', 'stakeholder', 'project'],
    skills: ['Python', 'SQL', 'Excel', 'Power BI', 'Tableau', 'Statistics'], proj: ['data', 'workfix', 'track'], iv: 'itbiz'},
};
const ptypeOf = () => 'itbiz';

// industries read from the job you type, to fit project ideas to it (data sources are real and public)
const INDUSTRIES = [
  {k: 'aviation', re: /airport|airline|aviation|ground (staff|crew|handling)|check-?in|cabin|flight|passenger services?|baggage|ramp (agent|officer)|menzies|swissport|dnata|\bsats\b|机场|航空|地勤|空乘|值机|旅客服务/i, en: 'aviation', zh: '航空',
    data: [['Hong Kong airport flight information (DATA.GOV.HK, daily JSON API: schedule, status, gate, belt)', '香港机场航班资料（DATA.GOV.HK，每天更新的 JSON 接口：时刻、状态、登机口、行李转盘）', 'https://data.gov.hk/en-data/dataset/aahk-team1-flight-info'],
      ['Hong Kong Civil Aviation Department monthly traffic statistics', '香港民航处每月航空交通统计', 'https://www.cad.gov.hk/english/statistics.html']],
    q: ['Which flights at Hong Kong airport run late, at what times and why?', '香港机场哪些航班容易延误、在什么时段、为什么？'],
    work: ['check-in queue time, baggage delays, turnaround steps or shift handovers', '值机排队时间、行李延误、航班过站流程或交接班'],
    co: ['SATS (SGX: S58), Singapore\'s main ground handler, or Cathay Pacific (HKEX: 0293)', 'SATS（新交所 S58，新加坡主要地勤公司）或国泰航空（港交所 0293）']},
  {k: 'logistics', re: /logistic|shipping|freight|warehouse|port|supply chain|cargo|物流|航运|货运|仓库|港口|供应链/i, en: 'logistics', zh: '物流',
    data: [['Singapore port and container statistics on data.gov.sg', 'data.gov.sg 上的新加坡港口和集装箱统计', 'https://data.gov.sg/'],
      ['DataCo smart supply chain dataset (Kaggle)', 'DataCo 供应链数据集（Kaggle）', 'https://www.kaggle.com/datasets/shashwatwork/dataco-smart-supply-chain-for-big-data-analysis']],
    q: ['Which orders arrive late, and what predicts a late delivery?', '哪些订单会迟到，什么因素能预测延迟？'],
    work: ['picking errors, shipment delays or stock counts', '拣货错误、发货延迟或库存盘点'],
    co: ['a listed logistics firm such as ComfortDelGro or Kerry Logistics', '上市物流公司，比如嘉里物流']},
  {k: 'banking', re: /bank|finance|fund|kyc|aml|compliance|insurance|securities|audit|银行|金融|基金|合规|保险|证券|审计/i, en: 'finance', zh: '金融',
    data: [['MAS financial statistics (Monetary Authority of Singapore)', '新加坡金管局（MAS）金融统计', 'https://www.mas.gov.sg/statistics'],
      ['Share prices through the yfinance Python package (Yahoo Finance)', '用 Python 的 yfinance 包取股价（Yahoo Finance）', 'https://pypi.org/project/yfinance/']],
    q: ['How did Singapore bank stocks react to interest-rate changes?', '新加坡银行股对利率变化有什么反应？'],
    work: ['KYC review time, reconciliation breaks or manual reports', 'KYC 审核时间、对账差错或手工报表'],
    co: ['DBS, OCBC or UOB', '星展、华侨或大华银行']},
  {k: 'retail', re: /retail|e-?commerce|shop|store|sales assistant|零售|电商|门店|店员/i, en: 'retail', zh: '零售',
    data: [['UCI Online Retail II (real transactions of a UK online shop)', 'UCI Online Retail II（英国一家网店的真实交易）', 'https://archive.ics.uci.edu/dataset/502/online+retail+ii'],
      ['Singapore retail sales index (SingStat)', '新加坡零售销售指数（SingStat）', 'https://tablebuilder.singstat.gov.sg/']],
    q: ['Which customers come back, and which products sell together?', '哪些顾客会回购，哪些商品常一起买？'],
    work: ['stock-outs, queue times or returns', '缺货、排队时间或退货'],
    co: ['Sheng Siong or a listed retailer you know', '昇菘或你熟悉的上市零售商']},
  {k: 'hospitality', re: /hotel|restaurant|f&b|food|cafe|tourism|酒店|餐饮|餐厅|旅游/i, en: 'hospitality', zh: '酒店餐饮',
    data: [['Hotel booking demand dataset (two real hotels, Kaggle)', '酒店预订需求数据集（两家真实酒店，Kaggle）', 'https://www.kaggle.com/datasets/jessemostipak/hotel-booking-demand'],
      ['Singapore visitor arrivals and hotel statistics (SingStat)', '新加坡游客和酒店统计（SingStat）', 'https://tablebuilder.singstat.gov.sg/']],
    q: ['Which bookings get cancelled, and can you predict it?', '哪些订单会被取消，能不能提前预测？'],
    work: ['table turnover, no-shows or food waste', '翻台率、爽约或食材浪费'],
    co: ['a listed hotel group', '上市酒店集团']},
  {k: 'health', re: /hospital|clinic|nurse|health|pharma|医院|诊所|护士|医疗|药/i, en: 'healthcare', zh: '医疗',
    data: [['Ministry of Health datasets on data.gov.sg', 'data.gov.sg 上的卫生部数据', 'https://data.gov.sg/']],
    q: ['How do waiting times and admissions change through the year?', '候诊时间和入院人数一年里怎么变化？'],
    work: ['waiting time, appointment no-shows or stock of supplies', '候诊时间、预约爽约或耗材库存'],
    co: ['a listed healthcare group', '上市医疗集团']},
  {k: 'education', re: /teach|tutor|school|education|教师|老师|教育|补习/i, en: 'education', zh: '教育',
    data: [['Education statistics on data.gov.sg', 'data.gov.sg 上的教育统计', 'https://data.gov.sg/']],
    q: ['What explains differences in student results?', '学生成绩差异由什么造成？'],
    work: ['marking time, attendance tracking or lesson planning', '改作业时间、考勤记录或备课'],
    co: ['an education company', '教育公司']},
  {k: 'tech', re: /developer|engineer|programmer|software|it support|data|程序|开发|工程师|数据|运维/i, en: 'technology', zh: '科技',
    data: [['Public datasets on data.gov.sg or Kaggle', 'data.gov.sg 或 Kaggle 上的公开数据', 'https://data.gov.sg/']],
    q: ['A question your users or team actually ask', '你的用户或团队真正关心的问题'],
    work: ['manual steps in deployment, support tickets or reporting', '部署、工单或报表里的手工步骤'],
    co: ['a listed tech company', '上市科技公司']},
];
const IND_DEFAULT = {k: 'general', en: 'your field', zh: '你的行业',
  data: [['data.gov.sg (Singapore open data)', 'data.gov.sg（新加坡政府开放数据）', 'https://data.gov.sg/'], ['SingStat Table Builder', 'SingStat 统计表', 'https://tablebuilder.singstat.gov.sg/']],
  q: ['A real question about Singapore\'s economy or your industry', '关于新加坡经济或你所在行业的一个真实问题'],
  work: ['a slow, manual or error-prone step in your daily work', '日常工作里慢、靠手工或容易出错的环节'],
  co: ['a listed company in the industry you want to join', '你想进的行业里的一家上市公司']};
function industryOf(job) {
  const s = String(job || '');
  return (s && INDUSTRIES.find((x) => x.re.test(s))) || IND_DEFAULT;
}

// project plans: {weeks, en/zh title, why, steps, out (what to show), cv (bullet template), iv (how to talk about it)}
// {Q} {WORK} {CO} {IND} are filled from the industry; {TRACK} from the programme
const PROJECTS = {
  data: {weeks: '6–8', en: 'Analyse real data from {IND}', zh: '用{IND}的真实数据做分析',
    why: ['Shows the admissions team you can already do the work the courses build on: get data, clean it, find something, explain it.', '让招生组看到你已经能做课程要求的事：拿数据、清洗、找规律、讲清楚。'],
    steps: [['Pick one question: {Q}', '定一个问题：{Q}'],
      ['Get the data (see the sources below). Save the raw files and write down where they came from.', '拿到数据（来源见下面），保存原始文件，记下出处。'],
      ['Clean and explore it in Python (pandas) or SQL: missing values, odd rows, first charts.', '用 Python（pandas）或 SQL 清洗、初步看：缺失值、异常行、先画几张图。'],
      ['Answer the question with 3–4 clear charts and one simple model or comparison.', '用 3–4 张清楚的图加一个简单模型或对比回答问题。'],
      ['Build a one-page dashboard (Power BI or Tableau Public) and a 1-page write-up: question, method, 3 findings, 1 recommendation.', '做一页仪表盘（Power BI 或 Tableau Public）和一页总结：问题、方法、3 个发现、1 条建议。'],
      ['Put the code and write-up on GitHub; add the link to your CV.', '代码和总结放 GitHub，链接写进简历。']],
    out: ['GitHub link, dashboard link, 1-page summary', 'GitHub 链接、仪表盘链接、一页总结'],
    cv: ['Analysed [number] records of {IND} data in Python/SQL to find [finding]; built a dashboard used to [result] (github.com/...)', '用 Python/SQL 分析了 [数量] 条{IND}数据，发现 [结论]；做了仪表盘用于 [结果]（附链接）'],
    iv: ['Tell it as: the question, one surprising finding, what you would change at work because of it.', '面试这样讲：问的是什么、一个意外发现、因此你会在工作中改什么。']},
  workfix: {weeks: '4–8', en: 'Fix a real problem at work with data or automation', zh: '用数据或自动化解决工作中的一个真问题',
    why: ['The strongest evidence for an IT-in-business programme: you saw a business problem, used technology, and can show the result in numbers.', '对商科＋科技项目最有说服力：你发现业务问题，用技术解决，还能用数字证明结果。'],
    steps: [['Choose a pain point you see every week, for example {WORK}. Ask your supervisor first.', '选一个每周都碰到的麻烦，比如{WORK}。先跟主管说好。'],
      ['Measure it for 2–4 weeks (a simple Excel or Google Form log): how long, how often, how many errors.', '记录 2–4 周（Excel 或 Google 表单就行）：多久、多频繁、错几次。'],
      ['Find the main cause from the numbers, not guesses.', '从数字里找主要原因，不靠猜。'],
      ['Try one fix: a checklist, a template, an Excel formula or macro, a Power Automate flow or a small Python script.', '试一个办法：清单、模板、Excel 公式或宏、Power Automate 流程或一个小 Python 脚本。'],
      ['Measure again for 2–4 weeks and compare before and after.', '再记录 2–4 周，比较前后差别。'],
      ['Write half a page with the numbers and ask your supervisor to mention it in your reference.', '写半页总结带数字，请主管在推荐信里提到这件事。']],
    out: ['Before/after numbers, a short write-up, your supervisor as a referee', '前后对比数字、一份简短总结、主管当推荐人'],
    cv: ['Cut [task] time from [X] to [Y] minutes ([Z]%) by [what you built], adopted by [number] colleagues', '通过 [你做的工具]，把 [工作] 时间从 [X] 分钟降到 [Y] 分钟（减少 [Z]%），[数量] 位同事在用'],
    iv: ['This is your best interview story: situation, what you measured, what you built, the result, what you learned.', '这是你最好的面试故事：情况、量了什么、做了什么、结果、学到什么。'],
    note: ['Never take customer personal data or confidential files home; use counts and times only.', '不要把客户个人资料或公司机密带走，只用次数和时间这类数字。']},
  track: {weeks: '6–10', en: 'A small project in your track + one online certificate', zh: '按你想读的方向做个小项目＋一个网课证书',
    why: ['Shows you chose the track on purpose and have started learning it.', '证明你是想清楚才选这个方向，而且已经开始学了。'],
    steps: [['AI or data science: build a simple prediction model with scikit-learn on your project data and explain its accuracy honestly.', '人工智能或数据方向：用 scikit-learn 在你的项目数据上做个简单预测模型，老实说明准确率。'],
      ['FinTech: analyse a public credit or payments dataset, e.g. the credit card default data at UCI.', '金融科技：分析公开的信贷或支付数据，比如 UCI 的信用卡逾期数据。'],
      ['Cybersecurity: do an entry certificate (e.g. Google Cybersecurity) and write up a home-lab exercise.', '网络安全：考一个入门证书（比如 Google 网络安全证书），写一份自己搭环境做实验的记录。'],
      ['Digital transformation: map one process end to end, propose the digital version, estimate time and money saved.', '数字化转型：把一个流程从头到尾画出来，设计数字化方案，估算省下的时间和钱。'],
      ['Add one recognised certificate, e.g. Google Data Analytics, IBM Data Analyst or Microsoft PL-300 (Power BI).', '再加一个认可度高的证书，比如 Google Data Analytics、IBM Data Analyst 或微软 PL-300（Power BI）。']],
    out: ['Project link + certificate', '项目链接＋证书'],
    cv: ['Completed [certificate]; built [project] to [result]', '完成 [证书]；做了 [项目]，实现 [结果]'],
    iv: ['Connect it to the track: why this track, what you already tried, what you want to learn next.', '跟方向连起来：为什么选这个方向、已经试过什么、接下来想学什么。']},
};


// ---------- the application package: courses -> CV projects, work lines, statements, referees ----------
// how much each kind of course says about readiness for a programme type (title words -> weight)
const COURSE_KW = [[/information system|business information|information technology|database|programming|computing|software/i, 3], [/project management/i, 3], [/quantitative|statistic|analytics|data|decision making|econometric/i, 3], [/digital|e-?commerce/i, 1], [/operations|supply chain/i, 1.5], [/finance|financial/i, 0.6]];
// what a course project usually is, by kind of course; bullets are templates: fill the brackets from your real assignment
const COURSE_KINDS = [
  {k: 'pm', re: /project management|project planning/i,
    b: ['Planned [the project, e.g. an IT system or service rollout for a case company] in a team of [N]: scope, work breakdown and a [X]-week Gantt schedule with a budget of [S$ amount]', 'Built a risk register of [N] risks with owners and responses and presented the plan to [the class / a panel]'],
    pull: ['From the assignment brief: what project you planned, team size, tools (MS Project, Excel), schedule length, budget, the main risks and your part in it.', '从作业要求里找：规划的是什么项目、几个人、用了什么工具（MS Project、Excel）、工期多长、预算多少、主要风险、你负责哪部分。']},
  {k: 'quant', re: /quantitative|statistic|analytics|data|econometric|decision making|forecast/i,
    b: ['Analysed [a dataset, e.g. N records of sales / prices / survey answers] in [Excel / SPSS / R] with [regression / hypothesis tests / forecasting] to answer [the question]', 'Found [the main result, e.g. which factor drives Y and by how much] and recommended [an action]'],
    pull: ['From the assignment: the data you used and how many rows, the method, the tool, the main result.', '从作业里找：用了什么数据、多少条、什么方法、什么工具、主要结论。']},
  {k: 'is', re: /information system|business information|information technology|database|programming|computing|software/i,
    b: ['Designed [a system / database / app] for [a case]: requirements, data model and [tool]', 'Delivered [what it did] for [users]; [result or grade]'],
    pull: ['From the assignment: the system, the users, the tools and what you built yourself.', '从作业里找：做的是什么系统、给谁用、用了什么工具、你自己做了哪部分。']},
  {k: 'corpfin', re: /corporate finance|financial decision|financial management/i,
    b: ['Built a capital-budgeting model in Excel (NPV, IRR, payback) for [a project or company] and tested [N] scenarios', 'Recommended [accept / reject] using a [x]% cost of capital and explained the main risks'],
    pull: ['From the assignment: the company or project, the methods, the cost of capital, your recommendation.', '从作业里找：分析的公司或项目、用的方法、资本成本、你的结论。']},
  {k: 'invest', re: /investment|portfolio|valuation|securities|derivative|financial instruments|fixed income/i,
    b: ['Valued [company] with DCF and peer multiples / built a [N]-asset portfolio using [method]', 'Reached [a target price / a return against a benchmark] and set out the main risks'],
    pull: ['From the assignment: the company or assets, the method, the result.', '从作业里找：分析的公司或资产、方法、结果。']},
  {k: 'mkt', re: /marketing|e-?commerce|social media|digital|brand|consumer/i,
    b: ['Designed a [digital marketing / e-commerce] plan for [brand]: channels, budget and KPIs such as click-through and conversion', 'Estimated [the reach / sales effect] and presented it to [the class / the client]'],
    pull: ['From the assignment: the brand, the channels, the numbers you used.', '从作业里找：品牌、渠道、用到的数字。']},
  {k: 'entre', re: /entrepreneur|business mind|innovation|strategy|strategic|new venture/i,
    b: ['Developed a business plan for [the idea]: market size, [N] customer interviews and a [3]-year financial forecast', 'Pitched it to [a panel]; [the result]'],
    pull: ['From the assignment: the idea, the research you did, the numbers, the result.', '从作业里找：创意、做了什么调研、数字、结果。']},
  {k: 'econ', re: /economics|economy|international finance|global business/i,
    b: ['Analysed [an economic or international business issue] using [data / model]', 'Concluded [finding] and its effect on [businesses / policy]'],
    pull: ['From the assignment: the question, data, method and conclusion.', '从作业里找：问题、数据、方法、结论。']},
  {k: 'acct', re: /accounting|audit|tax/i,
    b: ['Prepared [financial statements / an audit plan / a tax computation] for [a case company]', 'Identified [issue] and proposed [fix]'],
    pull: ['From the assignment: the company, the task, what you found.', '从作业里找：公司、任务、发现了什么。']},
  {k: 'gen', re: /./,
    b: ['[What you did in the main assignment] for [whom / what case]', '[Result, with a number where possible]'],
    pull: ['From the assignment brief: the task, your part and the result.', '从作业要求里找：任务、你的部分、结果。']},
];
