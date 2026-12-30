// What kind of employer is it, and what kind of work? The site lists banks and the smaller firms around them (payments, securities
// and funds, corporate services). Technology and crypto giants, the Big Four and the large consultancies are left out on purpose.
//
// The industry code (SSIC) that comes with each advert on MyCareersFuture decides first; names decide where the code says
// "holding company" or is missing, and which banks are large ones. Shared by the daily run and both pages (the build copies this in).

export const GROUPS = [
  {k: 'bank', en: 'Banks', zh: '银行'},
  {k: 'branch', en: 'Branches of foreign banks', zh: '外国银行分行'},
  {k: 'pay', en: 'Payments, money transfer', zh: '支付、汇款'},
  {k: 'sec', en: 'Securities, funds', zh: '证券、基金'},
  {k: 'corp', en: 'Corporate services', zh: '公司服务'},
  {k: 'other', en: 'Other firms', zh: '其他公司'},
];
const L_ = (s) => new RegExp(`\\b(?:${s})\\b`, 'i');

// technology and crypto giants, the Big Four and the large consultancies
const BIG = L_('shopee|sea (?:labs|limited)|garena|seamoney|grab(?:taxi|car|food|fin|pay)?|tiktok|bytedance|google|microsoft|amazon|aws|meta platforms|facebook|apple|tencent|alibaba|lazada|huawei|oracle|ibm|salesforce|openai|anthropic|okx|okcoin|aux cayes|binance|coinbase|crypto\\.com|foris dax|bybit|stripe|paypal|visa worldwide|mastercard|accenture|deloitte|pwc|pricewaterhouse\\w*|ernst (?:&|and) young|ey|kpmg|mckinsey|boston consulting|bain (?:&|and)');

// banks with a full business in Singapore: the local and digital ones and the large international ones
const BANK = L_('dbs|posb|oversea-chinese banking|ocbc|united overseas bank|uob|bank of singapore|gxs bank|trust bank|maribank|anext bank|green link digital bank|hong leong finance|sing investments (?:&|and) finance|singapura finance|citibank|citicorp|citigroup|citi|standard chartered|hsbc|hongkong and shanghai banking|j\\.? ?p\\.? ?morgan|jpmorgan(?: chase)?|goldman sachs|morgan stanley|merrill lynch|bank of america|bofa|ubs|barclays|deutsche bank|bnp paribas|societe generale|credit agricole|natixis|maybank|malayan banking|cimb bank|rhb bank|mufg|sumitomo mitsui banking|smbc|mizuho|nomura|macquarie|state street|northern trust|bank of new york|bny|bank julius baer|lombard odier|pictet|union bancaire privee|anz|australia and new zealand banking');
const NOT_BANK = /kay hian|research institute|insur|recruit|securities|infrastructure and real assets|venture/i;
const BRANCH = /\bbank(?:ing)?\b|\bbanque\b|\bbanco\b|\bbancaire\b/i, NOBANK = /food bank|blood bank|data ?bank|power ?bank|bank ?note|milk bank|river ?bank|bankers? (?:association|hall)|cord blood|tissue bank|the bank (?:bar|bistro)|banking (?:academy|institute)|recruit|consult|software|technolog/i;
const PAY = L_('\\w*pay|\\w+ payments?|payments?|e-?wallet|remit\\w*|remittance|money ?(?:transfer|changer?s?|express)|transferto|thunes|nium|instarem|airwallex|wise(?: asia[- ]pacific)?|youtrip|you technologies|revolut|2c2p|adyen|xfers|straitsx|fazz|xendit|rapyd|razorpay|tazapay|singx|matchmove|liquid group|network for electronic transfers|nets|ez-?link|pingpong|lianlian|sunrate|xtransfer|payoneer|western union|moneygram|ria financial|currencycloud|ebury|convera|corpay|dlocal|worldline|global payments|fiserv|first data|boku|coda payments|opn|omise|photon ?dance|circle internet|paxos|coinhako|independent reserve|hashkey|bitgo|blockchain\\.com|matrixport|ripple(?: labs| markets)?|metacomp|dtcpay|digital treasures|hex trust|zodia|aspire ft|worldfirst|triple-?a(?: technologies)?|fireblocks|ebanx|wallex|cashfree|checkout\\.com|reap|volopay|spenmo|atome|kredivo');
const SEC = L_('securities|asset management|investment management|fund (?:management|services|administrat\\w*|solutions)|capital (?:management|partners|markets|advisors)|family office|futures|brokerage|private equity|hedge fund|trustees?|custod\\w+|phillip (?:securities|capital|futures)|kgi|kay hian|ifast|tiger brokers|moomoo|futu|webull|longbridge|saxo|ig asia|cmc markets|oanda|interactive brokers|stashaway|endowus|syfe|lion global|fullerton|eastspring|amundi|schroders?|abrdn|nikko|singapore exchange|sgx|abaxx|apex (?:fund|group)|iq-?eq|alter domus|citco|ocorian|trident trust|drw|jump trading|virtu financial|tower research capital|akuna capital|grasshopper|point72|dymon|quantedge|duxton');
const CORP = L_('corporate (?:services?|secretar\\w+|advisory)|corpserv|secretarial|incorp|vistra|tricor|boardroom|hawksford|tmf|acclime|ascentium|sleek|osome|rikvin|zico|lanturn|stone forest|nexia|crowe|baker tilly|bdo|rsm|moore stephens|mazars|grant thornton|pkf\\S*');

