// One-off, on the branch "sample" only: prints adverts of the government portal for labelling by hand (what kind of work each one
// is), so that the site's own classifier can be trained and tested. Same public feed and same pace as the daily scan.
import {API, LEVELS, MIN_SALARY, parseJob, parseIntern, decode} from '../lib/mcf.mjs';
import {VKEY, skillsIn} from '../lib/skills.mjs';
import {groupOf} from '../lib/firms.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), headers = {'user-agent': 'sg-job-report (github.com/Felan858/sg-job-report)', accept: 'application/json'};
async function get(url) { for (let a = 0; ; a++) { try { const r = await fetch(url, {headers, signal: AbortSignal.timeout(40000)}); if (r.ok) return await r.json(); if (a > 4) throw new Error('HTTP ' + r.status); } catch (e) { if (a > 4) throw e; } await sleep(1500 * (a + 1)); } }
const CAND = /\bdata\b|analy|insight|reporting|\bbi\b|statisti|pricing|forecast|quant|model|\brisk|complian|\bkyc|\baml\b|\bcdd\b|fraud|sanction|crime|payment|settle|reconcil|treasury|trade (?:op|sup|fin|pro|doc)|\bfund|\bcredit|onboard|middle office|back office|custod|clearing|remitt|fintech|digital asset|crypto|\bmis\b|\bloan|graduate|trainee|associate program|machine learning|\bai\b|scientist|surveil|due diligence|regulat|corporate action|investment|portfolio|\bbank|trust (?:off|adm)|research (?:an|ex|as)|planning (?:an|ex)|operations (?:an|ex|as|sp|of)/i;
const SK = new Set(['sql', 'python', 'powerbi', 'tableau', 'dash', 'dataviz', 'analysis', 'stats', 'kyc', 'aml', 'recon', 'pay', 'treasury', 'credit', 'fraud', 'etl', 'forecast'].map((k) => VKEY.indexOf(k)));
const clean = (h) => decode(decode(h)).replace(/\s+/g, ' ').trim();
const base = (j, r) => { const text = clean(j.description) + ' ' + clean(j.otherRequirements); return {u: j.uuid, t: r.title, c: r.co, s: (r.ci || [])[0] || '', n: (r.ci || [])[1] || 0, f: r.flags, k: r.cats, g: groupOf(r.co, (r.ci || [])[0]), v: skillsIn(r.title + ' . ' + text).map((i) => VKEY[i]), tg: r.skills.slice(0, 10), text}; };
let seen = 0, kept = 0, printed = 0; const all = {};
const lv = LEVELS.map((l) => '&positionLevels=' + encodeURIComponent(l)).join('');
const first = await get(`${API}/jobs?limit=100&page=0&salary=${MIN_SALARY}${lv}`), last = Math.ceil(first.total / 100) - 1;
const take = (res) => { for (const j of res) { seen++; const r = parseJob(j); if (!r) continue; kept++; const o = base(j, r), hits = o.v.filter((k) => SK.has(VKEY.indexOf(k))).length;
  if (!CAND.test(r.title) && !(o.g && o.g !== 'big' && o.g !== 'corp') && hits < 3 && Math.random() > 0.02) continue;
  printed++; const why = CAND.test(r.title) ? 't' : hits >= 3 ? 's' : o.g ? 'g' : 'r'; console.log('ADJ ' + JSON.stringify({...o, text: o.text.slice(0, 1500), e: r.exp, p: [r.mn, r.mx], d: r.posted, x: r.expiry, a: r.apps, w: r.vac, l: r.langs, q: r.eqa, fp: r.fp, why})); } };
take(first.results || []);
let next = 1; await Promise.all(Array.from({length: 3}, async () => { while (next <= last) { const p = next++; try { take((await get(`${API}/jobs?limit=100&page=${p}&salary=${MIN_SALARY}${lv}`)).results || []); } catch (e) { console.log('page failed', p); } await sleep(150); } }));
console.log('JOBS', JSON.stringify({total: first.total, seen, kept, printed}));
let ni = 0; for (let p = 0; p < 30; p++) { const j = await get(`${API}/jobs?limit=100&page=${p}&employmentTypes=${encodeURIComponent('Internship/Attachment')}`), res = j.results || []; for (const x of res) { const r = parseIntern(x); if (!r) continue; ni++; const o = base(x, r); console.log('ADI ' + JSON.stringify({...o, text: o.text.slice(0, 1200), p: r.pay, mo: r.mo, d: r.posted, x: r.expiry, l: r.langs})); } if (res.length < 100) break; await sleep(150); }
console.log('INTERNS', ni);
