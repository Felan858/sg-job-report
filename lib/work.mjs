// What kind of work is an advert really about? The site's own machine learning, in plain code: no AI service, no cost.
//
// Titles mislead ("Operations Executive" can pack boxes or settle trades), so a small statistical model (multinomial logistic
// regression) reads the whole advert: the words and word pairs of the title and of the text, the skills it asks for (lib/skills.mjs)
// and the employer's industry code. It learned from 3,400 adverts of 29 December 2026 that were labelled by hand (lib/work-ads.json:
// only fingerprints of words are kept there, never the text) and is trained from scratch at the start of every daily run.
//
// Every day it also tries to learn from the new adverts it is sure about (learnMore). Both versions sit the same exam: the labelled
// adverts are split into six parts, copies of one advert stay together, and each part is judged by a model that has never seen it.
// The version with the new adverts is used the next day, and only when it did at least as well.
import {VKEY, skillsIn} from './skills.mjs';
import {groupOf, workOf, strictWork} from './firms.mjs';
import {tracksOf} from './tracks.mjs';

export const KINDS = ['x', 'kyc', 'ops', 'risk', 'bi', 'ds', 'de'];
/** the MITB track a kind of work belongs to */
export const DIR = {kyc: 'fta', ops: 'fta', risk: 'fta', bi: 'dsa', ds: 'dsa', de: 'dsa'};
const DIRS = ['fta', 'dsa'], K = KINDS.length, SCALE = [1.4, 1, 0.6], MIN_DF = [3, 4, 4], FOLDS = 6;
// an advert belongs to a track when the model is SURE, or when it LEANs that way and the title says so too
const SURE = 0.7, LEAN = 0.3;

const words = (s) => String(s || '').toLowerCase().replace(/\d+/g, ' ').replace(/[^a-z+#]+/g, ' ').trim().split(' ').filter(Boolean);
const T_STOP = new Set('and of the for in a to at up month months contract year'.split(' '));
const STOP = new Set('the a an and or of to in for with on at by is are be as we you your our will this that from it its their have has can may who all any other must not if they them such into within across per via etc ensure including include based using use well good strong ability able work working role job team teams company please apply email resume cv singapore interested candidates candidate requirements responsibilities description experience years year preferred knowledge skills skill new help support provide more than one also high environment join looking position opportunity about us'.split(' '));
// FNV-1a cut to 18 bits, written as three characters
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const print = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } h = (h ^ (h >>> 18)) & 0x3ffff; return AB[h >> 12] + AB[(h >> 6) & 63] + AB[h & 63]; };
const pack = (set) => [...set].map(print).join('');
/** The fingerprints of an advert: [title, text, skills and industry]. v: skill keys (lib/skills.mjs); ssic: industry code */
export function prints({title, text, v, ssic}) {
  const t = words(title).filter((w) => !T_STOP.has(w)), w = words(String(text || '').slice(0, 1500)).filter((x) => x.length > 1), T = new Set(), W = new Set(), V = new Set((v || []).map((k) => 'v:' + k));
  t.forEach((x, i) => { T.add('t:' + x); if (i) T.add(`T:${t[i - 1]}_${x}`); });
  w.forEach((x, i) => { if (!STOP.has(x)) { W.add('w:' + x); if (i && !STOP.has(w[i - 1])) W.add(`W:${w[i - 1]}_${x}`); } });
  const s = String(ssic || '').slice(0, 2);
  if (s && s !== '78') V.add('s:' + s);
  return [pack(T), pack(W), pack(V)];
}
/** The same for two adverts that start with the same words */
export const copyKey = (text) => { const s = words(text).join(' ').slice(0, 200); return print(s) + print('~' + s); };
/** An internship's title without the word itself, so it can be compared with the titles of jobs */
export const noIntern = (t) => String(t || '').replace(/\b(?:intern(?:ship)?s?|industrial (?:placement|attachment)s?|trainee|attachment|student|undergraduate|programme|program)\b/gi, ' ');
const each = (s, fn) => { for (let i = 0; i < s.length; i += 3) fn(s.slice(i, i + 3)); };

