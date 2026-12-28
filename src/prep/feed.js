// ---------- things to watch and follow, picked fresh every week (not homework) ----------
// ty: yt YouTube, x X, pod podcast, read articles, src first-hand sources. k: tracks it suits ('*' = all). Every link was opened or
// found in search results in December 2026; channels whose exact address could not be checked open a search instead.
const yts = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const FEED = [
  {id: 'cna', ty: 'yt', k: 'fta cyb', t: ['CNA Insider: the S$3 billion money-laundering case', 'CNA Insider：新加坡 30 亿洗钱案'], u: yts('CNA Insider Billion Dollar Wash Singapore money laundering'), w: ['Shows why banks check their customers. Everyone who interviews you in Singapore knows this case.', '看完就懂银行为什么要查客户。新加坡的面试官都知道这个案子。']},
  {id: 'lin', ty: 'yt', zh: 1, k: 'fta dt dsa gen', t: ['小Lin说', '小Lin说'], u: yts('小Lin说'), w: ['A former JPMorgan analyst explains finance in plain Chinese. Take the latest one about a bank or a currency.', '前摩根大通分析师，用大白话讲金融。挑最近一条讲银行或货币的。']},
  {id: 'cards', ty: 'read', k: 'fta', t: ['How credit cards make money', '信用卡公司怎么赚钱（英文文章）'], u: 'https://www.bitsaboutmoney.com/archive/how-credit-cards-make-money/', w: ['Who earns what each time you tap a card.', '每刷一次卡，谁赚了多少。']},
  {id: 'sytaylor', ty: 'x', k: 'fta', t: ['Simon Taylor (@sytaylor)', 'Simon Taylor（@sytaylor）'], u: 'https://x.com/sytaylor', w: ['Payments and banking technology, almost every day.', '几乎每天讲支付和银行科技。']},
  {id: 'mas', ty: 'x', k: 'fta cyb', t: ['MAS (@MAS_sg)', '新加坡金管局（@MAS_sg）'], u: 'https://x.com/MAS_sg', w: ['New rules for banks and payment firms appear here first.', '银行和支付公司的新规定，这里最先出。']},
  {id: 'sv101', ty: 'yt', zh: 1, k: '*', t: ['硅谷101', '硅谷101'], u: yts('硅谷101 支付 稳定币'), w: ['Long talks in Chinese about technology and payments.', '中文长谈，讲科技公司、支付和稳定币。']},
  {id: 'fnsg', ty: 'read', k: 'fta dt', t: ['Fintech News Singapore', 'Fintech News Singapore（新加坡金融科技新闻）'], u: 'https://fintechnews.sg/', w: ['Which companies are growing here. Useful for your list of 25.', '看哪些公司在新加坡扩张，列 25 家公司时用得上。']},
  {id: 'patio11', ty: 'x', k: 'fta', t: ['Patrick McKenzie (@patio11)', 'Patrick McKenzie（@patio11）'], u: 'https://x.com/patio11', w: ['How cards, transfers and bank fraud really work.', '讲刷卡、转账、银行欺诈背后怎么运作。']},
  {id: 'masn', ty: 'src', k: 'fta', t: ['MAS news releases', '金管局新闻稿'], u: 'https://www.mas.gov.sg/news', w: ['First-hand. Pick a fine: what did the bank miss?', '一手资料。挑一个罚款看：那家银行漏查了什么？']},
  {id: 'ft', ty: 'pod', k: 'fta', t: ['Fintech Takes', 'Fintech Takes（播客）'], u: 'https://fintechtakes.com/', w: ['Two people take the week\'s fintech news apart. Good for the commute.', '两个人拆解金融科技新闻，适合通勤听。']},
  {id: 'cad', ty: 'src', k: 'fta cyb', t: ['Singapore Police: yearly report on financial crime', '新加坡警方：金融犯罪年报'], u: 'https://www.police.gov.sg/media-hub/publications/cad-report-2024', w: ['First-hand figures on scams and money laundering. Remember three numbers.', '诈骗和洗钱的一手数字，记住三个就够。']},
  {id: 'nik', ty: 'x', k: 'fta', t: ['Nik Milanovic (@NikMilanovic)', 'Nik Milanovic（@NikMilanovic）'], u: 'https://x.com/NikMilanovic', w: ['Weekly fintech news and who raised money.', '每周金融科技新闻，谁融了资。']},
  {id: 'fbw', ty: 'read', k: 'fta', t: ['Fintech Business Weekly', 'Fintech Business Weekly（周报）'], u: 'https://fintechbusinessweekly.substack.com/', w: ['What goes wrong in fintech, with the documents to prove it.', '专讲金融科技公司哪里出了问题，有文件为证。']},
  {id: 'cs', ty: 'pod', k: 'fta dt', t: ['Complex Systems with Patrick McKenzie', 'Complex Systems（播客）'], u: 'https://podcasts.apple.com/us/podcast/id1753399812', w: ['One hour on how one part of the money world works.', '每集一小时，讲清钱的世界里的一个环节。']},
  {id: 'ata', ty: 'yt', k: '*', t: ['Alex The Analyst', 'Alex The Analyst'], u: 'https://www.youtube.com/@AlexTheAnalyst', w: ['Free lessons in SQL, Excel and charts, with projects to copy.', '免费学 SQL、Excel、做图，有能照着做的项目。']},
  {id: 'luke', ty: 'yt', k: '*', t: ['Luke Barousse: free SQL course', 'Luke Barousse：免费 SQL 完整课'], u: 'https://www.lukebarousse.com/sql', w: ['A four-hour course built on real job adverts.', '四小时，用真实招聘数据来教。']},
  {id: 'sq', ty: 'yt', k: 'dsa ai', t: ['StatQuest', 'StatQuest'], u: 'https://www.youtube.com/@statquest', w: ['Statistics and machine learning, one small step at a time.', '统计和机器学习，一小步一小步讲。']},
  {id: 'b1', ty: 'yt', k: 'dsa ai', t: ['3Blue1Brown', '3Blue1Brown'], u: 'https://www.youtube.com/@3blue1brown', w: ['The maths behind AI, in pictures.', '用画面讲 AI 背后的数学。']},
  {id: 'dtr', ty: 'read', k: 'dt', t: ['SMU\'s own reading list for this track', 'SMU 给这个方向的预习清单'], u: 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-dt', w: ['Three books. Start with the novel.', '三本书，先看那本小说。']},
  {id: 'ftr', ty: 'read', k: 'fta', t: ['SMU\'s own reading list for this track', 'SMU 给这个方向的预习清单'], u: 'https://masters.smu.edu.sg/programme/master-of-it-in-business/prereading-fta', w: ['Includes the annual reports of DBS and OCBC.', '里面有星展和华侨银行的年报。']},
  {id: 'csa', ty: 'src', k: 'cyb', t: ['Cyber Security Agency of Singapore', '新加坡网络安全局'], u: 'https://www.csa.gov.sg/', w: ['First-hand alerts. Take one and explain it to a friend.', '一手警报，挑一条讲给朋友听。']},
];
const FTY = {yt: ['Watch', '看视频'], x: ['Follow on X', '刷 X'], pod: ['Listen', '听'], read: ['Read', '读文章'], src: ['First-hand', '一手资料']};
const feedState = () => { const p = planState(); const f = p.fd && typeof p.fd === 'object' ? p.fd : (p.fd = {}); f.seen = f.seen || {}; f.no = Array.isArray(f.no) ? f.no : []; f.note = f.note || {}; return f; };
const feedList = () => { const k = planKind(); return FEED.filter((x) => x.k === '*' || x.k.split(' ').includes(k)); };
// This week's pick: not seen, not refused, of the kind chosen. What you finish makes that kind come up more often, what you refuse less often
function feedPick() {
  const f = feedState(), all = feedList(), left = all.filter((x) => !f.seen[x.id] && !f.no.includes(x.id) && (!f.ty || x.ty === f.ty));
  if (!left.length) return null;
  if (f.pick && left.some((x) => x.id === f.pick)) return left.find((x) => x.id === f.pick);
  const like = {}; for (const x of FEED) { if (f.seen[x.id]) like[x.ty] = (like[x.ty] || 0) + 1; if (f.no.includes(x.id)) like[x.ty] = (like[x.ty] || 0) - 1.5; }
  const best = left.map((x, i) => [(like[x.ty] || 0) - i * 0.35 + (ZH() && x.zh ? 0.6 : 0), x]).sort((a, b) => b[0] - a[0]);
  return best[(f.turn || 0) % best.length][1];
}
function feedBox() {
  const f = feedState(), all = feedList(), x = feedPick(), types = [...new Set(all.map((y) => y.ty))], seen = all.filter((y) => f.seen[y.id]).length;
  const link = (y) => `<a href="${esc(y.u)}" target="_blank" rel="noopener">${esc(L(...y.t))}</a>`;
  return `<h2 class="th2">${L('This week, for twenty minutes', '这周看这个，20 分钟就够')}</h2>
    <div class="qcs">${[['', ['Anything', '都行']], ...types.map((k) => [k, FTY[k]])].map(([k, n]) => `<button type="button" class="qc${(f.ty || '') === k ? ' on' : ''}" data-fd="ty" data-v="${k}" aria-pressed="${(f.ty || '') === k}">${esc(L(...n))}</button>`).join('')}</div>
    ${x ? `<div class="now"><p class="kicker">${esc(L(...FTY[x.ty]))}${x.zh ? L(' · in Chinese', ' · 中文') : ''}</p><h3 id="feed-now" tabindex="-1">${link(x)}</h3><p>${esc(L(...x.w))}</p>
      <label class="f"><span>${L('One line to remember (what it was about, who earns, what the risk is)', '记一句：讲了什么、谁在赚钱、风险在哪（面试时用得上）')}</span><input type="text" data-fnote="${x.id}" value="${esc(f.note[x.id] || '')}"></label>
      <div class="acts"><button type="button" class="btn pri" data-fd="seen" data-id="${x.id}">${L('Done', '看过了')}</button><button type="button" class="btn" data-fd="next">${L('Another one', '换一个')}</button><button type="button" class="btn" data-fd="no" data-id="${x.id}">${L('Not for me', '不感兴趣')}</button></div></div>`
      : `<p>${L('You have been through this list.', '这一类都看完了。')} <button type="button" class="lnk" data-fd="reset">${L('Start again', '从头再来')}</button></p>`}
    <details class="small" id="feedall" ${ui.feedAll ? 'open' : ''}><summary>${L(`The whole list (${seen} of ${all.length} done)`, `全部（看过 ${seen} / ${all.length}）`)}</summary><ul class="pll">${all.map((y) => `<li class="${f.seen[y.id] ? 'dn' : ''}"><button type="button" class="ck" data-fd="tick" data-id="${y.id}" aria-pressed="${!!f.seen[y.id]}" aria-label="${esc(L('Done: ', '看过：') + L(...y.t))}">${f.seen[y.id] ? '✓' : ''}</button><span>${link(y)}</span> <span class="small mute">${esc(L(...FTY[y.ty]))}${L(': ', '：')}${esc(f.note[y.id] || L(...y.w))}</span></li>`).join('')}</ul></details>`;
}
const feedRender = (focus) => { $('s-feed').innerHTML = feedBox(); const h = focus && $('feed-now'); if (h) h.focus({preventScroll: true}); };
function feedClick(b) {
  const f = feedState(), k = b.dataset.fd, id = b.dataset.id;
  if (k === 'ty') { f.ty = b.dataset.v; f.pick = ''; f.turn = 0; }
  if (k === 'next') { const x = feedPick(); f.pick = ''; f.turn = (f.turn || 0) + 1; const y = feedPick(); if (x && y && x.id === y.id) f.turn++; }
  if (k === 'seen') { f.seen[id] = dayTxt(new Date()); f.pick = ''; f.turn = 0; }
  if (k === 'tick') { if (f.seen[id]) delete f.seen[id]; else f.seen[id] = dayTxt(new Date()); ui.feedAll = true; }
  if (k === 'no') { f.no.push(id); f.pick = ''; f.turn = 0; }
  if (k === 'reset') { f.seen = {}; f.no = []; f.turn = 0; f.ty = ''; }
  const x = feedPick(); if (x) f.pick = x.id;
  saveA(); feedRender(k !== 'ty' && k !== 'tick'); rerender('iv');
}
// what was noted down is ready for the interview
function feedNotes() {
  const f = feedState(), xs = FEED.filter((x) => String(f.note[x.id] || '').trim());
  return xs.length ? `<h3>${L('Things you can bring up', '面试时能聊的，都是你自己看来的')}</h3><ul>${xs.map((x) => `<li><b>${esc(L(...x.t))}</b>${L(': ', '：')}${esc(f.note[x.id])}</li>`).join('')}</ul>` : '';
}
