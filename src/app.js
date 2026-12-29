{
'use strict';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = (n) => (n == null || !isFinite(n)) ? '—' : Math.round(n).toLocaleString('en-US');
const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
const safeUrl = (u) => /^https:\/\//.test(String(u || '')) ? String(u) : null;
// relay: the Vercel deployment of api/live.js that fetches live data for the Refresh button ('' = not set up)
const CONFIG = {repo: 'Felan858/sg-job-report', relay: 'https://sg-job-report.vercel.app'};
const MCF_JOB = 'https://www.mycareersfuture.gov.sg/job/';

// ---------- language: English by default, Chinese on request ----------
let LANG = 'en';
try { LANG = localStorage.getItem('sg-lang') || 'en'; } catch (e) { LANG = 'en'; }
if (/[?&#]lang=zh/.test(location.href)) LANG = 'zh';
if (/[?&#]lang=en/.test(location.href)) LANG = 'en';
const ZH = () => LANG === 'zh';
const L = (en, zh) => (ZH() ? zh : en);

const T = {
  title: ['MITB jobs in Singapore', 'MITB 职位'],
  othH: ['More jobs: employers\' own career sites', '更多职位：公司官网招聘页'], othSen: ['Show senior titles', '显示高职级'],
  srcNote: ['Job counts come from MyCareersFuture: MOM requires employers to advertise there for at least 14 days before applying for an EP or S Pass, so it holds almost every job that can hire a foreigner on a pass. LinkedIn, JobStreet, Indeed and Glassdoor have no public job feed and their terms forbid automatic collection, so the links under each direction open their live results for the same search. Jobs from employers\' own career sites are listed under the job list.',
    '职位数来自 MyCareersFuture：MOM 规定雇主申请 EP 或 S Pass 前必须先在上面登满 14 天，所以能给外国人办准证的职位几乎都在上面。LinkedIn、JobStreet、Indeed、Glassdoor 没有公开的职位数据接口，条款也禁止自动抓取，所以每个方向下面的链接直接打开它们同一搜索的实时结果。公司官网招聘页的职位列在职位清单下面。'],
  srcNotePass: ['A company that wants to get a foreigner a pass must first advertise on the government portal, so most jobs open to foreigners are there. Internships need no such advert, and many banks put theirs only on their own site, JobStreet or LinkedIn. What kind of firm it is comes from its official industry code. LinkedIn, JobStreet, Indeed and Glassdoor do not let programs copy their ads, so the page opens their results instead.',
    '公司想给外国人办准证，得先在政府招聘网登广告，所以招外国人的正职大多在那里。实习不用先登，很多银行只登在自己官网、JobStreet、LinkedIn。是哪一类公司，按它登记的行业代码分。LinkedIn、JobStreet、Indeed、Glassdoor 不让程序复制它们的广告，所以这里直接替你打开它们的搜索结果。'],
  prepLink: ['My CV', '我的简历'],
  refresh: ['Refresh data', '刷新数据'], refreshing: ['Refreshing…', '刷新中…'],
  copied: ['Copied', '已复制'],
  formTitle: ['Your situation', '你的情况'], edit: ['Change', '改'], saved: ['Saved in this browser', '已保存在本机'],
  lgAbout: ['About you', '基本情况'], lgEdu: ['Education', '学历'], lgTests: ['English and tests', '英语和考试'], lgExp: ['Experience', '经验'],
  lgSkills: ['Skills, certificates and languages', '技能、证书和语言'], lgDir: ['What you want to do', '想找的方向'],
  lgMoney: ['Work and savings before the master\'s', '读研前的工作和存钱'], lgStudy: ['While studying', '读书期间'], lgFx: ['Exchange rates', '汇率'],
  birth: ['Birth month', '出生年月'], rtw: ['Right to work in Singapore', '在新加坡的工作身份'],
  edu: ['Highest qualification', '最高学历'],
  school: ['School (type the name)', '学校（直接输入校名）'], schoolPh: ['e.g. University of Melbourne, Tsinghua, 浙江大学', '如 University of Melbourne、清华、浙江大学'],
  groupB: ['My degree is in one of the faculties MOM lists for this school', '我的学位属于 MOM 为这所学校列出的专业'],
  c2: ['COMPASS points for your degree', 'COMPASS 学历分'], major: ['Field of study (type it)', '所学专业（直接输入）'], majorPh: ['Type it, e.g. Information Technology and Business', '直接输入，如 金融、Information Technology and Business'],
  engmed: ['My degree was taught in English', '本科是全英文授课'],
  score: ['Bachelor\'s grades (average mark, GPA or class)', '本科成绩（均分、GPA 或等级）'], scorePh: ['e.g. 85, 3.6/4, WAM 71.4, 2:1', '如 85、3.6/4、WAM 71.4、二等一'],
  scale: ['How the grades are scored', '成绩的计分方式'], tier: ['School tier (for admission chances)', '学校档次（估录取用）'],
  ielts: ['IELTS overall (0 if not taken)', '雅思总分（没考填 0）'], gmat: ['Willing to take GMAT or GRE', '愿意考 GMAT 或 GRE'],
  ownTest: ['Willing to take a school\'s own test (e.g. SMU Admission Test)', '愿意考学校自己的入学测试（如 SMU 入学测试）'],
  exprel: ['Full-time experience related to your target roles (years)', '和目标岗位相关的全职经验（年）'],
  expother: ['Other full-time experience (years, not counting the work below)', '其他全职经验（年，不含下面计划的工作）'],
  intern: ['Internship during the master\'s (months)', '读硕士期间实习（月）'],
  skills: ['Skills and certificates you have', '已会的技能和证书'], skillsPh: ['Type and press Enter, e.g. Excel, SQL, Python', '输入后按回车，如 Excel、SQL、Python'],
  langs: ['Languages besides English', '除英语外会的语言'], langsPh: ['e.g. Mandarin, Cantonese, Japanese', '如 中文、粤语、日语'],
  kws: ['Job titles you want', '想做的岗位'], kwsPh: ['e.g. KYC analyst, payment operations', '如 KYC analyst、支付运营'],
  dirHint: ['Leave this empty to go by the MITB track alone. Titles are matched against job titles; Chinese words are translated for the search.', '留空就只按 MITB 的方向找。填了岗位会和职位名称对照，中文会先翻成英文再找。'],
  perm: ['Only permanent roles (no contracts)', '只看长期职位（不要合同工）'],
  cur: ['Currency of your savings', '存款用什么货币'], incCur: ['Currency of your pay', '工资是什么货币'],
  wstart: ['Start work (blank = this month)', '开始工作（空着＝从这个月算）'], wyears: ['Years of work before the master\'s', '读研前打算工作几年'],
  wrel: ['This work is related to my target roles', '这份工作和目标岗位相关'],
  sgliv: ['Living cost in Singapore (S$/month)', '新加坡每月生活费（新元）'], ptime: ['Part-time income (S$/month)', '兼职收入（新元/月）'],
  share: ['Copy a link with my answers', '复制带我信息的链接'], reset: ['Reset to the example', '恢复示例'],
  chartTitle: ['Your directions: jobs open today vs. what you can apply for', '各方向：今天在招的职位 vs 你能投的'],
  legAll: ['Jobs on MyCareersFuture in this direction', 'MyCareersFuture 上这个方向的职位'],
  legRight: ['Right: strong matches now / after your master\'s', '右侧：你现在／读完硕士后能稳投的职位数'],
  jobsH: ['Directions and jobs you can apply for', '各方向和可投职位'], jobListH: ['Job list (your situation today)', '职位清单（按你现在的条件）'],
  skillsH: ['What employers ask for', '要掌握什么：从职位里提取'], gapsH: ['What to learn first', '你最该补的'],
  visaH: ['Work pass: can you get one?', '能不能办下工作准证'], progH: ['The programme: tuition, dates, admission', 'MITB 项目资料：学费、申请时间、录取把握'],
  notesH: ['Sources and how the numbers are worked out', '数据来源和计算方法'],
  more30: ['Show 30 more', '再显示 30 个'], open: ['Open', '打开'],
};
const t = (k) => { const v = T[k]; return v ? v[ZH() ? 1 : 0] : k; };
const OPTS = {
  rtw: [['pass', 'I need a work pass (EP or S Pass)', '需要工作准证（EP 或 S Pass）'], ['ltvp', 'LTVP/LTVP+, married to a citizen or PR (works with a Letter of Consent)', 'LTVP/LTVP+，配偶是公民或 PR（凭 LOC 上班）'], ['citizen', 'Singapore citizen or PR', '新加坡公民或 PR']],
  edu: [['bachelor', 'Bachelor\'s degree', '本科'], ['master', 'Master\'s degree', '硕士'], ['phd', 'PhD or doctorate', '博士'], ['diploma', 'Diploma (e.g. polytechnic)', '大专/文凭（如理工学院）'],
    ['other', 'No degree or diploma (e.g. high school, A-level)', '没有学位或文凭（如高中、A-level）']],
  c2: [['auto', 'Work it out from the school', '按学校自动判断'], ['20', '20: on MOM\'s top-tier list', '20 分：在 MOM 名校名单上'], ['10', '10: other recognised degree', '10 分：其他认可学位'], ['0', '0: no degree', '0 分：没有学位']],
  jobsort: [['match', 'Sort: skills you have', '按技能匹配排序'], ['pay', 'Sort: pay', '按薪资排序'], ['new', 'Sort: newest', '按最新排序']],
  scale: [['auto', 'Work it out', '自动判断'], ['cn100', 'Average mark out of 100 (China, Taiwan)', '百分制均分（国内、台湾等）'],
    ['wam', 'Weighted average out of 100 (Australia WAM/CWA, NZ, Malaysia)', '百分制加权平均（澳洲 WAM/CWA、新西兰、马来西亚等）'],
    ['ukpct', 'UK-style percentage: 70+ is a First (also India)', '英式百分制：70 分以上为一等（印度百分比也选这个）'],
    ['ukclass', 'UK degree class (First, 2:1, 2:2)', '英式学位等级（一等、二等一、二等二）'],
    ['gpa4', 'GPA out of 4.0', 'GPA（满分 4.0）'], ['gpa43', 'GPA out of 4.3', 'GPA（满分 4.3）'], ['gpa45', 'GPA out of 4.5', 'GPA（满分 4.5）'],
    ['gpa5', 'GPA or CAP out of 5.0', 'GPA/CAP（满分 5.0）'], ['gpa7', 'GPA out of 7 (Australia)', 'GPA（满分 7，澳洲）'], ['cgpa10', 'CGPA out of 10', 'CGPA（满分 10）'],
    ['ph', 'Philippine grade (1.0 is the highest)', '菲律宾分制（1.0 最高）']],
};
const UNIS = ['NUS', 'NTU', 'SMU', 'SUTD', 'SIT', 'SUSS'];
// business schools whose graduates can also get the one-year job-search pass (LTVP); not public universities, so off unless ticked
// The site's default EP rule, from people who have worked in Singapore: a graduate of one of the six public universities
// who finds a job within a year of graduating gets an EP from S$4,000 a month. MOM's published minimum (epq) is shown in the notes.
const EP_FOLK = 4000;
// field of study is typed freely; these classes are only used to check programmes' background requirements
const MAJOR_CLASS = {business: ['business, finance, accounting or economics', '商科、金融、会计或经济'], computing: ['computing / IT', '计算机/IT'], engineering: ['engineering', '工程'],
  science: ['science', '理科'], math: ['mathematics or statistics', '数学或统计'], health: ['health, nursing or pharmacy', '医疗、护理或药学'], social: ['psychology or social sciences', '心理或社会科学'],
  arts: ['arts and humanities', '文科'], law: ['law', '法律'], design: ['design or architecture', '设计或建筑'], education: ['education', '教育'], hospitality: ['hospitality or tourism', '酒店或旅游']};
// Every rule that matches counts, so "Information Technology and Business" (SMU's MITB field), double majors like
// "Finance and Computer Science" or "金融 + 计算机" count as each field they name.
const MAJOR_RULES = [
  ['law', /\blaws?\b|\bllb\b|\bllm\b|\bjd\b|juris|legal studies|法学|法律/],
  ['health', /veterinar|兽医|nurs|pharm|medicine|medical|\bmbbs\b|dentist|dental|physiother|occupational therapy|therap|radiograph|optometr|nutrition|dietet|public health|health|midwif|biomedical science|护理|药学|医学|临床|口腔|康复|卫生|营养|助产/],
  ['hospitality', /hospitality|hotel|touris|culinary|event management|酒店|旅游|烹饪|会展/],
  ['education', /education|teaching|pedagog|early childhood|教育|师范|学前/],
  ['computing', /computer|computing|software|information technology|information system|informatics|information and communication|\bict\b|\bit\b|\bcs\b|\bmitb\b|data science|\bdata\b|analytics|artificial intelligence|\bai\b|cyber|machine learning|digital|fintech|计算机|软件|信息技术|信息系统|信息管理|数据|人工智能|网络|物联网|电子商务|金融科技/],
  ['math', /math|statistic|actuar|quantitative|\bquant\b|数学|统计|精算|量化/],
  ['engineering', /engineer|robotic|mechatronic|aerospace|aeronaut|aviation|electronic|electrical|\bcivil\b|mechanical|naval|marine|nautical|maritime technology|\bee\b|\bece\b|工程|机械|电气|电子|土木|自动化|化工|船舶|航空|航海|轮机|测控|通信|机电/],
  ['design', /design|architect|interior|urban planning|landscape|fashion|设计|建筑|规划|景观|美术|服装/],
  ['science', /agricultur|horticultur|forestry|aquacultur|physics|chemi|biolog|life science|biotech|biochem|environmental science|geolog|earth science|food science|materials science|neuroscience|sport science|农学|农业|园艺|林学|水产|物理|化学|生物|环境科学|地质|材料|食品|海洋科学|天文/],
  ['business', /business|commerce|\bb\.?com\b|financ|account|econom|marketing|management|administration|\bbba\b|\bmba\b|\bmitb\b|banking|supply chain|logistic|shipping|maritime studies|human resource|real estate|insurance|trade|entrepreneur|fintech|e-?commerce|商|金融|会计|财务|经济|管理|营销|贸易|物流|供应链|航运|人力资源|保险|银行|审计|税务|投资/],
  ['social', /psycholog|sociolog|political|international relations|public policy|public administration|social work|anthropolog|social science|geograph|criminolog|心理|社会|政治|国际关系|公共管理|公共政策|社工|人类学|地理/],
  ['arts', /literature|english|language|linguist|history|philosoph|\barts?\b|humanities|communication|media|journalism|film|music|translation|chinese|japanese|korean|french|german|spanish|theatre|文学|英语|语言|翻译|历史|哲学|新闻|传播|传媒|艺术|中文|汉语|外语|日语|韩语|法语|德语|音乐|影视|广告/],
];
const majorClasses = (s) => {
  const t = String(s || '').toLowerCase();
  if (!t.trim()) return [];
  const out = MAJOR_RULES.filter(([, rx]) => rx.test(t)).map(([c]) => c);
  if (!out.length && /science|理学|理科/.test(t)) out.push('science');
  return [...new Set(out)];
};
// values saved by earlier versions of the page, when this was a list
const MAJOR_OLD = {business: 'Business', computing: 'Computing / IT', engineering: 'Engineering', science: 'Science', math: 'Mathematics', health: 'Health / nursing', social: 'Social sciences',
  arts: 'Arts and humanities', law: 'Law', design: 'Design', education: 'Education', hospitality: 'Hospitality', other: '', fin: 'Finance', stem: 'Engineering'};
const CURS = ['CNY', 'HKD', 'SGD', 'USD', 'MYR', 'INR', 'IDR', 'PHP', 'VND', 'THB', 'KRW', 'JPY', 'TWD', 'EUR', 'GBP', 'AUD'];
const CUR_SYM = {CNY: '¥', HKD: 'HK$', SGD: 'S$', USD: 'US$', MYR: 'RM', INR: '₹', IDR: 'Rp', PHP: '₱', VND: '₫', THB: '฿', KRW: '₩', JPY: 'JP¥', TWD: 'NT$', EUR: '€', GBP: '£', AUD: 'A$'};
const QUICK = {skills: ['Excel', 'SQL', 'Python', 'Power BI', 'Tableau', 'PowerPoint', 'KYC', 'Data Analysis', 'Project Management', 'Accounting', 'CAMS', 'CFA'],
  langs: ['Mandarin', 'Cantonese', 'Malay', 'Japanese', 'Korean', 'Bahasa Indonesia'],
  kws: ['KYC analyst', 'payment operations', 'compliance', 'risk analyst', 'data analyst', 'business analyst', 'product manager']};

// example defaults; each visitor fills in their own, which stays in their browser
const DEF = {v: 3, birth: '2003-01', rtw: 'pass', edu: 'bachelor', school: '', c2: 'auto', groupB: false, major: 'Business', score: '', scale: 'auto', tier: 'auto', engmed: false,
  ielts: 6.5, gmat: false, ownTest: false, exprel: 0, expother: 0, intern: 6,
  skills: ['Excel', 'PowerPoint'], langs: [], kws: [], cats: [], perm: false, unis: UNIS.slice(),
  cur: 'CNY', incCur: 'CNY', wstart: '', wyears: 2, wrel: false, inc: 12000, spend: 6000, sav: 30000, fam: 0, oneoff: 0, sgliv: 2000, ptime: 0, fxSgd: 0, fxInc: 0,
  plan: '', planFee: 0};
const SCALARS = ['birth', 'rtw', 'edu', 'school', 'c2', 'groupB', 'major', 'score', 'scale', 'tier', 'engmed', 'ielts', 'gmat', 'ownTest', 'exprel', 'expother', 'intern', 'perm',
  'cur', 'incCur', 'wstart', 'wyears', 'wrel', 'inc', 'spend', 'sav', 'fam', 'oneoff', 'sgliv', 'ptime', 'fxSgd', 'fxInc'];
let P = JSON.parse(JSON.stringify(DEF));
// right to work: 'pass' needs an EP or S Pass; 'ltvp' (LTVP/LTVP+ holder married to a citizen or PR) works with a Letter
// of Consent the employer applies for: no pay minimum, quota or levy; 'citizen' covers citizens and PRs
const STATUS = ['pass', 'ltvp', 'citizen'];
const isCit = (p) => p.rtw === 'citizen', isLtvp = (p) => p.rtw === 'ltvp';

// ---------- dates and work pass rules ----------
const NOW = new Date();
const TODAY = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
const THIS_MONTH = new Date(NOW.getFullYear(), NOW.getMonth(), 1);
const pm = (s) => { const m = /^(\d{4})-(\d{2})/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, 1) : null; };
const addM = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const mBetween = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ym = (d) => !d ? '—' : ZH() ? `${d.getFullYear()} 年 ${d.getMonth() + 1} 月` : `${MON[d.getMonth()]} ${d.getFullYear()}`;
const ageAt = (birth, d) => Math.floor(mBetween(birth, d) / 12);
// 2027 qualifying salaries (MOM): flat to age 23, then a straight line to age 45
const clampAge = (a) => Math.min(45, Math.max(23, a));
const spass = (age, fs) => Math.round(fs ? 4000 + 75 * (clampAge(age) - 23) : 3600 + 1500 * (clampAge(age) - 23) / 22);
const epq = (age, fs) => Math.round(fs ? 6600 + 6100 * (clampAge(age) - 23) / 22 : 6000 + 250 * (clampAge(age) - 23));
const DAY0 = Date.UTC(2020, 0, 1);
const fromDay = (n) => { const d = new Date(DAY0 + n * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
const EDU_LEVEL = {other: 1, diploma: 2, bachelor: 3, master: 4, phd: 5};
const isDegree = (e) => e === 'bachelor' || e === 'master' || e === 'phd';

// ---------- data ----------
let S = null, J = null, MK = null, FX = null, OTHER = null, LEARN = null, INTERNS = null;
let JOBS = [], SKN = [], SKFREQ = [];
const CAT = new Map();
let R = null;
const ui = {scen: 'after', open: new Set(), dirN: new Map(), siteN: new Map(), skillT: null, progAll: false, grp: ''};
const FL = {LOCAL: 1, LOCALISH: 2, PASSOK: 4, NOSPONSOR: 8, PERM: 16, CONTRACT: 32, FRESH: 64, AGENCY: 128, HIDDENCO: 256, SALES: 512, LTVPOK: 1024, CONTACT: 2048};
// ministries, statutory boards, town councils and other public bodies hire citizens (some also PRs); A*STAR, public
// hospitals, universities and polytechnics also hire foreigners, so they are not on this list
const GOV_CO = /^(?:ministry (?:of|for) (?:education|health|manpower|finance|defence|home affairs|foreign affairs|law|trade|national development|social|sustainability|transport|culture|digital|communications)|mindef\b)|singapore (?:civil defence|police) force|land transport authority|singapore land authority|central provident fund board|housing (?:&|and) development board|economic development board|inland revenue authority|monetary authority of singapore|maritime and port authority|civil aviation authority|urban redevelopment authority|national environment agency|skills and workforce development agency|workforce singapore|skillsfuture singapore|enterprise singapore|government technology agency|defence science and technology agency|home team science|cyber security agency|immigration (?:&|and) checkpoints|singapore tourism board|health promotion board|national parks board|public utilities board|sport singapore|infocomm media development authority|energy market authority|accounting and corporate regulatory authority|singapore food agency|national library board|people'?s association|institute of technical education|\btown council\b|judiciary|supreme court|state courts|attorney-general|auditor-general|public service division|prime minister'?s office/i;
// an agency's ad that says in its title that the client is a public body: treated the same way
const GOV_T = /\*\s*gov\w*\s*\*|\bgov(?:t|tech)?\b(?!-)|\bgovernment (?:agency|agencies|sector|bod(?:y|ies)|projects?|clients?|contract|dept|department|ministry|statutory)|\bministry\b|\bstat(?:utory)?\.? ?boards?\b|\bpublic sector\b(?! (?:sales|account|business|solutions?))|\bcivil service\b/i;
const FINCO = /bank|capital|securities|asset management|fund|financ|invest|wealth|trust|insurance|exchange|brokin|payment/i;

const norm = (s) => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9+#.\u4e00-\u9fff]+/g, ' ').replace(/\s+/g, ' ').trim();
const SYN = {'ms excel': 'excel', 'microsoft excel': 'excel', 'advanced excel': 'excel', 'excel vba': 'vba', 'microsoft powerpoint': 'powerpoint', 'ms powerpoint': 'powerpoint', 'ppt': 'powerpoint',
  'ms office': 'microsoft office', 'office': 'microsoft office', 'powerbi': 'power bi', 'microsoft power bi': 'power bi', 'js': 'javascript', 'py': 'python', 'ml': 'machine learning',
  'ai': 'artificial intelligence', 'mysql': 'sql', 'postgresql': 'sql', 'ms sql': 'sql', 'sql server': 'sql', 'gen ai': 'generative ai', 'genai': 'generative ai', 'k8s': 'kubernetes',
  'cad': 'autocad', 'adobe photoshop': 'photoshop', 'adobe illustrator': 'illustrator', 'ux': 'user experience', 'ui': 'user interface', 'hr': 'human resources'};
const SK_ZH = {'数据分析': 'data analysis', '项目管理': 'project management', '财务分析': 'financial analysis', '财务': 'finance', '会计': 'accounting', '审计': 'auditing', '税务': 'taxation',
  '沟通': 'communication skills', '团队合作': 'teamwork', '领导力': 'leadership', '编程': 'programming', '机器学习': 'machine learning', '人工智能': 'artificial intelligence',
  '市场营销': 'marketing', '营销': 'marketing', '销售': 'sales', '客户服务': 'customer service', '供应链': 'supply chain management', '采购': 'procurement', '物流': 'logistics',
  '英语': 'english', '风险管理': 'risk management', '合规': 'compliance', '反洗钱': 'anti money laundering', '尽职调查': 'due diligence', '财务建模': 'financial modelling',
  '估值': 'valuation', '数据可视化': 'data visualization', '统计': 'statistics', '护理': 'nursing', '病人护理': 'patient care', '教学': 'teaching', '设计': 'design', '摄影': 'photography',
  '剪辑': 'video editing', '文案': 'copywriting', '社交媒体': 'social media', '运营': 'operations', '质量控制': 'quality control', '质量管理': 'quality management', '机械设计': 'mechanical design'};
const GENERIC = new Set(['interpersonal skills', 'interpersonal', 'communication skills', 'communication', 'good communication skills', 'written communication', 'verbal communication',
  'team player', 'teamwork', 'team work', 'leadership', 'team leadership', 'people management', 'team management', 'problem solving', 'problemsolving', 'time management',
  'attention to detail', 'self motivated', 'independent', 'adaptability', 'critical thinking', 'organisational skills', 'organizational skills', 'multitasking', 'analytical skills',
  'analytical thinking', 'decision making', 'english', 'computer science', 'information technology', 'business', 'management', 'operations', 'customer service',
  'presentation skills', 'negotiation', 'stakeholder management', 'strategic planning', 'planning', 'coordination', 'microsoft office', 'interpersonal communication',
  'able to work independently', 'ability to work independently', 'work independently', 'independent worker', 'fast learner', 'willingness to learn', 'positive attitude', 'customer focus',
  'banking', 'finance', 'logistics', 'sales', 'marketing', 'engineering', 'manufacturing', 'retail', 'hospitality', 'healthcare', 'education', 'administration', 'business development']);
const skNorm = (s) => { const raw = String(s || '').trim(); const n = SK_ZH[raw] || norm(raw); return SYN[n] || n; };
const wordIn = (hay, needle) => needle.length >= 2 && (hay === needle || hay.startsWith(needle + ' ') || hay.endsWith(' ' + needle) || hay.includes(' ' + needle + ' '));

// titles that need more experience than the ad's "minimum years" often says (many senior ads leave it at 0)
const SEN_TOP = /\b(director|head(?! ?(?:office|hunter|quarter|chef|cook|waiter|cashier|count))|vice president|vp|svp|chief|principal|distinguished|(?:group|general|country|area) (?:\w+ )?manager|managing)\b/i;
const SEN_HI = /\b(assistant (?:vice president|director|head)|associate (?:vice president|director|principal)|avp|deputy (?:\w+ )?(?:director|head|manager|principal)|(?:team|section|unit|shift|store|outlet) head)\b/i;
const SEN_MID = /\b(senior|snr|sr|lead|manager|architect|staff engineer|consultant ii|specialist ii)\b/i;
const SEN_JR = /\b(assistant|lead generation|management associate|management trainee|manager trainee|graduate|trainee|junior|intern)\b/i;
const SEN_JR0 = /\b(?:assistant|secretary|pa|associate|office|support|analyst|executive|trainee|intern|graduate) (?:to|of|for)\b|\b(?:to|for|reporting to) (?:the )?(?:\w+ )?(?:director|head|vp|vice president|chief|general manager|principal)\b|\bchief of staff\b|\bchief (?:officer|cook|engineer|steward)\b|\boffice of\b/i;
const senFloor = (t, flags) => (flags & 64) ? 0 : SEN_HI.test(t) ? 4 : (SEN_TOP.test(t) && !SEN_JR0.test(t)) ? 7 : (SEN_MID.test(t) && !SEN_JR.test(t)) ? 2 : 0;
// sales jobs for wealth or insurance products and direct-sales recruitment are left out (rules in lib/sales.mjs, copied
// into this page by the build): by title, by the mark the scraper sets from the description, and every other ad of an
// employer most of whose ads are such jobs (only the sales-type ads of a recruitment agency)
function dropSales() {
  if (!J) return;
  const list = J.rows.map((r) => ({title: r[1], co: J.cos[r[2]] || '', flags: r[7], exp: r[5]}));
  const {out, outfits} = SALES.salesOut(list, J.salesCos || null);
  if (!J.salesCos) J.salesCos = outfits;
  if (!J.salesGone) J.salesGone = new Set();
  if (!out.size) return;
  J.rows = J.rows.filter((r, i) => { if (!out.has(i)) return true; J.salesGone.add(r[0]); return false; });
}
// technology and crypto giants, the Big Four and the large consultancies are not on this site (lib/firms.mjs)
const ssicOf = (i) => ((J.about || [])[i] || [''])[0];
function dropBig() {
  if (!J) return;
  const big = J.cos.map((c, i) => FIRMS.groupOf(c, ssicOf(i)) === 'big'), n = J.rows.length;
  J.rows = J.rows.filter((r) => !big[r[2]]);
  J.bigGone = (J.bigGone || 0) + n - J.rows.length;
}
// duplicate ads and long-reposted ads (rules in lib/dedupe.mjs, copied into this page by the build)
function dropDupes() {
  if (!J) return;
  const today = Math.floor((Date.now() - Date.UTC(2020, 0, 1)) / 864e5);
  const list = J.rows.map((r) => ({title: r[1], co: J.cos[r[2]] || '', mn: r[3], mx: r[4], flags: r[7], posted: r[10], apps: r[14] || 0, fp: r[15] || '', by: r[16] || '', rep: r[17] || 0, orig: r[18] || 0}));
  const {dup, ghost, lim} = DEDUPE.dupesOut(list, today);
  if (!J.dupGone) J.dupGone = new Set();
  if (!J.ghostGone) J.ghostGone = new Set();
  J.dedupeLim = lim;
  if (!dup.size && !ghost.size) return;
  J.rows = J.rows.filter((r, i) => { if (dup.has(i)) { J.dupGone.add(r[0]); return false; } if (ghost.has(i)) { J.ghostGone.add(r[0]); return false; } return true; });
}
// Jobs that need a particular degree, licence or training, read from the title. Each family lists who can take it:
// bachelor's field classes (majorClasses), words in the bachelor's field, or master's programmes that qualify.
// Business analysts, data analysts, project, product, sales, admin and tuition jobs are open to any background.
const TECH_T = /\b(engineers?|developers?|programmers?|programming|(?:solutions?|enterprise|software|cloud|data|security|technical|it|systems?|network|infrastructure|application) architects?|devops|devsecops|sre|full[- ]?stack|front[- ]?end|back[- ]?end|ios|android|embedded|firmware|machine learning|deep learning|computer vision|nlp|data scien\w*|algorithms?|cloud|network|sysadmin|systems? (?:analyst|administrator|admin)|infrastructure|database|dba|cyber\w*|penetration|soc analyst|(?:information|info|it|network|cloud|application) ?security|infosec|threat intelligence|vulnerabilit\w*|digital forensics?|technical support|tech support|desktop support|production support|application support|end[- ]user support|help ?desk|service desk|testers?|tech lead|technical lead|blockchain|java|python|\.net|c\+\+|golang|react|angular|node\.?js|abap|mainframe|unix|linux|vmware|data cent(?:er|re))\b/i;
const TECH_IT = /\bIT (?:support|executive|specialist|officer|administrator|technician|engineer|analyst|helpdesk)\b/i;
const LAB_T = /\b(scientists?|(?<!market )researchers?|research (?:engineer|scientist)s?|laborator\w*|lab (?:executive|officer|assistant|technician|analyst|manager)s?|chemists?|biologists?|microbiolog\w*|biotechnologists?|technologists?|technicians?|qa|quality assurance|qc|quality control)\b/i;
const PRESCHOOL_T = /\b(pre-?school|early childhood|infant ?care|kindergarten|child ?care|educarers?|playgroup|nursery teachers?|montessori)\b/i;
const SOCIALWORK_T = /\bsocial work(?:ers?)?\b/i;
const COUNSEL_T = /\b(?<!admissions? )(?<!course )(?<!education )(?<!student )(?<!sales )counsell?ors?\b|\b(psychologists?|psychotherapists?|(?:art|play|music|drama|dance movement|family|marriage) therapists?)\b/i;
const HEALTH_T = /\b(nurses?|nursing(?! home)|pharmacists?|pharmacy technicians?|physiotherapists?|occupational therapists?|speech (?:and language )?therapists?|radiographers?|radiation therapists?|audiologists?|dietitians?|dieticians?|optometrists?|opticians?|doctors?|physicians?|medical officers?|dentists?|dental (?:surgeon|therapist|hygienist)s?|sonographers?|phlebotomists?|paramedics?|midwi(?:fe|ves)|podiatrists?|prosthetists?|orthoptists?|chiropractors?|psychiatrists?|clinicians?|anaesthetists?|surgeons?|veterinar\w*)\b/i;
const LAW_T = /\b(lawyers?|legal counsel|in-?house counsel|solicitors?|attorneys?|barristers?|(?:litigation|disputes|conveyancing) associates?)\b/i;
// a master's that trains you for technical jobs: computing, data science, AI, cyber security, analytics, information
// systems or engineering by its name (not management programmes such as engineering or technology management), or a
// computing conversion programme
const TECH_BGS = ['computing', 'noncomputing'];
const TECH_PROG = /comput|software|cyber|information systems|information technology|data science|machine learning|signal processing|automation|robotic|engineering|artificial intelligence|\bAI\b|analytics/i;
const NONTECH_PROG = /ethics|education|instructional|medicine|humanities|human capital|marketing|social|accounting|geographic|architectur|in finance|for business|business artificial|innovation with|enterprise artificial|management|administration|leadership|policy/i;
const techProg = (pr) => TECH_BGS.includes(pr.bg) || ((TECH_PROG.test(pr.name) || /\bIT\b/.test(pr.name)) && !NONTECH_PROG.test(pr.name));
// jobs that are writing software for a living need a computing, engineering, maths or science bachelor's or a master's that
// trains programmers; an IT-in-business, analytics or information systems master's opens the other technical jobs (data,
// AI, security, systems, support) but not these. DEV_A: always programming, whatever else the title says; DEV_B: words that
// mean it unless the title is about data, AI, security, support and the like
const DEV_A = /\bsoftware (?:development )?(?:engineer\w*|developers?)\b|\b(?:full[- ]?stack|front[- ]?end|back[- ]?end)\b(?! (?:operations?|office))|\bprogrammers?\b|\b(?:devops|sre|site reliability)\b|\b(?:ios|android|mobile|web|java|javascript|typescript|golang|c\+\+|c#|\.net|php|ruby|react|angular|node\.?js|flutter|kotlin|swift|rust|python|scala|game|embedded|firmware|kernel|compiler|graphics|blockchain|smart contract|application|applications|app|core|api) (?:\w+ )?(?:engineers?|developers?)\b|\brobotics?\b.*\bengineers?\b|\balgorithms? (?:engineers?|researchers?|developers?)\b|\bresearchers?\b.*\balgorithms?\b|\b(?:ml|machine learning|ai|llm) (?:\w+ )?(?:systems?|infra(?:structure)?|platform|compiler|kernel|performance)\b.*\bengineers?\b|\b(?:senior|staff|lead|principal)\W{0,3}(?:(?:senior|staff) )?engineers?\b|\b(?:founding|forward deployed) engineers?\b/i;
const DEV_NOT_A = /\b(?:support|sales|network|pre-?sales|application security|app security|web security|mobile security|salesforce|sap|servicenow|power ?apps|rpa|low[- ]code)\b/i;
const DEV_B = /\b(?:platform|cloud|infrastructure|production|low[- ]latency|trading systems?|systems? software|devsecops)(?: \w+)? (?:engineers?|developers?|programmers?)\b|\bresearch (?:data )?(?:scientists?|engineers?)\b(?=.*\b(?:ai|ml|llm|nlp|vision|deep learning|machine learning|algorithms?|speech|multimodal|generative|remote)\b)|\b(?:ai|ml|llm|nlp|vision|deep learning|machine learning|speech|multimodal|generative)\b.*\bresearch (?:scientists?|engineers?)\b/i;
const DEV_NOT_B = /\b(?:analytics|security|cyber\w*|solutions?|support|test|testers?|qa|implementation|integration|business|low[- ]code|rpa|automation|network|manager|product|sales|pre-?sales)\b/i;
const devTitle = (t0) => (DEV_A.test(t0) && !DEV_NOT_A.test(t0)) || (DEV_B.test(t0) && !DEV_NOT_B.test(t0));
// trading-floor and modelling jobs built on advanced maths; survey ("quantitative research" in market research) is not one
const QUANT_T = /\bquants?\b|\bquantitative\b(?=.*\b(?:research\w*|trad(?:er|ers|ing)|strateg\w*|model\w*|developers?|engineers?|scientists?|finance|analysts?|analytics)\b)|\balgo(?:rithmic)? trad(?:er|ers|ing)\b/i;
const SURVEY_T = /market research|survey|consumer|insights|qualitative|ux/i;
const QUANT_PROG = /quantitative|financial engineering|financial mathematics|mathematic|statistic|physics|data science|machine learning|artificial intelligence|\bAI\b|comput/i;
const DEV_PROG = /comput(?:er|ing)|software|artificial intelligence|\bAI\b|robotic|machine learning|electr(?:ical|onic)|signal processing|cyber ?security|information security/i;
const devProg = (pr) => techProg(pr) && (TECH_BGS.includes(pr.bg) || (DEV_PROG.test(pr.name) && !/applied ai|innovation|business|biomedical|materials/i.test(pr.name)));
const NEED_FAM = [
  {k: 'preschool', rx: PRESCHOOL_T, cls: ['education'], prog: (pr) => /early childhood/i.test(pr.name)},
  {k: 'socialwork', rx: SOCIALWORK_T, major: /social work|社工|社会工作/i, prog: (pr) => /social work/i.test(pr.name)},
  {k: 'counsel', rx: COUNSEL_T, major: /psycholog|心理|counsel|辅导/i, prog: (pr) => /counsel|psycholog|psychotherap/i.test(pr.name)},
  {k: 'health', rx: HEALTH_T, cls: ['health'], prog: (pr) => pr.bg === 'health'},
  {k: 'law', rx: LAW_T, cls: ['law'], prog: (pr) => pr.bg === 'law' || /\b(?:laws?|juris doctor|llm)\b/i.test(pr.name)},
  {k: 'quant', rx: {test: (t0) => QUANT_T.test(t0) && !SURVEY_T.test(t0)}, cls: ['computing', 'engineering', 'math', 'science'], prog: (pr) => QUANT_PROG.test(pr.name) && !/ethics|education|social|marketing|humanities/i.test(pr.name)},
  {k: 'dev', rx: {test: devTitle}, cls: ['computing', 'engineering', 'math', 'science'], prog: devProg},
  {k: 'tech', rx: {test: (t0) => TECH_T.test(t0) || TECH_IT.test(t0)}, cls: ['computing', 'engineering', 'math', 'science'], prog: techProg},
  {k: 'lab', rx: LAB_T, cls: ['science', 'health', 'engineering', 'computing'], prog: (pr) => ['science', 'stem', 'health'].includes(pr.bg)},
];
const needOf = (title) => { for (const f of NEED_FAM) if (f.rx.test(title)) return f.k; return ''; };
// which of those families you can take with your bachelor's (and a master's, when given); an unrecognised field is
// not held against you
function qualsOf(major, mc, prog) {
  if (!mc.length) return null;
  const q = new Set();
  for (const f of NEED_FAM) if ((f.cls && mc.some((c) => f.cls.includes(c))) || (f.major && f.major.test(major)) || (prog && f.prog(prog))) q.add(f.k);
  return q;
}
const HALF_BY_MASTER = new Set(['tech', 'dev', 'quant']);
const qualOk = (j, sc) => !j.need || !sc.quals || sc.quals.has(j.need);
// recruitment agencies that post under their own name (newer data marks these when it is scraped)
const AGENCY_NAME = /recruit|staffing|personnel|manpower|adecco|randstad|persol|kelly services|hays|michael page|robert walters|robert half|morgan mckinley|talent|search|placement|\bhr\b|employment|consultancy|gmp |gravitas|scientec|\beque\b|ambition|d ?l resources|\bstaff|outsourc|hudson|kerry consulting|charterhouse|cornerstone global|morgan philips|bgc group|beathchapman|quess|jac recruitment|pasona|primestaff|workforce|\bjobs?\b|jobster|wecruit|careers\b|flintex/i;
// an "employer" with ads in a dozen or more unrelated industries is an agency or an outsourcing firm, not a place to name
let WIDE = new Set();
// the employer's skill tags of an ad, turned into the site's own skill list (lib/skills.mjs), so that portal ads and the
// adverts on company sites can be counted together
let TAGV = [];
const vocOf = (j) => { const out = new Set(); for (const s of j.sk) { const v = TAGV[s] || (TAGV[s] = SKILLS.skillsIn(J.skills[s])); for (const x of v) out.add(x); } return [...out]; };
function decodeJobs() {
  const d = J;
  const per = new Map();
  for (const r of d.rows) { const o = per.get(r[2]) || {n: 0, c: new Set()}; o.n++; for (const c of r[8]) o.c.add(c); per.set(r[2], o); }
  TAGV = [];
  const extra = (LEARN && LEARN.extra) || {};
  WIDE = new Set([...per].filter(([, o]) => o.n >= 20 && o.c.size >= 12).map(([i]) => d.cos[i] || ''));
  SKN = d.skills.map(skNorm);
  SKFREQ = new Array(d.skills.length).fill(0);
  JOBS = d.rows.map((r, i) => {
    for (const s of r[9]) SKFREQ[s]++;
    const co = d.cos[r[2]] || '', about = (d.about || [])[r[2]] || ['', 0, ''], g = FIRMS.placeOf(co, about[0], r[1]), w = FIRMS.workOf(r[1]);
    const eqa = r[6] || 0;
    if (AGENCY_NAME.test(co)) r[7] |= 128;
    return {i, uuid: r[0], t: r[1], tl: ' ' + r[1].toLowerCase().replace(/[^a-z0-9+#]+/g, ' ') + ' ', co, mn: r[3], mx: r[4], mid: (r[3] + r[4]) / 2, exp: r[5], eqa,
      edu: !eqa ? 0 : eqa < 50 ? 1 : eqa < 70 ? 2 : eqa < 80 ? 3 : 4, flags: r[7], cats: r[8], sk: r[9], posted: r[10], expiry: r[11], sen: senFloor(r[1], r[7]), tutor: TUTOR_T.test(r[1]),
      langs: r[12] ? r[12].split(',') : [], certs: r[13] ? r[13].split(',') : [], fs: r[8].includes(5) || r[8].includes(22) || FINCO.test(co), gov: GOV_CO.test(co) || GOV_T.test(r[1]), apps: r[14] || 0,
      need: needOf(r[1]), lt: extra[r[0]] || null, g, w, staff: about[1], web: about[2],
      // a bank's or payment firm's checks, payments, risk and graduate jobs belong to the fintech track whatever the rules for titles say
      trk: [...new Set([...TRK.tracksOf(r[1], r[8]), ...(extra[r[0]] || []), ...(g && w ? ['fta'] : [])])]};
  });
}

// ---------- static lookups ----------
let SCHOOLS = [], IHL = [], LANGIDX = [], CERTIDX = [], KWZH = [];
const catName = (id) => { const c = CAT.get(+id); return c ? (ZH() ? c[2] : c[1]) : (J && (J.cats.find((x) => x[0] === +id) || [])[1]) || String(id); };
function buildLookups() {
  CAT.clear();
  for (const c of S.cats) CAT.set(c[0], c);
  const key = (s) => norm(s).replace(/^the /, '').replace(/\buniv\b/g, 'university');
  SCHOOLS = [];
  for (const [name, country, al] of S.toptier.a) SCHOOLS.push({name, country, group: 'A', fac: [], keys: [...new Set([name, ...al].map(key))]});
  for (const [name, country, al, fac] of S.toptier.b) SCHOOLS.push({name, country, group: 'B', fac, keys: [...new Set([name, ...al].map(key))]});
  IHL = S.toptier.ihl.map(([name, al]) => ({name, keys: [...new Set([name, ...al].map(key))]}));
  LANGIDX = S.langs.map(([code, en, zh, al]) => ({code, en, zh, keys: [...new Set([en, zh, ...al].map(norm))]}));
  CERTIDX = S.certs.map(([code, name, al]) => ({code, name, keys: [...new Set([name, ...al].map(norm))]}));
  KWZH = Object.entries(S.kw_zh).sort((a, b) => b[0].length - a[0].length);
  buildTiers();
}
function matchIn(list, text) {
  const k = norm(text).replace(/^the /, '').replace(/\buniv\b/g, 'university');
  if (!k) return null;
  let best = null, bestLen = 0;
  for (const e of list) {
    for (const a of e.keys) {
      if (!a) continue;
      if (a === k) return e;
      // a longer typed name that contains the official name ("University of Melbourne, Faculty of Business")
      if (a.length >= 8 && (' ' + k + ' ').includes(' ' + a + ' ') && a.length > bestLen) { best = e; bestLen = a.length; }
    }
  }
  return best ? {...best, partial: true} : null;
}
const langCodes = (arr) => { const s = new Set(['en']); for (const x of arr || []) { const n = norm(x); const m = LANGIDX.find((l) => l.keys.includes(n)); if (m) s.add(m.code); } return s; };
const certCodes = (arr) => { const s = new Set(); for (const x of arr || []) { const n = norm(x); const m = CERTIDX.find((c) => c.keys.includes(n)); if (m) s.add(m.code); } return s; };
const langName = (code) => { const l = LANGIDX.find((x) => x.code === code); return l ? (ZH() ? l.zh : l.en) : code; };
const certName = (code) => { const c = CERTIDX.find((x) => x.code === code); return c ? c.name : code.toUpperCase(); };

// ---------- profile <-> form ----------
const TAGF = ['skills', 'langs', 'kws'];
function fillSelect(id, opts) { const e = $(id); const v = e.value; e.innerHTML = opts.map(([val, en, zh]) => `<option value="${esc(val)}">${esc(ZH() ? zh : en)}</option>`).join(''); if (v) e.value = v; }
function buildForm() {
  fillSelect('rtw', OPTS.rtw); fillSelect('edu', OPTS.edu); fillSelect('c2', OPTS.c2); fillSelect('jobsort', OPTS.jobsort); fillSelect('scale', OPTS.scale);
  fillSelect('tier', [['auto', 'Work it out from the school', '按学校自动判断'], ...(S && S.tiers ? TIER_ORDER.map((k) => [k, ...S.tiers.label[k]]) : [])]);
  const curs = [...new Set([...CURS, ...Object.keys((FX && FX.rates) || {}).sort()])];
  for (const id of ['cur', 'incCur']) { const e = $(id); const v = e.value || P[id]; e.innerHTML = curs.map((c) => `<option value="${c}">${c}</option>`).join(''); if (v && !curs.includes(v)) e.insertAdjacentHTML('beforeend', `<option value="${esc(v)}">${esc(v)}</option>`); if (v) e.value = v; }
  for (const f of TAGF) $$quick(f);
  if (S) {
    $('schoolList').innerHTML = [...SCHOOLS.map((s) => s.keys[0] && s.name.replace(/\s*\([^)]*\)/g, '')), ...IHL.map((s) => s.name)].filter(Boolean).map((n) => `<option value="${esc(n)}">`).join('');
    $('langList').innerHTML = LANGIDX.map((l) => `<option value="${esc(ZH() ? l.zh : l.en)}">`).join('');
  }
  writeForm(P);
}
function $$quick(f) {
  const box = document.querySelector(`[data-quick="${f}"]`);
  const have = new Set((P[f] || []).map((v) => norm(v)));
  if (box) box.innerHTML = QUICK[f].filter((q) => !have.has(norm(q))).map((q) => `<button type="button" data-add="${f}" data-v="${esc(q)}">+ ${esc(q)}</button>`).join('');
}
function renderTags(f) {
  const box = document.querySelector(`[data-tags="${f}"]`);
  const input = box.querySelector('input');
  box.querySelectorAll('.tg').forEach((e) => e.remove());
  (P[f] || []).forEach((v, i) => { const s = document.createElement('span'); s.className = 'tg'; s.innerHTML = `${esc(v)}<button type="button" aria-label="remove ${esc(v)}" data-rm="${f}" data-i="${i}">×</button>`; box.insertBefore(s, input); });
  $$quick(f);
}
function addTag(f, v) {
  const parts = String(v || '').split(/[,，、;；\n]+/).map((x) => x.trim()).filter(Boolean);
  if (!parts.length) return false;
  const have = new Set((P[f] || []).map((x) => x.toLowerCase()));
  P[f] = (P[f] || []).concat(parts.filter((x) => !have.has(x.toLowerCase()) && x.length <= 60)).slice(0, 40);
  renderTags(f);
  return true;
}
function readForm() {
  for (const k of SCALARS) {
    const e = $(k);
    if (!e) continue;
    P[k] = e.type === 'checkbox' ? e.checked : e.type === 'number' ? (e.value === '' ? 0 : +e.value) : e.value;
  }
  return P;
}
function writeForm(p) {
  for (const k of SCALARS) {
    const e = $(k);
    if (!e || !(k in p)) continue;
    if (e.type === 'checkbox') e.checked = !!p[k];
    else if ((k === 'fxSgd' || k === 'fxInc') && !p[k]) e.value = '';
    else e.value = p[k] ?? '';
  }
  for (const f of TAGF) renderTags(f);
}
// whatever an older version of this page saved, what is left is the MITB and its tracks
const onlyMitb = (p) => Object.assign(p, {plan: TRK.MITB, unis: ['SMU'], cats: []});
// old profiles (v2, finance-only version) -> v3
function migrate(o) {
  if (!o || typeof o !== 'object') return {};
  if (o.v === 3) {
    if (o.major in MAJOR_OLD) o.major = MAJOR_OLD[o.major];
    if (!STATUS.includes(o.rtw)) { if ('citizen' in o) o.rtw = o.citizen ? 'citizen' : 'pass'; else delete o.rtw; }
    delete o.citizen;
    return o;
  }
  const p = {v: 3};
  if (o.birth) p.birth = o.birth;
  if ('citizen' in o) p.rtw = o.citizen ? 'citizen' : 'pass';
  if (o.school === 'top') p.c2 = '20';
  if (o.school === 'sg_au') p.school = 'National University of Singapore';
  if (o.school === 'sg_pei') p.school = 'Singapore private institution (PEI)';
  if (o.major) p.major = o.major in MAJOR_OLD ? MAJOR_OLD[o.major] : String(o.major);
  for (const k of ['ielts', 'engmed', 'gmat', 'exprel', 'expother', 'intern', 'perm', 'sgliv', 'ptime']) if (k in o) p[k] = o[k];
  if ('smut' in o) p.ownTest = !!o.smut;
  const sk = {sk_excel: 'Excel', sk_xladv: 'Advanced Excel', sk_ppt: 'PowerPoint', sk_vba: 'VBA', sk_sql: 'SQL', sk_python: 'Python', sk_bi: 'Power BI', sk_bbg: 'Bloomberg', sk_cfa: 'CFA', sk_frm: 'FRM', sk_aml: 'CAMS', sk_acca: 'ACCA'};
  if (Object.keys(sk).some((k) => k in o)) p.skills = Object.entries(sk).filter(([k]) => o[k]).map(([, v]) => v);
  if ('zh' in o || 'yue' in o) p.langs = [o.zh ? 'Mandarin' : '', o.yue ? 'Cantonese' : ''].filter(Boolean);
  if ('hkstart' in o) p.wstart = o.hkstart;
  if ('hkyears' in o) p.wyears = o.hkyears;
  if ('hkinc' in o) { p.inc = o.hkinc; p.incCur = 'HKD'; }
  if ('hkexp' in o) p.spend = o.hkexp;
  if ('sav' in o) p.sav = o.sav;
  if ('fam' in o) p.fam = o.fam;
  if ('agency' in o) p.oneoff = o.agency;
  if ('sav' in o || 'fam' in o) p.cur = 'CNY';
  if (o.fxs) p.fxSgd = o.fxs;
  if (o.fxh) p.fxInc = o.fxh;
  if (Array.isArray(o.groups)) {
    const G = {K: [5, 34], B: [5], R: [34], F: [1], T: [42, 24], D: [21], E: [13], G: [16]};
    const KW = {K: 'compliance', B: 'operations', D: 'data analyst', G: 'management associate', E: 'sustainability', T: 'trade operations'};
    p.cats = [...new Set(o.groups.flatMap((g) => G[g] || []))];
    p.kws = o.groups.map((g) => KW[g]).filter(Boolean);
  }
  return p;
}

// ---------- directions ----------
function kwTokens(q) {
  let s = String(q || '').toLowerCase();
  for (const [zh, en] of KWZH) if (s.includes(zh)) s = s.split(zh).join(' ' + en + ' ');
  s = s.replace(/[\u4e00-\u9fff]+/g, ' ');
  return norm(s).split(' ').filter((w) => w && !['and', 'of', 'the', 'in', 'for', 'a', 'an', '&'].includes(w));
}
// a job title typed in English, in Chinese, when every word of it is in the word list
function kwZh(toks) {
  const out = [];
  for (let i = 0; i < toks.length;) {
    let hit = null;
    for (let n = toks.length; n > i && !hit; n--) { const e = toks.slice(i, n).join(' '), z = KWZH.find(([zh, en]) => en === e && /[\u4e00-\u9fff]/.test(zh)); if (z) hit = [z[0], n]; }
    if (!hit) return '';
    out.push(hit[0]); i = hit[1];
  }
  return out.join('');
}
function targetsOf(p) {
  const out = [];
  for (const q of p.kws || []) {
    const toks = kwTokens(q);
    if (!toks.length) continue;
    const zh = ZH() && !/[\u4e00-\u9fff]/.test(q) ? kwZh(toks) : '';
    out.push({key: 'k:' + q.toLowerCase(), type: 'kw', label: zh ? `${zh}（${q}）` : q.replace(/^[a-z]/, (c) => c.toUpperCase()), toks, rx: toks.map((w) => new RegExp(' ' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))});
  }
  for (const id of p.cats || []) out.push({key: 'c:' + id, type: 'cat', id, label: catName(id)});
  return out;
}
function buildPool(targets) {
  const per = new Map(targets.map((tg) => [tg.key, []]));
  const pool = new Map();
  for (const j of JOBS) {
    if (SKIP_TUTOR && j.tutor) continue;
    let hit = null;
    for (const tg of targets) {
      // an ad tagged with 5 industries (the most MyCareersFuture allows) is usually cast wide, so it counts only by its title
      const ok = tg.type === 'trk' ? j.trk.includes(tg.id) : tg.type === 'cat' ? (j.cats.length < 5 && j.cats.includes(tg.id)) : tg.rx.every((rx) => rx.test(j.tl)) && (!tg.inF || j.cats.some((c) => tg.inF.includes(c)));
      if (ok) { per.get(tg.key).push(j.i); (hit || (hit = [])).push(tg.key); }
    }
    if (hit) pool.set(j.i, hit);
  }
  return {pool, per};
}

// ---------- matching ----------
function userContext(p) {
  const us = (p.skills || []).map(skNorm).filter(Boolean);
  if (us.some((s) => ['excel', 'powerpoint', 'word', 'microsoft word', 'outlook'].includes(s))) us.push('microsoft office');
  const have = SKN.map((s) => us.some((u) => s === u || wordIn(s, u) || (s.length >= 3 && wordIn(u, s))));
  return {have, langs: langCodes(p.langs), certs: certCodes(p.skills)};
}
// the industries a programme leads to (its first three). Sales / Retail is never one of them: there are thousands of such
// ads, they need no master's, and counting them would put marketing programmes at the top for the wrong reason
const fieldsOf = (pr) => (pr.fields || []).filter((c) => !/^Sales\b/.test((CAT.get(c) || [0, ''])[1])).slice(0, 3);
// tuition, coaching and training ads need no master's either: they count only for education degrees and programmes
const TUTOR_T = /\b(?:tutors?|tuition|tutoring|teachers?|teaching (?:assistant|associate|staff|fellow)s?|enrichment|student care|coach(?:es)?|trainers?|instructors?|lecturers?|educators?|facilitators?)\b/i;
const eduProg = (pr) => !!pr && (pr.bg === 'edu' || /education|teaching|tesol|linguistic|learning sciences|science of learning/i.test(pr.name));
let SKIP_TUTOR = false;   // set for the chosen programme before its jobs are collected
// industries whose jobs usually need a matching bachelor's; an ad counts if any of its industries is open to your field
const CAT_NEEDS = {11: ['engineering', 'science'], 43: ['engineering'], 33: ['engineering'], 6: ['engineering', 'design'], 4: ['design', 'engineering'], 27: ['health'], 18: ['health', 'science'], 23: ['law'], 36: ['science', 'engineering', 'health', 'math']};
const bgOk = (j, cls) => !cls || !cls.length || !j.cats.length || j.cats.some((c) => !CAT_NEEDS[c] || CAT_NEEDS[c].some((x) => cls.includes(x)));
// How open an ad is to you, from 0 (closed) to 1. Citizens and PRs: every ad. Work-pass seekers: not locals-only ads,
// public bodies or ads that won't sponsor a pass; ads that prefer citizens/PRs count half. LTVP holders sit between the
// two: an LOC uses no quota or levy, so some employers whose ads say citizens/PRs only still take them and others don't
// (local-hire grants, systems that only offer citizen/PR), so those ads count half and ads that prefer citizens/PRs
// three quarters; public bodies stay closed (they hire citizens and PRs); ads that take LTVP/LOC holders are fully open.
function openW(j, sc) {
  if (sc.citizen) return 1;
  if (sc.ltvp) {
    if (j.flags & FL.LTVPOK) return 1;
    if (j.gov) return 0;
    if (j.flags & FL.LOCAL) return 0.5;
    return (j.flags & FL.LOCALISH) ? 0.75 : 1;
  }
  if ((j.flags & (FL.LOCAL | FL.NOSPONSOR)) || j.gov) return 0;
  return (j.flags & FL.LOCALISH) ? 0.5 : 1;
}
const closedTo = (j, sc) => openW(j, sc) === 0;
// an ad for citizens/PRs only that an LTVP holder may or may not get (shown as "worth a try" at best)
const ltvpMaybe = (j, sc) => !!sc.ltvp && !!(j.flags & FL.LOCAL) && !(j.flags & FL.LTVPOK) && !j.gov;
function classify(j, sc) {
  if (sc.perm && (j.flags & FL.CONTRACT)) return null;
  if (closedTo(j, sc)) return {k: 'local'};
  if (j.edu > sc.edu) return {k: 'edu'};
  if ((sc.cls && !bgOk(j, sc.cls)) || !qualOk(j, sc)) return {k: 'bg'};
  const free = !!(sc.citizen || sc.ltvp);   // no pass, so no salary minimum
  const epRef = sc.epFolk ? EP_FOLK : epq(sc.age, j.fs), ep = free ? 0 : epRef, thr = free ? 0 : Math.min(spass(sc.age, j.fs), ep);
  if (!free && j.mid < thr) return {k: 'low', thr};
  let k;
  const ex = j.exp == null ? (j.sen || null) : Math.max(j.exp, j.sen);
  if (ex == null) k = 'check';
  else if (ex <= sc.exp + 1e-9) k = 'fit';
  else if (ex - sc.exp <= 1 + 1e-9) k = 'stretch';
  else return {k: 'exp'};
  const needL = j.langs.filter((l) => !sc.u.langs.has(l));
  const hasL = j.langs.filter((l) => sc.u.langs.has(l));
  if (needL.length && k === 'fit') k = 'stretch';
  const maybe = ltvpMaybe(j, sc);
  if (maybe && k === 'fit') k = 'stretch';
  let m = 0;
  for (const s of j.sk) if (sc.u.have[s]) m++;
  // citizens see whether a job would pay enough for an EP for reference; with an LOC it doesn't matter
  return {k, thr, ep, epOk: !sc.ltvp && j.mid >= epRef, free, needL, hasL, m, maybe};
}
// ---------- chance of staying in Singapore: realistic openings ----------
// A job is a realistic opening for a graduate when it is open to them (see openW, which also weighs ads that prefer
// or only take citizens/PRs), pays enough for their pass (EP from the folk line for public-university graduates; an
// S Pass-only salary counts half; no minimum with an LOC or for citizens) and is within reach (education, bachelor's
// background, experience). Ads asking for a language they don't speak count half; ads many people apply to count for
// less (about 30 applicants a month: half). 600 or more is a high chance, 250 or more medium (fixed, so a weaker market
// shows lower). Programmes are recommended in this order.
const TODAY_DAY = Math.round((Date.UTC(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()) - DAY0) / 864e5);
const STAY_HI = 600, STAY_MID = 250, CROWD = 30;
const crowdW = (j) => { const perMonth = (j.apps || 0) * 30 / Math.max(7, TODAY_DAY - (j.posted || TODAY_DAY)); return 1 / (1 + perMonth / CROWD); };
function realOpening(j, sc) {
  if (sc.perm && (j.flags & FL.CONTRACT)) return null;
  const wOpen = openW(j, sc);
  if (!wOpen) return {step: 0};
  let wPay = 1;
  if (!sc.citizen && !sc.ltvp) {
    if (j.mid < (sc.epFolk ? EP_FOLK : epq(sc.age, j.fs))) { if (j.mid >= spass(sc.age, j.fs)) wPay = 0.5; else return {step: 1}; }
  }
  const ex = j.exp == null ? (j.sen || null) : Math.max(j.exp, j.sen);
  if (j.edu > sc.edu || (sc.cls && !bgOk(j, sc.cls)) || !qualOk(j, sc) || (ex != null && ex - sc.exp > 1 + 1e-9)) return {step: 2, wPay};
  const wLang = j.langs.some((l) => !sc.u.langs.has(l)) ? 0.5 : 1;
  // a technical job that only the master's opens (the bachelor's is in another field): many employers pick graduates with both
  const wBg = HALF_BY_MASTER.has(j.need) && sc.base && !sc.base.has(j.need) ? 0.5 : 1;
  return {step: 3, wPay, w: wPay * wOpen * wLang * wBg * crowdW(j)};
}
const cntOf = (res, idx) => {
  const c = {fit: 0, stretch: 0, check: 0, local: 0, low: 0, exp: 0, edu: 0, bg: 0, epOk: 0, ok: 0};
  for (const i of idx) { const r = res.get(i); if (!r) continue; c[r.k]++; if (r.k === 'fit' || r.k === 'stretch') { c.ok++; if (r.epOk) c.epOk++; } }
  return c;
};
function runScenario(sc, P0) {
  const res = new Map();
  const by = new Map([...P0.per.keys()].map((k) => [k, {fit: 0, stretch: 0, check: 0, local: 0}]));
  for (const [i, keys] of P0.pool) {
    const r = classify(JOBS[i], sc);
    if (!r) continue;
    res.set(i, r);
    for (const k of keys) { const b = by.get(k); if (b[r.k] != null) b[r.k]++; }
  }
  return {sc, res, cnt: cntOf(res, P0.pool.keys()), by};
}

// ---------- school and COMPASS ----------
function c2Info(p) {
  const deg = isDegree(p.edu);
  const m = matchIn(SCHOOLS, p.school);
  let pts = !deg ? 0 : !m ? 10 : m.group === 'A' ? 20 : (p.groupB ? 20 : 10);
  if (p.c2 !== 'auto') pts = +p.c2;
  return {pts, m, deg, ihl: matchIn(IHL, p.school)};
}

// ---------- admission chances ----------
// School tiers and how much each adds, in "average mark at an ordinary Chinese university (双非)" terms: data/static.json (tools/tiers.py).
const TIER_ORDER = ['c9', '985', '211', 'dfc', 'cn', 't1', 't2', 't3', 't4', 'pei'];
const CN_TIERS = ['c9', '985', '211', 'dfc', 'cn'];
let TIERIDX = null;
const tierKey = (s) => norm(s).replace(/^the /, '').replace(/\buniv\b/g, 'university');
const hasCJK = (s) => /[\u4e00-\u9fff]/.test(String(s || ''));
const wordHas = (hay, w) => hasCJK(w) ? hay.includes(w) : (' ' + hay + ' ').includes(' ' + w + ' ');
function buildTiers() {
  const T0 = S.tiers;
  if (!T0) { TIERIDX = null; return; }
  const ent = (name, country, tier, al) => ({name, country, tier, keys: [...new Set([name, ...al].map(tierKey))].filter(Boolean)});
  TIERIDX = {list: [...T0.cn.map(([zh, tier, al]) => ent(zh, 'China', tier, al)), ...T0.intl.map(([n, c, tier, al]) => ent(n, c, tier, al))],
    pei: T0.pei.map(tierKey).filter(Boolean), branch: T0.branch.map(([w, c]) => [tierKey(w), c]),
    // words that only say the degree was taken in Singapore (an official branch campus), not at a partner college
    campus: ['Singapore', '新加坡', 'Curtin Singapore', 'JCU Singapore', 'private institution', 'PEI', '私立'].map(tierKey).filter(Boolean)};
}
// mainland place names in English school names that are on none of the lists: such a school is an ordinary (双非) university
const CN_PLACE = /\b(beijing|peking|shanghai|tianjin|chongqing|harbin|changchun|shenyang|dalian|jinan|qingdao|nanjing|hangzhou|hefei|fuzhou|xiamen|nanchang|zhengzhou|wuhan|changsha|guangzhou|shenzhen|nanning|haikou|chengdu|guiyang|kunming|lhasa|xi an|xian|lanzhou|xining|yinchuan|urumqi|hohhot|taiyuan|shijiazhuang|suzhou|wuxi|ningbo|wenzhou|shandong|jiangsu|zhejiang|anhui|fujian|jiangxi|henan|hubei|hunan|guangdong|guangxi|hainan|sichuan|guizhou|yunnan|shaanxi|shanxi|gansu|qinghai|ningxia|xinjiang|inner mongolia|heilongjiang|jilin|liaoning|hebei|yangtze|china|chinese)\b/;
const NOT_MAINLAND = /台湾|臺灣|台北|臺北|台中|臺中|台南|臺南|高雄|國立|香港|澳门|澳門|马来西亚|馬來西亞|日本|韩国|韓國|新加坡|美国|英国|澳洲|澳大利亚|加拿大|新西兰/;
function schoolTier(text) {
  const k = tierKey(text);
  if (!k || !TIERIDX) return null;
  let best = null, bestKey = '', exact = false;
  for (const e of TIERIDX.list) {
    for (const a of e.keys) {
      if (a === k || a === k + ' university' || a === 'university of ' + k || a === k + '大学') { best = e; bestKey = a; exact = true; break; }
      const minLen = hasCJK(a) ? 4 : 3;
      if (a.length >= minLen && a.length > bestKey.length && wordHas(k, a)) { best = e; bestKey = a; }
    }
    if (exact) break;
  }
  if (best) {
    let tier = best.tier;
    const how = [];
    // a partner college in Singapore (SIM, Kaplan, PSB...) or an overseas branch counts one tier below the university;
    // an official Singapore branch campus (Curtin, JCU) awards the same degree as the main campus, so it counts the same
    const partner = best.country !== 'Singapore' && TIERIDX.pei.some((w) => !TIERIDX.campus.includes(w) && wordHas(k, w));
    const sgCampus = best.country !== 'Singapore' && !partner && TIERIDX.campus.some((w) => wordHas(k, w));
    const branch = !partner && !sgCampus && TIERIDX.branch.some(([w, c]) => c !== best.country && wordHas(k, w));
    if (partner || branch) { tier = S.tiers.down[tier] || tier; how.push(partner ? 'sg' : 'branch'); }
    else if (sgCampus) how.push('sgcampus');
    // Chinese independent colleges are named "<university><name>学院" or "...分校"
    if (best.country === 'China' && hasCJK(bestKey) && !exact) {
      const rest = k.replace(bestKey, '').trim();
      if (/学院$|分校$/.test(rest)) { tier = 'cn'; how.push('indep'); }
    }
    return {tier, base: best.tier, name: best.name, country: best.country, how};
  }
  if (hasCJK(k)) return !NOT_MAINLAND.test(text) && /大学|学院|学校/.test(k) ? {tier: 'cn', base: 'cn', name: String(text).trim(), country: 'China', how: ['cnOther']} : null;
  const m = matchIn(SCHOOLS, text);
  if (m) return {tier: m.group === 'A' ? 't1' : 't2', base: m.group === 'A' ? 't1' : 't2', name: m.name, country: m.country, how: ['mom']};
  if (CN_PLACE.test(k)) return {tier: 'cn', base: 'cn', name: String(text).trim(), country: 'China', how: ['cnOther']};
  if (TIERIDX.pei.some((w) => w !== 'singapore' && w !== '新加坡' && wordHas(k, w))) return {tier: 'pei', base: 'pei', name: String(text).trim(), country: 'Singapore', how: ['pei']};
  return null;
}
// each grading scale mapped to a Chinese 100-point average (均分) at the same standing; straight lines between the points
const SCALES = {
  cn100: [[0, 0], [100, 100]],
  wam: [[0, 40], [50, 66], [60, 74], [65, 78], [70, 82], [75, 86], [80, 89], [85, 92], [100, 97]],
  ukpct: [[0, 40], [40, 68], [45, 71], [50, 75], [55, 78], [60, 82], [65, 85], [70, 88], [80, 92], [100, 97]],
  gpa4: [[1, 55], [2, 65], [2.7, 74], [3, 78], [3.3, 82], [3.5, 85], [3.7, 88], [3.9, 92], [4, 93]],
  gpa43: [[1, 55], [2, 65], [2.7, 73], [3, 77], [3.3, 81], [3.7, 86], [4, 90], [4.3, 94]],
  gpa45: [[1, 55], [2, 65], [2.5, 70], [3, 76], [3.5, 82], [3.7, 84], [4, 88], [4.2, 91], [4.5, 95]],
  gpa5: [[1, 52], [2, 62], [2.5, 67], [3, 73], [3.5, 79], [4, 85], [4.5, 90], [5, 95]],
  gpa7: [[1, 50], [4, 70], [4.5, 74], [5, 78], [5.5, 82], [6, 86], [6.5, 90], [7, 94]],
  cgpa10: [[0, 40], [5, 62], [6, 68], [6.5, 72], [7, 75], [7.5, 79], [8, 82], [8.5, 86], [9, 90], [9.5, 93], [10, 96]],
  ph: [[1, 94], [1.25, 91], [1.5, 88], [1.75, 85], [2, 82], [2.25, 79], [2.5, 76], [2.75, 73], [3, 70], [5, 50]],
};
// Chinese universities' own 4-point GPAs are close to (average mark - 50) / 10
const GPA4_CN = [[1, 60], [2, 70], [2.5, 75], [3, 80], [3.3, 83], [3.5, 85], [3.7, 88], [4, 92]];
const SCALE_TOP = {cn100: 100, wam: 100, ukpct: 100, gpa4: 4, gpa43: 4.3, gpa45: 4.5, gpa5: 5, gpa7: 7, cgpa10: 10, ph: 5};
const CLASSES = [[/high distinction|\bhd\b/, 90, 'High Distinction', '高级优秀（HD）'], [/\bfirst\b|一等|\b1st\b/, 88, 'First', '一等'],
  [/2\s*[:.]\s*1|upper second|second upper|二等一|二等上|\b2a\b|\b2-1\b/, 82, '2:1', '二等一'], [/distinction/, 84, 'Distinction', '优秀（Distinction）'],
  [/2\s*[:.]\s*2|lower second|second lower|二等二|二等下|\b2b\b|\b2-2\b/, 75, '2:2', '二等二'], [/\bcredit\b/, 78, 'Credit', '良好（Credit）'],
  [/\bthird\b|三等|\b3rd\b/, 68, 'Third', '三等'], [/\bpass\b|ordinary|及格/, 64, 'Pass', '及格']];
const lerp = (pts, x, xi, yi) => {
  const a = pts.slice().sort((p, q) => p[xi] - q[xi]);
  if (x <= a[0][xi]) return a[0][yi];
  for (let i = 1; i < a.length; i++) if (x <= a[i][xi]) { const p0 = a[i - 1], p1 = a[i]; return p0[yi] + (p1[yi] - p0[yi]) * (x - p0[xi]) / (p1[xi] - p0[xi]); }
  return a[a.length - 1][yi];
};
const HUNDRED_UK = ['UK', 'Ireland', 'India', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Nepal'];
const hundredScale = (country) => ['China', 'Taiwan', 'Macau'].includes(country) ? 'cn100' : HUNDRED_UK.includes(country) ? 'ukpct' : country ? 'wam' : (ZH() ? 'cn100' : 'wam');
const sgCap = (st) => st && st.country === 'Singapore' && st.tier !== 'pei' && !/management/i.test(st.name);
function readScore(p, st) {
  const raw = String(p.score || '').trim();
  if (!raw) return null;
  const s = raw.toLowerCase();
  const country = st ? st.country : (hasCJK(p.school) ? 'China' : '');
  let scale = p.scale && p.scale !== 'auto' ? p.scale : null;
  const auto = !scale;
  const nums = (s.match(/\d+(?:\.\d+)?/g) || []).map(Number);
  const cls = CLASSES.find(([rx]) => rx.test(s));
  if (scale === 'ukclass' || (!scale && cls && !nums.some((n) => n >= 10))) {
    if (!cls) return {bad: true, scale: 'ukclass'};
    return {v: cls[2], scale: 'ukclass', cn: cls[1], auto, cls};
  }
  if (!nums.length) return {bad: true};
  const v = nums[0];
  const mx = /(?:\/|out of|满分)\s*(\d+(?:\.\d+)?)/.exec(s);
  const max = mx ? +mx[1] : null;
  if (!scale) {
    if (max) scale = max <= 4 ? 'gpa4' : max <= 4.3 ? 'gpa43' : max <= 4.5 ? 'gpa45' : max <= 5 ? 'gpa5' : max <= 7 ? 'gpa7' : max <= 10 ? 'cgpa10' : max <= 100 ? hundredScale(country) : null;
    else if (/\bwam\b|\bcwa\b|\bwag\b|weighted average/.test(s)) scale = 'wam';
    else if (/均分|平均分|加权/.test(s)) scale = 'cn100';
    else if (/\bcap\b/.test(s)) scale = 'gpa5';
    else if (/cgpa|\bcpi\b/.test(s) && v <= 10) scale = 'cgpa10';
    else if (/%|percent|百分比/.test(s)) scale = HUNDRED_UK.includes(country) ? 'ukpct' : hundredScale(country);
    else if (v <= 4) scale = country === 'Hong Kong' ? 'gpa43' : country === 'South Korea' ? 'gpa45' : sgCap(st) ? 'gpa5' : country === 'Philippines' && v >= 1 && v <= 3 ? 'ph' : 'gpa4';
    else if (v <= 4.3) scale = country === 'South Korea' ? 'gpa45' : sgCap(st) ? 'gpa5' : 'gpa43';
    else if (v <= 4.5) scale = country === 'South Korea' ? 'gpa45' : 'gpa5';
    else if (v <= 5) scale = 'gpa5';
    else if (v <= 7 && country === 'Australia') scale = 'gpa7';
    else if (v <= 10) scale = 'cgpa10';
    else if (v <= 100) scale = hundredScale(country);
  }
  if (!scale || !SCALES[scale] || v > SCALE_TOP[scale] + 1e-9 || (scale === 'ph' && v < 1)) return {bad: true, scale};
  const pts = scale === 'gpa4' && country === 'China' ? GPA4_CN : SCALES[scale];
  return {v, scale, cn: lerp(pts, v, 0, 1), auto, pts};
}
function admission(p) {
  const st = String(p.school || '').trim() ? schoolTier(p.school) : null;
  const manual = !!(p.tier && p.tier !== 'auto' && S.tiers && S.tiers.bonus[p.tier] != null);
  const tier = manual ? p.tier : st ? st.tier : null;
  const tierUse = tier || 't3';
  const sc0 = readScore(p, st);
  const sc = sc0 && !sc0.bad ? sc0 : null;
  const bonus = S.tiers ? S.tiers.bonus[tierUse] : 0;
  return {st, manual, tier, tierUse, guess: !tier, sc, bad: !!(sc0 && sc0.bad), raw: String(p.score || '').trim(), bonus, E: sc ? sc.cn + bonus : null,
    sgPublic: !!(st && st.country === 'Singapore' && st.tier !== 'pei'), cnSchool: CN_TIERS.includes(tierUse) && !!sc && sc.scale === 'cn100'};
}
const tierName = (k) => { const l = S.tiers && S.tiers.label[k]; return l ? (ZH() ? l[1] : l[0]) : k; };
const scaleName = (k) => { const o = OPTS.scale.find((x) => x[0] === k); return o ? (ZH() ? o[2] : o[1]) : k; };
const SCALE_FMT = {cn100: (v) => L('average ', '均分 ') + v, wam: (v) => 'WAM ' + v, ukpct: (v) => v + '%', gpa4: (v) => 'GPA ' + v + '/4', gpa43: (v) => 'GPA ' + v + '/4.3',
  gpa45: (v) => 'GPA ' + v + '/4.5', gpa5: (v) => 'GPA ' + v + '/5', gpa7: (v) => 'GPA ' + v + '/7', cgpa10: (v) => 'CGPA ' + v + '/10', ph: (v) => L('grade ', '成绩 ') + v};
const classOf = (cn) => { const c = cn >= 88 ? CLASSES[1] : cn >= 82 ? CLASSES[2] : cn >= 75 ? CLASSES[4] : CLASSES[6]; return ZH() ? c[3] : c[2]; };
const ownScore = (sc) => sc.scale === 'ukclass' ? (ZH() ? sc.cls[3] : sc.cls[2]) : SCALE_FMT[sc.scale](sc.v);
// the grade needed on the visitor's own scale for a given 双非-equivalent mark
function gradeFor(sc, cnNeed) {
  if (sc.scale === 'ukclass') return classOf(cnNeed);
  const ys = sc.pts.map((q) => q[1]);
  if (cnNeed > Math.max(...ys)) return L('close to full marks', '接近满分');
  if (cnNeed <= Math.min(...ys)) return null;
  const v = lerp(sc.pts, cnNeed, 1, 0);
  const r = sc.scale === 'ph' ? Math.floor(v * 100) / 100 : ['cn100', 'wam', 'ukpct'].includes(sc.scale) ? Math.ceil(v - 1e-9) : ['gpa7', 'cgpa10'].includes(sc.scale) ? Math.ceil(v * 10 - 1e-9) / 10 : Math.ceil(v * 100 - 1e-9) / 100;
  return SCALE_FMT[sc.scale](sc.scale.startsWith('gpa') && sc.scale !== 'gpa7' ? r.toFixed(2) : r);
}
// chance: the visitor's 双非-equivalent mark minus the programme's bar
const CHANCE = {safe: ['t-main', 'Likely', '稳'], good: ['t-ok', 'Good chance', '有机会'], reach: ['t-amb', 'Reach', '冲刺'], hard: ['t-warn', 'Very hard', '很难']};
const chanceOf = (d) => d >= 3 ? 'safe' : d >= -2 ? 'good' : d >= -6 ? 'reach' : 'hard';

// ---------- money ----------
function rates(p) {
  const R0 = (FX && FX.rates) || S.fx.rates;
  const auto1 = R0[p.cur] && R0.SGD ? R0[p.cur] / R0.SGD : null;
  const auto2 = R0[p.cur] && R0[p.incCur] ? R0[p.cur] / R0[p.incCur] : null;
  return {sgd: p.fxSgd || auto1, inc: p.incCur === p.cur ? 1 : (p.fxInc || auto2), auto1, auto2};
}
function money(p) {
  const rt = rates(p);
  const start = pm(p.wstart) || THIS_MONTH;
  const save = ((p.inc || 0) - (p.spend || 0)) * (rt.inc || 0);
  const base = (p.sav || 0) + (p.fam || 0) - (p.oneoff || 0);
  const worked = (d) => Math.max(0, mBetween(start, d) - 1);
  return {rt, start, save, base, worked, fundsAt: (d) => base + save * worked(d), wEnd: addM(start, Math.round((p.wyears || 0) * 12))};
}
const MONTH_IX = {jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11};
const intakesOf = (prog) => { const ms = String(prog.intake || '').toLowerCase().match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/g); return ms && ms.length ? [...new Set(ms.map((x) => MONTH_IX[x]))].sort((a, b) => a - b) : [7]; };
function intakeOnOrAfter(prog, d) {
  const ms = intakesOf(prog);
  for (let y = d.getFullYear(); y < d.getFullYear() + 20; y++) for (const m of ms) { const x = new Date(y, m, 1); if (x >= d) return x; }
  return null;
}
const symCur = (c) => CUR_SYM[c] || c + ' ';
const feeSgdOf = (prog) => {
  if (prog.fee == null) return null;
  if (!prog.fee_cur || prog.fee_cur === 'SGD') return prog.fee;
  const R0 = (FX && FX.rates) || S.fx.rates;
  return R0[prog.fee_cur] && R0.SGD ? Math.round(prog.fee * R0.SGD / R0[prog.fee_cur] / 10) * 10 : null;
};
const money$ = (v, c) => symCur(c) + fmt(v);

// ---------- programmes ----------
function catWeights(P0) {
  const cnt = new Map();
  for (const [i] of P0.pool) { const j = JOBS[i]; if (j.flags & FL.LOCAL) continue; for (const c of j.cats) cnt.set(c, (cnt.get(c) || 0) + 1); }
  const mx = Math.max(1, ...cnt.values());
  return new Map([...cnt].map(([c, n]) => [c, n / mx]));
}
const BG = {
  law: {ok: ['law'], hard: true, en: 'law', zh: '法律'}, health: {ok: ['health'], hard: true, en: 'health or pharmacy', zh: '医疗或药学'},
  arch: {ok: ['design'], hard: true, en: 'architecture', zh: '建筑'}, computing: {ok: ['computing'], hard: true, en: 'computing', zh: '计算机'},
  noncomputing: {ok: ['business', 'engineering', 'science', 'math', 'health', 'social', 'arts', 'law', 'design', 'education', 'hospitality', 'other'], hard: false, en: 'non-computing', zh: '非计算机'},
  psych: {ok: ['social', 'health'], hard: false, en: 'psychology', zh: '心理学'}, edu: {ok: ['education'], hard: true, en: 'education (teachers)', zh: '教育（教师）'},
  comp: {ok: ['computing', 'engineering', 'math', 'science'], hard: false, drop: 2, en: 'computing, engineering, maths or science (with programming)', zh: '计算机、工程或数理（还要会编程）'},
  build: {ok: ['design', 'engineering'], hard: false, en: 'architecture, engineering or construction', zh: '建筑或工程'},
  stem: {ok: ['engineering', 'computing', 'science', 'math'], hard: false, drop: 2, en: 'engineering or science', zh: '理工科'},
  science: {ok: ['science', 'engineering', 'health', 'math'], hard: false, drop: 2, en: 'science', zh: '理科'},
  math: {ok: ['math', 'engineering', 'computing', 'science'], hard: false, en: 'quantitative (maths, engineering, computing)', zh: '数理'},
  quant: {ok: ['math', 'engineering', 'computing', 'science', 'business'], hard: false, en: 'quantitative', zh: '量化'},
};
function evalProg(prog, p, M, ctx) {
  const months = prog.months || 12;
  const fee = prog.id === p.plan && !prog.fee && p.planFee ? p.planFee : feeSgdOf(prog);
  const sgd = fee ? fee + ((p.sgliv || 0) - (p.ptime || 0)) * months : null;
  const need = sgd != null && M.rt.sgd ? sgd * M.rt.sgd * 1.1 : null;
  const minStart = addM(THIS_MONTH, 5);
  const planIntake = intakeOnOrAfter(prog, M.wEnd > minStart ? M.wEnd : minStart);
  const workAt = (d) => (p.exprel || 0) + (p.expother || 0) + M.worked(d) / 12;
  const workNeed = prog.code === 'MWM' && ctx.u.certs.has('cfa') ? 0 : prog.work;
  let earliest = null;
  if (need != null) {
    let d = intakeOnOrAfter(prog, minStart);
    for (let k = 0; d && k < 40; k++) {
      if (M.fundsAt(d) >= need && (workNeed == null || workAt(d) + 1e-9 >= workNeed)) { earliest = d; break; }
      d = intakeOnOrAfter(prog, addM(d, 1));
    }
  }
  const at = earliest || planIntake;
  const checks = [];
  let blocked = false;
  const x = (msg) => { checks.push(['x', msg]); blocked = true; };
  if (!isDegree(p.edu)) x(L('Needs a bachelor\'s degree first', '要先有本科学位'));
  // English
  if (prog.lang === 'zh') checks.push(['y', L('Taught in Chinese', '中文授课')]);
  else if (prog.ielts) {
    const src = prog.ielts_src === 'p' ? '' : prog.ielts_src === 'f' ? L(' (faculty minimum)', '（学院最低要求）') : L(' (typical, check)', '（一般要求，以官网为准）');
    if ((p.ielts || 0) >= prog.ielts) checks.push(['y', L(`IELTS ${prog.ielts}${src} ✓`, `雅思 ${prog.ielts}${src} ✓`)]);
    else if (p.engmed) checks.push(['y', L(`IELTS ${prog.ielts}${src}: usually waived for an English-taught degree`, `要求雅思 ${prog.ielts}${src}，英文授课学位一般可免`)]);
    else if (p.ielts) checks.push(['m', L(`Needs IELTS ${prog.ielts}${src}; you have ${p.ielts}`, `要雅思 ${prog.ielts}${src}，你是 ${p.ielts}`)]);
    else checks.push(['m', L(`Needs IELTS ${prog.ielts}${src}`, `要考雅思 ${prog.ielts}${src}`)]);
  } else if (!p.engmed && !p.ielts) checks.push(['m', L('Needs IELTS or TOEFL', '要考雅思或托福')]);
  else checks.push(['m', L('English requirement: check the programme page', '英语要求：看项目官网')]);
  // admission test
  const tn = prog.test_note;
  if (prog.test === 'req' && prog.test_free && ctx.adm && ctx.adm.sgPublic) checks.push(['y', L('GMAT/GRE not needed with a degree from a Singapore public university ✓', '本科是新加坡公立大学的，不用考 GMAT/GRE ✓')]);
  else if (prog.test === 'req') { if (tn === 'LSAT') checks.push(['m', L('Needs LSAT', '要考 LSAT')]); else if (tn === 'GRE') (p.gmat ? checks.push(['y', L('GRE ✓', '考 GRE ✓')]) : x(L('Needs GRE', '要考 GRE'))); else (p.gmat ? checks.push(['y', L('GMAT/GRE ✓', '考 GMAT/GRE ✓')]) : x(L('Needs GMAT or GRE', '要考 GMAT 或 GRE'))); }
  else if (prog.test === 'own') { (p.gmat || p.ownTest) ? checks.push(['y', p.gmat ? L('GMAT/GRE ✓', '考 GMAT/GRE ✓') : L('School\'s own admission test ✓', '用学校自己的入学测试 ✓')]) : x(L('Needs GMAT/GRE or the school\'s own test', '要考 GMAT/GRE 或学校的入学测试')); }
  else if (prog.test === 'opt') checks.push(['y', L('GMAT/GRE optional', 'GMAT/GRE 可选')]);
  // work experience
  if (workNeed == null) checks.push(['m', L('Work experience: check the page', '工作经验要求：看官网')]);
  else if (workNeed > 0) {
    const w = workAt(at);
    if (w + 1e-9 >= workNeed) checks.push(['y', L(`Needs ${workNeed} yr work experience; you'd have ${w.toFixed(1)} ✓`, `要 ${workNeed} 年工作经验：到时你有 ${w.toFixed(1)} 年 ✓`)]);
    else x(L(`Needs ${workNeed} yr work experience; you'd have ${w.toFixed(1)}`, `要 ${workNeed} 年工作经验，到时只有 ${w.toFixed(1)} 年`));
  }
  if (prog.code === 'MWM' && ctx.u.certs.has('cfa')) checks.push(['y', L('CFA can replace the work experience ✓', 'CFA 可代替工作经验 ✓')]);
  // background
  const bg = BG[prog.bg], mc = ctx.mc;
  let softBg = 0;   // usually takes another background: admission one level harder, two for technical programmes
  if (bg && prog.bg === 'noncomputing') { if (mc.includes('computing')) checks.push(['m', L('Meant for graduates without a computing degree', '面向非计算机专业毕业生')]); }
  else if (bg && !mc.length) checks.push(['m', L(`Needs a ${bg.en} background: check that yours counts`, `要求${bg.zh}背景：看你的专业算不算`)]);
  else if (bg && !mc.some((c) => bg.ok.includes(c))) {
    if (prog.bg === 'edu') x(L('For practising teachers and educators', '面向在职教师和教育工作者'));
    else if (bg.hard) x(L(`Needs a ${bg.en} degree`, `要${bg.zh}背景的学位`));
    else { softBg = bg.drop || 1; checks.push(['m', L(`Usually for ${bg.en} graduates, so the admission chance is ${softBg > 1 ? 'two levels' : 'one level'} lower`, `一般招${bg.zh}背景，录取把握降${softBg > 1 ? '两' : '一'}档`)]); }
  }
  // money
  if (need == null) checks.push(['m', L('Tuition not published: check the page', '官网没写学费，点链接看')]);
  else {
    const fp = M.fundsAt(planIntake);
    if (fp >= need) checks.push(['y', L(`Money enough for ${ym(planIntake)} ✓`, `${ym(planIntake)}入学钱够 ✓`)]);
    else checks.push(['x', L(`Short of ${money$(need - fp, p.cur)} for ${ym(planIntake)}`, `${ym(planIntake)}入学还差 ${money$(need - fp, p.cur)}`)]);
  }
  // relevance to your directions
  let rel = 0;
  (prog.fields || []).forEach((c, i) => { rel += (ctx.w.get(c) || 0) * (1 - 0.12 * i); });
  const pn = ' ' + norm(prog.name) + ' ';
  if (ctx.targets.some((tg) => tg.type === 'kw' && tg.toks.every((w) => pn.includes(' ' + w)))) rel += 0.4;
  if (!ctx.targets.length) rel = 0.3;
  const ad = ctx.adm;
  const diff = ad && ad.E != null && prog.bar != null ? ad.E - prog.bar : null;
  const LEVELS = ['safe', 'good', 'reach', 'hard'];
  const chance0 = diff == null ? null : chanceOf(diff);
  const chance = chance0 && softBg ? LEVELS[Math.min(3, LEVELS.indexOf(chance0) + softBg)] : chance0;
  return {prog, fee, sgd, need, planIntake, earliest, checks, blocked, rel, months, grad: at ? addM(at, months) : null, workNeed,
    diff, chance, softBg, fold: blocked || chance === 'reach' || chance === 'hard'};
}
const applyText = (s) => !s || !ZH() ? (s || '') : s.replace(/^Usually closes 31 May$/, '通常 5 月 31 日截止').replace(/^Usually closes in May for August$/, '通常 5 月截止（8 月入学）');
// Weekly check of the official pages (scripts/watch.mjs → data/watch.json): for SMU, the application periods read from each
// programme's own page replace the snapshot ones, so a change on the official page reaches the cards within a week.
function applyWatch(w) {
  if (!w || !w.progs || !S) return;
  for (const pr of S.programmes) {
    const x = w.progs[pr.id];
    if (!x || !x.hash || !Array.isArray(x.periods)) continue;
    const ps = x.periods.filter((q) => q && q.intake >= 1 && q.intake <= 12 && Array.isArray(q.o) && Array.isArray(q.c)).sort((a, b) => a.intake - b.intake);
    if (!ps.length) continue;
    pr.intake = ps.map((q) => MON[q.intake - 1]).join('/');
    pr.applyWin = {ps, seen: x.seen};
  }
}
const dayMon = (m, d) => ZH() ? `${m} 月 ${d} 日` : `${d} ${MON[m - 1]}`;
const applyLine = (pr) => !pr.applyWin ? applyText(pr.apply) : pr.applyWin.ps.map((q) => ZH() ? `${q.intake} 月入学：${dayMon(q.o[0], q.o[1])}–${dayMon(q.c[0], q.c[1])}` : `${MON[q.intake - 1]} intake ${dayMon(q.o[0], q.o[1])} – ${dayMon(q.c[0], q.c[1])}`).join(ZH() ? '；' : '; ')
  + (ZH() ? `（官网，${pr.applyWin.seen} 核对）` : ` (official page, checked ${pr.applyWin.seen})`);
const dmy = (d) => ZH() ? `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日` : `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;

// ---------- compute ----------
// Fresh graduates of each university: median gross monthly salary and secured-employment rate, from the Joint Autonomous Universities
// Graduate Employment Survey 2025 (MOE, March 2026). The salary is the school part of the chance of staying in Singapore.
const GES = {NUS: {pay: 4746, emp: 89.8}, NTU: {pay: 4550}, SMU: {pay: 4747, emp: 91.4}, SUTD: {pay: 4900}, SIT: {pay: 4230}, SUSS: {pay: 4224, emp: 89.3}};
const progClasses = (pr) => pr._cls || (pr._cls = majorClasses(pr.name + ' ' + String(pr.fac || '').replace(/\b(?:arts|humanities)\b.*\bsocial sciences?\b/i, 'arts')));
// the MyCareersFuture industries a bachelor's field usually leads to, to compare with each programme's industries
const MAJOR_CATS = [
  [/actuar|精算/, [22, 34, 5]], [/financ|banking|金融|银行|投资|证券/, [5, 34, 22]], [/account|audit|会计|审计|财务|税/, [1, 5]], [/insurance|保险/, [22, 5]],
  [/econom|经济/, [5, 7, 30]], [/marketing|营销|advertis|广告|public relations|公关/, [26, 3, 35]], [/media|传媒|communication|传播|journalism|新闻|film|影视/, [3, 26, 12]],
  [/human resource|人力资源/, [20, 16]], [/logistic|supply chain|shipping|maritime|物流|供应链|航运|港口/, [24, 42, 31]], [/real estate|property|房地产/, [32, 6]],
  [/business|commerce|\bbba\b|management|administration|工商|商务|商科|管理/, [16, 7, 5]],
  [/computer|computing|software|information tech|information system|informatics|\bit\b|\bcs\b|\bict\b|计算机|软件|信息|data|数据|\bai\b|artificial intelligence|人工智能|cyber|网络安全|物联网/, [21, 39]],
  [/math|statistic|数学|统计/, [21, 5, 36]], [/electrical|electronic|电气|电子|通信|telecom/, [11, 39, 21]],
  [/mechanic|机械|aerospace|aeronaut|航空|automation|自动化|robot|机器人|manufactur|制造/, [11, 25, 43]], [/civil|土木|construction|工程管理|structural/, [6, 11, 32]],
  [/chemi|化学|化工|material|材料|petrol|石油/, [36, 25, 11]], [/biolog|生物|life science|biotech|biomedical|生命/, [36, 18]], [/pharm|药学|制药/, [18, 36, 27]],
  [/mining|采矿|矿业|geolog|地质|safety eng|安全工程|测绘|surveying/, [11, 13, 6]], [/environment|环境|energy|能源/, [13, 11, 36]],
  [/nurs|护理|medicine|医学|clinical|临床|health|卫生|physiother|康复/, [27, 18, 38]], [/architect|建筑学|urban plan|城市规划|interior|室内/, [4, 6, 9]],
  [/design|设计|\barts?\b|艺术|美术/, [9, 3, 4]], [/\blaws?\b|法律|法学|\bllb\b/, [23, 29]], [/education|teaching|教育|师范|学前/, [10, 38]],
  [/hospitality|hotel|touris|酒店|旅游|culinary|烹饪/, [19, 40, 15]], [/psycholog|心理|social work|社工|sociolog|社会学/, [38, 27, 10]],
  [/political|international relations|public policy|public admin|政治|国际关系|公共管理/, [30, 7]],
  [/language|literature|english|linguist|中文|汉语|外语|翻译|history|历史|philosoph|哲学/, [10, 3, 30]],
];
const majorCats = (s0) => { const t0 = String(s0 || '').toLowerCase(), out = []; for (const [rx, cs] of MAJOR_CATS) if (rx.test(t0)) for (const c of cs) if (!out.includes(c)) out.push(c); return out; };
// ---- the direction you picked ----
// One direction of the chosen programme can be picked (for SMU's MITB: one of its five tracks) and the whole page follows
// it: official figures, jobs, realistic openings, skills, plan and pass figures. The MITB choice is shared with the prep
// page, which keeps it among its own answers.
const ANSWERS = 'sg-answers';
const readAns = () => { try { return JSON.parse(localStorage.getItem(ANSWERS) || '{}') || {}; } catch (e) { return {}; } };
function savedDir(id) {
  if (id === TRK.MITB) { const k = (readAns().trackBy || {})[id] || ''; if (k) return 't:' + (k === 'cyber' ? 'cyb' : k); }
  return (P.dirBy || {})[id] || '';
}
function saveDir(id, key) {
  P.dirBy = {...(P.dirBy || {}), [id]: key};
  if (id === TRK.MITB && /^t:/.test(key)) { const a = readAns(); a.trackBy = {...(a.trackBy || {}), [id]: key.slice(2)}; try { localStorage.setItem(ANSWERS, JSON.stringify(a)); } catch (e) { /* private mode */ } }
  queueSave();
}
// what the MITB track suggestion looks at: the bachelor's field, tools, the work before the master's and, when answered
// on the prep page, the job they want
function suitCtx(p) {
  const a = readAns(), goals = (a.goalBy || {}).itbiz;
  return {mk: TRK.majorKindOf(p.major), tools: [...new Set([...(p.skills || []), ...(Array.isArray(a.tools) ? a.tools : [])])], goals: Array.isArray(goals) ? goals : [], ind: TRK.workKind(p.job)};
}
// A job on an employer's own career site for someone in that situation. The daily run reads the advert for the years asked
// for and for "citizens/PRs only" or "no visa" (lib/adtext.mjs); jobs fetched since then have only a title.
//   local: not open to you; bg: needs another degree; fit, stretch, check (no years stated); more: up to 3 years short; far;
//   old: up for over a year, so it may only be collecting CVs (shown last, not counted)
const OLD_AD = 365 * 864e5;
function siteK(j, sc) {
  const fl = j.fl || 0;
  if (!openW({flags: fl, gov: false}, sc)) return 'local';
  if (!qualOk(j, sc)) return 'bg';
  const ex = j.x == null ? (j.sen || null) : Math.max(j.x, j.sen);
  const k = ex == null ? 'check' : ex <= sc.exp + 1e-9 ? 'fit' : ex - sc.exp <= 1 + 1e-9 ? 'stretch' : ex - sc.exp <= 3 + 1e-9 ? 'more' : 'far';
  if (k !== 'far' && j.posted && Date.now() - j.posted > OLD_AD) return 'old';
  return k === 'fit' && sc.ltvp && (fl & FL.LOCAL) && !(fl & FL.LTVPOK) ? 'stretch' : k;
}
const SITE_OK = ['fit', 'stretch', 'half', 'ltvp', 'check'];
// the least a title implies at these employers: "staff" is a senior grade, and a senior or lead post that gives no years is not a starter job
const siteSen = (j) => Math.max(senFloor(j.title, j.fl || 0), !((j.fl || 0) & FL.FRESH) && !SEN_JR.test(j.title) && (/\bstaff\b/i.test(j.title) || (j.x == null && /\b(?:senior|snr|sr|lead)\b/i.test(j.title))) ? 4 : 0);
// a track's openings averaged over the last week of daily figures, so one odd day does not turn the suggested order around
function calm(k) {
  const h = ((LEARN && LEARN.hist) || []).slice(-7).map((x) => (x[k] || [])[3]).filter((x) => x > 0), now = h[h.length - 1];
  return h.length < 3 || !now ? 1 : Math.min(1.4, Math.max(0.7, h.reduce((a, b) => a + b, 0) / h.length / now));
}
function compute() {
  const p = P;
  const cit = isCit(p), ltvp = isLtvp(p);
  const birth = pm(p.birth) || new Date(2003, 0, 1);
  const M = money(p);
  const u = userContext(p);
  const userTargets = targetsOf(p);
  const auto = !userTargets.length;
  const P1 = buildPool(userTargets);
  const w = catWeights(P1);
  const adm = admission(p);
  const mc = majorClasses(p.major), mcat = majorCats(p.major);
  const ctx = {u, targets: userTargets, w, mc, adm};
  const unis = new Set(p.unis && p.unis.length ? p.unis : UNIS);
  const speaksZh = u.langs.has('zh');
  const progs = S.programmes.filter((x) => unis.has(x.uni) && (x.lang !== 'zh' || speaksZh)).map((x) => evalProg(x, p, M, ctx));
  const c2 = c2Info(p);
  const eduNow = EDU_LEVEL[p.edu] || 3;
  const ageNow = ageAt(birth, TODAY);
  const expAfter = (pl, g) => (p.exprel || 0) + (p.wrel && pl ? M.worked(pl.earliest || pl.planIntake || g) / 12 : 0) + (p.intern || 0) / 12;
  // Chance of staying in Singapore: the realistic openings (see realOpening) in the programme's industries for a graduate
  // in your situation at a typical graduation date, step by step, scaled by the university's graduate pay
  const g0 = addM(THIS_MONTH, 30);
  // jobs that need a particular degree or licence count only if your bachelor's or the programme gives it
  const major = String(p.major || '');
  const scB = {age: ageAt(birth, g0), exp: expAfter(null, g0), edu: 4, citizen: cit, ltvp, perm: p.perm, u, cls: mc, base: qualsOf(major, mc, null)};
  const cache = new Map();
  const tally = (jobs, sc) => {
    const f = {n: 0, open: 0, pay: 0, payEp: 0, reach: 0, real: 0, mine: 0, payMed: null}, pays = [];
    for (const j of jobs) {
      const r = realOpening(j, sc);
      if (!r) continue;
      f.n++;
      if (r.step >= 1) f.open++;
      if (r.step >= 2) { f.pay++; if (r.wPay === 1) f.payEp++; }
      if (r.step === 3) { f.reach++; f.real += r.w; pays.push(j.mid); if (!auto && P1.pool.has(j.i)) f.mine++; }
    }
    pays.sort((a, b) => a - b);
    f.payMed = pays.length ? pays[pays.length >> 1] : null;
    return f;
  };
  const funnel = (F, folk, prog) => {
    const quals = qualsOf(major, mc, prog);
    const edu = eduProg(prog) || mc.includes('education'), key = (folk ? 'f' : 'o') + (edu ? 'e' : '') + (quals ? [...quals].sort().join('.') : '*') + '|' + F.join(',');
    if (cache.has(key)) return cache.get(key);
    // an ad tagged with 5 industries is usually cast wide, so it does not count towards an industry
    const set = new Set(F), f = tally(JOBS.filter((j) => (edu || !j.tutor) && j.cats.length < 5 && j.cats.some((c) => set.has(c))), {...scB, epFolk: folk, quals});
    cache.set(key, f);
    return f;
  };
  for (const x of progs) {
    const F = fieldsOf(x.prog);
    const f = funnel(F, UNIS.includes(x.prog.uni), x.prog);
    const ges = GES[x.prog.uni];
    // how close the programme is to the bachelor's field; field-switch programmes are marked
    const pcl = progClasses(x.prog), overlap = mc.some((c) => pcl.includes(c));
    const catFit = Math.min(1, F.reduce((sum, c, i) => sum + (mcat.includes(c) ? [1, 0.7, 0.5][i] : 0), 0));
    x.switch = (mc.length > 0 || mcat.length > 0) && !overlap && catFit === 0 && !x.blocked;
    // offers come more easily to graduates of universities whose graduates are paid more: scale by the survey's median
    // someone who switches fields competes with graduates whose bachelor's is in the field too: their openings count half
    x.fun = f; x.school = ges ? ges.pay / 4600 : 1; x.scale = x.school * (x.switch ? 0.5 : 1);
    x.real = Math.round(f.real * x.scale);
    x.jobsAll = f.reach; x.payAll = f.payMed; x.jobs = auto ? f.reach : f.mine;
    x.stay = 0.6 * Math.log10(1 + x.real) + (f.payMed ? 0.4 * f.payMed / 6000 : 0)
      + (x.prog.emp != null ? 0.02 * (x.prog.emp - 90) : 0) + (x.prog.sg_share != null ? 0.01 * (x.prog.sg_share - 80) : 0);
    x.stayLv = x.real >= STAY_HI ? 'hi' : x.real >= STAY_MID ? 'mid' : 'lo';
    const bg = BG[x.prog.bg], bgMiss = !!(bg && mc.length && x.prog.bg !== 'noncomputing' && !mc.some((c) => bg.ok.includes(c)));
    x.fitLv = x.switch ? 'switch' : catFit >= 0.7 ? 'match' : (catFit > 0 || overlap) ? 'some' : null;
    x.bgMiss = bgMiss;
    x.fit = (auto ? (!mc.length && !mcat.length ? 0.4 : 0.9 * catFit + (overlap ? 0.2 : 0)) : x.rel + (overlap ? 0.2 : 0)) - (bgMiss ? 0.6 : 0);
    x.rec = x.fit + x.stay + (x.chance === 'safe' ? 0.15 : 0);
  }
  // programmes you can realistically get into first, each group by the chance of staying in Singapore (realistic
  // openings), then by fit, pay and admission chance when two are level
  progs.sort((a, b) => (a.fold - b.fold) || (b.real - a.real) || (b.rec - a.rec));
  const plan = progs.find((x) => x.prog.id === p.plan) || progs.find((x) => !x.fold) || progs[0] || null;
  // the jobs part follows the chosen programme: its industries, plus the job titles you typed, inside those industries.
  // SMU's MITB has five tracks that lead to different jobs, so it is split by track instead, the best fit first
  const F = plan ? fieldsOf(plan.prog) : [];
  SKIP_TUTOR = !!plan && !eduProg(plan.prog) && !mc.includes('education');
  const suitC = suitCtx(p), isM = !!plan && plan.prog.id === TRK.MITB;
  const targets = !F.length ? userTargets : [
    ...(isM ? TRK.MITB_TRACKS.map((tk) => ({key: 't:' + tk.k, type: 'trk', id: tk.k, label: L(tk.en, tk.zh), prog: true, tk})) : []),
    ...userTargets.filter((tg) => tg.type === 'kw' && !(isM && (TRK.tracksOf(tg.toks.join(' '), [21, 5]).length || tg.toks.every((w) => /^(?:data|analytics|analysis|analyst|digital|fintech|tech|it|ai|cyber)$/.test(w))))).map((tg) => ({...tg, inF: F})),
    ...(isM ? [] : F.map((id) => ({key: 'c:' + id, type: 'cat', id, label: catName(id), prog: true}))),
  ];
  const P0 = buildPool(targets);
  const grad = plan && plan.grad ? plan.grad : addM(THIS_MONTH, 24);
  const gradAge = ageAt(birth, grad);
  const after = runScenario({age: gradAge, exp: expAfter(plan, grad), edu: 4, citizen: cit, ltvp, perm: p.perm, u, cls: mc, epFolk: !!plan && UNIS.includes(plan.prog.uni), quals: qualsOf(major, mc, plan && plan.prog), base: qualsOf(major, mc, null)}, P0);
  const now = runScenario({age: ageNow, exp: p.exprel || 0, edu: eduNow, citizen: cit, ltvp, perm: p.perm, u, cls: mc, epFolk: adm.sgPublic && isDegree(p.edu), quals: qualsOf(major, mc, null)}, P0);
  // jobs from employers' own career sites (and Adzuna): anyone can apply there, so for people who are not citizens or PRs
  // this is the list to apply from; the pay is usually not stated, so they are kept apart from the market counts
  const srcCats = new Map(((OTHER && OTHER.sources) || []).map((x) => [x.name, x.cats || []]));
  const other = ((OTHER && OTHER.jobs) || []).map((j) => ({...j, g: FIRMS.groupOf(j.co), w: FIRMS.workOf(j.title)})).filter((j) => j.g && j.g !== 'big' && !SALES.salesTitle(j.title, j.co)).map((j) => {
    const tl = ' ' + String(j.title).toLowerCase().replace(/[^a-z0-9+#]+/g, ' ') + ' ', cs = j.cats || [];
    const trk = isM ? [...new Set([...TRK.tracksOf(j.title, [...cs, ...(srcCats.get(j.co) || [])]).filter((k) => k !== 'fta' || j.w), ...(j.tk || []).filter((k) => k !== 'fta' || j.w), ...(j.w ? ['fta'] : [])])] : [];
    const keys = targets.filter((tg) => tg.type === 'trk' ? trk.includes(tg.id) : tg.type === 'cat' ? cs.includes(tg.id) : tg.rx.every((rx) => rx.test(tl)) && (!tg.inF || cs.some((c) => tg.inF.includes(c)))).map((tg) => tg.key);
    const row = {...j, keys, trk, v: j.sk || [], sen: j.level === 'entry_level' || j.level === 'internship' ? 0 : siteSen(j), need: needOf(j.title)};
    return {...row, k: {after: siteK(row, after.sc), now: siteK(row, now.sc)}};
  }).filter((j) => j.keys.length);
  const lists = {other, now, after, u}, openN = (d, scen) => openList(d, scen, lists).rows.filter((r) => SITE_OK.includes(r.k)).length;
  const site = {after: 0, now: 0}, allCnt = after.cnt.fit + after.cnt.stretch, allMid = [...P0.pool.keys()].map((i) => JOBS[i]).filter((j) => !closedTo(j, {citizen: cit, ltvp})).map((j) => j.mid).sort((x, y) => x - y), allMed = allMid.length ? allMid[allMid.length >> 1] : null;
  const scS = {citizen: cit, ltvp};   // who you are, for which ads are open to you
  const scP = {...scB, epFolk: !!plan && UNIS.includes(plan.prog.uni), quals: qualsOf(major, mc, plan && plan.prog)};
  const dirs = targets.map((tg) => {
    const idx = P0.per.get(tg.key);
    const open = idx.filter((i) => !closedTo(JOBS[i], scS));
    const mids = open.map((i) => JOBS[i].mid).sort((a, b) => a - b);
    const coCount = new Map(), me = {tg, idx};
    for (const i of open) { const r = after.res.get(i); if (!r || (r.k !== 'fit' && r.k !== 'stretch')) continue; const j = JOBS[i]; if (j.flags & (FL.AGENCY | FL.HIDDENCO)) continue; coCount.set(j.co, (coCount.get(j.co) || 0) + 1); }
    if (!cit) {
      coCount.clear();
      for (const r of openList(me, 'after', lists).rows) if (SITE_OK.includes(r.k)) coCount.set(r.co, (coCount.get(r.co) || 0) + 1);
    }
    const tops = [...coCount].filter(([c, k]) => !cit || (k > 1 && !WIDE.has(c))).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c]) => c);
    const n = now.by.get(tg.key), a = after.by.get(tg.key);
    const oth = {after: openN(me, 'after'), now: openN(me, 'now')};
    const at = (q) => (mids.length ? mids[Math.min(mids.length - 1, Math.floor(mids.length * q))] : null), fun = tally(idx.map((i) => JOBS[i]), scP);
    return {tg, idx, open, n, a, tops, oth, med: at(0.5), q1: at(0.25), q3: at(0.75), fun, real: Math.round(fun.real * (plan ? plan.scale : 1)),
      local: idx.length - open.length, agency: idx.filter((i) => JOBS[i].flags & FL.AGENCY).length,
      score: a.fit * 3 + a.stretch * 2 + n.fit + open.length / 20};
  });
  // MITB's tracks in the suggested order: first today's realistic openings, then outcomes, background, goals and your marks
  const market = isM ? Object.fromEntries(dirs.filter((d) => d.tg.type === 'trk').map((d) => [d.tg.id, {real: d.fun.real * plan.scale * calm(d.tg.id), site: d.oth.after}])) : null;
  const suit = isM ? TRK.rankTracks({...suitC, market, taste: tasteTracks()}) : null;
  if (suit) for (const d of dirs) if (d.tg.type === 'trk') d.tg.suit = suit.find((r) => r.k === d.tg.id);
  const placeOf = (d) => (d.tg.suit ? suit.indexOf(d.tg.suit) : 10 + targets.indexOf(d.tg));
  // then the job titles you typed; other programmes: the directions with most for you first
  const ranked = dirs.filter((d) => d.idx.length || d.tg.type === 'trk').sort((x, y2) => (suit ? placeOf(x) - placeOf(y2) : y2.score - x.score));
  ranked.forEach((d, i) => {
    if (d.tg.suit) {
      const tag = TRK.trackTag(d.tg.suit, suit.indexOf(d.tg.suit));
      d.label = [tag[0], L(tag[1], tag[2])];
      return;
    }
    if (i < 3 && d.a.fit + d.a.stretch > 0) d.label = ['t-main', L('Main focus', '主攻')];
    else if (d.a.fit + d.a.stretch + d.n.fit + d.n.stretch > 0) d.label = ['t-ok', L('Can apply', '可以投')];
    else d.label = ['t-mute', L('Hard for you', '暂时难投')];
  });
  const missing = dirs.filter((d) => !d.idx.length && d.tg.type === 'kw').map((d) => d.tg.label);
  // the directions that can be picked: MITB's five tracks, or every direction of another programme. MITB starts from the
  // track that suits you best until you pick one; other programmes start from all directions together
  const picks = suit ? ranked.filter((d) => d.tg.type === 'trk') : ranked.length > 1 ? ranked : [];
  const want = plan ? savedDir(plan.prog.id) : '', chosen = picks.find((d) => d.tg.key === want) || null, focus = chosen || (suit ? picks.find((d) => d.tg.key === ui.hold) || picks[0] : null) || null;
  [...picks].sort((x, y) => y.real - x.real).forEach((d, i) => { d.place = i + 1; });
  if (focus) {
    after.cnt = cntOf(after.res, focus.idx); now.cnt = cntOf(now.res, focus.idx);
    site.after = focus.oth.after; site.now = focus.oth.now;
  }
  R = {have: null, p, birth, M, u, targets, userTargets, auto, P0, ctx, progs, plan, c2, ageNow, gradAge, grad, now, after, dirs, ranked, missing, other, site, suit, suitC, adm, cit, ltvp, picks, focus, chosen, allCnt, allMed};
  const badAge = ageNow < 15 || ageNow > 75;
  $('birthHint').hidden = !badAge;
  if (badAge) $('birthHint').textContent = L(`This makes you ${ageNow} years old: please check the year.`, `按这个出生年月你现在 ${ageNow} 岁，请检查年份。`);
  return R;
}

// the steps behind the chance of staying in Singapore, in words

// ---------- render: the direction picker ----------
const CODE_TXT = {1: ['little programming', '编程少'], 2: ['some programming', '编程中等'], 3: ['a lot of programming', '编程多']};
const dirName = (d) => (d ? d.tg.label : L('All directions', '全部方向'));
// how one direction compares with the others, by realistic openings
const placeTxt = (d) => { const n = R.picks.length; return n < 2 ? '' : L(d.place === 1 ? `the most of the ${n} directions` : d.place === n ? `the fewest of the ${n} directions` : `number ${d.place} of the ${n} directions`, d.place === 1 ? `${n} 个方向里最多` : d.place === n ? `${n} 个方向里最少` : `${n} 个方向里第 ${d.place} 多`); };
function pickCols(d) {
  const tk = d && d.tg.tk;
  return [
    ...(R.suit ? [[L('Employed within 6 months', '半年内就业率'), tk.emp == null ? '—' : tk.emp + '%'], [L('Average pay a year', '平均年薪'), tk.pay == null ? '—' : 'S$' + fmt(tk.pay)]]
      : [[L('Median pay a month', '中位月薪'), (d ? d.med : R.allMed) ? 'S$' + fmt(d ? d.med : R.allMed) : '—'], [L('Ads on the market', '市场上的广告'), fmt(d ? d.idx.length : R.P0.pool.size)]]),
    [L('Open at banks and small firms', '银行和中小公司你能投'), fmt(d ? d.oth.after : R.allCnt)],
    [L('Realistic openings', '真实机会'), fmt(d ? d.real : R.plan.real)],
  ];
}
function renderPick() {
  const {picks, focus, chosen, plan, suit} = R, box = $('dirpick'), bar = $('dirbar');
  box.hidden = bar.hidden = !plan || picks.length < 2;
  if (box.hidden) { box.innerHTML = bar.innerHTML = ''; return; }
  const list = suit ? picks : [null, ...picks], keyOf = (d) => (d ? d.tg.key : 'all');
  const row = (d) => {
    const on = d === focus, cs = pickCols(d);
    return `<button type="button" class="dp${on ? ' on' : ''}" data-dir="${esc(keyOf(d))}" aria-pressed="${on}"><i class="dot" aria-hidden="true"></i><span class="nm"><b>${esc(dirName(d))}</b>${d ? ` <span class="tag ${d.label[0]}">${esc(d.label[1])}</span>` : ''}</span>${cs.map(([k, v]) => `<span class="c"><em>${esc(k)}</em>${esc(v)}</span>`).join('')}</button>`;
  };
  const tk = focus && focus.tg.tk, why = tk ? TRK.trackWhy(focus.tg.suit, R.suitC) : ['', ''];
  const detail = !tk ? '' : `<div class="dpd"><p><b>${esc(chosen ? L(`Picked: ${dirName(focus)}. `, `已选：${dirName(focus)}。`) : L(`Not picked yet, so the page starts from ${dirName(focus)}. `, `还没选，先按「${dirName(focus)}」算。`))}</b>${esc(L(tk.gist[0], tk.gist[1]))}${esc(L(` (${CODE_TXT[tk.code][0]})`, `（${CODE_TXT[tk.code][1]}）`))}${why[0] ? ` ${esc(L('Why this rating: ' + why[0] + '.', '理由：' + why[1] + '。'))}` : ''}</p>
    <p class="small mute">${esc(L(`Core courses: ${tk.core.join(', ')}.`, `核心课：${tk.core.join('、')}。`))}</p>
    ${trendTxt(tk.k)}
    <div class="tb"><button type="button" class="pick" data-gotrk="${esc(focus.tg.key)}">${L('See its jobs', '看这个方向的职位')}</button> <a class="prepgo" href="prep.html?p=${encodeURIComponent(TRK.MITB)}&amp;t=${tk.k}">${L('CV for this track →', '按这个方向写简历 →')}</a></div></div>`;
  const gs = R.suitC ? R.suitC.goals : [], goals = !suit ? '' : `<div class="goals"><span class="small">${esc(L('Work you want (up to 2, changes the suggested order):', '想做的工作（最多选 2 个，推荐顺序会跟着变）：'))}</span>${TRK.GOALS.map(([k, en, zh]) => `<button type="button" class="chip sm" data-goal="${k}" aria-pressed="${gs.includes(k)}">${esc(L(en, zh))}</button>`).join('')}</div>`;
  box.innerHTML = `<h3 id="dirpick-h">${esc(suit ? L('Pick one of the five tracks: the whole page follows it', '选一个方向，整页跟着换') : L('Pick a direction: the whole page follows it', '选一个方向，整页跟着换'))}</h3>
    <div class="dps" role="group" aria-labelledby="dirpick-h"><div class="dph" aria-hidden="true"><span></span><span></span>${pickCols(focus || picks[0]).map(([k]) => `<span>${esc(k)}</span>`).join('')}</div>${list.map(row).join('')}</div>${detail}${goals}
    <p class="small mute">${suit ? L(`Employment and pay: SMU's report on the Class of 2024. The other two columns are today's jobs, worked out for you; "realistic openings" leaves out ads you can't get (${R.cit ? 'too much experience, another degree' : 'locals only, pay too low for a pass, too much experience'}) and counts crowded ones less. <a href="${TRK.TRACK_FACTS.report}" target="_blank" rel="noopener">Report</a>`, `就业率和年薪是 SMU 官方 2024 届的数字；后两列是按你的条件、用今天的职位算的。「真实机会」去掉了${R.cit ? '经验或专业够不着的' : '只招本地人的、工资办不了准证的、经验够不着的'}，投的人多的再打折。<a href="${TRK.TRACK_FACTS.report}" target="_blank" rel="noopener">就业报告</a>`) : esc(L(`Worked out from today's jobs for your situation. "Realistic openings" leaves out ads you can't get and counts crowded ones less.`, '用今天的职位、按你的条件算的。「真实机会」去掉了你拿不到的职位，投的人多的再打折。'))}</p>`;
  bar.innerHTML = `<div class="in"><span class="small">${esc(suit ? L('MITB track', 'MITB 方向') : L('Direction', '方向'))}</span>${list.map((d) => `<button type="button" class="chip" data-dir="${esc(keyOf(d))}" aria-pressed="${d === focus}">${esc(dirName(d))}</button>`).join('')}</div>`;
}
// how a track moved since the daily figures began (lib/learn.mjs keeps one line a day)
function trendTxt(k) {
  const h = ((LEARN && LEARN.hist) || []).filter((x) => x[k]);
  if (!h.length) return '';
  const last = h[h.length - 1], from = h.length > 7 ? h[h.length - 8] : h[0];
  if (h.length < 4) return `<p class="small mute">${esc(L(`Figures for each track are kept every day since ${h[0].d}; how they move shows here after a few days.`, `从 ${h[0].d} 起每天记录每个方向的数字，几天后这里会显示涨跌。`))}</p>`;
  const a = from[k], b = last[k], s0 = (n) => (n > 0 ? '+' + fmt(n) : n < 0 ? '−' + fmt(-n) : L('no change', '没变'));
  return `<p class="small mute">${esc(L(`Since ${from.d}: ads on the market ${s0(b[0] - a[0])}, median pay ${s0(b[2] - a[2])}.`, `和 ${from.d} 比：市场广告 ${s0(b[0] - a[0])}，中位月薪 ${s0(b[2] - a[2])}。`))}</p>`;
}
// after a pick: say what changed, in numbers
function pickNote(was) {
  const d = R.focus, a = pickCols(was), b = pickCols(d), n = $('dirmsg');
  n.hidden = false;
  n.textContent = L(`Now showing ${dirName(d)}. `, `已换成「${dirName(d)}」。`) + b.map(([k, v], i) => `${k} ${a[i][1] !== v ? `${a[i][1]} → ${v}` : v}`).join(ZH() ? '，' : ', ') + L('. Everything below follows it.', '。下面都已跟着换。');
}
// keep the part of the page being read in place while its content changes
function holdPlace(fn) {
  const secs = [...document.querySelectorAll('#rep > section, #rep > details')], top = secs.filter((e) => e.getBoundingClientRect().top <= 130).pop(), y = top ? top.getBoundingClientRect().top : 0;
  fn();
  if (top) scrollBy(0, top.getBoundingClientRect().top - y);
}
function pickDir(key, from) {
  if (!R || !R.plan) return;
  const was = R.focus, cur = was ? was.tg.key : 'all';
  if (key === cur && (R.chosen || key === 'all')) return;
  holdPlace(() => {
    saveDir(R.plan.prog.id, key);
    ui.open.clear(); ui.dirN.clear(); ui.siteN.clear(); ui.skillT = null; ui.focusSeen = null;
    render();
    pickNote(was);
  });
  const b = from && document.querySelector(`${from} [data-dir="${key}"]`);
  if (b) b.focus({preventScroll: true});
}

// ---------- render: summary ----------
function tile(v, label, cls) { return `<div class="tile ${cls || ''}"><span>${esc(label[0])}</span><b>${esc(v)}</b><span>${esc(label[1] || '')}</span></div>`; }
function renderSummary() {
  const {after, gradAge} = R, a = after.cnt, foc = R.focus, tk = foc && foc.tg.tk, dn = foc ? dirName(foc) : '', n = R.site.after, ni = foc ? internRows(foc).length : 0;
  $('kicker').textContent = L(`Job data of ${J ? J.date : '—'}, matched to your situation`, `职位数据 ${J ? J.date : '—'}，按你的情况算`);
  $('headline').textContent = L(`${dn}: ${fmt(ni)} internship${ni === 1 ? '' : 's'} and ${fmt(n)} job${n === 1 ? '' : 's'} at banks and small firms are open to you today`, `${dn}：今天银行和中小公司有 ${fmt(ni)} 个实习、${fmt(n)} 个正职你能投`);
  $('lede').textContent = foc ? L(`About ${fmt(foc.real)} realistic openings in Singapore (${placeTxt(foc)}). Worked out for graduating in ${ym(R.grad)}, aged ${gradAge}.`, `留新加坡的真实机会约 ${fmt(foc.real)} 个（${placeTxt(foc)}）。按 ${ym(R.grad)}毕业、那时 ${gradAge} 岁算。`) : '';
  const q = (d) => (d && d.q1 && d.q3 && d.idx.length >= 12 ? L(`half of them S$${fmt(d.q1)}–${fmt(d.q3)}`, `一半在 S$${fmt(d.q1)}–${fmt(d.q3)}`) : '');
  $('tiles').innerHTML = [
    ...(foc && foc.med ? [tile('S$' + fmt(foc.med), [L('Median pay a month in this track\'s ads', '这个方向广告的中位月薪'), q(foc)], 'ok')] : []),
    tile(fmt(a.fit + a.stretch), [L('Ads on the market that fit you', '市场上对得上你的广告'), L(`${fmt(a.fit)} strong, ${fmt(a.stretch)} to try`, `稳投 ${fmt(a.fit)} 个，可以试 ${fmt(a.stretch)} 个`)], 'ok'),
    ...(tk ? [tile(tk.emp == null ? '—' : tk.emp + '%', [L('SMU: employed within 6 months', 'SMU 官方：半年内就业率'), tk.pay == null ? L('opened in 2026, no figures yet', '2026 年新开，还没有数据') : L(`average pay S$${fmt(tk.pay)} a year`, `平均年薪 S$${fmt(tk.pay)}`)], tk.emp == null ? 'warn' : 'ok')] : []),
  ].join('');
}

// ---------- links to the same search on other job sites ----------
const FIN_RX = /financ|bank|kyc|aml|complian|fund|invest|account|audit|risk|treasur|trading|wealth|insur|actuar/i;
const slugOf = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
// inCat: JobStreet's own category for the search (part of the address, as the site writes it)
const JS_BANK = '-in-banking-financial-services';
const siteLinks = (q0, intern, inCat = '') => {
  const q = String(q0).replace(/[\/&,]+/g, ' ').replace(/\s+/g, ' ').trim(), e = encodeURIComponent(q), slug = slugOf(q);
  return !slug ? [] : [
    ['LinkedIn', `https://www.linkedin.com/jobs/search/?keywords=${e}&location=Singapore&geoId=102454443&f_E=${intern ? '1' : '2%2C3'}`],
    ['JobStreet', `https://sg.jobstreet.com/${slug}-jobs${inCat}`],
    ['Indeed', `https://sg.indeed.com/jobs?q=${e}&l=Singapore`],
    ['Glassdoor', `https://www.glassdoor.sg/Job/singapore-${slug}-jobs-SRCH_IL.0,9_IC3235921_KO10,${10 + slug.length}.htm`],
  ];
};
const linkRow = (ls) => ls.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('');
// what to type into a job site for this direction
function searchTitles(d) {
  const tg = d.tg, out = tg.type === 'trk' ? tg.tk.q.slice() : tg.type === 'kw' ? [(tg.toks || []).join(' ') || tg.label] : [...new Set([...titlesOf(d, R.after, 3), (CAT.get(tg.id) || [])[1] || tg.label])].slice(0, 3);
  return out.map((x) => x.replace(/\b[a-z]/g, (c) => c.toUpperCase()));
}
// every internship in banking and finance on the job sites: most banks don't put theirs on the government portal
const bankInterns = () => { const l = siteLinks('bank operations or compliance intern', true), any = siteLinks('intern', true, JS_BANK), b = siteLinks('bank intern', true); return [any[1], l[0], b[2], b[3]]; };
function extLinks(d) {
  const ts = searchTitles(d), zh = R.u.langs.has('zh') || R.u.langs.has('yue'), its = (d.tg.tk && d.tg.tk.qi) || [], fta = d.tg.id === 'fta', rows = [...(fta ? [[L('All internships in banking and finance', '银行、金融业的全部实习'), bankInterns()]] : []), ...its.map((x) => [x, siteLinks(x, true, fta ? JS_BANK : '')]), ...ts.map((x) => [x, siteLinks(x)])].filter(([, l]) => l.length);
  if (!rows.length) return '';
  if (zh) rows.push([L(`${ts[0]}, Mandarin needed`, `${ts[0]}（要会中文的）`), siteLinks('mandarin ' + ts[0]).slice(0, 3)]);
  const q = ts[0], more = [[L('Google Jobs (gathers many sites)', 'Google 职位（汇总各网站）'), `https://www.google.com/search?q=${encodeURIComponent(q + ' jobs Singapore')}&ibp=htl;jobs`]];
  if ((d.tg.type === 'cat' && [1, 5, 22, 34].includes(d.tg.id)) || d.tg.id === 'fta' || (d.tg.type === 'kw' && FIN_RX.test(q))) more.push(['eFinancialCareers', `https://www.efinancialcareers.sg/jobs/${slugOf(q)}/in-singapore`]);
  if (R.cit) more.push(['MyCareersFuture', `https://www.mycareersfuture.gov.sg/search?search=${encodeURIComponent(q)}&sortBy=new_posting_date&page=0`]);
  return `<h3 class="sub">${esc(L('Search the job sites (one click opens the results)', '去招聘网站搜（点开就是结果）'))}</h3><div class="find">${rows.map(([x, l]) => `<div class="fr"><b>${esc(x)}</b><span class="lk">${linkRow(l)}</span></div>`).join('')}<div class="fr"><b class="mute">${esc(L('Also', '还有'))}</b><span class="lk">${linkRow(more)}</span></div></div>${R.cit ? '' : `<p class="small mute">${esc(L('Some ads there are for locals too: skip the ones that say "Singaporeans only", "citizens/PR only" or "no sponsorship". To have new ads emailed to you, turn on the job alert on the results page.', '这些网站上也有只招本地人的：看到 Singaporean only、SC/PR only、no sponsorship 就跳过。想让新职位自动发到邮箱，在结果页打开 Job alert（职位提醒）。'))}</p>`}`;
}
// employer names on MyCareersFuture are legal names ("DBS BANK LTD."): trim them for review searches
const coShow = (s) => FIRMS.shortName(s) || String(s || '').replace(/\((?:s|pte\.?)\)/gi, ' ').replace(/\b(pte|private|ltd|limited|llp|inc|incorporated|corp|corporation|plc|bhd|sdn)\b\.?/gi, ' ')
  .replace(/[.,]+\s*$/, '').replace(/\s+/g, ' ').trim().toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\b(Dbs|Ocbc|Uob|Pwc|Kpmg|Ey|Nus|Ntu|Smu|Moe|Hsbc|Ubs|Dhl|Psa|Ihi|Abb|Bnp|Ib|Sgx|Hl|Ubp|Gic|Cgs|Kgi|Uob|Anz|Rhb|Cimb|Rsm|Pkf|Tmf|Citic|Icbc|Ing|Bri|Bdo|Vcc|Us|Uk|Sa|Ag|Na|Nv|Llc|Mufg|Ocp|Mec|Uobam|Phillipcapital)\b/g, (m) => m.toUpperCase()).replace(/\bIfast\b/, 'iFAST').replace(/\bJpmorgan\b/, 'JPMorgan').replace(/\bN\.A\b\.?|,? NA$/, '').replace(/\b(Of|And|The|For)\b/g, (m, w, i) => (i ? m.toLowerCase() : m)).replace(/PHILLIPCAPITAL/, 'PhillipCapital').replace(/[ ,]*\(?Singapore Branch\)?$/i, '').replace(/[ ,&]+(?:Co)?$/, '').replace(/\bSt Engineering\b/, 'ST Engineering').replace(/\bPWC\b/, 'PwC') || String(s || '');
const coName = (s) => FIRMS.shortName(s) || String(s || '').replace(/\((?:s|singapore)\)/gi, ' ').replace(/[.,]/g, ' ')
  .replace(/\b(pte|private|ltd|limited|llp|inc|incorporated|corp|corporation|plc|co|company|bhd|sdn|holdings?|group|singapore branch|branch|singapore)\b/gi, ' ')
  .replace(/\s+/g, ' ').trim().toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()) || String(s || '');
function reviewLinks(co) {
  const n = coName(co); if (!n) return '';
  const e = encodeURIComponent(n), p = e.replace(/%20/g, '+');
  return `<span class="ext rv">${L('Reviews', '公司评价')}: <a href="https://www.glassdoor.sg/Search/results.htm?keyword=${e}" target="_blank" rel="noopener">Glassdoor</a> · <a href="https://sg.jobstreet.com/companies/search?searchTerm=${p}" target="_blank" rel="noopener">JobStreet</a> · <a href="https://sg.indeed.com/companies/search?q=${e}" target="_blank" rel="noopener">Indeed</a></span>`;
}

// ---------- learning from your marks ----------
// "Suits me" and "Not for me" on a job teach the page what you like, and so does opening a job's page (a little). Each word
// of the title, the employer, each skill asked for and the direction get a weight from how often they appear among the jobs
// you like and the ones you don't (smoothed, so a single mark moves little); jobs are then sorted by the sum, and the
// tracks you mark most move up in the suggested order. Kept in this browser only.
const TASTE_KEY = 'sg-taste';
let TASTE = {m: {}}, TW = null;
try { TASTE = JSON.parse(localStorage.getItem(TASTE_KEY) || 'null') || {m: {}}; } catch (e) { TASTE = {m: {}}; }
const STOPW = new Set('the and for of in at to with an or by on sg singapore senior junior executive officer associate specialist manager up month months contract year years new team apac asia'.split(' '));
const featsOf = (title, co, trk, sk) => [...new Set(String(title).toLowerCase().replace(/[^a-z0-9+#\u4e00-\u9fff]+/g, ' ').split(' ').filter((w) => w.length > 1 && !STOPW.has(w) && !/^\d+$/.test(w)))].map((w) => 'w:' + w)
  .concat(co ? ['c:' + String(co).toLowerCase()] : [], (trk || []).map((k) => 'd:' + k), (sk || []).map((i) => 's:' + SKILLS.VKEY[i]));
function learnTaste() {
  const good = new Map(), bad = new Map(); let g = 0, b = 0;
  for (const m of Object.values(TASTE.m)) { const w = Math.abs(m.y), to = m.y > 0 ? good : bad; if (m.y > 0) g += w; else b += w; for (const f of m.f) to.set(f, (to.get(f) || 0) + w); }
  TW = null;
  if (g + b < 1) return;
  TW = new Map();
  for (const f of new Set([...good.keys(), ...bad.keys()])) { const x = good.get(f) || 0, y = bad.get(f) || 0, n = x + y; TW.set(f, Math.log(((x + 0.5) / (g + 1)) / ((y + 0.5) / (b + 1))) * n / (n + 1.5)); }
}
const tasteOf = (fs) => { if (!TW) return 0; let t0 = 0; for (const f of fs) t0 += TW.get(f) || 0; return t0 / Math.sqrt(Math.max(4, fs.length)); };
const markOf = (id) => (TASTE.m[id] || {}).y || 0;
const markCount = () => { const v = Object.values(TASTE.m); return [v.filter((m) => m.y === 1).length, v.filter((m) => m.y === -1).length]; };
function tasteTracks() {
  const out = {}, v = Object.values(TASTE.m).filter((m) => Math.abs(m.y) === 1);
  if (v.length < 3) return null;
  for (const t0 of TRK.MITB_TRACKS) { const f = 'd:' + t0.k, x = v.filter((m) => m.f.includes(f)), g = x.filter((m) => m.y > 0).length; out[t0.k] = (2 * g - x.length) / (x.length + 3); }
  return out;
}
function setMark(id, y, fs) {
  const old = markOf(id);
  if (y === 0.4 && old) return false;           // opening a page never overrides a mark
  if (old === y) delete TASTE.m[id]; else TASTE.m[id] = {y, f: fs, at: Date.now()};
  const all = Object.entries(TASTE.m);
  if (all.length > 300) TASTE.m = Object.fromEntries(all.sort((a, b) => b[1].at - a[1].at).slice(0, 300));
  try { localStorage.setItem(TASTE_KEY, JSON.stringify(TASTE)); } catch (e) { /* storage full or private mode */ }
  learnTaste();
  return true;
}
learnTaste();
const markTip = () => { const [nG, nB] = markCount(); return `<p class="small mute">${esc(L('Mark jobs "Suits me" or "Not for me": the page learns your taste and re-sorts the list (kept in this browser only).', '标"合适"或"不合适"，网站会学你的口味，把清单重新排（只存在你的浏览器里）。'))}${nG + nB ? ` ${esc(L(`Learned from ${nG} liked and ${nB} disliked.`, `已学：合适 ${nG} 个、不合适 ${nB} 个。`))} <button type="button" class="lnk" data-fbclear>${L('Start over', '清空重来')}</button>` : ''}</p>`; };
const goneList = (l) => (l.length ? `<details class="gone"><summary class="small">${esc(L(`Hidden: ${l.length} you marked "Not for me"`, `已隐藏：你标了"不合适"的 ${l.length} 个`))}</summary>${l.map(([id, tt, co]) => `<p class="small">${esc(tt)} · ${esc(co)} <button type="button" class="lnk" data-fb="-1" data-id="${esc(id)}">${L('Put it back', '放回来')}</button></p>`).join('')}</details>` : '');
const fbBtns = (id) => { const m = markOf(id); return `<span class="fb"><button type="button" data-fb="1" data-id="${esc(id)}" aria-pressed="${m === 1}">${L('Suits me', '合适')}</button><button type="button" data-fb="-1" data-id="${esc(id)}" aria-pressed="${m === -1}">${L('Not for me', '不合适')}</button></span>`; };

// ---------- render: jobs after the chosen programme (directions open into their job lists) ----------
const agoDay = (d) => { const n = Math.round((TODAY - fromDay(d)) / 864e5); return n <= 0 ? L('today', '今天') : L(n + 'd ago', n + ' 天前'); };
const agoMs = (ms) => { if (!ms) return '—'; const n = Math.round((Date.now() - ms) / 864e5); if (n > 365) return L(`over ${Math.floor(n / 365)} yr ago`, `${Math.floor(n / 365)} 年多前`); return n <= 0 ? L('today', '今天') : L(n + 'd ago', n + ' 天前'); };
const KIND = {fit: ['t-ok', 'Strong match', '稳投'], stretch: ['t-amb', 'Worth a try', '可以试'], check: ['t-mute', 'Experience not stated', '没写经验']};
function jobRows(d, sc) {
  const sort = $('jobsort').value || 'match';
  const rows = (R.P0.per.get(d.tg.key) || []).map((i) => [i, sc.res.get(i)]).filter(([i, r]) => r && (r.k === 'fit' || r.k === 'stretch' || r.k === 'check') && markOf(JOBS[i].uuid) !== -1);
  // for citizens and PRs this is the list to apply from, so it follows their marks too
  const kr = {fit: 0, stretch: 1, check: 2}, at = new Map(rows.map(([i, r]) => { const j = JOBS[i]; return [i, kr[r.k] - (R.cit && TW ? Math.max(-1.2, Math.min(1.2, 1.6 * tasteOf(featsOf(j.t, j.co, j.trk, vocOf(j))))) + (markOf(j.uuid) === 1 ? 1.5 : 0) : 0)]; }));
  rows.sort((x, y) => (Math.abs(at.get(x[0]) - at.get(y[0])) > 0.05 ? at.get(x[0]) - at.get(y[0]) : 0) || (sort === 'new' ? (JOBS[y[0]].posted - JOBS[x[0]].posted) : sort === 'pay' ? (JOBS[y[0]].mid - JOBS[x[0]].mid) : ((y[1].m || 0) - (x[1].m || 0) || JOBS[y[0]].mid - JOBS[x[0]].mid)));
  return rows;
}
// which skills a job asks for, in words: the ones that set the picked direction apart first; what everyone writes is left out
const SOFT = new Set(['stake', 'ppt', 'custsvc', 'sales', 'mkt', 'hr', 'admin', 'logi', 'engr', 'health', 'teach', 'hosp', 'consult', 'vendor', 'aviation']), TOPIC = new Set(['crypto', 'trading', 'treasury', 'recon']);
// what you know: the skills you typed or picked, and what a degree in the field has covered
const haveSkills = () => {
  const s0 = new Set(), m = String(R.p.major || '').toLowerCase();
  for (const x of [...(R.p.skills || []), ...R.suitC.tools]) for (const i of SKILLS.skillsIn(` ${x} `)) s0.add(SKILLS.VKEY[i]);
  if (/financ|bank|invest|account|金融|投资|会计|财务/.test(m)) for (const k of ['finmodel', 'acct']) s0.add(k);
  if (/comput|software|information tech|计算机|软件/.test(m)) for (const k of ['swdev', 'algo', 'git']) s0.add(k);
  if (/statist|math|统计|数学/.test(m)) s0.add('stats');
  return s0;
};
const skName = (k) => { const v = SKILLS.VOC[SKILLS.VIDX.get(k)]; return v ? L(v[1], v[2]) : k; };
function askTxt(v, trk) {
  const top = ((LEARN && LEARN.tops && LEARN.tops[trk]) || []).map((x) => x[0]), teach = new Set((trk && SKILLS.TEACH[trk]) || []), have = R.have || (R.have = haveSkills());
  const ks = (v || []).map((i) => SKILLS.VKEY[i]).filter((k) => !SOFT.has(k) && (trk === 'fta' || !TOPIC.has(k))).sort((a, b) => (top.includes(a) ? top.indexOf(a) : 50) - (top.includes(b) ? top.indexOf(b) : 50)).slice(0, 6);
  if (!ks.length) return '';
  return `<br><span class="small ask">${L('Asks for: ', '要会：')}${ks.map((k) => `<span class="${have.has(k) ? 'have' : teach.has(k) ? 'tch' : 'need'}">${esc(skName(k))}${have.has(k) ? ' ✓' : ''}</span>`).join(' · ')}</span>`;
}
// ---------- what is open: banks and the smaller firms around them ----------
// One list from two sources: the adverts of those employers on the government portal, and the own career sites of payment and
// trading firms. What kind of employer and what kind of work: lib/firms.mjs. Agencies that hide the employer are left out.
const SITE_KIND = {fit: ['t-ok', 'You meet the years asked', '经验够'], stretch: ['t-amb', 'One year short, try', '差一年内，可以试'], half: ['t-amb', 'One of the languages is missing', '还差一门语言，可以试'], ltvp: ['t-amb', 'Asks for citizens/PRs, ask them', '写着只招本地人，先问'], lang: ['t-mute', 'Needs a language you lack', '要会别的语言'], old: ['t-mute', 'Up for over a year', '挂了一年多'], check: ['t-mute', 'Years not stated', '没写要几年经验'], more: ['t-mute', '1–3 more years needed', '还差 1–3 年经验']};
const WORK_ORDER = ['kyc', 'ops', 'grad', 'risk', 'data', ''];
const grpName = (k) => { const g = FIRMS.GROUPS.find((x) => x.k === k); return g ? L(g.en, g.zh) : ''; };
const workName = (w) => (FIRMS.WORK[w] ? L(FIRMS.WORK[w][0], FIRMS.WORK[w][1]) : '');
const sameJob = (co, title) => `${coName(co)}|${qTitle(title)}`.toLowerCase();
const listable = (j) => !!j.g && !(j.flags & FL.HIDDENCO) && !(j.g === 'other' && (j.flags & FL.AGENCY));
/** Everything open in one direction. X: the lists while they are still being worked out (compute), otherwise R */
function openList(d, scen, X = R) {
  const S0 = X[scen], fta = d.tg.id === 'fta', rows = [], seen = new Set(), left = {local: 0, exp: 0, low: 0, bg: 0};
  // a language you don't speak: out of reach when the title names it or you speak none of those asked for
  const lang = (r) => { const no = r.lg.filter((l) => !me.langs.has(l)); if (!no.length || !['fit', 'stretch', 'check'].includes(r.k)) return r.k; return no.length === r.lg.length || no.some((l) => new RegExp('\\b' + (LANGIDX.find((x) => x.code === l) || {en: '~'}).en.split(/[ (]/)[0], 'i').test(r.t)) ? 'lang' : r.k === 'stretch' ? 'stretch' : 'half'; };
  const me = X.u || R.u, put = (r) => { const k = sameJob(r.co, r.t); if (!seen.has(k)) { seen.add(k); rows.push({...r, k: lang(r)}); } };
  for (const j of X.other) {
    if (!j.keys.includes(d.tg.key)) continue;
    const k = j.k[scen] === 'far' ? 'exp' : j.k[scen];
    if (k in left) { left[k]++; continue; }
    put({id: j.id, t: j.title, co: j.co, g: j.g, w: j.w, k, x: j.x == null ? null : j.x, mn: j.mn, mx: j.mx, at: j.posted, url: j.url, fl: j.fl || 0, lg: j.lg || [], v: j.v, trk: j.trk, tk: j.tk || []});
  }
  for (const i of d.idx) {
    const j = JOBS[i], r = listable(j) && (!fta || j.w) ? S0.res.get(i) : null;
    if (!r) continue;
    const short = (j.exp == null ? j.sen || 0 : Math.max(j.exp, j.sen)) - S0.sc.exp, k = r.k === 'exp' && short <= 3 + 1e-9 ? 'more' : r.k === 'edu' ? 'bg' : r.k === 'stretch' && short <= 1e-9 ? (r.maybe ? 'ltvp' : 'fit') : r.k;
    if (k in left) { left[k]++; continue; }
    put({id: j.uuid, portal: true, t: j.t, co: coShow(j.co), g: j.g, w: j.w, k, x: j.exp, mn: j.mn, mx: j.mx, at: +fromDay(j.posted), url: MCF_JOB + j.uuid, web: j.web, staff: j.staff, fl: j.flags, lg: j.langs, v: vocOf(j), trk: j.trk, tk: j.lt || [], ep: r.epOk});
  }
  return {rows, left};
}
// internships open today for a track (which ones and in what order: pickInterns in lib/firms.mjs)
function internRows(d) {
  if (!INTERNS || d.tg.type !== 'trk') return [];
  return FIRMS.pickInterns(INTERNS.list, d.tg.id, {hard: ['cs', 'math', 'eng'].includes(R.suitC && R.suitC.mk), cit: R.cit, langs: R.u.langs})
    .map((x) => { const portal = /mycareersfuture\.gov\.sg/.test(x.u); return {id: 'i:' + x.u, intern: true, portal, t: x.t, co: portal ? coShow(x.co) : x.co, g: x.g, w: x.wk, n: x.n, mo: x.mo || null, mn: x.pay ? x.pay[0] : null, mx: x.pay ? x.pay[1] : null, at: Date.parse(x.p) || null, url: x.u, web: x.w || '', fl: x.fl || 0, lg: x.lg || []}; });
}
const zhU = (l) => (l === 'zh' || l === 'yue') && R.u.langs.has(l);
// where to send the application. Only citizens and PRs can press Apply on the government portal
function applyLinks(r) {
  const open = `target="_blank" rel="noopener" data-open="${esc(r.id)}"`;
  if (!r.portal) return `<a href="${esc(r.url)}" ${open}>${L('Apply on their site', '去官网投')}</a>`;
  if (R.cit) return `<a href="${esc(r.url)}" ${open}>${L('Apply on MyCareersFuture', '去 MyCareersFuture 投')}</a>`;
  const q = adWords(r).trim(), l = siteLinks(q, r.intern), mail = r.fl & FL.CONTACT;
  return `<div class="lk sm">${/^https?:\/\/[\w.-]+\.[a-z]{2,}/i.test(r.web || '') ? `<a href="${esc(r.web)}" ${open}>${L('Their site', '公司官网')}</a>` : ''}${linkRow([...l.slice(0, 2), ['Google', `https://www.google.com/search?q=${encodeURIComponent(q + ' Singapore careers')}`]])}</div><a class="small adv" href="${esc(r.url)}" ${open}>${mail ? L('The advert (has an e-mail or link to apply)', '看广告（里面写了投递邮箱或网址）') : L('The advert', '看广告')}</a>`;
}
const payTxt = (r) => (r.mn ? `S$${fmt(r.mn)}${r.mx && r.mx !== r.mn ? '–' + fmt(r.mx) : ''}` : '—');
const chosenGrp = (rows) => (ui.grp && rows.some((r) => r.g === ui.grp) ? ui.grp : '');
function grpChips(rows) {
  const n = new Map(), on = chosenGrp(rows);
  for (const r of rows) n.set(r.g, (n.get(r.g) || 0) + 1);
  return `<div class="chips" role="group" aria-label="${L('Kind of employer', '哪一类公司')}"><button type="button" class="chip" data-grp="" aria-pressed="${!on}">${L('All', '全部')} ${fmt(rows.length)}</button>${FIRMS.GROUPS.filter((g) => n.has(g.k)).map((g) => `<button type="button" class="chip" data-grp="${g.k}" aria-pressed="${on === g.k}">${esc(grpName(g.k))} ${fmt(n.get(g.k))}</button>`).join('')}</div>`;
}
// the words that find one advert again on another site
const adWords = (r) => {
  const t = r.intern ? r.t.replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/[^\w\s&+#.]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 7).join(' ') : qTitle(r.t), co = coName(r.co);
  return ` ${t} `.toLowerCase().includes(` ${co} `.toLowerCase()) ? t : `${t} ${co}`;
};
function internTable(d, all) {
  const on = chosenGrp(all.both), rows = all.ints.filter((r) => !on || r.g === on), key = 'i:' + d.tg.key, n = ui.siteN.get(key) || 8, shown = rows.slice(0, n);
  const head = `<h3 class="sub">${esc(L(`Internships open today: ${fmt(rows.length)}`, `实习：今天开着 ${fmt(rows.length)} 个`))}</h3>`;
  const more = d.tg.id === 'fta' ? (([js, li]) => `<p class="small">${esc(L('Most banks don\'t put their internships on the portal. See all of them here:', '多数银行的实习不登政府网，全部的在这里看：'))} <a href="${esc(js[1])}" target="_blank" rel="noopener">${L('JobStreet, banking and finance', 'JobStreet 银行金融业实习')}</a> · <a href="${esc(li[1])}" target="_blank" rel="noopener">${L('LinkedIn, bank operations and compliance', 'LinkedIn 银行运营和合规实习')}</a></p>`)(bankInterns()) : '';
  if (!rows.length) return head + `<p class="small mute">${esc(L('None today among these employers. The banks\' yearly programmes are below.', '这些公司今天没有。银行每年固定招的在下面。'))}</p>` + more;
  return head + `<div class="scroll"><table class="stack"><thead><tr><th>${L('Internship', '实习')}</th><th class="n">${L('How long', '多久')}</th><th class="n">${L('Pay a month', '月薪')}</th><th>${L('Posted', '发布')}</th><th>${L('Where to apply', '去哪投')}</th></tr></thead><tbody>${shown.map((r) => `<tr><td><span class="tag t-mute">${esc(grpName(r.g))}</span> <span class="jt">${esc(r.t)}</span><br><span class="small mute">${esc(r.co)}${r.n > 1 ? esc(L(` · ${r.n} ads with this name`, ` · 同名的有 ${r.n} 个`)) : ''}</span>${r.lg.some(zhU) ? `<br><span class="tag t-main">${L('Chinese needed: you have it', '要会中文，你有优势')}</span>` : ''}</td><td class="n">${r.mo ? `${r.mo[0] === r.mo[1] ? r.mo[0] : r.mo.join('–')} ${L('months', '个月')}${r.mo[1] >= 6 ? `<br><span class="tag t-ok">${L('long enough for MITB', '够 MITB 要的半年')}</span>` : ''}` : L('not stated', '没写')}</td><td class="n">${payTxt(r)}</td><td class="small nw">${esc(agoMs(r.at))}</td><td>${applyLinks(r)}</td></tr>`).join('')}</tbody></table></div>`
    + (rows.length > n ? `<button class="more" type="button" data-moresite="${esc(key)}">${esc(L(`Show more (${fmt(rows.length - n)} left)`, `再显示一些（还有 ${fmt(rows.length - n)} 个）`))}</button>` : '') + more;
}
// the programmes banks run every year (lib/banks.mjs)
function programmes() {
  const row = (p) => { const u = p.url || `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(p.q || p.en + ' intern')}&location=Singapore&geoId=102454443`, ps = BANKS.PASS[p.pass], a = (href, tx) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(tx)}</a>`; return `<tr><td><b>${esc(L(p.en, p.zh))}</b>${p.note[0] ? `<br><span class="small mute">${esc(L(...p.note))}</span>` : ''}</td><td>${esc(L(...p.when))}</td><td>${p.apply[0] ? esc(L(...p.apply)) : '—'}</td><td>${R.cit ? '' : `<span class="tag ${ps[2]}">${esc(L(ps[0], ps[1]))}</span><br>`}<span class="small">${a(u, L('Openings', '看职位'))} · ${a(p.src[1], L('source', '出处'))}</span></td></tr>`; };
  const table = (l) => `<div class="scroll"><table class="stack"><thead><tr><th>${L('Bank', '银行')}</th><th>${L('When', '什么时候做')}</th><th>${L('Apply', '几月投')}</th><th>${R.cit ? L('Links', '链接') : L('Work pass for foreigners', '外国人的准证')}</th></tr></thead><tbody>${l.map(row).join('')}</tbody></table></div>`;
  const l = BANKS.PROGRAMMES, first = l.slice(0, 6), rest = l.slice(6), pt = BANKS.PARTNERS, open = ui.open.has('mk:banks');
  return `<h3 class="sub">${esc(L('Internships banks offer every year', '银行每年固定招的实习'))}</h3><p class="small">${esc(L('MITB asks for one internship of six months, so the half-year ones come first. If you start in August, your time for it is May to November of the next year: go for the July to December round (OCBC, DBS); January to June clashes with classes. Summer programmes last 10 to 12 weeks: ask SMU first whether one counts.', 'MITB 要一段 6 个月的实习，所以半年的排在前面。8 月入学的，第二年 5–11 月才空得出来：投 7–12 月那一批（华侨、星展），1–6 月的和上课撞。暑期项目只有 10–12 周，先问学校算不算学分。'))}</p>${table(first)}<details class="mk" data-mk="banks"${open ? ' open' : ''}><summary>${esc(L(`${rest.length} more banks`, `再看 ${rest.length} 家银行`))}</summary>${table(rest)}</details>
    <p class="small mute">${esc(L(`Dates are those of the 2027 round, read on ${BANKS.READ_ON[0]}. SMU's own page names these places where MITB students did their internship: ${[...pt.bank, ...pt.small].join(', ')}.`, `时间是 2027 年这一轮的，${BANKS.READ_ON[1]}看的。SMU 官网列过的 MITB 学生实习单位：${[...pt.bank, ...pt.small].join('、')}。`))} <a href="${esc(pt.url)}" target="_blank" rel="noopener">SMU</a></p>`;
}
// one job: what it is, whether you qualify, pay, years, where to send the application
function jobRow(r, trk, like) {
  const k = SITE_KIND[r.k], tags = [];
  if (r.w === 'grad') tags.push(`<span class="tag t-main">${L('for new graduates', '专招应届生')}</span>`);
  if ((r.fl & FL.PASSOK) && !R.cit) tags.push(`<span class="tag t-ok">${L('says it helps with a visa', '写明可以办准证')}</span>`);
  if ((r.fl & FL.LTVPOK) && R.ltvp) tags.push(`<span class="tag t-ok">${L('takes LTVP', '接受 LTVP')}</span>`);
  if (r.lg.some(zhU)) tags.push(`<span class="tag t-main">${L('Chinese needed: you have it', '要会中文，你有优势')}</span>`);
  const needL = r.lg.filter((l) => !R.u.langs.has(l)); if (needL.length) tags.push(`<span class="need">${esc(needL.map((l) => L('needs ', '要') + langName(l)).join(', '))}</span>`);
  if ((r.fl & FL.LOCALISH) && !R.cit) tags.push(`<span class="tag t-amb">${L('prefers people who can already work in Singapore', '优先要已有工作资格的人')}</span>`);
  if (r.fl & FL.CONTRACT) tags.push(`<span class="tag t-mute">${L('contract', '合同工')}</span>`);
  if (trk && r.tk.includes(trk) && !r.w) tags.push(`<span class="tag t-mute" title="${esc(L('The title does not show it: the daily learning step recognised it by the skills the advert asks for', '职位名称看不出来，是每天自动学习时按广告要的技能认出来的'))}">${L('recognised by its skills', '按技能认出来的')}</span>`);
  if (like >= 0.35 && markOf(r.id) !== 1) tags.push(`<span class="tag t-ok">${L('like the ones you marked', '像你标了合适的')}</span>`);
  return `<tr><td><span class="tag ${k[0]}">${esc(L(k[1], k[2]))}</span> <span class="jt">${esc(r.t)}</span><br><span class="small mute">${esc([r.co, grpName(r.g), r.w && r.w !== 'grad' ? workName(r.w) : '', r.staff ? L(`about ${fmt(r.staff)} people`, `约 ${fmt(r.staff)} 人`) : ''].filter(Boolean).join(' · '))}</span>${tags.length ? '<br>' + tags.join(' ') : ''}${askTxt(r.v, trk)}</td><td class="n">${payTxt(r)}${r.ep ? `<br><span class="tag t-ok">${L('enough for an EP', '够办 EP')}</span>` : ''}</td><td class="n">${r.x == null ? '—' : r.x === 0 ? L('none', '不要求') : L(`${r.x}+ yr`, `${r.x} 年以上`)}</td><td class="small nw">${esc(agoMs(r.at))}</td><td>${applyLinks(r)}${fbBtns(r.id)}</td></tr>`;
}
function jobTable(d, all, scen) {
  const on = chosenGrp(all.both), trk = d.tg.type === 'trk' ? d.tg.id : '', kr = {fit: 0, stretch: 1, half: 1, ltvp: 1, check: 2, lang: 3, more: 3, old: 4}, mine = all.jobs.filter((r) => !on || r.g === on), rows = mine.filter((r) => markOf(r.id) !== -1), gone = mine.filter((r) => markOf(r.id) === -1);
  // your marks move a job up or down, by up to a little more than one step (for example from "try" to "meets the years")
  const like = new Map(rows.map((r) => [r.id, tasteOf(featsOf(r.t, r.co, r.trk, r.v))])), at = (r) => kr[r.k] - Math.max(-1.2, Math.min(1.2, 1.6 * like.get(r.id))) - (markOf(r.id) === 1 ? 1.5 : 0);
  rows.sort((x, y) => (Math.abs(at(x) - at(y)) > 0.05 ? at(x) - at(y) : 0) || WORK_ORDER.indexOf(x.w) - WORK_ORDER.indexOf(y.w) || (R.cit ? 0 : (x.fl & FL.LOCALISH) - (y.fl & FL.LOCALISH)) || (y.lg.some(zhU) - x.lg.some(zhU)) || (y.at || 0) - (x.at || 0));
  const near = rows.filter((r) => SITE_OK.includes(r.k)), far = rows.filter((r) => !SITE_OK.includes(r.k)), lf = all.left;
  const left = on ? [] : [lf.local ? L(`${fmt(lf.local)} for citizens/PRs only or without visa sponsorship`, `${fmt(lf.local)} 个写明只招本地人或不办准证`) : '', lf.exp ? L(`${fmt(lf.exp)} asking for much more experience`, `${fmt(lf.exp)} 个要很多年经验`) : '', lf.low ? L(`${fmt(lf.low)} paying too little for a pass`, `${fmt(lf.low)} 个工资不够办准证`) : '', lf.bg ? L(`${fmt(lf.bg)} needing another degree`, `${fmt(lf.bg)} 个要别的专业`) : ''].filter(Boolean);
  const table = (l, key, n0) => { const n = ui.siteN.get(key) || n0; return `<div class="scroll"><table class="stack"><thead><tr><th>${L('Job', '职位')}</th><th class="n">${L('Pay a month', '月薪')}</th><th class="n">${L('Experience asked', '要求经验')}</th><th>${L('Posted', '发布')}</th><th>${L('Where to apply', '去哪投')}</th></tr></thead><tbody>${l.slice(0, n).map((r) => jobRow(r, trk, like.get(r.id))).join('')}</tbody></table></div>` + (l.length > n ? `<button class="more" type="button" data-moresite="${esc(key)}">${esc(L(`Show more (${fmt(l.length - n)} left)`, `再显示一些（还有 ${fmt(l.length - n)} 个）`))}</button>` : ''); };
  const tip = near.length ? markTip() + (trk ? `<p class="small mute">${L('Skills: <span class="have">green ✓</span> you have, black the track teaches, <span class="need">red</span> learn yourself.', '"要会"里：<span class="have">绿的 ✓</span> 你已经会，黑的课上会教，<span class="need">红的</span>要自己补。')}</p>` : '') : `<p class="small mute">${esc(L('None today. Use the searches below.', '今天没有合适的，用下面的搜索。'))}</p>`;
  return `<h3 class="sub">${esc(L(`Jobs: ${fmt(near.length)} you could apply to`, `正职：你能投 ${fmt(near.length)} 个`))}</h3>` + tip + (near.length ? table(near, d.tg.key, 12) : '')
    + (far.length ? `<details class="mk" data-mk="far"${ui.open.has('mk:far') ? ' open' : ''}><summary>${esc(L(`Not yet: ${fmt(far.length)} more. They ask for 1–3 more years or another language, or have been up for over a year`, `还差一点的：${fmt(far.length)} 个。要多 1–3 年经验、要会别的语言，或者挂了一年多`))}</summary>${table(far, 'far:' + d.tg.key, 12)}</details>` : '')
    + goneList(gone.map((r) => [r.id, r.t, r.co])) + (left.length ? `<p class="small mute">${esc(L(`Left out: ${left.join('; ')}.`, `没列出来的：${left.join('；')}。`))}</p>` : '');
}
// every employer of these kinds that has any advert today, with a search for its jobs
function firmList() {
  const by = new Map(), add = (co, g, w) => { const o = by.get(co) || {co, g, n: 0, f: 0}; o.n++; if (w) o.f++; by.set(co, o); };
  for (const j of JOBS) if (j.g && j.g !== 'other' && !(j.flags & FL.HIDDENCO)) add(coShow(j.co), j.g, j.w);
  for (const j of R.other) add(j.co, j.g, j.w);
  const l = [...by.values()].filter((x) => x.g !== 'corp' || x.f), of = (g) => l.filter((x) => x.g === g).sort((a, b) => b.f - a.f || b.n - a.n || a.co.localeCompare(b.co)), nb = of('bank').length + of('branch').length, open = ui.open.has('mk:firms');
  if (!l.length) return '';
  return `<details class="mk" data-mk="firms"${open ? ' open' : ''}><summary>${esc(L(`All of them: ${nb} banks and ${l.length - nb} smaller firms are hiring today`, `名单：今天有 ${nb} 家银行、${l.length - nb} 家中小公司在招人`))}</summary><p class="small mute">${esc(L('Any job, not only this direction. A click searches for that employer on LinkedIn.', '什么岗位都算，不只这个方向。点名字，去 LinkedIn 搜这家公司的职位。'))}</p>${FIRMS.GROUPS.filter((g) => g.k !== 'other').map((g) => { const x = of(g.k); return x.length ? `<h4>${esc(grpName(g.k))} <span class="small mute">${fmt(x.length)}</span></h4><div class="lk sm">${linkRow(x.slice(0, 60).map((c) => [c.co, `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(coName(c.co))}&location=Singapore&geoId=102454443`]))}</div>` : ''; }).join('')}</details>`;
}
// where else to look for a job that is advertised on MyCareersFuture, for people who can't press Apply there
const qTitle = (t0) => String(t0 || '').replace(/\(.*?\)|\[.*?\]|【.*?】/g, ' ').split(/\s[-–|:]\s|\s\/\s|\|/)[0].replace(/[^\w\s&+#.-]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 6).join(' ');
function elsewhere(j) {
  const hid = j.flags & FL.HIDDENCO, q = `${qTitle(j.t)}${hid ? '' : ' ' + coName(j.co)}`.trim(), l = siteLinks(q);
  return l.length ? `<span class="lk sm">${linkRow([l[0], l[1], ['Google', `https://www.google.com/search?q=${encodeURIComponent(q + ' Singapore careers')}`]])}</span>` : '';
}
// the government portal's ads: the list to apply from for citizens and PRs, market figures for everyone else
// for people who can't apply there, the marks say how well an ad fits, not whether to apply
const KIND_MK = {fit: ['t-ok', 'Fits you', '对得上'], stretch: ['t-amb', 'Nearly fits', '差一点'], check: ['t-mute', 'Experience not stated', '没写经验']};
function marketTable(d, sc) {
  const rows = jobRows(d, sc), n = ui.dirN.get(d.tg.key) || 20, shown = rows.slice(0, n);
  return `<div class="scroll"><table class="stack"><thead><tr><th>${L('Job', '职位')}</th><th class="n">${L('Pay (S$/month)', '月薪（新元）')}</th><th class="n">${L('Experience', '经验')}</th><th>${L('Your skills / needs', '你会的／要求')}</th><th>${L('Posted', '发布')}</th><th>${R.cit ? L('Link', '链接') : L('Find it elsewhere', '去别处找它投')}</th></tr></thead><tbody>` +
    (shown.length ? shown.map(([i, r]) => {
      const j = JOBS[i], tags = [], k = (R.cit ? KIND : KIND_MK)[r.k];
      if (j.flags & FL.AGENCY) tags.push(L('via agency', '中介代招'));
      if (j.flags & FL.CONTRACT) tags.push(L('contract', '合同工'));
      if (j.flags & FL.PASSOK) tags.push(L('passes welcome', '写明欢迎外国人'));
      if (j.flags & FL.NOSPONSOR) tags.push(L('no sponsorship', '写明不办签证'));
      if (j.flags & FL.LOCALISH) tags.push(L('mentions SC/PR', '提到公民/PR'));
      if ((j.flags & FL.CONTACT) && !R.cit) tags.push(L('the ad gives an e-mail or web page to apply to', '广告里写了投递邮箱或网址'));
      if (r.maybe) tags.push(L('citizens/PRs only: may not take LTVP holders', '只招公民/PR，LTVP 不一定收'));
      if (d.tg.type === 'trk' && (j.lt || []).includes(d.tg.id)) tags.push(L('recognised by its skills', '按技能认出来的'));
      if (j.sen && (j.exp == null || j.sen > j.exp)) tags.push(L('senior title: counted as ' + j.sen + '+ yr', '职级偏高：按 ' + j.sen + ' 年以上经验算'));
      const needs = [...(r.needL || []).map((l) => L('needs ', '要') + langName(l)), ...j.certs.slice(0, 2).map(certName)];
      const sk = j.sk.length ? `${r.m || 0}/${j.sk.length} ${L('tags', '项')}` : '', ad = `<a href="${esc(MCF_JOB + j.uuid)}" target="_blank" rel="noopener">${R.cit ? t('open') : L('the ad', '看原广告')}</a>`;
      return `<tr><td><span class="tag ${k[0]}">${esc(L(k[1], k[2]))}</span> <span class="jt">${esc(j.t)}</span><br><span class="small mute">${esc(j.co)}${tags.length ? ' · ' + esc(tags.join(' · ')) : ''}</span>${j.flags & FL.HIDDENCO ? '' : '<br>' + reviewLinks(j.co)}</td><td class="n">${fmt(j.mn)}–${fmt(j.mx)}${r.epOk ? `<br><span class="tag t-ok">${L('enough for an EP', '够办 EP')}</span>` : R.ltvp && (j.flags & FL.LTVPOK) ? `<br><span class="tag t-ok">${L('takes LTVP', '接受 LTVP')}</span>` : ''}</td><td class="n">${j.exp == null ? '—' : j.exp + L(' yr', ' 年')}</td><td class="small">${esc(sk)}${needs.length ? '<br><span class="need">' + esc(needs.join(', ')) + '</span>' : ''}</td><td class="small">${esc(agoDay(j.posted))}</td><td>${R.cit ? ad + fbBtns(j.uuid) : elsewhere(j) + `<br><span class="small">${ad}</span>`}</td></tr>`;
    }).join('') : `<tr><td colspan="6">${L('None you could apply for in this direction.', '这个方向暂时没有你能投的职位。')}</td></tr>`) + '</tbody></table></div>' +
    (rows.length > shown.length ? `<button class="more" type="button" data-more="${esc(d.tg.key)}">${esc(L(`Show 30 more (${fmt(rows.length - shown.length)} left)`, `再显示 30 个（还有 ${fmt(rows.length - shown.length)} 个）`))}</button>` : '');
}
function dirBody(d, sc) {
  const scen = sc === R.now ? 'now' : 'after', mitb = d.tg.type === 'trk';
  // a direction that can be picked but isn't: offer to switch the whole page to it
  const sw = R.focus && d !== R.focus && R.picks.includes(d) ? `<p><button type="button" class="pick" data-dir="${esc(d.tg.key)}">${esc(L(`Switch the page to ${dirName(d)}`, `整页换成「${dirName(d)}」`))}</button></p>` : '';
  const {rows: jobs, left} = openList(d, scen), ints = internRows(d), all = {jobs, ints, left, both: [...ints, ...jobs.filter((r) => SITE_OK.includes(r.k))]}, c = scen === 'now' ? d.n : d.a;
  const how = R.cit ? '' : `<p class="small mute">${esc(L('Most of these come from the government portal, where only citizens and PRs can press Apply. Use the links in each row to find the same job on JobStreet, LinkedIn or the company\'s site. If it is on none of them, it was only put on the portal: write to the company, or to the e-mail address in the advert.', '名单里大部分来自政府招聘网，那边的"申请"按钮只有公民和 PR 能用。点每行的链接，在 JobStreet、LinkedIn 或公司官网找同一个岗位投。都搜不到，就是它只登了政府网：直接写邮件给公司，广告里写了邮箱的就发到那里。'))}</p>`;
  return sw + grpChips(all.both) + how + (mitb ? internTable(d, all) + programmes() : '') + jobTable(d, all, scen) + extLinks(d) + firmList()
    + `<details class="mk" data-mk="${esc(d.tg.key)}"${ui.open.has('mk:' + d.tg.key) ? ' open' : ''}><summary>${esc(L(`The whole market: ${fmt(d.idx.length)} ads of any employer${d.med ? `, median pay S$${fmt(d.med)}` : ''}; ${fmt(c.fit + c.stretch)} within your reach`, `看行情：什么公司都算，同类广告 ${fmt(d.idx.length)} 个${d.med ? `，中位月薪 S$${fmt(d.med)}` : ''}，对得上你的 ${fmt(c.fit + c.stretch)} 个`))}</summary><p class="small mute">${esc(L('Agencies and other industries included. Use it to see what this work pays.', '猎头和别的行业也在里面，用来看工资。'))}</p>${marketTable(d, sc)}</details>`;
}
function renderJobs() {
  const {plan, ranked, now, after, auto, missing} = R;
  const sc = ui.scen === 'now' ? now : after;
  const foc = R.focus, dn = foc ? dirName(foc) : '';
  $('jobs-h').textContent = L('Open today', '今天在招的') + (foc ? L(`: ${dn}`, `：${dn}`) : '');
  $('jobs-lead').textContent = !plan ? '' : L('Only banks, branches of foreign banks, payment firms, securities and fund houses, and corporate-service firms. Technology giants, the Big Four, agencies and jobs paid by sales are left out.', '只列银行、外国银行分行、支付、证券基金和公司服务。科技大厂、四大、猎头，还有背业绩、拿提成的岗位都去掉了。');
  $('jobscen').hidden = true;
  $('jobmiss').hidden = !missing.length;
  if (missing.length) $('jobmiss').textContent = L(`Not found among the jobs MITB leads to: ${missing.join(', ')}. Check the links under each direction.`, `MITB 对口的行业里没找到：${missing.join('、')}。可以点每个方向下面的链接去搜。`);
  // the picked direction is open; the others wait in a fold
  if (foc && ui.focusSeen !== foc.tg.key) { ui.open.add(foc.tg.key); ui.focusSeen = foc.tg.key; }
  const rest = foc ? ranked.filter((d) => d !== foc) : [];
  const dirRow = (d) => {
    const c = sc === now ? d.n : d.a, open = ui.open.has(d.tg.key), oth = d.oth[sc === now ? 'now' : 'after'];
    const ni = internRows(d).length, meta = [
      L('Internships ', '实习 ') + `<strong>${fmt(ni)}</strong>`, L('Jobs open to you ', '你能投的正职 ') + `<strong>${fmt(oth)}</strong>`,
      d.med ? L('Median pay in all ads ', '全部广告的中位月薪 ') + `<strong>S$${fmt(d.med)}</strong>` : '',
      d.tops.length ? L('Hiring now: ', '正在招的有：') + esc(d.tops.join(ZH() ? '、' : ', ')) : ''].filter(Boolean).map((x) => `<span>${x}</span>`).join('');
    return `<details class="dir" data-key="${esc(d.tg.key)}"${open ? ' open' : ''}><summary><span class="nm">${esc(d.tg.label)}</span><span class="tag ${d.label[0]}">${esc(d.label[1])}</span><span class="dm">${meta}</span></summary><div class="body">${open ? dirBody(d, sc) : ''}</div></details>`;
  };
  $('dirlist').innerHTML = !ranked.length ? `<p class="mute">${L('No jobs found in this programme\'s industries today.', '今天这个项目对口的行业里没有找到职位。')}</p>`
    : (foc ? [foc] : ranked).map(dirRow).join('') + (rest.length ? `<details class="rest"${ui.open.has('rest') ? ' open' : ''}><summary>${esc(L(`Other directions (${rest.length})`, `别的方向（${rest.length} 个）`))}</summary>${rest.map(dirRow).join('')}</details>` : '');
  const restEl = document.querySelector('#dirlist details.rest');
  if (restEl) restEl.addEventListener('toggle', () => { if (restEl.open) ui.open.add('rest'); else ui.open.delete('rest'); });
  document.querySelectorAll('#dirlist details.dir').forEach((el) => el.addEventListener('toggle', () => {
    const key = el.dataset.key, d = R.ranked.find((x) => x.tg.key === key);
    if (el.open) { ui.open.add(key); const b = el.querySelector('.body'); if (d && !b.innerHTML) b.innerHTML = dirBody(d, ui.scen === 'now' ? R.now : R.after); } else ui.open.delete(key);
  }));
  document.querySelectorAll('#dirlist details.mk').forEach((el) => el.addEventListener('toggle', () => { if (el.open) ui.open.add('mk:' + el.dataset.mk); else ui.open.delete('mk:' + el.dataset.mk); }));
  $('jobsort').hidden = true;
  $('srcnote').textContent = R.cit ? t('srcNote') : t('srcNotePass');
  const sites = OTHER ? (OTHER.sources || []).filter((x) => x.n > 0).length : 0;
  $('othlead').innerHTML = esc(L(`Read by itself every day: the government portal (${hm(J.updated)}) and the own sites of ${sites} payment and trading firms.`, `每天自动读：政府招聘网（${hm(J.updated)}），和 ${sites} 家支付、交易公司的官网。`));
}

// ---------- render: skills ----------
function skillStats(key) {
  const scS = {citizen: R.cit, ltvp: R.ltvp};
  const idx = (key === 'all' ? [...R.P0.pool.keys()] : R.P0.per.get(key) || []).filter((i) => !closedTo(JOBS[i], scS));
  const sk = new Map(), ce = new Map(), la = new Map();
  for (const i of idx) { const j = JOBS[i]; for (const s of j.sk) sk.set(s, (sk.get(s) || 0) + 1); for (const c of j.certs) ce.set(c, (ce.get(c) || 0) + 1); for (const l of j.langs) la.set(l, (la.get(l) || 0) + 1); }
  return {n: idx.length, sk: [...sk].sort((a, b) => b[1] - a[1]), ce: [...ce].sort((a, b) => b[1] - a[1]), la: [...la].sort((a, b) => b[1] - a[1])};
}
// The same skills counted in both kinds of ad for one direction: the share of portal ads (from the employer's tags) and of
// company-site adverts (from their text) that ask for each; averaged when there are enough of both.
function vocStats(d) {
  const scS = {citizen: R.cit, ltvp: R.ltvp}, m = new Map(), c = new Map(), up = (map, v) => { for (const i of v) map.set(i, (map.get(i) || 0) + 1); };
  const idx = d.idx.filter((i) => !closedTo(JOBS[i], scS)), site = (R.other || []).filter((j) => j.keys.includes(d.tg.key) && j.k.after !== 'local' && j.v.length);
  for (const i of idx) up(m, vocOf(JOBS[i]));
  for (const j of site) up(c, j.v);
  const both = site.length >= 8 && idx.length >= 8, sh = (i) => { const a = (m.get(i) || 0) / Math.max(1, idx.length), b = (c.get(i) || 0) / Math.max(1, site.length); return both ? (a + b) / 2 : idx.length >= 8 ? a : b; };
  return {nm: idx.length, nc: site.length, list: [...new Set([...m.keys(), ...c.keys()])].map((i) => [SKILLS.VKEY[i], sh(i)]).sort((a, b) => b[1] - a[1])};
}
// what to learn for a MITB track: what its ads ask for, split into what you know, what the track's courses teach and the rest
function trackSkills(d) {
  const k = d.tg.id, have = R.have || (R.have = haveSkills()), teach = new Set(SKILLS.TEACH[k] || []), st = vocStats(d), base = new Map(((LEARN && LEARN.tops && LEARN.tops[k]) || []).map((x) => [x[0], x[2] / 100]));
  // the skills that set this track's ads apart from all other ads (worked out every day), and what you already have
  const ok = (key, w) => !SOFT.has(key) && (k === 'fta' || !TOPIC.has(key)) && (k === 'fta' || k === 'cyb' || !['risk', 'comp'].includes(key)) && (base.size ? base.has(key) || (have.has(key) && w >= 0.1) : w >= 0.06);
  const list = st.list.filter(([key, w]) => w >= 0.03 && ok(key, w)).map(([key, w]) => ({key, w, sets: base.has(key), kind: have.has(key) ? 'have' : teach.has(key) ? 'teach' : 'self'}));
  return {...st, list, gaps: list.filter((x) => x.kind !== 'have' && x.w >= 0.08).sort((a, b) => (b.w * (b.sets ? 1.5 : 1)) - (a.w * (a.sets ? 1.5 : 1)))};
}
function renderTrackSkills(d) {
  const tk = d.tg.tk, x = trackSkills(d), st = skillStats(d.tg.key), {u} = R, chip = {have: `<span class="have">${L('have', '已具备')}</span>`, teach: `<span class="tag t-mute">${L('taught in the track', '课上会教')}</span>`, self: `<span class="need">${L('learn it yourself', '要自己补')}</span>`};
  $('skillchips').innerHTML = '';
  $('core').innerHTML = `<p>${esc(L(`What this track teaches (SMU core courses): ${tk.core.join(', ')}. Every track also starts with ${TRK.TRACK_FACTS.common.join(', ')}.`, `这个方向会教你的（SMU 官网的核心课）：${tk.core.join('、')}。五个方向都要先上：${TRK.TRACK_FACTS.common.join('、')}。`))}</p>`;
  $('skills-lead').textContent = L(`${dirName(d)}: how many of today's adverts ask for each skill (${fmt(x.nm)} on the market, ${fmt(x.nc)} on company sites).`, `${dirName(d)}：今天的广告里，要每样技能的占多少（市场广告 ${fmt(x.nm)} 个，公司官网 ${fmt(x.nc)} 个）。`);
  const row = (name, share, mark) => `<div class="skr"><span>${esc(name)} ${mark}</span><div class="bar"><i style="width:${Math.round(share * 100)}%"></i></div><span class="small n">${Math.round(share * 100)}%</span></div>`;
  const certs = st.ce.slice(0, 8).filter(([, c]) => c / Math.max(1, st.n) >= 0.01), langs = st.la.slice(0, 6);
  $('skillbody').innerHTML = x.list.length ? `<div class="sk"><div><h3>${L('Skills', '技能')}</h3>${x.list.slice(0, 18).map((r) => row(skName(r.key), r.w, chip[r.kind])).join('')}</div>
    <div><h3>${L('Certificates mentioned', '提到的证书')}</h3>${certs.map(([c, n]) => row(certName(c), n / st.n, u.certs.has(c) ? chip.have : '')).join('') || `<p class="mute small">${L('Few jobs here mention certificates.', '这个方向很少提到证书。')}</p>`}
    <h3>${L('Languages asked for', '要求的语言')}</h3>${langs.map(([l, n]) => row(langName(l), n / st.n, u.langs.has(l) ? chip.have : `<span class="need">${L('to learn', '要补')}</span>`)).join('') || `<p class="mute small">${L('No other language asked for beyond English.', '除英语外没有特别要求其他语言。')}</p>`}</div></div>` : `<p class="mute">${L('No open jobs in this direction today.', '这个方向今天没有开放职位。')}</p>`;
  const self = x.gaps.filter((g) => g.kind === 'self').slice(0, 5), teach = x.gaps.filter((g) => g.kind === 'teach').slice(0, 5), pcw = (g) => Math.round(g.w * 100);
  const cg = certs.filter(([c, n]) => !u.certs.has(c) && n / st.n >= 0.05).slice(0, 2);
  R.gaps = [...self.map((g) => ({name: skName(g.key), where: [L(`asked for by ${pcw(g)}% of the ads`, `${pcw(g)}% 的广告要`)]})), ...cg.map(([c, n]) => ({name: certName(c), where: [L(`mentioned by ${pc(n, st.n)}% of the ads`, `${pc(n, st.n)}% 的广告提到`)], cert: true})), ...teach.map((g) => ({name: skName(g.key), where: [L(`asked for by ${pcw(g)}% of the ads`, `${pcw(g)}% 的广告要`)], taught: true}))];
  const li = (g, i) => `<div class="gap"><b class="nm">${i + 1}</b><div><b>${esc(g.name)}</b>${g.cert ? ` <span class="tag t-amb">${L('certificate', '证书')}</span>` : ''} <span class="small mute">${esc(g.where.join(ZH() ? '，' : ', '))}</span></div></div>`;
  const own = R.gaps.filter((g) => !g.taught), inC = R.gaps.filter((g) => g.taught);
  $('gaps').innerHTML = (own.length ? `<p class="small"><b>${L('The courses don\'t focus on these: learn them yourself before you start', '课上不专门教，入学前自己先补')}</b></p>${own.map(li).join('')}` : `<p class="mute">${L('You already list what these jobs ask for most, apart from what the courses teach.', '除了课上会教的，这些职位最常要的技能你都有了。')}</p>`)
    + (inC.length ? `<p class="small" style="margin-top:12px"><b>${L('The track teaches these: a head start makes the first term easier', '这个方向课上会教，先学一点第一学期会轻松些')}</b></p>${inC.map(li).join('')}` : '');
}
function renderSkills() {
  const {u, ranked} = R;
  if (R.focus && R.focus.tg.type === 'trk') { renderTrackSkills(R.focus); return; }
  $('core').innerHTML = '';
  if (!ranked.length) { $('skillchips').innerHTML = ''; $('skillbody').innerHTML = ''; $('gaps').innerHTML = ''; $('skills-lead').textContent = L('Add a direction to see what employers ask for.', '加了方向后，这里显示雇主要求的技能。'); return; }
  const foc = R.focus;
  if (foc) ui.skillT = foc.tg.key;
  if (!ui.skillT || !ranked.some((d) => d.tg.key === ui.skillT)) ui.skillT = ranked[0].tg.key;
  $('skillchips').innerHTML = foc ? '' : ranked.map((d) => `<button type="button" class="chip" data-t="${esc(d.tg.key)}" aria-pressed="${ui.skillT === d.tg.key}">${esc(d.tg.label)}</button>`).join('');
  const st = skillStats(ui.skillT);
  const lab = ranked.find((d) => d.tg.key === ui.skillT).tg.label;
  $('skills-lead').textContent = L(`${lab}: share of the ${fmt(st.n)} open jobs that list each skill (employer tags), certificate or language (from the job descriptions). Ticked ones are yours.`,
    `${lab}：统计了 ${fmt(st.n)} 个开放职位，下面是各项技能（雇主勾选的标签）、证书和语言（从职位描述识别）出现的比例。标了"已具备"的是你会的。`);
  const row = (name, share, mark, red) => `<div class="skr"><span>${esc(name)} ${mark}</span><div class="bar"><i style="width:${Math.round(share * 100)}%;${red ? 'background:var(--claret)' : ''}"></i></div><span class="small n">${Math.round(share * 100)}%</span></div>`;
  const haveM = `<span class="have">${L('have', '已具备')}</span>`, needM = `<span class="need">${L('to learn', '要补')}</span>`;
  const skills = st.sk.slice(0, 24).filter(([, c]) => c / Math.max(1, st.n) >= 0.02);
  const certs = st.ce.slice(0, 8).filter(([, c]) => c / Math.max(1, st.n) >= 0.01);
  const langs = st.la.slice(0, 6);
  $('skillbody').innerHTML = st.n ? `<div class="sk"><div><h3>${L('Skills (employer tags)', '技能（雇主勾选的标签）')}</h3>${skills.map(([s, c]) => row(J.skills[s], c / st.n, u.have[s] ? haveM : needM)).join('') || `<p class="mute">—</p>`}</div>
    <div><h3>${L('Certificates mentioned', '提到的证书')}</h3>${certs.map(([c, n]) => row(certName(c), n / st.n, u.certs.has(c) ? haveM : '')).join('') || `<p class="mute small">${L('Few jobs here mention certificates.', '这个方向很少提到证书。')}</p>`}
    <h3>${L('Languages asked for', '要求的语言')}</h3>${langs.map(([l, n]) => row(langName(l), n / st.n, u.langs.has(l) ? haveM : needM, !u.langs.has(l))).join('') || `<p class="mute small">${L('No other language asked for beyond English.', '除英语外没有特别要求其他语言。')}</p>`}</div></div>` : `<p class="mute">${L('No open jobs in this direction today.', '这个方向今天没有开放职位。')}</p>`;
  // what to learn first: in the picked direction, or across the top three, weighted by their size
  const top = (foc ? [foc] : ranked.slice(0, 3)).map((d) => [d, skillStats(d.tg.key)]);
  const tot = top.reduce((s, [, x]) => s + x.n, 0) || 1;
  const agg = new Map();
  for (const [d, x] of top) for (const [s, c] of x.sk.slice(0, 80)) { if (u.have[s] || GENERIC.has(SKN[s])) continue; const a = agg.get(s) || {w: 0, where: []}; a.w += c / tot; if (c / x.n >= 0.08) a.where.push(`${d.tg.label} ${pc(c, x.n)}%`); agg.set(s, a); }
  const gaps = [...agg].sort((a, b) => b[1].w - a[1].w).slice(0, 8).filter(([, a]) => a.w >= 0.03);
  const cg = new Map();
  for (const [d, x] of top) for (const [c, n] of x.ce) { if (u.certs.has(c)) continue; const a = cg.get(c) || {w: 0, where: []}; a.w += n / tot; if (n / x.n >= 0.05) a.where.push(`${d.tg.label} ${pc(n, x.n)}%`); cg.set(c, a); }
  const certGaps = [...cg].sort((a, b) => b[1].w - a[1].w).slice(0, 3).filter(([, a]) => a.w >= 0.03);
  R.gaps = [...gaps.map(([s, a]) => ({name: J.skills[s], where: a.where})), ...certGaps.map(([c, a]) => ({name: certName(c), where: a.where, cert: true}))];
  $('gaps').innerHTML = R.gaps.length ? R.gaps.map((g, i) => `<div class="gap"><b class="nm">${i + 1}</b><div><b>${esc(g.name)}</b>${g.cert ? ` <span class="tag t-amb">${L('certificate', '证书')}</span>` : ''} <span class="small mute">${g.where.length ? esc(L('Asked in: ', '出现在：') + g.where.join(ZH() ? '，' : ', ')) : ''}</span></div></div>`).join('') : `<p class="mute">${L('You already list the skills these jobs ask for most.', '这些方向最常要求的技能你都填了。')}</p>`;
}

// ---------- render: visa ----------
function renderVisa() {
  const {p, ageNow, gradAge, now, after, plan, c2} = R;
  let hint = '', cls = '';
  if (!p.school.trim()) hint = L('Type your school to check MOM\'s 20-point list.', '输入学校名，自动对照 MOM 的 20 分名单。');
  else if (c2.m) {
    hint = c2.m.group === 'A' ? L(`On MOM's 2027 top-tier list (Group A, all faculties): ${c2.m.name}`, `在 MOM 2027 名校名单上（A 组，所有专业）：${c2.m.name}`) : L(`${c2.m.name} is on MOM's list for some faculties only (Group B): ${c2.m.fac.join(', ')}`, `${c2.m.name} 只有部分专业在 MOM 名单上（B 组）：${c2.m.fac.join('、')}`);
    if (c2.m.partial) hint += L('. Matched from part of the name you typed: MOM goes by the university that awards your degree, so a branch campus or partner college counts only if this university issues the degree.', '。这是按你输入的部分名称匹配的：MOM 看的是颁发学位的大学，分校或合作院校要由这所大学颁发学位才算。');
    cls = 'ok';
  }
  else { hint = L('Not found on MOM\'s 20-point list, so a degree counts 10 points. Branch campuses and other spellings may not match: if MOM lists your awarding university, set 20 below.', '没在 MOM 20 分名单上找到，学位按 10 分算。分校或其他写法可能匹配不上：如果颁发学位的大学在名单上，在下面手动选 20 分。'); cls = 'warn'; }
  $('schoolHint').textContent = hint; $('schoolHint').className = 'hint ' + cls;
  const mc = R.ctx.mc;
  $('majorHint').textContent = !String(p.major || '').trim() ? L('Type your field of study in your own words, e.g. Finance or Information Technology and Business.', '直接输入你的专业，比如 金融、Information Technology and Business。')
    : mc.length ? L(`Read as: ${mc.map((c) => MAJOR_CLASS[c][0]).join(' + ')} (used to check master's background requirements)`, `识别为：${mc.map((c) => '「' + MAJOR_CLASS[c][1] + '」').join(' + ')}（用来对照硕士项目的专业要求）`)
    : L('Not recognised as a usual field, so programme background checks will ask you to check the page. A more common name (e.g. Economics) helps.', '没识别出属于哪类专业，硕士项目的专业要求会提示你看官网。换个常见写法（比如 经济学）更准。');
  $('majorHint').className = 'hint' + (String(p.major || '').trim() && !mc.length ? ' warn' : (mc.length ? ' ok' : ''));
  $('groupBRow').hidden = !(c2.m && c2.m.group === 'B');
  const OPT_NAME = {ESSEC: 'ESSEC Business School', INSEAD: 'INSEAD', 'SP Jain': 'S P Jain School of Global Management'};
  const optM = plan && !UNIS.includes(plan.prog.uni) ? matchIn(SCHOOLS, OPT_NAME[plan.prog.uni] || plan.prog.uni) : null;
  const afterPts = !plan || UNIS.includes(plan.prog.uni) ? 20 : optM && optM.group === 'A' ? 20 : 10;
  const ltvpNow = c2.ihl && (isDegree(p.edu) || p.edu === 'diploma');
  const card = (title, age, pts, sc, extra) => isLtvp(p) ? `<div class="card"><h3>${esc(title)}</h3><dl class="kv">
    <dt>${L('Age', '年龄')}</dt><dd>${age}</dd>
    <dt>${L('Permission to work', '工作许可')}</dt><dd>${L('Letter of Consent from the employer: no salary minimum, quota or levy', '雇主申请 LOC：没有工资门槛、外籍名额和外劳税')}</dd>
    <dt>${L('Strong match or worth a try', '能稳投或可以试的职位')}</dt><dd>${fmt(sc.cnt.ok)}</dd>
    <dt>${L('Staying in Singapore', '留在新加坡')}</dt><dd>${L('on the LTVP your spouse sponsors', '靠配偶担保的 LTVP')}</dd></dl></div>` : `<div class="card"><h3>${esc(title)}</h3><dl class="kv">
    <dt>${L('Age', '年龄')}</dt><dd>${age}</dd>
    <dt>${L('S Pass minimum (finance / other)', 'S Pass 门槛（金融业／其他）')}</dt><dd>S$${fmt(spass(age, true))} / ${fmt(spass(age, false))}</dd>
    <dt>${L('EP from', 'EP 门槛')}</dt><dd>${sc.sc.epFolk ? L(`S$${fmt(EP_FOLK)} (public-university graduate, job found within a year of graduating)`, `S$${fmt(EP_FOLK)}（公立大学毕业一年内找到工作）`) : `S$${fmt(epq(age, true))} / ${fmt(epq(age, false))} ` + L('(finance / other)', '（金融业／其他）')}</dd>
    <dt>${L('COMPASS points for the degree (of 20)', 'COMPASS 学历分（满分 20）')}</dt><dd>${pts}</dd>
    <dt>${L('Strong match or worth a try', '能稳投或可以试的职位')}</dt><dd>${fmt(sc.cnt.ok)}</dd>
    <dt>${L('…of which pay enough for an EP', '其中月薪够办 EP 的')}</dt><dd>${sc.cnt.ok ? pc(sc.cnt.epOk, sc.cnt.ok) + '%' : '—'}</dd>
    <dt>${L('Staying to look for work', '留在新加坡找工作')}</dt><dd>${esc(extra)}</dd></dl></div>`;
  $('visa-lead').textContent = isCit(p) ? L('As a citizen or PR you need no work pass; the figures below are for reference.', '你是公民或 PR，不需要工作准证，下面的数字仅供参考。')
    : isLtvp(p) ? L('As an LTVP/LTVP+ holder married to a citizen or PR you work with a Letter of Consent (LOC) that the employer applies for, usually within a week: no EP or S Pass, no salary minimum, and no foreign-worker quota or levy for the employer. Asking for a Pre-approved LOC when you apply for or renew the LTVP lets you start or change jobs without a new application. Ads for citizens and PRs only count half here (some of those employers take LOC holders, some don\'t), ads that prefer them three quarters, and public bodies stay closed, unless the ad says it takes LTVP holders.',
      '你持 LTVP/LTVP+、配偶是公民或 PR：雇主帮你申请 LOC（同意书）就能上班，一般一周左右批，不用 EP 或 S Pass，没有工资门槛，雇主也不占外籍名额、不交外劳税。申请或续签 LTVP 时一起申请 PLOC（预先批准的 LOC），找到工作直接上班，换工作也不用再申请。写"只招公民/PR"的职位算半个（有的公司收 LOC，有的不收），"公民/PR 优先"的算 3/4 个，政府机构不算；写了接受 LTVP 的不打折。')
    : L('Rule of thumb from people who have worked in Singapore: a graduate of one of the six public universities who finds a job within a year of graduating gets an EP from S$4,000 a month. In other cases an EP needs MOM\'s qualifying salary and 40 points on COMPASS; an S Pass has no points test but uses the employer\'s quota and levy.',
      '按在新加坡工作过的人的经验：六所公立大学毕业一年内找到月薪 S$4,000 以上的工作，一般能办下 EP。其他情况 EP 按 MOM 的门槛和 COMPASS 40 分算；S Pass 不打分，但占雇主的外籍配额，雇主要交额外费用。');
  $('visacmp').innerHTML = card(L('Applying now', '现在直接找'), ageNow, c2.pts, now, ltvpNow ? L('One-year job-search LTVP possible if you just graduated here (no work on it)', '刚在这里毕业的话可申请一年找工作的 LTVP（不能用它工作）') : L('No job-search LTVP: short visits or remote search', '没有找工作的 LTVP，只能短期访问或在国外远程找')) +
    (plan ? card(L(`After ${plan.prog.uni} ${plan.prog.code || L('master\'s', '硕士')} (${ym(R.grad)})`, `读完 ${plan.prog.uni} ${plan.prog.code || '硕士'}（${ym(R.grad)}）`), gradAge, afterPts, after, L('Up to 1 year job-search LTVP (no work on it)', '可申请最长一年找工作的 LTVP（不能用它工作）')) : '');
  const epShare = after.cnt.ok ? pc(after.cnt.epOk, after.cnt.ok) : 0, foc = R.focus;
  if (foc) $('visa-lead').textContent += L(` The job counts below are for ${dirName(foc)} only.`, `下面的职位数只算「${dirName(foc)}」方向。`);
  const folk = after.sc.epFolk;
  $('visanotes').innerHTML = isLtvp(p) ? `<p>${esc(L('With an LOC the pass rules don\'t apply, so the job counts include every job open to LTVP holders, whatever it pays. A master\'s still helps through the degree itself, internships and being here for interviews.', '凭 LOC 上班不受准证规则限制，所以职位数包括所有对 LTVP 开放的职位，不看工资。读硕士的作用主要是学历本身、实习和人在新加坡方便面试。'))}</p>` : `<p>${esc(folk ? L(`A master's from any of Singapore's six public universities is on MOM's 20-point list (Group A), so the degree score goes from ${c2.pts} to 20. With today's jobs, ${epShare}% of what you could apply for after the master's pays S$${fmt(EP_FOLK)} or more, which is enough for an EP if you find the job within a year of graduating. Later, or for other jobs, an S Pass is the usual route.`,
    `新加坡六所公立大学的硕士都在 MOM 20 分名单上（A 组），读完后学历分从 ${c2.pts} 分升到 20 分。按今天的职位，读完后你能投的职位里有 ${epShare}% 月薪在 S$${fmt(EP_FOLK)} 以上，毕业一年内找到这样的工作就能办 EP；之后再找或其他工作，一般走 S Pass。`)
    : L(`After this programme the degree scores ${afterPts} of 20 COMPASS points. With today's jobs, ${epShare}% of what you could apply for after it pays MOM's EP minimum, so the usual route is an S Pass first, then an EP after a few pay rises.`,
      `读完这个项目，COMPASS 学历分是 ${afterPts} 分（满分 20）。按今天的职位，读完后你能投的职位里有 ${epShare}% 月薪够 MOM 的 EP 门槛，一般先拿 S Pass，加薪后再转 EP。`))}</p>
    <p class="small mute">${esc(L(`Pass minimums rise with age: at ${gradAge} the S Pass needs S$${fmt(spass(gradAge, false))} (S$${fmt(spass(gradAge, true))} in financial services). Some specialised tech, health and green-economy roles are on MOM's Shortage Occupation List and earn up to 20 bonus points, but most need several years of experience.`,
      `年龄越大门槛越高：${gradAge} 岁时 S Pass 要 S$${fmt(spass(gradAge, false))}（金融业 S$${fmt(spass(gradAge, true))}）。一些专业的科技、医疗和绿色经济岗位在 MOM 短缺职业清单上，最多加 20 分，但大多要几年经验。`))}</p>`;
  if (!isCit(p) && plan) $('visanotes').innerHTML += `<p><a href="prep.html?p=${encodeURIComponent(plan.prog.id)}#passes">${L("Studying and interning: Student's Pass or a family LTVP? See the comparison on your CV page.", '读书和实习用学生准证还是家属 LTVP？看简历页里的对比。')}</a></p>`;
}

// ---------- render: programmes ----------
// what admitted students usually have, on the visitor's own scale
function needText(x) {
  const ad = R.adm, pr = x.prog;
  if (!ad || !ad.sc || pr.bar == null) return '';
  const need = pr.bar - 2;
  if (ad.cnSchool) {
    const b = S.tiers.bonus;
    const parts = [['cn', L('ordinary university', '双非')], ['211', '211'], ['985', '985']].map(([k, lb]) => `${lb} ${Math.round(need - b[k])}`);
    return L(`Admitted students usually have an average of about: ${parts.join(', ')}. Yours: ${ownScore(ad.sc)} (${tierName(ad.tierUse)}).`,
      `一般要均分约：${parts.join('、')}；你是${tierName(ad.tierUse)} ${ownScore(ad.sc)}。`);
  }
  const g = gradeFor(ad.sc, need - ad.bonus);
  if (!g) return L(`Grades are rarely the deciding factor here for your school tier. Yours: ${ownScore(ad.sc)}.`, `按你的学校档次，这个项目成绩一般不卡人；你是 ${ownScore(ad.sc)}。`);
  return L(`From a school of your tier, admitted students usually have ${g} or better. Yours: ${ownScore(ad.sc)}.`, `按你的学校档次，一般要 ${g} 或更好；你是 ${ownScore(ad.sc)}。`);
}
function renderAdm() {
  const ad = R.adm, p = R.p;
  const parts = [];
  if (ad.manual) parts.push(L(`School tier: ${tierName(ad.tier)} (your choice).`, `学校档次：${tierName(ad.tier)}（你选的）。`));
  else if (ad.st) {
    const st = ad.st;
    let t0 = L(`School tier: ${tierName(st.tier)}`, `学校档次：${tierName(st.tier)}`);
    if (st.name && tierKey(st.name) !== tierKey(p.school)) t0 += L(` (read as ${st.name})`, `（按 ${st.name}）`);
    if (st.how.includes('sg')) t0 += L(`; a degree taken at a partner college in Singapore counts one tier below the university itself (${tierName(st.base)})`, `；在新加坡的合作院校读的，比本校（${tierName(st.base)}）低一档算`);
    if (st.how.includes('sgcampus')) t0 += L('; its Singapore campus awards the same degree as the main campus, so it counts the same', '；新加坡校区和本校发一样的学位证书，按本校算');
    if (st.how.includes('branch')) t0 += L(`; an overseas branch campus counts one tier below the university itself (${tierName(st.base)})`, `；海外分校比本校（${tierName(st.base)}）低一档算`);
    if (st.how.includes('indep')) t0 += L('; an independent college counts as an ordinary university', '；独立学院按双非算');
    if (st.how.includes('cnOther')) t0 += L(' (not on the 985, 211 or Double First-Class lists)', '（不在 985、211、双一流名单上）');
    if (st.how.includes('mom')) t0 += L(' (on MOM\'s top-tier list)', '（在 MOM 名校名单上）');
    parts.push(t0 + L('. If that is wrong, pick the tier above.', '。不对的话在上面选。'));
  } else if (String(p.school || '').trim()) parts.push(L(`School tier not recognised, so it is estimated as "${tierName('t3')}" for now: pick the tier above.`, `没认出学校档次，暂按「${tierName('t3')}」估，请在上面选一个档次。`));
  else parts.push(L('Type your school to work out its tier.', '输入学校后自动判断档次。'));
  if (!ad.raw) parts.push(L('Enter your grades to see admission chances.', '填成绩后才能估录取把握。'));
  else if (!ad.sc) parts.push(L('Could not read the grades: write a number such as 85, 3.6/4 or WAM 71, or a class such as 2:1.', '没读懂这个成绩，请写成数字（如 85、3.6/4、WAM 71）或等级（如 二等一）。'));
  else parts.push(L(`Grades read as ${scaleName(ad.sc.scale)}: ${ownScore(ad.sc)}${ad.sc.auto ? ' (change the scale above if that is wrong)' : ''}. With your school tier that is like an average of about ${Math.round(ad.E)} at an ordinary Chinese university, the same terms every programme's bar is set in.`,
    `成绩按「${scaleName(ad.sc.scale)}」读：${ownScore(ad.sc)}${ad.sc.auto ? '（计分方式不对的话在上面改）' : ''}。加上学校档次，相当于国内双非本科均分约 ${Math.round(ad.E)}，各项目的录取线也按这个口径。`));
  $('admHint').textContent = parts.join(' ');
  $('admHint').className = 'hint ' + (ad.sc && !ad.guess ? 'ok' : 'warn');
}
// the application-prep page (prep.html) shows each programme's admission verdict: keep it in the browser
function saveCtx(progs) {
  try {
    const keep = LANG, out = {};
    for (const x of progs) {
      LANG = 'en'; const en = needText(x); LANG = 'zh'; const zh = needText(x); LANG = keep;
      out[x.prog.id] = {ch: x.chance || null, st: x.stayLv || null, fit: x.fitLv || null, sw: !!x.switch, bl: !!x.blocked, soft: x.softBg || 0, need: [en, zh]};
    }
    // today's jobs for each MITB track: [on company sites and open to you, similar ads on the market, median pay]
    const tk = R.suit ? Object.fromEntries(R.dirs.filter((d) => d.tg.type === 'trk').map((d) => [d.tg.id, [d.oth.after, d.idx.length, d.med, Math.round(d.real * 10) / 10]])) : null;
    localStorage.setItem('sg-report-ctx', JSON.stringify({at: Date.now(), progs: out, tk, taste: R.suit ? tasteTracks() : null, rtw: P.rtw}));
  } catch (e) { /* storage full or private mode */ }
}
function renderProgs() {
  const x = R.plan; renderAdm(); saveCtx(R.progs); if (!x) { $('proglist').innerHTML = ''; return; }
  const pr = x.prog, ch = x.chance ? CHANCE[x.chance] : null, u = safeUrl(pr.url), row = (k, v) => (v ? `<dt>${esc(k)}</dt><dd>${v}</dd>` : '');
  $('proglist').innerHTML = `<dl class="kv2">${[row(L('Tuition', '学费'), `S$${fmt(pr.fee)}${pr.fee_year ? ` <span class="mute small">(${esc(pr.fee_year)})</span>` : ''}`), row(L('Length', '时长'), esc(L('12 or 16 months full-time, at the same tuition. This page plans with 16', '全日制 12 或 16 个月，学费一样。这里按 16 个月算')) + ` · <a href="prep.html#s-len">${L('why', '为什么')}</a>`),
    row(L('Applications', '申请时间'), esc(applyLine(pr))), row(L('Test', '考试'), esc(L('GMAT, GRE or the SMU Admissions Test', 'GMAT、GRE 或 SMU 自己的入学考试')) + ` · <a href="test.html">${L('practise for it', '练习')}</a>`),
    row(L('Admission chance', '录取把握'), `${ch ? `<span class="tag ${ch[0]}">${esc(L(ch[1], ch[2]))}</span> ` : ''}${esc(needText(x) || L('enter your grades above', '在上面填成绩后显示'))}`), row(L('Graduates', '毕业生'), pr.emp == null ? '' : esc(L(`Class of 2025: ${pr.emp}% employed, ${pr.sg_share}% of them in Singapore`, `2025 届：就业率 ${pr.emp}%，其中 ${pr.sg_share}% 在新加坡工作`)))].join('')}</dl>
    <p class="small">${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${L('Programme page', '项目官网')}</a> · ` : ''}<a href="${TRK.TRACK_FACTS.report}" target="_blank" rel="noopener">${L('Employment report', '就业报告')}</a></p>`;
}

// ---------- render: money ----------
function renderMoney() {
  const {p, M, plan, progs} = R;
  if (!plan) { $('money-lead').textContent = ''; $('moneytiles').innerHTML = ''; $('whatif').innerHTML = ''; $('fundchart').innerHTML = ''; $('timeline').innerHTML = ''; return; }
  $('money-h').textContent = L('Money: when is it enough?', '钱：什么时候够');
  const c = p.cur;
  if (!M.rt.sgd || (p.incCur !== p.cur && !M.rt.inc)) { $('money-lead').textContent = L('Enter the exchange rates above to work out the money.', '先在上面"你的情况"里填汇率，才能算钱。'); $('moneytiles').innerHTML = ''; $('whatif').innerHTML = ''; $('fundchart').innerHTML = ''; $('timeline').innerHTML = ''; return; }
  const gap = plan.need != null ? plan.need - M.fundsAt(plan.planIntake) : null;
  $('money-lead').textContent = plan.need == null ? L('This programme does not publish its tuition. Enter it above to plan with it.', '这个项目官网没写学费，在上面填一个数字就能算。')
    : L(`You save about ${money$(M.save, c)} a month (pay ${money$(p.inc, p.incCur)} minus spending ${money$(p.spend, p.incCur)}) and start from ${money$(M.base, c)}. Tuition S$${fmt(plan.fee)} plus ${plan.months} months of living costs comes to about ${money$(plan.need, c)} with a 10% buffer. ${gap > 0 ? `On plan (${ym(plan.planIntake)}) you are short by ${money$(gap, c)}.` : 'On plan the money is enough.'}`,
      `每月能存约 ${money$(M.save, c)}（收入 ${money$(p.inc, p.incCur)} 减开销 ${money$(p.spend, p.incCur)}），起步资金 ${money$(M.base, c)}。学费 S$${fmt(plan.fee)} 加 ${plan.months} 个月生活费，总共约 ${money$(plan.need, c)}（含 10% 预留）。${gap > 0 ? `按计划 ${ym(plan.planIntake)}入学还差 ${money$(gap, c)}。` : '按计划入学钱够。'}`);
  const moreYears = plan.earliest && plan.planIntake ? Math.max(0, mBetween(plan.planIntake, plan.earliest)) : null;
  $('moneytiles').innerHTML = plan.need == null ? '' : [
    tile(money$(M.fundsAt(plan.planIntake), c), [L(`Savings by ${ym(plan.planIntake)}`, `${ym(plan.planIntake)}时的存款`), L(`${fmt(M.worked(plan.planIntake))} months of work`, `工作 ${fmt(M.worked(plan.planIntake))} 个月`)], gap > 0 ? 'warn' : 'ok'),
    tile(money$(plan.need, c), [L('Total needed', '总共要'), `S$${fmt(plan.sgd)} × ${(M.rt.sgd || 0).toFixed(3)} × 1.1`]),
    tile(plan.earliest ? ym(plan.earliest) : '—', [L('Earliest start you can afford', '钱够的最早入学'), moreYears ? L(`about ${Math.ceil(moreYears / 12)} more year(s) of work`, `要比计划多工作约 ${Math.ceil(moreYears / 12)} 年`) : L('no extra work needed', '不用延长')], moreYears ? 'warn' : 'ok'),
  ].join('');
  // what if
  if (plan.need != null) {
    const bump = Math.max(1000, Math.round(plan.need * 0.1 / 1000) * 1000);
    const ifs = [[L(`Family adds ${money$(bump, c)}`, `家里多支持 ${money$(bump, c)}`), {fam: (p.fam || 0) + bump}], [L('Pay 15% higher', '收入多 15%'), {inc: Math.round((p.inc || 0) * 1.15)}], [L('Spend 15% less', '开销少 15%'), {spend: Math.round((p.spend || 0) * 0.85)}]];
    ifs.push([L('All three', '三项都做到'), Object.assign({}, ...ifs.map((x) => x[1]))]);
    $('whatif').innerHTML = ifs.map(([label, patch]) => {
      const q = {...p, ...patch};
      const e = evalProg(plan.prog, q, money(q), R.ctx).earliest;
      const diff = plan.earliest && e ? mBetween(e, plan.earliest) : null;
      return `<div><b>${esc(label)}</b><br>${L('Earliest start: ', '钱够的最早入学：')}${e ? esc(ym(e)) : L('not within 15 years', '15 年内不够')}${diff > 0 ? L(` (${diff} months earlier)`, `（提前 ${diff} 个月）`) : diff === 0 ? L(' (no change)', '（不变）') : ''}</div>`;
    }).join('');
  } else $('whatif').innerHTML = '';
  // chart
  const svg = $('fundchart');
  svg.setAttribute('aria-label', L('Savings over time against the money needed', '存款随时间增长和读研所需资金'));
  const draw = () => {
    if (plan.need == null) { svg.innerHTML = ''; return; }
    const W = Math.max(300, svg.clientWidth || 600), H = 240, Lp = 70, Rr = 16, Tp = 16, Bp = 30;
    const start = THIS_MONTH, end = addM(plan.earliest || plan.planIntake || addM(THIS_MONTH, 36), 6);
    const n = Math.max(1, mBetween(start, end));
    const pts = []; let maxV = plan.need;
    for (let i = 0; i <= n; i++) { const v = M.fundsAt(addM(start, i)); pts.push([i, v]); maxV = Math.max(maxV, v); }
    const x = (i) => Lp + i / n * (W - Lp - Rr), y = (v) => Tp + (1 - Math.max(0, v) / maxV) * (H - Tp - Bp);
    const years = []; for (let i = 0; i <= n; i++) { const d = addM(start, i); if (d.getMonth() === 0) years.push([i, d.getFullYear()]); }
    const ip = plan.planIntake ? mBetween(start, plan.planIntake) : -1, ie = plan.earliest ? mBetween(start, plan.earliest) : null;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<line x1="${Lp}" x2="${W - Rr}" y1="${y(plan.need)}" y2="${y(plan.need)}" stroke="var(--claret)" stroke-dasharray="5 4"/>
      <text x="${Lp + 4}" y="${y(plan.need) - 6}" style="fill:var(--claret)">${esc(L('Needed ', '需要 ') + money$(plan.need, c))}</text>
      <polyline points="${pts.map(([i, v]) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--teal)" stroke-width="3"/>
      ${years.map(([i, yr]) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${yr}</text>`).join('')}
      <text x="${Lp - 6}" y="${y(maxV) + 4}" text-anchor="end">${esc(symCur(c) + fmt(maxV / 1000) + 'k')}</text><text x="${Lp - 6}" y="${y(0) + 4}" text-anchor="end">0</text>
      ${ip >= 0 && ip <= n ? `<line x1="${x(ip)}" x2="${x(ip)}" y1="${Tp}" y2="${H - Bp}" stroke="var(--mute)" stroke-dasharray="2 3"/><text x="${x(ip) + 4}" y="${Tp + 10}">${L('Plan', '计划入学')}</text>` : ''}
      ${ie != null && ie !== ip && ie <= n ? `<line x1="${x(ie)}" x2="${x(ie)}" y1="${Tp}" y2="${H - Bp}" stroke="var(--teal)" stroke-dasharray="2 3"/><text x="${x(ie) + 4}" y="${Tp + 24}" style="fill:var(--teal)">${L('Enough', '钱够')}</text>` : ''}`;
  };
  draw();
  if (!svg._ro && typeof ResizeObserver !== 'undefined') { svg._ro = new ResizeObserver(() => R && svg._draw && svg._draw()); svg._ro.observe(svg); }
  svg._draw = draw;
  // timeline
  const intake = plan.earliest || plan.planIntake;
  const steps = [[M.start, L(`Start work; save about ${money$(M.save, c)} a month`, `开始工作，每月存约 ${money$(M.save, c)}`), false]];
  const learn = (R.gaps || []).slice(0, 3).map((g) => g.name);
  if (learn.length) steps.push([addM(M.start, 2), L(`Learn alongside work: ${learn.join(', ')}`, `工作之余补技能：${learn.join('、')}`), false]);
  if (intake) {
    const tests = [];
    if (plan.prog.ielts && !p.engmed && (p.ielts || 0) < plan.prog.ielts) tests.push(L(`IELTS ${plan.prog.ielts}`, `雅思 ${plan.prog.ielts}`));
    if (plan.prog.test === 'req' || plan.prog.test === 'own') tests.push(plan.prog.test === 'own' && p.ownTest && !p.gmat ? L('the school\'s admission test', '学校入学测试') : (plan.prog.test_note || 'GMAT/GRE'));
    if (tests.length) steps.push([addM(intake, -14), L(`Prepare for ${tests.join(' and ')}`, `准备${tests.join('和')}`), true]);
    const aw = plan.prog.applyWin && plan.prog.applyWin.ps.find((q) => q.intake === intake.getMonth() + 1);
    if (aw) {
      const yr = (m) => intake.getFullYear() - (m >= aw.intake ? 1 : 0), od = new Date(yr(aw.o[0]), aw.o[0] - 1, aw.o[1]), cd = new Date(yr(aw.c[0]), aw.c[0] - 1, aw.c[1]);
      steps.push([new Date(od.getFullYear(), od.getMonth(), 1), L(`Applications open ${dmy(od)} and close ${dmy(cd)} (official page, checked ${plan.prog.applyWin.seen}); apply early`, `${dmy(od)} 开放申请，${dmy(cd)} 截止（官网 ${plan.prog.applyWin.seen} 核对）；尽早递交`), false]);
    } else {
      const win = plan.prog.apply ? (/\d{1,2}\/\d{1,2}\/\d{4}/.test(plan.prog.apply) ? L(` (current cycle: ${plan.prog.apply})`, `（本轮：${plan.prog.apply}）`) : L(` (${plan.prog.apply})`, `（${applyText(plan.prog.apply)}）`)) : '';
      steps.push([addM(intake, -11), L(`Applications open around now${win}; check the programme page`, `这时前后开放申请${win}，以官网为准`), false]);
    }
    if (M.wEnd < intake) steps.push([M.wEnd, L(`Planned end of work${plan.earliest && plan.planIntake && plan.earliest > plan.planIntake ? ': money not enough yet, consider working longer' : ''}`, `按计划结束工作${plan.earliest && plan.planIntake && plan.earliest > plan.planIntake ? '：钱还不够，考虑多做一段时间' : ''}`), !!(plan.earliest && plan.planIntake && plan.earliest > plan.planIntake)]);
    steps.push([intake, L(`Start MITB`, `MITB 开学`), false]);
  }
  steps.sort((a, b) => a[0] - b[0]);
  $('timeline').innerHTML = steps.map(([d, tx, hot]) => `<li class="${hot ? 'hot' : ''}"><time>${esc(ym(d))}</time>${esc(tx)}</li>`).join('');
  R.steps = steps;
}

// ---------- notes ----------
// what the daily learning step did today, with its own check
function learnNote() {
  const c = LEARN && LEARN.checks, tracks = TRK.MITB_TRACKS, sum = (s) => tracks.reduce((n, t0) => n + ((c[t0.k] || {})[s] || {add: 0}).add, 0), rs = c ? tracks.flatMap((t0) => ['m', 'c'].map((s) => ((c[t0.k] || {})[s] || {}).right)).filter((x) => x != null) : [];
  const today = !c || !rs.length ? '' : L(` Today (${LEARN.date}) ${Math.min(...rs)}–${Math.max(...rs)}% of the ads it pointed at in the check were known jobs of that track, and it added ${fmt(sum('m'))} portal ads and ${fmt(sum('c'))} company-site jobs whose titles don't show the track.`, `今天（${LEARN.date}）自测，它指出来的广告里有 ${Math.min(...rs)}–${Math.max(...rs)}% 是已知的那个方向；另外认出了 ${fmt(sum('m'))} 个市场广告和 ${fmt(sum('c'))} 个官网职位，名称上看不出方向。`);
  return L(`What the page learns by itself (plain code on GitHub, no AI service and no cost): (1) every day it trains small statistical models from scratch on all the day's adverts: titles are hidden, and from the skills asked for they learn what each MITB track's jobs look like, then find such jobs under titles that don't show it. The models are tested on adverts they have never seen, and one that is right less than 70% of the time is not used that day.${today} (2) It writes down each track's figures every day and shows how they move. (3) It learns from the jobs you mark "Suits me" or "Not for me" and the ones you open, and re-sorts the list and the suggested tracks; this stays in your browser. (4) Before each update goes online a program opens the site in a real browser as seven made-up people and clicks every direction; if a page doesn't open, a click changes nothing or a figure is missing, the update is held back and the previous version stays. It does not invent new functions by itself.`,
    `网站自己会学的（都是 GitHub 上的普通代码，不用 AI 服务，不花钱）：①每天用当天全部广告从头训练一组小模型：先把职位名称藏起来，只看广告要什么技能，学会每个 MITB 方向的职位长什么样，再去找名称上看不出来、但要的技能一样的职位。模型先拿没见过的广告考试，对的不到 70%，当天就不用。${today}②每天记录每个方向的数字，显示涨跌。③你标"合适""不合适"、点开过哪些职位，它会学你的口味，重排清单和推荐的方向；这部分只存在你的浏览器里。④每次更新上线前先自己检查：程序用真的浏览器打开网页，假扮七个不同的人，把每个方向都点一遍；打不开、点了没变化、数字缺了，就不上线，继续用上一版。新的功能它不会自己发明，要改代码。`);
}
function renderNotes() {
  const gone = J && J.salesGone ? J.salesGone.size : 0;
  const a = (u, tx) => `<a href="${u}" target="_blank" rel="noopener">${tx}</a>`;
  const items = ZH() ? [
    `职位：MyCareersFuture（新加坡政府招聘网）。GitHub Actions 每天完整扫描一次；网站主人点"刷新数据"会马上抓一次新职位，抓取所有 Fresh/entry level、Junior Executive、Executive、Professional 级别、月薪上限至少 3,600 新元、经验要求不超过 3 年的全职/长期/合同职位；去掉实习、兼职和佣金制代理岗位。技能来自雇主勾选的标签，语言、证书、"只招公民/PR"、是否接受 LTVP、是否办签证从职位描述按关键词识别。`,
    `去掉的销售岗位：卖理财、投资、保险产品的岗位（包括银行的理财经理、个人银行客户经理和财务顾问公司的各种"顾问"），房贷和房产销售，以及靠佣金、"活动推广/路演"批量招人的直销岗位。按职位名称、职位描述（比如"做自己的老板""佣金制""客户资源提供"、理财顾问执照考试 RES5/M9）和公司判断：一家公司有 4 个以上广告，其中 40% 以上是这类岗位，或 60% 以上是这类岗位加上"入门级、包培训、不要经验"的销售/市场广告，或（8 个以上广告时）75% 以上是销售/市场、90% 以上不要经验，就当作直销公司，它的其他广告也一起去掉（招聘中介只去掉它的销售类广告）。现在去掉 ${fmt(gone)} 个。银行的企业/商业客户经理、私人银行、保险公司的运营、理赔、核保，以及普通的 B2B 销售岗位都保留。`,
    `为什么政府网站 MyCareersFuture 只用来看行情：在那里点"申请"要用 Singpass，只有公民和 PR 能申请，那里的广告多数最后也招了本地人（金融业八成以上员工是本地人，${a('https://www.mas.gov.sg/news/parliamentary-replies/2025/oral-reply-to-parliamentary-question-on-talent-shortage-in-the-financial-sector', '金管局 2025 年 3 月')}）。但它对外国人仍有参考价值：公司要给外国人办 EP 或 S Pass，必须先在那里登满 14 天广告，招新加坡大学的外国毕业生也一样（${a('https://www.mom.gov.sg/passes-and-permits/employment-pass/consider-all-candidates-fairly', 'MOM 公平考量框架')}；10 人以下公司、月薪 22,500 新元以上等可豁免）。所以各方向职位多不多、工资多少、哪些公司在招，看它最全；投简历要去别处。你选了公民/PR 身份的话，它就是主要的职位清单。`,
    `公司官网的职位：每天自动读一次各公司公开的招聘接口（Greenhouse、Lever、Ashby、SmartRecruiters、Workable），连广告正文一起读，认出要求几年经验、是不是只招公民/PR、写没写不办准证或可以办准证、要不要会中文等。写明只招本地人或不办准证的，对需要准证的人不显示。没写清楚的认不出来，投之前自己再看一眼广告。DBS、渣打、汇丰、TikTok、Shopee、四大这些公司没有公开接口，所以给的是它们官网的搜索链接。`,
    `LinkedIn、JobStreet、Indeed、Glassdoor：没有公开的职位数据接口，条款禁止程序复制它们的广告，也会拦截，所以不抓它们的内容，直接替你打开搜索结果。它们和政府网站的职位不完全一样：2026 年 12 月 26 日在 JobStreet 上抽查 120 个数据、风控、商业分析、AI、网络安全职位，约四成多在政府网站上有同一条广告。每个雇主下面有 Glassdoor、JobStreet、Indeed 的公司评价链接。`,
    `MITB 五个方向：按职位名称把职位分到数据、金融科技、数字化转型、人工智能、网络安全，一个职位可以同时属于两个方向（比如数据科学家）。推荐顺序先看留新机会：今天你真能拿到的职位多一倍，加一分半（用最近一周的平均，免得某一天的波动把顺序翻过来），编程差一级，机会只按不到一半算；再看你的本科专业、现在的工作、你选的目标、你在清单上标的"合适／不合适"，最后是 SMU 官方的就业率和年薪。各方向的核心课、就业率和起薪来自 SMU 官网和就业报告。`,
    learnNote(),
    `"稳投"＝经验要求不超过你的相关经验、学历要求你满足、月薪区间中点不低于你那时年龄的 S Pass 门槛（LTVP 和公民/PR 不看工资）、对你开放（不是只招公民/PR、不是政府部门或法定机构、也不是中介替政府部门招的、没写不担保签证；LTVP 身份：政府部门不算，写"只招公民/PR"、没提 LTVP 的最多算"可以试"；公民/PR 都能投）；只属于工程、建筑、医疗、法律、科研这类行业的职位，要本科是对口专业才算；要专门学历或执照的岗位（按职位名称认），只算给有对应背景的人：程序员、工程师、运维、网络安全、技术支持、测试、数据科学这类技术岗，要理工科或计算机本科，或读计算机、数据科学、人工智能、网络安全、分析、信息系统、工程这类技术硕士；其中专门写软件的（软件工程师、前后端、手机开发、DevOps）要理工科或计算机本科，或读会系统教编程的硕士（计算机、软件、AI、网络安全这类），MITB、商业分析、数据科学、信息系统不算；量化研究、量化交易、量化建模这类要理工科或计算机本科，或读量化金融、金融工程、数学、统计、计算机、AI 这类硕士；实验室、质检、技术员要理科、工科、医科本科或理工科硕士；护士、药剂师、治疗师、医生这类要医科本科；幼儿园老师要教育/幼教背景；社工要社工专业或社工硕士；心理咨询师、心理学家要心理学本科或心理、咨询类硕士；律师要法律学位。商业分析、数据分析、项目、产品、销售、行政、补习老师这类不限背景；"可以试"＝经验差 1 年以内，或要求一门你没填的语言；这些都按关键词识别，点开职位确认。`,
    `"真实机会"：一个方向的职位里，你毕业后真能投、真能办下工作许可的。一步一步筛：①对你开放：需要准证的，去掉只招公民/PR 的（包括"公民/PR/LTVP"这种名单）、政府部门和法定机构的（基本只招公民/PR；A*STAR、公立医院、大学和理工学院不算在内）、写明不担保签证的；LTVP 只去掉政府机构的，写"只招公民/PR"、没提 LTVP 的算半个；公民/PR 一条都不去掉；②工资够办准证：六所公立大学的硕士按 S$4,000 能办 EP 算，只够 S Pass 的算半个（S Pass 占公司的外籍名额、要交外劳税，很多公司不愿意）；LTVP 和公民/PR 不看工资；③读完后学历、本科背景、经验要求都够得着（要专门学历或执照的岗位只算给有对应背景的人：技术岗要理工科/计算机本科或技术类硕士，本科不对口、只靠硕士够得上的算半个；护士、幼儿园老师、社工、心理咨询师、律师这类要对应专业）；④再打折：写"公民/PR 优先"的，需要准证的算半个、LTVP 算 3/4 个（写了接受 LTVP 的不打折）；要求你不会的语言的算半个；投的人越多分量越低（按每月大约多少人投算，30 人的算半个；人数是 MyCareersFuture 上投的，别的渠道投的看不到）。这是按今天的招聘广告估的，不是被录用的概率。`,
    `LTVP/LTVP+（配偶是新加坡公民或 PR）：雇主帮你申请 LOC（同意书）就能上班，一般一周左右批，不用 EP 或 S Pass，没有工资门槛，雇主不占外籍名额、不交外劳税；申请或续签 LTVP 时可以一起申请 PLOC（预先批准的 LOC），有了它找到工作直接上班、换工作也不用再申请（记者、编辑等少数职业除外）。选了这个身份：政府机构的职位算不能投；写"只招公民/PR"、没提 LTVP 的算半个（凭 LOC 不占名额、不交外劳税，有的公司会收；也有公司因为拿本地员工补贴、或招聘系统只能选公民/PR 而不收），在职位清单里最多算"可以试"；写"公民/PR 优先"的算 3/4 个；写了接受 LTVP 的不打折。留学生毕业后那一年找工作用的 LTVP 是另一种，不能用来工作。${a('https://www.mom.gov.sg/passes-and-permits/work-passes-for-holders-of-long-term-visit-passes-issued-by-ica', 'MOM：LTVP 持有人工作')}`,
    `EP：按在新加坡工作过的人的经验，六所公立大学毕业一年内找到月薪 S$4,000 以上的工作一般能办 EP，网站默认这样算；其他情况按 MOM 门槛算。MOM 官网写的 EP 最低月薪是 2027 年 1 月起 S$6,000（金融业 S$6,600），按年龄递增。${a('https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility', 'MOM EP')}`,
    `签证门槛：2027 年 1 月起新申请的 S Pass 和 EP 最低月薪，23 岁以下为起点，之后按年龄递增；金融业更高。职位分类是"银行与金融"或"保险"、或雇主名字像金融机构的按金融业算，这是近似。${a('https://www.mom.gov.sg/passes-and-permits/s-pass/eligibility', 'MOM S Pass')}、${a('https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility', 'MOM EP 和 COMPASS')}`,
    `COMPASS 学历分：MOM 2026 年 11 月发布、2027 年 1 月 1 日起适用的 20 分名单（A 组所有专业、B 组指定专业），其他认可学位 10 分。页面按你输入的校名匹配，分校、其他写法可能匹配不上，可以手动改。${a(S.toptier.src, 'MOM 20 分名单')}`,
    `毕业后找工作：ICA 批准的高等院校（NUS、NTU、SMU、SUTD、SIT、SUSS、五所理工学院等）毕业生可申请最长一年的 LTVP，不能用它工作。${a('https://www.ica.gov.sg/visitor/studentpass/ihl', 'ICA 院校名单')}`,
    `资金：存款＝现有存款＋家里支持－一次性费用＋（月收入－月开销）× 汇率 × 工作月数，假设一直工作到入学前一个月；所需资金＝学费＋（生活费－兼职收入）× 月数，换算成你的货币后再加 10% 预留。奖学金、贷款和汇率变化没有算进来。汇率每天从 open.er-api.com 更新，可以自己改。`,
    `你填的内容只存在你自己的浏览器里，不会上传。"复制带我信息的链接"会把你的情况编码进链接，方便在别的设备打开。`,
  ] : [
    `Jobs: MyCareersFuture, the Singapore government job portal. A GitHub Actions job re-reads everything once a day, and the site owner's Refresh button fetches new postings on demand and keeps every full-time, permanent or contract posting at Fresh/entry, Junior Executive, Executive or Professional level that pays up to at least S$3,600 a month and asks for at most 3 years' experience; internships, part-time and commission-based agent roles are dropped. Skills are the employer's own tags; languages, certificates, "Singaporeans/PR only", LTVP holders welcome and sponsorship are read from the description by keywords.`,
    `Sales jobs left out: jobs selling wealth, investment or insurance products (including banks' wealth managers and personal bankers and the many "advisers" of financial advisory firms), mortgage and property sales, and direct-sales recruitment that pays by commission or hires in bulk for "events marketing" and roadshows. They are found by title, by the description (e.g. "be your own boss", "commission-based", "leads provided", the RES5 and M9 adviser exams) and by employer: an employer with 4 or more ads counts as a direct-sales outfit when 40% or more of them are such jobs, 60% or more are such jobs or entry-level "training provided, no experience" sales and marketing ads, or (with 8 or more ads) 75% or more are sales or marketing ads and 90% or more ask for no experience; its other ads go too (only the sales-type ads of a recruitment agency). ${fmt(gone)} ads are left out now. Corporate and commercial relationship managers, private banking, insurance operations, claims and underwriting, and ordinary B2B sales jobs stay.`,
    `Why the government portal MyCareersFuture is used only for market figures: applying there needs Singpass and is open only to citizens and PRs, and most of its ads end up with local hires (over 80% of the financial sector's staff are local, ${a('https://www.mas.gov.sg/news/parliamentary-replies/2025/oral-reply-to-parliamentary-question-on-talent-shortage-in-the-financial-sector', 'MAS, March 2025')}). It still tells a foreigner a lot: an employer must advertise a job there for 14 days before applying for an EP or S Pass, also for foreign graduates of Singapore universities (${a('https://www.mom.gov.sg/passes-and-permits/employment-pass/consider-all-candidates-fairly', 'MOM Fair Consideration Framework')}; firms with fewer than 10 employees and pay of S$22,500 a month or more are exempt). So it is the fullest picture of how many such jobs there are, what they pay and who is hiring, while applications go elsewhere. If you choose citizen or PR, it becomes the main job list.`,
    `Jobs on company sites: read once a day from the job feeds employers publish (Greenhouse, Lever, Ashby, SmartRecruiters, Workable), including each advert's text: years of experience asked for, citizens/PRs only, no visa sponsorship or sponsorship offered, languages. Ads that say citizens/PRs only or no visa are hidden from people who need a pass. Unclear wording can be missed, so read the advert before applying. DBS, Standard Chartered, HSBC, TikTok, Shopee, the Big Four and others publish no feed, so the page links to the search on their own sites.`,
    `LinkedIn, JobStreet, Indeed and Glassdoor: they have no public job feed, their terms forbid programs from copying their ads and they block them, so the page opens their live results instead. Their jobs are not all on the government portal: of 120 data, risk, business analysis, AI and cybersecurity jobs checked on JobStreet on 26 December 2026, a little over four in ten had the same ad there. Each employer links to its reviews on Glassdoor, JobStreet and Indeed.`,
    `MITB's five tracks: jobs are sorted by title into data science, fintech, digital transformation, AI and cybersecurity; a job can belong to two (a data scientist, for example). The suggested order starts from the chance of staying in Singapore: twice as many openings you could really get today are worth a point and a half (averaged over the last week, so one odd day does not turn it around), and each missing level of programming leaves less than half of them; then come your bachelor's field, your work, the goals you picked, the jobs you marked and, as a smaller part, SMU's employment rate and pay. Core courses, employment rates and pay come from SMU's programme page and employment report.`,
    learnNote(),
    `"Strong match" = the experience asked for is within your related experience, you meet the education level, the pay midpoint is at least your S Pass minimum at that age (no minimum with an LTVP or as a citizen/PR), and the ad is open to you (not citizens/PRs only, not a ministry or statutory board, no "no visa sponsorship"; with an LTVP, public bodies are not, and ads for citizens/PRs only that don't mention LTVP are "worth a try" at best; citizens and PRs can apply to all); jobs only in engineering, construction, healthcare, legal or laboratory industries count only if your bachelor's is in a matching field; jobs that need a particular degree or licence (read from the title) count only for people with it: technical jobs (programmers, engineers, IT operations, security, support, testing, data science) need a computing, engineering, maths or science bachelor's or a technical master's (computing, data science, AI, cyber security, analytics, information systems, engineering); those that are writing software for a living (software, back-end, front-end and mobile developers, DevOps) need such a bachelor's or a master's that trains programmers (computing, software, AI, cyber security), not MITB, business analytics, data science or information systems; quantitative research, trading and modelling jobs need such a bachelor's or a master's in quantitative finance, financial engineering, mathematics, statistics, computing or AI; lab, quality and technician jobs a science, engineering or health bachelor's or a science or engineering master's; nurses, pharmacists, therapists and doctors a health degree; preschool teachers an education or early-childhood background; social workers a social work degree or master's; counsellors and psychologists a psychology bachelor's or a psychology or counselling master's; lawyers a law degree. Business analyst, data analyst, project, product, sales, admin and tuition jobs are open to any background. "Worth a try" = up to one year short of experience, or the ad asks for a language you didn't list. These are found by keywords; open the ad to check.`,
    `"Realistic openings": the jobs in a track that a graduate in your situation could really take and get permission to work for. Step by step: (1) open to you: for a work-pass seeker, leaving out ads for citizens/PRs only (including lists like "citizens, PRs and LTVP holders"), government ministries and statutory boards (they hire citizens and PRs; A*STAR, public hospitals, universities and polytechnics are not left out) and ads that say they won't sponsor a pass; with an LTVP only public bodies are left out and ads for citizens/PRs only that don't mention LTVP count half; citizens and PRs keep every ad; (2) pay enough for your pass: S$4,000 for an EP after a master's at one of the six public universities, with S Pass-only pay counted as half (it uses the employer's foreign-worker quota and levy, so many won't); no minimum with an LTVP or as a citizen/PR; (3) within reach after the master's: education, bachelor's background and experience (a technical job that only the master's opens, with a bachelor's in another field, counts half) (jobs that need a particular degree or licence count only for people with it: technical jobs need a computing, engineering, maths or science bachelor's or a technical master's; nurses, preschool teachers, social workers, counsellors and lawyers their own field); (4) weighted: ads that prefer citizens/PRs count half for a work-pass seeker and three quarters with an LTVP (fully if they take LTVP holders), ads in a language you don't have count half, and ads many people apply to count less (about 30 applicants a month counts half; MyCareersFuture only shows applications made through it). It is an estimate from today's ads, not a probability of being hired.`,
    `LTVP/LTVP+ married to a Singapore citizen or PR: you can work once the employer gets a Letter of Consent (LOC), usually within a week: no EP or S Pass, no salary minimum, and no foreign-worker quota or levy for the employer. When applying for or renewing the LTVP you can also ask for a Pre-approved LOC, which lets you start or change jobs without a new application (a few occupations such as journalist or editor still need an LOC). With this status public bodies count as closed; ads for citizens/PRs only that don't mention LTVP count half (an LOC uses no quota or levy, so some of those employers take LTVP holders, while others need locals for hiring grants or can only pick citizen/PR in their system) and are "worth a try" at best in the job lists; ads that prefer citizens/PRs count three quarters; ads that take LTVP holders count fully. The one-year LTVP graduates can get to look for work is a different pass and does not allow work. ${a('https://www.mom.gov.sg/passes-and-permits/work-passes-for-holders-of-long-term-visit-passes-issued-by-ica', 'MOM: working on an LTVP')}`,
    `EP: by default the site follows the experience of people who have worked in Singapore: a graduate of one of the six public universities who finds a job paying S$4,000 or more within a year of graduating usually gets an EP. Other cases use MOM's minimum. MOM's published EP minimum is S$6,000 from 1 January 2027 (S$6,600 in financial services), rising with age. ${a('https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility', 'MOM EP')}`,
    `Pass salaries: the S Pass and EP minimums for new applications from 1 January 2027, flat to age 23 and rising with age; financial services is higher. A job counts as financial services when its category is Banking and Finance or Insurance, or the employer looks like a financial firm, which is an approximation. ${a('https://www.mom.gov.sg/passes-and-permits/s-pass/eligibility', 'MOM S Pass')}, ${a('https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility', 'MOM EP and COMPASS')}`,
    `COMPASS degree points: MOM's list of institutions awarded 20 points (released November 2026, for applications from 1 January 2027): Group A for all faculties, Group B for listed faculties only. Other recognised degrees score 10. The page matches the school name you type; branch campuses and other spellings may not match, so you can override it. ${a(S.toptier.src, 'MOM 20-point list')}`,
    `Staying after graduation: graduates of ICA-approved institutes of higher learning (NUS, NTU, SMU, SUTD, SIT, SUSS, the five polytechnics and a few others) can apply for a Long-Term Visit Pass of up to a year to look for work; it does not allow work. ${a('https://www.ica.gov.sg/visitor/studentpass/ihl', 'ICA list')}`,
    `Money: funds = savings + family support − one-off costs + (pay − spending) × exchange rate × months worked, assuming you work until the month before the intake; cost = tuition + (living cost − part-time income) × months, converted to your currency, plus a 10% buffer. Scholarships, loans and exchange-rate moves are not included. Rates update daily from open.er-api.com and you can change them.`,
    `What you type stays in your browser and is never uploaded. "Copy a link with my answers" puts your situation into a link so you can open it on another device.`,
  ];
  const dl = (J && J.dedupeLim) || {rep: 3, age: 120}, dg = J && J.dupGone ? J.dupGone.size : 0, gg = J && J.ghostGone ? J.ghostGone.size : 0;
  items.splice(2, 0, ZH()
    ? `去掉的重复广告和长期反复挂的广告（每天自动重算，规则见 lib/dedupe.mjs）：同一段职位描述配同一个职位名称（复制贴、或同一中介替几家客户贴）只算一个；同一家公司同一个职位、工资区间重叠的（重复刊登、或几家中介贴同一个职位）只算一个；同一个发布账号用同一段描述换不同职位名称贴 3 条以上的只留一条。每组保留最新的一条。职位名称括号里的内容会保留（常常是具体方向，比如不同实验室的研究员是不同的职位）。"长期反复挂"＝重新刊登次数超过 95% 的广告、而且至少 ${dl.rep} 次，或者第一次刊登已经超过 95% 的广告、至少 ${dl.age} 天、又重新刊登过 2 次以上：这类多半是常年挂着收简历的广告，不一定真有空缺。这两个门槛每天按当天的数据重新算。现在去掉了 ${fmt(dg)} 个重复广告、${fmt(gg)} 个长期反复挂的广告。`
    : `Duplicates and long-reposted ads left out (worked out again every day; rules in lib/dedupe.mjs): the same ad text under the same job title (copies, or one agency posting it for several clients) counts once; the same job title at the same employer with overlapping pay (reposts, or several agencies with one role) counts once; three or more ads from one posting account with one text under different titles keep only one. The newest ad of each group stays. Words in brackets in a title are kept (they often name the specialisation, e.g. research fellow posts in different labs are different jobs). "Long-reposted" = reposted more often than 95% of ads and at least ${dl.rep} times, or first posted longer ago than 95% of ads and at least ${dl.age} days ago, and reposted at least twice: these are mostly always-open ads that collect CVs and may not be a real vacancy. Both limits are worked out from each day's data. ${fmt(dg)} duplicates and ${fmt(gg)} long-reposted ads are left out now.`);
  $('notes').innerHTML = items.map((x) => `<li>${x}</li>`).join('');
}

// ---------- status, labels ----------
const hm = (s) => { const d = new Date(s); return isNaN(d) ? '' : ZH() ? `${d.getMonth() + 1} 月 ${d.getDate()} 日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : `${d.getDate()} ${MON[d.getMonth()]} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function setStatus(extra) {
  const gone = J && J.salesGone ? J.salesGone.size : 0, dg = J && J.dupGone ? J.dupGone.size : 0, gg = J && J.ghostGone ? J.ghostGone.size : 0;
  const outEn = [gone ? `${fmt(gone)} sales ads` : '', dg ? `${fmt(dg)} duplicates` : '', gg ? `${fmt(gg)} long-reposted ads` : ''].filter(Boolean).join(', ');
  const outZh = [gone ? `${fmt(gone)} 个销售广告` : '', dg ? `${fmt(dg)} 个重复广告` : '', gg ? `${fmt(gg)} 个长期反复挂的广告` : ''].filter(Boolean).join('、');
  const jobs = J ? L(`Updated ${hm(J.liveAt || J.updated)}: ${fmt(J.rows.length)} jobs on the government portal${outEn ? ` (${outEn} left out)` : ''}`, `${hm(J.liveAt || J.updated)} 更新：政府网站 ${fmt(J.rows.length)} 个职位${outZh ? `（去掉 ${outZh}）` : ''}`) : L('MyCareersFuture jobs: not loaded', 'MyCareersFuture 职位：没载入');
  const oth = OTHER && OTHER.jobs ? L(`${fmt(OTHER.jobs.length)} on company sites`, `公司官网 ${fmt(OTHER.jobs.length)} 个`) : '';
  $('status').textContent = [jobs, oth, J && J.stale ? L('the latest update failed; showing the previous data', '最近一次更新失败，显示的是上一批') : '', extra].filter(Boolean).join(' · ');
}
function moneyLabels() {
  const c = P.cur, ic = P.incCur;
  $('incLbl').textContent = L(`Monthly take-home pay (${ic})`, `每月到手收入（${ic}）`);
  $('spendLbl').textContent = L(`Monthly spending (${ic})`, `每月开销（${ic}）`);
  $('savLbl').textContent = L(`Savings now (${c})`, `现有存款（${c}）`);
  $('famLbl').textContent = L(`Family support (${c})`, `家里能支持（${c}）`);
  $('oneoffLbl').textContent = L(`One-off costs, e.g. agency fee (${c})`, `一次性费用，如中介费（${c}）`);
  $('fxSgdLbl').textContent = `1 SGD = ? ${c}`;
  $('fxIncLbl').textContent = `1 ${ic} = ? ${c}`;
  $('fxIncRow').hidden = ic === c;
  if (S) {
    const rt = rates(P);
    $('fxSgd').placeholder = rt.auto1 ? rt.auto1.toFixed(4) : L('enter rate', '请填写');
    $('fxInc').placeholder = rt.auto2 ? rt.auto2.toFixed(4) : L('enter rate', '请填写');
    const src = FX && FX.source ? `${FX.source}, ${FX.asof}` : `${L('default', '默认')}, ${S.fx.asof}`;
    $('fxHint').textContent = L(`Rates from ${src}. Leave blank to use them, or type your own.`, `汇率来自 ${src}。空着就用它，也可以自己填。`);
  }
}
function applyLang() {
  document.documentElement.lang = ZH() ? 'zh-CN' : 'en';
  document.title = t('title');
  document.querySelectorAll('[data-i]').forEach((e) => { if (T[e.dataset.i]) e.textContent = t(e.dataset.i); });
  document.querySelectorAll('[data-ph]').forEach((e) => { e.placeholder = t(e.dataset.ph); });
  $('lang').textContent = ZH() ? 'English' : '中文';
  $('lang').lang = ZH() ? 'en' : 'zh';
  buildForm();
  moneyLabels();
  setStatus('');
}

// one line that says what the page goes by, while the form is folded
function formSum() { const {p} = R, y = (p.exprel || 0) + (p.expother || 0) + (p.wyears || 0); $('formsum').textContent = [p.major, p.school, L(OPTS.rtw.find((o) => o[0] === p.rtw)?.[1] || '', OPTS.rtw.find((o) => o[0] === p.rtw)?.[2] || ''), y ? L(`${y} years of work by then`, `到时工作 ${y} 年`) : '', (p.skills || []).slice(0, 4).join(ZH() ? '、' : ', ')].filter(Boolean).join(ZH() ? '，' : ', '); }
// ---------- render all ----------
function render() {
  if (!S || !J) return;
  compute();
  renderPick(); renderSummary(); renderProgs(); renderJobs(); renderSkills(); renderVisa(); renderMoney(); palRow(); renderNotes(); formSum();
}

// ---------- hand the money numbers to the owner's own companion page ----------
// The button shows only in a browser where that page has introduced itself. Its address is checked against this
// fingerprint, so the address itself is not written here. Nothing is sent without a click, and nothing is uploaded:
// the numbers go from this tab to the other one, inside the browser.
const PAL = {print: 'b41e85a6d82ed821be7c5182ea011aec998de40b8ad04a93cafcc5889c7e8522', key: 'sg-report-pal', origin: '', win: null, plan: null, timer: null, say: null, show: false};
const palKnown = async (o) => { try { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(o)); return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('') === PAL.print; } catch (e) { return false; } };
const palSay = (en, zh) => { PAL.say = [en, zh]; palRow(); };
function palRow() {
  const ok = PAL.origin && R && R.plan && R.plan.need != null && R.M.save > 0 && R.M.rt.sgd;
  $('palRow').hidden = !ok;
  if (!ok) return;
  $('palSend').textContent = L('Send to BTC Compass', '送到 BTC 罗盘');
  $('palSay').textContent = L(...(PAL.say || ['Passes on the income, spending and tuition above. It stays in this browser.', '把上面的收入、开销和学费送过去。只在这个浏览器里传，不上传。']));
  if (PAL.show) { PAL.show = false; $('s-money').open = true; $('palRow').scrollIntoView({block: 'center'}); $('palSend').focus({preventScroll: true}); }
}
function palPlan() {
  const {p, M, plan} = R, fx = (FX && FX.rates) ? FX : S.fx, cny = fx.rates.CNY / fx.rates[p.cur], mon = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  return {type: 'sg-report:plan', stamp: Date.now(), id: plan.prog.id, name: `${plan.prog.uni} ${plan.prog.code || plan.prog.name}`, fee: plan.fee, months: plan.months, by: mon(plan.planIntake),
    live: p.sgliv || 0, part: p.ptime || 0, incCur: p.incCur, inc: p.inc || 0, spend: p.spend || 0, start: mon(M.start), sav: p.sav || 0, fam: p.fam || 0, oneoff: p.oneoff || 0, funds: M.fundsAt(plan.planIntake),
    fx: {sgd: M.rt.sgd * cny, inc: M.rt.inc * cny, cur: cny, day: String(fx.asof || '').slice(0, 10), mySgd: !!p.fxSgd, myInc: p.incCur !== p.cur && !!p.fxInc}};
}
function palPost() { try { PAL.win.postMessage(PAL.plan, PAL.origin); } catch (e) { /* that tab is closed or still loading */ } }
$('palSend').addEventListener('click', () => {
  const known = PAL.win; let n = 0;
  PAL.plan = palPlan(); PAL.win = window.open(PAL.origin + '/#fee', 'btc-compass'); // reuses the tab that opened this page, if it is still there
  palSay('Sending…', '正在送…');
  if (known && known === PAL.win) palPost(); // otherwise it says hello once it has loaded
  clearInterval(PAL.timer);
  PAL.timer = setInterval(() => {
    if (++n % 3 === 0) palPost();
    if (n === 12) palSay('No answer yet. If the Compass asks you to log in, do that and press the button again.', '还没有回音。罗盘要是让你登录，登录好再按一次。');
    if (n > 60) clearInterval(PAL.timer);
  }, 1000);
});
addEventListener('message', async (e) => {
  const d = e.data;
  if (!d || typeof d !== 'object' || !/^btc-compass:/.test(d.type || '') || !(e.origin === PAL.origin || await palKnown(e.origin))) return;
  if (d.type === 'btc-compass:hello') {
    if (!PAL.origin || !PAL.plan) PAL.show = true;
    PAL.origin = e.origin; PAL.win = e.source;
    try { localStorage.setItem(PAL.key, e.origin); } catch (x) { /* private mode */ }
    if (PAL.plan) palPost(); else palRow();
  } else if (d.type === 'btc-compass:got' && PAL.plan && d.stamp === PAL.plan.stamp) {
    clearInterval(PAL.timer); PAL.plan = null;
    if (d.ok) palSay('Sent. Go back to the Compass tab to see it.', '送到了，回罗盘那一页看。'); else palSay('The Compass could not use these numbers; it says why on its page.', '罗盘没有收，原因写在它那一页上。');
  }
});
(async () => { let o = ''; try { o = localStorage.getItem(PAL.key) || ''; } catch (e) { /* private mode */ } if (o && await palKnown(o)) { PAL.origin = o; palRow(); } })();
if (window.opener) try { window.opener.postMessage({type: 'sg-report:ready'}, '*'); } catch (e) { /* closed */ }

// ---------- persistence and links ----------
let saveTimer = null;
function queueSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { try { localStorage.setItem('sg-report-profile', JSON.stringify(P)); $('saved').textContent = t('saved'); } catch (e) { $('saved').textContent = ''; } }, 400);
}
const b64u = (s) => { const bin = typeof TextEncoder !== 'undefined' ? Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join('') : unescape(encodeURIComponent(s)); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
function fromB64u(s) { const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))) : decodeURIComponent(escape(bin)); }

