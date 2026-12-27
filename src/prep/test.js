// ---------- SMU Admissions Test practice: same format as the official candidate guide, questions generated here ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let LANG = 'en';
try { LANG = localStorage.getItem('sg-lang') || 'en'; } catch (e) { LANG = 'en'; }
const ZH = () => LANG === 'zh';
const L = (en, zh) => (ZH() ? zh : en);
const fmtN = (n) => Math.round(n).toLocaleString('en-US');
const HKEY = 'sg-smuat-hist';

// seeded random numbers, so a set can be rebuilt for review
function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.shuffle = (arr) => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  f.range = (lo, hi) => lo + f() * (hi - lo);
  return f;
}

// ---------- numerical reasoning ----------
const COS = [
  {name: 'Halcyon Foods Ltd', lines: ['Snacks', 'Beverages', 'Frozen meals', 'Pet food'], seg: 'Packaged snacks'},
  {name: 'Tidewater Logistics', lines: ['Air freight', 'Ocean freight', 'Warehousing', 'Courier'], seg: 'Contract warehousing'},
  {name: 'Northstar Electronics', lines: ['Phones', 'Laptops', 'Wearables', 'Accessories'], seg: 'Wearable devices'},
  {name: 'Brightwell Pharma', lines: ['Vaccines', 'Generics', 'Consumer health', 'Diagnostics'], seg: 'Generic medicines'},
  {name: 'Kestrel Retail Group', lines: ['Grocery', 'Fashion', 'Home', 'Online'], seg: 'Supermarkets'},
  {name: 'Solace Energy', lines: ['Solar', 'Wind', 'Gas', 'Retail power'], seg: 'Utility-scale solar'},
];
const RIVALS = ['Orion Holdings', 'Pinewood plc', 'Vantage Corp', 'Marlow & Pike', 'Quayside Inc.', 'Ridgeline AG', 'Sterling Brothers', 'Cobalt Ltd'];
const COSTS = ['Cost of goods sold', 'Personnel costs', 'Marketing costs', 'R&D costs', 'Other costs'];
const REGIONS = ['Asia', 'Europe', 'Americas'];
const regT = (k) => (k === 2 ? 'the Americas' : REGIONS[k]);
const poss = (n) => (/s$/.test(n) ? n + "'" : n + "'s");
const YRS = [5, 6, 7];

function splitInt(total, shares) { // integers that add up exactly to total
  const raw = shares.map((s) => s * total), out = raw.map(Math.floor);
  let rest = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; rest > 0; k = (k + 1) % out.length, rest--) out[order[k][1]]++;
  return out;
}
const pct1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const FRACS = [[0.1, '10%', '10%'], [0.15, '15%', '15%'], [0.2, 'a fifth', '五分之一'], [0.25, 'a quarter', '四分之一'], [0.3, '30%', '30%'], [1 / 3, 'a third', '三分之一'], [0.4, '40%', '40%'], [0.5, 'half', '一半'], [0.6, '60%', '60%']];

