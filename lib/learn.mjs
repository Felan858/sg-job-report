// The part of the site that learns by itself, every day, from the day's adverts. No AI service: small statistical models
// (logistic regression) trained from scratch in a few seconds by the daily run (scripts/refresh.mjs).
//
// What they learn: which skills go together with each MITB track. The rules in lib/tracks.mjs know a track's jobs by their
// title ("Data Analyst"). The models hide the titles, look only at what those adverts ask for, and then find the adverts
// that ask for the same things under a title that doesn't show it ("Integration Analyst", "Product Operations Specialist").
// So the list of jobs of each track follows the market without anyone editing the rules. There are two models per track:
// one for the government portal, from the employers' own skill tags, and one for career sites, from the skills recognised in
// the advert's text (lib/skills.mjs), which learns from both kinds of ad.
//
// They check themselves before they are used: the adverts are split in four parts, and each part is judged by a model that
// has never seen it. For every track and kind of source the run looks for the cut-off above which at least PASS of the
// adverts the model points at are known jobs of that track. If there is none, the track keeps to the rules for that day.
import {VOC} from './skills.mjs';

export const TRACKS = ['dsa', 'fta', 'dt', 'ai', 'cyb'];
const PASS = 0.7, MIN_HITS = 8, MAX_SHARE = 0.35, FOLDS = 4, EPOCHS = 12, MIN_ADS = 5;

// a title has to leave room for the track: these words alone prove nothing, but with the right skills they do
const rx = (...a) => new RegExp(' (?:' + a.join('|') + ') ');
export const spaced = (t) => ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim() + ' ';
const NEVER = rx('sales', 'presales', 'pre sales', 'business development', 'account (?:managers?|executives?|directors?|opening)', 'relationship', 'recruit\\w*', 'talent', 'tutors?', 'teachers?', 'trainers?', 'lecturers?', 'professors?', 'faculty',
  'research (?:fellows?|assistants?|associates?|scientists?)', 'post ?doc\\w*', 'nurs\\w*', 'designers?', 'drivers?', 'technicians?', 'electric\\w*', 'electronics?', 'mechanic\\w*', 'civil', 'accounts?', 'accountants?', 'accounting', 'bookkeep\\w*', 'receptionists?',
  'secretar\\w*', 'admin\\w*', 'customer (?:service|support|success)', 'interns?', 'marketing', 'martech', 'bim', 'chefs?', 'cooks?', 'clinic\\w*', 'pharma\\w*', 'laborator\\w*', 'site', 'safety', 'facilit\\w*', 'warehouse', 'property', 'hr', 'human resources?', 'supervisors?',
  'payroll', 'legal', 'counsel', 'asic', 'ic', 'rtl', 'dft', 'nand', 'wafer', 'semiconductors?', 'mechanical', 'manufacturing', 'production', 'maintenance', 'materials?', 'inorganic', 'plant', 'cctv', 'physical security', 'copywriters?', 'editors?', 'translators?', 'events?', 'merchandising', 'coach\\w*', 'bunker');
const ROOM = {
  dsa: rx('analysts?', 'analysis', 'data', 'reporting', 'analytics?', 'statistic\\w*', 'insights?', 'bi', 'sql', 'python', 'power (?:bi|platform)', 'machine learning', 'ml', 'quant\\w*', 'actuar\\w*', 'mis', 'dashboards?', 'operations', 'strategy', 'performance', 'pricing', 'modelling'),
  fta: rx('payments?', 'compliance', 'risk', 'treasury', 'trad(?:e|ing)', 'aml', 'kyc', 'kyb', 'regulatory', 'credit', 'derivatives?', 'middle office', 'murex', 'quant\\w*', 'fincrime', 'financial crime', 'product', 'analysts?', 'controls?', 'settlements?', 'onboarding', 'licensing', 'underwriting'),
  dt: rx('analysts?', 'project\\w*', 'program(?:me)?s?', 'product', 'consultants?', 'consulting', 'implementation', 'integration', 'erp', 'sap', 'oracle', 'salesforce', 'servicenow', 'crm', 'hris', 'wms', 'uat', 'process\\w*', 'change', 'systems?', 'transformation', 'digital\\w*', 'solutions?', 'pmo', 'business', 'operations', 'strategy', 'automation'),
  ai: rx('software', 'scientists?', 'researchers?', 'data', 'automation', 'robot\\w*', 'algorithm\\w*', 'python', 'computer', 'innovation', 'full ?stack', 'full stack', 'back ?end', 'platform', 'forward deployed', 'solutions?', 'applied'),
  cyb: rx('engineers?', 'analysts?', 'consultants?', 'audit\\w*', 'specialists?', 'officers?', 'grc', 'compliance', 'infrastructure', 'governance', 'risk', 'testers?', 'security', 'architects?', 'privacy', 'vapt', 'incident\\w*', 'investigat\\w*', 'intelligence'),
};
/** May this title belong to the track at all? */
export const hasRoom = (k, title) => { const t = spaced(title); return ROOM[k].test(t) && !NEVER.test(t); };

