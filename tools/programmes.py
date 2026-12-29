# Full-time master's by coursework at Singapore's six autonomous (public) universities.
# Collected 21-22 Dec 2026 from the universities' own pages:
#   NUS  study.nus.edu.sg programme finder (131 coursework master's; fee, typical candidature and application window
#        from each programme's overview page) -> nus_list.txt, nus_detail.txt
#   NTU  ntu.edu.sg graduate programme listing (108 full-time coursework master's; fee, duration, English test, GMAT and
#        work experience from each programme page, school fee pages and NTU/NIE fee documents) -> ntu_list.txt + NTU below
#   SMU  masters.smu.edu.sg programme list and programme pages
#   SUTD sutd.edu.sg graduate programme listing and MSc (Technology and Design) fee page
#   SIT  singaporetech.edu.sg postgraduate tuition fees AY2026
#   SUSS suss.edu.sg graduate programmes for international students
# Fees are total tuition for international students in S$ including GST, for the intake year noted in FEE_YEAR.
# None means the programme page did not publish it; the page tells the user to check the link.
#
# Field codes used for "test": 'none' no GMAT/GRE, 'opt' optional, 'req' GMAT/GRE required,
# 'own' GMAT/GRE or the school's own admission test (e.g. SMU Admission Test).
# ielts_src: 'p' from the programme page, 'f' faculty-wide minimum, '' not verified.

import re, os
HERE = os.path.dirname(__file__)

def read_rows(name):
    return [l.rstrip('\n').split(' | ') for l in open(os.path.join(HERE, name), encoding='utf-8') if l.strip()]

# ---------- NUS ----------
NUS_FAC_DEFAULT = {
    # faculty label on study.nus.edu.sg: (ielts, ielts_src, test, work)
    'LAW': (7.0, '', 'none', 0),
    'ARTS & SOCIAL SCIENCES': (6.0, 'f', 'none', 0),
    'DESIGN & ENGINEERING': (6.0, 'f', 'none', 0),
    'COMPUTING': (6.0, 'f', 'opt', 0),
    'SCIENCE': (6.0, 'f', 'none', 0),
    'BUSINESS': (7.0, 'f', 'opt', 0),
    'MULTIPLE HOST FACULTIES': (6.5, '', 'opt', 0),
    'PUBLIC POLICY': (7.0, '', 'none', 0),
    'MEDICINE': (6.5, '', 'none', 0),
    'PUBLIC HEALTH': (6.5, '', 'none', 0),
    'DUKE-NUS': (6.5, '', 'none', 0),
    'MUSIC': (6.5, '', 'none', 0),
    'NUS RMI': (6.5, '', 'opt', 0),
    'CELC': (6.5, '', 'none', 0),
}
NUS_OVERRIDE = {
    # slug: dict of overrides
    'architecture-international': {'ielts': 6.5, 'ielts_src': 'p', 'bg': 'arch'},
    'landscape-architecture': {'ielts': 6.5, 'ielts_src': 'p', 'bg': 'arch'},
    'ma-architectural-conservation': {'ielts': 6.5, 'ielts_src': 'p'},
    'urban-design': {'ielts': 6.5, 'ielts_src': 'p', 'bg': 'arch'},
    'urban-planning': {'ielts': 6.5, 'ielts_src': 'p'},
    'msc-integrated-sustainable-design': {'ielts': 6.5, 'ielts_src': 'p'},
    'communication': {'ielts': 7.0, 'ielts_src': 'p'},
    'social-work': {'ielts': 6.5, 'ielts_src': 'p', 'test': 'req', 'test_note': 'GRE'},
    'computing-with-specialisation': {'test': 'req', 'bg': 'computing', 'note': 'GRE (320) or GMAT (650) expected'},
    'computing-general-track': {'test': 'opt', 'bg': 'noncomputing', 'note': 'For graduates without a computing degree'},
    'computing-artificial-intelligence': {'test': 'opt', 'work': 2, 'note': '2 years of IT industry experience after the degree'},
    'msc-finance': {'ielts': 7.0, 'ielts_src': 'p', 'test': 'opt', 'work': 0},
    'msc-accounting-financial-analytics': {'ielts': 7.0, 'ielts_src': 'p', 'test': 'opt'},
    'msc-real-estate': {'work': 1, 'note': 'Business school says work experience is expected for this MSc'},
    'msc-business-analytics': {'ielts': 7.0, 'ielts_src': '', 'test': 'opt'},
    'mba': {'test': 'req', 'work': 2},
    'mba-nus-hec': {'test': 'req', 'work': 2},
    'mba-nus-peking-ddp-business-administration': {'test': 'req', 'work': 2},
    'public-administration': {'work': 5, 'note': 'Mid-career programme'},
    'public-administration-management': {'work': 5, 'lang': 'zh', 'ielts': None, 'note': 'Taught in Chinese; mid-career programme'},
    'juris-doctor-2-year': {'test': 'req', 'test_note': 'LSAT', 'bg': 'law'},
    'juris-doctor-3-year': {'test': 'req', 'test_note': 'LSAT'},
    'llm-asian-legal-studies': {'bg': 'law'}, 'llm-corporate-financial-services-law': {'bg': 'law'},
    'llm-intellectual-property-technology-law': {'bg': 'law'}, 'llm-international-arbitration-dispute-resolution': {'bg': 'law'},
    'llm-international-business-law': {'bg': 'law'}, 'llm-maritime-law': {'bg': 'law'}, 'llm-laws': {'bg': 'law'},
    'pharmacy-clinical-pharmacy': {'bg': 'health', 'note': 'For pharmacy graduates'},
    'psychology-clinical': {'bg': 'psych'},
    'msc-audiology': {'bg': 'science'}, 'msc-speech-language-pathology': {'bg': 'any'},
    'clinical-mental-health-psychotherapy': {'bg': 'psych'},
    'music': {'note': 'Audition required'}, 'music-solo-performance': {'note': 'Audition required'},
    'msc-quantitative-finance': {'bg': 'math'}, 'msc-quantitative-finance-sjtu': {'bg': 'math'},
    'msc-financial-engineering': {'bg': 'math'}, 'msc-mathematics': {'bg': 'math'}, 'msc-statistics': {'bg': 'math'},
    'msc-data-science-machine-learning': {'bg': 'math'},
    'nus-executive-mba-chinese': {'skip': True},
    'ma-history': {'note': 'NUS-LSE double degree: second year at LSE'},
    'public-health': {'note': 'Fee shown by NUS may be the subsidised rate; check the MPH page'},
}

