// What kind of employer is it? Banks, payment firms, securities and fund houses and corporate-service firms are the places a
// fintech graduate applies to; technology giants, crypto giants and the Big Four are left out on purpose (their names are below).
// The first word belongs to the official industry code (SSIC) that comes with each advert on MyCareersFuture; names decide where
// the code is missing or says "holding company". Shared by the daily run and both pages (the build copies this file in).

export const GROUPS = [
  {k: 'bank', en: 'Banks', zh: '银行'},
  {k: 'branch', en: 'Branches of foreign banks', zh: '外国银行的分行'},
  {k: 'pay', en: 'Payments and money transfer', zh: '支付、汇款'},
  {k: 'sec', en: 'Securities and funds', zh: '证券、基金'},
  {k: 'corp', en: 'Corporate services', zh: '公司服务'},
];

// technology and crypto giants, the Big Four and the large consultancies
const BIG = /\b(?:shopee|sea (?:labs|limited)|garena|monee|seamoney|grab(?:taxi|car|food|fin|pay)?|tiktok|bytedance|google|microsoft|amazon|aws|meta platforms|facebook|apple|tencent|alibaba|lazada|huawei|oracle|ibm|salesforce|openai|anthropic|okx|okcoin|aux cayes|binance|coinbase|crypto\.com|foris dax|bybit|stripe|paypal|visa worldwide|mastercard|accenture|deloitte|pwc|pricewaterhouse\w*|ernst (?:&|and) young|ey (?:corporate|advisory|solutions)|kpmg|mckinsey|boston consulting|bain (?:&|and))\b/i;

const L_ = (s) => new RegExp(`\\b(?:${s})\\b`, 'i');
// banks with a business of their own in Singapore: the local ones, the digital ones and the large international ones
const BANK = L_('dbs|posb|oversea-chinese banking|ocbc|united overseas bank|uob|bank of singapore|gxs bank|trust bank|maribank|anext bank|green link digital bank|citibank|citi (?:bank|group)|citigroup|standard chartered|hsbc|hongkong and shanghai banking|j\\.? ?p\\.? ?morgan|jpmorgan(?: chase)?|goldman sachs|morgan stanley|merrill lynch|bank of america|bofa|ubs|credit suisse|barclays|deutsche bank|bnp paribas|societe generale|credit agricole|natixis|maybank|malayan banking|cimb bank|rhb bank|mufg|sumitomo mitsui banking|smbc|mizuho|nomura|macquarie|state street|northern trust|bank of new york|bny|bank julius baer|julius baer|lombard odier|pictet|bank of china|industrial and commercial bank of china|icbc|china construction bank|agricultural bank of china|anz|australia and new zealand banking');
const BRANCH = /\bbank(?:ing)?\b|\bbanque\b|\bbanco\b|\bbancaire\b/i, NOBANK = /food bank|blood bank|data ?bank|power ?bank|bank ?note|milk bank|river ?bank|bankers? (?:association|hall)|piggy|cord blood|tissue bank|the bank (?:bar|bistro)|banking (?:academy|institute)|recruit|consult|software|technolog/i;
const PAY = L_('\\w*pay|\\w+ payments?|payments?|e-?wallet|remit\\w*|remittance|money ?(?:transfer|changer?s?|express)|transferto|thunes|nium|instarem|airwallex|wise asia|youtrip|you technologies|revolut|2c2p|adyen|xfers|straitsx|fazz|xendit|rapyd|razorpay|tazapay|singx|matchmove|liquid group|network for electronic transfers|nets|ez-?link|pingpong|lianlian|sunrate|xtransfer|payoneer|western union|moneygram|ria financial|currencycloud|ebury|convera|corpay|dlocal|worldline|global payments|fiserv|first data|boku|coda payments|opn|omise|photon ?dance|circle internet|paxos|coinhako|independent reserve|hashkey|bitgo|blockchain\\.com|matrixport|ripple(?: labs| markets)?|metacomp|dtcpay|digital treasures|hex trust|zodia|aspire ft|worldfirst|triple-?a (?:technologies)?|fireblocks|ebanx|wallex|cashfree|checkout|reap|volopay|spenmo|atome|kredivo|anymind pay');
const SEC = L_('securities|asset management|investment management|fund (?:management|services|administrat\\w*|solutions)|capital (?:management|partners|markets|advisors)|family office|futures|brokerage|brokers?|private equity|ventures?|hedge fund|wealth|trust(?:ees?)?|custod\\w+|phillip (?:securities|capital|futures)|kgi|kay hian|ifast|tiger brokers|moomoo|futu|webull|longbridge|saxo|ig asia|cmc markets|oanda|interactive brokers|stashaway|endowus|syfe|lion global|fullerton|eastspring|amundi|schroders?|fidelity|blackrock|pimco|abrdn|nikko|singapore exchange|sgx|abaxx|apex (?:fund|group)|iq-?eq|alter domus|citco|ss&c|ocorian|trident|drw|jump trading|virtu|tower research|akuna|grasshopper|point72|dymon|quantedge|duxton');
const CORP = L_('corporate (?:services?|secretar\\w+|advisory)|corpserv|secretarial|incorp(?:oration)?|incorp global|vistra|tricor|boardroom|hawksford|tmf|acclime|sleek|osome|rikvin|zico|lanturn|stone forest|nexia|crowe|baker tilly|bdo|rsm|moore stephens|mazars|forvis|grant thornton|accounting (?:services|solutions|corporation)|business (?:advisory|services) (?:services)?');

/** '' (another kind of employer), 'big' (left out) or one of GROUPS. ssic: the official industry code, if known */
export function groupOf(name, ssic = '') {
  const n = String(name || ''), c = String(ssic || '');
  if (BIG.test(n)) return 'big';
  if (/^78/.test(c)) return '';                                   // employment agencies
  if (BANK.test(n) && !/insur|recruit|securities/i.test(n)) return 'bank';
  if (/^641(?!10)/.test(c)) return 'branch';
  if (BRANCH.test(n) && !NOBANK.test(n) && (!c || /^6[46]/.test(c))) return 'branch';
  if (PAY.test(n) && (!c || /^(?:6[1-6]|70|82)/.test(c))) return 'pay';
  if (/^(?:661[23]|663|643)/.test(c)) return 'sec';
  if (SEC.test(n) && (!c || /^6[46]/.test(c))) return 'sec';
  if (/^6(?:49|61)/.test(c)) return 'sec';
  if (/^(?:692|8211)/.test(c) || (CORP.test(n) && (!c || /^(?:69|70|82)/.test(c)))) return 'corp';
  return '';
}
