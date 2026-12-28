// ---------- the plan: one thing at a time, from today to the first internship ----------
// Fixed tasks in a fixed order; the page works out which one is next, when the rest will be done, and which lines of the
// target CV they unlock. Finishing a task also switches on what it proves (a tool, a project) in the answers above, so the
// application CV and statements follow. Everything stays in the browser.
const REPO = 'https://github.com/Felan858/sg-job-report';
const NOTES = (en, zh) => [`${REPO}#${en}`, `${REPO}#${encodeURIComponent(zh)}`];   // a section of the project notes in the reader's language
const IS_MAC = /mac/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');   // Power BI Desktop runs on Windows only
const BI = IS_MAC ? 'Tableau' : 'Power BI', BI_APP = IS_MAC ? 'Tableau Public' : 'Power BI Desktop';

// words that depend on the job
function pf(s, lang) {
  const zh = lang === 'zh', av = isAv(), d = (IND.data && IND.data[0]) || ['public data on your industry', '你所在行业的公开数据'];
  const w = {F: av ? ['passengers', '旅客'] : ['customers', '客户'], F1: av ? ['passenger', '旅客'] : ['customer', '客户'], PROC: av ? ['check-in', '值机'] : ['one process you see every day', '一个天天都见到的流程'],
    BOSS: av ? ['duty manager', '值班经理'] : ['manager', '经理'], REC: av ? ['flight', '航班'] : ['record', '记录'], BI: [BI, BI], BIAPP: [BI_APP, BI_APP],
    SRC: av ? ['the airport\'s open flight data on DATA.GOV.HK', '机场在 DATA.GOV.HK 上公开的航班数据'] : d};
  return fill(String(s).replace(/\{(F1|F|PROC|BOSS|REC|BIAPP|BI|SRC)\}/g, (m, k) => w[k][zh ? 1 : 0]), lang);
}
const PL = (pair) => pf(ZH() ? pair[1] : pair[0], ZH() ? 'zh' : 'en');

// the sentence everything else has to fit
const STORYLINE = {
  dt: ['I know how a frontline operation really runs, and I use data and simple tools to make it run better.', '我知道一线是怎么运转的，会用数据和简单的工具把它变得更好。'],
  fta: ['I know what careful checking looks like when a queue is waiting, and I can do it with data.', '我知道后面排着长队时怎么把每一份证件核对清楚，也会用数据来做这件事。'],
  dsa: ['I know the problems behind the numbers, and I can find the answer in the data.', '我知道数字背后是什么问题，也能从数据里找出答案。'],
  ai: ['I know where frontline teams lose time, and I build AI tools that give it back.', '我知道一线的时间浪费在哪，会做 AI 工具把时间省回来。'],
  cyb: ['I have worked where one missed check matters, and I protect systems the same way.', '我做过漏查一次就会出事的工作，现在用同样的标准来保护系统。'],
};

const STAGES = {
  start: ['Lay the ground', '打底'], see: ['At work: see the process', '上班后：看懂流程'], data: ['Get data, make charts, finish a data project', '学取数和做图，做完一个数据项目'],
  track: ['The skill of your track', '你这个方向的真功夫'], talk: ['Think and talk like the people who do this job', '学会这一行怎么想、怎么说'], real: ['Short real experience before the master\'s', '入学前真的做一两段短的'],
  app: ['Apply', '申请'], int: ['Internship: ready before term starts', '实习：开学前就准备好'],
};

