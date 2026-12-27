// ---------- SMU MITB: everything that changes with the track you choose ----------
// The five tracks and the suggestion come from lib/tracks.mjs (TRK). This file holds what to learn, build, write and
// practise for each one. Course names are the core courses on SMU's programme page (December 2026).
const isMitb = () => PR.id === TRK.MITB;
const normTrack = (k) => (k === 'cyber' ? 'cyb' : k);

// goals: the jobs each track leads to, main one first. Text that goes into the materials is in English.
const TRACK_PACK = {
  dsa: {
    goals: ['indus', 'finsvc'], fits: ['indus', 'finsvc'], order: ['data', 'track', 'workfix'], lead: 'quant',
    skills: ['Python', 'SQL', 'Statistics', 'Power BI'],
    learn: ['Python and SQL first (about 3 months, evenings), then Power BI. Then do the two flight-delay projects below.', '先学 Python 和 SQL（晚上学，约 3 个月），再学 Power BI，然后做下面两个航班延误的项目。'],
    cert: ['Google Data Analytics, then Microsoft PL-300 (Power BI)', 'Google Data Analytics，然后微软 PL-300（Power BI）'],
    why: 'Applied Machine Learning and Query Processing & Optimisation would give me the technical base I am missing, while the Data Analytics Lab and Data Science for Business would teach me to turn results into decisions that a manager can use',
    limit: 'I can clean data and build simple models, but I lack the foundations in databases, statistics and machine learning that an organisation needs before it trusts a model with live operations.',
    lesson: 'good service depends as much on how information flows as on how hard people work', open: 'My interest in data began at', focus: 'analysis',
    personal: (av) => `My personal goal is to become a bridge between frontline teams and technology teams: someone who can explain a model to ${av ? 'a duty manager' : 'an operations manager'} and ${av ? 'a counter problem' : 'a frontline problem'} to an engineer.`,
    close2: (p, av) => `At ${p}, I hope to turn it into a career of solving operational problems with data${av ? ', rather than one counter at a time' : ''}.`,
    projPS: (av) => `I then built a prediction model${has('tools', 'Python') ? ' in Python' : ''} on the same data to estimate which ${av ? 'flights' : 'cases'} were likely to be late, and compared it with a simple baseline to see what the data could and could not tell me.`,
    projCV: (av) => ['Delay Prediction Model', [`Predicted late ${av ? 'flights' : 'cases'} from past records${has('tools', 'Python') ? ' in Python (scikit-learn)' : ''}, tested the model on data it had not seen and compared it with a simple baseline.`]],
    ref: (S, s) => `${S} ${vb('pay')} close attention to numbers and details, and ${vb('ask')} why a problem keeps coming back instead of only working around it.`,
    refAsk: ['how careful you are with numbers and details, and an example of you noticing a pattern', '你对数字和细节仔细，举一个你发现规律的例子'],
    proj: {weeks: '4–6', en: 'Predict which flights will be late (uses the data from project 1)', zh: '预测哪些航班会延误（接着用项目 1 的数据）',
      why: ['The data science track is about models that help someone decide. This takes your own data one step further than a chart.', '数据方向看重"模型能帮人做决定"。这个项目用你自己的数据，比做图表再往前走一步。'],
      steps: [['Choose what to predict: "Will this departure be more than 15 minutes late?"', '定好要预测什么："这班飞机会不会晚 15 分钟以上？"'],
        ['Turn each flight into columns: hour, weekday, airline, destination, how late the previous flights were.', '把每个航班变成几列：几点、星期几、航空公司、目的地、前几班晚了多久。'],
        ['Start with a baseline (always guess "on time"), then logistic regression, then a random forest in scikit-learn.', '先做最笨的基线（全猜"准点"），再用 scikit-learn 做逻辑回归，最后做随机森林。'],
        ['Test on weeks the model has not seen. Report how many late flights it catches and how often it raises a false alarm.', '用模型没见过的几周来测试，写清楚能抓到多少延误、误报多少。'],
        ['One page: what a duty manager could do with it (extra counters, earlier calls), and where it fails.', '写一页：值班经理能怎么用（加开柜台、提前广播），以及它在哪里不准。']],
      out: ['A notebook on GitHub and a one-page summary', 'GitHub 上的代码笔记＋一页总结'], cv: ['Predicted late flights with [method]; caught [X]% of delays on unseen weeks', '用 [方法] 预测航班延误，在没见过的几周里抓到 [X]% 的延误'],
      iv: ['Say honestly what it gets wrong and why; that shows more than a high score.', '老实讲它哪里会错、为什么，比报一个高分更有说服力。'], links: []},
    iv: [['Explain a chart or model you built to someone who is not technical.', '把你做过的一个图表或模型，讲给不懂技术的人听。', 'Whether you can turn analysis into a decision', '能不能把分析变成决定', 'One question, one finding, one decision. Use the flight-delay project: who needs it, and what they would do differently.', '一个问题、一个发现、一个决定。用航班延误项目讲：谁需要它，他会因此改变什么。'],
      ['How do you know whether a model is any good?', '你怎么判断一个模型好不好？', 'That you understand testing', '懂不懂测试', 'Compare it with a simple baseline, test it on data it has not seen, and say which mistake costs more. Your portfolio project did this with a final year the model had never seen.', '和最简单的基线比，用没见过的数据测，再说哪种错代价更大。你的投资组合作业就是用没见过的最后一年来检验的。'],
      ['Your data is messy or has gaps. What do you do?', '数据很乱、有缺失，你怎么办？', 'Practical sense', '实际动手的经验', 'Find out where it came from, count what is missing, decide on a rule and write it down, then check how much the answer changes.', '先查数据怎么来的，数清楚缺多少，定一条处理规则并写下来，再看答案变了多少。']],
  },
  fta: {
    goals: ['finsvc'], fits: ['finsvc'], order: ['track', 'data', 'workfix'], lead: 'quant',
    skills: ['SQL', 'Excel', 'Python', 'Statistics'],
    learn: ['SQL and Python first, then how card payments, e-wallets and anti-fraud checks work (the MAS website and annual reports of banks are free).', '先学 SQL 和 Python，再弄懂刷卡、电子钱包和反欺诈是怎么运作的（金管局网站和银行年报都免费）。'],
    cert: ['Google Data Analytics; FRM Part I or CFA Level I only if you aim for risk or investment', 'Google Data Analytics；想做风险或投资再考 FRM 一级或 CFA 一级'],
    why: 'RiskTech & RegTech and Digital Payments & Innovations would show me how institutions move money safely and detect risk, while Digital Banking & Trends and Fintech Innovations & Startups would show me how new services are designed',
    limit: 'I understand how money and risk work on paper, and I can run a basic analysis, but I lack the technical foundations to build the systems that move payments and flag fraud in real time.',
    lesson: 'trust depends on catching the one detail that is wrong without holding up everyone who did nothing wrong', lessonBad: 'a service earns its customers\' trust on its worst days, not on its best ones', open: 'My interest in how money and data meet began at', focus: 'finance and analysis',
    personal: () => 'My personal goal is to help build financial services that are both safe and simple, because I have seen how much people value a system that works the first time.',
    close2: (p) => `At ${p}, I hope to turn it into a career of making financial services safer and simpler to use.`,
    projPS: () => `I ${projDone('data') ? 'also ' : ''}analysed a public dataset of card transactions${has('tools', 'Python') ? ' in Python' : ''} to learn how fraud is detected, and saw how a rule that catches more fraud also blocks more honest customers.`,
    projCV: () => ['Card Fraud Detection Analysis', [`Analysed a public dataset of 284,807 card transactions${has('tools', 'Python') ? ' in Python' : ''} to find the signals of fraud, and compared how many frauds each rule catches with how many honest customers it blocks.`]],
    ref: (S, s) => `${S} ${vb('follow')} every document and payment check exactly, even when the queue is long, which matters in any financial role.`,
    refAsk: ['that you follow document and payment checks exactly, and can be trusted', '你核对证件、款项一丝不苟，值得信任'],
    proj: {weeks: '4–6', en: 'Find the fraud in card payments', zh: '从刷卡记录里找出欺诈交易',
      why: ['Fintech roles are about two things at once: stop bad transactions, and don\'t annoy good customers. This project shows you understand both.', '金融科技的岗位要同时做到两件事：拦住坏交易，又别误伤好客户。这个项目正好说明你懂。'],
      steps: [['Download the public card-fraud dataset on Kaggle (284,807 transactions, 492 of them fraud).', '下载 Kaggle 上公开的信用卡欺诈数据（284,807 笔交易，其中 492 笔是欺诈）。'],
        ['Look at how rare fraud is, and why "99.8% accurate" can still be useless.', '先看欺诈有多少见，弄明白为什么"准确率 99.8%"也可能没用。'],
        ['Write a simple rule first, then a logistic regression. Compare the frauds caught with the honest customers blocked.', '先写一条简单规则，再做逻辑回归，比较各抓到多少欺诈、误拦多少正常客户。'],
        ['Put rough costs on both mistakes and choose the setting you would recommend to a bank.', '给两种错误估一个成本，选出你会推荐给银行的设置。'],
        ['One page for a risk manager: what to block, what to review by hand, what to let through.', '写一页给风控经理：哪些直接拦、哪些人工看、哪些放行。']],
      out: ['A notebook on GitHub and a one-page note to a risk manager', 'GitHub 上的代码笔记＋一页给风控经理的说明'], cv: ['Compared fraud rules on 284,807 card transactions; caught [X]% of fraud while blocking [Y]% of honest customers', '用 284,807 笔刷卡记录比较反欺诈规则，抓到 [X]% 欺诈，误拦 [Y]% 正常客户'],
      iv: ['Talk about the trade-off, not the algorithm.', '讲取舍，不要讲算法细节。'], links: [['Credit-card fraud data (Kaggle)', '信用卡欺诈数据（Kaggle）', 'https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud'], ['MAS statistics', '新加坡金管局统计数据', 'https://www.mas.gov.sg/statistics']]},
    iv: [['Which fintech product do you like, and how does it make money?', '你喜欢哪个金融科技产品？它靠什么赚钱？', 'Real interest in the industry', '对行业是不是真感兴趣', 'Pick one you use, such as an e-wallet or a multi-currency card. Say what problem it solves, where its income comes from (fees, exchange rates, interest) and one risk it carries.', '挑一个你自己在用的，比如电子钱包或多币种卡。讲它解决什么问题、收入从哪来（手续费、汇率差、利息）、有什么风险。'],
      ['A fraud system is blocking good customers. What would you do?', '反欺诈系统误拦了正常客户，你怎么办？', 'Balancing risk and service', '能不能平衡风险和服务', 'Compare the cost of each mistake, adjust the limit, send unclear cases to a person, and measure again. At a check-in counter you make the same trade-off between checks and queues.', '比较两种错误的代价，调整界限，拿不准的交给人看，再测一次。你在柜台核对证件和控制排队，也是同样的取舍。'],
      ['How do your finance courses help you here?', '你学的金融课在这里有什么用？', 'That your background fits', '背景对不对口', 'Corporate finance taught you cash flow and risk; the portfolio project taught you to estimate risk from data and test it. Say what is still missing: building systems.', '公司金融让你懂现金流和风险，投资组合作业让你会用数据估计风险并检验。再说还缺什么：做系统的能力。']],
  },
  dt: {
    goals: ['dt', 'indus'], fits: ['dt', 'product', 'consult'], order: ['track', 'data', 'workfix'], lead: 'pm',
    skills: ['Excel', 'Process mapping', 'Agile', 'Power BI'],
    learn: ['Learn to draw a process map and write a one-page business case, then Agile basics (the Scrum Guide is free). Basic Python is enough.', '先学画流程图、写一页纸的改进方案，再学敏捷基础（Scrum Guide 免费）。Python 会基础就够。'],
    cert: ['Google Project Management, or Professional Scrum Master I (PSM I)', 'Google Project Management，或者 PSM I（敏捷入门证书）'],
    why: 'Digital Transformation Strategy and Digital Organisation & Change Management would teach me how to plan a change and bring people with it, while Agile & DevSecOps and Digital Product Management would teach me how digital services are actually built',
    limit: 'I can see where a process breaks and sketch a better one, but I lack the training to choose the right technology, prove its value and lead people through the change.',
    lesson: 'a broken process defeats even the hardest-working team', open: 'My interest in how projects and systems are run began at', focus: 'projects and analysis',
    personal: (av) => `My personal goal is to become the person who stands between frontline teams and technology teams, so that new systems fit the way ${av ? 'an airport' : 'an organisation'} really works.`,
    close2: (p) => `At ${p}, I hope to turn it into a career of fixing the processes that slow people down.`,
    projPS: () => 'I also mapped one work process from start to finish, timed each step and designed a digital version that removes the slowest ones.',
    projCV: () => ['Process Digitalisation Proposal', ['Mapped one work process step by step, timed each stage, and designed a digital version with a one-page business case.']],
    ref: (S, s) => `${S} ${vb('work')} well across teams and ${pron().is} quick to suggest a simpler way when a procedure slows everyone down.`,
    refAsk: ['a time you made a procedure simpler and how colleagues took to it', '你让某个流程变简单的例子，同事接受得怎么样'],
    proj: {weeks: '4–6', en: 'Turn one paper or manual process into a digital one', zh: '把一个手工流程改成数字化的',
      why: ['The digital transformation track is about changing how work is done. A small change you designed yourself is the best proof.', '数字化转型方向学的就是"改变做事的方式"。自己设计过一个小改变，就是最好的证明。'],
      steps: [['Pick one small process you see every shift, such as the shift handover or a baggage case log. Ask your supervisor before you start.', '挑一个每班都见到的小流程，比如交接班或行李个案登记。开始前先问主管。'],
        ['Draw it step by step and time each step for a week. Count the errors and the re-typing.', '把它一步一步画出来，计时一周，数出错和重复录入的次数。'],
        ['Design the digital version: an online form and one shared sheet are enough. Draw the screens.', '设计数字版：一个在线表单加一张共享表就够，把界面画出来。'],
        ['If your supervisor agrees, let one team try it for a week and compare the times.', '主管同意的话，让一个小组试一周，对比前后时间。'],
        ['Write a one-page business case: problem, solution, minutes saved, cost, risks. Never use passengers\' personal data.', '写一页方案：问题、做法、省多少分钟、花费、风险。不要用旅客的个人信息。']],
      out: ['Before-and-after process map and a one-page business case', '改前改后的流程图＋一页方案'], cv: ['Redesigned [process]: cut handling time from [X] to [Y] minutes in a one-week trial', '重新设计 [流程]，试用一周，处理时间从 [X] 分钟降到 [Y] 分钟'],
      iv: ['Spend most of the answer on people: who disagreed and how you won them over.', '重点讲人：谁反对、你怎么说服他。'], links: [['Scrum Guide (free)', 'Scrum 指南（免费）', 'https://scrumguides.org/'], ['Google Project Management', 'Google 项目管理证书', 'https://grow.google/certificates/project-management/']]},
    iv: [['Staff don\'t want to use your new system. What do you do?', '员工不愿意用新系统，你怎么办？', 'Leading change', '能不能带着人改变', 'Listen first, find who loses time because of it, fix that, let one team try it, then show the minutes saved. Use a real example from work.', '先听他们说，找出谁因为它更费时间，先改掉，让一个小组先试，再把省下的时间拿出来看。用工作里的真例子。'],
      ['Which process would you digitise first where you work, and why?', '你现在的工作里，先把哪个流程数字化？为什么？', 'Judgement', '判断力', 'Compare how often it happens, how many minutes it wastes, how many errors it causes and how hard it is to change. Start with a small one that shows a result.', '比较它多久发生一次、浪费多少分钟、出多少错、改起来难不难。先挑小的、能看到结果的。'],
      ['Tell me about a project you planned: scope, people, risks and time.', '讲一个你规划过的项目：范围、人、风险、时间。', 'Project skills', '项目管理能力', 'Use your project management course (stakeholder and risk registers, RACI, critical path), then link it to the improvement you made or want to make at work.', '用你的项目管理课（干系人和风险登记表、分工表、关键路径），再连到你在工作里做的或想做的改进。']],
  },
  ai: {
    goals: ['ai'], fits: ['ai'], order: ['track', 'data', 'workfix'], lead: 'quant',
    skills: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
    learn: ['This track needs solid programming. Learn Python properly (functions, testing, Git), then statistics and linear algebra, then machine learning. Plan 9–12 months.', '这个方向要扎实的编程。先把 Python 学扎实（函数、测试、Git），再学统计和线性代数，再学机器学习。留 9–12 个月。'],
    cert: ['Machine Learning Specialization (DeepLearning.AI and Stanford, on Coursera)', 'Machine Learning Specialization（Coursera，DeepLearning.AI 和斯坦福）'],
    why: 'Algorithm Design & Implementation and Applied Machine Learning would give me the technical depth I am missing, while Artificial Intelligence and Uncertainty Reasoning and Query Processing & Optimisation would teach me to build systems that still work when data is large or incomplete',
    limit: 'I can train a simple model and explain its results, but I lack the depth in algorithms, probability and engineering to build an AI system that people can depend on.',
    lesson: 'the hardest part of a problem is often making sense of too much information too quickly', open: 'My interest in modelling began at', focus: 'modelling',
    personal: () => 'My personal goal is to build AI that frontline staff trust, because I know what it costs when a tool fails in front of a queue.',
    close2: (p) => `At ${p}, I hope to turn it into a career of building AI that people can rely on.`,
    projPS: (av) => `I ${projDone('data') ? 'also ' : ''}built a text classifier${has('tools', 'Python') ? ' in Python' : ''} that sorts ${av ? 'airline passengers\'' : 'customers\''} messages by complaint, starting from a simple baseline and then studying the messages it still got wrong.`,
    projCV: (av) => [`${av ? 'Airline Feedback' : 'Customer Feedback'} Classifier`, [`Built a model${has('tools', 'Python') ? ' in Python' : ''} that sorts ${av ? 'airline passengers\'' : 'customers\''} messages by topic of complaint; compared a simple baseline with a stronger model and analysed the errors.`]],
    ref: (S, s) => `${S} ${vb('learn')} new tools quickly and ${vb('work')} through a problem step by step until it is solved.`,
    refAsk: ['how fast you pick up new tools, and how you keep going until a problem is solved', '你学新工具快，遇到问题会一直解决到底'],
    proj: {weeks: '6–8', en: 'Sort passengers\' complaints automatically with AI', zh: '用 AI 自动给旅客的投诉分类',
      why: ['Shows real coding and an honest test of a model, on a problem you know from work.', '能看出你真会写代码、会老实检验模型，而且是你工作里熟悉的问题。'],
      steps: [['Download the public airline feedback data on Kaggle (14,640 messages to US airlines).', '下载 Kaggle 上公开的航空公司评价数据（14,640 条发给美国航空公司的消息）。'],
        ['Baseline first: count words and use logistic regression in scikit-learn.', '先做基线：用词频加 scikit-learn 的逻辑回归。'],
        ['Then try a small pre-trained language model and compare the two on messages neither has seen.', '再试一个小的预训练语言模型，用两者都没见过的消息来比较。'],
        ['Read 50 mistakes and write down why they happen (sarcasm, two complaints in one message).', '读 50 条判错的，写下原因（反话、一条里有两个投诉）。'],
        ['Publish the code with a README and a small demo page.', '把代码、说明文档和一个小演示页面放上 GitHub。']],
      out: ['GitHub repository with README, tests and a demo', '带说明、测试和演示的 GitHub 项目'], cv: ['Built a complaint classifier on 14,640 messages; improved [measure] from [X] to [Y] over the baseline', '用 14,640 条消息做投诉分类模型，[指标] 从基线的 [X] 提高到 [Y]'],
      iv: ['Be ready to open the code and explain any line.', '准备好打开代码，任何一行都讲得出来。'], links: [['Airline feedback data (Kaggle)', '航空公司评价数据（Kaggle）', 'https://www.kaggle.com/datasets/crowdflower/twitter-airline-sentiment']]},
    iv: [['How strong is your programming? Give an example.', '你的编程到什么程度？举个例子。', 'Whether you can keep up', '跟不跟得上', 'Open your GitHub project: what you wrote yourself, a bug you fixed, how you tested it. Be honest about your level and say what you are learning now.', '打开你的 GitHub 项目：哪些是自己写的、修过什么错、怎么测试的。老实说水平，再说现在在学什么。'],
      ['Explain overfitting with an example.', '举例说明什么是"过拟合"。', 'Basic understanding', '基本概念', 'A model that memorises: very good on old data, poor on new data. Your portfolio project, tested on a final year it had never seen, is a ready example.', '就是死记硬背：旧数据上很准，新数据上不准。你的投资组合作业用没见过的最后一年检验，就是现成例子。'],
      ['When should a company not use AI?', '什么时候公司不该用 AI？', 'Judgement', '判断力', 'When a simple rule does the job, when nobody can explain a costly mistake, or when the data is poor. Give one example from your workplace.', '一条简单规则就能解决的时候、犯错代价大又解释不清的时候、数据很差的时候。举一个你工作里的例子。']],
  },
  cyb: {
    goals: ['cyber'], fits: ['cyber'], order: ['track', 'workfix', 'data'], lead: 'is',
    skills: ['Networking', 'Linux', 'Python', 'Information Security'],
    learn: ['Start with how networks and Linux work, then security basics, then simple Python scripts. Plan 6–9 months.', '先学网络和 Linux 是怎么运作的，再学安全基础，再学写简单的 Python 脚本。留 6–9 个月。'],
    cert: ['Google Cybersecurity, then CompTIA Security+', 'Google Cybersecurity，然后 CompTIA Security+'],
    why: 'Cybersecurity Technology & Applications and Threat Intelligence & Incident Response would give me the technical grounding to detect and stop attacks, while Strategic Cybersecurity Management and AI-Driven Security Analysis would teach me how organisations decide what to protect first',
    limit: 'I understand why procedures and identity checks matter, but I lack the technical grounding in networks, systems and threat analysis to protect what an operation depends on.',
    lesson: 'a system is only as safe as the checks that people carry out every single time', lessonBad: 'an organisation depends on systems that nobody notices until they fail', open: 'My interest in risk began at', focus: 'risk and systems',
    personal: () => 'My personal goal is to become someone an organisation trusts to keep its systems running and its customers\' data safe.',
    close2: (p) => `At ${p}, I hope to turn it into a career of keeping critical systems safe.`,
    projPS: () => `I ${projDone('data') ? 'also ' : ''}built a small home lab, practised spotting suspicious activity in its logs and wrote up what I found as an incident report.`,
    projCV: () => ['Security Home Lab', ['Built a small home lab, reviewed its logs for suspicious activity and wrote an incident report with recommended controls.']],
    ref: (S, s) => `${S} ${vb('take')} security procedures seriously and never ${vb('skip')} a check, whatever the pressure.`,
    refAsk: ['that you never skip a security check and can be trusted with sensitive information', '你从不跳过安全检查，敏感信息交给你放心'],
    proj: {weeks: '5–8', en: 'A home lab and one incident report', zh: '自己搭一个小实验环境，写一份安全事件报告',
      why: ['Security teams want to see that you can read logs and write clearly about a risk, even without a job in IT.', '安全团队想看到你会看日志、能把风险写清楚，哪怕你没做过 IT。'],
      steps: [['Set up a virtual computer on your own laptop (VirtualBox and Ubuntu are free).', '在自己电脑上装一台虚拟机（VirtualBox 和 Ubuntu 都免费）。'],
        ['Do the beginner lessons on a legal training site such as TryHackMe. Never test systems that are not yours.', '在合法的练习网站（比如 TryHackMe）做新手课。绝对不要去碰别人的系统。'],
        ['Collect your lab\'s login logs, try a few wrong passwords yourself, and find them in the log.', '收集自己这台机器的登录日志，自己故意输错几次密码，再从日志里找出来。'],
        ['Write a two-page incident report: what happened, how you noticed, what it could have cost, how to prevent it.', '写两页事件报告：发生了什么、怎么发现的、可能造成什么损失、怎么防。'],
        ['Add a short risk list for a business you know: five risks, how likely, how bad, what to do first.', '再给一个你熟悉的业务写份风险清单：5 个风险、可能性、严重程度、先做什么。']],
      out: ['Incident report and risk list (no real company details)', '事件报告＋风险清单（不写真实公司的信息）'], cv: ['Built a home lab, detected [events] in its logs and wrote an incident report with [N] recommended controls', '搭建实验环境，从日志中发现 [事件]，写了带 [N] 条建议的事件报告'],
      iv: ['Explain it to a manager: what could happen, how likely, what the fix costs.', '讲给经理听：会发生什么、可能性多大、解决要花多少钱。'], links: [['TryHackMe', 'TryHackMe 练习网站', 'https://tryhackme.com/'], ['Google Cybersecurity', 'Google 网络安全证书', 'https://grow.google/certificates/cybersecurity/']]},
    iv: [['Why cybersecurity, with your background?', '以你的背景，为什么选网络安全？', 'A real reason', '真实的原因', 'Your work already runs on identity checks and strict procedures. Say what you have seen about risk there, then how you started learning the technical side.', '你的工作本来就靠身份核对和严格的流程。讲你在那里看到的风险，再讲你怎么开始学技术。'],
      ['A colleague has clicked a suspicious link. What are your first steps?', '同事点了可疑链接，你先做什么？', 'A clear head in an incident', '出事时头脑清不清楚', 'Report it at once, disconnect the computer, change the password, keep the evidence, warn others, then review how it happened.', '马上上报、断开网络、改密码、保留证据、提醒其他人，最后复盘。'],
      ['How would you explain a security risk to a manager?', '你怎么跟经理讲清楚一个安全风险？', 'Communication', '沟通能力', 'What could happen, how likely it is, what it would cost, what the fix costs. No technical words.', '会发生什么、可能性多大、会损失多少、解决要花多少。不用技术词。']],
  },
};
// the courses that lead the CV and statement for each track (weights by course title)
const TRACK_KW = {
  fta: [[/corporate finance|investment|portfolio|derivative|risk|banking|financial instruments/i, 3], [/quantitative|statistic|analytics|econometric|decision making/i, 3], [/information system|programming|database/i, 2], [/finance|financial/i, 2]],
  dt: [[/project management/i, 3.4], [/information system|business information|information technology/i, 3], [/operations|supply chain|process/i, 2.6], [/quantitative|statistic|analytics|decision making/i, 2.6], [/strategy|strategic|innovation|organi[sz]ation|leadership|entrepreneur/i, 2]],
  ai: [[/programming|computing|software|algorithm|machine learning/i, 3.4], [/quantitative|statistic|mathematic|analytics|data|econometric/i, 3], [/information system|database/i, 2.4], [/project management/i, 1.8], [/portfolio/i, 1.5]],
  cyb: [[/information system|network|security|information technology|computing|database/i, 3.2], [/project management|risk/i, 2.8], [/audit|control|governance|law/i, 2.4], [/quantitative|statistic|analytics|decision making/i, 2.2]],
};

