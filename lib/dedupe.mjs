// Duplicate and long-reposted job ads. Shared by the daily scan (scripts/refresh.mjs) and the page, which copies this
// file in at build time. A job seeker should see one ad per real opening, so copies are counted once:
//   1. the same ad text under the same job title (copies, or one agency advertising it for several clients);
//   2. the same job title at the same named employer with overlapping pay (reposts, or several agencies with one role);
//   3. three or more ads from one posting account that share one text under different titles (template ads).
// In each group the newest ad stays. An ad counts as long-reposted (often an always-open or "pipeline" ad rather than a
// real vacancy) when it has been reposted more often than 95% of ads and at least 3 times, or was first posted longer
// ago than 95% of ads and at least 120 days ago, and reposted at least twice. The limits are worked out again from each
// day's data, so they follow the market instead of being fixed by hand.
// Items: {title, co, mn, mx, flags, fp, by, rep, orig, posted, apps}; fp/by/rep/orig come from lib/mcf.mjs (may be empty
// in older data, in which case only rule 2 applies). Days are counted from 2020-01-01 like everywhere else.
const HIDDEN_CO = 256;
// words that don't change what the job is: urgency, contract length, pay, place, "fresh graduates welcome" and the like.
// What is in brackets stays (it often names the specialisation, e.g. two research fellow posts in different labs).
const TITLE_NOISE = /\b(urgent(ly)?|hiring|immediate(ly)?|vacanc(y|ies)|wanted|needed|apply now|walk[- ]?in|asap|perm(anent)?|contract(ual)?|temp(orary)?|\d+\s*(months?|mths?|years?|yrs?|days?)|one year|renewable|convertible|full[- ]?time|up to|basic|bonus|aws|attractive|fresh (graduates?|grads?)( are)? welcome|entry[- ]level( welcome)?|no experience( needed| required)?|training provided|office hours|5 days?|mon\s*-?\s*fri|east|west|north|south|central|islandwide|island wide|cbd|jurong|tampines|changi|woodlands|raffles place|tuas|ubi|ang mo kio|amk|bishan|toa payoh|paya lebar|one north|singapore)\b/g;
export function normTitle(t) {
  return String(t || '').toLowerCase()
    .split(/\s[|]\s|\s\/\/\s|\s@\s/)[0]
    .replace(/s?\$\s?[\d,.]+\s?k?\b|\b\d+(\.\d+)?k\b/g, ' ')
    .replace(TITLE_NOISE, ' ')
    .replace(/[^a-z0-9+#&]+/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
export function normCo(c) {
  return String(c || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/\b(pte|ltd|limited|private|inc|llp|llc|co|company|corporation|corp|singapore|s'?pore|branch)\b/g, ' ')
    .replace(/[^a-z0-9&]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function q95(arr) {
  if (!arr.length) return 0;
  const s = arr.slice().sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(s.length * 0.95))];
}
export function dupesOut(list, today) {
  const dup = new Set(), ghost = new Set(), n = {same_text: 0, same_role: 0, template: 0};
  const better = (a, b) => (list[a].posted || 0) - (list[b].posted || 0) || (list[a].apps || 0) - (list[b].apps || 0) || b - a;
  const groups = (keyOf) => {
    const m = new Map();
    list.forEach((x, i) => { if (dup.has(i)) return; const k = keyOf(x); if (!k) return; const g = m.get(k); if (g) g.push(i); else m.set(k, [i]); });
    return [...m.values()].filter((g) => g.length > 1);
  };
  // 1. same text, same title
  for (const g of groups((x) => (x.fp ? x.fp + '|' + normTitle(x.title) : ''))) {
    g.sort((a, b) => better(b, a));
    for (const i of g.slice(1)) { dup.add(i); n.same_text++; }
  }
  // 2. same title at the same named employer, pay ranges overlapping
  for (const g of groups((x) => { if (x.flags & HIDDEN_CO) return ''; const t = normTitle(x.title), c = normCo(x.co); return t && c ? t + '|' + c : ''; })) {
    g.sort((a, b) => better(b, a));
    const kept = [];
    for (const i of g) {
      const x = list[i];
      if (kept.some((k) => Math.max(list[k].mn, x.mn) <= Math.min(list[k].mx, x.mx))) { dup.add(i); n.same_role++; } else kept.push(i);
    }
  }
  // 3. one account, one text, many titles
  for (const g of groups((x) => (x.by && x.fp ? x.by + '|' + x.fp : ''))) {
    if (g.length < 3) continue;
    g.sort((a, b) => better(b, a));
    for (const i of g.slice(1)) { dup.add(i); n.template++; }
  }
  // long-reposted ads, with limits taken from today's data
  const withDates = list.filter((x) => x.orig > 0);
  const repLim = Math.max(3, q95(withDates.map((x) => x.rep || 0)));
  const ageLim = Math.max(120, q95(withDates.map((x) => today - x.orig)));
  list.forEach((x, i) => {
    if (dup.has(i) || !(x.orig > 0)) return;
    const age = today - x.orig, rep = x.rep || 0;
    if (rep >= repLim || (age >= ageLim && rep >= 2)) ghost.add(i);
  });
  return {dup, ghost, n, lim: {rep: repLim, age: ageLim}};
}