// h hours (per: said in words instead) · c a choice that changes the CV line · s steps · r links · o what you end up with · q self-test [question, answer] · n numbers worth keeping · at earliest date · opt can be left out
const TASKS = {
  story: {g: 'start', h: 1, t: ['Your one sentence', '先定一句话：你是谁'],
    s: [['Start from this: "{STORY}"', '从这句开始："{STORY}"'], ['Change it until you believe it. Say it in English without looking.', '改到你自己相信为止，再用英文不看稿说出来。'], ['Mark the part you can\'t back up with an example yet. The plan below is there to fix that.', '标出你现在还举不出例子的部分。下面的计划就是补这些的。']],
    o: ['One sentence you can say any time', '一句随时说得出口的话'],
    q: [['Why should everything on the CV fit one sentence?', '为什么简历上的东西都要对得上这句话？', 'A recruiter reads for a few seconds. One clear line is remembered, five unrelated ones are not.', '招聘的人只看几秒。一条清楚的主线记得住，五件不相干的事记不住。']]},
  logset: {g: 'start', h: 1, t: ['Set up your work log', '建好上班记录表'], copy: 'log',
    s: [['Make a sheet with these columns (copy them with the button).', '建一张表，就这几列（点按钮直接复制）。'], ['Put it on your phone, so that filling it in takes two minutes.', '放到手机上，下班两分钟就填完。'], ['Never write down names, passport numbers or booking numbers.', '不写任何人的姓名、护照号、订单号。']],
    o: ['An empty log, ready for the first week', '一张空的记录表，第一周就能用'],
    q: [['Why keep a log from the first day?', '为什么第一天就要记？', 'After three years you won\'t remember the numbers, and a CV without numbers sounds like everyone else\'s.', '三年后你不会记得数字，没有数字的简历和别人的一样。']]},
  case1: {g: 'start', h: 2, t: ['Take this website apart (1): what is it for?', '拆解这个网站（1）：它解决什么问题'],
    s: [['Open the main page in a private window and fill it in as if you were a friend.', '用无痕窗口打开主页，假装是一个朋友，填一遍。'], ['Write three lines: who uses it, what they have to decide, what they would do without it.', '写三行：谁在用、他要做什么决定、没有它会怎么办。'], ['Look up one job on an ordinary job site and here. Write what this page tells you that the other does not.', '挑一个职位，在普通招聘网站和这里各看一次，写下这里多告诉你什么。']],
    r: [['Main page', '主页', 'index.html']], o: ['Three sentences: user, decision, difference', '三句话：用户、决定、不同在哪'],
    q: [['Who is the user, and what does it help them decide?', '用户是谁？帮他做什么决定？', 'Someone who wants to study in Singapore and stay to work. It puts job ads, work pass rules and admission figures side by side, so they start from jobs they can really get.', '想来新加坡读书、读完留下来工作的人。它把招聘广告、准证规则和录取数据放在一起，让人先看能拿到什么工作，再决定读什么。']]},
  case2: {g: 'start', h: 2.5, t: ['Take this website apart (2): where the data comes from', '拆解这个网站（2）：数据从哪来'],
    s: [['In the project notes, read the table under "How the data is updated".', '在项目说明里看"数据怎么更新"那张表。'], ['Open the learning file (tick "Pretty-print" at the top left). Under "tops", find your track: each line is a skill, how many percent of the track\'s ads ask for it, and how many of all ads.', '打开学习结果文件（左上角勾 Pretty-print 就排整齐了）。在 tops 下面找你的方向：每行是一个技能、这个方向百分之几的广告要它、所有广告里百分之几要它。'], ['Explain two words in your own way: API (the door through which one program asks another for data) and JSON (a plain text format for that data).', '用自己的话讲清两个词：API（一个程序向另一个程序要数据的门）、JSON（装这些数据的一种文本格式）。']],
    r: [['Project notes', '项目说明', NOTES('how-the-data-is-updated', '数据怎么更新')], ['Learning file', '学习结果文件', 'data/learn.json']], o: ['A list of the sources and what each is used for', '一张清单：有哪些来源、各用来做什么'],
    q: [['Why are LinkedIn and JobStreet only links here?', '为什么 LinkedIn 和 JobStreet 只放了链接？', 'They don\'t let programs collect their ads. Using data only where it is allowed is part of the job.', '它们不让程序抓广告。只用允许用的数据，也是做数据的基本功。']]},
  case3: {g: 'start', h: 2.5, t: ['Take this website apart (3): how it updates itself', '拆解这个网站（3）：每天怎么自动更新'],
    s: [['Open the list of runs and click the latest one.', '打开运行记录，点最新的一次。'], ['Find the steps: fetch the ads, clean them, learn, put the site together, check it in a browser, publish.', '找到这几步：取广告、清理、学习、拼网站、开浏览器检查、发布。'], ['Draw them as boxes and arrows on one page.', '把它们画成方框加箭头，一页纸。']],
    r: [['List of runs', '运行记录', REPO + '/actions']], o: ['A one-page picture of the steps', '一页流程图'],
    q: [['What happens if the check fails?', '检查没通过会怎样？', 'The new version is not published and yesterday\'s stays online. Slightly old is better than broken.', '新版本不上线，昨天的继续用。旧一点好过坏掉。']]},
  case4: {g: 'start', h: 2.5, t: ['Take this website apart (4): cleaning messy data', '拆解这个网站（4）：怎么清理乱数据'],
    s: [['In the project notes, read "Cleaning the job data": repeated ads, sales jobs, ads that are only for show.', '在项目说明里看"职位数据怎么去噪"：重复的广告、销售岗、挂着不招人的广告。'], ['On the main page, open the market list of your track and look for an ad that should not be there.', '在主页打开你这个方向的市场清单，找一条不该出现的广告。'], ['Write a rule that would remove it, then think of a good ad the rule would remove by mistake.', '写一条能去掉它的规则，再想一条会被它误删的好广告。']],
    r: [['Project notes', '项目说明', NOTES('how-the-data-is-updated', '数据怎么更新')], ['Main page', '主页', 'index.html']], o: ['One rule, with what it may get wrong', '一条规则，和它可能误伤什么'],
    q: [['Give an example of messy data and what you did.', '举一个乱数据的例子，你怎么处理？', 'The same job is advertised several times. Same company and same title count once. The risk is that two real openings are merged.', '同一个职位登了好几遍。同一家公司、同样的职位名只算一次。风险是把两个真职位并成一个。']]},
  case5: {g: 'start', h: 3, t: ['Take this website apart (5): how it ranks', '拆解这个网站（5）：怎么排名次'],
    s: [['Pick a programme on the main page and read the reason given under each direction.', '在主页选一个项目，看每个方向下面写的理由。'], ['Click one goal and see the order change. Which numbers moved it?', '点一个"想做的工作"，看顺序变没变，是哪些数字让它变的？'], ['Build your own in Excel: three choices, three criteria, weights that add up to 100%. Change one weight and see who wins.', '在 Excel 里自己做一个：三个选择、三个标准、权重加起来 100%。改一个权重，看谁赢。']],
    r: [['Main page', '主页', 'index.html']], o: ['A small scoring table in Excel', '一张小的打分表'],
    q: [['Why not simply rank by average pay?', '为什么不直接按平均工资排？', 'High pay is no use if you can\'t get the job. Openings you can reach come first; pay and employment rate decide between close ones.', '工资再高，拿不到也没用。先看你够得着的机会，差不多时再比工资和就业率。']]},
  case6: {g: 'start', h: 3, t: ['Take this website apart (6): how it learns, and how to know it is right', '拆解这个网站（6）：它怎么学，怎么知道学对了'],
    s: [['In the learning file, look under "checks" for "right": of the ads it picked out, how many percent were correct. "m" is the government job portal, "c" is company websites.', '在学习结果文件的 checks 里找 right：它挑出来的广告里百分之几是对的。m 是政府招聘网，c 是公司官网。'], ['Explain training and testing with exams: practise on old papers, then sit a new one.', '用考试来讲"训练"和"测试"：先做旧卷子，再考一张新的。'], ['Find when it does not use what it learned (below 70%).', '找出它什么时候不用学到的东西（低于七成）。']],
    r: [['Learning file', '学习结果文件', 'data/learn.json'], ['Project notes', '项目说明', NOTES('what-the-site-learns-by-itself', '网站自己会学什么')]], o: ['A two-minute explanation without any jargon', '一段两分钟、没有术语的解释'],
    q: [['Why test on data it has not seen?', '为什么要用没见过的数据来测？', 'Otherwise it may only have memorised the answers.', '不然它可能只是背了答案。'], ['It is "75% right". What does that mean?', '"对了 75%"是什么意思？', 'Of every four jobs it picked, about three really belong there.', '它挑出来的职位里，大约四个有三个是对的。']]},
  case7: {g: 'start', h: 2, t: ['Take this website apart (7): how it gets better', '拆解这个网站（7）：它是怎么改好的'],
    s: [['Open the list of changes and pick three.', '打开修改记录，挑三次。'], ['For each, write what was wrong, what changed, and how you would know it is fixed.', '每次写三句：哪里不对、改了什么、怎么知道改好了。'], ['Turn one into a story: situation, task, action, result.', '把其中一次写成故事：情况、任务、做法、结果。']],
    r: [['List of changes', '修改记录', REPO + '/commits/main']], o: ['One story about a change', '一个"发现问题并改好"的故事'],
    q: [['Tell me about feedback that changed a product.', '讲一次用户意见改变了产品的例子。', 'Say what the user complained about, what the real problem was, what was changed, and what happened next.', '讲用户抱怨什么、真正的问题是什么、改了什么、后来怎么样。']]},
  case8: {g: 'start', h: 2, t: ['Tell it in 60 seconds', '用 60 秒讲清楚'], own: true,
    s: [['Write five sentences: the problem, the data, how it works, one hard part, the result.', '写五句话：什么问题、什么数据、怎么运作、一个难点、结果。'], ['Say it in English in under 60 seconds. The Interview section has a recorder.', '用英文在 60 秒内说完。"面试"那部分可以录音。'], ['Tell someone who knows nothing about computers and ask them to repeat it.', '讲给一个不懂电脑的人，请他复述一遍。']],
    o: ['A 60-second talk', '一段 60 秒的介绍'],
    q: [['Which part did you do yourself?', '哪部分是你自己做的？', 'Be exact. For example: "I set the requirements, checked each version against real data and decided what to change. An AI assistant wrote the code, and I can explain how each part works."', '要说得很准。比如："要求是我定的，每一版我拿真数据检查，决定改什么；代码由 AI 助手写，每一部分怎么运作我都讲得清。"']]},
  xl1: {g: 'start', h: 3, t: ['Excel (1): tables and formulas', 'Excel（1）：表格和公式'],
    s: [['Make up 30 rows: date, shift, {F} served, problems.', '自己编 30 行：日期、班次、服务了多少{F}、出了几个问题。'], ['Learn five things: sort and filter, SUMIFS, COUNTIFS, XLOOKUP, freeze panes.', '学五样：排序筛选、SUMIFS、COUNTIFS、XLOOKUP、冻结首行。'], ['Answer with a formula: which shift has the most problems per 100 {F}?', '用公式回答：哪个班次每 100 位{F}出的问题最多？']],
    r: [['Excel help (Microsoft)', 'Excel 帮助（微软）', 'https://support.microsoft.com/en-us/excel']], o: ['A practice sheet with working formulas', '一张公式都对的练习表'],
    q: [['When do you use XLOOKUP?', '什么时候用 XLOOKUP？', 'When two tables share a code. It brings the matching value over, such as the airline name for a flight number.', '两张表有同一个编号的时候。它把对应的内容带过来，比如按航班号带出航空公司名。']]},
  xl2: {g: 'start', h: 3, t: ['Excel (2): pivot tables', 'Excel（2）：数据透视表'], tools: ['Excel'],
    s: [['Turn the same rows into a pivot table: problems by shift and by weekday.', '把同一张表做成透视表：按班次、按星期几看问题数。'], ['Add a chart with one sentence above it that says what it shows.', '加一张图，上面写一句话：看出了什么。'], ['Close the guide and do it again from an empty sheet.', '合上教程，从空表再做一遍。']],
    r: [['Create a PivotTable (Microsoft)', '做数据透视表（微软）', 'https://support.microsoft.com/en-us/Excel/get-started/create-a-pivottable-to-analyze-worksheet-data']], o: ['A pivot table and a chart you can redo from memory', '一张不看教程也做得出来的透视表和图'],
    q: [['What can a pivot table do that a formula can\'t?', '透视表比公式强在哪？', 'It regroups the whole table in seconds, so you can look at the same data from several sides.', '几秒钟就能把整张表换个方式分组，同一份数据可以从好几个角度看。']]},

  log1: {g: 'see', h: 2, per: ['ten minutes a week for four weeks', '每周十分钟，一共四周'], at: ['work', 0], first: true, t: ['Fill in the log for four weeks', '连续记四周'],
    s: [['Ten minutes after the last shift of the week.', '每周最后一班下班后，花十分钟。'], ['One line on the hardest case: what happened, what you did, how it ended.', '最难的一件写一句：发生什么、你做了什么、结果怎样。']],
    o: ['Four rows, four small stories', '四行记录，四个小故事'],
    q: [['Tell me about a difficult {F1} you dealt with.', '讲一位你处理过的很难的{F1}。', 'Take the hardest case in your log. One sentence on the situation, two on what you did, one on the result.', '用记录里最难的那件。情况一句、你做的两句、结果一句。']]},
  map1: {g: 'see', h: 3, at: ['work', 1], t: ['Draw how {PROC} works', '把{PROC}怎么运作画出来'], tools: ['Process mapping'],
    s: [['List every step from start to finish, and who does it.', '从头到尾列出每一步，写清楚是谁做。'], ['Draw it in diagrams.net (free) with one row for each person or team. This is called a swimlane diagram. Use your own words: no photos and no company papers leave the workplace.', '用免费的 diagrams.net 画，每个人或部门一行，这叫"泳道图"。用自己的话写，不拍照，不带走公司的文件。'], ['Show it to a colleague and add what you missed.', '给同事看，把漏的补上。']],
    r: [['diagrams.net', 'diagrams.net', 'https://app.diagrams.net/']], o: ['A one-page process map', '一页流程图'],
    q: [['Why draw a row for each team?', '为什么每个部门画一行？', 'You see at once where work waits to be handed over. That is where most time is lost.', '一眼看出工作在哪里等着交给别人，时间多半耗在那里。']]},
  map2: {g: 'see', h: 4, at: ['work', 2], t: ['Time it and find the slowest step', '计时，找出最慢的一步'], n: [['tn', 'Cases timed', '计时了几次'], ['tstep', 'Slowest step (in English)', '最慢的一步（英文）'], ['tpct', 'Its share of the time, %', '占总时间百分之几']],
    s: [['Tell your supervisor first. Then time 20 cases over a week: minutes only, never names.', '先跟主管说一声。一周里计 20 次，只记分钟，不记人。'], ['In Excel, work out the average for each step, and how long the slowest quarter takes.', '用 Excel 算每一步平均多久，最慢的四分之一要多久。'], ['Write one sentence: which step costs the most, and at what time of day.', '写一句话：哪一步最费时间，在什么时段。']],
    o: ['A table of times and one clear sentence', '一张计时表和一句结论'],
    q: [['Why look at the slowest quarter, not only the average?', '为什么要看最慢的四分之一，不只看平均？', 'Queues come from the slow cases. Two teams with the same average can have very different bad days.', '队伍是被慢的那几个拖长的。平均一样的两个组，最糟的时候可以差很多。']]},
  why1: {g: 'see', h: 2, at: ['work', 3], t: ['Ask "why" five times', '连问五次"为什么"'],
    s: [['Take the slowest step and ask why. Write the answer and ask again, five times.', '拿最慢的那一步问为什么，写下答案再问，连问五次。'], ['Stop at a cause your own team could change.', '问到一个你们自己能改的原因就停。']],
    o: ['A chain of five answers', '一串五个答案'],
    q: [['What is a root cause?', '什么叫根本原因？', 'The one that stops the problem from coming back once it is removed. "People should work harder" never is.', '去掉它，问题就不再出现的那个原因。"大家要更努力"从来不是。']]},
  biz1: {g: 'see', h: 3, at: ['work', 4], t: ['Write a one-page proposal', '写一页纸的改进方案'],
    s: [['Five short parts: the problem with a number, the cause, your idea, minutes saved a week, what could go wrong.', '五小段：问题（带数字）、原因、你的做法、每周省多少分钟、可能出什么问题。'], ['Saving = minutes per case × cases per week.', '省下的时间 = 每次几分钟 × 每周几次。'], ['Read it as the {BOSS} would and cut it to one page.', '站在{BOSS}的角度读一遍，删到一页。']],
    o: ['A one-page proposal', '一页改进方案'],
    q: [['What goes into a business case?', '一份改进方案要写什么？', 'The problem, the options, cost and benefit, the risks, and exactly what you are asking for.', '问题、有哪些做法、花多少省多少、风险，以及你具体要什么。']]},
  log2: {g: 'see', h: 1, at: ['work', 6], first: true, t: ['Add up the first half-year', '把前半年加起来'], n: [['flights', 'Flights (about)', '航班数（大约）'], ['pax', 'People served (about)', '服务人数（大约）'], ['cases', 'Cases handled (about)', '处理的个案（大约）']],
    s: [['Total the log: flights, people, cases, and the kind that comes up most.', '把记录加总：航班、人数、个案、哪类最多。'], ['Pick your three best stories and write each in four lines.', '挑三个最好的故事，每个写四行。']],
    o: ['Your first real numbers for the CV', '简历上第一批真数字'],
    q: [['How big was your workload?', '你的工作量有多大？', 'Give the number, over what period, and what made it hard.', '说数字、在多长时间里、难在哪。']]},

  guide1: {g: 'see', h: 3, at: ['work', 12], t: ['Write a one-page guide and train a newcomer', '写一页新人指南，带一个新人'], n: [['tr', 'People trained', '带了几个新人']],
    s: [['Pick the thing newcomers get wrong most often.', '挑新人最常做错的一件事。'], ['One page: the steps, three common mistakes, who to ask.', '一页纸：步骤、三个常见错误、不懂问谁。'], ['Go through it with a new colleague and change the page wherever they get stuck.', '带一位新同事照着做一遍，他卡在哪就改哪。']],
    o: ['A guide that others really use', '一份别人真在用的指南'],
    q: [['Tell me about a time you taught someone.', '讲一次你教别人的经历。', 'What they found hard, how you explained it, and how you knew they had understood.', '他难在哪、你怎么讲的、你怎么知道他真懂了。']]},

  sql1: {g: 'data', h: 3, t: ['SQL (1): pick the rows you want', 'SQL（1）：挑出要的数据'],
    s: [['Do SQLBolt lessons 1 to 5 and type every query yourself.', '做 SQLBolt 第 1 到 5 课，每一句都自己打。'], ['Say each query aloud as a question: "Give me the … from … where …".', '把每一句念成一个问题："给我……里……的……"。']],
    r: [['SQLBolt (free)', 'SQLBolt（免费）', 'https://sqlbolt.com/']], o: ['Lessons 1–5 done', '第 1–5 课做完'],
    q: [['What do SELECT, FROM and WHERE do?', 'SELECT、FROM、WHERE 各是什么意思？', 'Which columns, from which table, and which rows to keep.', '要哪几列、从哪张表、留下哪些行。']]},
  sql2: {g: 'data', h: 3, t: ['SQL (2): join two tables', 'SQL（2）：把两张表接起来'],
    s: [['Do lessons 6 to 8.', '做第 6 到 8 课。'], ['Draw two small tables on paper and join them by hand before you run the query.', '先在纸上画两张小表，手工接一次，再运行。']],
    r: [['SQLBolt (free)', 'SQLBolt（免费）', 'https://sqlbolt.com/']], o: ['Lessons 6–8 done', '第 6–8 课做完'],
    q: [['INNER JOIN or LEFT JOIN?', 'INNER JOIN 和 LEFT JOIN 有什么不同？', 'INNER keeps only rows that match in both tables. LEFT keeps everything from the first table and leaves gaps where nothing matches.', 'INNER 只留两边都有的；LEFT 留下第一张表的全部，没对上的地方空着。']]},
  sql3: {g: 'data', h: 3, t: ['SQL (3): count and average by group', 'SQL（3）：分组计数、求平均'],
    s: [['Do lessons 9 to 12.', '做第 9 到 12 课。'], ['Do the same count once in a pivot table and check that both agree.', '同样的统计用透视表再做一次，看两边对不对得上。']],
    r: [['SQLBolt (free)', 'SQLBolt（免费）', 'https://sqlbolt.com/']], o: ['Lessons 9–12 done', '第 9–12 课做完'],
    q: [['WHERE and HAVING: what is the difference?', 'WHERE 和 HAVING 有什么不同？', 'WHERE drops rows before they are grouped. HAVING drops whole groups afterwards.', 'WHERE 在分组前去掉行，HAVING 在分组后去掉整组。']]},
  sql4: {g: 'data', h: 5, t: ['SQL (4): ten questions without help', 'SQL（4）：不看答案做十道题'], tools: ['SQL'],
    s: [['Write ten questions about the film tables in SQLBolt and answer each one in SQL.', '就 SQLBolt 里的电影表，自己出十个问题，用 SQL 回答。'], ['Do the five hardest again a week later.', '一周后把最难的五道重做一遍。']],
    r: [['SQL for Data Science (on SMU\'s own reading list)', 'SQL for Data Science（SMU 官方预习清单里的课）', 'https://www.coursera.org/learn/sql-for-data-science']], o: ['Ten questions with your own queries', '十道题和你自己写的语句'],
    q: [['Find the three airlines with the most late flights.', '怎么找出延误最多的三家航空公司？', 'SELECT airline, COUNT(*) AS late FROM flights WHERE delay_min > 15 GROUP BY airline ORDER BY late DESC LIMIT 3;', 'SELECT airline, COUNT(*) AS late FROM flights WHERE delay_min > 15 GROUP BY airline ORDER BY late DESC LIMIT 3;']]},
  bi1: {g: 'data', h: 4, t: ['Charts (1): your first dashboard in {BI}', '做图（1）：用 {BI} 做第一个看板'],
    s: [IS_MAC ? ['Install {BIAPP}, which is free, and load your practice sheet. Anyone can see what you save there, so never use company data.', '装免费的 {BIAPP}，把你的练习表放进去。存上去的东西谁都看得到，所以绝不放公司的数据。'] : ['Install {BIAPP}, which is free, and load your practice sheet. Never use company data.', '装免费的 {BIAPP}，把你的练习表放进去。绝不放公司的数据。'], ['Make three charts: bars, a line over time, and a table with a filter.', '做三张图：柱状图、按时间的折线、带筛选的表。'], ['Put them on one page. The title says what you found, not the topic.', '放到一页上。标题写你发现了什么，不写主题。']],
    r: IS_MAC ? [['Tableau Public (free, runs on a Mac)', 'Tableau Public（免费，Mac 能用）', 'https://public.tableau.com/']] : [['Microsoft\'s free Power BI course', '微软的免费 Power BI 课程', 'https://learn.microsoft.com/training/paths/data-analytics-microsoft']], o: ['A one-page dashboard on practice data', '一页练习用的看板'],
    q: [['What makes a good chart title?', '什么是好的图表标题？', 'The finding: "Evening flights leave 18 minutes late". Not the topic: "Flight delays".', '写结论："晚上的航班平均晚 18 分钟"。不要写主题："航班延误"。']]},
  bi2: {g: 'data', h: 3, t: ['Charts (2): understood in five seconds', '做图（2）：让人五秒看懂'], tools: [BI],
    s: [['Take out what doesn\'t help answer the question: 3D, extra colours, borders.', '去掉不帮忙回答问题的东西：立体效果、多余的颜色、边框。'], ['One colour for what matters, grey for the rest.', '重点用一种颜色，其余用灰色。'], ['Show it to someone for five seconds and ask what they remember.', '给别人看五秒，问他记住了什么。']],
    o: ['A cleaner version of the same page', '同一页的清爽版'],
    q: [['How do you choose a chart?', '怎么选图？', 'Comparing things: bars. Change over time: a line. Exact figures: a table.', '比大小用柱状图，看变化用折线，要精确数字用表。']]},
  dat1: {g: 'data', h: 4, t: ['Your data project (1): get the data', '你的数据项目（1）：拿到数据'],
    s: [['The question: {Q}', '要回答的问题：{Q}'], ['Open {SRC} and find out what each column means.', '打开{SRC}，弄懂每一列是什么。'], ['Save it as one table, one row per {REC}. An AI assistant may write the script that collects it, as long as you can explain every line.', '存成一张表，一行一个{REC}。取数的脚本可以让 AI 写，但每一行你都要讲得出来。'], ['Note where it came from and on which day.', '记下从哪来、哪天取的。']],
    r: 'data', o: ['One clean table', '一张干净的表'],
    q: [['Where is the data from, and are you allowed to use it?', '数据从哪来？能用吗？', 'It is public data, offered for reuse. Say which site, which dates, and that it holds no personal details.', '是公开、允许使用的数据。说清楚哪个网站、哪几天、里面没有个人信息。']]},
  dat2: {g: 'data', h: 5, t: ['Your data project (2): clean it and define what you measure', '你的数据项目（2）：清理，定好要量什么'],
    s: [['Define the thing you measure in one sentence, for example "late = more than 15 minutes after schedule".', '用一句话定义你要量的东西，比如"延误 = 比计划晚 15 分钟以上"。'], ['Count what is missing or odd and decide what to do with it.', '数一数缺了多少、奇怪的有多少，决定怎么处理。'], ['Write down each change so that someone else could repeat it.', '每一步改动都写下来，让别人照着也能重做。']],
    o: ['The table, your definition and a list of changes', '表、定义、改动清单'],
    q: [['What did you do about missing values?', '缺的数据你怎么处理？', 'Counted them first, left them out or marked them, then checked whether the answer changed.', '先数有多少，再去掉或标出来，最后看答案变没变。']]},
  dat3: {g: 'data', h: 5, t: ['Your data project (3): answer three questions', '你的数据项目（3）：回答三个问题'], n: [['dn', 'Rows analysed', '分析了多少行'], ['dfind', 'Main finding (one line, in English)', '最重要的发现（英文一句）']],
    s: [['Break the question into three smaller ones: who, when, where. Use SQL or a pivot table.', '把问题拆成三个小的：谁、什么时候、哪里。用 SQL 或透视表。'], ['Write each answer in one sentence with a number in it.', '每个答案写一句话，里面要有数字。'], ['Check one result by hand on 20 rows.', '挑一个结果，拿 20 行手工核对。']],
    o: ['Three sentences with numbers', '三句带数字的结论'],
    q: [['What surprised you?', '有什么出乎意料的？', 'One finding with a number, one possible reason, and what you would still need to be sure.', '一个带数字的发现、一个可能的原因，还缺什么才能确定。']]},
  dat4: {g: 'data', h: 6, t: ['Your data project (4): publish it', '你的数据项目（4）：做成看板发布'], proj: ['data'],
    s: [['One page: three charts, one filter, your finding as the title.', '一页：三张图、一个筛选、标题写你的发现。'], ['Half a page of text: question, data, finding, and what a {BOSS} could do with it.', '半页文字：问题、数据、发现、{BOSS}能拿它做什么。'], ['Put it online and keep the link.', '放到网上，存好链接。']],
    r: 'bi', o: ['A link you can send to a recruiter', '一个能发给招聘的人看的链接'],
    q: [['Who would use this, and what would they do differently?', '谁会用它？会因此改变什么？', 'Name one person and one decision, such as a {BOSS} who calls extra staff for the hours that run late.', '说一个人、一个决定，比如{BOSS}在容易延误的时段多叫几个人。']]},

  ppl1: {g: 'track', h: 1, at: ['work', 6], t: ['Get a yes from your supervisor', '找主管点头'],
    c: ['trial', ['What did they say?', '主管怎么说？'], [['yes', 'You may try it', '可以试'], ['no', 'No, design only', '不行，只做设计稿']]],
    s: [['Bring your one page and one number. Ask for one team and one week.', '带上那一页纸和一个数字，只要求一个小组试一周。'], ['Ask what worries them and which tools the company allows, and put both into the plan.', '问他担心什么、公司允许用什么工具，都写进方案。'], ['If it is a no, choose "design only" below. The CV then says "designed", which is still true.', '不同意就在下面选"只做设计稿"，简历上会照实写"设计了"。']],
    o: ['A yes, or a clear reason for the no', '一个同意，或者一个清楚的理由'],
    q: [['Someone senior said no to your idea. What did you do?', '上级不同意你的想法，你怎么办？', 'Asked why, changed what I could, and offered a smaller test.', '问清楚原因，能改的先改，再提一个更小的试验。']]},
  fix1: {g: 'track', h: 5, at: ['work', 6], t: ['Design the digital version', '设计数字版'],
    s: [['Draw the new process next to the old one.', '把新流程画在旧流程旁边。'], ['Build it with an online form and one shared sheet, with made-up entries and no {F1} details.', '用在线表单加一张共享表做出来，里面放编的内容，不放{F1}资料。'], ['Go through it ten times yourself and fix whatever annoys you.', '自己走十遍，哪里不顺就改哪里。']],
    o: ['A working form and sheet', '一个能用的表单和表格'],
    q: [['Why a form and a sheet, not an app?', '为什么用表单和表格，不做一个 App？', 'It costs nothing, is quick to change, and shows whether the idea works before anyone spends money.', '不花钱、改得快，先看主意行不行，再决定要不要花钱。']]},
  fix2: {g: 'track', h: 5, at: ['work', 7], t: ['Try it for a week', '试用一周'], n: [['fa', 'Minutes before', '改之前几分钟'], ['fb', 'Minutes after', '改之后几分钟']],
    s: [['First write five test cases: normal, very busy, wrong entry, no internet, shift change.', '先写五种测试情况：正常、特别忙、填错、没网络、换班。'], ['One team uses it for a week. Time 20 cases the same way as before.', '一个小组用一周，用同样的方法再计时 20 次。'], ['Ask each person one question: what would make you stop using it?', '问每个人一句：什么情况下你会不想用？']],
    o: ['Before and after, measured the same way', '改前改后，用同一种方法量出来的数字'],
    q: [['How do you know it worked?', '你怎么知道有用？', 'The same measure before and after, taken the same way on similar days.', '改前改后用同一个指标、同样的方法、差不多忙的日子来量。']]},
  fix3: {g: 'track', h: 3, at: ['work', 8], t: ['Write it up as a case', '写成一个案例'], proj: ['track:dt'],
    s: [['One page: before, after, what people said, what you would do next.', '一页：改之前、改之后、大家怎么说、下一步做什么。'], ['Practise it as a two-minute story. Most of it is about people, not the tool.', '练成两分钟的故事。重点讲人，不讲工具。']],
    o: ['A one-page case and a two-minute story', '一页案例和一段两分钟的故事'],
    q: [['Staff didn\'t want to use it. What did you do?', '同事不想用，你怎么办？', 'Found out who lost time because of it, fixed that first, and let the colleague others listen to try it.', '找出谁因为它更费时间，先改掉，再请大家信服的那位同事先试。']]},
  auto1: {g: 'track', h: 6, t: ['Let one small job do itself', '让一件小事自动完成'], tools: ['Power Automate'],
    c: ['auto', ['Which one did you use?', '你用的是哪个？'], [['pa', 'Power Automate', 'Power Automate'], ['gs', 'Google Forms and Sheets', 'Google 表单和表格']]],
    s: [['Do the first module of Microsoft\'s free Power Automate course.', '做完微软免费 Power Automate 课程的第一个单元。'], ['Build one flow: a form is sent, a row is added, you get a message. If your account can\'t use Power Automate, Google Forms with a Google Sheet does the same.', '做一个流程：表单一交，表里多一行，你收到通知。账号用不了 Power Automate，就用 Google 表单加 Google 表格，道理一样。'], ['Write down where it must not be used. Work data never goes into a private account.', '写下哪里不能用。公司的数据不能放进私人账号。']],
    r: [['Power Automate course (free)', 'Power Automate 课程（免费）', 'https://learn.microsoft.com/training/paths/automate-process-power-automate']], o: ['One working flow', '一个能跑的自动流程'],
    q: [['What is a trigger, and what is an action?', '什么是触发，什么是动作？', 'The trigger starts the flow, for example a form is sent. Actions are what happens next: add a row, send a message.', '触发是开头，比如表单交上来了。动作是接下来做的事：加一行、发一条消息。']]},
  ai1: {g: 'track', h: 5, t: ['Use AI for a real task, and test it', '用 AI 做一件真事，并且测试它'], n: [['ar', 'Right answers out of 20', '20 题答对几题']],
    s: [['Pick public rules people ask about every day, such as baggage limits.', '挑大家天天问、而且公开的规定，比如行李限额。'], ['In any AI tool, make an assistant that answers only from that page.', '用任何一个 AI 工具，让它只根据那一页回答。'], ['Write 20 questions with the right answers and count how many it gets right.', '写 20 个问题和标准答案，数它答对几个。']],
    o: ['A test sheet: 20 questions, right or wrong', '一张测试表：20 题，对还是错'],
    q: [['When would you not let it answer?', '什么时候不该让它回答？', 'When a wrong answer is costly, or the rule isn\'t on the page. Then it hands over to a person.', '答错代价大，或者那一页没写的时候。这时要转给人。']]},
  kyc1: {g: 'track', h: 3, t: ['Checking documents and knowing your customer', '核对证件和银行查客户是一回事'],
    s: [['Write down each step of a document check you know from work, or from opening a bank account.', '写下你工作里（或自己开银行户口时）核对证件的每一步。'], ['Put the bank\'s step next to it: who is this, is the document real, is the person on a watch list, keep a record.', '旁边写上银行对应的一步：这人是谁、证件真不真、在不在黑名单上、留记录。'], ['Learn two terms: KYC (know your customer) and AML (anti-money laundering).', '记住两个词：KYC（了解你的客户）、AML（反洗钱）。']],
    r: [['Monetary Authority of Singapore', '新加坡金管局', 'https://www.mas.gov.sg/']], o: ['A two-column comparison', '一张左右对照表'],
    q: [['You have never worked in a bank. Why compliance?', '你没在银行做过，为什么做合规？', 'I checked identity documents under time pressure every day and knew when to stop someone. A bank needs the same habit.', '我每天在时间压力下核对身份证件，知道什么时候该拦下来。银行要的是同一个习惯。']]},
  kyc2: {g: 'track', h: 4, t: ['A practice file: check five made-up customers', '做一份客户审查档案（5 个编出来的客户）'],
    s: [['Make up five customers: a student, a shop owner, a company with two owners, an official\'s relative, someone who won\'t say where the money comes from.', '编 5 个客户：一个学生、一个店主、一家有两个老板的公司、一位官员的亲戚、一个不肯说钱从哪来的人。'], ['For each: which papers you need, who really owns the money, low, medium or high risk, and why.', '每个写：要看哪些文件、钱到底是谁的、风险低中高、为什么。'], ['Compare with the rules Singapore sets for banks (Notice 626) and add what you missed.', '对照新加坡给银行定的规矩（Notice 626），把漏的补上。']],
    r: [['MAS Notice 626 and its guidelines', '金管局 Notice 626 和指引', 'https://www.mas.gov.sg/regulation/notices/notice-626']], o: ['A file with five customers and your decisions', '一份档案：5 个客户和你的判断'],
    q: [['What is a beneficial owner?', '什么是"受益所有人"？', 'The real person who owns or controls the customer, for example the person behind a company.', '真正拥有或控制这个客户的人，比如公司背后的那个人。'], ['A customer won\'t say where the money comes from. What do you do?', '客户不肯说钱从哪来，你怎么办？', 'Stop, write down the facts and pass it to the compliance team. Never tell the customer that a report is being made.', '先停下来，记下事实，交给合规部门。绝不能告诉客户"我们要上报你"。']]},
  trd1: {g: 'track', h: 3, t: ['Follow one share trade from order to settlement', '跟着一笔股票交易走一遍：从下单到交收'],
    s: [['Draw the steps: order, match at the exchange, clearing house, money and shares change hands, records updated.', '画出每一步：下单、交易所撮合、清算所、钱和股票交换、更新记录。'], ['Next to each step write who does it and what can go wrong: wrong amount, late payment, wrong account.', '每一步旁边写：谁在做、可能出什么错（数量错、付款晚、账户错）。'], ['Find out how many days Singapore takes from trade to settlement, and note where you found it.', '查出新加坡从成交到交收要几天，写下在哪查到的。']],
    r: [['Singapore Exchange', '新加坡交易所', 'https://www.sgx.com/']], o: ['A one-page drawing of a trade', '一页交易流程图'],
    q: [['What does a clearing house do?', '清算所是做什么的？', 'It stands between buyer and seller, so that the trade still goes through if one side can\'t pay or deliver.', '站在买卖双方中间，一方付不出钱或交不出股票，交易也能完成。'], ['The details of a trade don\'t match on both sides. What now?', '双方的交易细节对不上，怎么办？', 'It can\'t settle. Find the difference, agree the right details with the other side and correct it before the deadline.', '不能交收。找出差别，和对方确认正确的数字，赶在截止前改好。']]},
  rec1: {g: 'track', h: 3, t: ['Reconciliation: find the money that doesn\'t match', '对账：找出对不上的钱'],
    s: [['In Excel, make up 100 payments: date, number, amount. Copy the list as "the bank\'s" and hide seven mistakes in it: one missing, one twice, wrong amounts, a wrong date.', '在 Excel 里编 100 笔付款：日期、编号、金额。复制一份当"银行那边的"，藏进 7 个错：漏一笔、重复一笔、金额错、日期错。'], ['A day later, find all seven with XLOOKUP and COUNTIFS only.', '隔一天，只用 XLOOKUP 和 COUNTIFS 把 7 个错全找出来。'], ['For each one, write whom you would ask and what.', '每个错写一句：去问谁、问什么。']],
    o: ['A sheet that shows every mismatch, and seven questions', '一张能标出所有对不上的表，和 7 个问题'],
    q: [['What is reconciliation?', '什么是对账？', 'Comparing two records of the same payments until every difference is explained.', '把同一批付款的两份记录比对，直到每个差别都说得清。'], ['Our record says 10,000, the bank says 9,985. What could it be?', '我们记的是 10,000，银行是 9,985，可能是什么？', 'Most often a fee. Otherwise an exchange rate, a typing error, or two payments booked as one. Check the fee first.', '最常见是手续费。也可能是汇率、打错数字，或两笔记成一笔。先查手续费。']]},
  pay1: {g: 'track', h: 3, t: ['Follow one card payment', '跟着一笔刷卡走一遍'],
    s: [['Buy something by card. Draw where the request goes: shop, shop\'s bank, card network, your bank, and back.', '刷卡买一样东西，画出这笔请求去了哪：商店、商店的银行、卡组织、你的银行，再回来。'], ['Write who earns what at each step.', '写出每一步谁赚了什么钱。'], ['Mark where fraud could happen.', '标出哪里可能出现欺诈。']],
    o: ['A one-page payment map', '一页支付流程图'],
    q: [['What happens between tapping a card and "approved"?', '从刷卡到"通过"，中间发生了什么？', 'The shop\'s bank asks your bank through the card network. Your bank checks the balance and the risk, then answers in about a second.', '商店的银行通过卡组织问你的银行，你的银行查余额和风险，大约一秒内答复。']]},
  frd1: {g: 'track', h: 4, t: ['Fraud project (1): why 99.8% can be useless', '反欺诈项目（1）：为什么准确率 99.8% 也可能没用'],
    s: [['Download the public card data: 284,807 payments, 492 of them fraud.', '下载公开的刷卡数据：284,807 笔，其中 492 笔是欺诈。'], ['Work out how "accurate" you are if you call everything honest.', '算一下：如果全部当成正常，准确率是多少。'], ['Compare the size of honest and fraudulent payments in one chart.', '用一张图比较正常和欺诈的金额。']],
    r: [['Card fraud data (Kaggle)', '信用卡欺诈数据（Kaggle）', 'https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud']], o: ['One chart and one sentence', '一张图和一句话'],
    q: [['Why is accuracy the wrong measure for fraud?', '为什么反欺诈不看准确率？', 'Fraud is so rare that doing nothing scores 99.8%. Count the frauds caught and the honest customers blocked.', '欺诈太少了，什么都不做也有 99.8%。要看抓到多少欺诈、误拦多少好客户。']]},
  frd2: {g: 'track', h: 6, t: ['Fraud project (2): a rule against a model', '反欺诈项目（2）：规则和模型比一比'],
    s: [['Write one simple rule, then a logistic regression in Python.', '先写一条简单规则，再用 Python 做一个逻辑回归。'], ['For each, count the frauds caught and the honest customers blocked, on data the model has not seen.', '用模型没见过的数据，各数一次：抓到多少欺诈、误拦多少好客户。']],
    o: ['A table with both results', '一张对比表'],
    q: [['Which one would you use?', '你会用哪个？', 'Whichever costs less overall. A rule is easier to explain; a model catches more. Many banks use both.', '看总代价哪个小。规则好解释，模型抓得多，很多银行两个一起用。']]},
  frd3: {g: 'track', h: 4, t: ['Fraud project (3): advise the risk manager', '反欺诈项目（3）：给风控经理一页建议'], proj: ['track:fta'],
    s: [['Put a rough cost on each mistake: a missed fraud, a blocked customer.', '给两种错误估一个代价：漏掉一笔欺诈、误拦一个客户。'], ['Choose the setting you would recommend and say why.', '选出你推荐的设置，说明理由。'], ['One page: block, check by hand, let through.', '一页：哪些拦、哪些人工看、哪些放行。']],
    o: ['A one-page note', '一页建议'],
    q: [['Good customers are being blocked. What do you do?', '好客户被误拦了，怎么办？', 'Compare the cost of both mistakes, move the limit, send unclear cases to a person, and measure again.', '比较两种错误的代价，调整界限，拿不准的交给人看，再量一次。']]},
  rep1: {g: 'track', h: 4, opt: true, t: ['Read one bank\'s annual report', '看一家银行的年报'],
    s: [['Pick DBS or OCBC. Read the chairman\'s letter and the part on digital services.', '挑星展或华侨，看主席致辞和数字服务那部分。'], ['Find three numbers: income from fees, cost for each dollar earned, digital customers.', '找三个数字：手续费收入、每赚一块钱花多少成本、数字客户数。'], ['Write half a page: where does this bank want to go?', '写半页：这家银行想往哪走？']],
    r: [['SMU\'s reading list for this track', 'SMU 这个方向的预习清单', 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-fta']], o: ['Half a page and three numbers', '半页笔记和三个数字'],
    q: [['Why this bank?', '为什么想来这家银行？', 'Name one thing from its report and link it to something you have done.', '说一件年报里的事，再连到你做过的事。']]},
  st1: {g: 'track', h: 10, t: ['Statistics you will really use', '真正用得上的统计'],
    s: [['Do the first weeks of Stanford\'s Introduction to Statistics (on SMU\'s own reading list).', '学斯坦福的 Introduction to Statistics 前几周（SMU 官方预习清单里的课）。'], ['After each topic, find the same idea in your data project.', '每学一个概念，就到你的数据项目里找一个例子。']],
    r: [['Introduction to Statistics (Coursera)', 'Introduction to Statistics（Coursera）', 'https://www.coursera.org/learn/stanford-statistics']], o: ['One page: average, spread, chance, test, each with your own example', '一页纸：平均、波动、概率、检验，各配一个自己的例子'],
    q: [['Two groups differ by 3%. Is that real?', '两组差 3%，算真的有差别吗？', 'It depends on how many cases there are and how much they vary. A test tells how often chance alone would give such a gap.', '看数量多少、波动多大。检验告诉你：光靠运气，多常会出现这么大的差距。']]},
  pd1: {g: 'track', h: 6, t: ['Do your data project again in Python', '用 Python 把数据项目重做一遍'],
    s: [['Read the table with pandas, clean it, group it and draw the same charts.', '用 pandas 读表、清理、分组，画出同样的图。'], ['The results must match what you got before. If they don\'t, find out why.', '结果要和之前的一样，不一样就找出原因。']],
    o: ['A notebook that gives the same answers', '一份得出同样答案的代码笔记'],
    q: [['Why bother with code if Excel gives the same answer?', 'Excel 也能算，为什么要写代码？', 'Next month the code does it again in a second, and anyone can check each step.', '下个月一秒钟就能重做，而且每一步别人都能检查。']]},
  ml1: {g: 'track', h: 5, t: ['Prediction (1): the simplest guess first', '预测（1）：先做最笨的猜法'],
    s: [['Decide what to predict, for example "will this {REC} be late?".', '定好预测什么，比如"这个{REC}会不会晚"。'], ['Write down how good you are if you always guess the most common answer.', '算一下：永远猜最常见的答案，能对多少。'], ['Build a logistic regression and compare.', '做一个逻辑回归，和它比。']],
    o: ['Two numbers: the simple guess and your model', '两个数字：笨办法和你的模型'],
    q: [['Why start with a baseline?', '为什么先做基线？', 'Without it you can\'t tell whether the model has learned anything.', '没有它，你不知道模型到底有没有学到东西。']]},
  ml2: {g: 'track', h: 6, t: ['Prediction (2): test it fairly', '预测（2）：公平地测试'],
    s: [['Keep the last weeks aside and test only on them.', '把最后几周留出来，只在它们上面测。'], ['Count two mistakes: late ones it missed, false alarms.', '数两种错：漏掉的、误报的。'], ['Try a random forest. Keep it only if it is clearly better.', '再试随机森林，明显更好才换。']],
    o: ['A table of mistakes on new data', '一张新数据上的错误表'],
    q: [['Explain overfitting.', '解释一下"过拟合"。', 'It learned the old data by heart: very good on what it has seen, poor on anything new.', '把旧数据背下来了：见过的很准，新的就不行。']]},
  ml3: {g: 'track', h: 4, t: ['Prediction (3): one page for a {BOSS}', '预测（3）：写一页给{BOSS}'], proj: ['track:dsa'],
    s: [['What it predicts, how often it is right, where it fails.', '它预测什么、对多少、在哪里不准。'], ['What someone should do when it raises an alarm.', '它报警的时候，人应该做什么。']],
    o: ['A one-page summary', '一页总结'],
    q: [['Explain your model to someone who isn\'t technical.', '把模型讲给不懂技术的人听。', 'What it looks at, what it says, how often it is wrong, and what to do then.', '它看什么、说什么、多常会错、错了怎么办。']]},
  la1: {g: 'track', h: 10, opt: true, t: ['Linear algebra, from SMU\'s reading list', '线性代数（SMU 预习清单）'],
    s: [['Do the Imperial College course on Coursera, one week at a time.', '在 Coursera 学帝国理工的课，一次一周的量。'], ['For every idea, write what it is used for in data work.', '每个概念写一句：做数据时用在哪。']],
    r: [['Mathematics for Machine Learning: Linear Algebra', '机器学习数学：线性代数', 'https://www.coursera.org/learn/linear-algebra-machine-learning']], o: ['A page of notes in your own words', '一页自己的笔记'],
    q: [['What is a vector good for in data?', '向量在数据里有什么用？', 'It is one row of numbers that describes one thing, so things can be compared by how close they are.', '用一串数字描述一样东西，这样就能比较两样东西有多像。']]},
  git1: {g: 'track', h: 3, t: ['Git and GitHub', 'Git 和 GitHub'], tools: ['Git'],
    s: [['Create a repository, make a change, commit it, undo it.', '建一个仓库，改一处，提交，再撤回。'], ['Write a README: what it does, how to run it, what is missing.', '写一份说明：做什么、怎么运行、还缺什么。']],
    r: [['An example: this site\'s repository', '例子：这个网站的仓库', REPO]], o: ['Your first public repository', '你的第一个公开仓库'],
    q: [['Why use version control?', '为什么要用版本管理？', 'You can see who changed what and why, and go back when something breaks.', '谁改了什么、为什么改都看得到，出问题能退回去。']]},
  alg1: {g: 'track', h: 14, t: ['Algorithms, from SMU\'s reading list', '算法基础（SMU 预习清单）'],
    s: [['Work through chapters 1 to 4 of the free online book, typing all the code.', '做免费在线书的第 1 到 4 章，代码全部自己打。'], ['Solve one small problem a week without looking anything up.', '每周做一道小题，不查答案。']],
    r: [['Problem Solving with Algorithms and Data Structures (free)', 'Problem Solving with Algorithms and Data Structures（免费）', 'https://runestone.academy/ns/books/published/pythonds/index.html']], o: ['Your solutions on GitHub', '放在 GitHub 上的解答'],
    q: [['Why does it matter how fast a program grows?', '为什么要在意程序变慢的速度？', 'One that is fine with 100 rows may take days with a million.', '100 行没问题的程序，一百万行可能要跑几天。']]},
  mat1: {g: 'track', h: 14, t: ['The maths behind it, from SMU\'s reading list', '背后的数学（SMU 预习清单）'],
    s: [['Read the chapters SMU marks as must-read, one section at a time.', '看 SMU 标为必读的章节，一次一节。'], ['Do two exercises per section.', '每节做两道题。']],
    r: [['SMU\'s list for admitted students', 'SMU 给录取学生的清单', 'https://masters.smu.edu.sg/programme/master-of-it-in-business/frequently-asked-questions-for-admitted-students']], o: ['A formula sheet you made yourself', '一张自己整理的公式表'],
    q: [['What does a model do when it "learns"?', '模型"学习"的时候在做什么？', 'It changes its numbers a little at a time so that its mistakes get smaller.', '一点一点调整自己的数字，让错误越来越小。']]},
  nlp1: {g: 'track', h: 5, t: ['AI project (1): sort complaints the simple way', 'AI 项目（1）：先用简单办法给投诉分类'],
    s: [['Download 14,640 public messages to airlines.', '下载 14,640 条发给航空公司的公开消息。'], ['Count words and train a logistic regression.', '数词频，训练一个逻辑回归。'], ['Write down how often it is right on messages it has not seen.', '写下它在没见过的消息上对多少。']],
    r: [['Airline messages (Kaggle)', '航空公司消息数据（Kaggle）', 'https://www.kaggle.com/datasets/crowdflower/twitter-airline-sentiment']], o: ['A baseline and its score', '一个基线和它的分数'],
    q: [['Why not start with a large language model?', '为什么不直接用大模型？', 'The simple one is cheap, fast and easy to explain. It shows whether the bigger one is worth it.', '简单的便宜、快、好解释，还能看出大模型值不值得用。']]},
  nlp2: {g: 'track', h: 8, t: ['AI project (2): a stronger model', 'AI 项目（2）：换一个更强的模型'],
    s: [['Use a small pre-trained language model on the same messages.', '用一个小的预训练语言模型处理同样的消息。'], ['Compare both on the same test set, including time and cost.', '用同一份测试集比较，连时间和成本一起比。']],
    o: ['A comparison table', '一张对比表'],
    q: [['It is 3% better. Is it worth it?', '好了 3%，值得吗？', 'Only if those 3% matter more than the extra time, cost and the harder explanation.', '要看这 3% 是不是比多花的时间、钱和更难解释更重要。']]},
  nlp3: {g: 'track', h: 5, t: ['AI project (3): read the mistakes and publish', 'AI 项目（3）：看它错在哪，然后发布'], proj: ['track:ai'],
    s: [['Read 50 mistakes and group the reasons, such as irony or two complaints in one message.', '读 50 条判错的，把原因归类，比如反话、一条里有两个投诉。'], ['Put the code, a README and a small demo on GitHub.', '把代码、说明和小演示放上 GitHub。']],
    o: ['A public repository with a demo', '一个带演示的公开仓库'],
    q: [['When should a company not use AI?', '什么时候公司不该用 AI？', 'When a simple rule does the job, when a mistake is costly and nobody can explain it, or when the data is poor.', '简单规则就够的时候、错了代价大又没人解释得清的时候、数据很差的时候。']]},
  lin1: {g: 'track', h: 12, t: ['Linux commands, from SMU\'s reading list', 'Linux 命令（SMU 预习清单）'], tools: ['Linux'],
    s: [['Do IBM\'s hands-on course (about 12 hours).', '做 IBM 的实操课（约 12 小时）。'], ['Keep a list of the 20 commands you use most.', '记下你最常用的 20 个命令。']],
    r: [['Linux Commands and Shell Scripting (Coursera)', 'Linux 命令和脚本（Coursera）', 'https://www.coursera.org/learn/hands-on-introduction-to-linux-commands-and-shell-scripting']], o: ['Your own command sheet', '一张自己的命令表'],
    q: [['How would you find failed logins in a file?', '怎么从文件里找出登录失败的记录？', 'Search the log for the words that mark a failure, for example with grep, then count them by user or address.', '用 grep 搜表示失败的字样，再按用户或地址数次数。']]},
  sec1: {g: 'track', h: 8, t: ['Security basics, from SMU\'s reading list', '安全基础（SMU 预习清单）'],
    s: [['Do Google\'s Foundations of Cybersecurity (about 8 hours).', '学 Google 的 Foundations of Cybersecurity（约 8 小时）。'], ['For each idea, write the version you know from work, such as checking a badge.', '每个概念写一个你工作里的例子，比如查工作证。']],
    r: [['Foundations of Cybersecurity (Coursera)', 'Foundations of Cybersecurity（Coursera）', 'https://www.coursera.org/learn/foundations-of-cybersecurity']], o: ['One page: ten ideas, ten examples', '一页：十个概念、十个例子'],
    q: [['What does "least privilege" mean?', '"最小权限"是什么意思？', 'Everyone gets only the access they need for the job, and no more.', '每个人只拿到工作需要的权限，多一点都不给。']]},
  net1: {g: 'track', h: 23, opt: true, t: ['Networks and cloud, from SMU\'s reading list', '网络和云（SMU 预习清单）'],
    s: [['Do Microsoft\'s course in small pieces (about 23 hours).', '把微软的课拆成小块学（约 23 小时）。'], ['Draw what happens between typing a web address and seeing the page.', '画出从输入网址到看到网页之间发生了什么。']],
    r: [['Introduction to Networking and Cloud Computing (Coursera)', '网络和云计算入门（Coursera）', 'https://www.coursera.org/learn/introduction-to-networking-and-cloud-computing']], o: ['A drawing you can explain', '一张讲得清的图'],
    q: [['What does a firewall do?', '防火墙是做什么的？', 'It lets through only the connections that match its rules, like a gate that checks boarding passes.', '只放行符合规则的连接，像登机口查登机牌。']]},
  lab1: {g: 'track', h: 4, t: ['Home lab (1): a computer you may break', '实验环境（1）：一台可以随便弄坏的电脑'],
    s: [['Install VirtualBox and Ubuntu. Both are free.', '装 VirtualBox 和 Ubuntu，都免费。'], ['Start the beginner path on TryHackMe. Never test systems that aren\'t yours.', '做 TryHackMe 的新手课。绝对不碰别人的系统。']],
    r: [['TryHackMe', 'TryHackMe', 'https://tryhackme.com/']], o: ['A running virtual computer', '一台能运行的虚拟机'],
    q: [['Why practise in a lab?', '为什么要在实验环境里练？', 'It is legal, nothing real can break, and you can repeat an attack until you understand it.', '合法、不会弄坏真东西，还可以反复重做直到弄懂。']]},
  lab2: {g: 'track', h: 5, t: ['Home lab (2): find it in the log', '实验环境（2）：从日志里找出来'],
    s: [['Enter a wrong password a few times on purpose, then find it in the login log.', '故意输错几次密码，再到登录日志里找出来。'], ['Write what a normal day looks like and what stands out.', '写下平常的一天是什么样，什么算不正常。']],
    o: ['The lines that show the attempt', '能看出问题的那几行日志'],
    q: [['Five failed logins at 3 a.m. What do you do?', '凌晨三点连续五次登录失败，你怎么办？', 'Check whose account and from where, whether it succeeded in the end, lock it if in doubt, write it down and tell the person on duty.', '看是谁的账号、从哪来、最后成功没有；拿不准先锁，记下来，通知值班的人。']]},
  lab3: {g: 'track', h: 5, t: ['Home lab (3): write the incident report', '实验环境（3）：写一份事件报告'], proj: ['track:cyb'],
    s: [['Two pages: what happened, how you noticed, what it could have cost, how to prevent it.', '两页：发生了什么、怎么发现的、可能造成什么损失、怎么防。'], ['Read it as a manager with no technical background would.', '站在不懂技术的经理角度读一遍。']],
    o: ['A two-page report', '一份两页的报告'],
    q: [['Explain a security risk to a manager.', '把一个安全风险讲给经理听。', 'What could happen, how likely it is, what it would cost, and what the fix costs.', '会发生什么、可能性多大、损失多少、解决要花多少。']]},

  py1: {g: 'talk', h: 10, t: ['Python (1): the basics', 'Python（1）：基础'],
    s: [['Do "Getting Started with Python" (University of Michigan, on SMU\'s own reading list).', '学密歇根大学的 Getting Started with Python（SMU 官方预习清单里的课）。'], ['Type the code yourself. Then change one thing and guess what happens before you run it.', '代码自己打。再改一处，先猜结果，再运行。']],
    r: [['Python for Everybody (Coursera)', 'Python for Everybody（Coursera）', 'https://www.coursera.org/learn/python']], o: ['Ten small scripts', '十个小脚本'],
    q: [['What is a loop for?', '循环是干什么用的？', 'It repeats the same steps for every item, for example for each row in a file.', '对每一项重复同样的步骤，比如文件里的每一行。']]},
  py2: {g: 'talk', h: 8, t: ['Python (2): work with a table', 'Python（2）：处理一张表'], tools: ['Python'],
    s: [['Read your project table with pandas: filter it, group it, draw one chart.', '用 pandas 读你的项目表：筛选、分组、画一张图。'], ['Compare with your SQL result. They should agree.', '和 SQL 的结果比一下，应该一样。']],
    o: ['A short notebook on your own data', '一份用自己数据写的代码笔记'],
    q: [['What can Python do here that Excel can\'t?', '这里 Python 能做、Excel 做不到的是什么？', 'Repeat the same steps on new data every day without a click, and handle files too big for a sheet.', '每天对新数据自动重做同样的步骤，还能处理大到表格打不开的文件。']]},
  pm1: {g: 'talk', h: 4, t: ['Write down what people need', '把别人的需要写清楚'],
    s: [['Turn your improvement at work into five lines: "As a …, I want …, so that …". These are called user stories.', '把你在工作里的改进写成五句："作为……，我想要……，这样……"。这叫"用户故事"。'], ['Add to each: "It is done when …".', '每句加上："做到……就算完成"。'], ['Mark each one: must have, should have, nice to have.', '每条标上：必须有、应该有、有更好。']],
    o: ['Five user stories', '五条用户故事'],
    q: [['What is a good requirement?', '什么是好的需求？', 'It says who needs it, why, and how to check that it is done.', '写清楚谁要、为什么要、怎么检查做没做到。']]},
  pm2: {g: 'talk', h: 3, t: ['Agile in three hours', '三小时弄懂敏捷'], tools: ['Agile'],
    s: [['Read the Scrum Guide. It is free, short and also in Chinese.', '看 Scrum 指南，免费、很短，有中文版。'], ['Explain sprint, backlog and review with an example from your shifts.', '用你上班的例子解释三个词：冲刺（sprint）、待办清单（backlog）、评审（review）。']],
    r: [['Scrum Guide', 'Scrum 指南', 'https://scrumguides.org/']], o: ['Three terms in your own words', '三个词，用自己的话讲'],
    q: [['What is a sprint?', '什么是冲刺（sprint）？', 'A fixed period of up to a month in which the team finishes something usable, shows it, and decides what comes next.', '一段固定的时间，最长一个月。团队做完一样能用的东西，给人看，再决定下一步。']]},
  pm3: {g: 'talk', h: 3, t: ['Plan it like a project', '像做项目一样排计划'],
    s: [['For your improvement, make three small tables: who does what, what could go wrong, what comes when.', '给你的改进做三张小表：谁做什么、可能出什么问题、什么时候做什么。'], ['For each risk write who watches it and what you would do.', '每个风险写清楚谁盯着、发生了怎么办。']],
    o: ['One page with three tables', '一页三张表'],
    q: [['Risk or issue: what is the difference?', '风险和问题有什么不同？', 'A risk may happen, an issue already has. A risk needs an owner and a plan before it becomes an issue.', '风险是可能发生的，问题是已经发生的。风险要先有人盯、有对策。']]},
  bk1: {g: 'talk', h: 8, opt: true, t: ['Read "The Phoenix Project"', '看《凤凰项目》（The Phoenix Project）'],
    s: [['It is a novel about saving an IT project, and on SMU\'s reading list for this track.', '是一本讲怎么救活 IT 项目的小说，SMU 这个方向的预习书。'], ['Write three ideas, one example from your work, one thing you disagree with.', '写三个想法、一个你工作里的例子、一个你不同意的地方。']],
    r: [['SMU\'s reading list for this track', 'SMU 这个方向的预习清单', 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-dt']], o: ['Five lines of notes', '五行笔记'],
    q: [['Which book has shaped how you work?', '哪本书影响了你的做事方式？', 'One idea from it, where you saw the same thing at work, and what you changed.', '书里的一个想法、你在工作里哪里见过、你因此改了什么。']]},
  bk2: {g: 'talk', h: 8, opt: true, t: ['Read "Driving Digital Strategy"', '看《Driving Digital Strategy》'],
    s: [['By Sunil Gupta, on SMU\'s reading list. One chapter at a time.', '作者 Sunil Gupta，SMU 预习书，一次一章。'], ['For each chapter, write how it would apply to your company.', '每章写一句：放到你公司会怎样。']],
    r: [['SMU\'s reading list for this track', 'SMU 这个方向的预习清单', 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-dt']], o: ['One line per chapter', '每章一句笔记'],
    q: [['What is digital transformation, in one sentence?', '用一句话说什么是数字化转型。', 'Changing how a company works and earns with the help of technology, not just buying software.', '借助技术改变公司做事和赚钱的方式，不只是买软件。']]},
  cert: {g: 'talk', h: 40, opt: true, t: ['One certificate', '考一张证书'],
    s: [['Suggested for this track: {CERT}.', '这个方向建议：{CERT}。'], ['Do it only when the projects above are done. A finished project counts for more.', '上面的项目做完了再考。做完的项目比证书更有用。']],
    o: ['The certificate; tick it in the questions above', '一张证书，拿到后在上面的问题里勾上'],
    q: [['What did you learn that you have used?', '学到的东西用在哪了？', 'Name one thing from the course and the project where you used it.', '说一个课里学到的，再说用在了哪个项目。']]},

  sim1: {g: 'real', h: 4, t: ['An online job simulation from an employer', '做一个公司出的网上模拟项目'],
    s: [['{SIM}', '{SIM}'], ['Do the tasks yourself. Save what you made.', '题目自己做，把成果存好。'], ['On the CV write "job simulation". It is not an internship, so don\'t call it one.', '简历上写 "job simulation"（模拟项目）。它不是实习，不要写成实习。']],
    r: 'sim', o: ['Your results and the certificate', '你的成果和证书'],
    q: [['Was this an internship?', '这是实习吗？', 'No, an online simulation of real tasks. Say so, then say what you found.', '不是，是模拟真实工作的线上项目。先说清楚，再讲你发现了什么。']]},
  help1: {g: 'real', h: 20, t: ['Help a small business for a month', '真的帮一家小店做一个月'], n: [['hb', 'Whose business (in English)', '哪家店（英文）']],
    s: [['First check that your contract and your visa allow it.', '先确认你的合同和签证允许。'], ['Ask family, friends or a shop you know: what do you still write down by hand?', '问家人、朋友或熟悉的小店：有什么还在用手记？'], ['Build one thing: a stock or sales sheet with a weekly chart.', '只做一样：进货表或销售表，加一张每周的图。'], ['Check in once a week for four weeks and improve it.', '连续四周，每周问一次，改一次。'], ['Ask for two sentences in writing, and whether you may name them.', '请对方写两句评价，问能不能写出店名。']],
    o: ['A sheet they really use, and two sentences from them', '一张他们真在用的表，和两句评价'],
    q: [['How did you find out what they needed?', '你怎么知道他们要什么？', 'Watched for an hour, listed what was written by hand, and asked which mistake costs them the most.', '在旁边看了一小时，列出手写的东西，问哪种错最费钱。']]},

  app0: {g: 'app', h: 3, at: ['app', -8], t: ['One practice test, to see where you stand', '做一套模拟考，看看自己在哪'], smuat: true,
    s: [['Do the full practice test, timed.', '按真实时间做一整套。'], ['Note the weakest part and practise only that for two weeks.', '记下最弱的部分，两周只练它。']], r: [['Practice test', '模拟考', 'test.html']], o: ['Your three scores', '三个分数'], q: []},
  app1: {g: 'app', h: 10, at: ['app', -4], t: ['Five full practice tests', '做满五套模拟考'], smuat: true,
    s: [['One a week. Look at every wrong answer until you can explain it.', '每周一套，每道错题看到能讲明白。']], r: [['Practice test', '模拟考', 'test.html']], o: ['Five sets of scores', '五次成绩'], q: []},
  app2: {g: 'app', h: 8, at: ['app', -3], t: ['CV, statements and referees', '简历、个人陈述、推荐人'],
    s: [['Go through the questions above again and tick what has become true.', '回到上面的问题，把已经做到的勾上。'], ['Sections 4 to 6 rewrite themselves. Edit until they sound like you.', '第 4 到 6 部分会自动更新，改到像你自己说的话。'], ['Ask your two referees now.', '现在就去找两位推荐人。']], o: ['A complete set of documents', '一整套材料'], q: []},
  app3: {g: 'app', h: 3, at: ['app', 0], t: ['Submit in the first weeks', '头几周就交申请'],
    s: [['Early applicants meet more open places and more scholarships.', '早交，名额和奖学金都更多。'], ['Then prepare the interview with section 9.', '交完就用第 9 部分准备面试。']], o: ['The application is in', '申请已交'], q: []},

  int1: {g: 'int', h: 3, at: ['int', -4], t: ['List 25 companies', '列出 25 家公司'],
    s: [['Section 10 has the kinds of internship and the companies for this track.', '第 10 部分有这个方向的实习类型和公司。'], ['For each: when they open, what they ask for, whether they take international students.', '每家写：几月开放、要什么、收不收国际学生。'], ['If it isn\'t written, ask in a short email.', '没写的，发一封短邮件去问。']], o: ['A list with dates', '一张带日期的名单'],
    q: [['Why this company?', '为什么选我们公司？', 'One thing it is doing now, and one thing you have done that fits.', '说一件它正在做的事，再说一件你做过、对得上的事。']]},
  int2: {g: 'int', h: 3, at: ['int', -3], t: ['Finish the internship CV', '定稿找实习用的简历'], n: [['flights', 'Flights in total (about)', '总航班数（大约）'], ['pax', 'People served in total (about)', '总服务人数（大约）'], ['cases', 'Cases in total (about)', '总个案数（大约）']],
    s: [['Add up your whole work log and update the numbers here.', '把整份工作记录加总，更新这里的数字。'], ['Copy the black lines of the target CV below. Leave the grey ones out.', '复制下面目标简历里黑色的句子，灰色的不要。'], ['After you enrol, ask SMU\'s career coach to read it.', '入学后请学校的职业顾问看一遍。']], o: ['A one-page CV in which every line is true', '一页简历，每一句都是真的'], q: []},
  int3: {g: 'int', h: 4, at: ['int', -2], t: ['Six stories from your log', '从记录里挑六个故事'],
    s: [['An angry {F1}, a mistake of yours, a disagreement, an improvement, something you found in data, something you taught yourself.', '一位生气的{F1}、一次自己的失误、一次意见不合、一次改进、一个从数据里发现的事、一样自学的东西。'], ['Each in 90 seconds, in English. Record yourself.', '每个 90 秒，用英文说，录下来听。']], o: ['Six stories you can tell without notes', '六个不看稿能讲的故事'],
    q: [['Tell me about a mistake.', '讲一次你犯的错。', 'What happened, what it cost, what you changed so that it can\'t happen again. Not a hidden boast.', '发生了什么、造成什么影响、你改了什么让它不再发生。不要借机夸自己。']]},
  int4: {g: 'int', h: 6, at: ['int', 0], t: ['Apply from the first week of term', '开学第一周就开始投'],
    s: [['Five applications a week, each adjusted to the ad.', '每周投五份，每份按广告改。'], ['Two messages a week to people who do the job, best of all SMU alumni.', '每周联系两位正在做这份工作的人，SMU 校友最好。'], ['Tell the school\'s career office what you want and ask what they have.', '告诉学校就业办公室你想要什么，问他们有什么。']], o: ['An internship offer', '一份实习录用'], q: []},
};
let LEARN = null, INTERNS = null;   // data/learn.json and data/interns.json, loaded with the page
// what starters' adverts asked for on 27 December 2026 (percent), used until the day's own figures have loaded
const NEED0 = {
  dsa: {n: 131, s: {sql: 41.1, python: 41, analysis: 34.8, stats: 30.8, llm: 29, dgov: 28, etl: 22.9, ml: 20.5, cloud: 15.5, dw: 15.4, dash: 14.3, abtest: 11.9, excel: 11.5, algo: 11.4, req: 10.8, process: 10.8, bitools: 9.7, risk: 9.7, powerbi: 9.2, tableau: 8.6, fraud: 6.8, pay: 6.8, dataviz: 6.3}},
  fta: {n: 207, s: {trading: 44.3, risk: 32.9, python: 31.6, comp: 31.5, recon: 30.7, analysis: 18.5, crypto: 17.7, pay: 15.5, sql: 14.6, ml: 13, aml: 12.2, treasury: 12.2, stats: 11.7, finmodel: 11.6, excel: 11.4, llm: 11.4, process: 11.4, fraud: 10.4, kyc: 9.6, forecast: 6.7, req: 6.3, pm: 6.3, dash: 6}},
  dt: {n: 176, s: {stake: 56.6, prod: 49.6, req: 30.2, analysis: 29.2, process: 23.1, comp: 22.8, uat: 21.7, pm: 20.6, sql: 19.2, llm: 17.5, ux: 17.1, pay: 16.8, recon: 15.3, risk: 13.9, agile: 12.4, dash: 8.2, stats: 7.9, rpa: 6.4, python: 6.1, change: 5.3, excel: 5}},
  ai: {n: 206, s: {llm: 56.5, python: 37.6, ml: 31.1, swdev: 27.4, dl: 19.3, algo: 19.1, stats: 16.6, api: 16.3, analysis: 14.8, cloud: 13.6, abtest: 13.5, process: 12.4, sql: 11.6, git: 7.9, nlp: 7.1, recsys: 6.7, rpa: 6.6, cv: 6.3, linux: 5.5}},
  cyb: {n: 113, s: {cysec: 58.7, pentest: 27.9, itsup: 21.2, linux: 19.2, grc: 19.2, netsec: 17.3, siem: 16.3, risk: 12.5, ir: 11.5, python: 8.7, cloud: 8.7, pm: 6.7, comp: 4.8, excel: 3.8, process: 2, sql: 1.9}},
};
// the two courses on the CV: they are only worth something if they can still be explained. 'uni' in the lists below stands for both
const UNI = {
  port: {h: 5, s: [['Find your old file. If you can\'t follow it any more, make a small one: three companies and five years of month-end prices in Excel.', '把旧作业翻出来。看不懂了就重做一个小的：三家公司、五年的月末股价，放进 Excel。'], ['Work out the average return of each and how much it swings. Then let Excel\'s Solver find the mix that swings least.', '算出每家平均赚多少、波动多大，再用 Excel 的"规划求解"（Solver）找出波动最小的搭配。'], ['Leave the last year out while you do this, then see how the mix did in that year.', '做的时候先不看最后一年，做完再看这个搭配在那一年表现怎样。'], ['Write four lines: the question, the data, the result, what you would do differently now.', '写四行：什么问题、什么数据、什么结果、现在会怎么改。']],
    q: [['Why did you keep the last year aside?', '为什么要留出最后一年？', 'To see whether the mix also works on data it was not built on. It is the same idea as testing a model.', '看这个搭配在没用过的数据上还行不行，和测试模型是同一个道理。'], ['What is a 95% confidence interval?', '什么是 95% 置信区间？', 'A range worked out so that it catches the true average about 95 times out of 100. A wide one means: don\'t trust the number too much.', '这样算出来的范围，一百次里大约有九十五次包住真正的平均值。范围很宽，就说明这个数字别太当真。']]},
  pm: {h: 4, o: ['A one-page plan with the longest chain marked', '一页计划，标出最长的一串'], s: [['Take something real, such as moving house: eight tasks, days for each, which one has to wait for which.', '拿一件真事，比如搬家：列八件事，每件几天，哪件要等哪件做完。'], ['Find the longest chain. That is the critical path.', '找出最长的一串，那就是"关键路径"。'], ['Add who does it, who decides, who is asked and who is told (RACI), and three things that could go wrong.', '每件写上谁做、谁拍板、问谁、告诉谁（这叫 RACI），再写三个可能出的问题。'], ['Pretend half the time is gone and work out CPI: value of the work done, divided by the money spent.', '假装时间过了一半，算一次 CPI：已完成的工作值多少钱 ÷ 实际花了多少钱。']],
    q: [['What is the critical path?', '什么是关键路径？', 'The longest chain of tasks that wait for one another. A day lost there is a day lost for the whole project.', '一个等一个的任务里最长的那一串。它晚一天，整个项目就晚一天。'], ['CPI is 0.8. What does that tell you?', 'CPI 是 0.8，说明什么？', 'Each dollar spent has produced 80 cents of planned work: the project is over budget.', '每花一块钱，只做出八毛钱的活：超支了。']]},
  quant: {h: 4, s: [['Find your old file and say in one sentence what the question was.', '把旧作业翻出来，用一句话说当时要回答什么问题。'], ['Take 30 rows of any two numbers, add a trend line in Excel and say what its slope means.', '随便找 30 行、两列数字，在 Excel 里加一条趋势线，说出斜率是什么意思。'], ['Write four lines: the question, the data, the result, what you would do differently now.', '写四行：什么问题、什么数据、什么结果、现在会怎么改。']],
    q: [['What does a regression tell you?', '回归分析告诉你什么？', 'How much one thing changes on average when another goes up by one. It doesn\'t prove that one causes the other.', '一样东西多一个单位，另一样平均变多少。它不证明谁是原因。']]},
  is: {h: 4, s: [['Take an app you use. List who uses it and what each of them wants to get done.', '拿一个你常用的 App，列出谁在用、各自要办成什么事。'], ['Draw the things it keeps track of (customer, order, payment) and how they are connected.', '画出它要记住的东西（客户、订单、付款），以及它们怎么连在一起。'], ['Find your old assignment and write four lines: the question, what you did, the result, what you would do differently now.', '把旧作业翻出来，写四行：什么问题、你做了什么、什么结果、现在会怎么改。']],
    q: [['What is a data model?', '什么是数据模型？', 'A drawing of the things a system keeps track of and how they are connected.', '一张图：系统要记住哪些东西，它们之间怎么连。']]},
  fin: {h: 4, s: [['Find your old assignment and pick the one number that mattered most.', '把旧作业翻出来，挑出最重要的那个数字。'], ['Work it out again from an empty sheet.', '从一张空表开始，重新算出来。'], ['Write four lines: the question, the method, the result, what you would do differently now.', '写四行：什么问题、什么方法、什么结果、现在会怎么改。']],
    q: [['What is net present value (NPV)?', '什么是净现值（NPV）？', 'What the future money is worth today, minus what you pay now. Above zero means it is worth doing.', '以后收的钱折成今天值多少，减去现在要付的钱。大于零就值得做。']]},
  gen: {h: 3, s: [['Find your old assignment and read it once.', '把旧作业翻出来，看一遍。'], ['Write four lines: the question, what you did, the result, what you would do differently now.', '写四行：什么问题、你做了什么、什么结果、现在会怎么改。'], ['Redo one chart or table from it in Excel.', '挑里面一张图或表，用 Excel 重做一次。']],
    q: [['Which part of it was yours?', '哪部分是你做的？', 'Say exactly what you did and what the team did.', '说清楚你做了什么、组员做了什么。']]},
};
const uniId = (c) => 'uni:' + (c.code || c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40));
function uniTask(id) {
  const c = coursesOrdered().find((x) => uniId(x) === id), f = c && factOf(c), k = c && courseKind(c).k;
  if (!c) return null;
  const u = f && f.tools && f.tools.includes('R') ? UNI.port : UNI[{corpfin: 'fin', invest: 'fin', acct: 'fin'}[k] || k] || UNI.gen;
  return {id, g: 'start', o: ['Four lines, and the work done once more by yourself', '四行说明，加上自己重新做过一遍'], ...u, t: [`Make your ${c.title} project your own again`, `把《${c.title}》的作业重新弄懂`], r: []};
}
// which tasks each direction uses. The order is worked out every day from the adverts (planOrder); this one is the fallback
const CASE = ['case1', 'case2', 'case3', 'case4', 'case5', 'case6', 'case7', 'case8'], EXCEL = ['xl1', 'xl2'], SQL = ['sql1', 'sql2', 'sql3', 'sql4'], CHART = ['bi1', 'bi2'], DATA = ['dat1', 'dat2', 'dat3', 'dat4'];
const LAST = ['app0', 'app1', 'app2', 'app3', 'int1', 'int2', 'int3', 'int4'];
const PATHS = {
  dt: ['story', 'logset', ...CASE, 'uni', ...EXCEL, 'log1', 'map1', 'map2', 'why1', 'biz1', 'log2', ...SQL, ...CHART, ...DATA, 'ppl1', 'fix1', 'fix2', 'fix3', 'auto1', 'ai1', 'sim1', 'pm1', 'pm2', 'pm3', 'help1', 'guide1', 'py1', 'py2', 'bk1', 'bk2', 'cert', ...LAST],
  fta: ['story', 'logset', ...CASE, 'uni', 'xl1', 'trd1', 'rec1', 'frd1', 'kyc1', 'kyc2', 'pay1', 'xl2', 'log1', 'map1', 'map2', 'why1', 'biz1', 'log2', ...SQL, ...CHART, ...DATA, 'py1', 'py2', 'frd2', 'frd3', 'auto1', 'ai1', 'sim1', 'help1', 'guide1', 'pm1', 'rep1', 'cert', ...LAST],
  dsa: ['story', 'logset', ...CASE, 'uni', ...EXCEL, 'log1', 'map1', 'map2', 'log2', ...SQL, ...CHART, ...DATA, 'sim1', 'py1', 'py2', 'st1', 'pd1', 'ml1', 'ml2', 'ml3', 'help1', 'guide1', 'la1', 'cert', ...LAST],
  ai: ['story', 'logset', ...CASE, 'uni', 'xl2', 'log1', 'py1', 'py2', 'git1', 'log2', ...SQL.slice(0, 3), 'sql4', ...DATA.slice(0, 3), ...CHART, 'dat4', 'alg1', 'mat1', 'ml1', 'ml2', 'nlp1', 'nlp2', 'nlp3', 'sim1', 'help1', 'guide1', 'cert', ...LAST],
  cyb: ['story', 'logset', ...CASE, 'uni', 'xl2', 'log1', 'kyc1', 'sec1', 'lin1', 'log2', 'lab1', 'lab2', 'lab3', ...SQL.slice(0, 3), 'sql4', 'py1', 'py2', 'net1', 'sim1', 'help1', 'guide1', 'pm3', 'cert', ...LAST],
  gen: ['story', 'logset', ...CASE, 'uni', ...EXCEL, 'log1', 'map1', 'map2', 'biz1', 'log2', ...SQL, ...CHART, ...DATA, 'sim1', 'pm1', 'pm3', 'help1', 'guide1', ...LAST],
};
// Tasks that belong together, what has to come before them, and why they are worth the time: 'need' names the skills (lib/skills.mjs)
// whose share in today's adverts for starters decides how early the block comes; blocks no advert names carry a fixed weight v
const BLOCKS = [
  {k: 'case', t: CASE, v: 34, why: ['A finished project you can show. Interviewers always ask about it.', '已经做出来的作品，面试一定会问。']},
  {k: 'uni', t: ['uni'], v: 16, why: ['It is on your CV, so you have to be able to explain it.', '它写在简历上，就一定要讲得清。']},
  {k: 'xl1', t: ['xl1'], need: ['excel'], plus: 14}, {k: 'xl2', t: ['xl2'], need: ['excel'], plus: 6, dep: ['xl1']},
  {k: 'risk', t: ['frd1'], need: ['risk', 'fraud'], dep: ['xl1']}, {k: 'kyc', t: ['kyc1', 'kyc2'], need: ['comp', 'aml', 'kyc']}, {k: 'pay', t: ['pay1'], need: ['pay']}, {k: 'rec', t: ['rec1'], need: ['recon'], dep: ['xl1']}, {k: 'trade', t: ['trd1'], need: ['trading', 'treasury']},
  {k: 'sql', t: SQL, need: ['sql'], plus: 8}, {k: 'chart', t: CHART, need: ['dash', 'powerbi', 'tableau', 'dataviz', 'bitools'], plus: 4, dep: ['xl1']}, {k: 'data', t: DATA, need: ['analysis'], plus: 10, dep: ['xl2', 'sql', 'chart']},
  {k: 'py', t: ['py1'], need: ['python']}, {k: 'py2', t: ['py2'], need: ['python'], dep: ['py', 'data']}, {k: 'fraud', t: ['frd2', 'frd3'], need: ['fraud', 'risk'], dep: ['risk', 'py2']},
  {k: 'flow', t: ['map1', 'map2', 'why1', 'biz1'], need: ['process'], plus: 6}, {k: 'fix', t: ['ppl1', 'fix1', 'fix2', 'fix3'], need: ['process', 'uat'], plus: 12, dep: ['flow']},
  {k: 'auto', t: ['auto1'], need: ['rpa', 'process']}, {k: 'aiuse', t: ['ai1'], need: ['llm']}, {k: 'req', t: ['pm1'], need: ['req']}, {k: 'agile', t: ['pm2'], need: ['agile']}, {k: 'pm', t: ['pm3'], need: ['pm']},
  {k: 'st', t: ['st1'], need: ['stats']}, {k: 'pd', t: ['pd1'], need: ['python'], dep: ['py2']}, {k: 'ml', t: ['ml1', 'ml2', 'ml3'], need: ['ml', 'forecast'], dep: ['py2']},
  {k: 'git', t: ['git1'], need: ['git']}, {k: 'algo', t: ['alg1'], need: ['algo', 'swdev'], dep: ['py']}, {k: 'maths', t: ['mat1'], need: ['algo', 'stats']}, {k: 'nlp', t: ['nlp1', 'nlp2', 'nlp3'], need: ['nlp', 'llm'], dep: ['py2']},
  {k: 'sec', t: ['sec1'], need: ['cysec', 'grc']}, {k: 'linux', t: ['lin1'], need: ['linux'], plus: 8}, {k: 'lab', t: ['lab1', 'lab2', 'lab3'], need: ['siem', 'ir', 'cysec'], dep: ['sec', 'linux']},
  {k: 'sim', t: ['sim1'], v: 9, dep: ['xl2'], why: ['A first look at real tasks, done in an afternoon.', '一个下午就能碰到真实工作的题目。']}, {k: 'help', t: ['help1'], v: 13, dep: ['xl2'], why: ['Real experience with a real user.', '有真实用户的真实经历。']},
  {k: 'teach', t: ['guide1'], v: 11, why: ['Shows that you can explain things and bring others along.', '说明你讲得清楚、带得动人。']},
];
const blockOf = (id) => BLOCKS.find((b) => b.t.includes(id.startsWith('uni:') ? 'uni' : id));
// share of today's adverts for starters in this track that name a skill; the snapshot is used until the day's figures have loaded
const needS = (kind) => (LEARN && LEARN.need && LEARN.need[kind]) || NEED0[kind] || null;
const needPct = (kind, keys) => { const s = (needS(kind) || {s: {}}).s; return keys.map((k) => [k, s[k] || 0]).sort((a, b) => b[1] - a[1])[0]; };
/** Order of the learning blocks: most asked for per hour of learning first, nothing before what it builds on, and a block that has been started is finished first. */
function planOrder(ids, kind) {
  if (!needS(kind)) return ids;
  const p = planState(), has = new Set(ids), start = ['story', 'logset', 'log1', 'log2'].filter((x) => has.has(x)), last = ids.filter((x) => LAST.includes(x)), opt = ids.filter((x) => TASKS[x] && TASKS[x].opt && !blockOf(x));
  const bs = BLOCKS.map((b) => ({...b, ids: b.t.flatMap((t) => (t === 'uni' ? ids.filter((x) => x.startsWith('uni:')) : has.has(t) ? [t] : []))})).filter((b) => b.ids.length);
  const hours = (b) => b.ids.reduce((a, x) => a + (TASKS[x] ? TASKS[x].h : 4), 0);
  for (const b of bs) {
    const done = b.ids.filter((x) => p.done[x]).length;
    b.val = (b.need ? needPct(kind, b.need)[1] + (b.plus || 0) : b.v) / Math.sqrt(hours(b)) + (done && done < b.ids.length ? 100 : 0);
  }
  const out = [], placed = new Set(), left = [...bs];
  while (left.length) {
    const ready = left.filter((b) => (b.dep || []).every((d) => placed.has(d) || !bs.some((x) => x.k === d)));
    const b = (ready.length ? ready : left).sort((x, y) => y.val - x.val)[0];
    out.push(...b.ids); placed.add(b.k); left.splice(left.indexOf(b), 1);
  }
  const known = new Set([...start, ...out, ...opt, ...last]);
  return [...start, ...out, ...ids.filter((x) => !known.has(x)), ...opt, ...last];
}
const planKind = () => (isMitb() ? trackFor().k : 'gen');
const hasWork = () => !!jobEN() || (+P.wyears > 0 && !!P.wstart);   // someone who goes straight to the master's gets no tasks for the job

// ---- what you have done ----
const PACE = [['1.5', '1–2 h', '1–2 小时'], ['2.5', '2–3 h', '2–3 小时'], ['5', '4–6 h', '4–6 小时'], ['8', '7 h or more', '7 小时以上']];
function planState() {
  const p = A.plan && typeof A.plan === 'object' ? A.plan : (A.plan = {});
  p.done = p.done || {}; p.skip = Array.isArray(p.skip) ? p.skip : []; p.n = p.n || {}; p.fx = p.fx || {tools: [], proj: []};
  return p;
}
const planDone = (id) => !!planState().done[id];
const planPace = () => +planState().h || 2.5;
const workStart = () => (/^\d{4}-\d{2}$/.test(P.wstart || '') ? D(+P.wstart.slice(0, 4), +P.wstart.slice(5)) : D(NOW.getFullYear(), NOW.getMonth()));
const taskFrom = (t) => (!t.at ? null : addM(t.at[0] === 'work' ? workStart() : t.at[0] === 'app' ? windowFor(targetIntake().d).open : targetIntake().d, t.at[1]));
function planTasks() {
  const kind = planKind(), story = STORYLINE[kind] || STORYLINE.dt, ownTest = PR.uni === 'SMU' && !(SD && SD.test && SD.test.none) && PR.test !== 'none' && !P.gmat;
  const cert = (isMitb() && trackFor().cert) || ['Google Data Analytics or Google Project Management', 'Google Data Analytics 或 Google Project Management'];
  const sim = kind === 'cyb' ? ['On Forage, choose a cybersecurity simulation. They are free and take a few hours.', '在 Forage 上挑一个网络安全的模拟项目，免费，几个小时。']
    : kind === 'fta' ? ['On Forage, under "Banking & Financial Services", choose a bank\'s simulation on data, risk or operations. Free, a few hours.', '在 Forage 的 Banking & Financial Services 里挑一个银行的模拟项目，数据、风险、运营都行。免费，几个小时。']
    : ['British Airways has one on Forage: real data tasks from an airline, free, about 3–4 hours.', '英国航空在 Forage 上有一个：航空公司的真实数据任务，免费，约 3–4 小时。'];
  const put = (pair) => [0, 1].map((i) => String(pair[i]).replace('{STORY}', story[i]).replace('{CERT}', cert[i]).replace('{SIM}', sim[i]));
  const res = (r) => (r === 'data' ? IND.data : r === 'bi' ? TASKS.bi1.r : r === 'sim' ? [kind === 'cyb' || kind === 'fta' ? ['Forage', 'Forage', 'https://www.theforage.com/simulations'] : ['British Airways on Forage', '英国航空的模拟项目（Forage）', 'https://www.theforage.com/simulations/british-airways/data-science-yqoz']] : r || []);
  const ids = PATHS[kind].slice();
  // other programmes: their own projects from section 7 take the place of the track's
  ids.splice(ids.indexOf('uni'), 1, ...coursesOrdered().slice(0, 2).map(uniId));
  if (kind === 'gen') ids.splice(ids.indexOf('sim1'), 0, ...projOrder().filter((k) => k !== 'data' && k !== 'workfix' && PROJECTS[k]).map((k) => 'pj:' + k));
  return (kind === 'gen' ? ids : planOrder(ids, kind)).map((id) => {
    if (id.startsWith('uni:')) return uniTask(id);
    if (id.startsWith('pj:')) {
      const k = id.slice(3), pj = PROJECTS[k];
      return {id, g: 'track', h: 15, t: [`Project: ${pj.en}`, `项目：${pj.zh}`], s: pj.steps, r: pj.links || [], o: pj.out, q: [[`What to stress in the interview?`, '面试时重点讲什么？', pj.iv[0], pj.iv[1]]], proj: [projId(k)]};
    }
    const t = {id, ...TASKS[id], s: TASKS[id].s.map(put), r: res(TASKS[id].r)};
    if (id === 'ai1' && kind === 'fta') t.s = [['Pick public rules people ask about every day, such as the papers a bank wants for opening an account.', '挑大家天天问、而且公开的规定，比如银行开户要哪些文件。'], ...t.s.slice(1)];
    return t;
  }).filter((t) => t && (!t.smuat || ownTest) && (t.id !== 'fix2' || planState().n.trial !== 'no') && (hasWork() || !(t.id === 'logset' || t.id === 'kyc1' || (t.at && t.at[0] === 'work'))));
}
// what can be done today: tasks with a date (first weeks at work, application, internship) first once it has come, then the next one in the list
function planOpen(list) {
  const p = planState(), left = list.filter((t) => !p.done[t.id]), now = left.filter((t) => { const f = taskFrom(t); return !f || f <= NOW; });
  const due = now.filter((t) => t.at && (t.first || t.at[0] !== 'work') && !p.skip.includes(t.id)), rest = now.filter((t) => !due.includes(t) && !p.skip.includes(t.id));
  return [...due, ...rest, ...now.filter((t) => p.skip.includes(t.id))];
}
// the reader's own work log, if there is a link to it: only sites people keep sheets on, so that a stray link can't send anyone elsewhere
const logUrl = (u) => { try { const x = new URL(String(u || '').trim()); return x.protocol === 'https:' && /^(claude\.ai|docs\.google\.com|1drv\.ms|www\.icloud\.com|(www\.)?notion\.so|[\w-]+\.sharepoint\.com)$/.test(x.hostname) ? x.href : ''; } catch (e) { return ''; } };
const logLink = () => { const u = logUrl(planState().n.logUrl); return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${L('Open my work log', '打开我的上班记录表')}</a>` : ''; };
function planSync() {
  const p = planState(), want = {tools: new Set(), proj: new Set()};
  for (const id of Object.keys(p.done)) { const t = TASKS[id] || (id.startsWith('pj:') ? {proj: [id.slice(3)]} : null); if (!t) continue; (id === 'auto1' && p.n.auto === 'gs' ? [] : t.tools || []).forEach((x) => want.tools.add(x)); (t.proj || []).forEach((x) => want.proj.add(x)); }
  for (const k of ['tools', 'proj']) {
    const cur = new Set(arr(k)), had = p.fx[k] || [];
    had.filter((x) => !want[k].has(x)).forEach((x) => cur.delete(x));   // only what the plan itself switched on
    const add = [...want[k]].filter((x) => !cur.has(x));
    add.forEach((x) => cur.add(x));
    p.fx[k] = [...new Set([...had.filter((x) => want[k].has(x)), ...add])];
    A[k] = [...cur];
  }
  if (p.done.dat3 && enLine(p.n.dfind)) A.projFind = enLine(p.n.dfind);
  saveA();
}

// ---- the target CV: black lines are true today, grey ones wait for a task ----
const pnum = (k) => { const v = String(planState().n[k] || '').replace(/[,\s]/g, ''); return /^\d+(\.\d+)?$/.test(v) && +v > 0 ? +v : null; };
const ptxt = (k) => enLine(planState().n[k]);
function targetLines() {
  const av = isAv(), kind = planKind(), n = (k) => fmt(pnum(k)), out = [];
  const add = (sec, need, en, zh, head, lock) => out.push({sec, need: need.filter((id) => TASKS[id] || /^(pj|uni):/.test(id)), en, zh, head, lock});
  const inPath = new Set(planTasks().map((t) => t.id)), on = (id) => inPath.has(id);
  // work
  if (!hasWork()) { /* nothing to claim */ } else if (av) {
    add('exp', ['log2'], pnum('flights') && pnum('pax') ? `Supported about ${n('flights')} flights and ${n('pax')} passengers at check-in, boarding and transfer, always working to a fixed departure time.` : 'Supported several flights a shift at check-in, boarding and transfer, always working to a fixed departure time.', '服务过多少航班、多少旅客，都要赶准点起飞');
    add('exp', ['log2'], `Resolved ${pnum('cases') ? `about ${n('cases')} ` : ''}delay, baggage and travel-document cases together with airline, immigration and ramp teams.`, '和航空公司、边检、机坪一起处理延误、行李、证件问题');
    add('exp', ['log1'], 'Checked passports, visas and entry rules at check-in and boarding, a daily exercise in identity checks and compliance.', '值机和登机时核对护照、签证和入境规定，等于天天做合规');
  } else {
    add('exp', ['log2'], pnum('pax') ? `Served about ${n('pax')} customers face to face and kept a record of what went wrong and why.` : 'Served customers face to face on every shift and kept a record of what went wrong and why.', '服务过多少客户，并且记录了哪里出问题、为什么');
    add('exp', ['log2'], `Resolved ${pnum('cases') ? `about ${n('cases')} ` : ''}customer cases together with other teams.`, '和其他部门一起处理客户个案');
  }
  if (on('map2')) add('exp', ['map1', 'map2'], `Mapped ${av ? 'the check-in process' : 'a daily process'} step by step${pnum('tn') ? `, timed ${n('tn')} cases` : ' and timed it'}${ptxt('tstep') ? ` and showed that ${ptxt('tstep').replace(/^\w/, (c) => c.toLowerCase())} took ${pnum('tpct') ? `${n('tpct')}% of the time` : 'the most time'}` : ' to find the slowest step'}.`, '画出流程、计时，找出最慢的一步');
  if (on('fix3') && planState().n.trial === 'no') add('exp', ['fix1', 'fix3'], 'Designed and prototyped a digital version of a manual step, with a new process map and a one-page business case.', '设计了一个手工步骤的数字版，没有试用就只写设计');
  else if (on('fix3')) add('exp', ['fix1', 'fix2', 'fix3'], pnum('fa') && pnum('fb') && pnum('fa') > pnum('fb') ? `Designed a digital version of a manual step and tested it with one team for a week, cutting handling time from ${pnum('fa')} to ${pnum('fb')} minutes.` : 'Designed a digital version of a manual step and tested it with one team for a week.', '把一个手工步骤改成数字版，试用一周，时间从几分钟降到几分钟');
  if (hasWork()) add('exp', ['guide1'], `Wrote a one-page guide and trained ${pnum('tr') > 1 ? `${n('tr')} new colleagues` : 'a new colleague'} with it.`, '写了新人指南，带过新人');
  const first = {fta: ['log1', 'log2', 'map1'], cyb: ['log1', 'log2', 'map1']}[kind] || ['fix1', 'map1', 'log2', 'log1'], rank = (x) => { const i = first.indexOf(x.need[0]); return i < 0 ? 9 : i; };
  out.sort((a, b) => rank(a) - rank(b));   // what this direction cares about most comes first
  // projects
  const pjName = av ? 'HKIA Flight Punctuality Dashboard' : `${cap(IND.k === 'general' ? 'Industry' : IND.en)} Data Dashboard`;
  if (on('dat4')) add('proj', ['sql4', 'dat3', 'dat4'], `Analysed ${pnum('dn') ? `${n('dn')} ` : ''}${av ? 'flights from the airport\'s open data' : 'records from public data'} with SQL and ${BI}${ptxt('dfind') ? `; found that ${ptxt('dfind').replace(/^(The|A|An|In|On|Most|Late|Evening|Morning)\b/, (c) => c.toLowerCase())}` : ''}.`, '用公开数据做的看板，写清楚发现了什么', pjName);
  if (planState().own === 'site') add('proj', CASE, `Set the requirements for, launched and keep improving a bilingual web tool that matches daily job ads, work pass rules and ${S.programmes.length} master's programmes. Built with an AI coding assistant, with automatic checks before every release.`, '你提要求、检查、一版版改出来的求职网站，如实写用 AI 写代码', 'Singapore Job and Master\'s Planner (felan858.github.io/sg-job-report), since Dec 2026');
  else if (planState().own === 'other') add('proj', ['case8'], 'Set the requirements for, launched and keep improving a web tool of my own. Built with an AI coding assistant.', '你自己的网站或小工具，如实写用 AI 写代码', ptxt('ownName') || 'My web tool');
  if (kind === 'dt') {
    add('proj', ['auto1'], `Connected a form, a shared sheet and an alert ${planState().n.auto === 'gs' ? 'with Google Forms and Sheets' : 'in Power Automate'}, so that nobody types the same data twice.`, '表单、表格、通知自动连起来，不用重复录入', 'Form-to-report Automation');
    add('proj', ['ai1'], `Set up an AI assistant that answers only from public ${av ? 'baggage' : 'company'} rules and tested it on 20 questions${pnum('ar') ? ` (${n('ar')} right)` : ''}; anything unclear goes to a person.`, '只按公开规定回答的 AI 助手，测了 20 题', `${av ? 'Baggage-rules' : 'Rules'} Assistant`);
  } else if (kind === 'fta') {
    add('proj', ['kyc1', 'kyc2'], 'Prepared a due-diligence file for five fictional customers: documents needed, beneficial owners, risk rating and reasons, checked against MAS Notice 626.', '客户审查档案，5 个编出来的客户，写明 fictional', 'KYC Practice File');
    { const [nm, bs] = trackFor().projCV(av); add('proj', ['frd1', 'frd2', 'frd3'], bs.join(' '), '反欺诈项目', nm); }
    add('proj', ['rec1'], 'Built an Excel check that finds missing, duplicate and mismatched entries between two lists of 100 test payments.', '对账练习：漏掉、重复、对不上的都能找出来', 'Payment Reconciliation Exercise');
    add('proj', ['auto1'], `Connected a form, a shared sheet and an alert ${planState().n.auto === 'gs' ? 'with Google Forms and Sheets' : 'in Power Automate'}, so that nobody types the same data twice.`, '表单、表格、通知自动连起来，不用重复录入', 'Form-to-report Automation');
    add('proj', ['ai1'], `Set up an AI assistant that answers only from public account-opening rules and tested it on 20 questions${pnum('ar') ? ` (${n('ar')} right)` : ''}; anything unclear goes to a person.`, '只按公开的开户规定回答的 AI 助手，测了 20 题', 'Account-opening Assistant');
  } else if (kind !== 'gen') { const [nm, bs] = trackFor().projCV(av), last = {fta: 'frd3', dsa: 'ml3', ai: 'nlp3', cyb: 'lab3'}[kind]; add('proj', [last], bs.join(' '), '这个方向的专业项目', nm); }
  else for (const t of planTasks()) if (t.id.startsWith('pj:') && PROJ_CV[t.id.slice(3)]) { const [nm, bs] = PROJ_CV[t.id.slice(3)](); add('proj', [t.id], bs.join(' '), t.t[1], nm); }
  add('proj', ['sim1'], kind === 'cyb' ? 'Completed an employer\'s online job simulation in cybersecurity (Forage).' : kind === 'fta' ? 'Completed a bank\'s online job simulation (Forage).' : 'Analysed customer reviews and booking data in an airline\'s online job simulation (Forage).', '公司出的线上模拟项目，写明是 simulation', kind === 'cyb' ? 'Cybersecurity Job Simulation' : kind === 'fta' ? 'Bank Job Simulation' : 'British Airways Data Science Job Simulation');
  add('proj', ['help1'], 'Replaced handwritten records with a stock and sales sheet and a weekly chart, improving it with the owner over four weeks.', '帮一家小店把手写记录换成表格和图', `Volunteer project${ptxt('hb') ? `, ${ptxt('hb')}` : ' for a small business'}`);
  // education: the master's only once it has started, the bachelor's as it is, the two courses once they can be explained
  const t0 = targetIntake().d, tk = isMitb() ? trackFor() : null;
  add('edu', [], `${tk ? `Master of IT in Business (${tk.en})` : progFull()}, ${uniFull().replace(/^the /, 'The ')}, started ${ymTxt(`${t0.getFullYear()}-${String(t0.getMonth() + 1).padStart(2, '0')}`)}.`, '硕士，入学后才写', '', NOW < t0 ? ['Only after you have started', '入学后才能写'] : null);
  if (P.school) add('edu', [], [degreeName(), schoolEN(), A.grad ? `graduated ${ymTxt(A.grad)}` : '', gradeLong()].filter(Boolean).join(', ') + '.', '本科，按成绩单原样写');
  for (const c of coursesOrdered().slice(0, 2)) { const f = factOf(c), tx = f ? f.cv : KIND_CV[courseKind(c).k]; if (tx) add('edu', [uniId(c)], cap(tx), '学校的作业，能讲清楚才写', `${f ? f.label : 'Coursework'}, ${c.title}${goodMark(c) ? ` (${c.mark}/100)` : ''}`); }
  // skills
  [...(kind === 'fta' ? [['Trade lifecycle, order to settlement', 'trd1'], ['KYC and anti-money-laundering basics', 'kyc2'], ['Payment reconciliation', 'rec1'], ['Fraud analysis', 'frd3']] : []), ['Excel (pivot tables, lookups)', 'xl2'], ['SQL', 'sql4'], [BI, 'bi2'], ['Process mapping', 'map1'], ['Python', 'py2'], ...(planState().n.auto === 'gs' ? [] : [['Power Automate', 'auto1']]), ['Agile basics, user stories and acceptance tests', 'pm2'], ['Git', 'git1'], ['Linux', 'lin1']].forEach(([s, id]) => { if (on(id)) add('sk', [id], s, ''); });
  return out.map((x) => ({...x, left: x.need.filter((id) => on(id) && !planDone(id)), off: !!x.lock || x.need.some((id) => on(id) && !planDone(id))}));
}
function targetText() {
  const ls = targetLines().filter((x) => !x.off), sec = (k) => ls.filter((x) => x.sec === k), out = [], end = addM(workStart(), 12 * (+P.wyears || 3));
  const dates = !P.wstart ? '' : `${ymTxt(P.wstart)} – ${NOW < end ? 'Present' : ymTxt(`${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, '0')}`)}`;
  if (sec('exp').length) out.push('EXPERIENCE', [jobEN() && targetRole(), companyEN(), dates].filter(Boolean).join(', '), ...sec('exp').map((x) => '• ' + x.en), '');
  if (sec('proj').length) out.push('PROJECTS', ...sec('proj').flatMap((x) => [x.head, '• ' + x.en]), '');
  if (sec('edu').length) out.push('EDUCATION', ...sec('edu').map((x) => (x.head ? `• ${x.head}: ${x.en}` : x.en)), '');
  if (sec('sk').length) out.push('SKILLS', [...sec('sk').map((x) => x.en), ...langsAll()].join(', '));
  return out.join('\n').trim();
}
const targetRole = () => `${jobEN() || L('Your job title', '你的职位')}${isAv() && jobEN() && !/operation/i.test(jobEN()) ? ' (Airport Operations)' : ''}`;
function targetBox() {
  const ls = targetLines(), okN = ls.filter((x) => !x.off).length, by = Object.fromEntries(planTasks().map((t) => [t.id, t]));
  const row = (x) => `<li class="${x.off ? 'off' : 'on'}">${x.head ? `<b>${esc(x.head)}</b>: ` : ''}${esc(x.en)}${ZH() && x.zh ? ` <span class="small mute">（${esc(x.zh)}）</span>` : ''}${x.left.length ? ` <span class="lock small">${L('First: ', '先做完：')}${x.left.slice(0, 2).map((id) => (by[id] ? `<button type="button" class="lnk" data-pl="open" data-id="${id}">${esc(PL(by[id].t))}</button>` : '')).filter(Boolean).join(L(', ', '、'))}${x.left.length > 2 ? L(` and ${x.left.length - 2} more`, ` 等 ${x.left.length} 件`) : ''}</span>` : x.lock ? ` <span class="lock small">${esc(L(x.lock[0], x.lock[1]))}</span>` : ''}</li>`;
  const part = (k, en, zh, head) => { const xs = ls.filter((x) => x.sec === k); return xs.length ? `<h4>${L(en, zh)}</h4>${head || ''}<ul class="tcv">${xs.map(row).join('')}</ul>` : ''; };
  return `<details class="box" id="tcvbox" ${ui.tcv === false ? '' : 'open'}><summary>${L('Target CV for internships', '目标简历（找实习用）')} <span class="small mute">· ${L(`${okN} of ${ls.length} lines ready`, `${ls.length} 句里有 ${okN} 句能用`)}</span></summary>
    <p class="small">${L('Black lines are true today and ready to use. Grey ones wait for the task named after them. Put in your own numbers when a task asks for them.', '黑色的现在就能用。灰色的要先做完后面写的那件事，做完自动变黑。数字在做那件事的时候顺手填。')}</p>
    ${part('exp', 'Experience', '工作经历', `<p class="small"><b>${esc([targetRole(), companyEN()].filter(Boolean).join(', '))}</b></p>`)}${part('proj', 'Projects', '项目')}${part('edu', 'Education and course projects', '学历和学校作业', (P.courses || []).length ? '' : `<p class="small">${L('Paste your transcript in the questions below and your two best course projects appear here.', '在下面的问题里贴上成绩单，这里就会出现最适合的两份学校作业。')}</p>`)}${part('sk', 'Skills', '技能')}
    <div class="acts"><button type="button" class="btn sm" data-pl="cv" ${okN ? '' : 'disabled'}>${L('Copy the lines that are ready', '复制能用的句子')}</button></div></details>`;
}

// ---- drawing it ----
const LOGCOLS = () => (isAv() ? L('Week\tShifts\tFlights\tPassengers (about)\tCases\tKind of case\tHardest one\tWhat I did\tResult', '周\t上了几班\t航班数\t旅客数（大约）\t个案数\t哪类个案\t最难的一件\t我做了什么\t结果') : L('Week\tShifts\tCustomers (about)\tCases\tKind of case\tHardest one\tWhat I did\tResult', '周\t上了几班\t客户数（大约）\t个案数\t哪类个案\t最难的一件\t我做了什么\t结果'));
const hoursTxt = (h) => L(`about ${h} hour${h === 1 ? '' : 's'}`, `约 ${h} 小时`);
function taskCard(t, list) {
  const p = planState(), done = p.done[t.id], from = taskFrom(t), early = from && from > NOW, wk = Math.max(1, Math.round(t.h / planPace()));
  const nums = (t.n || []).map(([k, en, zh]) => `<label class="f"><span>${esc(L(en, zh))}</span><input type="text" data-pn="${k}" value="${esc(p.n[k] || '')}" ${/English|英文/.test(en) ? 'placeholder="…"' : 'inputmode="decimal"'}></label>`).join('');
  const next = planOpen(list).filter((x) => x.id !== t.id).slice(0, 2);
  return `<div class="now" data-task="${esc(t.id)}"><p class="kicker">${done ? L('Finished', '已做完') : ui.plan ? L('You opened this one', '你点开的这一件') : L('Do this now', '现在做这一件')} · ${esc(PL(STAGES[t.g]))}${t.opt ? ` · ${L('can be left out', '可以不做')}` : ''}</p>
    <h3 id="plan-now" tabindex="-1">${esc(PL(t.t))}</h3>
    <p class="small mute">${t.per ? esc(PL(t.per)) : hoursTxt(t.h) + L(`, ${wk === 1 ? 'within a week' : `${wk} weeks`} at your pace`, `，按你的速度${wk === 1 ? '一周内' : `大约 ${wk} 周`}`)}${early ? L(`. Best from ${ym(from)}.`, `。${ym(from)}开始最合适。`) : ''}</p>
    ${!done && whyNow(t) ? `<p class="small why">${esc(whyNow(t))}</p>` : ''}
    <ol>${t.s.map((x) => `<li>${esc(PL(x))}</li>`).join('')}</ol>
    ${(t.r || []).length ? `<p class="small"><b>${L('Go to: ', '去这里：')}</b>${t.r.map(([en, zh, u]) => `<a href="${esc(Array.isArray(u) ? u[ZH() ? 1 : 0] : u)}" target="_blank" rel="noopener">${esc(L(en, zh))}</a>`).join(' · ')}</p>` : ''}
    ${done ? '' : taskVideo(t.id)}
    ${t.copy === 'log' ? `<div class="acts"><button type="button" class="btn sm" data-pl="logcols">${L('Copy the columns', '复制这几列')}</button></div><label class="f"><span>${L('Link to your sheet, so that you can open it from here (optional)', '记录表的链接，贴在这里以后一点就开（可以不填）')}</span><input type="url" data-pn="logUrl" value="${esc(p.n.logUrl || '')}" placeholder="https://"></label>` : ''}
    ${t.id === 'log1' && logLink() ? `<p class="small"><b>${logLink()}</b></p>` : ''}
    <p class="small"><b>${L('You end up with: ', '做出来的东西：')}</b>${esc(PL(t.o))}</p>
    ${(t.q || []).length ? `<div class="self"><p class="small"><b>${L('Can you answer this? Say it aloud before you look.', '自测：先自己说一遍，再点开看')}</b></p>${t.q.map((x) => `<details><summary>${esc(PL([x[0], x[1]]))}</summary><p>${esc(PL([x[2], x[3]]))}</p></details>`).join('')}</div>` : ''}
    ${t.own ? `<div class="self"><p class="small"><b>${L('Have you made a website or tool of your own? (it goes on the CV)', '你做过自己的网站或小工具吗？（会写进简历）')}</b></p><div class="qcs"><button type="button" class="qc${p.own ? ' on' : ''}" data-pl="own" aria-pressed="${!!p.own}">${p.own === 'site' ? L('Yes: this website', '有：就是这个网站') : L('Yes, with an AI coding assistant', '有，用 AI 写的代码')}</button></div>${p.own === 'other' ? `<label class="f"><span>${L('Its name and link (in English)', '名字和链接（英文）')}</span><input type="text" data-pn="ownName" value="${esc(p.n.ownName || '')}"></label>` : ''}</div>` : ''}
    ${t.c ? `<div class="self"><p class="small"><b>${esc(PL(t.c[1]))}</b></p><div class="qcs">${t.c[2].map(([v, en, zh]) => `<button type="button" class="qc${p.n[t.c[0]] === v ? ' on' : ''}" data-pl="pick" data-k="${t.c[0]}" data-v="${v}" aria-pressed="${p.n[t.c[0]] === v}">${esc(L(en, zh))}</button>`).join('')}</div></div>` : ''}
    ${nums ? `<div class="self"><p class="small"><b>${L('Numbers for the CV (optional)', '简历要用的数字（可以不填）')}</b></p><div class="qgrid">${nums}</div></div>` : ''}
    <div class="acts">${done ? `<button type="button" class="btn" data-pl="undo" data-id="${esc(t.id)}">${L('Not finished after all', '其实还没做完')}</button>` : `<button type="button" class="btn pri" data-pl="done" data-id="${esc(t.id)}">${L('Done, next one', '做完了，下一件')}</button><button type="button" class="btn" data-pl="skip" data-id="${esc(t.id)}">${L('Later', '先跳过')}</button>`}${ui.plan ? `<button type="button" class="btn" data-pl="back">${L('Back to today\'s', '回到现在这一件')}</button>` : ''}</div>
    ${next.length && !ui.plan ? `<p class="small mute">${L('After that: ', '接下来：')}${next.map((x) => esc(PL(x.t))).join(L('; ', '；'))}</p>` : ''}</div>`;
}
// The plan asks one short question after each task and adjusts: hours that turn out longer or shorter for this reader stretch or shrink
// the rest, the real pace of the last four weeks counts as much as the chosen one, and what was hard comes back after two weeks.
const FB = [['e', ['Too easy', '太简单']], ['o', ['Just right', '刚好']], ['h', ['Too hard', '太难']]];
const HELP = {xl: [['Excel for Data Analytics (Luke Barousse, free)', 'Luke Barousse 的免费 Excel 课'], yts('Luke Barousse Excel for Data Analytics')], sql: [['SQL for Data Analytics (Luke Barousse, free)', 'Luke Barousse 的免费 SQL 课'], 'https://www.lukebarousse.com/sql'], bi: [['Alex The Analyst: Tableau and Power BI', 'Alex The Analyst：Tableau 和 Power BI'], 'https://www.youtube.com/@AlexTheAnalyst'],
  py: [['Python for Data Analytics (Luke Barousse, free)', 'Luke Barousse 的免费 Python 课'], yts('Luke Barousse Python for Data Analytics')], frd: [['StatQuest: logistic regression', 'StatQuest：逻辑回归'], yts('StatQuest logistic regression')], ml: [['StatQuest: machine learning', 'StatQuest：机器学习'], yts('StatQuest machine learning')], st: [['StatQuest: statistics', 'StatQuest：统计基础'], yts('StatQuest statistics fundamentals')],
  kyc: [['KYC Lookup, short lessons', 'KYC Lookup 的短课'], 'https://www.youtube.com/KYCLookup'], pay: [['CNBC: how credit cards work', 'CNBC：信用卡这门生意怎么运作'], ytw('oue5A-7Hpx4')], rec: [['Bank reconciliation in Excel', '用视频讲 Excel 对账'], yts('bank reconciliation in Excel XLOOKUP')], trd: [['Trade life cycle, explained', '用视频讲交易流程'], yts('trade life cycle clearing settlement explained')], map: [['Swimlane diagrams in ten minutes', '十分钟学会泳道图'], yts('swimlane diagram draw.io tutorial')]};
const helpFor = (id) => HELP[Object.keys(HELP).find((k) => id.replace('uni:', '').startsWith(k))] || null;
const daysSince = (s) => (/^\d{4}-\d\d-\d\d$/.test(s || '') ? Math.floor((NOW - new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8))) / 864e5) : null);
function planFactor() { const f = Object.values(planState().fb || {}); return (4 + f.reduce((a, v) => a + ({e: 0.6, o: 1, h: 1.5}[v] || 1), 0)) / (4 + f.length); }
// hours a week in the last four weeks, once there is enough to go by
function realPace(list) {
  const p = planState(), xs = list.filter((t) => p.done[t.id]).map((t) => [daysSince(p.done[t.id]), t.h]).filter(([d]) => d != null), old = Math.max(0, ...xs.map(([d]) => d)), near = xs.filter(([d]) => d < 28);
  return near.length >= 3 && old >= 14 ? near.reduce((a, [, h]) => a + h, 0) / (Math.min(28, old + 1) / 7) : null;
}
function askBox(list) {
  const p = planState(), t = p.last && list.find((x) => x.id === p.last), out = [];
  p.fb = p.fb && typeof p.fb === 'object' ? p.fb : {}; p.rv = p.rv && typeof p.rv === 'object' ? p.rv : {};
  if (t && p.done[t.id] && !p.fb[t.id]) out.push(`<div class="askb"><p><b>${esc(L(`How was "${PL(t.t)}"?`, `刚才那件「${PL(t.t)}」怎么样？`))}</b> <span class="small mute">${L('The plan adjusts to it.', '计划会跟着调。')}</span></p><div class="qcs">${FB.map(([v, n]) => `<button type="button" class="qc" data-pl="fb" data-id="${esc(t.id)}" data-v="${v}">${esc(L(...n))}</button>`).join('')}</div></div>`);
  if (ui.help) { const h = helpFor(ui.help); out.push(`<div class="askb"><p>${h ? `${L('Try it explained another way: ', '没关系，换个讲法再看一遍：')}<a href="${esc(h[1])}" target="_blank" rel="noopener">${esc(L(...h[0]))}</a>. ` : ''}${L('I will ask you about it again in two weeks.', '两周后会再问你一次。')}</p></div>`); }
  // what was hard comes back once
  const r = list.find((x) => p.fb[x.id] === 'h' && p.done[x.id] && !p.rv[x.id] && daysSince(p.done[x.id]) >= 14 && (x.q || []).length);
  if (r) out.push(`<div class="askb"><p><b>${esc(L(`Two weeks ago "${PL(r.t)}" was hard. Can you answer this now?`, `两周前你说「${PL(r.t)}」难，现在答得出吗？`))}</b></p>${r.q.map((x) => `<details><summary>${esc(PL([x[0], x[1]]))}</summary><p>${esc(PL([x[2], x[3]]))}</p></details>`).join('')}<div class="qcs"><button type="button" class="qc" data-pl="rv" data-id="${esc(r.id)}" data-v="1">${L('Yes', '会了')}</button><button type="button" class="qc" data-pl="rv" data-id="${esc(r.id)}" data-v="0">${L('Not yet, do it again', '还不行，再做一次')}</button></div></div>`);
  // nothing finished for three weeks: ask why, and change something
  const last = Math.min(...Object.values(p.done).map(daysSince).filter((d) => d != null));
  if (Number.isFinite(last) && last >= 21 && (daysSince(p.nudge) == null || daysSince(p.nudge) >= 14)) out.push(`<div class="askb"><p><b>${L(`Nothing finished for ${last} days. What is in the way?`, `${last} 天没动了，是哪种情况？`)}</b></p><div class="qcs"><button type="button" class="qc" data-pl="nudge" data-v="busy">${L('Too busy', '太忙')}</button><button type="button" class="qc" data-pl="nudge" data-v="hard">${L('This one is too hard', '这件太难')}</button><button type="button" class="qc" data-pl="nudge" data-v="dull">${L('This one is boring', '这件没意思')}</button></div></div>`);
  return out.join('');
}
// why this task now: the share of today's adverts that ask for it
function whyNow(t) {
  const b = blockOf(t.id), kind = planKind(), s = needS(kind);
  if (!b || kind === 'gen' || !s) return '';
  if (!b.need) return b.why ? L(...b.why) : '';
  const [k, v] = needPct(kind, b.need);
  const day = LEARN && LEARN.need && LEARN.need[kind] ? ['today\'s', '今天'] : ['December 2026\'s', '2026 年 12 月'];
  return v >= 5 ? L(`Why now: ${Math.round(v)}% of ${day[0]} ${trackFor().en} adverts for starters mention ${skName(k)}.`, `为什么现在学：${day[1]}「${trackFor().zh}」的新手职位里，${Math.round(v)}% 提到「${skName(k)}」。`) : L('Why now: the next steps build on it.', '为什么现在学：后面几件要用到。');
}
// names of the skills, in the same words as lib/skills.mjs
const SKN = {trading: ['trading and markets', '交易和市场'], risk: ['risk management', '风险管理'], python: ['Python', 'Python'], comp: ['compliance and regulation', '合规和监管'], recon: ['settlement and reconciliation', '结算和对账'], analysis: ['data analysis', '数据分析'], crypto: ['crypto and blockchain', '加密货币和区块链'], pay: ['payments', '支付'], sql: ['SQL', 'SQL'], ml: ['machine learning', '机器学习'], aml: ['anti-money laundering', '反洗钱'], treasury: ['treasury', '资金管理'],
  stats: ['statistics', '统计'], finmodel: ['financial analysis', '财务分析'], excel: ['Excel', 'Excel'], llm: ['generative AI', '大模型和生成式 AI'], process: ['process improvement', '流程改进'], fraud: ['fraud', '反欺诈'], kyc: ['customer checks (KYC)', 'KYC（客户审查）'], forecast: ['forecasting', '预测'], req: ['requirements analysis', '需求分析'], pm: ['project management', '项目管理'], dash: ['dashboards and reports', '做报表和看板'], prod: ['product management', '产品管理'],
  uat: ['user acceptance testing', '用户验收测试'], ux: ['user experience', '用户体验'], agile: ['agile', '敏捷'], rpa: ['automation', '自动化和低代码'], change: ['change management', '变革管理'], dgov: ['data quality', '数据治理和质量'], etl: ['data pipelines', '数据管道'], cloud: ['cloud', '云'], dw: ['data warehouses', '数据仓库'], abtest: ['A/B testing', 'A/B 测试'], algo: ['algorithms', '算法'], bitools: ['BI tools', '报表工具'], powerbi: ['Power BI', 'Power BI'], tableau: ['Tableau', 'Tableau'], dataviz: ['data visualisation', '数据可视化'],
  dl: ['deep learning', '深度学习'], api: ['APIs', '接口（API）'], git: ['Git', 'Git'], nlp: ['language processing', '自然语言处理'], recsys: ['recommendation systems', '推荐系统'], cv: ['computer vision', '计算机视觉'], linux: ['Linux', 'Linux'], swdev: ['software development', '软件开发'], cysec: ['cybersecurity', '网络安全'], pentest: ['penetration testing', '渗透测试'], itsup: ['IT support and networks', 'IT 支持和网络'], grc: ['security governance', '安全治理和审计'], netsec: ['network security', '网络安全设备'], siem: ['security monitoring', '安全监控'], ir: ['incident response', '应急响应'], stake: ['working with other teams', '和各部门沟通']};
const skName = (k) => (SKN[k] ? L(...SKN[k]) : k);
function needBox() {
  const kind = planKind(), d = needS(kind);
  if (kind === 'gen' || !d) return '';
  const top = Object.entries(d.s).filter(([k]) => SKN[k]).sort((a, b) => b[1] - a[1]).slice(0, 12), ids = new Set(planTasks().flatMap((t) => (blockOf(t.id) || {}).need || [])), mx = top.length ? top[0][1] : 1, live = LEARN && LEARN.need && LEARN.need[kind];
  return `<details class="small" id="needbox" ${ui.need ? 'open' : ''}><summary>${L(`What employers ask for right now: ${top.slice(0, 3).map(([k, v]) => `${skName(k)} ${Math.round(v)}%`).join(', ')}`, `公司现在要什么：${top.slice(0, 3).map(([k, v]) => `${skName(k)} ${Math.round(v)}%`).join('、')}`)}</summary>
    <p>${L(`From ${d.n} adverts for starters in this track (at most two years of experience), on the government job portal and on company sites${live ? `, ${LEARN.date}` : ''}. The order of your tasks follows it and is worked out again every day.`, `来自这个方向 ${d.n} 份新手职位的广告（最多要两年经验），政府招聘网和公司官网都算${live ? `，${LEARN.date}` : ''}。下面任务的先后就按它排，每天重新算。`)}</p>
    <div class="needs">${top.map(([k, v]) => `<div class="nd"><span>${esc(skName(k))}${ids.has(k) ? ` <span class="mute">${L('in the plan', '计划里有')}</span>` : ''}</span><span class="nb"><i style="width:${Math.max(3, Math.round(v / mx * 100))}%"></i></span><span class="nv">${Math.round(v)}%</span></div>`).join('')}</div></details>`;
}
function planPaceTxt(list) {
  const p = planState(), real = realPace(list), pace = real ? (planPace() + real) / 2 : planPace(), fac = planFactor(), left = list.filter((t) => !p.done[t.id] && !(t.at && t.at[0] !== 'work')), sum = (xs) => xs.reduce((a, t) => a + t.h, 0) * fac, weeks = (h) => h / pace * 7 * 864e5;
  const n = list.filter((t) => p.done[t.id]).length, t0 = targetIntake().d, W = windowFor(t0).open, ws = Math.max(+NOW, +workStart());
  const end = new Date(Math.max(+NOW + weeks(sum(left)), ws + weeks(sum(left.filter((t) => t.at))))), gap = Math.round((W - end) / (30.4 * 864e5));
  const head = L(`${n} of ${list.length} done. `, `做完 ${n} / ${list.length} 件。`);
  if (!left.length) return head + L('Only the application and internship steps are left; they open when their time comes.', '只剩申请和实习的步骤，到时间会自动出现。');
  const say = PACE.find((x) => +x[0] === planPace()) || PACE[1];
  return head + (real ? L(`You have done about ${real.toFixed(1)} hours a week lately, so the learning part is done by ${ym(end)}, `, `你最近每周大约做 ${real.toFixed(1)} 小时，照这样学习部分到 ${ym(end)} 做完，`) : L(`At ${say[1]} a week the learning part is done by ${ym(end)}, `, `每周 ${say[2]}，学习部分到 ${ym(end)} 做完，`))
    + (gap >= 1 ? L(`${gap} month${gap === 1 ? '' : 's'} before applications open for ${ym(t0)}.`, `比 ${ym(t0)} 入学的申请开放早 ${gap} 个月。`) : gap > -2 ? L(`about when applications open for ${ym(t0)}.`, `正好赶上 ${ym(t0)} 入学的申请开放。`)
      : L(`${-gap} months after applications open for ${ym(t0)}. Leave out the ones marked "can be left out" or give it more time.`, `比 ${ym(t0)} 入学的申请开放晚 ${-gap} 个月。标了"可以不做"的先跳过，或者每周多留点时间。`));
}
function secPlan() {
  const list = planTasks(), p = planState(), open = planOpen(list), cur = (ui.plan && list.find((t) => t.id === ui.plan)) || open[0];
  if (ui.plan && !list.some((t) => t.id === ui.plan)) ui.plan = '';
  const n = list.filter((t) => p.done[t.id]).length, groups = Object.keys(STAGES).map((g) => [g, list.filter((t) => t.g === g)]).filter(([, xs]) => xs.length);
  const all = groups.map(([g, xs]) => `<h4>${esc(PL(STAGES[g]))} <span class="small mute">${xs.filter((t) => p.done[t.id]).length}/${xs.length}</span></h4><ul class="pll">${xs.map((t) => { const f = taskFrom(t); return `<li class="${p.done[t.id] ? 'dn' : ''}"><button type="button" class="ck" data-pl="tick" data-id="${esc(t.id)}" aria-pressed="${!!p.done[t.id]}" aria-label="${esc(L('Done: ', '做完：') + PL(t.t))}">${p.done[t.id] ? '✓' : ''}</button><button type="button" class="lnk" data-pl="open" data-id="${esc(t.id)}">${esc(PL(t.t))}</button> <span class="small mute">${hoursTxt(t.h)}${t.opt ? L(', can be left out', '，可以不做') : ''}${!p.done[t.id] && f && f > NOW ? L(`, from ${ym(f)}`, `，${ym(f)}起`) : ''}${p.done[t.id] ? L(`, ${p.done[t.id]}`, `，${p.done[t.id]}`) : ''}</span></li>`; }).join('')}</ul>`).join('');
  return `<h2 class="th2">${L('Your plan: one thing at a time', '准备计划：一次只做一件')}</h2>
    ${ui.restore ? `<div class="hint warn restore"><p>${esc(L(`This link carries saved progress: ${ui.restore.n} tasks done${ui.restore.at ? `, saved on ${ui.restore.at}` : ''}. Use it here? It replaces what this device has.`, `这个链接里有存好的进度：做完 ${ui.restore.n} 件${ui.restore.at ? `，${ui.restore.at} 存的` : ''}。要用在这台设备上吗？会替换这里原来的。`))}</p><div class="acts"><button type="button" class="btn sm pri" data-pl="restore">${L('Use it', '用它')}</button><button type="button" class="btn sm" data-pl="norestore">${L('Keep what is here', '不用')}</button></div></div>` : ''}
    <div class="pbar"><i style="width:${Math.round(n / list.length * 100)}%"></i></div><p class="small" id="planpace">${esc(planPaceTxt(list))}</p>${logLink() ? `<p class="small" id="loglink"><b>${logLink()}</b> <span class="mute">${L('one line a week, ten minutes', '每周一行，十分钟')}</span></p>` : ''}
    <div class="qg"><p class="ql">${L('Time you have for this each week', '每周能拿出多少时间')}</p><div class="qcs">${PACE.map(([v, en, zh]) => `<button type="button" class="qc${planPace() === +v ? ' on' : ''}" data-pl="pace" data-v="${v}" aria-pressed="${planPace() === +v}">${esc(L(en, zh))}</button>`).join('')}</div></div>
    ${needBox()}${ui.plan ? '' : askBox(list)}
    ${cur ? taskCard(cur, list) : `<div class="now"><h3 id="plan-now" tabindex="-1">${n === list.length ? L('Everything is done.', '全部做完了。') : L('Nothing to do right now. The next step opens when its time comes.', '现在没有要做的，下一步到时间会自动出现。')}</h3></div>`}
    <details class="small" id="planall" ${ui.planAll ? 'open' : ''}><summary>${L(`See all ${list.length}`, `看全部 ${list.length} 件`)}</summary>${all}</details>
    <p class="small mute">${L('Finished tasks also update your CV and statements below. Progress is kept in this browser only: ', '做完的会自动更新下面的简历和个人陈述。进度只存在这个浏览器里：')}<button type="button" class="lnk" data-pl="link">${L('copy a link with your progress', '复制带进度的链接')}</button>${L(' to open it on your phone or keep it safe. It contains what you typed, so send it only to yourself.', '，可以在手机上打开，也当备份。链接里有你填的内容，只发给自己。')}</p>`;
}
function planRender(focus) {
  $('s-plan').innerHTML = secPlan(); $('b-tcv').innerHTML = targetBox();
  if (focus) { const h = $('plan-now'); if (h) { h.focus({preventScroll: true}); const r = h.getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * 0.6) window.scrollTo({top: window.scrollY + r.top - 110}); } }
}

