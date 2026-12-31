// SMU Master of IT in Business (MITB), the Financial Technology & Analytics track (FTA): the facts the main page, the CV page and the
// daily run share (the build copies this file into both pages). No AI service: fixed facts and rules.
//
// Facts come from SMU:
//   - core courses: "Graduation Requirements" on the MITB programme page (checked December 2026);
//   - employed within 6 months and average starting pay a year: MITB Employment Report, Class of 2024 (the report heads its
//     pay table "Class of 2023 cohort").
export const MITB = 'smu-master-of-it-in-business-mitb';
export const TRACK_FACTS = {
  report: 'https://masters.smu.edu.sg/sites/masters.smu.edu.sg/files/2025-07/MITB%20Employment%20Brochure-2025-Fi.pdf',
  page: 'https://masters.smu.edu.sg/programme/master-of-it-in-business',
  sgShare: 75, payAll: 77260, yearsAvg: 5.1,
  common: ['Computational Thinking with Python', 'Statistical Thinking for Data Science', 'Spreadsheet Modelling for Decision Making'],
};
// s: the short name; q: job titles to search for; qi: the same for internships
export const FTA = {k: 'fta', s: 'FTA', en: 'Financial Technology & Analytics', zh: '金融科技与分析', emp: 89, pay: 69941,
  gist: ['How banks and payment firms work: customer checks, payments, risk, with data as the tool.', '学银行和支付公司怎么运作：查客户、付款、风险，数据是工具。'],
  q: ['KYC Analyst', 'AML Analyst', 'Payment Operations', 'Settlement Analyst', 'Risk Analyst'], qi: ['Compliance Intern', 'KYC Intern', 'Payment Operations Intern', 'Risk Intern'],
  core: ['Digital Banking & Trends', 'Digital Payments & Innovations', 'RiskTech & RegTech', 'Fintech Innovations & Startups']};

/** Kind of bachelor's field, from what they typed: biz, cs, eng, math or other. */
export function majorKindOf(major) {
  const m = String(major || '').toLowerCase();
  if (/financ|account|econ|business|commerce|management|marketing|金融|会计|经济|商|管理/.test(m)) return 'biz';
  if (/comput|software|information|data|cyber|计算机|软件|信息|数据/.test(m)) return 'cs';
  if (/engineer|工程/.test(m)) return 'eng';
  if (/math|statist|physics|数学|统计|物理/.test(m)) return 'math';
  return 'other';
}

// ---- working in Hong Kong before the master's ----
// Someone whose visa is tied to the employer (assumed for pay in Hong Kong dollars until they say otherwise: tied false) gets a contract of
// 24 months at most as an imported worker (Immigration Department, guide ID(C) 1031) and goes home when it ends. When the work is meant to
// last clearly longer, a job at home follows (home), or the firm renews (after: 'renew'). null: this does not concern the reader
export const HK_MONTHS = 24;
export function afterContract(p, start, end) {
  const cut = new Date(start.getFullYear(), start.getMonth() + HK_MONTHS, 1), late = new Date(start.getFullYear(), start.getMonth() + HK_MONTHS + 3, 1);
  return p.incCur === 'HKD' && p.tied !== false && end > late ? {cut, way: p.after === 'renew' ? 'renew' : 'home'} : null;
}
