// ---------- SMU MITB: everything that changes with the track you choose ----------
// The two tracks and the suggestion come from lib/tracks.mjs (TRK). This file holds what to learn, build, write and
// practise for each one. Course names are the core courses on SMU's programme page (December 2026).
const isMitb = () => PR.id === TRK.MITB;

// goals: the jobs each track leads to, main one first. Text that goes into the materials is in English.
const TRACK_PACK = {
  dsa: {
    goals: ['indus', 'finsvc'], fits: ['indus', 'finsvc'], order: ['data', 'track', 'workfix'], lead: 'quant',
    skills: ['Python', 'SQL', 'Statistics', 'Power BI'],
    learn: ['Python and SQL first (about 3 months, evenings), then Power BI. Then do the projects below.', '先学 Python 和 SQL（晚上学，约 3 个月），再学 Power BI，然后做下面的项目。'],
    cert: ['Google Data Analytics, then Microsoft PL-300 (Power BI)', 'Google Data Analytics，然后微软 PL-300（Power BI）'],
    why: 'Applied Machine Learning and Query Processing & Optimisation would give me the technical base I am missing, while the Data Analytics Lab and Data Science for Business would teach me to turn results into decisions that a manager can use',
    limit: 'I can clean data and build simple models, but I lack the foundations in databases, statistics and machine learning that an organisation needs before it trusts a model with live operations.',
    lesson: 'good service depends as much on how information flows as on how hard people work', open: 'My interest in data began at', focus: 'analysis',
    personal: (av) => `My personal goal is to become a bridge between frontline teams and technology teams: someone who can explain a model to ${av ? 'a duty manager' : 'an operations manager'} and ${av ? 'a counter problem' : 'a frontline problem'} to an engineer.`,
    close2: (p, av) => `At ${p}, I hope to turn it into a career of solving operational problems with data${av ? ', rather than one counter at a time' : ''}.`,
    projPS: () => `I ${projDone('data') ? 'also ' : 'then '}searched 9.5 million synthetic payments for money laundering${has('tools', 'Python') ? ' in SQL and Python' : ''}, put the results on one dashboard, and learned that a rule which catches more criminals also stops more honest customers.`,
    projCV: () => ['Credit Card Default Model', [`Built a scorecard and two challenger models${has('tools', 'Python') ? ' in Python' : ''} on 30,000 real, anonymous customers and set the cut-off by expected loss.`]],
    ref: (S, s) => `${S} ${vb('pay')} close attention to numbers and details, and ${vb('ask')} why a problem keeps coming back instead of only working around it.`,
    refAsk: ['how careful you are with numbers and details, and an example of you noticing a pattern', '你对数字和细节仔细，举一个你发现规律的例子'],
    proj: {weeks: '4–6', en: 'Predict which credit card customers will miss a payment', zh: '预测哪些信用卡客户会逾期',
      why: ['The data track is about models that help someone decide. A bank decides on this one every day.', '数据方向看重"模型能帮人做决定"。银行每天都在用这种模型做决定。'],
      steps: [['Open the starter notebook: 30,000 real, anonymous customers.', '打开起步笔记本：3 万个真实的匿名客户。'],
        ['Start with a simple scorecard, then try two stronger models.', '先做简单的评分卡，再试两个更强的模型。'],
        ['Test on customers the model has not seen.', '用模型没见过的客户来测。'],
        ['Put a price on both mistakes and choose the cut-off.', '给两种错误定价，选出那条线。'],
        ['Write down where it fails and for whom.', '写清楚它在哪里、对谁会错。']],
      out: ['A public notebook and the document a bank would keep', '一份公开的笔记本，加一份银行会留档的说明'], cv: ['Predicted defaults on 30,000 real customers with [method]; caught [X]% of them on unseen data', '用 [方法] 预测 3 万个真实客户会不会逾期，在没见过的数据里抓到 [X]%'],
      iv: ['Say honestly what it gets wrong and why; that shows more than a high score.', '老实讲它哪里会错、为什么，比报一个高分更有说服力。'], links: [['Starter notebook', '起步笔记本', 'https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/credit-card-default.ipynb']]},
    iv: [['Explain a chart or model you built to someone who is not technical.', '把你做过的一个图表或模型，讲给不懂技术的人听。', 'Whether you can turn analysis into a decision', '能不能把分析变成决定', 'One question, one finding, one decision. Use the credit card project: who needs it, and what they would do differently.', '一个问题、一个发现、一个决定。用信用卡项目讲：谁需要它，他会因此改变什么。'],
      ['How do you know whether a model is any good?', '你怎么判断一个模型好不好？', 'That you understand testing', '懂不懂测试', 'Compare it with a simple baseline, test it on data it has not seen, and say which mistake costs more. Your portfolio project did this with a final year the model had never seen.', '和最简单的基线比，用没见过的数据测，再说哪种错代价更大。你的投资组合作业就是用没见过的最后一年来检验的。'],
      ['Your data is messy or has gaps. What do you do?', '数据很乱、有缺失，你怎么办？', 'Practical sense', '实际动手的经验', 'Find out where it came from, count what is missing, decide on a rule and write it down, then check how much the answer changes.', '先查数据怎么来的，数清楚缺多少，定一条处理规则并写下来，再看答案变了多少。']],
  },
  fta: {
    goals: ['finsvc'], fits: ['finsvc'], order: ['track', 'data', 'workfix'], lead: 'quant',
    skills: ['SQL', 'Excel', 'Python', 'Statistics'],
    learn: ['SQL and Python first, then how card payments, e-wallets and anti-fraud checks work (the MAS website and annual reports of banks are free).', '先学 SQL 和 Python，再弄懂刷卡、电子钱包和反欺诈是怎么运作的（金管局网站和银行年报都免费）。'],
    cert: ['Google Data Analytics; FRM Part I or CFA Level I only if you aim for risk or investment', 'Google Data Analytics；想做风险或投资再考 FRM 一级或 CFA 一级'],
    why: 'RiskTech & RegTech and Digital Payments & Innovations would show me how institutions move money safely and detect risk, while Digital Banking & Trends and Fintech Innovations & Startups would teach me how new services are designed',
    limit: 'I understand how money and risk work on paper, and I can run a basic analysis, but I lack the technical foundations to build the systems that move payments and flag fraud in real time.',
    lesson: 'trust depends on catching the one detail that is wrong without holding up everyone who did nothing wrong', lessonBad: 'a service earns its customers\' trust on its worst days, not on its best ones', open: 'My interest in how money and data meet began at', focus: 'finance and analysis',
    personal: () => 'My personal goal is to help build financial services that are both safe and simple, because I have seen how much people value a system that works the first time.',
    close2: (p) => `At ${p}, I hope to turn it into a career of making financial services safer and simpler to use.`,
    projPS: () => `I ${projDone('data') ? 'also ' : ''}built a system${has('tools', 'Python') ? ' in SQL and Python' : ''} that searches 9.5 million synthetic payments for money laundering, and learned that a rule which catches more criminals also stops more honest customers.`,
    projCV: () => ['Anti-Money-Laundering Monitoring', [`Wrote rules and a model${has('tools', 'Python') ? ' in SQL and Python' : ''} that search 9.5 million synthetic payments for laundering, and compared how many accounts each finds with the same number of alerts a day.`]],
    ref: (S, s) => `${S} ${vb('follow')} every document and payment check exactly, even when the queue is long, which matters in any financial role.`,
    refAsk: ['that you follow document and payment checks exactly, and can be trusted', '你核对证件、款项一丝不苟，值得信任'],
    proj: {weeks: '4–6', en: 'Find the laundering in 9.5 million payments', zh: '从 950 万笔付款里找出洗钱',
      why: ['Fintech roles are about two things at once: stop bad money, and don\'t hold up honest customers. This project shows you understand both.', '金融科技的岗位要同时做到两件事：拦住坏钱，又别耽误老实客户。这个项目正好说明你懂。'],
      steps: [['Open the starter notebook and load 9.5 million made-up payments, one in a thousand of them laundering.', '打开起步笔记本，读进 950 万笔人造付款，其中千分之一是洗钱。'],
        ['Write five rules in SQL and score each one.', '用 SQL 写五条规则，每条打分。'],
        ['Train a model and compare it with the rules at the same number of alerts a day.', '做一个模型，用同样多的警报名额和规则比。'],
        ['Work twenty alerts and write up the cases.', '查二十个警报，写成个案。'],
        ['Publish the code, and write eight pages for a head of compliance.', '公开代码，给反洗钱主管写八页报告。']],
      out: ['A public repository, a report and a talk', '一个公开的仓库、一份报告、一段讲解'], cv: ['Found [X]% of laundering accounts among 9.5 million synthetic payments with 100 alerts a day, against [Y]% for rules alone', '在 950 万笔付款里，每天 100 个警报，找出 [X]% 的洗钱账户，只用规则是 [Y]%'],
      iv: ['Talk about the trade-off, not the algorithm.', '讲取舍，不要讲算法细节。'], links: [['Starter notebook', '起步笔记本', 'https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/aml-monitoring.ipynb'], ['MAS on transaction monitoring', '金管局：交易监控指引', 'https://www.mas.gov.sg/regulation/guidance/guidance-for-effective-amlcft-tm-controls']]},
    iv: [['Which fintech product do you like, and how does it make money?', '你喜欢哪个金融科技产品？它靠什么赚钱？', 'Real interest in the industry', '对行业是不是真感兴趣', 'Pick one you use, such as an e-wallet or a multi-currency card. Say what problem it solves, where its income comes from (fees, exchange rates, interest) and one risk it carries.', '挑一个你自己在用的，比如电子钱包或多币种卡。讲它解决什么问题、收入从哪来（手续费、汇率差、利息）、有什么风险。'],
      ['A fraud system is blocking good customers. What would you do?', '反欺诈系统误拦了正常客户，你怎么办？', 'Balancing risk and service', '能不能平衡风险和服务', 'Compare the cost of each mistake, adjust the limit, send unclear cases to a person, and measure again. In your monitoring project you did exactly this: the same 100 alerts a day, and which rule finds more. At a check-in counter you make the same trade-off between checks and queues.', '比较两种错误的代价，调整界限，拿不准的交给人看，再测一次。反洗钱监控那个项目做的就是这件事：每天同样 100 个警报，看哪条规则抓得多。你在柜台核对证件和控制排队，也是同样的取舍。'],
      ['How do your finance courses help you here?', '你学的金融课在这里有什么用？', 'That your background fits', '背景对不对口', 'Corporate finance taught you cash flow and risk; the portfolio project taught you to estimate risk from data and test it. Say what is still missing: building systems.', '公司金融让你懂现金流和风险，投资组合作业让你会用数据估计风险并检验。再说还缺什么：做系统的能力。']],
  },
};
// the courses that lead the CV and statement for each track (weights by course title)
const TRACK_KW = {
  fta: [[/corporate finance|investment|portfolio|derivative|risk|banking|financial instruments/i, 3], [/quantitative|statistic|analytics|econometric|decision making/i, 3], [/information system|programming|database/i, 2], [/finance|financial/i, 2]],
};

