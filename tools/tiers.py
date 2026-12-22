# Undergraduate school tiers used to estimate master's admission chances.
# China: the government lists (985 = 39, 211 = 112, 双一流 second round 2022), plus Sino-foreign campuses.
# Elsewhere: approximate bands from the major world rankings (t1 about the top 100, t2 about 100-350,
# t3 about 350-800, t4 beyond that or little known). Institutions on MOM's COMPASS top-tier list that are not
# listed here count as t1 (Group A) or t2 (Group B). A degree taught by a Singapore private institution or at an
# overseas branch campus counts one band lower than the awarding university.
# Bonus (in 100-point "average mark" terms) that each tier adds when compared with a programme's bar, which is
# set for a graduate of an ordinary Chinese university (双非):
TIER_BONUS = {'c9': 8, '985': 6, '211': 4, 'dfc': 3, 'cn': 0, 't1': 7, 't2': 4, 't3': 1, 't4': -1, 'pei': -2}
TIER_LABEL = {
    'c9': ('China C9 (top 985)', '国内 C9（顶尖 985）'), '985': ('China 985', '国内 985'), '211': ('China 211', '国内 211'),
    'dfc': ('China Double First-Class (双一流)', '国内双一流'), 'cn': ('Other Chinese university (not 985/211/双一流)', '国内双非本科'),
    't1': ('World top ~100', '海外世界前 100 左右'), 't2': ('World ~100-350', '海外世界排名约 100–350'),
    't3': ('World ~350-800', '海外世界排名约 350–800'), 't4': ('Lower-ranked or little-known university', '排名较低或知名度低的大学'),
    'pei': ('Singapore private institution', '新加坡私立院校'),
}
STEP_DOWN = {'c9': '985', '985': '211', '211': 'dfc', 'dfc': 'cn', 'cn': 'cn', 't1': 't2', 't2': 't3', 't3': 't4', 't4': 't4', 'pei': 'pei'}

C9 = [('北京大学', 'Peking University', 'PKU'), ('清华大学', 'Tsinghua University'), ('复旦大学', 'Fudan University'),
      ('上海交通大学', 'Shanghai Jiao Tong University', 'SJTU'), ('浙江大学', 'Zhejiang University', 'ZJU'), ('南京大学', 'Nanjing University'),
      ('中国科学技术大学', 'University of Science and Technology of China', 'USTC'), ('哈尔滨工业大学', 'Harbin Institute of Technology', 'HIT'),
      ('西安交通大学', "Xi'an Jiaotong University", 'Xian Jiaotong University', 'XJTU')]
U985 = [('中国人民大学', 'Renmin University of China'), ('北京航空航天大学', 'Beihang University', 'Beijing University of Aeronautics and Astronautics'),
        ('北京理工大学', 'Beijing Institute of Technology'), ('中国农业大学', 'China Agricultural University'), ('北京师范大学', 'Beijing Normal University'),
        ('中央民族大学', 'Minzu University of China'), ('南开大学', 'Nankai University'), ('天津大学', 'Tianjin University'),
        ('大连理工大学', 'Dalian University of Technology'), ('东北大学', 'Northeastern University China', 'Northeastern University (China)'),
        ('吉林大学', 'Jilin University'), ('同济大学', 'Tongji University'), ('华东师范大学', 'East China Normal University'),
        ('东南大学', 'Southeast University'), ('厦门大学', 'Xiamen University'), ('山东大学', 'Shandong University'),
        ('中国海洋大学', 'Ocean University of China'), ('武汉大学', 'Wuhan University'), ('华中科技大学', 'Huazhong University of Science and Technology', 'HUST'),
        ('湖南大学', 'Hunan University'), ('中南大学', 'Central South University'), ('中山大学', 'Sun Yat-sen University', 'Sun Yat-Sen University'),
        ('华南理工大学', 'South China University of Technology', 'SCUT'), ('四川大学', 'Sichuan University'),
        ('电子科技大学', 'University of Electronic Science and Technology of China', 'UESTC'), ('重庆大学', 'Chongqing University'),
        ('西北工业大学', 'Northwestern Polytechnical University'), ('西北农林科技大学', 'Northwest A&F University', 'Northwest A and F University'),
        ('兰州大学', 'Lanzhou University'), ('国防科技大学', 'National University of Defense Technology')]
