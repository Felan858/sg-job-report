// ---------- internships open today ----------
/** The day's internships at banks and small financial firms (data/interns.json), the half-year ones first */
function adsBox() {
  const rows = INTERNS ? FIRMS.pickInterns(INTERNS.list, planKind(), {hard: ['math', 'cs', 'eng'].includes(majorKind())}) : [], grp = (k) => { const g = FIRMS.GROUPS.find((x) => x.k === k); return g ? L(g.en, g.zh) : ''; };
  if (!rows.length) return '';
  const co = (x) => FIRMS.shortName(x) || (/[a-z]/.test(x) ? x : x.replace(/\b(PTE|LTD|LIMITED|PRIVATE)\b\.?/g, '').replace(/[ ,.]+$/, '').toLowerCase().replace(/\b[a-z]/g, (y) => y.toUpperCase()));
  const mo = (x) => (x.mo[0] === x.mo[1] ? x.mo[0] : x.mo.join('–')), li = (x) => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a><br><span class="small mute">${esc([co(x.co), grp(x.g), x.mo ? L(`${mo(x)} months`, `${mo(x)} 个月`) : '', x.p].filter(Boolean).join(' · '))}</span></li>`;
  return `<details class="dr"><summary>${L(`Open today at banks and small firms: ${rows.length}`, `今天银行和中小公司开着的实习：${rows.length} 个`)}</summary><ul>${rows.slice(0, 20).map(li).join('')}</ul></details>`;
}
/** The banks' yearly programmes in a few lines; the main page has the whole table */
function bankLine() {
  const li = (p) => `<li><b><a href="${esc(p.url || p.src[1])}" target="_blank" rel="noopener">${esc(L(p.en, p.zh))}</a></b>${L(': ', '：')}${esc(L(...p.when))}${p.apply[0] ? esc(L('; apply ' + p.apply[0], '；' + p.apply[1])) : ''}${L('. ', '。')}<span class="small mute">${esc(L(BANKS.PASS[p.pass][0], BANKS.PASS[p.pass][1]))}</span></li>`;
  const aug = targetIntake().d.getMonth() === 7, l = BANKS.PROGRAMMES.slice(0, 6), names = (x) => x.map((p) => L(p.en, p.zh)).join(L(', ', '、')), jul = l.filter((p) => /7–12 月/.test(p.when[1])), jan = l.filter((p) => p.half && !jul.includes(p));
  return `<p><b>${esc(aug ? L(`You start in August, so the round from July to December fits: ${names(jul)}.`, `你 8 月入学，7–12 月那一批正好接上：${names(jul)}。`) : L(`You start in January, so the round from January to June of the next year fits: ${names(l.filter((p) => p.half))}.`, `你 1 月入学，第二年 1–6 月那一批正好接上：${names(l.filter((p) => p.half))}。`))}</b>${aug ? esc(L(` The January to June ones (${names(jan)}) clash with classes.`, `只有 1–6 月的（${names(jan)}）和上课撞，先不投。`)) : ''}</p><ul>${l.map(li).join('')}</ul><p class="small"><a href="index.html?d=t:${planKind()}#s-jobs">${L(`All ${BANKS.PROGRAMMES.length} banks, with sources`, `全部 ${BANKS.PROGRAMMES.length} 家，带出处`)}</a> · <a href="https://sg.jobstreet.com/intern-jobs-in-banking-financial-services" target="_blank" rel="noopener">${L('all internships in banking on JobStreet', 'JobStreet 上银行、金融业的全部实习')}</a> · <a href="https://fintechinternships.sg/" target="_blank" rel="noopener">fintechinternships.sg</a>${L(' (Singapore FinTech Association; ask first whether foreigners can apply)', '（新加坡金融科技协会的实习网站，先问外国人能不能投）')}</p>`;
}
