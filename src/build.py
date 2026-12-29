"""Puts index.html, prep.html and test.html together from src/ and lib/ (one self-contained file each).

    python3 src/build.py           writes the three pages
    python3 src/build.py --check   only says whether the pages match their sources (exit code 1 if not)

Edit the files in src/ and lib/, never the built pages: the next build would overwrite the change."""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, PREP, LIB = ROOT / 'src', ROOT / 'src' / 'prep', ROOT / 'lib'
MARK = '<!-- built by src/build.py from src/ and lib/: edit those, not this file -->\n'


def lib(name, var, names, what):
    code = re.sub(r'^export ', '', (LIB / name).read_text(), flags=re.M)
    return f'// ---------- {what} (copied from lib/{name} by the build) ----------\nconst {var} = (() => {{\n{code}\nreturn {{{names}}};\n}})();\n'


def page(head, *scripts):
    top, rest = (head.read_text()).split('\n', 1)   # the doctype stays the first line
    return top + '\n' + MARK + rest + '<script>\n' + ''.join(scripts) + '</script>\n</body>\n</html>\n'


def build():
    src = lambda f: (SRC / f).read_text()
    prep = lambda f: (PREP / f).read_text()
    main = page(SRC / 'head.html',
                lib('sales.mjs', 'SALES', 'salesTitle, salesText, salesCompanies, salesCoRow, salesOut', 'sales-job rules'),
                lib('dedupe.mjs', 'DEDUPE', 'dupesOut, normTitle, normCo', 'duplicate-ad rules'),
                lib('tracks.mjs', 'TRK', 'MITB, TRACK_FACTS, MITB_TRACKS, tracksOf, rankTracks, trackWhy, trackTag, GOALS, workKind, majorKindOf', 'MITB tracks'),
                lib('firms.mjs', 'FIRMS', 'GROUPS, WORK, groupOf, placeOf, shortName, workOf, pickInterns', 'kinds of employers and of work'),
                lib('banks.mjs', 'BANKS', 'READ_ON, PASS, PROGRAMMES, PARTNERS', "the banks' yearly internships"),
                lib('skills.mjs', 'SKILLS', 'VOC, VKEY, VIDX, skillsIn, TEACH', 'skills recognised in adverts'),
                src('app.js'))
    prep_page = page(PREP / 'prep-head.html',
                     lib('tracks.mjs', 'TRK', 'MITB, TRACK_FACTS, MITB_TRACKS, rankTracks, trackWhy, trackTag, GOALS, workKind, majorKindOf', 'MITB tracks'),
                     lib('employers.mjs', 'EMPL', 'employerLinks', "banks' own career sites"),
                     lib('firms.mjs', 'FIRMS', 'GROUPS, shortName, pickInterns', 'kinds of employers and of work'),
                     lib('banks.mjs', 'BANKS', 'READ_ON, PASS, PROGRAMMES, PARTNERS', "the banks' yearly internships"),
                     '\n'.join(prep(f) for f in ('content.js', 'track.js', 'gen.js', 'cases.js', 'plan.js', 'cv.js', 'prepare.js', 'prep.js')))
    test_page = page(PREP / 'test-head.html', '\n'.join(prep(f) for f in ('verbal.js', 'test.js')))
    return {'index.html': main, 'prep.html': prep_page, 'test.html': test_page}


if __name__ == '__main__':
    pages, differ = build(), []
    for name, text in pages.items():
        f = ROOT / name
        if '--check' in sys.argv:
            if not f.exists() or f.read_text() != text:
                differ.append(name)
        else:
            f.write_text(text)
    if differ:
        print('not built from the current sources:', ', '.join(differ))
        sys.exit(1)
    print('ok:', ', '.join(f'{n} {len(t)}' for n, t in pages.items()))