U211 = [('北京交通大学', 'Beijing Jiaotong University'), ('北京工业大学', 'Beijing University of Technology'), ('北京科技大学', 'University of Science and Technology Beijing'),
        ('北京化工大学', 'Beijing University of Chemical Technology'), ('北京邮电大学', 'Beijing University of Posts and Telecommunications', 'BUPT'),
        ('北京林业大学', 'Beijing Forestry University'), ('北京中医药大学', 'Beijing University of Chinese Medicine'), ('北京外国语大学', 'Beijing Foreign Studies University'),
        ('中国传媒大学', 'Communication University of China'), ('中央财经大学', 'Central University of Finance and Economics', 'CUFE'),
        ('对外经济贸易大学', 'University of International Business and Economics', 'UIBE'), ('北京体育大学', 'Beijing Sport University'),
        ('中央音乐学院', 'Central Conservatory of Music'), ('中国政法大学', 'China University of Political Science and Law'),
        ('华北电力大学', 'North China Electric Power University'), ('中国矿业大学', 'China University of Mining and Technology'),
        ('中国石油大学', 'China University of Petroleum'), ('中国地质大学', 'China University of Geosciences'), ('天津医科大学', 'Tianjin Medical University'),
        ('河北工业大学', 'Hebei University of Technology'), ('太原理工大学', 'Taiyuan University of Technology'), ('内蒙古大学', 'Inner Mongolia University'),
        ('辽宁大学', 'Liaoning University'), ('大连海事大学', 'Dalian Maritime University'), ('延边大学', 'Yanbian University'),
        ('东北师范大学', 'Northeast Normal University'), ('哈尔滨工程大学', 'Harbin Engineering University'), ('东北农业大学', 'Northeast Agricultural University'),
        ('东北林业大学', 'Northeast Forestry University'), ('华东理工大学', 'East China University of Science and Technology'), ('东华大学', 'Donghua University'),
        ('上海外国语大学', 'Shanghai International Studies University'), ('上海财经大学', 'Shanghai University of Finance and Economics', 'SUFE'),
        ('上海大学', 'Shanghai University'), ('海军军医大学', 'Naval Medical University', '第二军医大学'), ('苏州大学', 'Soochow University'),
        ('南京航空航天大学', 'Nanjing University of Aeronautics and Astronautics'), ('南京理工大学', 'Nanjing University of Science and Technology'),
        ('河海大学', 'Hohai University'), ('江南大学', 'Jiangnan University'), ('南京农业大学', 'Nanjing Agricultural University'),
        ('中国药科大学', 'China Pharmaceutical University'), ('南京师范大学', 'Nanjing Normal University'), ('安徽大学', 'Anhui University'),
        ('合肥工业大学', 'Hefei University of Technology'), ('福州大学', 'Fuzhou University'), ('南昌大学', 'Nanchang University'), ('郑州大学', 'Zhengzhou University'),
        ('武汉理工大学', 'Wuhan University of Technology'), ('华中农业大学', 'Huazhong Agricultural University'), ('华中师范大学', 'Central China Normal University'),
        ('中南财经政法大学', 'Zhongnan University of Economics and Law'), ('湖南师范大学', 'Hunan Normal University'), ('暨南大学', 'Jinan University'),
        ('华南师范大学', 'South China Normal University'), ('广西大学', 'Guangxi University'), ('海南大学', 'Hainan University'),
        ('西南交通大学', 'Southwest Jiaotong University'), ('四川农业大学', 'Sichuan Agricultural University'),
        ('西南财经大学', 'Southwestern University of Finance and Economics', 'SWUFE'), ('西南大学', 'Southwest University'), ('贵州大学', 'Guizhou University'),
        ('云南大学', 'Yunnan University'), ('西藏大学', 'Tibet University'), ('西北大学', 'Northwest University'), ('西安电子科技大学', 'Xidian University'),
        ('长安大学', "Chang'an University", 'Changan University'), ('陕西师范大学', 'Shaanxi Normal University'), ('空军军医大学', 'Air Force Medical University', '第四军医大学'),
        ('青海大学', 'Qinghai University'), ('宁夏大学', 'Ningxia University'), ('新疆大学', 'Xinjiang University'), ('石河子大学', 'Shihezi University'),
        # Sino-foreign campuses whose degrees come from well-ranked universities: treated like 211
        ('西交利物浦大学', "Xi'an Jiaotong-Liverpool University", 'Xian Jiaotong Liverpool University', 'XJTLU'),
        ('宁波诺丁汉大学', 'University of Nottingham Ningbo China', 'Nottingham Ningbo', 'UNNC')]
DFC = [('首都师范大学', 'Capital Normal University'), ('外交学院', 'China Foreign Affairs University'), ('中国人民公安大学', "People's Public Security University of China"),
       ('中国音乐学院', 'China Conservatory of Music'), ('中央美术学院', 'Central Academy of Fine Arts'), ('中央戏剧学院', 'Central Academy of Drama'),
       ('中国科学院大学', 'University of Chinese Academy of Sciences', 'UCAS'), ('北京协和医学院', 'Peking Union Medical College'),
       ('天津工业大学', 'Tiangong University'), ('天津中医药大学', 'Tianjin University of Traditional Chinese Medicine'), ('山西大学', 'Shanxi University'),
       ('上海科技大学', 'ShanghaiTech University'), ('上海海洋大学', 'Shanghai Ocean University'), ('上海中医药大学', 'Shanghai University of Traditional Chinese Medicine'),
       ('上海体育大学', 'Shanghai University of Sport'), ('上海音乐学院', 'Shanghai Conservatory of Music'), ('南京邮电大学', 'Nanjing University of Posts and Telecommunications'),
       ('南京信息工程大学', 'Nanjing University of Information Science and Technology'), ('南京林业大学', 'Nanjing Forestry University'),
       ('南京医科大学', 'Nanjing Medical University'), ('南京中医药大学', 'Nanjing University of Chinese Medicine'), ('中国美术学院', 'China Academy of Art'),
       ('宁波大学', 'Ningbo University'), ('河南大学', 'Henan University'), ('湘潭大学', 'Xiangtan University'),
       ('南方科技大学', 'Southern University of Science and Technology', 'SUSTech'), ('华南农业大学', 'South China Agricultural University'),
       ('广州医科大学', 'Guangzhou Medical University'), ('广州中医药大学', 'Guangzhou University of Chinese Medicine'), ('成都理工大学', 'Chengdu University of Technology'),
       ('西南石油大学', 'Southwest Petroleum University'), ('成都中医药大学', 'Chengdu University of Traditional Chinese Medicine')]
