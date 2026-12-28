// ---------- things to watch and follow, a new one every Monday (not homework) ----------
// ty: yt YouTube, x X, pod podcast, read articles, src first-hand sources. k: tracks it suits ('*' = all). g: what a channel is good for.
// s: start here, one per group. f: the one to see first. The addresses came up in searches in December 2026 together with what each channel
// says about the person behind it; where the exact address did not come up, the link opens a search instead.
const yts = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const ytw = (id) => 'https://www.youtube.com/watch?v=' + id;
const FG = {money: ['Money and companies', '看懂钱和公司'], mkt: ['Markets, settlement and risk', '交易、结算、风险'], pay: ['Payments and fintech', '支付和金融科技'], aml: ['Customer checks, money laundering and scams', '查客户、反洗钱、骗局'], tool: ['Excel, SQL, Python', 'Excel、SQL、Python'], job: ['CV, interviews and Singapore', '简历、面试、新加坡']};
const FEED = [
  // money and companies
  {id: 'lin', ty: 'yt', g: 'money', s: 1, zh: 1, k: 'fta dt dsa gen', t: ['小Lin说', '小Lin说'], u: 'https://www.youtube.com/@xiao_lin_shuo', w: ['Peking University, Columbia, then JPMorgan: finance in plain words.', '北大、哥大毕业，做过摩根大通，用大白话讲金融。'], f: [['her episode on money laundering', '讲"洗钱"的那一期'], 'https://www.youtube.com/@xiao_lin_shuo/search?query=' + encodeURIComponent('洗钱')]},
  {id: 'mba', ty: 'yt', g: 'money', k: 'fta dt gen', t: ['Modern MBA', 'Modern MBA'], u: 'https://www.youtube.com/@ModernMBA', w: ['Takes one company at a time apart with its own figures: how it earns, how it loses.', '用公司自己的财务数字讲生意：怎么赚钱、怎么亏。']},
  {id: 'bagel', ty: 'yt', g: 'money', k: 'fta gen', t: ['The Plain Bagel', 'The Plain Bagel'], u: 'https://www.youtube.com/@ThePlainBagel', w: ['An analyst with a CFA explains the basics of investing, without hype.', '有 CFA 证书的分析师，把投资基础讲清楚，不吹牛。']},
  {id: 'macro', ty: 'yt', g: 'money', k: 'fta gen', t: ['Money & Macro', 'Money & Macro'], u: yts('Money & Macro Joeri Schasfoort'), w: ['An economist with a doctorate on banks, money and whole countries.', '经济学博士讲银行、货币和各国经济。']},
  // markets, settlement and risk
  {id: 'dtcc', ty: 'yt', g: 'mkt', s: 1, k: 'fta', t: ['The DTCC', 'The DTCC（美国股票清算所）'], u: 'https://www.youtube.com/c/TheDTCC1973', w: ['First-hand: the clearing house itself on what happens after you buy a share.', '一手资料：清算所自己讲，买了股票之后发生什么。'], f: [['how a trade is settled', '一笔交易怎么交收'], ytw('1Jjr-rewijY')]},
  {id: 'boyle', ty: 'yt', g: 'mkt', k: 'fta gen', t: ['Patrick Boyle', 'Patrick Boyle'], u: 'https://www.youtube.com/@PBoyle', w: ['Ran a hedge fund, teaches at a university. What is happening in markets, and who got caught.', '管过对冲基金，也在大学教书。讲市场里正在发生的事、谁又出事了。']},
  {id: 'meitou', ty: 'yt', g: 'mkt', zh: 1, k: 'fta', t: ['美投讲美股', '美投讲美股'], u: 'https://www.youtube.com/@MeiTouJun', w: ['Nine full-time analysts take US companies apart. Learn how they analyse; don\'t copy the trades.', '九个全职分析师拆美股公司。学他们怎么分析，别跟着买。'], f: [['the beginners\' series', '新手入门系列'], 'https://www.youtube.com/playlist?list=PLdx_la-W4WdA0tPs9Fi6KkXDx46JXxsE4']},
  {id: 'bianco', ty: 'yt', g: 'mkt', k: 'fta dsa', t: ['Dimitri Bianco', 'Dimitri Bianco'], u: 'https://www.youtube.com/c/dimitribianco', w: ['Years in risk models: what the job is and how people get into it.', '做风险模型多年，讲这一行每天做什么、怎么进去。'], f: [['what a model check looks at', '检查一个模型，到底查什么'], ytw('QvxJL9lfhPw')]},
  // payments and fintech
  {id: 'mit', ty: 'yt', g: 'pay', s: 1, k: 'fta', t: ['MIT: FinTech, the whole course', '麻省理工：金融科技完整课程'], u: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP61Q_RVDn6srWbLV_zFnd9n0', w: ['Free. The teacher, Gary Gensler, later ran the US markets regulator. From 2020; the basics still hold.', '免费。老师 Gary Gensler 后来当了美国证监会主席。2020 年的课，基础没过时。'], f: [['class 6, payments', '第 6 课：支付'], ytw('4FGNLl9Btfw')]},
  {id: 'cnbc', ty: 'yt', g: 'pay', k: 'fta gen', t: ['CNBC: how credit cards work', 'CNBC：信用卡这门生意怎么运作'], u: ytw('oue5A-7Hpx4'), w: ['Visa, Amex and the rest in one film. American, but the mechanism is the same.', '一部片讲完 Visa、运通这些公司。讲的是美国，道理一样。']},
  {id: 'ft', ty: 'yt', g: 'pay', k: 'fta', t: ['Fintech Takes', 'Fintech Takes'], u: 'https://www.youtube.com/channel/UCJgfH47QEwbQmkQlz1V9rQA/videos', w: ['Alex Johnson takes the week\'s fintech news apart with guests. Also a podcast, good for the commute.', 'Alex Johnson 和嘉宾拆解金融科技新闻。也有播客，适合通勤听。']},
  {id: 'ff', ty: 'yt', g: 'pay', k: 'fta', t: ['FinTech Futures', 'FinTech Futures'], u: 'https://www.youtube.com/@FinTechFutures', w: ['A trade paper that interviews the people who build banks and payment systems.', '行业媒体，采访做银行系统和支付的人。']},
  {id: 'sv101', ty: 'yt', g: 'pay', zh: 1, k: '*', t: ['硅谷101', '硅谷101'], u: yts('硅谷101 支付 稳定币'), w: ['Long talks about technology companies, payments and stablecoins.', '长谈，讲科技公司、支付和稳定币。']},
  // customer checks, money laundering and scams
  {id: 'cna', ty: 'yt', g: 'aml', s: 1, k: 'fta cyb', t: ['CNA Insider: The Billion Dollar Wash, 25 short episodes', 'CNA Insider：新加坡 30 亿洗钱案，25 集短片'], u: 'https://www.youtube.com/playlist?list=PLSIDpPjeROwM', w: ['How the money was washed and how the police cracked it. Shows why banks check their customers.', '钱怎么洗、警方怎么破案。看完就懂银行为什么要查客户。'], f: [['the introduction to the series', '这套片的介绍'], ytw('1T4C2YeXDb4')]},
  {id: 'kycl', ty: 'yt', g: 'aml', k: 'fta', t: ['KYC Lookup', 'KYC Lookup'], u: 'https://www.youtube.com/KYCLookup', w: ['Short lessons by practitioners: where money comes from, screening, risk ratings, red flags.', '从业的人教客户审查：钱从哪来、怎么查名单、什么是危险信号。']},
  {id: 'cof', ty: 'yt', g: 'aml', k: 'fta cyb', t: ['Coffeezilla', 'Coffeezilla'], u: 'https://www.youtube.com/@Coffeezilla', w: ['Investigates scams for more than four million subscribers. Watch how he follows the money.', '专查骗局，四百多万人订阅。看他怎么顺着钱往下查。']},
  {id: 'cold', ty: 'yt', g: 'aml', k: 'fta cyb', t: ['ColdFusion: the fall of FTX', 'ColdFusion：FTX 是怎么倒的'], u: ytw('mM_TT27pTPg'), w: ['One film on how customers\' money went missing at a crypto exchange.', '一部片看懂加密货币交易所怎么把客户的钱弄没了。']},
  {id: 'cvz', ty: 'yt', g: 'aml', k: 'fta', t: ['CareerVidz: 21 KYC interview questions', 'CareerVidz：21 道 KYC 面试题'], u: ytw('-Zo9LcBaWOA'), w: ['With answers. Listen, then answer again with your own story; don\'t learn them by heart.', '带答案。听完用自己的经历重答一遍，别照背。']},
  // Excel, SQL, Python
  {id: 'leila', ty: 'yt', g: 'tool', s: 1, k: '*', t: ['Leila Gharani', 'Leila Gharani（Excel）'], u: 'https://www.youtube.com/@LeilaGharani', w: ['Economist, built finance systems, recognised by Microsoft for her Excel teaching. Short and clear.', '学经济出身，做过财务系统，微软认证的 Excel 专家。讲得短、清楚。']},
  {id: 'moth', ty: 'yt', g: 'tool', k: 'fta dt dsa gen', t: ['MyOnlineTrainingHub', 'MyOnlineTrainingHub（Excel 看板）'], u: 'https://www.youtube.com/@MyOnlineTrainingHub', w: ['Twenty years of teaching Excel. Go here for dashboards.', '教 Excel 二十多年，做看板就看这里。']},
  {id: 'baraa', ty: 'yt', g: 'tool', k: 'fta dt dsa ai gen', t: ['Data with Baraa', 'Data with Baraa（SQL）'], u: 'https://www.youtube.com/playlist?list=PLNcg_FV9n7qZY_2eAtUzEUulNjTJREhQe', w: ['SQL from nothing, with drawings for every step.', 'SQL 从零开始，每一步都画图讲。'], f: [['how to learn SQL fast (2026)', '2026 年怎么最快学会 SQL'], ytw('kkKPD7khA54')]},
  {id: 'luke', ty: 'yt', g: 'tool', k: '*', t: ['Luke Barousse: free SQL course', 'Luke Barousse（SQL 完整课）'], u: 'https://www.lukebarousse.com/sql', w: ['A four-hour course built on real job adverts.', '四小时，用真实招聘数据来教。']},
  {id: 'tfq', ty: 'yt', g: 'tool', k: 'fta dt dsa ai', t: ['techTFQ', 'techTFQ（SQL 面试题）'], u: 'https://www.youtube.com/@techTFQ', w: ['A data engineer for 17 years, strong on SQL interview questions. For the months before you apply.', '做了 17 年数据工程师，专讲 SQL 面试题。投实习前两个月看。']},
  {id: 'lili', ty: 'yt', g: 'tool', zh: 1, k: '*', t: ['林粒粒呀: Python in three hours', '林粒粒呀：3 小时入门 Python（动画）'], u: ytw('9Hku_7e-JSk'), w: ['Animated, from nothing.', '用动画讲，从零开始。怕写代码就先看这个。']},
  {id: 'ata', ty: 'yt', g: 'tool', k: '*', t: ['Alex The Analyst', 'Alex The Analyst（数据分析）'], u: 'https://www.youtube.com/@AlexTheAnalyst', w: ['Free lessons in SQL, Excel and charts, with projects to copy.', '免费学 SQL、Excel、做图，有能照着做的项目。']},
  {id: 'sq', ty: 'yt', g: 'tool', k: 'fta dsa ai', t: ['StatQuest', 'StatQuest（统计和模型）'], u: 'https://www.youtube.com/@statquest', w: ['Statistics and machine learning, one small step at a time.', '统计和机器学习，一小步一小步讲。']},
  {id: 'b1', ty: 'yt', g: 'tool', k: 'dsa ai', t: ['3Blue1Brown', '3Blue1Brown'], u: 'https://www.youtube.com/@3blue1brown', w: ['The maths behind AI, in pictures.', '用画面讲 AI 背后的数学。']},
  // CV, interviews and Singapore
  {id: 'jeff', ty: 'yt', g: 'job', s: 1, k: '*', t: ['Jeff Su: a question you didn\'t prepare for', 'Jeff Su：没准备过的面试题怎么答'], u: ytw('ZqNorUIgIe8'), w: ['Short, practical videos on CVs and interviews.', '讲简历和面试，短，马上能用。']},
  {id: 'alal', ty: 'yt', g: 'job', k: '*', t: ['A Life After Layoff', 'A Life After Layoff'], u: 'https://www.youtube.com/c/ALifeAfterLayoff', w: ['Twenty years of hiring at Amazon and FedEx: how companies choose behind closed doors.', '在亚马逊、联邦快递招了二十多年人，讲公司背后怎么挑人。']},
  {id: 'sff', ty: 'yt', g: 'job', k: 'fta dt', t: ['Singapore FinTech Festival', '新加坡金融科技节'], u: 'https://www.youtube.com/@SingaporeFinTechFestivalTV', w: ['Run with the central bank. Regulators, banks and founders in their own words: useful in interviews.', '金管局参与主办。听监管、银行、公司的人亲口讲，面试用得上。'], f: [['a former head of MAS on what comes next (CNA)', '前金管局局长谈下一步（CNA 采访）'], ytw('Reuw9LJKYgE')]},
  {id: 'tfc', ty: 'yt', g: 'job', k: '*', t: ['The Financial Coconut', 'The Financial Coconut（新加坡）'], u: 'https://www.youtube.com/@TheFinancialCoconutTFC', w: ['Singaporeans talking about money. Good for getting used to the accent.', '新加坡人聊钱，顺便习惯本地口音。']},
  {id: 'smu', ty: 'yt', g: 'job', k: 'fta dt dsa ai cyb', t: ['SMU on its computing master\'s (MITB)', 'SMU 自己讲 MITB'], u: ytw('gP4yudSytxk'), w: ['First-hand, from the school.', '一手资料，学校官方视频。']},
  // everything that is not a video
  {id: 'cards', ty: 'read', k: 'fta', t: ['How credit cards make money', '信用卡公司怎么赚钱（英文文章）'], u: 'https://www.bitsaboutmoney.com/archive/how-credit-cards-make-money/', w: ['Who earns what each time you tap a card.', '每刷一次卡，谁赚了多少。']},
  {id: 'sytaylor', ty: 'x', k: 'fta', t: ['Simon Taylor (@sytaylor)', 'Simon Taylor（@sytaylor）'], u: 'https://x.com/sytaylor', w: ['Payments and banking technology, almost every day.', '几乎每天讲支付和银行科技。']},
  {id: 'mas', ty: 'x', k: 'fta cyb', t: ['MAS (@MAS_sg)', '新加坡金管局（@MAS_sg）'], u: 'https://x.com/MAS_sg', w: ['New rules for banks and payment firms appear here first.', '银行和支付公司的新规定，这里最先出。']},
  {id: 'fnsg', ty: 'read', k: 'fta dt', t: ['Fintech News Singapore', 'Fintech News Singapore（新加坡金融科技新闻）'], u: 'https://fintechnews.sg/', w: ['Which companies are growing here. Useful for your list of 25.', '看哪些公司在新加坡扩张，列 25 家公司时用得上。']},
  {id: 'patio11', ty: 'x', k: 'fta', t: ['Patrick McKenzie (@patio11)', 'Patrick McKenzie（@patio11）'], u: 'https://x.com/patio11', w: ['How cards, transfers and bank fraud really work.', '讲刷卡、转账、银行欺诈背后怎么运作。']},
  {id: 'masn', ty: 'src', k: 'fta', t: ['MAS news releases', '金管局新闻稿'], u: 'https://www.mas.gov.sg/news', w: ['Pick a fine: what did the bank miss?', '挑一个罚款看：那家银行漏查了什么？']},
  {id: 'cad', ty: 'src', k: 'fta cyb', t: ['Singapore Police: yearly report on financial crime', '新加坡警方：金融犯罪年报'], u: 'https://www.police.gov.sg/media-hub/publications/cad-report-2024', w: ['The official figures on scams and money laundering. Remember three numbers.', '诈骗和洗钱的官方数字，记住三个就够。']},
  {id: 'nik', ty: 'x', k: 'fta', t: ['Nik Milanovic (@NikMilanovic)', 'Nik Milanovic（@NikMilanovic）'], u: 'https://x.com/NikMilanovic', w: ['Weekly fintech news and who raised money.', '每周金融科技新闻，谁融了资。']},
  {id: 'fbw', ty: 'read', k: 'fta', t: ['Fintech Business Weekly', 'Fintech Business Weekly（周报）'], u: 'https://fintechbusinessweekly.substack.com/', w: ['What goes wrong in fintech, with the documents to prove it.', '专讲金融科技公司哪里出了问题，有文件为证。']},
  {id: 'cs', ty: 'pod', k: 'fta dt', t: ['Complex Systems with Patrick McKenzie', 'Complex Systems（播客）'], u: 'https://podcasts.apple.com/us/podcast/id1753399812', w: ['One hour on how one part of the money world works.', '每集一小时，讲清钱的世界里的一个环节。']},
  {id: 'fins', ty: 'pod', k: 'fta', t: ['Fintech Insider by 11:FS', 'Fintech Insider（播客）'], u: 'https://podcasts.apple.com/us/podcast/fintech-insider-by-11-fs/id1134439359', w: ['News one day, one topic in depth the other. Short enough for the commute.', '一集讲新闻，一集讲透一个话题，适合通勤听。']},
  {id: 'dtr', ty: 'read', k: 'dt', t: ['SMU\'s own reading list for this track', 'SMU 给这个方向的预习清单'], u: 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-dt', w: ['Three books. Start with the novel.', '三本书，先看那本小说。']},
  {id: 'ftr', ty: 'read', k: 'fta', t: ['SMU\'s own reading list for this track', 'SMU 给这个方向的预习清单'], u: 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-fta', w: ['Includes the annual reports of DBS and OCBC.', '里面有星展和华侨银行的年报。']},
  {id: 'csa', ty: 'src', k: 'cyb', t: ['Cyber Security Agency of Singapore', '新加坡网络安全局'], u: 'https://www.csa.gov.sg/', w: ['The official alerts. Take one and explain it to a friend.', '官方警报，挑一条讲给朋友听。']},
];
const FTY = {yt: ['Watch', '看视频'], x: ['Follow on X', '刷 X'], pod: ['Listen', '听'], read: ['Read', '读文章'], src: ['First-hand', '一手资料']};
const feedList = () => { const k = planKind(); return FEED.filter((x) => (x.k === '*' || x.k.split(' ').includes(k))); };
const weekNo = (d = NOW) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 + 3) / 7);   // weeks start on Monday
// seen, no: watched and refused; sk: passed over; pick, wk: what is on show and since which week; last: the last one watched; note: one line each
function feedState() {
  const p = planState(), obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), f = p.fd = obj(p.fd);
  f.seen = obj(f.seen); f.note = obj(f.note); f.no = Array.isArray(f.no) ? f.no : []; f.sk = Array.isArray(f.sk) ? f.sk : []; f.wk = Number.isInteger(f.wk) && f.wk > 0 && f.wk <= weekNo() ? f.wk : 0;
  return f;
}
const WEEK0 = weekNo(new Date(2026, 11, 21));
// what the task in hand is about, so that the pick goes with it
const FTOPIC = [[/^(xl|sql|py|bi|dat|st1|pd|ml|nlp|git|alg|mat)/, 'tool'], [/^(trd|rec)/, 'mkt'], [/^(kyc|frd)/, 'aml'], [/^pay/, 'pay'], [/^(app|int|sim)/, 'job']];
function feedTopic() { const t = planOpen(planTasks())[0], m = t && FTOPIC.find(([r]) => r.test(t.id)); return m ? {g: m[1], t} : null; }
// This week's pick: not seen, not refused, of the kind chosen; goes with the task in hand. What you finish makes that kind and topic come up more
// often, what you refuse less often, and two of the same topic in a row are avoided. A new week brings a new one, seen or not.
function feedPick() {
  const f = feedState(), all = feedList(), left = all.filter((x) => !f.seen[x.id] && !f.no.includes(x.id) && (!f.ty || x.ty === f.ty));
  if (!left.length) return null;
  const gone = f.wk ? weekNo() - f.wk : 0;
  if (f.pick && !gone) { const x = left.find((y) => y.id === f.pick); if (x) return x; }
  const like = {}, add = (k, v) => { if (k) like[k] = Math.max(-2, Math.min(2, (like[k] || 0) + v)); }, tp = feedTopic(), last = FEED.find((x) => x.id === f.last);
  for (const x of FEED) { if (f.seen[x.id]) { add(x.ty, 0.5); add(x.g, 0.5); } if (f.no.includes(x.id)) { add(x.ty, -0.5); add(x.g, -1); } }
  const best = left.map((x, i) => [(like[x.ty] || 0) + (like[x.g] || 0) + (x.s ? 1.5 : 0) + (ZH() && x.zh ? 0.6 : 0) + (tp && tp.g === x.g ? 2 : 0) - (last && last.g && last.g === x.g ? 1 : 0) - (last && last.ty === x.ty ? 0.4 : 0) - i * 0.04, x]).sort((a, b) => b[0] - a[0]);
  // what was passed over comes back only when everything else has had its turn
  const fresh = best.filter(([, x]) => !f.sk.includes(x.id) && x.id !== f.pick), pool = fresh.length ? fresh : best.length > 1 ? best.filter(([, x]) => x.id !== f.pick) : best;
  return pool[(f.wk ? Math.max(0, gone - 1) : Math.max(0, weekNo() - WEEK0) % 6) % pool.length][1];
}
// the pick stays the same for the rest of the week once it has been touched
function feedHold() { const f = feedState(); if (f.pick && f.wk === weekNo()) return; const x = feedPick(); if (f.pick && f.wk && !f.sk.includes(f.pick)) f.sk.push(f.pick); f.pick = x ? x.id : ''; f.wk = weekNo(); }
const flink = (y) => `<a href="${esc(y.u)}" target="_blank" rel="noopener">${esc(L(...y.t))}</a>`;
const ffirst = (y) => (y.f ? `${L('Start with: ', '先看：')}<a href="${esc(y.f[1])}" target="_blank" rel="noopener">${esc(L(...y.f[0]))}</a>` : '');
function feedBox() {
  const f = feedState(), all = feedList(), x = feedPick(), types = [...new Set(all.map((y) => y.ty))], yt = all.filter((y) => y.ty === 'yt'), rest = all.filter((y) => y.ty !== 'yt'), seen = (xs) => xs.filter((y) => f.seen[y.id]).length, tp = feedTopic();
  const li = (y) => `<li class="${f.seen[y.id] ? 'dn' : ''}"><button type="button" class="ck" data-fd="tick" data-id="${y.id}" aria-pressed="${!!f.seen[y.id]}" aria-label="${esc(L('Done: ', '看过：') + L(...y.t))}">${f.seen[y.id] ? '✓' : ''}</button><span>${flink(y)}${y.s ? ` <span class="tag t-main">${L('start here', '先看')}</span>` : ''}${y.zh ? ` <span class="small mute">${L('in Chinese', '中文')}</span>` : ''}<br><span class="small mute">${y.ty === 'yt' ? '' : `${esc(L(...FTY[y.ty]))}${L(': ', '：')}`}${esc(f.note[y.id] || L(...y.w))}</span>${y.f ? `<br><span class="small">${ffirst(y)}</span>` : ''}</span></li>`;
  const groups = Object.keys(FG).map((g) => [g, yt.filter((y) => y.g === g)]).filter(([, xs]) => xs.length);
  return `<h2 class="th2">${L('This week, for twenty minutes', '这周看这个，20 分钟就够')}</h2><p class="small mute">${L('A new one every Monday, to go with what you are learning.', '每周一换一个，跟着你正在学的东西走。')}</p>
    <div class="qcs">${[['', ['Anything', '都行']], ...types.map((k) => [k, FTY[k]])].map(([k, n]) => `<button type="button" class="qc${(f.ty || '') === k ? ' on' : ''}" data-fd="ty" data-v="${k}" aria-pressed="${(f.ty || '') === k}">${esc(L(...n))}</button>`).join('')}</div>
    ${x ? `<div class="now"><p class="kicker">${esc(L(...FTY[x.ty]))}${x.g ? ` · ${esc(L(...FG[x.g]))}` : ''}${x.zh ? L(' · in Chinese', ' · 中文') : ''}</p><h3 id="feed-now" tabindex="-1">${flink(x)}</h3><p>${esc(L(...x.w))}</p>${x.f ? `<p><b>${ffirst(x)}</b></p>` : ''}
      ${tp && x.g === tp.g ? `<p class="small why">${esc(L(`It goes with your next task: ${PL(tp.t.t)}.`, `配合你现在这一件：${PL(tp.t.t)}。`))}</p>` : ''}
      <label class="f"><span>${L('One line to remember (what it was about, who earns, what the risk is)', '记一句：讲了什么、谁在赚钱、风险在哪（面试时用得上）')}</span><input type="text" data-fnote="${x.id}" value="${esc(f.note[x.id] || '')}"></label>
      <div class="acts"><button type="button" class="btn pri" data-fd="seen" data-id="${x.id}">${L('Done', '看过了')}</button><button type="button" class="btn" data-fd="next">${L('Another one', '换一个')}</button><button type="button" class="btn" data-fd="no" data-id="${x.id}">${L('Not for me', '不感兴趣')}</button></div></div>`
      : `<p>${L('You have been through this list.', '这一类都看完了。')} <button type="button" class="lnk" data-fd="reset">${L('Start again', '从头再来')}</button></p>`}
    ${yt.length ? `<details id="ytall" ${ui.ytAll ? 'open' : ''}><summary>${L(`${yt.length} YouTube channels in ${groups.length} groups`, `YouTube 频道 ${yt.length} 个，分 ${groups.length} 类`)}${seen(yt) ? L(` (${seen(yt)} done)`, `（看过 ${seen(yt)} 个）`) : ''}</summary><p class="small mute">${L('Follow the ones marked "start here" first. The others turn up one by one above.', '先订阅标了"先看"的，其他的上面会一个一个推给你。')}</p>${groups.map(([g, xs]) => `<h4>${esc(L(...FG[g]))}</h4><ul class="pll">${xs.map(li).join('')}</ul>`).join('')}</details>` : ''}
    ${rest.length ? `<details id="feedall" ${ui.feedAll ? 'open' : ''}><summary>${L(`X, podcasts, articles and first-hand sources: ${rest.length}`, `X、播客、文章、一手资料 ${rest.length} 个`)}${seen(rest) ? L(` (${seen(rest)} done)`, `（看过 ${seen(rest)} 个）`) : ''}</summary><ul class="pll">${rest.map(li).join('')}</ul></details>` : ''}`;
}
// one video that goes with a task: [task, channel, channel for readers without Chinese]
const FTASK = [[/^xl/, 'leila'], [/^sql4/, 'tfq'], [/^sql/, 'baraa'], [/^py/, 'lili', 'ata'], [/^bi/, 'ata'], [/^st1|^ml|^frd2/, 'sq'], [/^mat1/, 'b1'], [/^trd/, 'dtcc'], [/^kyc1/, 'cna'], [/^kyc2/, 'kycl'], [/^pay/, 'mit'], [/^int1|^int2/, 'alal'], [/^int3/, 'jeff']];
function taskVideo(id) {
  const m = FTASK.find(([r]) => r.test(id)), y = m && FEED.find((x) => x.id === (!ZH() && m[2] ? m[2] : m[1]));
  return y ? `<p class="small"><b>${L('A video to go with it: ', '配套视频：')}</b><a href="${esc(y.f ? y.f[1] : y.u)}" target="_blank" rel="noopener">${esc(L(...y.t))}${y.f ? esc(L(`, ${y.f[0][0]}`, `，${y.f[0][1]}`)) : ''}</a></p>` : '';
}
const feedRender = (focus) => { $('s-feed').innerHTML = feedBox(); const h = focus && $('feed-now'); if (h) h.focus({preventScroll: true}); };
function feedClick(b) {
  feedHold();
  const f = feedState(), k = b.dataset.fd, id = b.dataset.id;
  if (k === 'ty') { f.ty = b.dataset.v; f.pick = ''; }
  if (k === 'next') { const cur = f.pick, open = feedList().filter((x) => !f.seen[x.id] && !f.no.includes(x.id) && (!f.ty || x.ty === f.ty)); if (cur && !f.sk.includes(cur)) f.sk.push(cur); if (open.every((x) => f.sk.includes(x.id))) f.sk = [cur]; f.pick = ''; }
  if (k === 'seen') { f.seen[id] = dayTxt(new Date()); f.last = id; f.pick = ''; }
  if (k === 'tick') { if (f.seen[id]) delete f.seen[id]; else { f.seen[id] = dayTxt(new Date()); f.last = id; } }
  if (k === 'no') { f.no.push(id); f.pick = ''; }
  if (k === 'reset') { f.seen = {}; f.no = []; f.sk = []; f.pick = ''; f.ty = ''; f.last = ''; }
  const x = feedPick(); f.pick = x ? x.id : '';
  saveA(); feedRender(k !== 'ty' && k !== 'tick'); rerender('iv');
}
// what was noted down is ready for the interview
function feedNotes() {
  const f = feedState(), xs = FEED.filter((x) => String(f.note[x.id] || '').trim());
  return xs.length ? `<h3>${L('Things you can bring up', '面试时能聊的，都是你自己看来的')}</h3><ul>${xs.map((x) => `<li><b>${esc(L(...x.t))}</b>${L(': ', '：')}${esc(f.note[x.id])}</li>`).join('')}</ul>` : '';
}
