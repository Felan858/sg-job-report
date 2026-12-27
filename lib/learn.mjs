// The part of the site that learns by itself, every day, from the day's adverts. No AI service: a small statistical model
// (logistic regression) trained from scratch in about a second by the daily run (scripts/refresh.mjs).
//
// What it learns: which skills go together with each MITB track. The rules in lib/tracks.mjs know a track's jobs by their
// title ("Data Analyst"). The model hides the titles, looks only at the skills those adverts ask for, and then finds the
// adverts that ask for the same skills under a title that doesn't show it ("Integration Analyst", "Product Operations
// Specialist"). So the list of jobs of each track follows the market without anyone editing the rules.
//
// It checks itself before it is used: the adverts are split in four parts, and each part is judged by a model that has
// never seen it. For every track and kind of source the run looks for the cut-off above which at least PASS of the adverts
// the model points at are known jobs of that track. If there is none, the track keeps to the rules for that day.
import {VOC} from './skills.mjs';

export const TRACKS = ['dsa', 'fta', 'dt', 'ai', 'cyb'];
const PASS = 0.6, MIN_HITS = 8, MAX_SHARE = 0.5, FOLDS = 4, EPOCHS = 14;

// a title has to leave room for the track: these words alone prove nothing, but with the right skills they do
const rx = (...a) => new RegExp(' (?:' + a.join('|') + ') ');
export const spaced = (t) => ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim() + ' ';
const NEVER = rx('sales', 'presales', 'pre sales', 'business development', 'account (?:managers?|executives?|directors?|opening)', 'relationship', 'recruit\\w*', 'talent', 'tutors?', 'teachers?', 'trainers?', 'lecturers?', 'professors?', 'faculty',
  'research (?:fellows?|assistants?|associates?|scientists?)', 'post ?doc\\w*', 'nurs\\w*', 'designers?', 'drivers?', 'technicians?', 'electric\\w*', 'mechanic\\w*', 'civil', 'accounts?', 'accountants?', 'accounting', 'bookkeep\\w*', 'receptionists?',
  'secretar\\w*', 'admin\\w*', 'customer (?:service|support|success)', 'interns?', 'marketing', 'bim', 'chefs?', 'cooks?', 'clinic\\w*', 'pharma\\w*', 'laborator\\w*', 'site', 'safety', 'facilit\\w*', 'warehouse', 'property', 'hr', 'human resources?',
  'payroll', 'legal', 'counsel', 'asic', 'ic', 'rtl', 'dft', 'nand', 'wafer', 'semiconductors?', 'mechanical', 'manufacturing', 'production', 'plant', 'cctv', 'physical security', 'copywriters?', 'editors?', 'translators?', 'events?');
const ROOM = {
  dsa: rx('analysts?', 'analysis', 'data', 'reporting', 'analytics?', 'statistic\\w*', 'insights?', 'bi', 'sql', 'python', 'power (?:bi|platform)', 'machine learning', 'ml', 'quant\\w*', 'planning', 'actuar\\w*', 'mis', 'dashboards?', 'operations', 'strategy', 'growth', 'performance', 'pricing'),
  fta: rx('payments?', 'compliance', 'risk', 'treasury', 'trad(?:e|ing)', 'aml', 'kyc', 'kyb', 'regulatory', 'credit', 'derivatives?', 'middle office', 'murex', 'quant\\w*', 'fincrime', 'financial crime', 'product', 'analysts?', 'controls?', 'settlements?', 'onboarding', 'licensing'),
  dt: rx('analysts?', 'project\\w*', 'program(?:me)?s?', 'product', 'consultants?', 'consulting', 'implementation', 'integration', 'erp', 'sap', 'oracle', 'salesforce', 'servicenow', 'crm', 'hris', 'wms', 'uat', 'process\\w*', 'change', 'systems?', 'transformation', 'digital\\w*', 'solutions?', 'pmo', 'business', 'operations', 'strategy', 'automation'),
  ai: rx('software', 'scientists?', 'researchers?', 'data', 'automation', 'robot\\w*', 'algorithm\\w*', 'python', 'computer', 'innovation', 'full ?stack', 'full stack', 'back ?end', 'platform', 'forward deployed', 'solutions?', 'applied'),
  cyb: rx('engineers?', 'analysts?', 'consultants?', 'audit\\w*', 'specialists?', 'grc', 'compliance', 'infrastructure', 'governance', 'risk', 'testers?', 'security', 'architects?', 'privacy', 'vapt', 'incident\\w*', 'investigat\\w*', 'intelligence'),
};
/** May this title belong to the track at all? */
export const hasRoom = (k, title) => { const t = spaced(title); return ROOM[k].test(t) && !NEVER.test(t); };