function genNumerical(seed) {
  const R = rng(seed);
  const co = R.pick(COS), rivals = R.shuffle(RIVALS).slice(0, 3);
  // revenue by line and year (million dollars)
  const rev = co.lines.map(() => { let v = R.int(600, 9000); return YRS.map((y, i) => (i ? (v = Math.round(v * R.range(0.74, 1.36))) : v)); });
  const totRev = YRS.map((y, i) => rev.reduce((a, r) => a + r[i], 0));
  const cost = COSTS.map(() => [0, 0, 0]);
  YRS.forEach((y, i) => {
    const t = Math.round(totRev[i] * R.range(0.72, 0.95));
    const s = [R.range(0.48, 0.6), R.range(0.13, 0.23), R.range(0.05, 0.12), R.range(0.03, 0.09)];
    s.push(Math.max(0.03, 1 - s.reduce((a, b) => a + b, 0)));
    const sum = s.reduce((a, b) => a + b, 0);
    splitInt(t, s.map((x) => x / sum)).forEach((v, k) => { cost[k][i] = v; });
  });
  const totCost = YRS.map((y, i) => cost.reduce((a, c) => a + c[i], 0));
  const op = YRS.map((y, i) => totRev[i] - totCost[i]);
  const regRev = YRS.map((y, i) => { const a = R.range(0.34, 0.6), e = R.range(0.18, 0.34); return splitInt(totRev[i], [a, e, Math.max(0.08, 1 - a - e)].map((x, k, arr) => x / arr.reduce((p, q) => p + q, 0))); });
  const segTot = Math.round(R.range(2, 12) * 10) / 10;
  let sh = [R.int(15, 45)]; let left = 100 - sh[0];
  for (let k = 0; k < 2; k++) { const v = R.int(5, Math.max(5, left - 5 * (2 - k))); sh.push(v); left -= v; }
  sh.push(left);
  if (sh.some((v) => v < 4)) sh = [34, 27, 22, 17];
  const pieNames = [co.name, ...rivals];
  const emp = REGIONS.map(() => { const v6 = R.int(300, 6000); return [v6, Math.round(v6 * R.range(0.8, 1.32))]; });
  const outLines = R.shuffle(co.lines).slice(0, 3);
  const outl = outLines.map(() => { let v = R.range(5, 35); return [0, 1, 2].map((k) => (k ? (v = Math.max(1, v + R.range(-3, 5))) : v)).map((x) => Math.round(x * 10) / 10); });
  const roe = rivals.map(() => [4, 5, 6, 7].map(() => Math.round(R.range(1.2, 30) * 10) / 10));
  const lostLine = co.lines.find((l) => !outLines.includes(l));

  const sheets = [
    {t: 'Income statement', kind: 'table', head: ['Financial year', 'Year 5', 'Year 6', 'Year 7'],
      rows: [...co.lines.map((l, k) => ['Revenue: ' + l, ...rev[k]]), ['Total revenue', ...totRev, 'b'], ...COSTS.map((c, k) => [c, ...cost[k]]), ['Total costs', ...totCost, 'b'], ['Operating profit', ...op, 'b']],
      note: 'All amounts in millions of dollars'},
    {t: 'Market share', kind: 'pie', title: `Segment "${co.seg}", Year 7`, names: pieNames, vals: sh, note: `Total segment revenue: ${segTot.toFixed(1)} billion dollars`},
    {t: 'Employees', kind: 'bars', title: `${co.name}: employees by region`, cats: REGIONS, series: [['Year 6', emp.map((e) => e[0])], ['Year 7', emp.map((e) => e[1])]], unit: ''},
    {t: 'Outlook', kind: 'bars', title: 'Expected market share of product lines (%)', cats: outLines, series: [['FY', outl.map((o) => o[0])], ['FY+1', outl.map((o) => o[1])], ['FY+2', outl.map((o) => o[2])]], unit: '%', dec: 1},
    {t: 'Return on equity', kind: 'table', head: ['Return on equity (%)', 'Year 4', 'Year 5', 'Year 6', 'Year 7'], rows: rivals.map((r, k) => [r, ...roe[k].map((v) => v.toFixed(1))]), note: 'Competitors in the segment'},
    {t: 'Revenue by region', kind: 'table', head: ['Region', 'Year 5', 'Year 6', 'Year 7'], rows: REGIONS.map((g, k) => [g, ...regRev.map((r) => r[k])]), note: 'All amounts in millions of dollars'},
  ];

  // statement makers: each returns {text, a, s, why} or null when it cannot make a clear one
  const yi = () => R.int(0, 2), yPair = () => { const a = R.int(0, 1); return [a, a + 1 + (a === 0 && R() < 0.3 ? 1 : 0)]; };
  const mk = {
    growth(want) {
      const k = R.int(0, 3), [a, b] = yPair(), g = (rev[k][b] - rev[k][a]) / rev[k][a] * 100;
      const up = g >= 0, ag = Math.abs(g);
      let th = want ? Math.floor((ag - 2) / 5) * 5 : Math.ceil((ag + 2) / 5) * 5;
      if (th <= 0) return null;
      return {s: 0, a: want ? 'T' : 'F', text: `Revenue from ${co.lines[k]} ${up ? 'grew' : 'fell'} by more than ${th}% between Year ${YRS[a]} and Year ${YRS[b]}.`,
        why: [`Data sheet 1: ${fmtN(rev[k][a])} → ${fmtN(rev[k][b])} million, a change of ${g.toFixed(1)}%.`, `资料 1：${fmtN(rev[k][a])} → ${fmtN(rev[k][b])} 百万，变化 ${g.toFixed(1)}%。`]};
    },
    costShare(want) {
      const k = R.int(0, 4), y = yi(), c = cost[k][y] / totCost[y];
      const opts = FRACS.filter((f) => (want ? c - f[0] >= 0.02 : f[0] - c >= 0.02));
      if (!opts.length) return null;
      const f = want ? opts[opts.length - 1] : opts[0];
      return {s: 0, a: want ? 'T' : 'F', text: `In Year ${YRS[y]}, ${COSTS[k].toLowerCase()} made up more than ${f[1]} of total costs.`,
        why: [`Data sheet 1: ${fmtN(cost[k][y])} / ${fmtN(totCost[y])} = ${(c * 100).toFixed(1)}%.`, `资料 1：${fmtN(cost[k][y])} / ${fmtN(totCost[y])} = ${(c * 100).toFixed(1)}%（${f[2]}是 ${(f[0] * 100).toFixed(1)}%）。`]};
    },
    ratio(want) {
      const [a, b] = yPair(), ra = totRev[a] / totCost[a], rb = totRev[b] / totCost[b];
      if (Math.abs(ra - rb) / rb < 0.01) return null;
      const hi = ra > rb ? a : b, lo = hi === a ? b : a, [p, q] = want ? [hi, lo] : [lo, hi];
      return {s: 0, a: want ? 'T' : 'F', text: `The ratio of total revenue to total costs was higher in Year ${YRS[p]} than in Year ${YRS[q]}.`,
        why: [`Data sheet 1: Year ${YRS[a]} ${ra.toFixed(3)}, Year ${YRS[b]} ${rb.toFixed(3)}.`, `资料 1：第 ${YRS[a]} 年 ${ra.toFixed(3)}，第 ${YRS[b]} 年 ${rb.toFixed(3)}。`]};
    },
    exact(want) {
      const y = yi(), x = want ? totCost[y] : totCost[y] + R.pick([-20, -10, 10, 20, 100]);
      return {s: 0, a: want ? 'T' : 'F', text: `Total costs in Year ${YRS[y]} were exactly ${fmtN(x)} million dollars.`,
        why: [`Data sheet 1: total costs were ${fmtN(totCost[y])} million.`, `资料 1：总成本是 ${fmtN(totCost[y])} 百万。`]};
    },
    units(want) {
      const k = R.int(0, 3), y = yi(), b = rev[k][y] / 1000;
      const th = want ? Math.ceil(b + 0.15) : Math.floor(b - 0.15);
      if (th <= 0) return null;
      return {s: 0, a: want ? 'T' : 'F', text: `Revenue from ${co.lines[k]} in Year ${YRS[y]} was less than ${th} billion dollars.`,
        why: [`Data sheet 1: ${fmtN(rev[k][y])} million = ${b.toFixed(2)} billion. Watch the units.`, `资料 1：${fmtN(rev[k][y])} 百万 = ${b.toFixed(2)} 十亿。注意单位。`]};
    },
    pieAbs(want) {
      const k = R.int(1, 3), amt = sh[k] / 100 * segTot;
      const th = want ? Math.floor((amt * 0.93) * 10) / 10 : Math.ceil((amt * 1.07) * 10) / 10;
      if (th <= 0) return null;
      return {s: 1, a: want ? 'T' : 'F', text: `${pieNames[k]} earned more than ${th.toFixed(1)} billion dollars in the segment "${co.seg}" in Year 7.`,
        why: [`Data sheet 2: ${sh[k]}% × ${segTot.toFixed(1)} billion = ${amt.toFixed(2)} billion.`, `资料 2：${sh[k]}% × ${segTot.toFixed(1)} 十亿 = ${amt.toFixed(2)} 十亿。`]};
    },
    pieCmp(want) {
      const [x, y] = R.shuffle([1, 2, 3]).slice(0, 2), d = sh[0] - (sh[x] + sh[y]);
      if (Math.abs(d) < 2 || (d > 0) !== want) return null;
      return {s: 1, a: want ? 'T' : 'F', text: `${poss(co.name)} market share in the segment is larger than the combined share of ${pieNames[x]} and ${pieNames[y]}.`,
        why: [`Data sheet 2: ${sh[0]}% vs ${sh[x]}% + ${sh[y]}% = ${sh[x] + sh[y]}%.`, `资料 2：${sh[0]}% 对 ${sh[x]}% + ${sh[y]}% = ${sh[x] + sh[y]}%。`]};
    },
    empGrow(want) {
      const k = R.int(0, 2), d = emp[k][1] - emp[k][0];
      if (d <= 40) return null;
      const th = want ? Math.floor((d * 0.9) / 10) * 10 : Math.ceil((d * 1.1) / 10) * 10;
      return {s: 2, a: want ? 'T' : 'F', text: `The number of employees in ${regT(k)} rose by more than ${fmtN(th)} from Year 6 to Year 7.`,
        why: [`Data sheet 3: ${fmtN(emp[k][0])} → ${fmtN(emp[k][1])}, a rise of ${fmtN(d)}.`, `资料 3：${fmtN(emp[k][0])} → ${fmtN(emp[k][1])}，增加 ${fmtN(d)}。`]};
    },
    empCmp(want) {
      const k = R.int(0, 2), o = [0, 1, 2].filter((x) => x !== k), y = R.int(0, 1), d = emp[k][y] - (emp[o[0]][y] + emp[o[1]][y]);
      if (Math.abs(d) < 30 || (d > 0) !== want) return null;
      return {s: 2, a: want ? 'T' : 'F', text: `In Year ${6 + y}, ${regT(k)} had more employees than ${regT(o[0])} and ${regT(o[1])} combined.`,
        why: [`Data sheet 3: ${fmtN(emp[k][y])} vs ${fmtN(emp[o[0]][y])} + ${fmtN(emp[o[1]][y])} = ${fmtN(emp[o[0]][y] + emp[o[1]][y])}.`, `资料 3：${fmtN(emp[k][y])} 对 ${fmtN(emp[o[0]][y])} + ${fmtN(emp[o[1]][y])} = ${fmtN(emp[o[0]][y] + emp[o[1]][y])}。`]};
    },
    outPts(want) {
      const k = R.int(0, 2), d = outl[k][2] - outl[k][0];
      if (d <= 0.6) return null;
      const th = want ? Math.floor((d - 0.5) * 2) / 2 : Math.ceil((d + 0.5) * 2) / 2;
      if (th <= 0) return null;
      return {s: 3, a: want ? 'T' : 'F', text: `The market share of ${outLines[k]} is expected to rise by more than ${th} percentage points from FY to FY+2.`,
        why: [`Data sheet 4: ${pct1(outl[k][0])}% → ${pct1(outl[k][2])}%, +${d.toFixed(1)} percentage points.`, `资料 4：${pct1(outl[k][0])}% → ${pct1(outl[k][2])}%，增加 ${d.toFixed(1)} 个百分点。`]};
    },
    outRel(want) {
      const k = R.int(0, 2), g = (outl[k][2] - outl[k][0]) / outl[k][0] * 100;
      if (g <= 3) return null;
      const th = want ? Math.floor((g - 2) / 5) * 5 : Math.ceil((g + 2) / 5) * 5;
      if (th <= 0) return null;
      return {s: 3, a: want ? 'T' : 'F', text: `The market share of ${outLines[k]} is expected to grow by more than ${th}% from FY to FY+2.`,
        why: [`Data sheet 4: ${pct1(outl[k][0])} → ${pct1(outl[k][2])} is a relative rise of ${g.toFixed(1)}% (not percentage points).`, `资料 4：${pct1(outl[k][0])} → ${pct1(outl[k][2])}，相对增长 ${g.toFixed(1)}%（问的是百分比，不是百分点）。`]};
    },
    roeMul(want) {
      const k = R.int(0, 2), [a, b] = R.shuffle([0, 1, 2, 3]).slice(0, 2), r = roe[k][a] / roe[k][b];
      if (r < 1.3) return null;
      const opts = [1.5, 2, 3, 4, 5, 10].filter((m) => (want ? r > m * 1.08 : m > r * 1.08));
      if (!opts.length) return null;
      const m = want ? opts[opts.length - 1] : opts[0];
      return {s: 4, a: want ? 'T' : 'F', text: `${poss(rivals[k])} return on equity in Year ${4 + a} was more than ${m} times as high as in Year ${4 + b}.`,
        why: [`Data sheet 5: ${roe[k][a].toFixed(1)} / ${roe[k][b].toFixed(1)} = ${r.toFixed(2)} times.`, `资料 5：${roe[k][a].toFixed(1)} / ${roe[k][b].toFixed(1)} = ${r.toFixed(2)} 倍。`]};
    },
    region(want) {
      const k = R.int(0, 2), y = yi(), c = regRev[y][k] / totRev[y];
      const opts = FRACS.filter((f) => (want ? c - f[0] >= 0.02 : f[0] - c >= 0.02));
      if (!opts.length) return null;
      const f = want ? opts[opts.length - 1] : opts[0];
      return {s: 5, a: want ? 'T' : 'F', text: `In Year ${YRS[y]}, more than ${f[1]} of total revenue came from ${regT(k)}.`,
        why: [`Data sheet 6: ${fmtN(regRev[y][k])} / ${fmtN(totRev[y])} = ${(c * 100).toFixed(1)}%.`, `资料 6：${fmtN(regRev[y][k])} / ${fmtN(totRev[y])} = ${(c * 100).toFixed(1)}%。`]};
    },
    sum2(want) {
      const [p, q] = R.shuffle([0, 1, 2, 3]).slice(0, 2), y = yi(), s = rev[p][y] + rev[q][y];
      const th = want ? Math.floor(s * 0.95 / 100) * 100 : Math.ceil(s * 1.05 / 100) * 100;
      return {s: 0, a: want ? 'T' : 'F', text: `In Year ${YRS[y]}, ${co.lines[p]} and ${co.lines[q]} together brought in more than ${fmtN(th)} million dollars.`,
        why: [`Data sheet 1: ${fmtN(rev[p][y])} + ${fmtN(rev[q][y])} = ${fmtN(s)} million.`, `资料 1：${fmtN(rev[p][y])} + ${fmtN(rev[q][y])} = ${fmtN(s)} 百万。`]};
    },
    opUp(want) {
      const [a, b] = yPair(), up = op[b] > op[a];
      if (op[a] === op[b] || up !== want) return null;
      return {s: 0, a: want ? 'T' : 'F', text: `Operating profit was higher in Year ${YRS[b]} than in Year ${YRS[a]}.`,
        why: [`Data sheet 1: ${fmtN(op[a])} → ${fmtN(op[b])} million.`, `资料 1：${fmtN(op[a])} → ${fmtN(op[b])} 百万。`]};
    },
  };
  // statements the sheets cannot settle
  const cs = [
    () => ({s: 0, text: `Operating profit in Year 8 will be higher than in Year 7.`, why: ['No sheet gives a profit forecast; the outlook covers market shares only.', '没有资料预测利润；展望只讲市场份额。']}),
    () => { const k = R.int(0, 3); return {s: 0, text: `Revenue from ${co.lines[k]} was lower in Year 4 than in Year 5.`, why: ['The income statement starts in Year 5.', '利润表从第 5 年开始，没有第 4 年。']}; },
    () => { const l = co.lines[3]; return {s: 1, text: `${co.name} has a market share above 20% in the ${l.toLowerCase()} market.`, why: [`Data sheet 2 covers only the segment "${co.seg}".`, `资料 2 只给了"${co.seg}"这一个细分市场。`]}; },
    () => { const k = R.int(0, 3); const up = rev[k][2] > rev[k][1]; return {s: 0, text: `The ${up ? 'rise' : 'fall'} in ${co.lines[k]} revenue from Year 6 to Year 7 was caused by ${up ? 'higher' : 'lower'} prices.`, why: ['The sheets show amounts, not causes.', '资料只有数字，没有原因。']}; },
    () => ({s: 2, text: `Personnel costs per employee rose from Year 5 to Year 6.`, why: ['Employee numbers are given only for Years 6 and 7.', '员工人数只有第 6、7 年的。']}),
    () => { const k = R.int(1, 3); return {s: 1, text: `${pieNames[k]} had higher total revenue than ${co.name} in Year 7.`, why: ['Only shares of one segment are given, not total revenue of competitors.', '只给了一个细分市场的份额，没有竞争对手的总收入。']}; },
    () => { const k = R.int(0, 2); return {s: 4, text: `${poss(co.name)} return on equity in Year 6 was higher than ${poss(rivals[k])}.`, why: [`Data sheet 5 shows competitors only, not ${co.name}.`, `资料 5 只有竞争对手，没有 ${co.name} 自己的。`]}; },
    () => ({s: 3, text: `The market share of ${lostLine} is expected to rise from FY to FY+2.`, why: [`Data sheet 4 has no forecast for ${lostLine}.`, `资料 4 没有 ${lostLine} 的预测。`]}),
    () => ({s: 1, text: `${poss(co.name)} market share in the segment "${co.seg}" was higher in Year 7 than in Year 6.`, why: ['Data sheet 2 shows Year 7 only.', '资料 2 只有第 7 年。']}),
  ];
  const tfKeys = Object.keys(mk), used = new Set(), out = [];
  for (const want of R.shuffle([true, true, true, true, true, true, false, false, false, false, false, false])) {
    for (let tries = 0; tries < 60; tries++) {
      const key = R.pick(tfKeys);
      if (used.has(key) && tries < 40) continue;
      const st = mk[key](want);
      if (st && !out.some((o) => o.text === st.text)) { out.push(st); used.add(key); break; }
    }
  }
  for (const f of R.shuffle(cs).slice(0, 18 - out.length)) out.push({...f(), a: 'C'});
  return {co: co.name, sheets, q: R.shuffle(out).slice(0, 18)};
}