// ---- progress in a link (to move to another device, and as a backup) ----
const b64u = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
const BACK_P = ['plan', 'job', 'wstart', 'wyears', 'intake', 'major', 'school', 'score', 'scale', 'engmed', 'ielts', 'gmat', 'ownTest', 'rtw', 'langs', 'skills', 'courses', 'courseSel'];
const planLink = () => `${location.origin}${location.pathname}?p=${encodeURIComponent(PR.id)}#b=${b64u(JSON.stringify({v: 1, at: dayTxt(NOW), a: A, t: TICKS, p: Object.fromEntries(BACK_P.filter((k) => P[k] != null).map((k) => [k, P[k]]))}))}`;
const dayTxt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function planReadLink() {
  const m = /^#b=([\w-]+)$/.exec(location.hash);
  if (!m) return;
  try { const o = JSON.parse(unb64u(m[1])); if (o && o.v === 1 && o.a && typeof o.a === 'object') ui.restore = {o, at: /^\d{4}-\d\d-\d\d$/.test(o.at) ? o.at : '', n: Object.keys((o.a.plan && o.a.plan.done) || {}).length}; } catch (e) { /* not a progress link */ }
  history.replaceState(null, '', location.pathname + location.search);
}
async function planClick(b) {
  const k = b.dataset.pl, id = b.dataset.id, p = planState();
  const copy = async (txt) => { try { await navigator.clipboard.writeText(txt); b.textContent = L('Copied', '已复制'); } catch (e) { window.prompt(L('Copy this:', '复制这段：'), txt); } };
  if (k === 'logcols') return copy(LOGCOLS());
  if (k === 'cv') return copy(targetText());
  if (k === 'link') return copy(planLink());
  if (k === 'pace') { p.h = +b.dataset.v; saveA(); planRender(); const again = document.querySelector(`[data-pl="pace"][data-v="${b.dataset.v}"]`); if (again) again.focus({preventScroll: true}); return; }
  if (k === 'fb') { p.fb = p.fb || {}; p.fb[id] = b.dataset.v; ui.help = b.dataset.v === 'h' ? id : ''; saveA(); planRender(); return; }
  if (k === 'rv') { p.rv = p.rv || {}; if (b.dataset.v === '1') p.rv[id] = dayTxt(new Date()); else { delete p.done[id]; delete (p.fb || {})[id]; ui.plan = id; planSync(); } saveA(); planRender(b.dataset.v !== '1'); if (b.dataset.v !== '1') planAfter(); return; }
  if (k === 'nudge') {
    const list = planTasks(), cur = planOpen(list)[0]; p.nudge = dayTxt(new Date());
    if (b.dataset.v === 'busy') p.h = 1.5;
    if (b.dataset.v === 'hard' && cur) { ui.help = cur.id; p.skip = [...p.skip.filter((x) => x !== cur.id), cur.id]; }
    if (b.dataset.v === 'dull' && cur) { p.skip = [...p.skip.filter((x) => x !== cur.id), cur.id]; const next = planOpen(list).find((t) => (t.g === 'track' || t.g === 'real') && t.id !== cur.id); if (next) ui.plan = next.id; }
    saveA(); planRender(true); return;
  }
  if (k === 'pick') { const key = b.dataset.k, v = b.dataset.v; p.n[key] = p.n[key] === v ? '' : v; planSync(); planRender(); planAfter(); const again = document.querySelector(`[data-pl="pick"][data-v="${v}"]`); if (again) again.focus({preventScroll: true}); return; }
  if (k === 'own') { p.own = p.own ? '' : 'other'; saveA(); planRender(); return; }
  if (k === 'restore') { const o = ui.restore.o; A = o.a; TICKS = o.t && typeof o.t === 'object' ? o.t : {}; saveA(); save(TKEY, TICKS); save(PKEY, {...load(PKEY, {}), ...(o.p || {})}); location.reload(); return; }
  if (k === 'norestore') { ui.restore = null; planRender(); return; }
  if (k === 'open') { ui.plan = id; planRender(true); return; }
  if (k === 'back') { ui.plan = ''; planRender(true); return; }
  if (k === 'skip') { p.skip = [...p.skip.filter((x) => x !== id), id]; ui.plan = ''; saveA(); planRender(true); return; }
  if (k === 'tick') {
    const y = window.scrollY, top = b.getBoundingClientRect().top;
    if (p.done[id]) delete p.done[id]; else { p.done[id] = dayTxt(new Date()); p.skip = p.skip.filter((x) => x !== id); }
    ui.plan = ''; ui.planAll = true; planSync(); planRender(); planAfter();
    const again = [...document.querySelectorAll('.pll .ck')].find((x) => x.dataset.id === id);   // the list stays where it was
    if (again) { again.focus({preventScroll: true}); window.scrollTo({top: y + again.getBoundingClientRect().top - top, behavior: 'instant'}); }
    return;
  }
  if (k === 'done') { p.last = id; ui.help = ''; p.done[id] = dayTxt(new Date()); p.skip = p.skip.filter((x) => x !== id); }
  if (k === 'undo') delete p.done[id];
  ui.plan = ''; planSync(); planRender(true); planAfter();
}
function planAfter() { $('qchips').innerHTML = qChips(); feedRender(); ['gap', 'cv', 'ps', 'ref', 'iv'].forEach(rerender); }   // the parts of the page that follow the answers

