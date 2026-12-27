"""Corrections checked on the schools' own pages (27 December 2026). programmes.py applies them last; run this file to
apply them to data/static.json without rebuilding everything:  python3 tools/fixes.py

bg: whom the programme takes (BG in the page's code). comp = computing, engineering, maths or science with programming;
quant = a quantitative subject, business and economics included; build = architecture, engineering or construction.
fields: industries its graduates go to, by MyCareersFuture category id."""
import json
import pathlib

FIX = {
    # "computer science, computer engineering or a related discipline with solid mathematical training"
    # ntu.edu.sg/education/graduate-programme/master-of-science-in-artificial-intelligence (same wording for the next two)
    'ntu-master-of-science-in-artificial-intelligence-msai': {'bg': 'comp'},
    'ntu-master-of-science-in-data-science-msds': {'bg': 'comp'},
    'ntu-master-of-science-in-cybersecurity-applied-cybersecurity': {'bg': 'comp'},
    # a quantitative programme, finance included: ntu.edu.sg/spms/about-us/mathematics/grad/msc-in-cybersecurity-(applied-cryptography
    'ntu-master-of-science-in-cybersecurity-applied-cryptography': {'bg': 'quant'},
    # computer-related majors, or any discipline with 2 years of programming work
    # ntu.edu.sg/computing/admissions/graduate-programmes/detail/master-of-science-in-blockchain
    'ntu-master-of-science-in-blockchain': {'bg': 'comp'},
    # computing, or engineering/science with a strong IT part, or relevant work: ntu.edu.sg/education/graduate-programme/master-in-science-in-information-systems
    'ntu-master-of-science-in-information-systems-msis': {'bg': 'comp'},
    # quantitative discipline preferred: ntu.edu.sg/spms/about-us/mathematics/grad/msc-in-analytics
    'ntu-master-of-science-in-analytics': {'bg': 'math'},
    # any discipline, made for people already working: ntu.edu.sg/computing/admissions/graduate-programmes/master-of-computing-in-applied-ai
    'ntu-master-of-computing-in-applied-ai-mcaai': {'note': 'Made for working professionals from any field; 2 years of work experience is an advantage'},
    # science, engineering and applied mathematics: physics.nus.edu.sg/student/msc-ai-for-science-application
    'nus-msc-ai-for-science': {'bg': 'stem'},
    # quantitative subject such as maths, engineering, statistics, computer science, physics or economics: stat.nus.edu.sg
    'nus-msc-data-science-for-sustainability': {'bg': 'quant'},
    # science, engineering, computing or analytics, and programming: scale.nus.edu.sg
    'nus-msc-smart-industries-and-digital-transformation': {'bg': 'comp'},
    # engineering, computing, business studies or industrial design: cde.nus.edu.sg/idp
    'nus-msc-engineering-design-and-innovation': {'bg': 'any'},
    # business, economics, computing, maths, engineering, science or statistics preferred; a GRE/GMAT quantitative score for
    # degrees from outside NUS, NTU, SMU and SUTD: nusgs.nus.edu.sg/programmes/m-sc-in-business-analytics-coursework-2
    'nus-msc-business-analytics': {'bg': 'quant', 'test': 'req', 'test_free': 1, 'note': 'GRE or GMAT for degrees from outside NUS, NTU, SMU and SUTD'},
    # computer science or a discipline with a substantial computing element; others case by case: sutd.edu.sg/programme-listing/mtd-artificial-intelligence
    'sutd-msc-in-technology-and-design-artificial-intelligence': {'bg': 'comp', 'fields': [21, 7]},
    # technology degree, or two years in ICT, and a programming language: sutd.edu.sg (MTD Cybersecurity, Requirements)
    'sutd-msc-in-technology-and-design-cybersecurity': {'bg': 'comp', 'fields': [21, 7]},
    # engineering, maths, economics, statistics, computer science and other applied sciences: sutd.edu.sg/programme-listing/mtd-data-science
    'sutd-msc-in-technology-and-design-data-science': {'bg': 'quant', 'fields': [21, 7]},
    # STEM degree, mathematics and programming: sutd.edu.sg/programme-listing/master-of-science-in-design-and-artificial-intelligence-for-enterprise
    'sutd-msc-in-design-and-artificial-intelligence-for-enterpris': {'bg': 'comp', 'fields': [21, 7]},
    # architecture, engineering, construction; others case by case: sutd.edu.sg/programme-listing/mtd-architectural-design-computation
    'sutd-msc-in-technology-and-design-architectural-design-compu': {'bg': 'build', 'fields': [4, 6, 9]},
    # industries: "Technology and Design" is the degree's name, not a design job
    'sutd-msc-in-technology-and-design-ai-and-technology-in-educa': {'fields': [10, 21]},
    'sutd-msc-in-technology-and-design-ai-and-technology-in-finan': {'fields': [5, 21, 34]},
    'sutd-msc-in-technology-and-design-healthtech-innovation': {'fields': [18, 36, 21]},
    'sutd-msc-in-technology-and-design-human-centred-design': {'fields': [9, 21, 7]},
    'sutd-msc-in-technology-and-design-urban-innovation-and-desig': {'fields': [7, 4, 30]},
}


def apply(progs):
    by = {p['id']: p for p in progs}
    missing = [k for k in FIX if k not in by]
    for k, v in FIX.items():
        if k in by:
            by[k].update(v)
    return missing


if __name__ == '__main__':
    f = pathlib.Path(__file__).resolve().parent.parent / 'data' / 'static.json'
    d = json.loads(f.read_text())
    print('not found:', apply(d['programmes']))
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
