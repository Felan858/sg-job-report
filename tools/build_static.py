# Builds data/static.json: everything the page needs that does not change every day.
#   python3 tools/build_static.py
# Edit the source tables (programmes.py, toptier.py, the lists below) and run this again.
import json, os, re, sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import programmes, toptier, bars, tiers

# MyCareersFuture job categories: (id, English name as MCF spells it, Chinese, group)
CATS = [
    (1, 'Accounting / Auditing / Taxation', '会计/审计/税务', 'biz'),
    (5, 'Banking and Finance', '银行与金融', 'biz'),
    (22, 'Insurance', '保险', 'biz'),
    (34, 'Risk Management', '风险管理', 'biz'),
    (7, 'Consulting', '咨询', 'biz'),
    (16, 'General Management', '综合管理', 'biz'),
    (29, 'Professional Services', '专业服务', 'biz'),
    (21, 'Information Technology', '信息技术/IT', 'tech'),
    (39, 'Telecommunications', '电信', 'tech'),
    (11, 'Engineering', '工程', 'eng'),
    (43, 'Precision Engineering', '精密工程', 'eng'),
    (25, 'Manufacturing', '制造', 'eng'),
    (33, 'Repair and Maintenance', '维修保养', 'eng'),
    (6, 'Building and Construction', '建筑施工', 'eng'),
    (4, 'Architecture / Interior Design', '建筑设计/室内设计', 'eng'),
    (36, 'Sciences / Laboratory / R&D', '科学/实验室/研发', 'sci'),
    (18, 'Healthcare / Pharmaceutical', '医疗/制药', 'sci'),
    (27, 'Medical / Therapy Services', '医疗/治疗服务', 'sci'),
    (13, 'Environment / Health', '环境/健康', 'sci'),
    (26, 'Marketing / Public Relations', '市场营销/公关', 'mkt'),
    (3, 'Advertising / Media', '广告/媒体', 'mkt'),
    (35, 'Sales / Retail', '销售/零售', 'mkt'),
    (31, 'Purchasing / Merchandising', '采购/商品', 'mkt'),
    (42, 'Wholesale Trade', '批发贸易', 'mkt'),
    (14, 'Events / Promotions', '活动/推广', 'mkt'),
    (9, 'Design', '设计', 'mkt'),
    (12, 'Entertainment', '娱乐', 'mkt'),
    (24, 'Logistics / Supply Chain', '物流/供应链', 'ops'),
    (20, 'Human Resources', '人力资源', 'ops'),
    (2, 'Admin / Secretarial', '行政/秘书', 'ops'),
    (8, 'Customer Service', '客户服务', 'ops'),
    (17, 'General Work', '一般工作', 'ops'),
    (30, 'Public / Civil Service', '公共/政府服务', 'pub'),
    (23, 'Legal', '法律', 'pub'),
    (10, 'Education and Training', '教育培训', 'pub'),
    (38, 'Social Services', '社会服务', 'pub'),
    (37, 'Security and Investigation', '安保/调查', 'pub'),
    (19, 'Hospitality', '酒店/款待', 'svc'),
    (15, 'F&B', '餐饮', 'svc'),
    (40, 'Travel / Tourism', '旅游', 'svc'),
    (28, 'Personal Care / Beauty', '个人护理/美容', 'svc'),
    (32, 'Real Estate / Property Management', '房地产/物业管理', 'svc'),
    (41, 'Others', '其他', 'svc'),
]
GROUPS = [
    ('biz', 'Business and finance', '商科与金融'),
    ('tech', 'Technology and data', '科技与数据'),
    ('eng', 'Engineering, manufacturing and built environment', '工程、制造与建筑'),
    ('sci', 'Science and health', '科学与医疗'),
    ('mkt', 'Marketing, sales, media and design', '营销、销售、媒体与设计'),
    ('ops', 'Operations, HR and admin', '运营、人力与行政'),
    ('pub', 'Public sector, law, education and social work', '公共部门、法律、教育与社工'),
    ('svc', 'Hospitality, property and other services', '酒店、地产与其他服务'),
]