/** '' (none of these kinds), 'big' (left out) or a key of GROUPS except 'other'. ssic: the official industry code, if known */
export function groupOf(name, ssic = '') {
  const n = String(name || ''), c = String(ssic || '');
  if (BIG.test(n)) return 'big';
  if (/^78/.test(c)) return '';                                                 // employment agencies
  if (BANK.test(n) && !NOT_BANK.test(n)) return 'bank';
  if (/^641(?!1)/.test(c) || (BRANCH.test(n) && !NOBANK.test(n) && (!c || /^6[46]/.test(c)))) return 'branch';
  if (/^(?:64993|66195)/.test(c)) return 'pay';
  if (/^(?:6491|6492|65|662)/.test(c)) return '';                               // leasing, money lenders, insurance
  if (PAY.test(n) && (!c || /^(?:6[2346]|70)/.test(c))) return 'pay';
  if (/\bifast\b/i.test(n)) return 'sec';                                       // registered as an IT firm
  if (/^(?:66|643|64999)/.test(c) || (SEC.test(n) && (!c || /^(?:64|70)/.test(c)))) return 'sec';
  if (/^692/.test(c) || (CORP.test(n) && (!c || /^(?:69|70|82)/.test(c)))) return 'corp';
  return '';
}

// the name people know, for legal names that say something else (also what a search on LinkedIn or JobStreet needs)
const SHORT = [[/oversea-?chinese banking/i, 'OCBC'], [/^ocbc\b(?! sec)/i, 'OCBC'], [/united overseas bank/i, 'UOB'], [/^dbs\b(?! vickers)/i, 'DBS'], [/hongkong and shanghai banking|^hsbc\b/i, 'HSBC'],
  [/standard chartered/i, 'Standard Chartered'], [/bank of america|merrill lynch/i, 'Bank of America'], [/j\.? ?p\.? ?morgan/i, 'J.P. Morgan'], [/citibank|citigroup|citicorp/i, 'Citi'], [/goldman sachs/i, 'Goldman Sachs'], [/morgan stanley/i, 'Morgan Stanley'],
  [/deutsche bank/i, 'Deutsche Bank'], [/^ubs ag/i, 'UBS'], [/union bancaire privee/i, 'UBP'], [/bnp paribas(?! sec)/i, 'BNP Paribas'], [/credit agricole/i, 'Crédit Agricole'], [/societe generale/i, 'Société Générale'], [/malayan banking|^maybank\b(?! sec)/i, 'Maybank'],
  [/industrial and commercial bank of china/i, 'ICBC'], [/agricultural bank of china/i, 'Agricultural Bank of China'], [/china merchants bank/i, 'China Merchants Bank'], [/^bank of china\b/i, 'Bank of China'], [/bank rakyat indonesia/i, 'Bank Rakyat Indonesia'], [/bank mandiri/i, 'Bank Mandiri'], [/bank negara indonesia/i, 'Bank Negara Indonesia'],
  [/australia and new zealand banking/i, 'ANZ'], [/sumitomo mitsui banking/i, 'SMBC'], [/^mufg bank/i, 'MUFG'], [/^gic private/i, 'GIC'], [/singapore exchange/i, 'SGX'], [/^ifast/i, 'iFAST'], [/^hl bank/i, 'HL Bank']];
