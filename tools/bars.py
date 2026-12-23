# How hard each programme is to get into, as the average mark (out of 100) that a graduate of an ordinary Chinese
# university (双非) typically has when admitted. The page converts the visitor's own marks and school tier to the
# same terms (see tiers.py) and compares. Sources: published admission-case summaries from study-abroad agencies
# (e.g. 新东方前途出国) for NUS, NTU, SMU and SUTD, and each programme's stated minimum. Popular programmes in the
# same faculty sit higher than less popular ones; the numbers are estimates, rounded to whole marks.
import re

# rules are tried in order; the first pattern found in "<uni> <id> <faculty>" wins
RULES = [
    # Calibrated on real admits from the 指南者留学 case library (compassedu.hk, Dec 2026): the bar is set so that about
    # eight in ten admitted students come out at "good chance" or better (20th percentile of their converted marks + 2).
    # SMU MiM: 28 admits (lowest: 同济 71.63, 对外经贸 GPA 2.8, 澳门科技 GPA 3.09, 上海杉达 80, SIM/UoL 62); SMU MQF: 20;
    # SMU MITB: 13; NUS MSc Supply Chain Management: 21 (almost all 985/211 with 88+).
    ('SMU', r'\bmim\b', 82),
    ('SMU', r'\bmqf\b', 84),
    ('SMU', r'\bmitb\b', 87),
    ('NUS', r'supply-chain-management', 93),
    # NUS: the most competitive programmes
    ('NUS', r'msc-finance(?= |$)|msc-business-analytics|quantitative-finance|msc-statistics(?= |$)|data-science-and-machine-learning|master-of-computing|digital-financial-technology|financial-engineering', 90),
    ('NUS', r'history-nus-lse', 90),
    ('NUS', r'psychology-clinical', 89),
    ('NUS', r'accounting-and-financial-analytics|marketing-analytics|sustainable-and-green-finance|supply-chain-management|master-of-economics|ai-for-science|artificial-intelligence-and-innovation|\bllm\b|-llm-|master-of-laws|juris-doctor', 88),
    ('NUS', r'msc-real-estate|master-of-communication|master-of-public-health|clinical-mental-health|speech-and-language|master-in-public-policy|master-in-international-affairs|computer-engineering|electrical-engineering|msc-robotics|social-analytics|data-science-for-sustainability|msc-mathematics|biostatistics', 87),
    ('NUS', r'human-capital|strategic-analysis|nus-mba|nus-hec-mba|nus-peking-university-mba|management-of-technology|maritime-technology|industrial-and-systems|mechanical-engineering|chemical-engineering|biomedical-engineering|semiconductor|master-of-architecture|biotechnology|food-science|pharmac|english-language-and-linguistics|precision-health|biomedical-informatics|audiology|health-economics|climate-change|master-in-public-administration(?= |$)|global-relations', 86),
    ('NUS', r'venture-creation|safety-health|architectural-conservation|building-performance|biodiversity|social-impact|theatre', 84),
    ('NUS', r'public-administration-and-management-chinese', 82),
    ('NUS', r'.', 85),   # everything else at NUS: history, other humanities, civil/environmental engineering, sciences, design, music
    # NTU
    ('NTU', r'science-in-finance(?= |$)|financial-engineering|business-analytics|artificial-intelligence-msai|data-science-msds|ntu-pku', 88),
    ('NTU', r'actuarial', 87),
    ('NTU', r'accountancy|marketing-science|financial-technology|applied-ai-mcaai|enterprise-artificial|cybersecurity-applied-cybersecurity|science-in-analytics', 86),
    ('NTU', r'master-in-management|blockchain|signal-processing|robotics-and-intelligent|asset-wealth|nanyang-mba|nanyang-fellows|cybersecurity-applied-cryptography|biomedical-data-science|ai-in-medicine', 85),
    ('NTU', r'power-engineering|communications-engineering|integrated-circuit|computer-control|science-in-psychology(?= |$)|\brsis\b|master-of-science-asian-studies|international-political-economy|international-relations|strategic-studies', 84),
    ('NTU', r'mechanical-engineering|materials-science|chemical-engineering|chemical-and-biomedical|biomedical-engineering|applied-materials|supply-chain-engineering|modelling-and-simulation|applied-economics|green-electronics', 83),
    ('NTU', r'civil-engineering|project-management|smart-manufacturing|green-energy|sustainability-and-environmental|aviation|engineering-management|healthcare-management|media-and-communication|translation|public-administration-english|managerial-economics-english|chemical-sciences|environmental-sustainability|nanotechnology|precision-scientific|applied-psychology', 82),
    ('NTU', r'international-construction|information-systems-msis|biobusiness|china-and-global-governance|ai-ethics|creative-writing|digital-humanities|global-cultural|health-and-human|linguistics', 81),
    ('NTU', r'information-studies|maritime-studies|museum-studies|game-design|chinese-medicine|applied-gerontology|executive|\bnie\b|master-of-education|master-of-arts-|master-of-teaching|exercise-and-sport|life-sciences|mathematics-for-educators|science-of-learning', 80),
    ('NTU', r'knowledge-management|technopreneurship|managerial-economics-mme-chinese', 79),
    ('NTU', r'.', 82),
    # SMU, by programme code
    ('SMU', r'\bmqf\b|\bjd\b', 88),
    ('SMU', r'\bmsfe\b', 86),
    ('SMU', r'\bmaf\b|\bmitb\b|\bmwm\b|\bmdse\b', 85),
    ('SMU', r'\bmim\b|\bmpa\b|\bmsa\b|\bmbai\b|\bmse\b|\bmba\b', 84),
    ('SMU', r'\bmst\b', 82),
    ('SMU', r'\bmei\b', 81),
    ('SMU', r'.', 84),
    ('SUTD', r'artificial-intelligence|data-science|cybersecurity|ai-and-technology-in-finan|innovation-with-ai', 81),
    ('SUTD', r'.', 80),
    ('SIT', r'.', 78),
    ('SUSS', r'.', 75),
]