CN_TOP_COOP = [('上海纽约大学', 'NYU Shanghai', 'New York University Shanghai'), ('昆山杜克大学', 'Duke Kunshan University'),
               ('香港中文大学（深圳）', 'The Chinese University of Hong Kong, Shenzhen', 'CUHK-Shenzhen', 'CUHK Shenzhen', '香港中文大学(深圳)', '香港中文大学深圳', '港中深')]

# Overseas and Singapore: (name, country, tier, aliases...)
INTL = [
    # Singapore
    ('National University of Singapore', 'Singapore', 't1', 'NUS', '新加坡国立大学'), ('Nanyang Technological University', 'Singapore', 't1', 'NTU', '南洋理工大学'),
    ('Singapore Management University', 'Singapore', 't2', 'SMU', '新加坡管理大学'), ('Singapore University of Technology and Design', 'Singapore', 't2', 'SUTD', '新加坡科技设计大学'),
    ('Singapore Institute of Technology', 'Singapore', 't3', 'SIT', '新加坡理工大学'), ('Singapore University of Social Sciences', 'Singapore', 't3', 'SUSS', 'UniSIM', 'SIM University', '新加坡新跃社科大学', '新跃社科大学'),
    # Australia
    ('University of Melbourne', 'Australia', 't1', 'Melbourne University', '墨尔本大学'), ('University of Sydney', 'Australia', 't1', 'Sydney University', '悉尼大学'),
    ('Australian National University', 'Australia', 't1', 'ANU', '澳大利亚国立大学'), ('University of New South Wales', 'Australia', 't1', 'UNSW', '新南威尔士大学'),
    ('University of Queensland', 'Australia', 't1', 'UQ', '昆士兰大学'), ('Monash University', 'Australia', 't1', 'Monash', '莫纳什大学'),
    ('University of Western Australia', 'Australia', 't1', 'UWA', '西澳大学'), ('University of Adelaide', 'Australia', 't1', 'Adelaide University', '阿德莱德大学'),
    ('University of Technology Sydney', 'Australia', 't1', 'UTS', '悉尼科技大学'), ('Macquarie University', 'Australia', 't2', 'Macquarie', '麦考瑞大学'),
    ('RMIT University', 'Australia', 't2', 'RMIT', 'Royal Melbourne Institute of Technology', '皇家墨尔本理工大学'), ('Curtin University', 'Australia', 't2', 'Curtin', '科廷大学'),
    ('Queensland University of Technology', 'Australia', 't2', 'QUT', '昆士兰科技大学'), ('University of Wollongong', 'Australia', 't2', 'UOW', 'Wollongong', '卧龙岗大学'),
    ('University of Newcastle', 'Australia', 't2', 'Newcastle Australia', '纽卡斯尔大学'), ('Deakin University', 'Australia', 't2', 'Deakin', '迪肯大学'),
    ('Griffith University', 'Australia', 't2', 'Griffith', '格里菲斯大学'), ('La Trobe University', 'Australia', 't2', '拉筹伯大学'),
    ('Swinburne University of Technology', 'Australia', 't2', 'Swinburne', '斯威本科技大学'), ('University of Tasmania', 'Australia', 't2', '塔斯马尼亚大学'),
    ('Western Sydney University', 'Australia', 't2', '西悉尼大学'), ('University of South Australia', 'Australia', 't3', 'UniSA', '南澳大学'),
    ('Flinders University', 'Australia', 't3', '弗林德斯大学'), ('James Cook University', 'Australia', 't3', 'JCU', '詹姆斯库克大学'),
    ('Murdoch University', 'Australia', 't3', '莫道克大学'), ('Edith Cowan University', 'Australia', 't3', 'ECU', '埃迪斯科文大学'),
    ('Charles Darwin University', 'Australia', 't3'), ('Victoria University', 'Australia', 't3'), ('University of Canberra', 'Australia', 't3', '堪培拉大学'),
    ('Southern Cross University', 'Australia', 't3'), ('Central Queensland University', 'Australia', 't3', 'CQUniversity'), ('University of Southern Queensland', 'Australia', 't3', 'UniSQ'),
    ('Australian Catholic University', 'Australia', 't3'), ('Bond University', 'Australia', 't3', '邦德大学'), ('Charles Sturt University', 'Australia', 't3'),
    ('University of New England', 'Australia', 't3'), ('Federation University', 'Australia', 't4'), ('Torrens University', 'Australia', 't4'),
    # United Kingdom
    ('University of Oxford', 'UK', 't1', 'Oxford', '牛津大学'), ('University of Cambridge', 'UK', 't1', 'Cambridge', '剑桥大学'), ('Imperial College London', 'UK', 't1', 'Imperial', '帝国理工学院'),
    ('University College London', 'UK', 't1', 'UCL', '伦敦大学学院'), ('London School of Economics and Political Science', 'UK', 't1', 'LSE', 'London School of Economics', '伦敦政治经济学院'),
    ('University of Edinburgh', 'UK', 't1', '爱丁堡大学'), ('University of Manchester', 'UK', 't1', '曼彻斯特大学'), ("King's College London", 'UK', 't1', 'KCL', '伦敦国王学院'),
    ('University of Bristol', 'UK', 't1', '布里斯托大学'), ('University of Warwick', 'UK', 't1', 'Warwick', '华威大学'), ('University of Glasgow', 'UK', 't1', '格拉斯哥大学'),
    ('Durham University', 'UK', 't1', '杜伦大学'), ('University of Birmingham', 'UK', 't1', '伯明翰大学'), ('University of Southampton', 'UK', 't1', '南安普顿大学'),
    ('University of Leeds', 'UK', 't1', '利兹大学'), ('University of Sheffield', 'UK', 't1', '谢菲尔德大学'), ('University of St Andrews', 'UK', 't1', 'St Andrews', '圣安德鲁斯大学'),
    ('University of Nottingham', 'UK', 't1', '诺丁汉大学'), ('Queen Mary University of London', 'UK', 't2', 'QMUL', '伦敦玛丽女王大学'), ('Newcastle University', 'UK', 't2', '纽卡斯尔大学（英国）'),
    ('University of Exeter', 'UK', 't2', '埃克塞特大学'), ('Lancaster University', 'UK', 't2', '兰卡斯特大学'), ('University of Bath', 'UK', 't2', '巴斯大学'),
    ('University of Liverpool', 'UK', 't2', '利物浦大学'), ('University of York', 'UK', 't2', '约克大学'), ('Cardiff University', 'UK', 't2', '卡迪夫大学'),
    ('Loughborough University', 'UK', 't2', '拉夫堡大学'), ('University of Aberdeen', 'UK', 't2', '阿伯丁大学'), ('University of Reading', 'UK', 't2', '雷丁大学'),
    ('University of Leicester', 'UK', 't2', '莱斯特大学'), ('University of Sussex', 'UK', 't2', '萨塞克斯大学'), ('University of Surrey', 'UK', 't2', '萨里大学'),
    ("Queen's University Belfast", 'UK', 't2', '贝尔法斯特女王大学'), ('University of Strathclyde', 'UK', 't2', '思克莱德大学'), ('Heriot-Watt University', 'UK', 't2', 'Heriot Watt', '赫瑞瓦特大学'),
    ('University of East Anglia', 'UK', 't2', 'UEA', '东英吉利大学'), ('University of Dundee', 'UK', 't2', '邓迪大学'), ('Royal Holloway, University of London', 'UK', 't2', 'Royal Holloway'),
    ('City St George\'s, University of London', 'UK', 't2', 'City University London', 'City, University of London'), ('University of London', 'UK', 't2', '伦敦大学'),
    ('Brunel University London', 'UK', 't3', 'Brunel'), ('University of Essex', 'UK', 't3', '埃塞克斯大学'), ('University of Kent', 'UK', 't3', '肯特大学'),
    ('Swansea University', 'UK', 't3', '斯旺西大学'), ('Aston University', 'UK', 't3', '阿斯顿大学'), ('University of Stirling', 'UK', 't3', '斯特灵大学'),
    ('Coventry University', 'UK', 't3', '考文垂大学'), ('Northumbria University', 'UK', 't3', '诺森比亚大学'), ('University of Portsmouth', 'UK', 't3', '朴茨茅斯大学'),
    ('Oxford Brookes University', 'UK', 't3', '牛津布鲁克斯大学'), ('Nottingham Trent University', 'UK', 't3', '诺丁汉特伦特大学'), ('Manchester Metropolitan University', 'UK', 't3', '曼彻斯特城市大学'),
    ('University of Plymouth', 'UK', 't3'), ('University of Hull', 'UK', 't3', '赫尔大学'), ('Keele University', 'UK', 't3'), ('Ulster University', 'UK', 't3'),
    ('Sheffield Hallam University', 'UK', 't3'), ('University of Westminster', 'UK', 't3'), ('University of Greenwich', 'UK', 't3'), ('University of Hertfordshire', 'UK', 't3'),
    ('De Montfort University', 'UK', 't3'), ('Bournemouth University', 'UK', 't3'), ('University of Huddersfield', 'UK', 't3'), ('University of Bradford', 'UK', 't3'),
    ('University of Salford', 'UK', 't3'), ('Edinburgh Napier University', 'UK', 't3'), ('Anglia Ruskin University', 'UK', 't3'), ('Liverpool John Moores University', 'UK', 't3'),
    ('University of Brighton', 'UK', 't3'), ('Kingston University', 'UK', 't3'), ('Robert Gordon University', 'UK', 't3'), ('Glasgow Caledonian University', 'UK', 't3'),
    ('Birmingham City University', 'UK', 't4'), ('Middlesex University', 'UK', 't4'), ('Teesside University', 'UK', 't4'), ('University of Sunderland', 'UK', 't4'),
    ('University of Northampton', 'UK', 't4'), ('University of Bedfordshire', 'UK', 't4'), ('University of East London', 'UK', 't4'), ('London Metropolitan University', 'UK', 't4'),
    ('University of Wolverhampton', 'UK', 't4'), ('London South Bank University', 'UK', 't4'), ('Cardiff Metropolitan University', 'UK', 't4'), ('Abertay University', 'UK', 't4'),
    # Malaysia
    ('Universiti Malaya', 'Malaysia', 't1', 'University of Malaya', 'UM Malaysia', '马来亚大学'), ('Universiti Kebangsaan Malaysia', 'Malaysia', 't2', 'UKM', 'National University of Malaysia', '马来西亚国民大学'),
    ('Universiti Sains Malaysia', 'Malaysia', 't2', 'USM', '马来西亚理科大学'), ('Universiti Putra Malaysia', 'Malaysia', 't2', 'UPM', '马来西亚博特拉大学'),
    ('Universiti Teknologi Malaysia', 'Malaysia', 't2', 'UTM', '马来西亚理工大学'), ("Taylor's University", 'Malaysia', 't2', 'Taylors University', '泰莱大学'),
    ('UCSI University', 'Malaysia', 't2', 'UCSI', '思特雅大学'), ('Universiti Teknologi PETRONAS', 'Malaysia', 't2', 'UTP'),
    ('Sunway University', 'Malaysia', 't3', '双威大学'), ('Universiti Teknologi MARA', 'Malaysia', 't3', 'UiTM', '玛拉工艺大学'), ('Multimedia University', 'Malaysia', 't3', 'MMU', '多媒体大学'),
    ('Universiti Tunku Abdul Rahman', 'Malaysia', 't3', 'UTAR', '拉曼大学'), ('International Islamic University Malaysia', 'Malaysia', 't3', 'IIUM'),
    ('Universiti Malaysia Sarawak', 'Malaysia', 't3', 'UNIMAS'), ('Universiti Malaysia Sabah', 'Malaysia', 't3', 'UMS'), ('Universiti Utara Malaysia', 'Malaysia', 't3', 'UUM'),
    ('Xiamen University Malaysia', 'Malaysia', 't3', 'XMUM', '厦门大学马来西亚分校'), ('Asia Pacific University of Technology and Innovation', 'Malaysia', 't4', 'APU'),
    ('HELP University', 'Malaysia', 't4'), ('INTI International University', 'Malaysia', 't4', 'INTI'), ('SEGi University', 'Malaysia', 't4', 'SEGi'),
    ('Limkokwing University of Creative Technology', 'Malaysia', 't4', 'Limkokwing'), ('Tunku Abdul Rahman University of Management and Technology', 'Malaysia', 't4', 'TAR UMT', 'TARUC'),
    # Hong Kong, Macau, Taiwan
    ('The University of Hong Kong', 'Hong Kong', 't1', 'HKU', '香港大学'), ('The Chinese University of Hong Kong', 'Hong Kong', 't1', 'CUHK', '香港中文大学'),
    ('The Hong Kong University of Science and Technology', 'Hong Kong', 't1', 'HKUST', '香港科技大学'), ('The Hong Kong Polytechnic University', 'Hong Kong', 't1', 'PolyU', '香港理工大学'),
    ('City University of Hong Kong', 'Hong Kong', 't1', 'CityU', '香港城市大学'), ('Hong Kong Baptist University', 'Hong Kong', 't2', 'HKBU', '香港浸会大学'),
    ('Lingnan University', 'Hong Kong', 't3', '岭南大学'), ('The Education University of Hong Kong', 'Hong Kong', 't3', 'EdUHK', '香港教育大学'),
    ('Hong Kong Metropolitan University', 'Hong Kong', 't4', 'HKMU', '香港都会大学'), ('The Hang Seng University of Hong Kong', 'Hong Kong', 't4', '香港恒生大学'),
    ('University of Macau', 'Macau', 't2', '澳门大学'), ('Macau University of Science and Technology', 'Macau', 't3', 'MUST', '澳门科技大学'), ('City University of Macau', 'Macau', 't4', '澳门城市大学'),
    ('National Taiwan University', 'Taiwan', 't1', 'NTU Taiwan', '台湾大学', '國立臺灣大學'), ('National Tsing Hua University', 'Taiwan', 't2', 'NTHU', '清华大学（台湾）', '國立清華大學'),
    ('National Cheng Kung University', 'Taiwan', 't2', 'NCKU', '成功大学'), ('National Yang Ming Chiao Tung University', 'Taiwan', 't2', 'NYCU', '阳明交通大学'),
    ('National Taiwan University of Science and Technology', 'Taiwan', 't2', 'NTUST', '台湾科技大学'), ('National Chengchi University', 'Taiwan', 't3', 'NCCU', '政治大学'),
    ('National Taiwan Normal University', 'Taiwan', 't3', 'NTNU', '台湾师范大学'), ('National Central University', 'Taiwan', 't3', '中央大学（台湾）'),
    ('National Sun Yat-sen University', 'Taiwan', 't3', 'NSYSU', '中山大学（台湾）'), ('National Chung Hsing University', 'Taiwan', 't3', '中兴大学'),
    ('Chang Gung University', 'Taiwan', 't3'), ('Taipei Medical University', 'Taiwan', 't3'), ('Fu Jen Catholic University', 'Taiwan', 't4', '辅仁大学'),
    ('Tamkang University', 'Taiwan', 't4', '淡江大学'), ('Feng Chia University', 'Taiwan', 't4', '逢甲大学'), ('Yuan Ze University', 'Taiwan', 't4'),
    # Korea, Japan
    ('Seoul National University', 'South Korea', 't1', 'SNU', '首尔大学'), ('KAIST', 'South Korea', 't1', 'Korea Advanced Institute of Science and Technology'),
    ('Yonsei University', 'South Korea', 't1', '延世大学'), ('Korea University', 'South Korea', 't1', '高丽大学'), ('POSTECH', 'South Korea', 't1', 'Pohang University of Science and Technology'),
    ('Sungkyunkwan University', 'South Korea', 't1', 'SKKU', '成均馆大学'), ('Hanyang University', 'South Korea', 't2', '汉阳大学'), ('Kyung Hee University', 'South Korea', 't2', '庆熙大学'),
    ('Sogang University', 'South Korea', 't2', '西江大学'), ('Ewha Womans University', 'South Korea', 't2', '梨花女子大学'), ('UNIST', 'South Korea', 't2', 'Ulsan National Institute of Science and Technology'),
    ('Chung-Ang University', 'South Korea', 't2', '中央大学（韩国）'), ('Kyungpook National University', 'South Korea', 't3'), ('Pusan National University', 'South Korea', 't3', '釜山大学'),
    ('Konkuk University', 'South Korea', 't3', '建国大学'), ('Dongguk University', 'South Korea', 't3', '东国大学'), ('Hankuk University of Foreign Studies', 'South Korea', 't3', 'HUFS'),
    ('Inha University', 'South Korea', 't3'), ('Ajou University', 'South Korea', 't3'),
    ('University of Tokyo', 'Japan', 't1', '东京大学'), ('Kyoto University', 'Japan', 't1', '京都大学'), ('Osaka University', 'Japan', 't1', '大阪大学'), ('Tohoku University', 'Japan', 't1', '东北大学（日本）'),
    ('Institute of Science Tokyo', 'Japan', 't1', 'Tokyo Institute of Technology', 'Tokyo Tech', '东京工业大学'), ('Nagoya University', 'Japan', 't1', '名古屋大学'),
    ('Kyushu University', 'Japan', 't1', '九州大学'), ('Hokkaido University', 'Japan', 't1', '北海道大学'), ('Keio University', 'Japan', 't1', '庆应义塾大学'), ('Waseda University', 'Japan', 't1', '早稻田大学'),
    ('Kobe University', 'Japan', 't2', '神户大学'), ('University of Tsukuba', 'Japan', 't2', '筑波大学'), ('Hitotsubashi University', 'Japan', 't2', '一桥大学'), ('Hiroshima University', 'Japan', 't2', '广岛大学'),
    ('Sophia University', 'Japan', 't3', '上智大学'), ('Ritsumeikan University', 'Japan', 't3', '立命馆大学'), ('Ritsumeikan Asia Pacific University', 'Japan', 't3', 'APU Japan', '立命馆亚洲太平洋大学'),
    ('Meiji University', 'Japan', 't3', '明治大学'), ('Doshisha University', 'Japan', 't3', '同志社大学'), ('Chiba University', 'Japan', 't3', '千叶大学'), ('Okayama University', 'Japan', 't3'),
    ('Kanazawa University', 'Japan', 't3'), ('Yokohama National University', 'Japan', 't3', '横滨国立大学'), ('Tokyo Metropolitan University', 'Japan', 't3'), ('Osaka Metropolitan University', 'Japan', 't3'),
    # India, Indonesia, Vietnam, Philippines, Thailand, South Asia, Myanmar
    ('Indian Institute of Science', 'India', 't1', 'IISc'), ('Indian Institute of Technology', 'India', 't1', 'IIT', 'IIT Bombay', 'IIT Delhi', 'IIT Madras', 'IIT Kharagpur', 'IIT Kanpur', 'IIT Roorkee', 'IIT Guwahati'),
    ('University of Delhi', 'India', 't3', 'Delhi University'), ('Birla Institute of Technology and Science, Pilani', 'India', 't3', 'BITS Pilani', 'BITS'), ('Anna University', 'India', 't3'),
    ('Jawaharlal Nehru University', 'India', 't3', 'JNU'), ('Jadavpur University', 'India', 't3'), ('Vellore Institute of Technology', 'India', 't3', 'VIT'),
    ('Manipal Academy of Higher Education', 'India', 't3', 'Manipal University', 'Manipal'), ('University of Calcutta', 'India', 't3'), ('University of Mumbai', 'India', 't3'),
    ('University of Hyderabad', 'India', 't3'), ('Banaras Hindu University', 'India', 't3', 'BHU'), ('Aligarh Muslim University', 'India', 't3'), ('Chandigarh University', 'India', 't3'),
    ('National Institute of Technology', 'India', 't3', 'NIT Trichy', 'NIT'), ('Savitribai Phule Pune University', 'India', 't3', 'University of Pune'),
    ('Amity University', 'India', 't4'), ('SRM Institute of Science and Technology', 'India', 't4', 'SRM University'), ('Lovely Professional University', 'India', 't4', 'LPU'),
    ('Symbiosis International University', 'India', 't4', 'Symbiosis'), ('Christ University', 'India', 't4'),
    ('Universitas Indonesia', 'Indonesia', 't2', 'University of Indonesia', 'UI'), ('Institut Teknologi Bandung', 'Indonesia', 't2', 'ITB', 'Bandung Institute of Technology'),
    ('Universitas Gadjah Mada', 'Indonesia', 't2', 'Gadjah Mada University', 'UGM'), ('Universitas Airlangga', 'Indonesia', 't3', 'Airlangga University'),
    ('IPB University', 'Indonesia', 't3', 'Bogor Agricultural University'), ('Institut Teknologi Sepuluh Nopember', 'Indonesia', 't3', 'ITS Surabaya'),
    ('Universitas Padjadjaran', 'Indonesia', 't3'), ('Universitas Diponegoro', 'Indonesia', 't3'), ('Universitas Brawijaya', 'Indonesia', 't3'),
    ('Bina Nusantara University', 'Indonesia', 't3', 'BINUS'), ('Telkom University', 'Indonesia', 't3'), ('Universitas Pelita Harapan', 'Indonesia', 't4', 'UPH'),
    ('Universitas Trisakti', 'Indonesia', 't4'), ('Universitas Prasetiya Mulya', 'Indonesia', 't4'),
    ('Vietnam National University, Hanoi', 'Vietnam', 't3', 'VNU Hanoi'), ('Vietnam National University Ho Chi Minh City', 'Vietnam', 't3', 'VNU HCM', 'VNU-HCM'),
    ('Hanoi University of Science and Technology', 'Vietnam', 't3', 'HUST Vietnam'), ('Ton Duc Thang University', 'Vietnam', 't3'), ('Duy Tan University', 'Vietnam', 't3'),
    ('University of Economics Ho Chi Minh City', 'Vietnam', 't3', 'UEH'), ('Foreign Trade University', 'Vietnam', 't4', 'FTU'), ('National Economics University', 'Vietnam', 't4', 'NEU'),
    ('FPT University', 'Vietnam', 't4'), ('Hue University', 'Vietnam', 't4'),
    ('University of the Philippines', 'Philippines', 't3', 'UP Diliman'), ('Ateneo de Manila University', 'Philippines', 't3', 'Ateneo'), ('De La Salle University', 'Philippines', 't3', 'DLSU'),
    ('University of Santo Tomas', 'Philippines', 't3', 'UST Manila'), ('Mapua University', 'Philippines', 't4'),
    ('Chulalongkorn University', 'Thailand', 't2', '朱拉隆功大学'), ('Mahidol University', 'Thailand', 't2', '玛希隆大学'), ('Thammasat University', 'Thailand', 't3', '法政大学'),
    ('Chiang Mai University', 'Thailand', 't3', '清迈大学'), ("King Mongkut's University of Technology Thonburi", 'Thailand', 't3', 'KMUTT'), ('Kasetsart University', 'Thailand', 't3', '农业大学（泰国）'),
    ('Khon Kaen University', 'Thailand', 't3'), ('Prince of Songkla University', 'Thailand', 't3'), ('Asian Institute of Technology', 'Thailand', 't3', 'AIT'),
    ('Bangladesh University of Engineering and Technology', 'Bangladesh', 't3', 'BUET'), ('University of Dhaka', 'Bangladesh', 't4', 'Dhaka University'), ('BRAC University', 'Bangladesh', 't4'),
    ('North South University', 'Bangladesh', 't4'), ('National University of Sciences and Technology', 'Pakistan', 't3', 'NUST'), ('Lahore University of Management Sciences', 'Pakistan', 't3', 'LUMS'),
    ('Quaid-i-Azam University', 'Pakistan', 't3'), ('COMSATS University Islamabad', 'Pakistan', 't3', 'COMSATS'), ('University of Moratuwa', 'Sri Lanka', 't3'),
    ('University of Colombo', 'Sri Lanka', 't4'), ('University of Peradeniya', 'Sri Lanka', 't4'), ('Tribhuvan University', 'Nepal', 't4'), ('Kathmandu University', 'Nepal', 't4'),
    ('University of Yangon', 'Myanmar', 't4', 'Yangon University'), ('Yangon University of Economics', 'Myanmar', 't4'), ('Yangon Technological University', 'Myanmar', 't4'),
    # North America, New Zealand, Ireland (most top ones are already on MOM's list)
    ('Arizona State University', 'USA', 't2', 'ASU'), ('Pennsylvania State University', 'USA', 't2', 'Penn State'), ('Rutgers University', 'USA', 't2', 'Rutgers'),
    ('Michigan State University', 'USA', 't2'), ('Indiana University Bloomington', 'USA', 't2', 'Indiana University'), ('Virginia Tech', 'USA', 't2'), ('Texas A&M University', 'USA', 't2'),
    ('Northeastern University', 'USA', 't2', 'Northeastern University Boston'), ('University of California, Davis', 'USA', 't2', 'UC Davis'), ('University of California, Irvine', 'USA', 't2', 'UC Irvine'),
    ('University of California, Santa Barbara', 'USA', 't2', 'UC Santa Barbara', 'UCSB'), ('Ohio State University', 'USA', 't2'), ('University of Florida', 'USA', 't2'),
    ('University of Minnesota', 'USA', 't2'), ('Purdue University', 'USA', 't1'), ('Boston University', 'USA', 't1', 'BU'), ('University of Southern California', 'USA', 't1', 'USC'),
    ('New York University', 'USA', 't1', 'NYU'), ('University of Washington', 'USA', 't1'), ('University of Illinois Urbana-Champaign', 'USA', 't1', 'UIUC'),
    ('University of Alberta', 'Canada', 't1'), ('McMaster University', 'Canada', 't1'), ('University of Waterloo', 'Canada', 't1'), ('Université de Montréal', 'Canada', 't1', 'University of Montreal'),
    ('Western University', 'Canada', 't2', 'University of Western Ontario'), ("Queen's University", 'Canada', 't2', "Queen's University Canada"), ('University of Calgary', 'Canada', 't2'),
    ('University of Ottawa', 'Canada', 't2'), ('Simon Fraser University', 'Canada', 't2', 'SFU'), ('Dalhousie University', 'Canada', 't2'), ('York University', 'Canada', 't3'),
    ('Concordia University', 'Canada', 't3'), ('Carleton University', 'Canada', 't3'),
    ('University of Auckland', 'New Zealand', 't1', '奥克兰大学'), ('University of Otago', 'New Zealand', 't2', '奥塔哥大学'), ('Victoria University of Wellington', 'New Zealand', 't2'),
    ('University of Canterbury', 'New Zealand', 't2'), ('Massey University', 'New Zealand', 't3'), ('University of Waikato', 'New Zealand', 't3'), ('Auckland University of Technology', 'New Zealand', 't3', 'AUT'),
    ('Lincoln University', 'New Zealand', 't3'), ('Trinity College Dublin', 'Ireland', 't1'), ('University College Dublin', 'Ireland', 't2', 'UCD'),
]