// rows: [kind number, group (copies of one advert share it), fingerprints, which tracks the title alone says (1 fta, 2 dsa), copyKey, weight]
function vocab(rows) {
  const df = [new Map(), new Map(), new Map()], id = [new Map(), new Map(), new Map()]; let n = 0;
  for (const r of rows) r[2].forEach((s, b) => { const m = df[b]; each(s, (p) => m.set(p, (m.get(p) || 0) + 1)); });
  df.forEach((m, b) => { for (const [p, c] of m) if (c >= MIN_DF[b]) id[b].set(p, n++); });
  return {id, n};
}
function vector(voc, ps) {
  const ix = [], val = [];
  ps.forEach((s, b) => { const at = []; each(s, (p) => { const i = voc.id[b].get(p); if (i != null) at.push(i); }); const w = SCALE[b] / Math.sqrt(at.length || 1); for (const i of at) { ix.push(i); val.push(w); } });
  return [ix, val];
}
function probs(m, [ix, val]) {
  const z = new Float64Array(K); let top = -Infinity, sum = 0;
  for (let k = 0; k < K; k++) { let s = m.b[k]; const at = k * m.n; for (let a = 0; a < ix.length; a++) s += m.w[at + ix[a]] * val[a]; z[k] = s; if (s > top) top = s; }
  for (let k = 0; k < K; k++) { z[k] = Math.exp(z[k] - top); sum += z[k]; }
  for (let k = 0; k < K; k++) z[k] /= sum;
  return z;
}
/** Train from scratch */
export function train(rows, {epochs = 24, lr = 0.3, l2 = 2e-5, bal = 0.55} = {}) {
  const voc = vocab(rows), n = voc.n, X = rows.map((r) => vector(voc, r[2])), wt = rows.map((r) => (r[5] == null ? 1 : r[5])), count = new Array(K).fill(0);
  rows.forEach((r, i) => { count[r[0]] += wt[i]; });
  const all = wt.reduce((a, b) => a + b, 0), cw = count.map((c) => (c ? Math.pow(all / (K * c), bal) : 0));   // rare kinds count more
  const m = {n, w: new Float32Array(K * n), b: new Float64Array(K), voc}, g2 = new Float32Array(K * n).fill(0.05), gb = new Float64Array(K).fill(0.05), ord = rows.map((_, i) => i);
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let e = 0; e < epochs; e++) {
    for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    for (const i of ord) {
      const [ix, val] = X[i], y = rows[i][0], p = probs(m, X[i]), c = cw[y] * wt[i];
      for (let k = 0; k < K; k++) {
        const g = (p[k] - (k === y ? 1 : 0)) * c; if (Math.abs(g) < 1e-5) continue;
        gb[k] += g * g; m.b[k] -= lr * 0.2 * g / Math.sqrt(gb[k]);
        const at = k * n;
        for (let a = 0; a < ix.length; a++) { const q = at + ix[a], d = g * val[a] + l2 * m.w[q]; g2[q] += d * d; m.w[q] -= lr * d / Math.sqrt(g2[q]); }
      }
    }
  }
  return m;
}
/** How likely each kind of work is */
export const judge = (m, ps) => probs(m, vector(m.voc, ps));
/** Which tracks the title alone says: 1 fta, 2 dsa */
export const titleSays = (t) => (['kyc', 'ops', 'risk'].includes(workOf(t)) || strictWork(t) ? 1 : 0) | (tracksOf(t).includes('dsa') ? 2 : 0);
/** [[kind, how sure in %]] for each track the advert belongs to; rule: which tracks the title alone says (1 fta, 2 dsa) */
export function decide(p, rule = 0) {
  const out = [];
  DIRS.forEach((d, b) => {
    let sum = 0, best = 0;
    for (let k = 1; k < K; k++) if (DIR[KINDS[k]] === d) { sum += p[k]; if (p[k] > (best ? p[best] : 0)) best = k; }
    if (sum >= SURE || ((rule & (1 << b)) && sum >= LEAN)) out.push([KINDS[best], Math.min(99, Math.round(sum * 100))]);
  });
  return out;
}