// ---------- verbal reasoning ----------
function genVerbal(seed) {
  const R = rng(seed);
  let n = 0;
  try { n = +(localStorage.getItem('sg-smuat-vn') || 0); } catch (e) { n = 0; }
  const c = VERBAL[n % VERBAL.length];
  try { localStorage.setItem('sg-smuat-vn', String(n + 1)); } catch (e) { /* private mode */ }
  return {co: c.co, sheets: c.sheets.map(([t, text]) => ({t, kind: 'text', text})), q: R.shuffle(c.q.map(([text, a, s, why]) => ({text, a, s, why})))};
}

// ---------- inductive-logical reasoning ----------
// a table = 9 cells of a 3x3 grid drawn as a diamond. cell i = row r, column c (i = 3r + c); on screen x = c - r, y = r + c
const LET = 'ABCDEFGHJKLMNPQRSTUVWXYZ', VOW = 'AEU', CON = LET.split('').filter((ch) => !VOW.includes(ch)).join(''), DIG = '123456789';
const isD = (ch) => /\d/.test(ch);
const CORNERS = [0, 2, 6, 8], XSH = [1, 3, 4, 5, 7], PLUS = [0, 2, 4, 6, 8], MIDROW = [2, 4, 6], ROW2 = [1, 3], ROW4 = [5, 7];
const nD = (t) => t.filter(isD).length;
const sumOf = (t, idx) => idx.reduce((a, i) => a + (isD(t[i]) ? +t[i] : 0), 0);
const maxLetterRep = (t) => { const m = {}; let x = 0; for (const ch of t) if (!isD(ch)) x = Math.max(x, (m[ch] = (m[ch] || 0) + 1)); return x; };
function fill(R, pDigit) { return Array.from({length: 9}, () => (R() < pDigit ? R.pick(DIG) : R.pick(LET))); }
const RULES = [
  {id: 'noDigit', lv: 1, A: ['Letters only', '只有字母'], B: ['Exactly one number', '正好一个数字'], p: (t) => nD(t) === 0,
    g: (R, a) => { const t = fill(R, 0); if (!a) t[R.int(0, 8)] = R.pick(DIG); return t; }},
  {id: 'onlyDigits', lv: 1, A: ['Numbers only', '只有数字'], B: ['Letters and numbers mixed', '字母数字混合'], p: (t) => nD(t) === 9,
    g: (R, a) => { const t = fill(R, 1); if (!a) for (const i of R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, R.int(2, 5))) t[i] = R.pick(LET); return t; }},
  {id: 'corners', lv: 1, A: ['All four corners are letters', '四个角都是字母'], B: ['At least one corner is a number', '至少一个角是数字'], p: (t) => CORNERS.every((i) => !isD(t[i])),
    g: (R, a) => { const t = fill(R, 0.45); if (a) CORNERS.forEach((i) => { t[i] = R.pick(LET); }); else for (const i of R.shuffle(CORNERS).slice(0, R.int(1, 2))) t[i] = R.pick(DIG); return t; }},
  {id: 'moreLet', lv: 1, A: ['More letters than numbers', '字母比数字多'], B: ['More numbers than letters', '数字比字母多'], p: (t) => nD(t) < 4.5,
    g: (R, a) => { const k = a ? R.int(1, 3) : R.int(6, 8), t = fill(R, 0); for (const i of R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, k)) t[i] = R.pick(DIG); return t; }},
  {id: 'topBottom', lv: 1, A: ['Top and bottom cells are the same', '最上和最下的格子一样'], B: ['Top and bottom cells differ', '最上和最下的格子不一样'], p: (t) => t[0] === t[8],
    g: (R, a) => { const t = fill(R, 0.4); if (a) t[8] = t[0]; else while (t[8] === t[0]) t[8] = R.pick(LET + DIG); return t; }},
  {id: 'evenD', lv: 2, A: ['An even number of numbers', '数字的个数是偶数'], B: ['An odd number of numbers', '数字的个数是奇数'], p: (t) => nD(t) % 2 === 0,
    g: (R, a) => { let k = R.int(1, 8); if ((k % 2 === 0) !== a) k += k < 8 ? 1 : -1; const t = fill(R, 0); for (const i of R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, k)) t[i] = R.pick(DIG); return t; }},
  {id: 'four', lv: 2, A: ['One letter appears exactly 4 times', '有一个字母正好出现 4 次'], B: ['No letter appears more than twice', '没有字母出现超过 2 次'], p: (t) => maxLetterRep(t) === 4,
    g: (R, a) => { for (;;) { const t = fill(R, 0.35); if (a) { const ch = R.pick(LET); for (const i of R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4)) t[i] = ch; } if (a ? maxLetterRep(t) === 4 && t.filter((x) => x === t.find((y) => t.filter((z) => z === y).length === 4)).length === 4 : maxLetterRep(t) <= 2) return t; } }},
  {id: 'xLet', lv: 2, A: ['The X (both diagonals) is all letters', 'X 形（两条斜线）全是字母'], B: ['The X has a number', 'X 形上有数字'], p: (t) => XSH.every((i) => !isD(t[i])),
    g: (R, a) => { const t = fill(R, 0.5); if (a) { XSH.forEach((i) => { t[i] = R.pick(LET); }); t[R.pick(CORNERS)] = R.pick(DIG); } else for (const i of R.shuffle(XSH).slice(0, R.int(1, 2))) t[i] = R.pick(DIG); return t; }},
  {id: 'plusD', lv: 2, A: ['The + (corners and centre) is all numbers', '十字形（四角和中心）全是数字'], B: ['The + has a letter', '十字形上有字母'], p: (t) => PLUS.every((i) => isD(t[i])),
    g: (R, a) => { const t = fill(R, 0.4); if (a) { PLUS.forEach((i) => { t[i] = R.pick(DIG); }); t[R.pick(XSH.filter((i) => i !== 4))] = R.pick(LET); } else { PLUS.forEach((i) => { t[i] = R.pick(DIG); }); t[R.pick(PLUS)] = R.pick(LET); } return t; }},
  {id: 'vowel', lv: 2, A: ['The centre is a vowel (A, E, U)', '中心是元音（A、E、U）'], B: ['The centre is a consonant', '中心是辅音'], p: (t) => VOW.includes(t[4]),
    g: (R, a) => { const t = fill(R, 0.4); t[4] = a ? R.pick(VOW) : R.pick(CON); return t; }},
  {id: 'midRow', lv: 2, A: ['The middle row (left, centre, right) is all numbers', '中间一行（左、中、右）全是数字'], B: ['The middle row has a letter', '中间一行有字母'], p: (t) => MIDROW.every((i) => isD(t[i])),
    g: (R, a) => { const t = fill(R, 0.4); MIDROW.forEach((i) => { t[i] = R.pick(DIG); }); if (!a) t[R.pick(MIDROW)] = R.pick(LET); return t; }},
  {id: 'rows', lv: 3, A: ['Numbers in row 2 add up to less than row 4', '第 2 行数字之和小于第 4 行'], B: ['Numbers in row 2 add up to more than row 4', '第 2 行数字之和大于第 4 行'], p: (t) => sumOf(t, ROW2) < sumOf(t, ROW4),
    g: (R, a) => { for (;;) { const t = fill(R, 0.3); [...ROW2, ...ROW4].forEach((i) => { t[i] = R.pick(DIG); }); const d = sumOf(t, ROW2) - sumOf(t, ROW4); if (d !== 0 && (d < 0) === a) return t; } }},
  {id: 'mirror', lv: 3, A: ['Left and right halves mirror each other', '左右两半互为镜像'], B: ['Not mirrored left to right', '左右不对称'], p: (t) => t[1] === t[3] && t[2] === t[6] && t[5] === t[7],
    g: (R, a) => { const t = fill(R, 0.4); t[3] = t[1]; t[6] = t[2]; t[7] = t[5]; if (!a) { const [x, y] = R.pick([[1, 3], [2, 6], [5, 7]]); while (t[y] === t[x]) t[y] = R.pick(LET + DIG); } return t; }},
  {id: 'allEven', lv: 3, A: ['Every number is even', '所有数字都是偶数'], B: ['At least one number is odd', '至少一个数字是奇数'], p: (t) => t.filter(isD).every((d) => +d % 2 === 0),
    g: (R, a) => { const t = fill(R, 0); const idx = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, R.int(3, 5)); idx.forEach((i) => { t[i] = R.pick('2468'); }); if (!a) t[R.pick(idx)] = R.pick('13579'); return t; }},
  {id: 'sumEven', lv: 3, A: ['The numbers add up to an even total', '数字加起来是偶数'], B: ['The numbers add up to an odd total', '数字加起来是奇数'], p: (t) => sumOf(t, [0, 1, 2, 3, 4, 5, 6, 7, 8]) % 2 === 0,
    g: (R, a) => { for (;;) { const t = fill(R, 0); R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, R.int(3, 5)).forEach((i) => { t[i] = R.pick(DIG); }); if ((sumOf(t, [0, 1, 2, 3, 4, 5, 6, 7, 8]) % 2 === 0) === a) return t; } }},
];
function genItem(R, rule) {
  for (let tries = 0; tries < 400; tries++) {
    const nA = R.pick([2, 3, 3, 4]), labels = R.shuffle([...Array(nA).fill(true), ...Array(6 - nA).fill(false)]);
    const ex = labels.map((a) => ({t: rule.g(R, a), a}));
    let tl = [0, 1, 2, 3].map(() => R() < 0.5);
    if (tl.every((x) => x) || tl.every((x) => !x)) tl[R.int(0, 3)] = !tl[0];
    const ts = tl.map((a) => ({t: rule.g(R, a), a}));
    if ([...ex, ...ts].some((x) => rule.p(x.t) !== x.a)) continue;
    // reject if another rule also splits the examples but sorts a new table differently
    const clash = RULES.some((q) => q !== rule && [false, true].some((flip) => ex.every((x) => (q.p(x.t) !== flip) === x.a) && ts.some((x) => (q.p(x.t) !== flip) !== x.a)));
    if (clash) continue;
    return {rule: rule.id, A: rule.A, B: rule.B, lv: rule.lv, ex, ts};
  }
  return null;
}
function genLogical(seed) {
  const R = rng(seed), by = (lv) => R.shuffle(RULES.filter((r) => r.lv === lv));
  const plan = [...by(1).slice(0, 3), ...by(2).slice(0, 5), ...by(3).slice(0, 4)];
  return {items: plan.map((r) => genItem(R, r) || genItem(R, RULES[0]))};
}