export const shortName = (co) => { const x = SHORT.find(([rx]) => rx.test(String(co || ''))); return x ? x[1] : ''; };

// ministries, statutory boards, town councils and other public bodies hire citizens (some also PRs); A*STAR, public
// hospitals, universities and polytechnics also hire foreigners, so they are not on this list
const GOV_CO = /^(?:ministry (?:of|for) (?:education|health|manpower|finance|defence|home affairs|foreign affairs|law|trade|national development|social|sustainability|transport|culture|digital|communications)|mindef\b)|singapore (?:civil defence|police) force|land transport authority|singapore land authority|central provident fund board|housing (?:&|and) development board|economic development board|inland revenue authority|monetary authority of singapore|maritime and port authority|civil aviation authority|urban redevelopment authority|national environment agency|skills and workforce development agency|workforce singapore|skillsfuture singapore|enterprise singapore|government technology agency|defence science and technology agency|home team science|cyber security agency|immigration (?:&|and) checkpoints|singapore tourism board|health promotion board|national parks board|public utilities board|sport singapore|infocomm media development authority|energy market authority|accounting and corporate regulatory authority|singapore food agency|national library board|people'?s association|institute of technical education|\btown council\b|judiciary|supreme court|state courts|attorney-general|auditor-general|public service division|prime minister'?s office/i;
export const isPublic = (co) => GOV_CO.test(String(co || ''));