const sigmoid = (z) => 1 / (1 + Math.exp(-z));
const scoreOf = (m, x) => { let z = m.b; const n = Math.sqrt(x.length || 1); for (const f of x) z += m.w[f] / n; return z; };
// X: feature numbers of each advert; y: 1 when the rules know the job as this track; wt: weight of the advert
function fit(X, dim, y, idx, wt) {
  const w = new Float64Array(dim); let b = -2, lr = 0.6, seed = 11;
  const pos = idx.reduce((n, i) => n + y[i], 0), pw = Math.min(6, Math.sqrt((idx.length - pos) / Math.max(1, pos)));
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, ord = idx.slice();
  for (let e = 0; e < EPOCHS; e++) {
    for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    for (const i of ord) {
      const x = X[i], n = Math.sqrt(x.length || 1);
      let z = b; for (const f of x) z += w[f] / n;
      const p = sigmoid(z), g = (y[i] ? pw * (1 - p) : -p) * lr * (wt ? wt[i] : 1);
      b += g * 0.1;
      for (const f of x) w[f] += g / n - lr * 1e-4 * w[f];
    }
    lr *= 0.82;
  }
  return {w, b};
}
// judge every advert with a model that has not seen it, then look for the cut-off that keeps enough known jobs on top
function check(X, dim, y, idx, wt, from, rows, k) {
  const z = new Float64Array(X.length);
  for (let f = 0; f < FOLDS; f++) { const m = fit(X, dim, y, idx.filter((i) => i % FOLDS !== f), wt); for (const i of idx) if (i % FOLDS === f) z[i] = scoreOf(m, X[i]); }
  const known = from.filter((i) => y[i]).length, g = from.filter((i) => hasRoom(k, rows[i].title)).sort((a, b) => z[b] - z[a]);
  let hit = 0, best = null;
  g.forEach((i, r) => { hit += y[i]; const more = r + 1 - hit; if (z[i] >= 0 && hit >= MIN_HITS && hit / (r + 1) >= PASS && more <= Math.max(5, known * MAX_SHARE)) best = {t: z[i], n: r + 1, hit}; });
  // the jobs it adds: judged by the same unseen-part scores, so an advert is never judged by a model trained on it
  const add = best ? g.filter((i) => z[i] >= best.t && !y[i]) : [];
  return {cut: best ? Math.round(best.t * 100) / 100 : null, known, right: best ? Math.round(best.hit / best.n * 100) : null, seen: best ? Math.round(best.hit / Math.max(1, known) * 100) : null, add};
}

/**
 * rows: [{title, v: skills as indexes into VOC, tags: the employer's tags and industries (portal only), y: tracks the rules
 * found, s: 'm' government portal | 'c' company site}]
 * Returns for each track {m, c}: the check ({cut, known, right %, seen %}) and add, the row numbers it recognised.
 */
export function learn(rows) {
  const M = rows.map((_, i) => i).filter((i) => rows[i].s === 'm' && rows[i].tags && rows[i].tags.length), C = rows.map((_, i) => i).filter((i) => rows[i].s === 'c' && rows[i].v.length > 1);
  // tags seen in at least MIN_ADS adverts, numbered
  const df = new Map(), id = new Map();
  for (const i of M) for (const f of new Set(rows[i].tags)) df.set(f, (df.get(f) || 0) + 1);
  for (const [f, n] of df) if (n >= MIN_ADS) id.set(f, id.size);
  const XM = rows.map((r) => (r.s === 'm' && r.tags ? [...new Set(r.tags)].map((f) => id.get(f)).filter((x) => x != null) : [])), XC = rows.map((r) => r.v);
  const both = [...M.filter((i) => rows[i].v.length), ...C].sort((a, b) => a - b), w = Math.min(6, M.length / Math.max(1, C.length) / 2), wt = rows.map((r) => (r.s === 'c' ? w : 1)), out = {};
  for (const k of TRACKS) {
    const y = rows.map((r) => (r.y.includes(k) ? 1 : 0));
    out[k] = {m: M.length > 500 ? check(XM, id.size, y, M, null, M, rows, k) : {cut: null, known: 0, right: null, seen: null, add: []}, c: C.length > 100 ? check(XC, VOC.length, y, both, wt, C, rows, k) : {cut: null, known: 0, right: null, seen: null, add: []}};
  }
  return out;
}