// ---------- drawing ----------
function diamond(t, size = 112) {
  // grid cell (r, c) sits at x = c - r, y = r + c; the outline runs from (0,-1) to (3,2), (0,5), (-3,2)
  const s = size / 6.6, pad = (size - 6 * s) / 2, X = (x) => (size / 2 + x * s).toFixed(1), Y = (y) => (pad + (y + 1) * s).toFixed(1);
  let g = '';
  for (const k of [-0.5, 0.5, 1.5, 2.5]) {
    g += `<line x1="${X(k + 0.5)}" y1="${Y(k - 0.5)}" x2="${X(k - 2.5)}" y2="${Y(k + 2.5)}"/>`;
    g += `<line x1="${X(-0.5 - k)}" y1="${Y(k - 0.5)}" x2="${X(2.5 - k)}" y2="${Y(k + 2.5)}"/>`;
  }
  const txt = t.map((ch, i) => { const r = Math.floor(i / 3), c = i % 3; return `<text x="${X(c - r)}" y="${Y(r + c)}">${esc(ch)}</text>`; }).join('');
  return `<svg class="dm" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><g class="gl">${g}</g><g class="tx" font-size="${(s * 0.95).toFixed(1)}">${txt}</g></svg>`;
}
function tableHtml(sh) {
  return `<div class="scroll"><table class="ds"><thead><tr>${sh.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sh.rows.map((r) => {
    const b = r[r.length - 1] === 'b', cells = b ? r.slice(0, -1) : r;
    return `<tr${b ? ' class="b"' : ''}>${cells.map((v, k) => `<td${k ? ' class="n"' : ''}>${esc(typeof v === 'number' ? fmtN(v) : v)}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div>${sh.note ? `<p class="dnote">${esc(sh.note)}</p>` : ''}`;
}
const PAL = ['#0d7680', '#c4572e', '#7a5fa8', '#c69200'];
function pieHtml(sh) {
  const W = 300, cx = 110, cy = 110, r = 92; let a0 = -Math.PI / 2, paths = '', labels = '';
  const tot = sh.vals.reduce((a, b) => a + b, 0);
  sh.vals.forEach((v, k) => {
    const a1 = a0 + v / tot * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0;
    paths += `<path d="M${cx},${cy} L${(cx + r * Math.cos(a0)).toFixed(1)},${(cy + r * Math.sin(a0)).toFixed(1)} A${r},${r} 0 ${large} 1 ${(cx + r * Math.cos(a1)).toFixed(1)},${(cy + r * Math.sin(a1)).toFixed(1)} Z" fill="${PAL[k]}" stroke="var(--panel)" stroke-width="2"/>`;
    const am = (a0 + a1) / 2;
    labels += `<text x="${(cx + r * 0.62 * Math.cos(am)).toFixed(1)}" y="${(cy + r * 0.62 * Math.sin(am) + 5).toFixed(1)}" class="pl">${v}%</text>`;
    a0 = a1;
  });
  const legend = sh.names.map((n, k) => `<li><i style="background:${PAL[k]}"></i>${esc(n)}</li>`).join('');
  return `<p class="dtitle">${esc(sh.title)}</p><div class="pie"><svg viewBox="0 0 ${W - 80} 220" width="220" height="220" role="img" aria-label="pie chart">${paths}${labels}</svg><ul class="lg">${legend}</ul></div><p class="dnote">${esc(sh.note)}</p>`;
}
function barsHtml(sh) {
  const W = 520, H = 250, pad = 34, n = sh.cats.length, m = sh.series.length, max = Math.max(...sh.series.flatMap((s) => s[1])) * 1.15;
  const gw = (W - pad * 2) / n, bw = Math.min(40, (gw - 20) / m);
  let g = '';
  sh.cats.forEach((c, i) => {
    sh.series.forEach(([nm, vals], k) => {
      const v = vals[i], h = (v / max) * (H - 70), x = pad + i * gw + (gw - bw * m) / 2 + k * bw, y = H - 40 - h;
      g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${h.toFixed(1)}" fill="${PAL[k]}"/><text x="${(x + bw / 2 - 1.5).toFixed(1)}" y="${(y - 4).toFixed(1)}" class="bl">${sh.dec ? v.toFixed(sh.dec) : fmtN(v)}</text>`;
    });
    g += `<text x="${(pad + i * gw + gw / 2).toFixed(1)}" y="${H - 20}" class="bc">${esc(c)}</text>`;
  });
  const legend = sh.series.map(([nm], k) => `<li><i style="background:${PAL[k]}"></i>${esc(nm)}</li>`).join('');
  return `<p class="dtitle">${esc(sh.title)}</p><div class="scroll"><svg viewBox="0 0 ${W} ${H}" class="bars" role="img" aria-label="bar chart"><line x1="${pad}" y1="${H - 40}" x2="${W - pad}" y2="${H - 40}" class="ax"/>${g}</svg></div><ul class="lg row">${legend}</ul>`;
}
function sheetHtml(sh) {
  if (sh.kind === 'table') return tableHtml(sh);
  if (sh.kind === 'pie') return pieHtml(sh);
  if (sh.kind === 'bars') return barsHtml(sh);
  return `<p class="vtext">${esc(sh.text)}</p>`;
}

// ---------- the test runner ----------
const PARTS = {num: {min: 6, n: 18, en: 'Numerical reasoning', zh: '数字推理'}, verb: {min: 6, n: 18, en: 'Verbal reasoning', zh: '文字推理'}, ind: {min: 12, n: 12, en: 'Inductive-logical reasoning', zh: '图形规律'}};
const ANS = {T: ['True', '对'], F: ['False', '错'], C: ['Cannot say', '无法判断']};
let ST = null; // {queue, mode, results, cur: {part, data, ans, idx, sheet, t0, end, timer}}

function startTest(parts, mode) {
  ST = {queue: parts.slice(), mode, results: [], seed: (Date.now() ^ (Math.random() * 1e9)) >>> 0};
  nextPart();
}
function nextPart() {
  clearInterval(ST.cur && ST.cur.timer);
  const part = ST.queue.shift();
  if (!part) return showResults();
  const seed = (ST.seed + ST.results.length * 7919) >>> 0;
  const data = part === 'num' ? genNumerical(seed) : part === 'verb' ? genVerbal(seed) : genLogical(seed);
  const n = part === 'ind' ? data.items.length : data.q.length;
  ST.cur = {part, data, ans: Array(n).fill(null), idx: 0, sheet: 0, t0: Date.now(), checked: Array(n).fill(false), times: Array(n).fill(0), seen: Date.now()};
  if (part === 'ind') ST.cur.ans = data.items.map(() => [null, null, null, null]);
  if (ST.mode === 'exam') {
    ST.cur.end = Date.now() + PARTS[part].min * 60000;
    ST.cur.timer = setInterval(tick, 500);
  }
  $('start').hidden = true; $('results').hidden = true; $('run').hidden = false;
  renderRun(); tick();
  window.scrollTo(0, 0);
}
function tick() {
  if (!ST || !ST.cur) return;
  const el = $('timer');
  if (ST.mode !== 'exam') { el.textContent = L('Practice: no time limit', '练习：不限时'); return; }
  const left = Math.max(0, ST.cur.end - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
  el.textContent = `${m}:${String(s).padStart(2, '0')}`;
  el.classList.toggle('low', left < 60000);
  if (left <= 0) finishPart(true);
}
function logTime() { const c = ST.cur; c.times[c.idx] += Date.now() - c.seen; c.seen = Date.now(); }
function go(i) { const c = ST.cur, n = c.ans.length; logTime(); c.idx = Math.max(0, Math.min(n - 1, i)); renderRun(); }
function answered(c, i) { return c.part === 'ind' ? c.ans[i].every((x) => x != null) : c.ans[i] != null; }
function renderRun() {
  const c = ST.cur, P = PARTS[c.part], n = c.ans.length;
  $('runtitle').textContent = `${L(P.en, P.zh)} · ${c.idx + 1} / ${n}`;
  $('runpart').textContent = ST.queue.length || ST.results.length ? L(`Part ${ST.results.length + 1} of ${ST.results.length + 1 + ST.queue.length}`, `第 ${ST.results.length + 1} 部分，共 ${ST.results.length + 1 + ST.queue.length} 部分`) : '';
  $('navgrid').innerHTML = c.ans.map((a, i) => `<button type="button" data-go="${i}" class="${i === c.idx ? 'cur' : answered(c, i) ? 'done' : ''}" aria-label="${L('Question', '第')} ${i + 1}">${i + 1}</button>`).join('');
  $('prev').disabled = c.idx === 0;
  $('next').textContent = c.idx === n - 1 ? L('Finish this part', '交卷') : L('Next', '下一题');
  if (c.part === 'ind') return renderInd();
  const d = c.data, q = d.q[c.idx];
  const tabs = d.sheets.map((s, k) => `<button type="button" role="tab" aria-selected="${k === c.sheet}" data-sheet="${k}">${k + 1}. ${esc(s.t)}</button>`).join('');
  const done = c.checked[c.idx];
  $('runbody').innerHTML = `<div class="case"><div class="sheets"><p class="co">${esc(d.co)}</p><div class="tabs" role="tablist">${tabs}</div><div class="sheet" role="tabpanel">${sheetHtml(d.sheets[c.sheet])}</div></div>
    <div class="stmt"><p class="lbl">${L('Statement', '题目')} ${c.idx + 1}</p><p class="st">${esc(q.text)}</p>
    <div class="ans">${['T', 'F', 'C'].map((k) => `<button type="button" data-ans="${k}" class="${c.ans[c.idx] === k ? 'on' : ''}${done ? (k === q.a ? ' right' : c.ans[c.idx] === k ? ' wrong' : '') : ''}" ${done ? 'disabled' : ''}>${esc(ANS[k][0])}${ZH() ? `<small>${ANS[k][1]}</small>` : ''}</button>`).join('')}</div>
    ${ST.mode === 'practice' ? (done ? `<p class="why ${c.ans[c.idx] === q.a ? 'ok' : 'bad'}"><b>${c.ans[c.idx] === q.a ? L('Right.', '答对了。') : L('Answer: ', '答案：') + ANS[q.a][ZH() ? 1 : 0] + '。'}</b> ${esc(L(q.why[0], q.why[1]))}</p>` : `<button type="button" class="btn" id="check" ${c.ans[c.idx] ? '' : 'disabled'}>${L('Check answer', '看答案')}</button>`) : ''}
    <p class="hint">${L('Answer from the data sheets only. Cannot say = the sheets do not settle it.', '只按资料判断。无法判断＝资料不足以确定对错。')}</p></div></div>`;
}
function renderInd() {
  const c = ST.cur, it = c.data.items[c.idx], done = c.checked[c.idx];
  const exs = it.ex.map((x) => `<div class="tb"><span class="mk ${x.a ? 'gold' : 'off'}"></span>${diamond(x.t)}<span class="mk ${x.a ? 'off' : 'blue'}"></span></div>`).join('');
  const ts = it.ts.map((x, k) => {
    const a = c.ans[c.idx][k], cls = (side) => `${a === side ? 'on' : ''}${done ? (x.a === side ? ' right' : a === side ? ' wrong' : '') : ''}`;
    return `<div class="tb"><button type="button" class="pick gold ${cls(true)}" data-ind="${k}" data-side="1" aria-label="${L('Gold group', '金色组')}" ${done ? 'disabled' : ''}></button>${diamond(x.t)}<button type="button" class="pick blue ${cls(false)}" data-ind="${k}" data-side="0" aria-label="${L('Blue group', '蓝色组')}" ${done ? 'disabled' : ''}></button></div>`;
  }).join('');
  $('runbody').innerHTML = `<div class="ind"><p class="hint">${L('Tables marked above (gold) follow one rule, tables marked below (blue) another. Put each table at the bottom into a group: click the circle above for gold or below for blue.', '上面有标记（金色）的表格符合一条规则，下面有标记（蓝色）的符合另一条。把下面 4 个表格分组：点上方圆圈是金色组，点下方是蓝色组。')}</p>
    <div class="exrow">${exs}</div><hr><div class="exrow test">${ts}</div>
    ${ST.mode === 'practice' ? (done ? `<p class="why ${it.ts.every((x, k) => c.ans[c.idx][k] === x.a) ? 'ok' : 'bad'}"><b>${L('Rule: ', '规则：')}</b>${esc(L(`Gold: ${it.A[0]}. Blue: ${it.B[0]}.`, `金色：${it.A[1]}；蓝色：${it.B[1]}。`))}</p>` : `<button type="button" class="btn" id="check" ${answered(c, c.idx) ? '' : 'disabled'}>${L('Check answer', '看答案')}</button>`) : ''}</div>`;
}
function finishPart(timeUp) {
  const c = ST.cur;
  if (!c || c.finished) return;
  c.finished = true; logTime(); clearInterval(c.timer);
  let right = 0, wrong = 0, blank = 0;
  const review = [];
  if (c.part === 'ind') c.data.items.forEach((it, i) => {
    const a = c.ans[i], full = a.every((x) => x != null), ok = full && it.ts.every((x, k) => a[k] === x.a);
    if (!full) blank++; else if (ok) right++; else wrong++;
    review.push({i, it, a, ok, full});
  });
  else c.data.q.forEach((q, i) => {
    const a = c.ans[i];
    if (a == null) blank++; else if (a === q.a) right++; else wrong++;
    review.push({i, q, a});
  });
  const res = {part: c.part, right, wrong, blank, n: c.ans.length, net: right - wrong * 0.5, secs: Math.round((Date.now() - c.t0) / 1000), timeUp, review, data: c.data};
  ST.results.push(res);
  try {
    const h = JSON.parse(localStorage.getItem(HKEY) || '[]');
    h.push({at: Date.now(), part: c.part, mode: ST.mode, right, wrong, blank, n: res.n, net: res.net, secs: res.secs});
    localStorage.setItem(HKEY, JSON.stringify(h.slice(-60)));
  } catch (e) { /* private mode */ }
  if (ST.queue.length) {
    $('runbody').innerHTML = `<div class="between"><h2>${timeUp ? L('Time is up for this part.', '这部分时间到了。') : L('Part finished.', '这部分做完了。')}</h2><p>${L('Take a breath. The next part starts when you click.', '休息一下，点下面开始下一部分。')}</p><button type="button" class="btn pri" id="nextpart">${L('Start the next part', '开始下一部分')}</button></div>`;
    $('navgrid').innerHTML = ''; $('timer').textContent = '';
  } else showResults();
}
function showResults() {
  $('run').hidden = true; $('results').hidden = false; $('start').hidden = true;
  const rs = ST.results;
  const rows = rs.map((r) => {
    const P = PARTS[r.part], acc = r.right + r.wrong ? Math.round(r.right / (r.right + r.wrong) * 100) : 0, per = r.right + r.wrong ? Math.round(r.secs / (r.right + r.wrong)) : 0;
    return `<tr><td>${esc(L(P.en, P.zh))}</td><td class="n"><b>${r.net % 1 ? r.net.toFixed(1) : r.net}</b> / ${r.n}</td><td class="n">${r.right}</td><td class="n">${r.wrong}</td><td class="n">${r.blank}</td><td class="n">${acc}%</td><td class="n">${per ? per + L(' s', ' 秒') : '—'}</td></tr>`;
  }).join('');
  const advice = rs.map((r) => {
    const P = PARTS[r.part], acc = r.right + r.wrong ? r.right / (r.right + r.wrong) : 0, target = r.part === 'ind' ? 60 : 20, per = r.right + r.wrong ? r.secs / (r.right + r.wrong) : 0;
    const tips = [];
    if (r.right + r.wrong && acc < 0.7) tips.push(L('accuracy is under 70%, so wrong answers are eating your points: slow down and skip the ones you cannot narrow down', '正确率不到 70%，错题在扣你的分：放慢一点，没把握的跳过'));
    if (r.blank > r.n / 2 && ST.mode === 'exam') tips.push(L('more than half left blank: practise speed, aim for about ' + target + ' seconds a question', '一半以上没做：练速度，目标每题约 ' + target + ' 秒'));
    if (per && per > target * 1.5 && ST.mode === 'exam') tips.push(L(`you spent about ${Math.round(per)} seconds a question against ${target} in the real test`, `你平均每题约 ${Math.round(per)} 秒，真实考试节奏是 ${target} 秒`));
    if (!tips.length) tips.push(L('good balance of speed and accuracy; keep practising with new sets', '速度和正确率都不错，继续用新题练'));
    return `<li><b>${esc(L(P.en, P.zh))}</b>${L(': ', '：')}${esc(tips.join(L('; ', '；')))}${L('.', '。')}</li>`;
  }).join('');
  $('resbody').innerHTML = `<div class="scroll"><table class="res"><thead><tr><th>${L('Part', '部分')}</th><th class="n">${L('Net score', '净分')}</th><th class="n">${L('Right', '对')}</th><th class="n">${L('Wrong (−0.5)', '错（−0.5）')}</th><th class="n">${L('Blank', '空')}</th><th class="n">${L('Accuracy', '正确率')}</th><th class="n">${L('Time per answer', '每题用时')}</th></tr></thead><tbody>${rows}</tbody></table></div>
    <ul class="adv">${advice}</ul>
    <p class="small mute">${L('SMU reports a T-score out of 80 (MITB needs 56, MiM calls 55 competitive). It compares you with other test-takers, so this practice score cannot be turned into it exactly; use it to train speed and accuracy.', 'SMU 给的是 T 分数，满分 80（MITB 要 56，MiM 说 55 有竞争力），是和其他考生比出来的，所以练习分不能精确换算；用它练速度和正确率。')}</p>
    <h3>${L('Review every question', '逐题复盘')}</h3>${rs.map(reviewHtml).join('')}`;
  renderHistory();
  window.scrollTo(0, 0);
}
function reviewHtml(r) {
  const P = PARTS[r.part];
  if (r.part === 'ind') return `<details class="rv" open><summary>${esc(L(P.en, P.zh))}</summary>${r.review.map((x) => `<div class="rvq ${x.ok ? 'ok' : x.full ? 'bad' : 'skip'}"><p><b>${x.i + 1}.</b> ${x.ok ? L('Right', '对') : x.full ? L('Wrong', '错') : L('Not fully answered', '没做完')} · ${esc(L(`Gold: ${x.it.A[0]}. Blue: ${x.it.B[0]}.`, `金色：${x.it.A[1]}；蓝色：${x.it.B[1]}。`))}</p><div class="exrow sm">${x.it.ts.map((t, k) => `<div class="tb"><span class="tag ${t.a ? 'g' : 'b'}">${t.a ? L('Gold', '金') : L('Blue', '蓝')}</span>${diamond(t.t, 84)}<span class="small ${x.a[k] == null ? 'mute' : x.a[k] === t.a ? 'okc' : 'badc'}">${x.a[k] == null ? L('—', '未选') : (x.a[k] ? L('you: gold', '你选金') : L('you: blue', '你选蓝'))}</span></div>`).join('')}</div></div>`).join('')}</details>`;
  return `<details class="rv" open><summary>${esc(L(P.en, P.zh))} · ${esc(r.data.co)}</summary>${r.review.map((x) => `<div class="rvq ${x.a == null ? 'skip' : x.a === x.q.a ? 'ok' : 'bad'}"><p><b>${x.i + 1}.</b> ${esc(x.q.text)}</p><p class="small">${L('Answer: ', '答案：')}<b>${esc(ANS[x.q.a][ZH() ? 1 : 0])}</b> · ${L('you: ', '你选：')}${x.a ? esc(ANS[x.a][ZH() ? 1 : 0]) : L('blank', '空')} · ${esc(L(x.q.why[0], x.q.why[1]))}</p></div>`).join('')}</details>`;
}
function renderHistory() {
  let h = [];
  try { h = JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { h = []; }
  const box = $('hist');
  if (!h.length) { box.innerHTML = `<p class="small mute">${L('No attempts yet.', '还没有练习记录。')}</p>`; return; }
  box.innerHTML = `<div class="scroll"><table class="res"><thead><tr><th>${L('When', '时间')}</th><th>${L('Part', '部分')}</th><th>${L('Mode', '模式')}</th><th class="n">${L('Net', '净分')}</th><th class="n">${L('Right / wrong / blank', '对 / 错 / 空')}</th></tr></thead><tbody>${h.slice(-12).reverse().map((x) => `<tr><td>${new Date(x.at).toLocaleDateString(ZH() ? 'zh-CN' : 'en-GB', {month: 'short', day: 'numeric'})}</td><td>${esc(L(PARTS[x.part].en, PARTS[x.part].zh))}</td><td>${x.mode === 'exam' ? L('Exam', '考试') : L('Practice', '练习')}</td><td class="n">${x.net % 1 ? x.net.toFixed(1) : x.net} / ${x.n}</td><td class="n">${x.right} / ${x.wrong} / ${x.blank}</td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- page ----------
function applyLang() {
  document.documentElement.lang = ZH() ? 'zh-CN' : 'en';
  $('lang').textContent = ZH() ? 'English' : '中文';
  document.querySelectorAll('[data-en]').forEach((e) => { e.textContent = ZH() ? e.dataset.zh : e.dataset.en; });
  document.title = L('SMU Admissions Test practice', 'SMU 内测模拟考');
  $('partcards').innerHTML = Object.entries(PARTS).map(([k, p]) => `<div class="pc"><h3>${esc(L(p.en, p.zh))}</h3><p class="small mute">${p.min} ${L('minutes', '分钟')} · ${p.n} ${L('questions', '题')}</p><p class="small">${esc(L(...SMUAT_WHAT[k]))}</p><button type="button" class="btn" data-one="${k}">${L('Practise this part', '只练这一部分')}</button></div>`).join('');
  renderHistory();
  if (ST && ST.cur && !$('run').hidden) renderRun();
  else if (ST && !$('results').hidden) showResults();
}
const SMUAT_WHAT = {num: ['Six data sheets (tables and charts) about one company; 18 statements to mark True, False or Cannot say.', '一家公司的 6 张数据表和图，18 句话判断对、错或无法判断。'],
  verb: ['Six short texts about one company; the same three answers.', '一家公司的 6 段文字资料，同样三个选项。'],
  ind: ['Find the rule that splits six tables into two groups, then sort four new tables.', '找出 6 个表格分成两组的规则，再给 4 个新表格分组。']};
function mode() { return document.querySelector('input[name=mode]:checked').value; }
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'lang') { LANG = ZH() ? 'en' : 'zh'; try { localStorage.setItem('sg-lang', LANG); } catch (err) { /* private mode */ } applyLang(); return; }
  if (b.id === 'full') return startTest(['num', 'verb', 'ind'], mode());
  if (b.dataset.one) return startTest([b.dataset.one], mode());
  if (b.id === 'again') { $('results').hidden = true; $('start').hidden = false; window.scrollTo(0, 0); return; }
  if (b.id === 'nextpart') return nextPart();
  if (!ST || !ST.cur) return;
  const c = ST.cur;
  if (b.id === 'quit') { ST.queue = []; if (c.finished) showResults(); else finishPart(false); return; }
  if (c.finished) return;
  if (b.dataset.go != null) return go(+b.dataset.go);
  if (b.id === 'prev') return go(c.idx - 1);
  if (b.id === 'next') { if (c.idx === c.ans.length - 1) return finishPart(false); return go(c.idx + 1); }
  if (b.dataset.sheet != null) { c.sheet = +b.dataset.sheet; return renderRun(); }
  if (b.dataset.ans) { if (c.checked[c.idx]) return; c.ans[c.idx] = c.ans[c.idx] === b.dataset.ans ? null : b.dataset.ans; return renderRun(); }
  if (b.dataset.ind != null) { if (c.checked[c.idx]) return; const k = +b.dataset.ind, side = b.dataset.side === '1'; c.ans[c.idx][k] = c.ans[c.idx][k] === side ? null : side; return renderRun(); }
  if (b.id === 'check') { c.checked[c.idx] = true; return renderRun(); }
});
document.addEventListener('keydown', (e) => {
  if (!ST || !ST.cur || ST.cur.finished || $('run').hidden || e.target.closest('input,textarea,select')) return;
  const c = ST.cur, k = e.key.toLowerCase();
  if (c.part !== 'ind' && !c.checked[c.idx] && ['t', 'f', 'c'].includes(k)) { c.ans[c.idx] = k.toUpperCase(); renderRun(); }
  else if (e.key === 'ArrowRight') go(c.idx + 1);
  else if (e.key === 'ArrowLeft') go(c.idx - 1);
});
addEventListener('beforeunload', (e) => { if (ST && ST.cur && !ST.cur.finished && !$('run').hidden) { e.preventDefault(); e.returnValue = ''; } });
applyLang();
{
  const q = new URLSearchParams(location.search), part = q.get('part');
  if (part === 'all') startTest(['num', 'verb', 'ind'], q.get('mode') === 'practice' ? 'practice' : 'exam');
  else if (PARTS[part]) startTest([part], q.get('mode') === 'practice' ? 'practice' : 'exam');
}