# Singapore private institutions and partner-degree providers: their degrees count one band lower than the awarding
# university, or as 'pei' when the awarding university is not recognised.
PEI = ['Singapore Institute of Management', 'SIM Global Education', 'SIM GE', 'SIM', 'Kaplan', 'PSB Academy', 'MDIS', 'Management Development Institute of Singapore',
       'Amity Global Institute', 'Raffles College', 'East Asia Institute of Management', 'EASB', 'Navitas', 'Dimensions International College', 'ERC Institute',
       'SHRM College', 'Nanyang Institute of Management', 'LSBF', 'London School of Business and Finance', 'TMC Academy', 'BMC Academy', 'Informatics Academy',
       'Curtin Singapore', 'JCU Singapore', 'private institution', 'PEI', 'Singapore', '新加坡', '新加坡管理学院', '私立']
# overseas branch campuses: (word in the name, country of the campus); counts one band lower unless it is the university's own country
BRANCH = [('malaysia', 'Malaysia'), ('kuala lumpur', 'Malaysia'), ('sarawak', 'Malaysia'), ('johor', 'Malaysia'), ('马来西亚', 'Malaysia'),
          ('vietnam', 'Vietnam'), ('ho chi minh', 'Vietnam'), ('hanoi', 'Vietnam'), ('dubai', 'UAE'), ('abu dhabi', 'UAE'), ('ras al khaimah', 'UAE'),
          ('qatar', 'Qatar'), ('doha', 'Qatar'), ('mauritius', 'Mauritius'), ('sri lanka', 'Sri Lanka'), ('colombo', 'Sri Lanka'), ('indonesia', 'Indonesia'),
          ('jakarta', 'Indonesia'), ('uzbekistan', 'Uzbekistan'), ('tashkent', 'Uzbekistan'), ('ningbo', 'China'), ('suzhou', 'China'), ('china campus', 'China')]