# Languages a job description can ask for (code, English, Chinese, names people may type)
LANGS = [
    ('zh', 'Mandarin / Chinese', '中文（普通话）', ['mandarin', 'chinese', '中文', '普通话', '汉语', '华语', 'putonghua']),
    ('yue', 'Cantonese', '粤语', ['cantonese', '粤语', '广东话', '白话']),
    ('hok', 'Hokkien', '闽南语/福建话', ['hokkien', '闽南语', '福建话']),
    ('ms', 'Malay', '马来语', ['malay', 'bahasa melayu', '马来语']),
    ('id', 'Bahasa Indonesia', '印尼语', ['indonesian', 'bahasa indonesia', 'bahasa', '印尼语', '印度尼西亚语']),
    ('ta', 'Tamil', '泰米尔语', ['tamil', '泰米尔语']),
    ('hi', 'Hindi', '印地语', ['hindi', '印地语']),
    ('ja', 'Japanese', '日语', ['japanese', '日语', '日文', '日本語']),
    ('ko', 'Korean', '韩语', ['korean', '韩语', '韩文', '한국어']),
    ('th', 'Thai', '泰语', ['thai', '泰语']),
    ('vi', 'Vietnamese', '越南语', ['vietnamese', '越南语']),
    ('tl', 'Tagalog / Filipino', '菲律宾语', ['tagalog', 'filipino', '菲律宾语']),
    ('my', 'Burmese', '缅甸语', ['burmese', 'myanmar', '缅甸语']),
    ('fr', 'French', '法语', ['french', '法语']),
    ('de', 'German', '德语', ['german', '德语']),
    ('es', 'Spanish', '西班牙语', ['spanish', '西班牙语']),
    ('it', 'Italian', '意大利语', ['italian', '意大利语']),
    ('pt', 'Portuguese', '葡萄牙语', ['portuguese', '葡萄牙语']),
    ('ru', 'Russian', '俄语', ['russian', '俄语']),
    ('ar', 'Arabic', '阿拉伯语', ['arabic', '阿拉伯语']),
    ('nl', 'Dutch', '荷兰语', ['dutch', '荷兰语']),
]

# Certificates a job description can ask for: (code, name, names people may type). The scraper's patterns are in lib/mcf.mjs.
CERTS = [
    ('cfa', 'CFA', ['cfa', '特许金融分析师']), ('frm', 'FRM', ['frm']), ('caia', 'CAIA', ['caia']),
    ('acca', 'ACCA', ['acca']), ('cpa', 'CPA / Chartered Accountant', ['cpa', 'ca', 'chartered accountant', 'isca', 'cpa australia', '注册会计师']),
    ('cima', 'CIMA', ['cima']), ('cia', 'CIA (internal audit)', ['cia', 'certified internal auditor']),
    ('cams', 'CAMS / ICA (AML)', ['cams', 'acams', 'ica', 'anti-money laundering certificate']), ('cmfas', 'CMFAS', ['cmfas']),
    ('cfp', 'CFP / ChFC', ['cfp', 'chfc']), ('cisa', 'CISA', ['cisa']), ('cissp', 'CISSP', ['cissp']), ('cism', 'CISM', ['cism']),
    ('ceh', 'CEH / OSCP', ['ceh', 'oscp']), ('comptia', 'CompTIA', ['comptia', 'security+', 'network+', 'a+']),
    ('ccna', 'CCNA / CCNP', ['ccna', 'ccnp']), ('aws', 'AWS certification', ['aws', 'aws certified']),
    ('azure', 'Microsoft Azure certification', ['azure', 'az-900', 'az-104']), ('gcp', 'Google Cloud certification', ['gcp', 'google cloud']),
    ('pmp', 'PMP', ['pmp', 'project management professional']), ('prince2', 'PRINCE2', ['prince2']),
    ('scrum', 'Scrum (CSM / PSM)', ['scrum', 'csm', 'psm', 'scrum master']), ('itil', 'ITIL', ['itil']),
    ('sixsigma', 'Lean Six Sigma', ['six sigma', 'lean six sigma', 'green belt', 'black belt']),
    ('shrm', 'SHRM / CIPD / IHRP', ['shrm', 'cipd', 'ihrp']), ('cips', 'CIPS / CSCP / CPSM', ['cips', 'cscp', 'cpsm', 'apics']),
    ('nebosh', 'NEBOSH / WSH', ['nebosh', 'wsh', 'wsho']), ('pe', 'Professional Engineer (PE)', ['professional engineer', 'pe']),
    ('rn', 'Registered Nurse (SNB)', ['registered nurse', 'snb', 'rn', '护士执照']), ('pharm', 'Registered Pharmacist', ['pharmacist', 'spc']),
]