const rawGoals = () => (((A.goalBy || {}).itbiz) || []);
const suitCtx = () => ({mk: TRK.majorKindOf(P.major), tools: [...new Set([...(P.skills || []), ...arr('tools')])], goals: rawGoals(), ind: TRK.workKind(enOnly(A.jobEn) || P.job)});
// today's openings and your marks come from the main page, so both pages suggest the same order
const suitList = () => { const tk = CTX && CTX.tk; return TRK.rankTracks({...suitCtx(), market: tk ? Object.fromEntries(Object.entries(tk).map(([k, v]) => [k, {site: v[0] || 0, real: v[3] || 0}])) : null, taste: (CTX && CTX.taste) || null}); };
/** The track in use: the one chosen, or the best fit until one is chosen. null for other programmes. */
function trackFor() {
  if (!isMitb()) return null;
  const want = normTrack(((A.trackBy || {})[PR.id]) || ''), k = TRACK_PACK[want] ? want : suitList()[0].k;
  return {...TRK.MITB_TRACKS.find((t) => t.k === k), ...TRACK_PACK[k]};
}
const trackChosen = () => !!TRACK_PACK[normTrack(((A.trackBy || {})[PR.id]) || '')];
/** Goals that match the track: what you picked, the matching ones first; the track's own goal when none of them match. */
function trackGoals(raw, t) {
  const fit = raw.filter((g) => t.fits.includes(g)), rest = raw.filter((g) => !t.fits.includes(g));
  return (fit.length ? [...fit, ...rest] : [t.goals[0], ...(rest.length ? rest : t.goals.slice(1))]).slice(0, 2);
}