def nus():
    detail = {r[0].strip(): r for r in read_rows('nus_detail.txt')}
    out = []
    for name, fac, intake, mode, slug in read_rows('nus_list.txt'):
        if 'Full-Time' not in mode:
            continue
        key = slug.strip().replace('master-', '', 1).replace('-coursework', '')
        o = NUS_OVERRIDE.get(key, {})
        if o.get('skip'):
            continue
        d = detail.get(key)
        ielts, src, test, work = NUS_FAC_DEFAULT.get(fac.strip(), (6.5, '', 'none', 0))
        rec = {
            'uni': 'NUS', 'name': name.strip(), 'fac': fac.strip().title().replace('&', 'and'),
            'months': int(d[2]) if d else None, 'fee': int(d[3]) if d else None, 'fee_year': 'AY2026/27',
            'ielts': ielts, 'ielts_src': src, 'test': test, 'work': work,
            'intake': intake.strip().replace('; ', '/'), 'apply': (d[1].replace('All Students:', '').strip() if d else ''),
            'url': 'https://study.nus.edu.sg/programme/' + slug.strip(), 'lang': 'en',
        }
        rec.update({k: v for k, v in o.items() if k != 'skip'})
        out.append(rec)
    return out

# ---------- NTU ----------
NTU_BASE = 'https://www.ntu.edu.sg/admissions/graduate/programme/'
# slug: (fee, months, ielts, ielts_src, test, work, note)
NTU = {
    'joint-master-of-science-in-green-electronics': (None, 24, 6.5, 'p', 'none', 0, 'Joint degree with TUM'),
    'joint-master-of-science-in-ic-design': (None, 24, 6.5, 'p', 'none', 0, 'Joint degree with TUM'),
    'master-in-healthcare-management': (71940, 12, 6.5, 'p', 'opt', 2, ''),
    'master-in-management': (70850, 12, 6.5, 'p', 'opt', 0, ''),
    'master-of-arts-(applied-linguistics)': (None, 12, None, '', 'none', 0, 'NIE programme'),
    'master-of-arts-(applied-psychology)': (None, 24, None, '', 'none', 2, 'NIE programme; asks for relevant work experience'),
    'master-of-arts-(counselling-and-guidance)': (None, 24, None, '', 'none', None, 'NIE programme'),
    'master-of-arts-(educational-leadership)': (None, 12, None, '', 'none', None, 'NIE programme for educators'),
    'master-of-arts-in-humanities-education': (None, 12, None, '', 'none', 1, 'NIE programme for educators'),
    'master-of-arts-(instructional-design-and-technology)': (None, 12, None, '', 'none', 1, 'NIE programme'),
    'master-of-arts-(teaching-chinese-as-an-international-language)': (None, 12, 6.0, 'p', 'none', 0, 'NIE programme'),
    'master-of-arts-in-ai-ethics-and-society': (None, 12, 7.0, 'p', 'none', 0, ''),
    'master-of-arts-in-creative-writing-and-publishing': (43622, 12, 7.0, 'p', 'none', 0, ''),
    'master-of-arts-in-digital-humanities': (None, 12, 7.0, 'p', 'none', 0, ''),
    'master-of-arts-in-global-cultural-and-creative-leadership': (None, 12, 7.0, 'p', 'none', 0, ''),
    'master-of-arts-in-health-and-human-experience': (None, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-arts-in-linguistics': (41944, 12, 7.0, 'p', 'none', 0, ''),
    'master-in-museums-studies-and-curatorial-practices': (43600, 12, 7.0, 'p', 'none', 0, ''),
    'master-of-arts-in-professional-education-(training-and-development)': (None, 12, None, '', 'none', 1, 'NIE programme'),
    'master-of-arts-in-translation-and-interpretation': (43622, 12, None, '', 'none', 0, ''),
    'master-of-computing-in-applied-ai-mcaai': (68016, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-media-and-communication': (46509, 12, 6.5, 'p', 'none', 1, ''),
    'master-of-public-administration-(english)': (46508, 12, None, '', 'none', 2, ''),
    'ncpa-master-of-public-administration-in-chinese-(executive-mpa-programme)--1': (44720, 12, None, '', 'none', None, 'Taught in Chinese; for public-sector managers'),
    'master-of-science-(ai-in-medicine)': (60000, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-(exercise-and-sport-studies)': (None, 12, None, '', 'none', None, 'NIE programme'),
    'master-of-science-(life-sciences)': (None, 12, None, '', 'none', None, 'NIE programme'),
    'master-of-science-(mathematics-for-educators)': (None, 12, None, '', 'none', 1, 'NIE programme for teachers'),
    'master-of-science-(robotics-and-intelligent-systems)': (56682, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-(science-of-learning)': (None, 12, None, '', 'none', None, 'NIE programme'),
    'master-of-science-technopreneurship-and-innovation-programme': (None, 12, None, '', 'none', 0, ''),
    'master-of-science-technopreneurship-and-innovation-programme-cn': (None, 12, None, '', 'none', 0, 'Taught in Chinese'),
    'master-of-science-in-accountancy': (70850, 12, 6.5, '', 'opt', 0, ''),
    'master-of-science-in-actuarial-and-risk-analytics': (70850, 12, 6.5, '', 'opt', 0, ''),
    'master-of-science-in-analytics': (None, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-applied-economics': (None, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-in-applied-gerontology': (None, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-applied-materials-analytics': (None, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-artificial-intelligence': (65748, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-in-asset-wealth-management': (85020, 12, 6.5, 'p', 'req', 2, ''),
    'master-of-science-in-aviation': (53563, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-biobusiness-and-bioentrepreneurship-msbbb': (None, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-science-in-biomedical-data-science': (None, 12, None, '', 'none', 0, ''),
    'master-of-science-in-biomedical-engineering': (53083, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-blockchain': (60320, 12, None, '', 'none', 0, ''),
    'master-of-science-in-business-analytics': (75210, 12, 6.5, '', 'opt', 0, ''),
    'master-of-science-in-chemical-engineering': (53083, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-chemical-sciences-and-instrumentation': (48069, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-chemical-modelling': (53083, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-chinese-medicine-(mscmed)': (None, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-civil-engineering': (55030, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-communications-engineering': (56157, 12, 6.0, '', 'none', 0, ''),
    'master-of-science-in-master-of-science-in-cybersecurity-applied-cryptography': (None, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-science-in-cybersecurity-(applied-cybersecurity': (65748, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-in-data-science-(msds)': (65748, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-in-engineering-management': (58950, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-science-in-enterprise-artificial-intelligence': (60085, 12, 6.0, '', 'none', 0, ''),
    'master-of-science-in-environmental-sustainability-science': (None, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-finance': (78480, 12, 6.5, '', 'opt', 0, ''),
    'master-of-science-in-financial-engineering2': (73030, 12, 6.5, '', 'opt', 0, ''),
    'master-of-science-in-financial-technology': (None, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-science-in-game-design--art-and-technology': (49050, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-in-green-energy-technologies': (55100, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-information-studies': (42420, 12, 6.5, '', 'none', 0, ''),
    'master-in-science-in-information-systems': (None, 12, None, '', 'none', 0, ''),
    'master-of-science-in-integrated-circuits-and-microelectronics': (56157, 12, 6.0, '', 'none', 0, ''),
    'master-of-science-in-international-construction-management': (45107, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-knowledge-management': (None, 12, None, '', 'none', 0, ''),
    'master-of-science-in-managerial-economics-(english)': (46508, 12, 6.5, 'p', 'none', 0, ''),
    'ncpa-master-of-science-(managerial-economics)-(executive-mme-programme)(march-intake)--1': (44720, 12, None, '', 'none', None, 'Taught in Chinese'),
    'ncpa-master-of-science-(managerial-economics)-(july-and-november-intake)---1': (46508, 12, None, '', 'none', 0, 'Taught in Chinese'),
    'master-of-science-in-maritime-studies': (45107, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-marketing-science': (73030, 12, 6.5, '', 'opt', 0, ''),
    'master-of-science-in-materials-science-and-engineering': (None, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-mechanical-engineering-2': (55100, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-modelling-and-simulation': (None, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-science-in-nanotechnology-and-nanoscience-programme': (61220, 12, 6.0, '', 'opt', 0, ''),
    'master-of-science-in-power-engineering': (56157, 12, 6.0, '', 'none', 0, ''),
    'master-of-science-in-precision-scientific-instrumentation': (None, 12, 6.0, 'p', 'opt', 0, ''),
    'master-of-science-in-project-management': (53563, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-psychology': (None, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-science-in-signal-processing': (56157, 12, 6.0, '', 'none', 0, ''),
    'master-of-science-in-smart-manufacturing': (55100, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-supply-chain-logistics': (53563, 12, 6.0, 'p', 'none', 0, ''),
    'master-of-science-in-sustainability-and-environmental-engineering': (55030, 12, 6.0, 'p', 'none', None, ''),
    'master-of-science-in-computer-control-automation': (56157, 12, 6.0, '', 'none', 0, ''),
    'master-of-social-sciences-(china-and-global-governance)': (46508, 12, 6.5, 'p', 'none', 0, ''),
    'master-of-teaching': (42420, 12, None, '', 'none', None, 'NIE programme for teachers'),
    'nanyang-peking-master-of-science-in-finance': (None, 24, None, '', 'opt', 0, 'Double degree with Peking University'),
    'nanyang-chinese-executive-mba': None,   # executive programme: left out
    'nanyang-fellows-mba': (95920, 12, 6.5, 'p', 'none', 8, 'For senior professionals'),
    'nanyang-mba': (89380, 12, 6.5, 'p', 'req', 2, ''),
}
NTU_MED = {'fee': 42420, 'months': 12, 'work': 1, 'note': 'NIE programme; most specialisations ask for a year of education experience'}
NTU_FEE_YEAR = {'master-of-science-in-finance': '2027 intake', 'master-of-science-in-business-analytics': '2027 intake',
                'master-of-science-in-accountancy': '2027 intake', 'master-of-science-in-actuarial-and-risk-analytics': '2027 intake',
                'master-of-science-in-marketing-science': '2027 intake', 'master-in-healthcare-management': '2027 intake',
                'master-in-management': '2027 intake', 'nanyang-mba': '2026 intake'}
RSIS = [  # S. Rajaratnam School of International Studies (NTU): MOE-subsidised, international students pay S$15,800 a year
    ('Master of Science (Asian Studies)', 'https://www.rsis.edu.sg/gpo/'),
    ('Master of Science (International Political Economy)', 'https://www.rsis.edu.sg/gpo/'),
    ('Master of Science (International Relations)', 'https://www.rsis.edu.sg/gpo/'),
    ('Master of Science (Strategic Studies)', 'https://www.rsis.edu.sg/gpo/'),
]

def ntu():
    out = []
    for row in read_rows('ntu_list.txt'):
        name, slug = row[0].strip(), row[-1].strip()
        fac = row[1].strip()
        if slug.startswith('master-of-education-('):
            rec = {'uni': 'NTU', 'name': name, 'fac': 'NIE', 'months': NTU_MED['months'], 'fee': NTU_MED['fee'], 'fee_year': 'AY2026/27',
                   'ielts': None, 'ielts_src': '', 'test': 'none', 'work': NTU_MED['work'], 'note': NTU_MED['note'],
                   'intake': 'Aug/Jan', 'apply': '', 'url': NTU_BASE + slug, 'lang': 'en', 'bg': 'edu'}
            out.append(rec)
            continue
        v = NTU.get(slug, 'missing')
        if v is None:
            continue
        if v == 'missing':
            raise SystemExit('no NTU entry for ' + slug)
        fee, months, ielts, src, test, work, note = v
        rec = {'uni': 'NTU', 'name': name, 'fac': fac, 'months': months, 'fee': fee, 'fee_year': NTU_FEE_YEAR.get(slug, 'AY2026/27'),
               'ielts': ielts, 'ielts_src': src, 'test': test, 'work': work, 'note': note,
               'intake': '', 'apply': '', 'url': NTU_BASE + slug, 'lang': 'zh' if 'Chinese' in note else 'en'}
        if 'NIE' in note:
            rec['fac'] = 'NIE'
        out.append(rec)
    for name, url in RSIS:
        out.append({'uni': 'NTU', 'name': name, 'fac': 'RSIS', 'months': 12, 'fee': 15800, 'fee_year': 'AY2026/27',
                    'ielts': None, 'ielts_src': '', 'test': 'none', 'work': 0, 'intake': 'Aug', 'apply': '',
                    'note': 'MOE-subsidised: international students pay the subsidised rate', 'url': url, 'lang': 'en'})
    return out

# ---------- SMU ----------
SMU_B = 'https://masters.smu.edu.sg/programme/'
# (code, name, months, fee, ielts, test, work, url, note, emp, sg_share)  emp/sg_share: SMU 2025 postgraduate employment survey
SMU = [
    ('MITB', 'Master of IT in Business', 16, 56680, 6.5, 'own', 0, SMU_B + 'master-of-it-in-business', 'Tracks: AI, data science and analytics, fintech, cybersecurity, digital transformation; 12–18 months', 80.0, 77.78),
    ('MPA', 'Master of Professional Accounting', 12, 58860, 6.5, 'req', 0, SMU_B + 'master-of-professional-accounting', 'For non-accounting graduates; 12–18 months', 80.0, 68.57),
    ('MSA', 'MSc in Accounting (Data & Analytics)', 12, 63220, 6.5, 'req', 0, SMU_B + 'master-in-accounting', '12–18 months', 85.0, 55.17),
    ('MBA', 'Master of Business Administration', 12, 82840, None, 'own', 2, SMU_B + 'master-of-business-administration', '10–15 months', None, None),
    ('MiM', 'MSc in Management', 18, 63220, None, 'own', 0, SMU_B + 'msc-in-management', '', 70.0, 66.97),
    ('MAF', 'MSc in Applied Finance', 12, 63220, None, 'own', 0, SMU_B + 'msc-in-applied-finance', '12 months plus internship, or 18 months', 78.0, 51.47),
    ('MQF', 'MSc in Quantitative Finance', 18, 63220, 7.0, 'own', 0, SMU_B + 'msc-in-quantitative-finance', 'Strong maths needed', 95.0, 95.0),
    ('MWM', 'MSc in Wealth Management', 12, 74120, 7.0, 'own', 2, SMU_B + 'msc-in-wealth-management', 'CFA Level 1 can replace the 2 years of work experience', 88.0, 86.67),
    ('MEI', 'MSc in Entrepreneurship and Innovation', 12, 63220, None, 'own', 1, SMU_B + 'master-entrepreneurship-innovation', 'Asks for 1–5 years of work experience', None, None),
    ('MBAI', 'MSc in Business Artificial Intelligence', 12, 63220, 6.5, 'own', 1, SMU_B + 'msc-in-business-ai', 'Asks for 1–5 years of work experience', None, None),
    ('MSE', 'MSc in Economics', 12, 54500, None, 'own', 0, SMU_B + 'master-in-economics', '12–18 months', None, None),
    ('MDSE', 'Master of Data Science in Economics', 12, 54500, None, 'own', None, SMU_B + 'master-of-data-science-economics', '12–18 months', None, None),
    ('MSFE', 'MSc in Financial Economics', 12, 57700, None, 'own', 0, SMU_B + 'master-in-financial-economics', '12–18 months; most graduates work in China', 83.0, 10.53),
    ('MST', 'Master of Sustainability', 12, 57770, 6.5, 'opt', 0, SMU_B + 'master-of-sustainability', '', 88.0, 71.42),
    ('JD', 'Juris Doctor', 36, 81750, 7.5, 'none', 0, SMU_B + 'juris-doctor', 'First law degree for graduates of other fields', None, None),
]

SMU_FIELDS = {'MITB': [21, 5, 7], 'MPA': [1, 5], 'MSA': [1, 21, 5], 'MBA': [16, 7, 26], 'MiM': [16, 7, 26], 'MAF': [5, 34, 22],
              'MQF': [5, 34, 21], 'MWM': [5, 22], 'MEI': [16, 7], 'MBAI': [21, 16, 7], 'MSE': [5, 7, 30], 'MDSE': [21, 5, 7],
              'MSFE': [5, 34], 'MST': [13, 7, 16], 'JD': [23, 29]}

def smu():
    out = []
    for code, name, months, fee, ielts, test, work, url, note, emp, sg in SMU:
        rec = {'uni': 'SMU', 'code': code, 'name': name + ' (' + code + ')', 'fac': '', 'months': months, 'fee': fee, 'fee_year': '2027 intake',
               'ielts': ielts, 'ielts_src': 'p' if ielts else '', 'test': test, 'work': work, 'note': note, 'intake': 'Aug',
               'apply': 'Usually closes in May for August', 'url': url, 'lang': 'en'}
        if emp is not None:
            rec['emp'] = emp
            rec['sg_share'] = sg
        rec['fields'] = SMU_FIELDS[code]
        if code == 'MBA':
            rec['intake'] = 'Jan/Aug'
        if code in ('MQF', 'MSFE', 'MSE', 'MDSE'):
            rec['bg'] = 'math' if code in ('MQF',) else 'quant'
        if code == 'JD':
            rec['bg'] = 'any'
        out.append(rec)
    return out

# ---------- SUTD ----------
SUTD_TD = ['Advanced IC Design and Technology', 'AI and Technology in Education', 'AI and Technology in Finance', 'Architectural Design Computation',
           'Artificial Intelligence', 'Cybersecurity', 'Data Science', 'HealthTech Innovation', 'Human-Centred Design',
           'IC Design, Failure Analysis and Reliability', 'Integrated Photonics for Semiconductor Technology', 'Robotics & Automation',
           'Urban Innovation and Design']
SUTD_OTHER = [('Master of Architecture', 12, 'For architecture graduates', 'master-of-architecture-programme'),
              ('Master of Engineering (Innovation by Design)', 12, '12–18 months', 'mibd'),
              ('MSc in Design and Artificial Intelligence for Enterprise', 12, 'Includes a ZJU-SUTD dual masters option', 'master-of-science-in-design-and-artificial-intelligence-for-enterprise'),
              ('MSc in Urban Science, Policy and Planning', 12, '', 'master-of-science-in-urban-science-policy-and-planning'),
              ('MSc in Innovation with AI', 12, '', '')]

def sutd():
    out = []
    for track in SUTD_TD:
        out.append({'uni': 'SUTD', 'name': 'MSc in Technology and Design (' + track + ')', 'fac': '', 'months': 12, 'fee': 54500, 'fee_year': 'AY2027/28',
                    'ielts': None, 'ielts_src': '', 'test': 'none', 'work': 0, 'intake': 'Sep', 'apply': 'Usually closes 31 May',
                    'url': 'https://www.sutd.edu.sg/admissions/graduate/', 'lang': 'en', 'note': ''})
    for name, months, note, slug in SUTD_OTHER:
        out.append({'uni': 'SUTD', 'name': name, 'fac': '', 'months': months, 'fee': None, 'fee_year': '',
                    'ielts': None, 'ielts_src': '', 'test': 'none', 'work': 0, 'intake': 'Sep', 'apply': '',
                    'url': ('https://www.sutd.edu.sg/programme-listing/' + slug + '/') if slug else 'https://www.sutd.edu.sg/admissions/graduate/',
                    'lang': 'en', 'note': note, 'bg': 'arch' if 'Architecture' in name else None})
    return out

# ---------- SIT ----------
SIT = [('Master of Health Sciences', 60, 738.48), ('MSc in Civil Engineering', 60, 641.47),
       ('MSc in Electrical and Electronic Engineering', 60, 641.47), ('MSc in Mechanical Engineering', 60, 641.47)]

def sit():
    return [{'uni': 'SIT', 'name': n, 'fac': '', 'months': 12, 'fee': round(c * r), 'fee_year': 'AY2026', 'ielts': None, 'ielts_src': '',
             'test': 'none', 'work': 0, 'intake': '', 'apply': '', 'url': 'https://www.singaporetech.edu.sg/admissions/postgraduate',
             'lang': 'en', 'note': 'Full-time over 3 trimesters; fee is per credit (' + str(c) + ' credits)'} for n, c, r in SIT]

# ---------- SUSS ----------
SUSS = ['Master of Management', 'Master of Artificial Intelligence for Business', 'Master of Business Analytics and Artificial Intelligence',
        'Master of Digital Marketing', 'Master of Finance', 'Master of IP and Innovation Management', 'Master of Sustainability Management',
        'MSc in AI Enabled Digital Marketing and Communication (Chinese)', 'MSc in Data Analytics and Artificial Intelligence (Chinese)',
        'MSc in Financial Technology (Chinese)', 'MSc in Management (Chinese)', 'MSc in Management (Education) (Chinese)',
        'MSc in Strategic IP and Innovation Management (Chinese)', 'Master of Counselling', 'Master of Arts in Applied Linguistics (TESOL)',
        'Master of Global Security and Strategy', 'Master of Psychology', 'Master of Psychology (Clinical)', 'Master of Built Environment',
        'Master of Social Work', 'Master of Education', 'Master of Social Sciences']

def suss():
    out = []
    for n in SUSS:
        zh = '(Chinese)' in n
        out.append({'uni': 'SUSS', 'name': n.replace(' (Chinese)', ''), 'fac': '', 'months': None, 'fee': None, 'fee_year': '',
                    'ielts': None if zh else 6.5, 'ielts_src': '' if zh else 'f', 'test': 'none', 'work': None, 'intake': 'Jan/Jul',
                    'apply': '', 'url': 'https://www.suss.edu.sg/graduate-studies/international-students', 'lang': 'zh' if zh else 'en',
                    'note': ('Taught in Chinese. ' if zh else '') + 'SUSS lists this for international students; check duration and fee'})
    return out

# ---------- field mapping: programme -> MyCareersFuture categories ----------
# MCF category ids (see build_static.CATS)
RULES = [
    (r'\blaw\b|juris|legal|\bllm\b', [23, 29]),
    (r'\bfinanc|fintech|wealth|asset|quantitative finance|financial engineering|banking|sustainable and green finance', [5, 34, 22]),
    (r'accountan|accounting|audit|tax', [1, 5]),
    (r'actuarial|risk', [34, 22, 5]),
    (r'business analytics|analytics|data science|data analytics|machine learning|artificial intelligence|\bai\b|statistics|biostatistic|informatics|social analytics', [21, 7]),
    (r'computing|computer|software|cyber|blockchain|information systems|information technology|\bit\b|digital transformation|smart industries', [21]),
    (r'information studies|knowledge management', [21, 30, 10]),
    (r'electrical|electronic|power engineering|signal processing|communications engineering|integrated circuit|ic design|semiconductor|microelectronic|photonics|green electronics|computer control', [11, 43, 25, 39]),
    (r'mechanical|robotics|aviation|aerospace|smart manufacturing|precision|materials|nano|industrial and systems|engineering design|engineering management|innovation by design', [11, 25, 43, 33]),
    (r'civil|construction|building|built environment|infrastructure', [6, 11, 32]),
    (r'chemical engineering|chemical|chemistry|biotechnology|life sciences|forensic|pharmaceutical|physics|instrumentation|food science|biobusiness|modelling and simulation', [36, 25, 18]),
    (r'environment|sustainab|climate|energy|biodiversity|safety, health', [13, 11, 7]),
    (r'biomedical|medicine|medical|health|nursing|pharmacy|audiology|speech|nutrition|infectio|pharmacology|precision health|patient|gerontology|mental health|healthcare', [18, 27, 36]),
    (r'psychology|counselling|social work|social impact|nonprofit', [38, 18, 10]),
    (r'supply chain|logistics|maritime|shipping', [24, 42, 11]),
    (r'real estate|property management', [32, 5]),
    (r'marketing|digital marketing|marketing science|marketing analytics', [26, 3, 35]),
    (r'media|communication(?! engineering)|journalism|publishing|creative writing', [3, 26]),
    (r'human capital|human resource|\bhr\b', [20, 16]),
    (r'management|\bmba\b|business administration|strategic|venture|entrepreneur|technopreneur|innovation|leadership', [16, 7, 29]),
    (r'econom', [5, 7, 30]),
    (r'public policy|public administration|international affairs|global relations|governance|international relations|political|strategic studies|asian studies|global security|geopolitics', [30, 7]),
    (r'education|teaching|educator|learning|instructional|tesol|pedagog|linguistics', [10]),
    (r'architecture|landscape|urban|cities|conservation|interior', [4, 6, 32]),
    (r'design|game|human-centred', [9, 21, 3]),
    (r'music|audio|theatre|arts and cultural|museum|cultural|creative', [12, 3, 10]),
    (r'history|literary|literature|humanities|translation|interpretation|anthropology|sociology|chinese culture|japanese|southeast asia|social sciences|ethics', [10, 30, 3]),
    (r'geographic information|gis', [21, 30, 13]),
    (r'project management', [6, 11, 16]),
    (r'mathematics|math', [21, 5, 10]),
    (r'exercise and sport|sport', [10, 18]),
    (r'chinese medicine', [18, 27]),
]

def fields_for(name, fac):
    s = (name + ' ' + fac).lower()
    out = []
    for pat, ids in RULES:
        if re.search(pat, s):
            for i in ids:
                if i not in out:
                    out.append(i)
    return out[:6] or [16, 7]

BG_RULES = [  # default background each programme expects, used as an advisory check
    (r'engineering|robotics|aviation|semiconductor|integrated circuit|ic design|photonics|microelectronic|power engineering|signal processing|electronics|computer control|materials', 'stem'),
    (r'physics|chemistry|chemical sciences|biotechnology|life sciences|forensic|pharmaceutical|food science|instrumentation|biomedical|nano', 'science'),
    (r'quantitative finance|financial engineering|actuarial|statistics|mathematics|data science and machine learning', 'math'),
]

def bg_for(rec):
    if rec.get('bg') is not None:
        return rec['bg']
    s = rec['name'].lower()
    for pat, code in BG_RULES:
        if re.search(pat, s):
            return code
    return 'any'

def build():
    progs = nus() + ntu() + smu() + sutd() + sit() + suss()
    seen = set()
    for i, p in enumerate(progs):
        if not p.get('fields'):
            p['fields'] = fields_for(p['name'], p.get('fac', ''))
        p['bg'] = bg_for(p)
        base = re.sub(r'[^a-z0-9]+', '-', (p['uni'] + '-' + p['name']).lower()).strip('-')[:60]
        pid = base
        k = 2
        while pid in seen:
            pid = base + '-' + str(k)
            k += 1
        seen.add(pid)
        p['id'] = pid
    import fixes   # corrections checked on the schools' own pages
    fixes.apply(progs)
    return progs

if __name__ == '__main__':
    ps = build()
    from collections import Counter
    print(len(ps), Counter(p['uni'] for p in ps))
    print('with fee', sum(1 for p in ps if p['fee']), 'without', sum(1 for p in ps if not p['fee']))
