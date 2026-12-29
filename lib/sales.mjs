// Sales jobs the site leaves out: selling wealth, investment or insurance products, mortgage and real-estate sales,
// and commission or "events marketing" direct-sales recruitment. They are mostly commission pay with a small base,
// they recruit in bulk and they swell the job counts, so they would distort every count and score on the page.
//
// Used in three places with the same rules:
//   - lib/mcf.mjs parseJob (daily data and the live relay) marks a job whose description shows financial-product or
//     commission sales (flag F.SALES); the description is not kept, so this is the only place that can read it;
//   - the page (the build copies this file into index.html) drops jobs by title, by that flag, and drops the other
//     ads of an employer when most of its ads are such sales jobs;
//   - lib/boards.mjs drops such titles from employers' own career sites.
//
// Jobs with sales targets go too: relationship managers and client advisers of every kind, business development, account
// executives, brokers and sales traders. Kept on purpose: operations, support, analysis and compliance jobs that serve a sales
// team, insurance operations, claims and underwriting.

// titles that sell wealth, investment, insurance, mortgage or property products
const FIN_T = new RegExp([
  String.raw`\b(?:investment|wealth(?: management| planning)?|financial|insurance|retirement|legacy)\s+(?:advis[eo]rs?\b|advisory (?:representative|associate|executive)s?|planners?|strategists?|consultants?|trainees?)`,
  String.raw`\bwealth \w+ (?:advis[eo]rs?|planners?|consultants?|strategists?)\b`,
  String.raw`\bfinancial strategists?|\bfinancial services (?:consultant|manager|associate|executive|director|representative|professional)s?`,
  String.raw`\bfinancial (?:advis[eo]ry? )?representatives?|\bclient relationship consultants?|\bpersonal financial (?:executive|advis|consultant|planner)|\bfinancial solutions? (?:associate|consultant|executive)s?`,
  String.raw`\binvestment (?:specialist|consultant|advis[eo]r|trainee|broker)s?\b|\binsurance (?:specialist|sales|advis[eo]r|consultant|planner|agent|representative)s?\b`,
  String.raw`\binsurance advisory (?:specialist|executive|consultant|associate|manager)s?\b`,
  String.raw`\bestate planning|\bwill writing|\bbancassurance (?:specialist|consultant|sales|advis[eo]r|planner|officer)s?|\bmortgage(?: (?:&|and) loans?)? (?:specialist|consultant|sales|banker|advis[eo]r|broker)s?|\bloan (?:consultant|specialist|sales)`,
  String.raw`\bfinancial planning (?:consultant|associate|executive)s?|\bunit managers?|\bremisiers?|\btrading representatives?|\bdealer representatives?`,
  String.raw`\b(?:real estate|property|housing)\s+(?:agents?|salesperson|negotiators?|consultants?)`,
].join('|'), 'i');

// retail-bank jobs that sell wealth and insurance products to individuals
const BANK_T = new RegExp([
  String.raw`\b(?:personal|premier|priority|privilege) (?:wealth|banking|banker|client)`,
  String.raw`\bpersonal bankers?|\bwealth (?:management |planning )?(?:associate|executive|relationship|planner|portfolio|consultant|banker|manager|specialist|trainee)s?\b`,
  String.raw`\bwealth banking|\bbanking relationship (?:executive|manager|officer)s?|\baffluent\b|\bpremier (?:business development|relationship)|(?:relationship|business development) manager,?\s*international clients`,
  String.raw`\bbranch banking sales|\bbanking sales|relationship manager,? wealth|relationship manager\s*[\/(\u2013-]\s*(?:mnc|local)\s*bank`,
].join('|'), 'i');