// ---------- data loading ----------
async function loadJson(path, fresh) {
  const r = await fetch(path + (fresh ? '?t=' + Date.now() : ''), {cache: fresh ? 'no-store' : 'default'});
  if (!r.ok) throw new Error(path + ' ' + r.status);
  return r.json();
}
function fillDatalists() {
  if (!J) return;
  const order = SKFREQ.map((n, i) => [n, i]).sort((a, b) => b[0] - a[0]).slice(0, 2500);
  $('skillList').innerHTML = [...order.map(([, i]) => J.skills[i]), ...S.certs.map((c) => c[1])].map((s) => `<option value="${esc(s)}">`).join('');
  const tc = new Map();
  for (const j of JOBS) { const k = j.t.toLowerCase().replace(/\s*[-–(|/].*$/, '').trim(); if (k.length > 3 && k.length < 40) tc.set(k, (tc.get(k) || 0) + 1); }
  $('kwList').innerHTML = [...tc].sort((a, b) => b[1] - a[1]).slice(0, 300).map(([k]) => `<option value="${esc(k)}">`).join('');
}
// ---------- Refresh: live data ----------
const utcDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - Date.UTC(2020, 0, 1)) / 864e5) : 0; };
function mergeMcf(list) {
  if (!J || !list.length) return {added: 0, changed: 0};
  const coIdx = new Map(J.cos.map((c, i) => [c, i])), skIdx = new Map(J.skills.map((s, i) => [s, i])), rowIdx = new Map(J.rows.map((r, i) => [r[0], i]));
  const id = (map, arr, s) => { let i = map.get(s); if (i == null) { i = arr.length; arr.push(s); map.set(s, i); } return i; };
  const catSeen = new Set(J.cats.map((c) => c[0]));
  let added = 0, changed = 0;
  const fresh = [];
  for (const j of list) {
    for (const [cid, cname] of j.catNames || []) if (!catSeen.has(cid)) { J.cats.push([cid, cname]); catSeen.add(cid); }
    const ci = id(coIdx, J.cos, j.co); if (j.ci && J.about) J.about[ci] = j.ci;
    const row = [j.uuid, j.title, ci, j.mn, j.mx, j.exp, j.eqa, j.flags, j.cats, j.skills.map((s) => id(skIdx, J.skills, s)), j.posted, j.expiry, j.langs.join(','), j.certs.join(','), j.apps || 0, j.fp || '', j.by || '', j.rep || 0, j.orig || 0, j.vac || 1];
    const at = rowIdx.get(j.uuid);
    if (at == null) { rowIdx.set(j.uuid, J.rows.length); J.rows.push(row); added++; fresh.push(j); } else { J.rows[at] = row; changed++; }
  }
  return {added, changed, fresh};
}
const LIVEKEY = 'sg-live-mcf';
function saveDelta(list) { try { const old = JSON.parse(localStorage.getItem(LIVEKEY) || 'null'); const m = new Map((old && old.base === J.base ? old.jobs : []).map((j) => [j.uuid, j])); for (const j of list) m.set(j.uuid, j); localStorage.setItem(LIVEKEY, JSON.stringify({base: J.base, at: new Date().toISOString(), jobs: [...m.values()].slice(-4000)})); } catch (e) { /* storage full or private mode */ } }
function applyDelta() { try { const d = JSON.parse(localStorage.getItem(LIVEKEY) || 'null'); if (!d || d.base !== J.base) { localStorage.removeItem(LIVEKEY); return 0; } const r = mergeMcf(d.jobs); J.liveAt = d.at; return r.added; } catch (e) { return 0; } }
async function liveMcf(onProgress) {
  const cutoff = utcDay(J.base);
  const got = new Map();
  let page = 0, done = false;
  while (!done && page < 36) {
    const batch = [page, page + 1, page + 2, page + 3, page + 4, page + 5];
    const res = await Promise.all(batch.map((pg) => fetch(`${CONFIG.relay}/api/live?src=mcf&page=${pg}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))))));
    for (const x of res) { for (const j of x.jobs || []) got.set(j.uuid, j); if (!x.n || (x.oldest && utcDay(x.oldest) < cutoff)) done = true; }
    page += batch.length;
    onProgress(page, got.size);
  }
  const list = [...got.values()];
  const r = mergeMcf(list);
  saveDelta(r.fresh);
  J.liveAt = new Date().toISOString();
  return r;
}
async function liveOther() {
  let data = null, az = null;
  if (CONFIG.relay) {
    try { const r = await fetch(`${CONFIG.relay}/api/live?src=boards`); if (r.ok) data = await r.json(); } catch (e) { /* fall back to reading from this page */ }
    try { const r = await fetch(`${CONFIG.relay}/api/live?src=adzuna`); if (r.ok) az = (await r.json()).jobs; } catch (e) { /* not set up */ }
  }
  let light = false;
  if (!data) { const m = await import('./lib/boards.mjs'); data = await m.fetchBoards({light: true}); light = true; }
  const prev = (OTHER && OTHER.jobs) || [];
  const before = new Set(prev.map((j) => j.id));
  // a quick refresh reads only titles and links: keep what the daily run read from each advert (years, who may apply), and
  // the whole list of an employer whose site did not answer this time
  const seen = new Map(prev.filter((j) => 'fl' in j).map((j) => [j.id, j]));
  for (const j of data.jobs) { const o = 'fl' in j ? null : seen.get(j.id); if (o) { j.x = o.x; j.fl = o.fl; j.lg = o.lg; } }
  const failed = new Set(data.sources.filter((x) => x.n < 0).map((x) => x.name));
  const keep = [...prev.filter((j) => (light && j.src === 'ash') || failed.has(j.co)), ...(az ? [] : prev.filter((j) => j.src === 'adzuna'))];
  OTHER = {updated: data.updated, sources: data.sources, adzuna: !!az || !!(OTHER && OTHER.adzuna), jobs: [...data.jobs, ...keep, ...(az || [])]};
  return {n: OTHER.jobs.length, added: OTHER.jobs.filter((j) => !before.has(j.id)).length, sites: data.sources.filter((x) => x.n > 0).length};
}
async function refreshNow() {
  const btn = $('refresh');
  btn.disabled = true; btn.textContent = t('refreshing');
  setLive(L('Fetching the newest jobs…', '正在抓最新职位…'));
  const msgs = [];
  let mcfOk = false;
  const otherP = liveOther().then((r) => ({r}), (e) => ({e}));
  if (CONFIG.relay && J) {
    try {
      const r = await liveMcf((pg, n) => setLive(L(`Reading MyCareersFuture: page ${pg}, ${fmt(n)} recent jobs…`, `正在读 MyCareersFuture：第 ${pg} 页，${fmt(n)} 个近期职位…`)));
      dropSales(); dropBig(); dropDupes(); decodeJobs(); fillDatalists();
      msgs.push(L(`MyCareersFuture: ${fmt(r.added)} new job${r.added === 1 ? '' : 's'} since ${hm(J.base)}`, `MyCareersFuture：比 ${hm(J.base)} 新增 ${fmt(r.added)} 个职位`));
      mcfOk = true;
    } catch (e) { msgs.push(L('MyCareersFuture could not be reached just now', 'MyCareersFuture 暂时连不上')); }
  }
  setLive(L('Reading employers\' career sites…', '正在读公司官网招聘页…'));
  try { const o = await otherP; if (o.e) throw o.e; const r = o.r; msgs.push(L(`company career sites: ${fmt(r.n)} jobs from ${r.sites} employers (${fmt(r.added)} new)`, `公司官网：${r.sites} 家公司共 ${fmt(r.n)} 个职位（新增 ${fmt(r.added)} 个）`)); } catch (e) { msgs.push(L('career sites could not be read just now', '公司官网暂时读不到')); }
  render(); setStatus('');
  btn.disabled = false; btn.textContent = t('refresh');
  setLive(esc(L('Updated: ', '已更新：') + msgs.join(ZH() ? '；' : '; ')) + (mcfOk || !J ? '' : ' · ' + runLink() + runHint()), mcfOk ? 'ok' : '');
}

// ---------- fetching the newest jobs on demand ----------
// A static page cannot read MyCareersFuture itself (the API only answers its own website), so new data comes from the
// GitHub Actions update. "Fetch the newest jobs now" opens that update on GitHub, where the signed-in owner presses
// "Run workflow"; this page watches GitHub's public API and reloads its data when the run has published.
const GH = 'https://api.github.com', WF = `/repos/${CONFIG.repo}/actions/workflows/refresh.yml`, WF_PAGE = `https://github.com/${CONFIG.repo}/actions/workflows/refresh.yml`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const gh = (path) => fetch(GH + path, {headers: {Accept: 'application/vnd.github+json'}, cache: 'no-store'});
function setLive(html, cls) { const e = $('live'); e.innerHTML = html; e.className = 'st live' + (cls ? ' ' + cls : ''); e.hidden = !html; }
const runLink = () => `<a href="${WF_PAGE}" target="_blank" rel="noopener" data-run>${L('Fetch the newest jobs now', '马上抓最新职位')}</a>`;
const runHint = () => L(' (opens GitHub: press "Run workflow" twice; this page updates by itself 1–2 minutes later)', '（会打开 GitHub，点两下 "Run workflow"；这个页面 1–2 分钟后自动更新）');
function idleLive() { setLive(CONFIG.relay ? '' : L(`Data from ${J ? hm(J.updated) : '—'}. Refresh reads employers' career sites live; for new MyCareersFuture jobs: `, `数据时间：${J ? hm(J.updated) : '—'}。点"刷新数据"会实时读公司官网；MyCareersFuture 的新职位：`) + runLink() + runHint()); }
let watching = 0;
function stepLabel(jobs) {
  const cur = jobs.find((j) => j.status === 'in_progress') || jobs.find((j) => j.status === 'queued');
  if (!cur) return L('starting', '启动中');
  if (/deploy/i.test(cur.name)) return L('publishing the site', '发布网站');
  const st = (cur.steps || []).find((s) => s.status === 'in_progress');
  if (st && /fetch listings/i.test(st.name)) return L('reading MyCareersFuture', '正在抓 MyCareersFuture');
  if (st && /site together|upload/i.test(st.name)) return L('packing the site', '打包网站');
  return L('getting ready', '准备中');
}
async function watchRun(run) {
  if (watching === run.id) return;
  watching = run.id;
  const btn = $('refresh');
  btn.disabled = true;
  const t0 = Date.parse(run.created_at) || Date.now();
  const before = J ? new Set(J.rows.map((r) => r[0])) : null;
  let done = null, step = L('waiting to start', '排队中');
  for (let i = 0; i < 60 && watching === run.id; i++) {
    try {
      const r = await gh(`/repos/${CONFIG.repo}/actions/runs/${run.id}`);
      if (r.ok) { const x = await r.json(); if (x.status === 'completed') { done = x; break; } }
      if (i % 2 === 0) { const jr = await gh(`/repos/${CONFIG.repo}/actions/runs/${run.id}/jobs`); if (jr.ok) step = stepLabel((await jr.json()).jobs || []); }
    } catch (e) { /* network hiccup: try again */ }
    setLive(L(`Fetching the newest jobs: ${step} · ${mmss(Date.now() - t0)} (the page updates by itself)`, `正在抓最新职位：${step} · ${mmss(Date.now() - t0)}（跑完页面自动更新）`));
    await sleep(10000);
  }
  btn.disabled = false; btn.textContent = t('refresh');
  watching = 0;
  if (!done) { setLive(L('Still running on GitHub; press Refresh again in a minute. ', 'GitHub 上还在跑，过一分钟再点刷新。') + `<a href="${esc(run.html_url)}" target="_blank" rel="noopener">GitHub</a>`); return; }
  if (done.conclusion !== 'success') { setLive(L('This update did not finish; the site keeps the previous data. ', '这次更新没跑完，网站保留上一批数据。') + `<a href="${esc(done.html_url)}" target="_blank" rel="noopener">${L('details', '详情')}</a>`, 'bad'); return; }
  const old = J && J.updated;
  for (let k = 0; k < 4; k++) { await loadLive(false); if (!old || (J && J.updated !== old)) break; await sleep(8000); }
  const now = J ? new Set(J.rows.map((r) => r[0])) : null;
  const added = before && now ? [...now].filter((u) => !before.has(u)).length : 0;
  const gone = before && now ? [...before].filter((u) => !now.has(u)).length : 0;
  setLive(L(`Updated: ${fmt(added)} new job${added === 1 ? '' : 's'} and ${fmt(gone)} closed since the last update.`, `已更新：比上一批新增 ${fmt(added)} 个职位，下架 ${fmt(gone)} 个。`), 'ok');
  setStatus('');
}
async function runningRun() {
  const r = await gh(`${WF}/runs?per_page=3`);
  if (!r.ok) return null;
  return ((await r.json()).workflow_runs || []).find((x) => x.status !== 'completed') || null;
}
async function checkRunning() { try { const run = await runningRun(); if (run) watchRun(run); else idleLive(); } catch (e) { idleLive(); } }
// after "Fetch the newest jobs now" is clicked, look for the run that the owner starts on GitHub
let waitingSince = 0;
async function waitForNewRun() {
  if (waitingSince) return;
  waitingSince = Date.now();
  setLive(L('Waiting for the update to start on GitHub (press "Run workflow" there)… ', '等你在 GitHub 上点 "Run workflow"… ') + runLink());
  for (let i = 0; i < 36 && !watching; i++) {
    await sleep(i < 6 ? 5000 : 10000);
    try {
      const r = await gh(`${WF}/runs?per_page=3`);
      if (!r.ok) continue;
      const run = ((await r.json()).workflow_runs || []).find((x) => x.status !== 'completed' || Date.parse(x.created_at) >= waitingSince - 60e3);
      if (run && (run.status !== 'completed' || Date.parse(run.created_at) >= waitingSince - 60e3)) { waitingSince = 0; return run.status === 'completed' ? (await loadLive(true), idleLive()) : watchRun(run); }
    } catch (e) { /* try again */ }
  }
  waitingSince = 0;
  if (!watching) idleLive();
}
// if the job data can't be read (for example while the site is being republished), try again a few times by itself
let loadTries = 0;
async function loadLive(manual) {
  const btn = $('refresh');
  btn.disabled = true; btn.textContent = t('refreshing');
  if (!J) $('headline').textContent = L('Loading today\'s jobs (about 2 MB)…', '正在载入今天的职位（约 2 MB）…');
  const before = J && J.updated;
  try {
    const [jobs, market, fx, other, learned, interns] = await Promise.all([loadJson('data/jobs.json', true), loadJson('data/market.json', true).catch(() => null), loadJson('data/fx.json', true).catch(() => null), loadJson('data/other.json', true).catch(() => null), loadJson('data/learn.json', true).catch(() => null), loadJson('data/interns.json', true).catch(() => null)]);
    J = jobs; INTERNS = interns && Array.isArray(interns.list) ? interns : null; MK = market; FX = fx; if (other) OTHER = other; LEARN = learned && learned.v === 2 ? learned : null;
    J.base = J.updated;
    applyDelta();
    dropSales(); dropBig(); dropDupes();
    decodeJobs(); fillDatalists(); buildForm(); moneyLabels();
    render();
    setStatus(manual ? (J.updated !== before ? L('updated to the latest data', '已更新到最新一批') : L('already the latest', '已经是最新')) : '');
  } catch (e) {
    if (!J) {
      loadTries++;
      const wait = Math.min(60, 10 * loadTries);
      if (loadTries <= 6) {
        $('headline').textContent = L(`The job data didn't load (the site may be updating). Trying again in ${wait} seconds…`, `职位数据暂时没载入（网站可能正在更新），${wait} 秒后自动重试…`);
        setTimeout(() => { if (!J) loadLive(false); }, wait * 1000);
      } else $('headline').textContent = L('The job data could not be loaded. Please refresh the page in a few minutes.', '职位数据没能载入，请过几分钟刷新页面。');
    }
    setStatus(manual ? L('refresh failed, try again later', '刷新失败，稍后再试') : '');
  } finally { btn.disabled = false; btn.textContent = t('refresh'); }
}

// ---------- events ----------
let renderTimer = null;
const later = (ms) => { clearTimeout(renderTimer); renderTimer = setTimeout(render, ms); };
$('pf').addEventListener('input', (e) => { if (e.target.closest('.tagbox')) return; readForm(); moneyLabels(); later(150); queueSave(); });
$('pf').addEventListener('change', (e) => {
  if (e.target.closest('.tagbox')) return;
  if (e.target.id === 'cur' || e.target.id === 'incCur') { $('fxSgd').value = ''; $('fxInc').value = ''; }
  readForm(); moneyLabels(); later(60); queueSave();
});
document.querySelectorAll('.tagbox').forEach((box) => {
  const f = box.dataset.tags, input = box.querySelector('input');
  const commit = () => { if (addTag(f, input.value)) { input.value = ''; later(60); queueSave(); } };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',' || e.key === '，') { e.preventDefault(); commit(); }
    else if (e.key === 'Backspace' && !input.value && (P[f] || []).length) { P[f].pop(); renderTags(f); later(60); queueSave(); }
  });
  input.addEventListener('change', commit);
  input.addEventListener('blur', commit);
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (b) { P[f].splice(+b.dataset.i, 1); renderTags(f); later(60); queueSave(); } else if (e.target === box) input.focus(); });
});
document.addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) { addTag(b.dataset.add, b.dataset.v); later(60); queueSave(); } });
$('reset').addEventListener('click', () => { P = onlyMitb(JSON.parse(JSON.stringify(DEF))); writeForm(P); moneyLabels(); render(); queueSave(); });
$('share').addEventListener('click', async () => {
  const url = location.origin + location.pathname + '#p=' + b64u(JSON.stringify(P));
  try { await navigator.clipboard.writeText(url); $('share').textContent = t('copied'); } catch (e) { prompt('', url); }
  setTimeout(() => { $('share').textContent = t('share'); }, 1800);
});
$('jobscen').addEventListener('click', (e) => { const b = e.target.closest('[data-scen]'); if (!b) return; ui.scen = b.dataset.scen; ui.dirN.clear(); renderJobs(); });
$('jobsort').addEventListener('change', () => { ui.dirN.clear(); renderJobs(); });
// picking a direction, from the picker, the bar that stays on top, a programme card or a folded direction
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-dir]');
  if (b) { pickDir(b.dataset.dir, b.closest('#dirbar') ? '#dirbar' : b.closest('#dirpick') ? '#dirpick' : ''); return; }
  const g = e.target.closest('[data-gotrk]');
  if (!g) return;
  if (!R.focus || R.focus.tg.key !== g.dataset.gotrk) pickDir(g.dataset.gotrk, '');
  $('s-jobs').scrollIntoView({behavior: 'smooth', block: 'start'});
});
// marks on jobs, opening a job's page, goals
const siteFeats = (id) => {
  const it = INTERNS && /^i:/.test(id) ? INTERNS.list.find((x) => 'i:' + x.u === id) : null;
  if (it) return featsOf(it.t, it.co, it.k, []);
  const j = (R.other || []).find((x) => x.id === id), m = j ? null : JOBS.find((x) => x.uuid === id);
  return j ? featsOf(j.title, j.co, j.trk, j.v) : m ? featsOf(m.t, m.co, m.trk, vocOf(m)) : (TASTE.m[id] || {}).f || [];
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-fb]'), o = e.target.closest('[data-open]');
  // marks can change the suggested order; the direction on screen stays the one being read
  if (b && R) { if (R.focus) ui.hold = R.focus.tg.key; setMark(b.dataset.id, +b.dataset.fb, siteFeats(b.dataset.id)); holdPlace(render); return; }
  if (e.target.closest('[data-fbclear]')) { TASTE = {m: {}}; try { localStorage.removeItem(TASTE_KEY); } catch (err) { /* private mode */ } learnTaste(); holdPlace(render); return; }
  if (o && R) setMark(o.dataset.open, 0.4, siteFeats(o.dataset.open));
  const g = e.target.closest('[data-goal]');
  if (g && R) {
    const a = readAns(), cur = ((a.goalBy || {}).itbiz || []).filter((x) => x !== g.dataset.goal), on = cur.length !== ((a.goalBy || {}).itbiz || []).length;
    a.goalBy = {...(a.goalBy || {}), itbiz: on ? cur : [...cur, g.dataset.goal].slice(-2)};
    try { localStorage.setItem(ANSWERS, JSON.stringify(a)); } catch (err) { /* private mode */ }
    ui.hold = null;
    holdPlace(render);
  }
});
// the choice made on the prep page in another tab
addEventListener('storage', (e) => { if (e.key === ANSWERS && R && R.suit) { const k = savedDir(TRK.MITB); if (k && (!R.chosen || R.chosen.tg.key !== k)) holdPlace(render); } });
// the bar with the directions appears once the picker is out of view
if (typeof IntersectionObserver !== 'undefined') new IntersectionObserver((es) => { const x = es[es.length - 1]; $('dirbar').classList.toggle('on', !x.isIntersecting && x.boundingClientRect.top < 0); }).observe($('dirpick'));
$('dirlist').addEventListener('click', (e) => {
  const gb = e.target.closest('[data-grp]');
  if (gb) { ui.grp = ui.grp === gb.dataset.grp ? '' : gb.dataset.grp; ui.siteN.clear(); holdPlace(renderJobs); return; }
  const b = e.target.closest('[data-more],[data-moresite]');
  if (!b) return;
  if (b.dataset.more) ui.dirN.set(b.dataset.more, (ui.dirN.get(b.dataset.more) || 20) + 30); else ui.siteN.set(b.dataset.moresite, (ui.siteN.get(b.dataset.moresite) || 12) + 24);
  renderJobs();
});
$('skillchips').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; ui.skillT = b.dataset.t; renderSkills(); });
$('refresh').addEventListener('click', () => refreshNow());
document.addEventListener('click', (e) => { if (e.target.closest('[data-run]')) waitForNewRun(); });
$('lang').addEventListener('click', () => { LANG = ZH() ? 'en' : 'zh'; try { localStorage.setItem('sg-lang', LANG); } catch (e) { /* private mode */ } applyLang(); render(); });