const suitCtx = () => ({mk: TRK.majorKindOf(P.major), tools: [...new Set([...(P.skills || []), ...arr('tools')])], ind: TRK.workKind(enOnly(A.jobEn) || P.job)});
// today's openings and your marks come from the main page, so both pages suggest the same order
const suitList = () => { const tk = CTX && CTX.tk; return TRK.rankTracks({...suitCtx(), market: tk ? Object.fromEntries(Object.entries(tk).map(([k, v]) => [k, {site: v[0] || 0, real: v[3] || 0}])) : null, taste: (CTX && CTX.taste) || null}); };
/** The track in use: the one chosen, or the best fit until one is chosen. null for other programmes. */
function trackFor() {
  if (!isMitb()) return null;
  const want = (A.trackBy || {})[PR.id] || '', k = TRACK_PACK[want] ? want : suitList()[0].k;
  return {...TRK.MITB_TRACKS.find((t) => t.k === k), ...TRACK_PACK[k]};
}
/** Goals that match the track: what you picked, the matching ones first; the track's own goal when none of them match. */
function trackGoals(raw, t) {
  const fit = raw.filter((g) => t.fits.includes(g)), rest = raw.filter((g) => !t.fits.includes(g));
  return (fit.length ? [...fit, ...rest] : [t.goals[0], ...(rest.length ? rest : t.goals.slice(1))]).slice(0, 2);
}

// ---- the track picker at the top of the page ----

// ---- job sites: one click opens the results ----
const slugOf = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const siteLinks = (q) => { const e = encodeURIComponent(q), slug = slugOf(q); return [['LinkedIn', `https://www.linkedin.com/jobs/search/?keywords=${e}&location=Singapore&geoId=102454443`], ['JobStreet', `https://sg.jobstreet.com/${slug}-jobs`], ['Indeed', `https://sg.indeed.com/jobs?q=${e}&l=Singapore`], ['Glassdoor', `https://www.glassdoor.sg/Job/singapore-${slug}-jobs-SRCH_IL.0,9_IC3235921_KO10,${10 + slug.length}.htm`]]; };
const linkRow = (ls) => `<span class="lk">${ls.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</span>`;