// professional words that keep a title with a finance word (operations, risk, IT, corporate banking, ...)
const KEEP_T = /private bank|corporate|commercial|\bsme\b|institutional|operations?\b|\bops\b|analyst|complian|\brisk\b|audit|technolog|\bdata\b|systems?\b|software|(?<!business )developer|engineer|product (?:manager|control|owner)|actuar|underwrit|claims|legal|counsel|accountant|accounting|treasury|partnerships?|reporting|\bcrime\b|fraud|\baml\b|\bkyc\b|\btax\b|fp&a|controller|middle office|back office|marketing (?:manager|executive|specialist)|human resource|\bhr\b|recruiter|multinational|paralegal|lawyer|solicitor/i;

// "IT" in capitals, in a title that is not all capitals (a lower-case "it", or "IT'S" in a shouted title, is just a word)
const IT_T = {test: (t) => /[a-z]/.test(t) && /\bIT\b(?!['\u2019]S)/.test(t)};
// jobs that are not sales even when the title has a sales word or an emoji
const TECH_T = /engineer|technician|technical|(?<!business )developer|software|programmer|chef|cook\b|driver|nurse|teacher|tutor|mechanic|electric|plumb|account(?:ant|ing)|audit|analyst|scientist|designer|architect|pharmac|therapist/i;

const SALESY = /sales|marketing|events?\b|promot|business (?:development|growth|developer|relations)|brand|client|customer|leader|crew|trainee|associate|ambassador|representative|outreach|campaign/i;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{231A}-\u{23FF}\u{2B05}-\u{2B55}\u{203C}\u{2049}\u{3030}\u{303D}]/u;

// pay and pitch cues in titles
const PAY_T = /customers provided|leads provided|be your own boss|unlimited (?:income|earning)|high commission|commission[- ]based|commission only|pure commission|quick money|salary\s*\+\s*comms?\s*\(/i;
const PITCH_T = /uncapped (?:potential|earnings?|income)|weekly pay(?:outs?)?\b|travel (?:opportunit|perks)|fun (?:environment|team|working)|work with friends|fast start|quick start|level up your career|rising star/i;

// "marketing crew", "brand promoting crew", "events crew": promoter and roadshow jobs
const CREW_T = /(?:marketing|sales|brand|promot\w*|events?|campaign|business|b2b|outreach|engagement|roadshow)\b[^|()]{0,25}\bcrew\b|\bcrew\b[^|()]{0,15}\b(?:marketing|sales|brand|promot|events?)/i;
const DAILY_T = /paid weekly|earn daily|daily pay|get paid to/i;

// "events / roadshow" sales, entry-level
const EVENTS_T = /\b(?:events?|roadshows?)\s*(?:&|and|\/|\(|,|-)?\s*(?:marketing|sales|brand|promotions?|activation)|\b(?:marketing|sales|brand)\s*(?:&|and|\/|\(|,|-)?\s*(?:events?|roadshows?)\b|\broadshows?\b/i;
const JUNIOR_T = /trainee|crew|representative|ambassador|associate|\bentry|no exp|training|fresh grad|immediate|urgent|weekly|junior/i;

// "training provided / no experience" with a finance product
const TRAIN_T = /training provided|entry[- ]level|no experience|no exp\b|fresh grad|no need experience|mid[- ]career switch/i;
const TRFIN_T = /wealth|insurance|financial (?:consultant|advis|services)|banking sales|\binvestment\b|relationship manager(?!.*private bank)/i;

// commission in the title of a consumer-sales job
const COMM_T = /\bcommission(?!ing)|\+\s*comms?\b|\bbasic\s*\+\s*comm/i;
const CONSUMER_T = /beauty|wellness|\bspa\b|slimming|aesthetic|door[- ]to[- ]door|roadshow|tele[- ]?sales|tele[- ]?marketing|promoter|ambassador|banking|insurance|wealth|financial|freelance/i;

// everyone who is paid by what they sell or bring in, whatever the product
const SELL_T = /\bsales\b|relationship (?:managers?|executives?|officers?|associates?|bankers?|specialists?|development)|\b(?:assistant |asst\.? |junior )?RMs?\b(?!\s*\d)|private bankers?\b|banker analyst|client (?:advis[eo]rs?|advisory|acquisition|partner)|(?<!risk )\bcoverage\b|client[- ]facing manager|(?:business|market|channel|client) development|\bBD(?:M|R|E)?\b|account (?:executives?|managers?|directors?)|corporate account|partnerships?\b|telemarket|tele[- ]?sales|(?:money|oil|commodity|freight|bullion|equity|bond|fx|futures|ship) (?:broker|dealer)s?|\bbrokers?\b|customer[- ]facing|merchant acqui|introducer|fund ?rais|investor relations?|investment counsell?or|sales[- ]trader/i;
// ... but not the people who check, count and support
const SELL_KEEP = /operations?\b|\bops\b|settlement|support (?:analyst|specialist)|analytics|data analyst|complian|\brisk\b|\bkyc\b|\baml\b|due diligence|surveillance|middle office|back office|reconcil|accountant|accounting|engineer|developer|audit|legal|credit admin|control\w*\b/i;
export const sellsTitle = (t) => SELL_T.test(String(t || '')) && !SELL_KEEP.test(String(t || ''));

/** Why a job title is a sales job the site leaves out ('' when it is not). */
export function salesTitle(title, co = '') {
  const t = String(title || '');
  if (BANK_T.test(t) && !/private bank|corporate|commercial|\bsme\b|operations?\b|analyst|complian|\brisk\b|technolog|\bdata\b|product|marketing (?:manager|executive)/i.test(t)) return 'bank';
  if (FIN_T.test(t) && !KEEP_T.test(t) && !IT_T.test(t) && !/\bbank\b/i.test(co)) return 'fin';
  if (sellsTitle(t)) return 'target';
  if (TECH_T.test(t) || IT_T.test(t)) return '';
  if (PAY_T.test(t) || DAILY_T.test(t) || (PITCH_T.test(t) && SALESY.test(t))) return 'pay';
  if (CREW_T.test(t)) return 'crew';
  if (EMOJI.test(t) && (SALESY.test(t) || !JOBNOUN_T.test(t))) return 'emoji';
  if (EVENTS_T.test(t) && JUNIOR_T.test(t)) return 'events';
  if (TRAIN_T.test(t) && TRFIN_T.test(t)) return 'train';
  if (COMM_T.test(t) && CONSUMER_T.test(t)) return 'comm';
  return '';
}

// description cues (scrape time only)
const PITCH_D = /(?:be|being) your own boss|unlimited (?:income|earning)|commission[- ]based|commission only|pure commission|no basic (?:salary|pay)|time freedom|passive income|build (?:and lead )?your own team|agency force|(?:warm |qualified )?leads (?:are |will be )?provided|customers? (?:are |will be )?provided|100% (?:customers|leads)/i;
const FINCODE_D = /\b(?:RES ?5|M9A?|CACS)\b/;
const FIN_D = new RegExp([
  String.raw`representative notification framework|financial advis[eo]ry? representatives?|investment[- ]linked (?:policies|plans?|products|insurance)`,
  String.raw`\bfinancial (?:consultants?|advis[eo]rs?|planners?|services consultants?)\b|financial advisory (?:sector|industry|firm|agency|career)`,
  String.raw`\b(?:clients?'?|customers?'?|their|individuals'?) (?:financial (?:objectives|needs|goals|plans?|situations?|portfolios?)|insurance (?:needs|portfolios?)|protection needs|retirement needs)`,
  String.raw`\b(?:sell|selling|promote|promoting|recommend|recommending|market|marketing|distribute|distributing|advise on|advising on|offer|offering)\s+(?:a (?:wide |full )?range of |our |the |suitable |various |different )?(?:insurance|wealth|investment|financial|unit trust|protection|retirement|savings)(?: and (?:insurance|wealth|investment|financial|protection|retirement|savings))?\s+(?:products|plans|policies|solutions)`,
  String.raw`\b(?:estate|retirement|wealth|insurance|legacy|financial) planning (?:needs|solutions|advice|services|to (?:clients|customers))|\bestate planning|\bwill writing|financial needs analysis|fact[- ]find`,
].join('|'), 'i');
// pay that depends on what is sold, said in the advert of any trade
const PAY_D = /(?:basic|base)(?: salary| pay)?\s*(?:\+|plus|and|&|with)\s*(?:an? )?(?:attractive |high |good |uncapped |monthly |sales )?commissions?\b|\b(?:attractive|uncapped|high|lucrative|monthly|sales|unlimited|generous) commissions?\b|\bcommissions? (?:scheme|structure|plan|payouts?|package|earned)\b|\+\s*commissions?\b|(?:meet|achieve|hit|exceed)(?:ing)? (?:the |your |monthly |individual |assigned )*sales (?:targets?|quotas?)/i;
const SALES_D = /commission(?!ing)|incentives?\b|sales targets?|prospect|cold[- ]call|referrals?|client base|build (?:your|a) (?:client|portfolio|team)|\bagency\b|recruit and (?:lead|build)|leadership track|be your own/i;
// support and office jobs stay even when their ad mentions the products
const DESC_KEEP_T = /support|admin|service|billing|\baccounts\b|accounts? (?:payable|receivable)|finance|social media|assistant|secretary|receptionist|clerk|coordinator/i;

/**
 * True when a job's description shows financial-product or commission sales (title + description text).
 * At a bank only the commission pitch counts: its private-banking and advisory jobs are kept, like their titles.
 */
export function salesText(text, title = '', co = '') {
  const t = String(title || '');
  if (KEEP_T.test(t) || TECH_T.test(t) || IT_T.test(t) || DESC_KEEP_T.test(t)) return false;
  const s = String(text || '');
  if (PITCH_D.test(s) || PAY_D.test(s)) return true;
  if (/\bbank\b/i.test(co)) return false;
  return (FINCODE_D.test(s) || FIN_D.test(s)) && SALES_D.test(s);
}

// employers whose other ads are kept even when many of their ads are sales jobs
const PROTECT_CO = /\bbank\b|banking corporation|insurance|assurance|\blife\b|universit|hospital|ministry|polytechnic|\bschool\b|government|authority|board\b/i;
// recruitment agencies: only their sales-type ads go, not their other clients' jobs
const AGENCY_CO = /recruit|staffing|personnel|manpower|adecco|randstad|persol|kelly|hays|michael page|robert walters|robert half|talent|search|placement|\bhr\b|employment|people ?profilers|consult|careers?\b|\bjobs?\b|workforce|outsourc|headhunt/i;
const SOFT_T = /sales|marketing|business (?:development|growth|developer|relations|executive|associate)|brand|customer|client|events?\b|promot|crew|ambassador|trainee|leader|(?:sales|marketing|business|brand|events?|customer|client|growth|engagement|campaign) associate|career|opportunit|campaign|outreach|engagement|growth|representative|\bentry|junior|fresh grad|weekly|immediate|urgent|\bfun\b|travel|hiring|rising star|future leaders/i;
const PRO_T = /engineer|technician|(?<!business )developer|programmer|software|accountant|audit|nurse|teacher|recruit(?:er|ment)|insurance (?:servicing|operations|executive|claims|underwrit)|operations|analyst|\bdata\b|finance|legal|complian|\brisk\b|actuar|underwrit|claims|scientist|designer|architect|pharmac|therapist|chef|driver/i;

// entry-level sales and marketing ads written to pull in beginners ("Marketing Associate (Entry Level, Training Provided)")
const SALESWORD_T = /sales|marketing|business (?:development|growth|developer|associate|executive|opportunit)|brand|customer (?:engagement|experience|relations)|client (?:engagement|relations|acquisition|success)|events?\b|promot|outreach|campaign|engagement|b2b|telemarketing|lead generation/i;
const LURE_T = /entry[- ]?level|no exp|no experience|training provided|mentorship|fast hiring|urgent|immediate|now hiring|asap|\bfun\b|crew|trainee|career progression|leadership (?:track|development)|weekly|fresh grads?|beginners|start (?:now|immediately|asap)|junior|rising star|travel/i;

/**
 * Employers treated as direct-sales outfits. rows: [{co, bad, title, junior}] (junior: the ad asks for no experience).
 * An employer with at least 4 ads is one when 40% or more of them are sales jobs, or 60% or more are sales jobs or
 * entry-level sales ads written to pull in beginners; or, with at least 8 ads, when 75% or more are sales or marketing
 * ads and 90% or more ask for no experience.
 */
export function salesCompanies(rows) {
  const by = new Map();
  for (const r of rows) {
    const e = by.get(r.co) || {k: 0, bad: 0, lure: 0, sw: 0, jr: 0};
    e.k++;
    const sw = SALESWORD_T.test(r.title || '');
    if (r.bad) e.bad++; else if (sw && LURE_T.test(r.title || '')) e.lure++;
    if (sw) e.sw++;
    if (r.junior) e.jr++;
    by.set(r.co, e);
  }
  const out = new Set();
  for (const [co, e] of by) {
    if (PROTECT_CO.test(co) || e.k < 4) continue;
    if (e.bad / e.k >= 0.4 || (e.bad + e.lure) / e.k >= 0.6 || (e.k >= 8 && e.sw / e.k >= 0.75 && e.jr / e.k >= 0.9)) out.add(co);
  }
  return out;
}

// a title with none of these is a slogan ("STILL UNEMPLOYED? LET'S CHANGE THAT"), not a job
const JOBNOUN_T = /executive|manager|officer|assistant|associate|engineer|analyst|specialist|consultant|coordinator|director|\blead\b|\bhead\b|technician|developer|designer|administrator|\badmin\b|clerk|crew|staff|operator|driver|supervisor|representative|ambassador|trainee|accountant|auditor|nurse|teacher|tutor|chef|cook|cashier|planner|advis[eo]r|agent|architect|scientist|researcher|lecturer|therapist|worker|cleaner|guard|controller|inspector|surveyor|programmer|tester|strategist|partner|marketer|writer|editor|producer|receptionist|secretary|banker|broker|dealer|trader|underwriter|actuary|lawyer|counsel|pharmacist|doctor|physician|recruiter|apprentice|leader|buyer|merchandiser|storekeeper|mechanic|electrician|technologist|instructor|trainer|coach|educator|counsell?or|caregiver|attendant|steward|captain|pilot|stylist|beautician|baker|barista|bartender|waiter|server|host|courier|rider|dispatcher|estimator|draft/i;

/** Whether another ad of such an employer goes too: all of a direct-sales outfit's ads; an agency's sales-type ads. */
export function salesCoRow(title, co) {
  const t = String(title || '');
  if (!JOBNOUN_T.test(t)) return true;
  if (PRO_T.test(t) || IT_T.test(t)) return false;
  return AGENCY_CO.test(co) ? SOFT_T.test(t) : true;
}

export const SALES_FLAG = 512;   // F.SALES in lib/mcf.mjs: the description showed financial-product or commission sales

/**
 * Which jobs to leave out. list: [{title, co, flags, exp}]. outfits: the employers treated as direct-sales outfits
 * (worked out from the list unless given). Returns {out: Set of list indexes, outfits}.
 */
export function salesOut(list, outfits = null) {
  const bad = list.map((j) => !!((j.flags & SALES_FLAG) || salesTitle(j.title, j.co)));
  const cos = outfits || salesCompanies(list.map((j, i) => ({co: j.co, bad: bad[i], title: j.title, junior: !j.exp || !!(j.flags & 64)})));
  const out = new Set();
  list.forEach((j, i) => { if (bad[i] || (cos.has(j.co) && salesCoRow(j.title, j.co))) out.add(i); });
  return {out, outfits: cos};
}