// ---- the track picker at the top of the page ----
const CODE_TXT = {1: ['little programming', '编程少'], 2: ['some programming', '编程中等'], 3: ['a lot of programming', '编程多']};
function trackPicker() {
  if (!isMitb()) return '';
  const cur = trackFor().k, ctx = suitCtx(), today = (CTX && CTX.tk) || {};
  const cards = suitList().map((r, at) => {
    const t = TRK.MITB_TRACKS.find((x) => x.k === r.k), on = t.k === cur, why = TRK.trackWhy(r, ctx), n = today[t.k];
    const tg = TRK.trackTag(r, at), tag = [tg[0], L(tg[1], tg[2])];
    return `<button type="button" class="tkc${on ? ' on' : ''}" data-track="${t.k}" aria-pressed="${on}"><span class="tkh"><b>${esc(L(t.en, t.zh))}</b><span class="tag ${tag[0]}">${esc(tag[1])}</span>${on ? `<span class="tag t-main">${L('Preparing for this', '正在按它准备')}</span>` : ''}</span>
      <span>${esc(L(t.gist[0], t.gist[1]))} <span class="small mute">(${esc(L(CODE_TXT[t.code][0], CODE_TXT[t.code][1]))})</span></span>
      <span class="small mute">${esc(t.emp == null ? L('New in August 2026: no graduate figures yet', '2026 年 8 月新开，还没有毕业生数据') : L(`SMU: ${t.emp}% employed within 6 months, average starting pay S$${fmt(t.pay)} a year`, `SMU 官方：6 个月内就业率 ${t.emp}%，平均起薪 S$${fmt(t.pay)}/年`))}${n ? esc(L(` · today: ${fmt(n[0])} jobs on company sites open to you${n[3] != null ? `, about ${fmt(n[3])} realistic openings` : ''}`, ` · 今天公司官网你能投 ${fmt(n[0])} 个${n[3] != null ? `，真实机会约 ${fmt(n[3])} 个` : ''}`)) : ''}</span>
      ${why[0] ? `<span class="small mute">${esc(L('Why: ' + why[0], '理由：' + why[1]))}</span>` : ''}</button>`;
  }).join('');
  const t0 = trackFor(), open = ui.trkOpen != null ? ui.trkOpen : !trackChosen();   // once a track is chosen the plan comes first
  return `<details class="box" id="trackbox" ${open ? 'open' : ''}><summary>${trackChosen() ? `${L('Track: ', '方向：')}${esc(L(t0.en, t0.zh))} <span class="small mute">· ${L('click to compare or change', '点开比较或换一个')}</span>` : L('First, choose a track: everything below follows it', '先选方向：下面所有内容都会跟着变')}</summary><div class="tkcs">${cards}</div>
    <p class="small mute">${L(`MITB has five tracks with the same entry requirements. You pick one when you enrol and may switch once, with approval. Figures: SMU's Class of 2024 report. `, `MITB 分五个方向，入学要求一样；入学时选定，之后最多换一次，要学校批准。数字来自 SMU 2024 届就业报告。`)}<a href="${TRK.TRACK_FACTS.report}" target="_blank" rel="noopener">${L('Report', '就业报告')}</a> · <a href="${TRK.TRACK_FACTS.page}" target="_blank" rel="noopener">${L('Programme page', '项目官网')}</a></p></details>`;
}