// ---- what kind of work, read from the title ----
const KYC_T = /complian|financial crime|\bfcc\b|\bfcs\b|\bkyc\b|\baml\b|\bcdd\b|\bcft\b|anti[- ]money|sanction|screening|due diligence|onboarding|fraud|regulatory(?! affairs)|transaction (?:monitoring|surveillance)|surveillance|circumstances review|know your/i;
const OPS_T = /settlement|reconcil|payment|remittance|clearing|trade (?:finance|operations?|support|settlement|processing|services)|\boperations?\b|\bops\b|back[- ]office|middle[- ]office|custody|treasury|cash management|transaction|trust (?:officer|administrator|administration)|fund (?:operations?|account\w*|admin\w*|services)|corporate actions?|loans? (?:officer|operations?|admin\w*)|credit (?:admin\w*|operations?)|collateral|securities services|channel registration/i;
const RISK_T = /\brisk\b|\bcredit\b(?=.*\b(?:analyst|risk|control|research|review|officer|assessment)\b)|limits? monitoring|model validation|stress test/i;
const DATA_T = /\bdata\b(?! (?:cent|entry))|analytics|business analyst|product (?:manager|owner|analyst|operations)|fintech|digital (?:bank|asset|payment|transformation)|automation|strategy|transformation/i;
// not this kind of work even when a word above is in the title
const NOT_T = /engineer|developer|\btechnical\b|technolog(?:y|ies)\b|\btraders?\b|accounts? (?:executive|assistant|payable|receivable)|\bAP\/AR\b|architect|programmer|\bcloud\b|network|software|devops|\bqa\b|cyber|infrastructure|\bhr\b|human resource|people (?:services|operations)|talent|recruit|payroll|marketing|\bbrand|content|design|facilit|premises|kitchen|chef|cook|retail (?:operations|store)|store|warehouse|logistics|\bfleet|aircraft|vessel|legal counsel|tax\b|\baudit|executive assistant|secretar(?:y|ial)|driver|receptionist|teacher|nurse|clinic|patient|food|\bEHS\b|(?<!trust & )(?<!trust and )safety|environment|food|construction|building/i;
// programmes that banks and funds run for new graduates
const GRAD_T = /graduate (?:talent |analyst |development |leadership )?(?:program(?:me)?|trainee|scheme|analyst)|management (?:associate|trainee)|professionals programme|future banker|graduate officer/i;
/** 'grad' | 'kyc' | 'ops' | 'risk' | 'data' | '' */
export function workOf(title) {
  const t = String(title || '');
  if (GRAD_T.test(t)) return /marketing|\bhr\b|human resource|audit|technology|engineer|software|developer|cyber/i.test(t) ? '' : 'grad';
  if (KYC_T.test(t) && !/engineer|developer|^\W*IT compliance|trade compliance|\bEHS\b|safety|environment|food|product compliance|building|\btax\b/i.test(t)) return 'kyc';
  if (NOT_T.test(t)) return '';
  return RISK_T.test(t) ? 'risk' : OPS_T.test(t) ? 'ops' : DATA_T.test(t) ? 'data' : '';
}
// other firms count only for work that is plainly about customers' money: checks, payments, reconciliation
const STRICT_T = /\bkyc\b|\baml\b|anti[- ]money|financial crime|transaction monitoring|payment (?:operations?|analyst|specialist|risk|compliance)|payments? (?:operations?|analyst|specialist|risk|compliance)|reconcil|settlements? (?:analyst|specialist|officer|executive|operations?)|treasury (?:analyst|operations?|executive)|fraud (?:risk|analyst|investigat\w*|intelligence|operations?|prevention|detection|monitoring)|(?:investment|fund|payments?|settlements?) (?:ops|operations)\b|\b(?:ops|operations) (?:analyst|executive|associate|specialist)\b.*\b(?:treasury|investment|fund|settlement)s?\b/i;
/** The group of an advert: its employer's, or 'other' when the work itself is plainly about customers' money. '' and 'big' are not listed */
export const placeOf = (co, ssic, title) => groupOf(co, ssic) || (strictWork(title) && !/^(?:78|84|85)/.test(String(ssic || '')) && !/consult|outsourc|staff|personnel|persol|recruit|authority|ministry|government/i.test(String(co || '')) ? 'other' : '');
export const strictWork = (title) => STRICT_T.test(String(title || '')) && !NOT_T.test(String(title || ''));
// ---- which of the day's internships to show ----
const PHD_T = /\bph\.?\s?d\b|postdoc/i, KIND_TRACK = {kyc: 'fta', ops: 'fta', risk: 'fta', bi: 'dsa', ds: 'dsa', de: 'dsa'};
/** The rows of data/interns.json for one MITB track, best first: five months or more, then financial employers, then by kind of work (order),
 *  newest first. Ads with the same name at one employer are one row (n: how many). o: cit = citizen or PR (public bodies take only them);
 *  langs = a Set of language codes (without it languages are not looked at); of = which of a row's kinds to show for this track */
export function pickInterns(list, track, o = {}) {
  const same = new Map(), long = (x) => (x.mo && x.mo[1] >= 5 ? 0 : 1), order = o.order || ['kyc', 'ops', 'risk', 'bi', 'ds', 'de', ''], of = o.of || ((w) => w.find((k) => KIND_TRACK[k] === track) || '');
  return (Array.isArray(list) ? list : []).filter((x) => x.g && x.g !== 'big' && (x.k || []).includes(track) && /^https:/.test(x.u) && !PHD_T.test(x.t)
      && (o.cit || (!((x.fl || 0) & 1) && !x.gv)) && !(o.langs && (x.lg || []).length && x.lg.every((l) => !o.langs.has(l))))
    .map((x) => ({...x, wk: of(x.w || []), n: 1}))
    .sort((a, b) => long(a) - long(b) || (a.g === 'other') - (b.g === 'other') || order.indexOf(a.wk) - order.indexOf(b.wk) || String(b.p).localeCompare(String(a.p)))
    .filter((x) => { const k = `${shortName(x.co) || x.co}|${x.t.replace(/\(.*?\)/g, ' ').replace(/\W+/g, ' ').trim()}`.toLowerCase(), first = same.get(k); if (first) { first.n++; return false; } same.set(k, x); return true; });
}