const sigmoid = (z) => 1 / (1 + Math.exp(-z));
const scoreOf = (m, v) => { let z = m.b; const n = Math.sqrt(v.length || 1); for (const f of v) z += m.w[f] / n; return z; };
// v: indexes into VOC; y: 1 when the rules know the job as this track; both kinds of source weigh the same in the training
function fit(rows, y, idx, wt) {
  const w = new Float64Array(VOC.length); let b = -2, lr = 0.6, seed = 11;
  const pos = idx.reduce((n, i) => n + y[i], 0), pw = Math.min(6, Math.sqrt((idx.length - pos) / Math.max(1, pos)));
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, ord = idx.slice();
  for (let e = 0; e < EPOCHS; e++) {
    for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    for (const i of ord) {
      const v = rows[i].v, n = Math.sqrt(v.length || 1);
      let z = b; for (const f of v) z += w[f] / n;
      const p = sigmoid(z), g = (y[i] ? pw * (1 - p) : -p) * lr * wt[i];
      b += g * 0.1;
      for (const f of v) w[f] += g / n - lr * 2e-4 * w[f];
    }
    lr *= 0.82;
  }
  return {w, b};
}
const round = (x) => Math.round(x * 100) / 100;

/**
 * rows: [{title, v: skill indexes, y: tracks the rules found, s: 'm' government portal | 'c' company site}]
 * Returns, for each track, the weights, a cut-off for each kind of source (null: not used today) and how the check went.
 */
export function learn(rows) {
  const all = rows.map((_, i) => i).filter((i) => rows[i].v.length), nC = all.filter((i) => rows[i].s === 'c').length || 1, nM = all.length - nC || 1;
  const wt = rows.map((r) => (r.s === 'c' ? Math.min(6, nM / nC / 2) : 1)), out = {};
  for (const k of TRACKS) {
    const y = rows.map((r) => (r.y.includes(k) ? 1 : 0)), z = new Float64Array(rows.length);
    for (let f = 0; f < FOLDS; f++) {
      const m = fit(rows, y, all.filter((i) => i % FOLDS !== f), wt);
      for (const i of all) if (i % FOLDS === f) z[i] = scoreOf(m, rows[i].v);
    }
    const cut = {}, test = {};
    for (const s of ['m', 'c']) {
      const known = all.filter((i) => rows[i].s === s && y[i]).length;
      const g = all.filter((i) => rows[i].s === s && hasRoom(k, rows[i].title)).sort((a, b) => z[b] - z[a]);
      let hit = 0, best = null;
      g.forEach((i, r) => { hit += y[i]; const more = r + 1 - hit; if (hit >= MIN_HITS && hit / (r + 1) >= PASS && more <= Math.max(6, known * MAX_SHARE)) best = {t: z[i], n: r + 1, hit}; });
      cut[s] = best ? round(best.t) : null;
      test[s] = best ? {known, right: Math.round(best.hit / best.n * 100), seen: Math.round(best.hit / Math.max(1, known) * 100)} : {known, right: null, seen: null};
    }
    const m = fit(rows, y, all, wt);
    out[k] = {w: [...m.w].map(round), b: round(m.b), cut, test};
  }
  return out;
}
/** The tracks a job belongs to by its skills although the rules did not see it in the title. */
export function guess(model, {title, v, y = [], s}) {
  const out = [];
  if (!model || !v || v.length < 2) return out;
  for (const k of TRACKS) { const m = model[k]; if (!m || m.cut[s] == null || y.includes(k) || !hasRoom(k, title)) continue; if (scoreOf(m, v) >= m.cut[s]) out.push(k); }
  return out;
}
/** The skills that point to a track most, for the page: [skill index, weight]. */
export const topSkills = (m, n = 8) => m.w.map((x, i) => [i, x]).sort((a, b) => b[1] - a[1]).slice(0, n).filter(([, x]) => x > 0.5);