// ---- job sites: one click opens the results ----
const slugOf = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const siteLinks = (q) => { const e = encodeURIComponent(q), slug = slugOf(q); return [['LinkedIn', `https://www.linkedin.com/jobs/search/?keywords=${e}&location=Singapore&geoId=102454443`], ['JobStreet', `https://sg.jobstreet.com/${slug}-jobs`], ['Indeed', `https://sg.indeed.com/jobs?q=${e}&l=Singapore`], ['Glassdoor', `https://www.glassdoor.sg/Job/singapore-${slug}-jobs-SRCH_IL.0,9_IC3235921_KO10,${10 + slug.length}.htm`]]; };
const linkRow = (ls) => `<span class="lk">${ls.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</span>`;
const SEARCH_BY_TYPE = {itbiz: ['Business Analyst', 'Data Analyst', 'IT Project Executive'], tech: ['Data Scientist', 'Software Engineer', 'Data Engineer'], mgmt: ['Management Associate', 'Business Development Executive', 'Marketing Executive'], fin: ['Financial Analyst', 'Investment Analyst', 'Credit Analyst'],
  quant: ['Quantitative Analyst', 'Quantitative Researcher', 'Risk Analyst'], econ: ['Economist', 'Research Analyst', 'Data Analyst'], acct: ['Audit Associate', 'Accountant', 'Financial Analyst'], ops: ['Supply Chain Analyst', 'Operations Analyst', 'Logistics Executive']};