// Only adverts that could be such work are judged, chosen the way the labelled ones were: a word in the title, a financial employer, or
// three of these skills. The rest (cooks, drivers, nurses) is plainly something else.
const MAYBE = /\bdata\b|analy|insight|reporting|\bbi\b|statisti|pricing|forecast|quant|model|\brisk|complian|\bkyc|\baml\b|\bcdd\b|fraud|sanction|crime|payment|settle|reconcil|treasury|trade (?:op|sup|fin|pro|doc)|\bfund|\bcredit|onboard|middle office|back office|custod|clearing|remitt|fintech|digital asset|crypto|\bmis\b|\bloan|graduate|trainee|associate program|machine learning|\bai\b|scientist|surveil|due diligence|regulat|corporate action|investment|portfolio|\bbank|trust (?:off|adm)|research (?:an|ex|as)|planning (?:an|ex)|operations (?:an|ex|as|sp|of)/i;
const SKILLED = new Set(['sql', 'python', 'powerbi', 'tableau', 'dash', 'dataviz', 'analysis', 'stats', 'kyc', 'aml', 'recon', 'pay', 'treasury', 'credit', 'fraud', 'etl', 'forecast']);
/** Judge one advert. Returns {wk: [[kind, % sure]], v: the skills it asks for, p, ps, key}; the last three only for adverts that were read (see learnMore) */
export function readKind(model, {title, text, co = '', ssic = '', intern = false}) {
  const v = skillsIn(title + ' . ' + text).map((i) => VKEY[i]), g = groupOf(co, ssic);
  if (!MAYBE.test(title) && !(g && g !== 'big' && g !== 'corp') && v.filter((k) => SKILLED.has(k)).length < 3) return {wk: [], v};
  const t = intern ? noIntern(title) : title, ps = prints({title: t, text, v, ssic}), p = judge(model, ps);
  return {wk: decide(p, titleSays(t)), v, p, ps, key: copyKey(text)};
}

/** The exam: every labelled advert judged by a model that never saw it. more: extra rows, used only for training.
 *  For each track: n real ones, right (of those it points at, how many are right, %), found (of the real ones, how many it finds, %) */
export function exam(rows, more = []) {
  const gs = [...new Set(rows.map((r) => r[1]))].sort((a, b) => a - b), fold = new Map(gs.map((g, i) => [g, (i * 7919) % FOLDS])), got = new Array(rows.length);
  for (let f = 0; f < FOLDS; f++) { const m = train([...rows.filter((r) => fold.get(r[1]) !== f), ...more]); rows.forEach((r, i) => { if (fold.get(r[1]) === f) got[i] = decide(judge(m, r[2]), r[3]).map(([k]) => DIR[k]); }); }
  return score(rows, got);
}
function score(rows, got) {
  const out = {};
  DIRS.forEach((d, b) => {
    let tp = 0, said = 0, real = 0, rtp = 0, rsaid = 0;
    rows.forEach((r, i) => { const y = DIR[KINDS[r[0]]] === d; if (y) real++; if (got[i].includes(d)) { said++; if (y) tp++; } if (r[3] & (1 << b)) { rsaid++; if (y) rtp++; } });
    const pct = (a, c) => Math.round(1000 * a / Math.max(1, c)) / 10;
    out[d] = {n: real, right: pct(tp, said), found: pct(tp, real), title: [pct(rtp, rsaid), pct(rtp, real)]};   // title: the same marks for the titles alone
  });
  return out;
}
const mark = (e) => DIRS.reduce((n, d) => n + 2 * e[d].right * e[d].found / Math.max(1, e[d].right + e[d].found), 0);
/** Learn from new adverts as well: the ones today's model is almost certain about, with little weight, and never a copy of a labelled one.
 *  day: [{ps, key, p}], adverts first posted after the labelled ones; before: the rows learned on earlier days; base: the exam without them.
 *  Returns {rows, exam, used}: used is true when the exam goes at least as well with them. The next run then trains on them too */
export function learnMore(rows, day, before, base) {
  const known = new Set(rows.map((r) => r[4])), seen = new Set(), yes = [], no = [];
  for (const x of day) {
    if (known.has(x.key) || seen.has(x.key)) continue;
    seen.add(x.key);
    let k = 0; for (let i = 1; i < K; i++) if (x.p[i] > x.p[k]) k = i;
    if (k && x.p[k] >= 0.95) yes.push([k, -1, x.ps, 0, x.key, 0.3]); else if (!k && x.p[0] >= 0.995) no.push([0, -1, x.ps, 0, x.key, 0.3]);
  }
  const old = (before || []).filter((r) => !known.has(r[4]) && !seen.has(r[4])), was = (z) => old.filter((r) => !r[0] === z);
  const good = [...yes, ...was(false)].slice(0, 600), rest = [...no, ...was(true)].slice(0, Math.min(900, 2 * good.length)), out = [...good, ...rest];
  if (good.length < 20) return {rows: out, exam: null, used: false};
  const e = exam(rows, out);
  return {rows: out, exam: e, used: mark(e) >= mark(base)};
}
