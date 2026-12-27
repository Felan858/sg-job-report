// The skills and topics this site can recognise in a job advert, one list for every source: government-portal ads carry
// the employer's own skill tags, career-site ads only their text. Both are turned into the same short list of keys, so a
// direction learned from one kind of ad can be recognised in the other (lib/learn.mjs), and so the page can say which
// skills a job asks for and which of them you have.
//
// [key, English name, Chinese name, pattern]. Patterns are matched on the raw text; those without the i flag need the
// capital letters (so "excel in a team" is not the program Excel).
export const VOC = [
  // data
  ['sql', 'SQL', 'SQL', /\b(?:my|postgre|ms ?|no|t-?|pl\/)?sql\b/i],
  ['python', 'Python', 'Python', /\bpython\b|\bpandas\b|\bnumpy\b/i],
  ['rlang', 'R', 'R 语言', /\bR programming\b|\bRStudio\b|\bR language\b|(?<=[,/] ?|\bor |\band )R(?= ?[,/).;]| (?:or|and) )|\(R(?= ?[,/])/],
  ['excel', 'Excel', 'Excel', /\b(?:MS|Microsoft|Advanced|advanced) Excel\b|\bmicrosoft excel\b|\bExcel\b(?! (?:in|at|as|within|under|through|when|while|and)\b)|\bVBA\b|\bexcel macros?\b/],
  ['powerbi', 'Power BI', 'Power BI', /\bpower ?bi\b/i],
  ['tableau', 'Tableau', 'Tableau', /\btableau\b/i],
  ['bitools', 'Other BI tools', '其他报表工具', /\blooker\b|\bqlik\w*|\bmetabase\b|\bsuperset\b|\bquicksight\b|\bBI tools?\b|\bbusiness intelligence\b/i],
  ['dash', 'Dashboards and reports', '做报表和看板', /\bdashboards?\b|\bdashboarding\b|\bmanagement reporting\b|\bmanagement information\b/i],
  ['dataviz', 'Data visualisation', '数据可视化', /\bdata visuali[sz]ations?\b|\bvisuali[sz]ation tools?\b/i],
  ['analysis', 'Data analysis', '数据分析', /\bdata analy\w+|\banaly[sz](?:e|ing) (?:\w+ ){0,3}data\b|\bdata[- ]driven\b|\bbusiness analytics\b|\badvanced analytics\b|\bquantitative analysis\b/i],
  ['stats', 'Statistics', '统计', /\bstatistics\b|\bstatistical\b|\bregression\b|\bhypothesis test\w*|\beconometrics?\b|\bprobability\b/i],
  ['abtest', 'A/B testing', 'A/B 测试', /\ba\/b[- ]test\w*|\bab testing\b|\bcausal inference\b|\bexperiment(?:ation| design)\b/i],
  ['forecast', 'Forecasting', '预测', /\bforecast\w*\b|\btime[- ]series\b|\bpredictive model\w*|\bdemand planning\b/i],
  ['etl', 'Data pipelines (ETL)', '数据管道（ETL）', /\bETL\b|\bELT\b|\bdata pipelines?\b|\bdata ingestion\b|\bairflow\b|\bdbt\b/i],
  ['dw', 'Data warehouses', '数据仓库', /\bdata warehous\w*|\bsnowflake\b|\bredshift\b|\bbigquery\b|\bdata ?lakes?\b|\bdatabricks\b|\bclickhouse\b/i],
  ['bigdata', 'Big-data tools (Spark, Kafka)', '大数据工具（Spark、Kafka）', /\bspark\b|\bpyspark\b|\bhadoop\b|\bflink\b|\bkafka\b|\bhive\b|\bbig data\b/i],
  ['datamodel', 'Data modelling', '数据建模', /\bdata model\w*|\bdata architecture\b/i],
  ['dgov', 'Data governance and quality', '数据治理和质量', /\bdata governance\b|\bdata quality\b|\bdata management\b|\bmaster data\b|\bmetadata\b|\bdata lineage\b|\bdata accuracy\b/i],
  ['sas', 'SAS, SPSS or Stata', 'SAS、SPSS 或 Stata', /\bSAS\b|\bSPSS\b|\b[Ss]tata\b|\bMATLAB\b|\bmatlab\b/],
  // AI
  ['ml', 'Machine learning', '机器学习', /\bmachine[- ]learning\b|\bscikit\b|\bxgboost\b|\bML (?:models?|engineer\w*|algorithms?|systems?|pipelines?)\b/i],
  ['dl', 'Deep learning', '深度学习', /\bdeep learning\b|\bneural networks?\b|\bpytorch\b|\btensorflow\b|\breinforcement learning\b/i],
  ['llm', 'Generative AI and LLMs', '大模型和生成式 AI', /\bLLMs?\b|\blarge language models?\b|\bgen(?:erative)? ?ai\b|\bprompt engineering\b|\bRAG\b|\blangchain\b|\bAI agents?\b|\bagentic\b|\bmulti-agent\b/i],
  ['nlp', 'Language processing (NLP)', '自然语言处理', /\bNLP\b|\bnatural language processing\b/i],
  ['cv', 'Computer vision', '计算机视觉', /\bcomputer vision\b|\bimage (?:recognition|processing)\b|\bopencv\b|\bvideo analytics\b/i],
  ['recsys', 'Recommendation systems', '推荐系统', /\brecommendation (?:systems?|engines?|algorithms?|models?)\b|\branking (?:models?|algorithms?)\b/i],
  ['mlops', 'MLOps', 'MLOps', /\bmlops\b|\bmodel (?:deployment|serving|monitoring)\b/i],
  ['algo', 'Algorithms', '算法', /\balgorithms?\b|\bdata structures?\b/i],
  // software
  ['java', 'Java', 'Java', /\bjava\b(?! ?script)|\bspring boot\b/i],
  ['js', 'JavaScript / web', 'JavaScript / 网页', /\bjavascript\b|\btypescript\b|\breact(?:\.?js| native)?\b|\bvue(?:\.?js)?\b|\bangular\w*|\bnode\.?js\b|\bhtml\b|\bcss\b/i],
  ['cpp', 'C++, C# or .NET', 'C++、C# 或 .NET', /\bC\+\+|\bC#|(?<!\w)\.NET\b|\bASP\.NET\b/i],
  ['golang', 'Go, Rust, Scala or Kotlin', 'Go、Rust、Scala 或 Kotlin', /\bgolang\b|\bRust\b|\bScala\b|\bKotlin\b/],
  ['api', 'APIs', '接口（API）', /\bAPIs?\b|\bmicroservices?\b|\bRESTful\b/],
  ['git', 'Git and CI/CD', 'Git 和 CI/CD', /\bgit(?:hub|lab)?\b|\bversion control\b|\bCI\/CD\b|\bjenkins\b|\bdevops\b/i],
  ['cloud', 'Cloud (AWS, Azure, GCP)', '云（AWS、Azure、GCP）', /\bAWS\b|\bamazon web services\b|\bazure\b|\bgoogle cloud\b|\bGCP\b|\bcloud (?:platforms?|computing|infrastructure|services)\b/i],
  ['container', 'Docker and Kubernetes', 'Docker 和 Kubernetes', /\bdocker\b|\bkubernetes\b|\bk8s\b|\bterraform\b|\bansible\b/i],
  ['linux', 'Linux', 'Linux', /\blinux\b|\bunix\b|\bshell script\w*|\bbash\b/i],
  ['swdev', 'Software development', '软件开发', /\bsoftware (?:development|engineering|design|architecture)\b|\bprogramming\b|\bcoding\b|\bobject[- ]oriented\b/i],
  ['qa', 'Software testing', '软件测试', /\btest automation\b|\bautomated test\w*|\bselenium\b|\btest cases?\b|\bquality assurance (?:&|and) testing\b|\bunit test\w*|\bregression testing\b/i],
  ['itsup', 'IT support and networks', 'IT 支持和网络', /\bhelp ?desk\b|\bdesktop support\b|\btechnical support\b|\bactive directory\b|\bTCP\/IP\b|\bCCNA\b|\bnetwork (?:administration|infrastructure|engineering|troubleshooting)\b|\brouters?\b/i],
  // digital business
  ['req', 'Requirements analysis', '需求分析', /\b(?:business|user|functional|system|technical) requirements?\b|\brequirements? (?:gathering|analysis|elicitation|traceability|definition|documentation)\b|\bfunctional specifications?\b|\buser stor(?:y|ies)\b|\bBRDs?\b|\bgap analysis\b/i],
  ['uat', 'User acceptance testing', '用户验收测试（UAT）', /\bUAT\b|\buser acceptance\b|\bacceptance criteria\b/i],
  ['process', 'Process improvement', '流程改进', /\bprocess (?:improvements?|mapping|re-?engineering|optimi[sz]ation|automation|design|excellence|efficiency)\b|\bworkflow (?:automation|design|optimi[sz]ation)\b|\bbusiness process\w*|\blean six sigma\b|\bsix sigma\b|\bstreamlin\w+/i],
  ['change', 'Change management', '变革管理', /\bchange management\b|\bchange requests?\b/i],
  ['agile', 'Agile, Scrum, Jira', '敏捷、Scrum、Jira', /\bagile\b|\bscrum\b|\bsprints?\b|\bkanban\b|\bjira\b|\bconfluence\b/i],
  ['pm', 'Project management', '项目管理', /\bproject (?:management|planning|coordination|delivery|plans?|manager|timelines?|scope|stakeholders?)\b|\bPMP\b|\bprince2\b|\bprogram(?:me)? management\b/i],
  ['stake', 'Working with stakeholders', '和各部门沟通', /\bstakeholders?\b|\bcross[- ]functional\b/i],
  ['prod', 'Product management', '产品管理', /\bproduct (?:roadmaps?|management|strategy|requirements?|backlogs?|owners?|life ?cycle|discovery|development|managers?)\b|\bPRDs?\b|\bgo-to-market\b/i],
  ['erp', 'ERP (SAP, Oracle)', 'ERP（SAP、Oracle）', /\bSAP\b|\bERP\b|\boracle\b|\bnetsuite\b|\bdynamics 365\b|\bworkday\b/i],
  ['crm', 'CRM (Salesforce)', 'CRM（Salesforce）', /\bsalesforce\b|\bCRM\b|\bhubspot\b|\bzendesk\b/i],
  ['itsm', 'IT service management', 'IT 服务管理', /\bservicenow\b|\bITIL\b|\bITSM\b|\bservice level agreement\b/i],
  ['rpa', 'Automation and low-code', '自动化和低代码', /\bRPA\b|\buipath\b|\bpower (?:automate|apps|platform)\b|\blow[- ]code\b|\bno[- ]code\b|\bautomation (?:technology|tools?)\b/i],
  ['digital', 'Digital transformation', '数字化转型', /\bdigital transformation\b|\bdigiti[sz]ation\b|\bdigitali[sz]ation\b|\bsystem(?:s)? (?:integration|implementation)\b/i],
  ['ux', 'User experience', '用户体验', /\bUX\b|\bfigma\b|\bwirefram\w*|\buser research\b|\busability\b|\buser experience\b/i],
  ['consult', 'Consulting', '咨询', /\bconsulting\b|\bconsultancy\b/i],
  ['vendor', 'Vendor management', '供应商管理', /\bvendor management\b|\bvendors? (?:relationships?|coordination|selection)\b/i],
  // finance and payments
  ['kyc', 'KYC', 'KYC（客户审查）', /\bKYC\b|\bknow your (?:customer|client)\b|\b(?:customer|client|enhanced) due diligence\b|\bCDD\b|\bEDD\b/i],
  ['aml', 'Anti-money laundering', '反洗钱', /\bAML\b|\banti[- ]money\b|\bCFT\b|\bsanctions?\b|\btransaction monitoring\b|\bfinancial crimes?\b|\bsuspicious (?:transactions?|activit\w+)\b/i],
  ['fraud', 'Fraud', '反欺诈', /\bfraud\w*\b/i],
  ['credit', 'Credit risk', '信用风险', /\bcredit (?:risk|analysis|assessment|policy|policies|model\w*|scoring|portfolio|management|control)\b|\bunderwriting\b/i],
  ['risk', 'Risk management', '风险管理', /\brisk (?:management|assessments?|analysis|controls?|model\w*|frameworks?|mitigation|and compliance)\b|\b(?:market|operational|liquidity|enterprise) risk\b/i],
  ['comp', 'Compliance and regulation', '合规和监管', /\bregulatory\b|\bcompliance (?:monitoring|frameworks?|program\w*|policies|procedures|requirements?|risk)\b|\bMAS (?:regulations?|notices?|guidelines?|requirements?|licen\w+)\b/i],
  ['pay', 'Payments', '支付', /\bpayments? (?:systems?|processing|gateways?|rails?|solutions?|industry|products?|methods?|operations|infrastructure|platforms?|services?|landscape|ecosystem|flows?)\b|\bcross-border payments?\b|\bcard schemes?\b|\bacquiring\b|\bPayNow\b|\bmerchant (?:acquir\w+|onboarding|services)\b|\bdigital wallets?\b/i],
  ['crypto', 'Crypto and blockchain', '加密货币和区块链', /\bcrypto(?:currenc\w+|currency)?\b|\bblockchain\b|\bdigital assets?\b|\bstablecoins?\b|\bdefi\b|\bweb3\b|\bsmart contracts?\b/i],
  ['trading', 'Trading and markets', '交易和市场', /\btrading\b|\bderivatives?\b|\bequities\b|\bfixed income\b|\bmarket making\b|\bmarket data\b|\bcommodit(?:y|ies)\b|\bhedging\b/i],
  ['treasury', 'Treasury and cash', '资金管理', /\btreasury\b|\bcash (?:management|flow)\b|\bliquidity management\b/i],
  ['recon', 'Settlement and reconciliation', '结算和对账', /\breconcil\w+|\bsettlements?\b|\btrade (?:support|processing|lifecycle|capture)\b|\bcorporate actions?\b|\b(?:middle|back)[- ]office\b/i],
  ['finmodel', 'Financial analysis', '财务分析', /\bfinancial (?:model\w*|analysis|planning|statements?|reporting|performance)\b|\bFP&A\b|\bbudgeting\b|\bvaluations?\b|\bP&L\b/i],
  ['mktdata', 'Bloomberg, Murex and the like', 'Bloomberg、Murex 等', /\bbloomberg\b|\brefinitiv\b|\bmurex\b|\bcalypso\b/i],
  ['acct', 'Accounting', '会计', /\baccounting\b|\bIFRS\b|\bGAAP\b|\bgeneral ledger\b|\baccounts (?:payable|receivable)\b|\btaxation\b|\bbookkeeping\b/i],
  // security
  ['siem', 'Security monitoring (SIEM)', '安全监控（SIEM）', /\bSIEM\b|\bsplunk\b|\bqradar\b|\blog (?:analysis|management|monitoring)\b|\bsecurity (?:monitoring|operations)\b/i],
  ['ir', 'Threats and incident response', '威胁和应急响应', /\bincident (?:response|handling)\b|\bdigital forensics?\b|\bthreats? (?:hunting|intelligence|detection|model\w*|analysis)\b|\bmalware\b/i],
  ['pentest', 'Penetration testing', '渗透测试', /\bpen(?:etration)?[- ]?test\w*|\bVAPT\b|\bvulnerabilit(?:y|ies)\b|\bred team\w*|\bburp suite\b|\bmetasploit\b/i],
  ['netsec', 'Network security', '网络安全设备', /\bfirewalls?\b|\bintrusion\b|\bnetwork security\b|\bWAF\b|\bendpoint (?:security|protection)\b|\bEDR\b/i],
  ['iam', 'Identity and access', '身份和权限管理', /\bidentity (?:and|&) access\b|\bIAM\b|\bprivileged access\b|\bsingle sign-on\b/i],
  ['grc', 'Security governance and audit', '安全治理和审计', /\bGRC\b|\bISO ?27001\b|\bNIST\b|\bSOC ?2\b|\bsecurity (?:governance|polic(?:y|ies)|compliance|audits?|frameworks?|standards?|controls?|architecture)\b|\bPCI[- ]?DSS\b|\bITGC\b|\bIT audits?\b|\btechnology risk\b/i],
  ['cysec', 'Cybersecurity', '网络安全', /\bcyber ?security\b|\binformation security\b|\binfosec\b|\bcloud security\b|\bapplication security\b|\bdevsecops\b|\bCISSP\b|\bCISA\b|\bCISM\b/i],
  ['privacy', 'Data protection', '数据隐私', /\bdata (?:privacy|protection)\b|\bPDPA\b|\bGDPR\b/i],
  // the rest of office work: tells the directions apart from other jobs
  ['ppt', 'Presentations', '做演示和汇报', /\bpowerpoint\b|\bpresentation skills?\b|\bpresentations\b/i],
  ['custsvc', 'Customer service', '客户服务', /\bcustomer (?:service|support|experience|success|satisfaction)\b|\bclient servic\w+/i],
  ['sales', 'Sales', '销售', /\bsales\b|\bbusiness development\b|\bpre-?sales\b|\baccount management\b|\blead generation\b/i],
  ['mkt', 'Marketing', '市场营销', /\bmarketing\b|\bsocial media\b|\bbranding\b|\bSEO\b|\bcontent creation\b/i],
  ['hr', 'HR and recruiting', '人事招聘', /\bhuman resources?\b|\brecruit(?:ment|ing)\b|\bpayroll\b|\btalent (?:acquisition|management)\b/i],
  ['admin', 'Office administration', '行政', /\badministrative\b|\bdata entry\b|\bdocumentation skills?\b|\bfiling\b|\boffice administration\b|\bcalendar management\b/i],
  ['logi', 'Logistics and supply chain', '物流和供应链', /\blogistics\b|\bsupply chain\b|\bwarehous(?:e|ing)\b|\binventory\b|\bfreight\b|\bprocurement\b/i],
  ['aviation', 'Aviation', '航空', /\baviation\b|\bairlines?\b|\bairports?\b|\baircraft\b|\bflight operations\b/i],
  ['engr', 'Engineering and factories', '工程和工厂', /\bAutoCAD\b|\bsolidworks\b|\bmanufacturing\b|\bmechanical\b|\belectrical engineering\b|\bcommissioning\b|\bPLC\b|\bsemiconductors?\b|\bcivil engineering\b/i],
  ['health', 'Healthcare', '医疗', /\bnursing\b|\bpatients?\b|\bclinical\b|\bmedical\b|\bhealthcare\b|\bpharmac\w+|\bbiolog\w+|\blaboratory\b/i],
  ['teach', 'Teaching', '教学', /\bteaching\b|\bcurriculum\b|\bearly childhood\b|\blesson plans?\b|\btutoring\b|\bclassroom\b/i],
  ['hosp', 'Hospitality and retail', '酒店和零售', /\bhospitality\b|\bfood (?:and|&) beverage\b|\brestaurants?\b|\bretail (?:operations|sales)\b|\bcooking\b|\bhousekeeping\b/i],
];
export const VKEY = VOC.map((v) => v[0]);
export const VIDX = new Map(VKEY.map((k, i) => [k, i]));

/** The skills found in a text (or in a list of tags joined into one), as indexes into VOC. */
export function skillsIn(text) {
  const s = String(text || ''), out = [];
  for (let i = 0; i < VOC.length; i++) if (VOC[i][3].test(s)) out.push(i);
  return out;
}
// what each MITB track teaches, read from the names of its core courses (lib/tracks.mjs); every track starts with Python,
// statistics and spreadsheets
const EVERY = ['python', 'stats', 'excel', 'analysis'];
export const TEACH = {
  dsa: [...EVERY, 'sql', 'ml', 'dataviz', 'dash', 'forecast'],
  fta: [...EVERY, 'pay', 'crypto', 'risk', 'comp', 'aml', 'fraud'],
  dt: [...EVERY, 'digital', 'change', 'agile', 'prod', 'process', 'pm'],
  ai: [...EVERY, 'sql', 'ml', 'dl', 'algo'],
  cyb: [...EVERY, 'cysec', 'ir', 'siem', 'grc', 'netsec'],
};
