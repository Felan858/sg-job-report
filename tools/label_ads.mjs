// Adds hand-labelled adverts to lib/work-ads.json, the examples the site's classifier learns from (lib/work.mjs).
// Usage: node tools/label_ads.mjs new.json [--write]
//   new.json: [{"kind": "kyc", "title": "KYC Analyst", "text": "the advert's text", "ssic": "64120", "intern": false}, ...]
//   kinds: kyc (customer checks, AML, compliance), ops (payments, settlement, reconciliation, operations), risk (risk, credit),
//          bi (reports, data analysis), ds (data science), de (data engineering), x (anything else)
// Only fingerprints of the words are stored, never the text. Prints the exam before and after; --write saves the new file.
import fs from 'node:fs';
import {KINDS, copyKey, exam, noIntern, prints, titleSays} from '../lib/work.mjs';
import {VKEY, skillsIn} from '../lib/skills.mjs';

const file = new URL('../lib/work-ads.json', import.meta.url), L = JSON.parse(fs.readFileSync(file, 'utf8')), known = new Set(L.rows.map((r) => r[4]));
let g = Math.max(...L.rows.map((r) => r[1]));
const add = [];
for (const x of JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))) {
  const k = KINDS.indexOf(x.kind), title = x.intern ? noIntern(x.title) : x.title, key = copyKey(x.text);
  if (k < 0) throw new Error(`unknown kind "${x.kind}"`);
  if (known.has(key)) continue;   // a copy of one that is there already
  known.add(key);
  add.push([k, ++g, prints({title, text: x.text, v: skillsIn(`${x.title} . ${x.text}`).map((i) => VKEY[i]), ssic: x.ssic}), titleSays(title), key]);
}
console.log('before', JSON.stringify(exam(L.rows))); console.log(`after ${add.length} more`, JSON.stringify(exam([...L.rows, ...add])));
if (process.argv.includes('--write')) fs.writeFileSync(file, `{"read":"${new Date().toISOString().slice(0, 10)}","rows":[\n${[...L.rows, ...add].map((r) => JSON.stringify(r)).join(',\n')}\n]}\n`);