# common short names Chinese applicants type (only ones that point to a single university)
ABBR = {'北京大学': ['北大'], '清华大学': ['清华'], '复旦大学': ['复旦'], '上海交通大学': ['上交', '上海交大', '交大'], '浙江大学': ['浙大'], '南京大学': ['南大'],
        '中国科学技术大学': ['中科大', '科大'], '哈尔滨工业大学': ['哈工大'], '西安交通大学': ['西交', '西安交大'], '中国人民大学': ['人大'], '北京航空航天大学': ['北航'],
        '北京理工大学': ['北理工', '北理'], '北京师范大学': ['北师大'], '天津大学': ['天大'], '大连理工大学': ['大工', '大连理工'], '吉林大学': ['吉大'],
        '华东师范大学': ['华东师大', '华师大'], '厦门大学': ['厦大'], '山东大学': ['山大'], '中国海洋大学': ['中海洋', '海大（青岛）'], '武汉大学': ['武大'],
        '华中科技大学': ['华科', '华中大'], '湖南大学': ['湖大'], '华南理工大学': ['华工', '华南理工'], '四川大学': ['川大'], '电子科技大学': ['电子科大', '成电'],
        '重庆大学': ['重大'], '西北工业大学': ['西工大'], '西北农林科技大学': ['西农'], '兰州大学': ['兰大'], '国防科技大学': ['国防科大'], '中山大学': ['中山大'],
        '北京交通大学': ['北交', '北交大'], '北京工业大学': ['北工大'], '北京科技大学': ['北科', '北科大'], '北京化工大学': ['北化'], '北京邮电大学': ['北邮'],
        '北京林业大学': ['北林'], '北京外国语大学': ['北外'], '中国传媒大学': ['中传'], '中央财经大学': ['央财', '中财'], '对外经济贸易大学': ['贸大', '对外经贸'],
        '中国政法大学': ['法大'], '华北电力大学': ['华电'], '中国矿业大学': ['矿大'], '中国石油大学': ['石大'], '中国地质大学': ['地大'], '河北工业大学': ['河工大'],
        '太原理工大学': ['太理'], '东北师范大学': ['东北师大'], '哈尔滨工程大学': ['哈工程'], '华东理工大学': ['华理'], '上海外国语大学': ['上外'], '上海财经大学': ['上财'],
        '上海大学': ['上大'], '苏州大学': ['苏大'], '南京航空航天大学': ['南航'], '南京理工大学': ['南理工'], '南京农业大学': ['南农'], '南京师范大学': ['南师大'],
        '安徽大学': ['安大'], '合肥工业大学': ['合工大'], '福州大学': ['福大'], '郑州大学': ['郑大'], '武汉理工大学': ['武理', '武汉理工'], '华中农业大学': ['华农（武汉）'],
        '华中师范大学': ['华中师大'], '中南财经政法大学': ['中南财大'], '湖南师范大学': ['湖师大'], '暨南大学': ['暨大'], '华南师范大学': ['华南师大'],
        '西南交通大学': ['西南交大'], '四川农业大学': ['川农'], '西南财经大学': ['西财'], '西安电子科技大学': ['西电'], '陕西师范大学': ['陕师大'], '新疆大学': ['新大'],
        '南方科技大学': ['南科大'], '上海科技大学': ['上科大'], '中国科学院大学': ['国科大']}

def export():
    al = lambda n: list(n[1:]) + ABBR.get(n[0], [])
    cn = [[n[0], 'c9', al(n)] for n in C9] + [[n[0], '985', al(n)] for n in U985 + CN_TOP_COOP] + \
         [[n[0], '211', al(n)] for n in U211] + [[n[0], 'dfc', al(n)] for n in DFC]
    intl = [[n[0], n[1], n[2], list(n[3:])] for n in INTL]
    return {'bonus': TIER_BONUS, 'label': TIER_LABEL, 'down': STEP_DOWN, 'cn': cn, 'intl': intl, 'pei': PEI, 'branch': [list(b) for b in BRANCH]}

if __name__ == '__main__':
    e = export()
    print(len(e['cn']), 'Chinese universities;', len(e['intl']), 'others')