def bar_for(p):
    hay = ' '.join([p['id'], (p.get('code') or '').lower(), (p.get('fac') or '').lower()]).strip()
    for uni, rx, bar in RULES:
        if p['uni'] == uni and re.search(rx, hay):
            # programmes taught in Chinese draw a smaller, mostly mid-career pool
            return bar - 1 if p.get('lang') == 'zh' and uni == 'SUSS' else bar
    return None

# Business schools on ICA's list of institutions whose graduates can get the one-year job-search pass (LTVP).
# Not public universities, so the page leaves them out unless the visitor ticks them.
EXTRA = [
    {'uni': 'ESSEC', 'name': 'MSc in Marketing Management and Digital', 'fac': 'ESSEC Asia-Pacific (Singapore)', 'months': 12,
     'fee': 51300, 'fee_year': '2026/27', 'ielts': 6.5, 'ielts_src': 't', 'work': 0, 'intake': 'Sep',
     'url': 'https://www.essec.edu/en/program/msc-marketing-management-digital/', 'lang': 'en', 'fields': [26, 3, 35, 7], 'bar': 80,
     'note': 'Taught in Singapore, with a 4-6 month internship; fee from a third-party listing'},
    {'uni': 'ESSEC', 'name': 'Master in Finance (Singapore campus)', 'fac': 'ESSEC Asia-Pacific (Singapore)', 'months': 12,
     'fee': 31000, 'fee_cur': 'EUR', 'fee_year': '2026/27', 'ielts': 7.0, 'ielts_src': 't', 'work': 0, 'intake': 'Aug',
     'url': 'https://www.essec.edu/en/program/mscs/master-finance/', 'lang': 'en', 'fields': [5, 34, 7], 'bg': 'quant', 'bar': 88,
     'note': 'One year after a 4-year degree, two years after a 3-year degree; Singapore or France campus; fee from a third-party listing'},
    {'uni': 'ESSEC', 'name': 'Master in Management (start in Singapore)', 'fac': 'ESSEC Asia-Pacific (Singapore)', 'months': 24,
     'fee': 50600, 'fee_cur': 'EUR', 'fee_year': '2026/27', 'ielts': 7.0, 'ielts_src': 't', 'work': 0, 'intake': 'Aug',
     'url': 'https://www.essec.edu/en/program/master-in-management-international', 'lang': 'en', 'fields': [16, 7, 5, 26], 'bar': 85,
     'note': 'Flexible 2-3 year track that continues in Singapore, France or Morocco; fee is two years at EUR 25,300'},
    {'uni': 'INSEAD', 'name': 'Master in Management', 'fac': 'INSEAD (France and Singapore)', 'months': 16,
     'fee': 55500, 'fee_cur': 'EUR', 'fee_year': '2026/27', 'ielts': 7.5, 'ielts_src': 't', 'work': 0, 'intake': 'Aug',
     'test': 'req', 'url': 'https://www.insead.edu/master-programmes/master-management', 'lang': 'en', 'fields': [7, 16, 5], 'bar': 92,
     'note': 'GMAT or GRE required; 14-16 months across France and Singapore; fee from a third-party listing'},
    {'uni': 'SP Jain', 'name': 'Master of Global Business', 'fac': 'SP Jain School of Global Management', 'months': 16,
     'fee': None, 'ielts': 6.5, 'ielts_src': 't', 'work': 0, 'intake': 'Feb, Oct',
     'url': 'https://www.spjain.org/MGB', 'lang': 'en', 'fields': [16, 35, 26, 24], 'bar': 70,
     'note': 'Singapore and Dubai, includes a 4-month internship; fee on the school\'s fees page'},
]
for e in EXTRA:
    e['opt'] = True
    e['id'] = re.sub(r'[^a-z0-9]+', '-', (e['uni'] + '-' + e['name']).lower()).strip('-')[:60]