# Chinese words people may type as target roles -> English search words
KW_ZH = {
    '数据分析': 'data analyst', '数据': 'data', '分析师': 'analyst', '分析': 'analyst', '会计': 'accountant', '审计': 'audit', '税务': 'tax',
    '财务': 'finance', '金融': 'finance', '投资': 'investment', '银行': 'bank', '合规': 'compliance', '风控': 'risk', '风险': 'risk',
    '反洗钱': 'aml', '运营': 'operations', '基金': 'fund', '保险': 'insurance', '精算': 'actuarial', '咨询': 'consultant',
    '软件': 'software', '开发': 'developer', '程序员': 'developer', '工程师': 'engineer', '数据科学': 'data scientist', '人工智能': 'ai',
    '机器学习': 'machine learning', '网络安全': 'cyber', '信息安全': 'security', '产品经理': 'product manager', '产品': 'product',
    '测试': 'test', '运维': 'devops', '前端': 'frontend', '后端': 'backend', '全栈': 'full stack', 'it': 'it',
    '市场': 'marketing', '营销': 'marketing', '销售': 'sales', '公关': 'public relations', '品牌': 'brand', '电商': 'e-commerce',
    '人力': 'hr', '招聘': 'recruit', '行政': 'admin', '秘书': 'secretary', '客服': 'customer service', '采购': 'procurement',
    '供应链': 'supply chain', '物流': 'logistics', '仓库': 'warehouse', '航运': 'shipping', '贸易': 'trade',
    '护士': 'nurse', '医生': 'doctor', '药剂师': 'pharmacist', '药师': 'pharmacist', '医疗': 'healthcare', '临床': 'clinical',
    '研究': 'research', '研究员': 'research', '化学': 'chemist', '生物': 'biolog', '实验室': 'laboratory', '质量': 'quality',
    '机械': 'mechanical', '电气': 'electrical', '电子': 'electronic', '土木': 'civil', '建筑': 'architect', '结构': 'structural',
    '半导体': 'semiconductor', '工艺': 'process', '制造': 'manufacturing', '项目': 'project', '项目经理': 'project manager',
    '设计': 'designer', '平面设计': 'graphic designer', 'ui': 'ui', '用户体验': 'ux', '老师': 'teacher', '教师': 'teacher',
    '教育': 'education', '律师': 'lawyer', '法务': 'legal', '酒店': 'hotel', '厨师': 'chef', '旅游': 'travel',
    '管培': 'management associate', '管培生': 'management trainee', '毕业生': 'graduate', '社工': 'social worker', '心理': 'psycholog',
    '环境': 'environment', '可持续': 'sustainability', 'esg': 'esg', '房地产': 'real estate', '物业': 'property',
}

FX_DEFAULT = {'asof': '2026-12-15', 'base': 'SGD', 'rates': {'SGD': 1, 'CNY': 5.15, 'HKD': 6.04}}

def strip_alias_parts(name):
    """'National University Of Singapore (NUS)' -> ['National University Of Singapore', 'NUS']"""
    out = []
    inner = re.findall(r'\(([^()]*)\)', name)
    outer = re.sub(r'\([^()]*\)', ' ', name)
    outer = re.sub(r'\s+', ' ', outer).strip(' -,')
    if outer:
        out.append(outer)
    out += [s.strip() for s in inner if s.strip()]
    for part in list(out):
        if part.lower().startswith('the '):
            out.append(part[4:])
    return out

def toptier_json():
    a = []
    for name, country, extra in toptier.GROUP_A:
        al = strip_alias_parts(name) + extra
        a.append([name, country, sorted(set(al), key=al.index)])
    b = []
    for name, country, extra, fac in toptier.GROUP_B:
        al = strip_alias_parts(name) + extra
        b.append([name, country, sorted(set(al), key=al.index), fac])
    ihl = [[n, al] for n, al in toptier.IHL]
    return {'asof': toptier.ASOF, 'a': a, 'b': b, 'ihl': ihl,
            'src': 'https://www.mom.gov.sg/-/media/mom/documents/work-passes-and-permits/compass/compass-c2-list-of-top-tier-institutions-upcoming.pdf'}

def main():
    progs = programmes.build()
    for p in progs:
        p['bar'] = bars.bar_for(p)
        # NIE programmes for practising teachers: only education jobs, and a teaching background is required
        if p.get('fac') == 'NIE' and re.search(r'for teachers|for educators|education experience', p.get('note') or ''):
            p['bg'], p['fields'] = 'edu', [10]
        # RSIS (international affairs): public service first
        if p.get('fac') == 'RSIS':
            p['fields'] = [30, 7]
    progs += [dict(e) for e in bars.EXTRA]
    keep = ['id', 'uni', 'code', 'name', 'fac', 'fields', 'months', 'fee', 'fee_cur', 'fee_year', 'ielts', 'ielts_src', 'test', 'test_note', 'work',
            'bg', 'intake', 'apply', 'lang', 'url', 'note', 'emp', 'sg_share', 'bar', 'opt']
    plist = [{k: p[k] for k in keep if p.get(k) not in (None, '') or k in ('fee', 'ielts', 'work', 'months')} for p in progs]
    data = {
        'built': date.today().isoformat(),
        'programmes_asof': '2026-12-22',
        'cats': [list(c) for c in CATS],
        'groups': [list(g) for g in GROUPS],
        'langs': [list(l) for l in LANGS],
        'certs': [list(c) for c in CERTS],
        'kw_zh': KW_ZH,
        'fx': FX_DEFAULT,
        'toptier': toptier_json(),
        'tiers': tiers.export(),
        'programmes': plist,
    }
    out = os.path.join(HERE, '..', 'data', 'static.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
    print('wrote', out, os.path.getsize(out), 'bytes;', len(plist), 'programmes;', len(data['toptier']['a']), '+', len(data['toptier']['b']), 'top-tier institutions')

if __name__ == '__main__':
    main()