// a #p=... link opened on an already loaded page only changes the hash: reload so boot() imports it
addEventListener('hashchange', () => { if (/^#p=/.test(location.hash)) location.reload(); });

// ---------- boot ----------
async function boot() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('sg-report-profile') || 'null'); } catch (e) { saved = null; }
  saved = saved ? migrate(saved) : null;
  const m = /^#p=([A-Za-z0-9_-]+)$/.exec(location.hash);
  if (m) {
    try {
      const incoming = migrate(JSON.parse(fromB64u(m[1])));
      if (incoming && typeof incoming === 'object') { saved = {...(saved || {}), ...incoming}; localStorage.setItem('sg-report-profile', JSON.stringify(saved)); }
    } catch (e) { /* ignore a broken link */ }
    history.replaceState(null, '', location.pathname + location.search);
  }
  P = onlyMitb({...JSON.parse(JSON.stringify(DEF)), ...(saved || {})});
  applyLang();
  $('formbox').open = !saved;
  const fold = () => { const e = location.hash.length > 1 && $(location.hash.slice(1)); if (e && e.tagName === 'DETAILS') { e.open = true; e.scrollIntoView(); } }; fold(); addEventListener('hashchange', fold);
  // a link from the prep page picks a direction: index.html?d=t:dsa#s-jobs
  const usp = new URLSearchParams(location.search), dirKey = usp.get('d') || (usp.get('t') ? 't:' + usp.get('t') : '');
  if (dirKey) {
    if (/^t:/.test(dirKey) && TRK.MITB_TRACKS.some((x) => x.k === dirKey.slice(2))) saveDir(TRK.MITB, dirKey); else ui.open.add(dirKey);
    history.replaceState(null, '', location.pathname + location.hash);
  } else if (m && (P.dirBy || {})[TRK.MITB]) saveDir(TRK.MITB, P.dirBy[TRK.MITB]);
  const watchP = Promise.race([loadJson('data/watch.json', true).catch(() => null), new Promise((ok) => setTimeout(() => ok(null), 4000))]);
  try { S = await loadJson('data/static.json', true); } catch (e) { $('headline').textContent = L('The page data did not load. Please reload.', '数据没能载入，请刷新页面。'); return; }
  S.programmes = S.programmes.filter((x) => x.id === TRK.MITB);   // this site is about one programme and its five tracks
  applyWatch(await watchP);
  buildLookups(); buildForm(); moneyLabels(); setStatus('');
  await loadLive(false);
  if (dirKey && location.hash === '#s-jobs') $('s-jobs').scrollIntoView({block: 'start'});
  checkRunning();
}
boot();
}