// ---------- internships while you study: which kind, when, what they ask for ----------
// written from adverts and career pages read in December 2026 (Changi Airport Group, SATS, SGX, Shopee, Apple, ByteDance)
const INTERN = {
  dt: [
    {rank: ['First choice', '最该投'], en: 'Digital operations and process improvement', zh: '运营数字化、流程改进', q: ['Operations Digitalisation Intern', 'Process Improvement Intern', 'Operational Excellence Intern'],
      ask: ['process maps, pivot tables, talking to frontline staff, and one tool such as SQL, Power BI, Tableau or Power Automate', '会画流程图、会用透视表、能和一线员工聊，再会一样工具（SQL、Power BI、Tableau、Power Automate 都行）'], you: ['You have done the frontline job yourself. You know why staff avoid a new system.', '你自己干过一线，知道员工为什么不愿意用新系统。']},
    {rank: ['Apply too', '同时投'], en: 'Business or operations analyst', zh: '业务分析、运营分析', q: ['Business Analyst Intern', 'Operations Analyst Intern'],
      ask: ['SQL and Excel, often Tableau, process mapping, six months full-time', 'SQL、Excel，常要 Tableau，会梳理流程，全职六个月'], you: ['Your data dashboard (in the plan) shows that you can go from a question to an answer.', '计划里的数据看板做完就能证明：给你一个问题，你能查出答案。']},
    {rank: ['Backup', '备选'], en: 'Operations and compliance in payments or banking', zh: '支付公司、银行的运营和合规', q: ['Payment Operations Intern', 'KYC Intern'],
      ask: ['careful document checks, SQL, an eye for processes that can be simplified', '核对资料仔细、会 SQL、能看出哪里可以简化'], you: (av, biz) => (av && biz ? ['A business degree plus daily document checks.', '商科金融的底子，加上天天核对证件的经验。'] : av ? ['Daily document checks under time pressure.', '每天在时间压力下核对证件。'] : biz ? ['A business degree, and you work carefully by the rules.', '商科的底子，做事仔细、按规定来。'] : ['You work carefully and by the rules.', '做事仔细、按规定来。'])}],
  fta: [
    {rank: ['First choice', '最该投'], en: 'Customer checks (KYC), anti-money laundering and payment operations', zh: '客户审查（KYC）、反洗钱、支付运营', q: ['KYC Intern', 'AML Intern', 'Payment Operations Intern'], ask: ['careful document checks, Excel, often SQL; some want automation tools', '核对资料仔细、会 Excel，常要 SQL；有的还要会自动化工具'], you: (av) => (av ? ['You checked identity documents under time pressure every day.', '你每天在时间压力下核对证件。'] : ['You work carefully, and your fraud project shows you know what to look for.', '你做事仔细，反欺诈项目也说明你知道该看什么。'])},
    {rank: ['Apply too', '同时投'], en: 'Risk and fraud analytics', zh: '风险、反欺诈分析', q: ['Fraud Analyst Intern', 'Risk Analyst Intern'], ask: ['SQL and Python, and a clear view of the cost of each mistake', 'SQL 和 Python 都要，能说清每种错误的代价'], you: ['Your fraud project is exactly this work.', '你的反欺诈项目做的就是这件事。']},
    {rank: ['Backup', '备选'], en: 'Operations, data or business analysis in a bank', zh: '银行的运营、数据、业务分析', q: ['Operations Intern bank', 'Digital Banking Intern', 'Business Analyst Intern bank'], ask: ['Excel, SQL, writing requirements, talking to several teams', 'Excel、SQL、会写需求、能和几个部门沟通'], you: (av, biz) => (biz ? ['A business degree and real service experience.', '商科金融的底子，加上真实的服务经验。'] : ['Real service experience: you know what customers struggle with.', '真实的服务经验：知道客户卡在哪里。'])}],
  dsa: [
    {rank: ['First choice', '最该投'], en: 'Data analyst', zh: '数据分析', q: ['Data Analyst Intern', 'Business Intelligence Intern'], ask: ['SQL first, then Python and a chart tool', '先看 SQL，再看 Python 和做图工具'], you: ['You bring a question you know from work, not only tools.', '你带着工作里的真问题来，不只是会工具。']},
    {rank: ['Apply too', '同时投'], en: 'Operations analytics in an industry you know', zh: '你熟悉的行业里的运营分析', q: ['Operations Analytics Intern', 'Supply Chain Analytics Intern'], ask: ['Excel, SQL, dashboards, knowing how the operation runs', 'Excel、SQL、看板，懂现场怎么运作'], you: ['Few analysts have worked at the front line.', '做分析的人里，干过一线的很少。']},
    {rank: ['Backup', '备选'], en: 'Data science', zh: '数据科学', q: ['Data Science Intern'], ask: ['Python, statistics, a tested model you can explain', 'Python、统计、一个测过又讲得清的模型'], you: ['Your prediction project, with its mistakes explained.', '你的预测项目，连它错在哪都讲得清。']}],
  ai: [
    {rank: ['First choice', '最该投'], en: 'AI or machine learning engineering', zh: 'AI、机器学习工程', q: ['AI Engineer Intern', 'Machine Learning Intern'], ask: ['solid Python, Git, a project on GitHub that they can run', '扎实的 Python、Git、GitHub 上能运行的项目'], you: ['A public project, tested, with the mistakes written up.', '一个公开、测过、写清楚错误的项目。']},
    {rank: ['Apply too', '同时投'], en: 'Data science', zh: '数据科学', q: ['Data Science Intern'], ask: ['Python, SQL, statistics', 'Python、SQL、统计'], you: ['You know the problem behind the data.', '你懂数据背后的问题。']},
    {rank: ['Backup', '备选'], en: 'AI products and automation (less coding)', zh: 'AI 产品、自动化（写代码少一些）', q: ['AI Product Intern', 'Automation Intern'], ask: ['testing AI answers, writing requirements, one automation tool', '会测试 AI 的回答、会写需求、会一个自动化工具'], you: ['You know what a wrong answer costs in front of a {F1}.', '你知道当着{F1}的面答错的代价。']}],
  cyb: [
    {rank: ['First choice', '最该投'], en: 'Security operations (watching alerts and logs)', zh: '安全运营（看警报和日志）', q: ['SOC Analyst Intern', 'Cybersecurity Intern'], ask: ['reading logs, Linux, networks, clear reports, sometimes shifts', '会看日志、Linux、网络，报告写得清楚，有时要轮班'], you: (av) => (av ? ['You are used to shifts, procedures and handing over cleanly.', '你习惯轮班、按流程做事、交接清楚。'] : ['You are used to working by procedure and handing over cleanly.', '你习惯按流程做事、交接清楚。'])},
    {rank: ['Apply too', '同时投'], en: 'Technology risk and IT audit', zh: '技术风险、IT 审计', q: ['Technology Risk Intern', 'IT Audit Intern'], ask: ['knowing controls, careful writing, Excel', '懂控制措施、写东西仔细、Excel'], you: ['You worked by strict rules and know why they exist.', '你按严格的规定工作过，也知道为什么要有这些规定。']},
    {rank: ['Backup', '备选'], en: 'Security compliance and access management', zh: '安全合规、权限管理', q: ['Information Security Intern', 'IT Compliance Intern'], ask: ['policies, records, checking who may see what', '制度、记录、检查谁能看什么'], you: ['Checking who may pass was your daily work.', '查谁能通过，就是你每天的工作。']}],
};
// the first two application windows after the start of the course
// [from month, to month, runs from, to]; banks, exchanges and payment firms post later than the airport and keep going into spring
const WIN = {fta: [[8, 11, 1, 6], [10, 3, 5, 12]], '*': [[8, 9, 1, 6], [2, 3, 7, 12]]};
function internWindows(d) {
  const out = [], rules = WIN[planKind()] || WIN['*'];
  for (let y = d.getFullYear() - 1; y <= d.getFullYear() + 2; y++) for (const [a, b, r1, r2] of rules) {
    const y2 = b < a ? y + 1 : y, end = new Date(y2, b, 0), run = r1 > b || b < a ? (b < a ? y2 : y) : y + 1;
    if (end >= addM(d, 1)) out.push({from: D(y, a) < d ? d : D(y, a), to: D(y2, b), run: [D(run, r1), D(run, r2)]});
  }
  return out.sort((x, y) => x.from - y.from || x.run[0] - y.run[0]).slice(0, 2);
}
function internGuide() {
  const kind = planKind(), d = targetIntake().d, ws = internWindows(d), av = isAv(), a = (u, tx) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(tx)}</a>`;
  const span = (x, y) => (x.getFullYear() !== y.getFullYear() ? (ZH() ? `${x.getFullYear()}年${x.getMonth() + 1}月–${y.getFullYear()}年${y.getMonth() + 1}月` : `${MON[x.getMonth() + 1]} ${x.getFullYear()}–${MON[y.getMonth() + 1]} ${y.getFullYear()}`) : ZH() ? `${x.getFullYear()}年${x.getMonth() + 1}–${y.getMonth() + 1}月` : `${MON[x.getMonth() + 1]}–${MON[y.getMonth() + 1]} ${x.getFullYear()}`);
  const when = [[ym(addM(d, -2)), L('CV finished, 25 companies listed, passes checked', '简历定稿，列好 25 家公司，问清楚准证')], [span(ws[0].from, ws[0].to), L(`Apply for internships that run ${span(...ws[0].run)}. This is the main one: the first weeks of term.`, `投 ${span(...ws[0].run)} 的实习。这是主攻的一批，就在开学头几周。`)],
    [span(ws[1].from, ws[1].to), L(`Second chance: internships that run ${span(...ws[1].run)}.`, `第二次机会：投 ${span(...ws[1].run)} 的实习。`)], [L('Month 4 of the internship', '实习第 4 个月'), L('Ask directly whether they can take you on and sponsor a pass.', '直接问：能不能转正、能不能办准证。')]];
  const kinds = (INTERN[kind] || []).map((x) => `<div class="fr2"><p><span class="tag ${x.rank[0] === 'First choice' ? 't-main' : x.rank[0] === 'Apply too' ? 't-ok' : 't-mute'}">${esc(L(x.rank[0], x.rank[1]))}</span> <b>${esc(L(x.en, x.zh))}</b></p>
    <p class="small"><b>${L('They ask for: ', '他们要：')}</b>${esc(PL(x.ask))}</p><p class="small"><b>${L('Why you: ', '为什么是你：')}</b>${esc(PL(typeof x.you === 'function' ? x.you(av, majorKind() === 'biz') : x.you))}</p>
    <div class="find">${x.q.map((q) => `<div class="fr"><b>${esc(q)}</b>${linkRow(siteLinks(q))}</div>`).join('')}</div></div>`).join('');
  const home = av && ['dt', 'dsa', 'ai', 'gen'].includes(kind) ? `<p class="hint ok"><b>${L('Your home ground: the airport.', '你的主场：机场。')}</b> ${L(`Changi Airport Group takes interns for airport operations and technology (digital operations, robotics, automation); its January to June internships open in August and September, July to December in February and March. SATS, the ground handler at Changi, has advertised an operations intern who talks to staff, maps the process and builds the digital version. Neither page says whether foreigners can apply, so ask first.`, `樟宜机场集团招"运营和技术"类实习生（运营数字化、机器人、自动化）；1–6 月的实习 8、9 月投，7–12 月的 2、3 月投。樟宜的地勤公司 SATS 招过一种运营实习生：和员工聊、画流程、做出数字版。两家的页面都没写外国人能不能投，先问清楚。`)} ${a('https://www.changiairport.com/en/careers/students-and-graduates/internships.html', L('Changi internships', '樟宜机场实习'))} · ${a('https://careers.sats.com.sg/', L('SATS careers', 'SATS 招聘'))} · ${a('https://careers.singaporeair.com/', L('Singapore Airlines careers', '新航招聘'))}</p>` : '';
  return `<h3 id="interns">${L('Internships while you study', '在校期间找哪种实习')}</h3>${home}${kinds ? `<div class="kinds">${kinds}</div>` : ''}${adsBox()}${gradBox()}
    <p><b>${L('When', '什么时候投')}</b></p><ol class="tl">${when.map(([t, x]) => `<li><span class="when">${esc(t)}</span>${esc(x)}</li>`).join('')}</ol>
    <p class="small mute">${isMitb() ? L('The MITB internship lasts about six months and is for full-time students. Ask the programme office in your first week from which term you may start one full-time.', 'MITB 的实习大约六个月，只给全日制学生。开学第一周就问项目办公室：最早从哪个学期可以开始全职实习。') : L('Ask the programme office in your first week from which term you may start a full-time internship.', '开学第一周就问项目办公室：最早从哪个学期可以开始全职实习。')}</p>
    <p><b>${L('Two offers? Take the one with more "yes" answers', '有两个录用怎么选：看哪个"是"更多')}</b></p><ul><li>${L('Will you touch data, a system or a process, not only filing and typing?', '能不能碰到数据、系统或流程，而不是只整理文件、录入？')}</li><li>${L('Has the team kept interns before?', '这个组以前留过实习生吗？')}</li><li>${L('Has the company obtained Employment Passes for foreigners?', '公司给外国人办过 EP 吗？')}</li><li>${L('Is it full-time and long enough (about six months)?', '是不是全职、够长（大约六个月）？')}</li></ul>
    <p class="small">${L('Leave out: pure admin, sales, handing out flyers, and anything that asks you to pay.', '不要投：纯行政、销售、发传单，以及任何要你先交钱的。')}</p>`;
}
