// What an advert on an employer's own career site says about who can apply. These feeds give no pay, years or "locals only"
// field, so it is read from the advert's text:
//   x    years of experience asked for (null when the text gives none)
//   fl   the same marks as for government-portal ads (lib/mcf.mjs): LOCAL, LOCALISH, PASSOK, NOSPONSOR, FRESH, LTVPOK
//   lg   languages asked for besides English
//   sk   skills it asks for (indexes into the list in lib/skills.mjs)
//   du   duties it names, for FTA work only (lib/duties.mjs)
import {CREDIT_RX, F, FRESH_RX, NOSPONSOR_RX, PASSOK_RX, decode, langsNeeded, partTime, whoMayApply} from './mcf.mjs';
import {readKind} from './work.mjs';
import {skillsIn} from './skills.mjs';

const WORDN = {one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10};
const YEARS = /\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten)\s*(?:\(\s*\d{1,2}\s*\)\s*)?\+?\s*(?:(?:-|–|—|to|~)\s*(\d{1,2})\s*\+?\s*)?(?:years?|yrs?)\b/gi;
const EXPER = /experience|\bexp\b|track record|background in|working (?:in|as|with|on)|work(?:ed)? (?:in|as|with)|hands-on|professional|industry|relevant|in (?:a|an|the)? ?(?:similar|related|comparable)/i;
const NOT_ASKED = /years? (?:ago|old|of age|in business|of history|of growth)|(?:over|for|in|during) the (?:last|past|next|coming)|founded|established|since (?:19|20)\d\d|our \d+[- ]year|anniversar|bond\b|contract (?:for|of)|\bvest/i;
const OPT_BEFORE = /prefer(?:red|ence)|nice to have|good to have|bonus|\bplus\b|ideal(?:ly)?\b|desirable/i, OPT_AFTER = /\b(?:preferred|nice to have|good to have|a bonus|a (?:strong |big )?plus|an? (?:added )?advantage|advantageous|desirable)\b/i;

/** Years of experience asked for: the largest of the lower bounds in "N years ... experience" phrases that are requirements. */
export function yearsAsked(text) {
  const s = String(text || ''), must = [], may = [];
  for (const m of s.matchAll(YEARS)) {
    const n = WORDN[m[1].toLowerCase()] || +m[1];
    if (!(n >= 0 && n <= 15)) continue;
    const a = s.lastIndexOf('. ', m.index) + 1, from = Math.max(a, m.index - 110), to = m.index + m[0].length;
    const before = s.slice(from, m.index), after = s.slice(to, to + 110).split(/[.;\u2022]\s/)[0];
    if (NOT_ASKED.test(before.slice(-50) + m[0] + after.slice(0, 25)) || !EXPER.test(before.slice(-60) + ' ' + after)) continue;
    (OPT_BEFORE.test(before.slice(-50)) || OPT_AFTER.test(after) ? may : must).push(n);
  }
  if (must.length) return Math.max(...must);
  if (FRESH_RX.test(s)) return 0;
  return may.length ? Math.min(...may) : null;
}

// "must already have the right to work in Singapore" (or an existing work authorisation) = no pass will be applied for
const RTW = /(?:must|need(?:s)? to|should|only|required to|current(?:ly)?|already|existing|continuing|able to extend offers)\b[^.]{0,90}\b(?:rights? to work|authori[sz](?:ed|ation) to work|work authori[sz]ation|eligib(?:le|ility) to work|permission to work|legally (?:entitled|authori[sz]ed|able) to work)\b[^.]{0,60}/i;
const SPONSOR = /(?:visa|work pass|employment pass|\bep\b) (?:sponsorship|support|assistance) (?:is |will be |may be |can be )?(?:available|provided|offered|considered)|we (?:do |can |will |are able to )?(?:sponsor|support|offer|provide)(?: you with)?(?: \w+)? (?:visas?|work pass(?:es)?|employment pass(?:es)?|visa sponsorship)|(?:offer|provide|provides|including|with) (?:\w+ ){0,3}(?:relocation|visa) (?:support|assistance|package|sponsorship)|relocation (?:support|assistance|package)/i;

// "we prioritise applicants who already have the right to work" is a preference, not a closed door
const PREFERS_RTW = /(?:priorit\w+|prefer\w*|favou?r\w*)[^.]{0,90}(?:rights? to work|authori[sz]|eligib\w+ to work|sponsorship)/i;
// programmes for people starting out, named in the title; and titles that never are, whatever the advert says about graduates
const ENTRY_T = /\b(?:campus recruitment|graduate|trainee|accelerator program(?:me)?|talent program(?:me)?|early careers?|new grads?|entry[- ]level|junior)\b/i;
const SENIOR_T = /\b(?:senior|sr|principal|lead|staff|head|director|vp|vice president|chief|manager|architect)\b/i;

const plain = (title, html) => (title + ' . ' + decode(decode(html).replace(/<\/(?:li|p|div|h\d)>|<br\s*\/?>/gi, ' . '))).replace(/\s+/g, ' ');
/** {wk}: the kind of work, read by the classifier; for internships also whether they can be part-time (pt) or count for credit (cr) */
export function readWork(model, html, title, co, intern = false) {
  if (!model) return {};
  const text = plain('', html).slice(3);
  const {wk, du} = readKind(model, {title, text, co, intern});
  return {wk, ...(du && du.length && !intern ? {du} : {}), ...(intern ? {pt: partTime(text), cr: CREDIT_RX.test(text)} : {})};
}

/** {x, fl, lg, sk} from a career-site advert (HTML or plain text). */
export function readAd(html, title = '') {
  const text = plain(title, html);
  const who = whoMayApply(text), no = NOSPONSOR_RX.test(text), ok = !no && !who.local && (PASSOK_RX.test(text) || SPONSOR.test(text));
  let fl = 0;
  if (who.local) fl |= F.LOCAL; else if (who.localish) fl |= F.LOCALISH;
  if (who.ltvp) fl |= F.LTVPOK;
  if (ok) fl |= F.PASSOK;
  const prefers = PREFERS_RTW.test(text);
  if (no || (!ok && !prefers && RTW.test(text))) fl |= F.NOSPONSOR;
  if (prefers && !(fl & F.LOCAL)) fl |= F.LOCALISH;
  let x = yearsAsked(text);
  if (x === 0 && SENIOR_T.test(title) && !/\b0\s*(?:-|–|to)\s*\d+\s*(?:years?|yrs?)/i.test(text)) x = null;
  if (x == null && ENTRY_T.test(title) && !SENIOR_T.test(title)) x = 0;
  if (x === 0) fl |= F.FRESH;
  return {x, fl, lg: langsNeeded(text), sk: skillsIn(text)};
}
