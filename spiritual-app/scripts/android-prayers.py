"""Check actual prayer text, scroll, resume and bookmarks on a named test AVD.

Use the preview's English, young-adult, default Roman + notes profile on
a disposable emulator. No account, device setup, notification grant, or
app reset. --routine additionally puts Ardas on an empty schedule twice.
"""
from __future__ import annotations
import argparse
import importlib.util
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOURCES = HERE.parent / 'sources'
spec = importlib.util.spec_from_file_location('android_smoke', HERE / 'android-smoke.py')
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)

# Public ID, visible English title, independent length and a search spelling.
EXPECT = {
    'JAPJ': ('japji-sahib', 'Japji Sahib', 385, 'Japuji Sahib'),
    'JAAP': ('jaap-sahib', 'Jaap Sahib', 801, 'Jaap'),
    'SKMI': ('sukhmani-sahib', 'Sukhmani Sahib', 2027, 'Sukhmani'),
    'RHRS': ('rehraas-sahib', 'Rehras Sahib', 339, 'Rehraas Sahib'),
    'ANND': ('anand-sahib', 'Anand Sahib', 210, 'Full Anand Sahib'),
    'ARDS': ('ardas', 'Ardas', 27, 'Ardaas'),
    'BNCP': ('chaupai-sahib', 'Chaupai Sahib', 103, 'Benti Chaupai'),
    'SHZR': ('shabad-hazare', 'Shabad Hazare', 103, 'Shabad Hazaare'),
    'SHLA': ('kirtan-sohila', 'Kirtan Sohila', 54, 'Sohila Sahib'),
    'TPSS': ('tav-prasad-savaiye', 'Tav Prasad Savaiye', 43, 'Sravag Sudh'),
}


def reference():
    seq, roman, notes = {}, {}, {}
    for filename in ('family.json', 'restored.json'):
        data = json.loads((SOURCES / 'data' / filename).read_text(encoding='utf-8'))
        seq.update(data['sequences'])
        for row in data['lines'].splitlines():
            fields = row.split('\t')
            roman[fields[0]] = fields[9].replace('|', '।' if fields[0].startswith('ar.') else '॥')
    for filename in (SOURCES / 'aids').glob('*.json'):
        if filename.name in ('repairs.json', 'coverage.json'):
            continue
        notes.update(json.loads(filename.read_text(encoding='utf-8')))
    repairs = json.loads((SOURCES / 'aids/repairs.json').read_text(encoding='utf-8'))
    for id_, (_, aid, _) in repairs.items():
        if not roman.get(id_) and aid:
            roman[id_] = aid.replace('|', '॥')
    # Five retained Japji pronunciation cues take precedence over imported aids.
    pilot = (HERE.parent / 'shared/pilot.ts').read_text(encoding='utf-8')
    for number, cue in re.findall(r"\[(\d+),\d+,'[^']+','([^']+)'\]", pilot):
        roman['jp.' + number.zfill(3)] = cue
    assert len(seq) == len(EXPECT) == 10
    for key, (_, _, count, _) in EXPECT.items():
        assert len(seq[key]) == count
        assert all(roman[x] and len(notes[x]) == 3 for x in seq[key])
    return {k: [(id_, roman[id_], notes[id_][0]) for id_ in ids] for k, ids in seq.items()}


def flat(s):
    return ' '.join(s.split())


def check(p, data, key, n, node=None):
    if node is None:
        node = p.find(f'reader-line-{n}', tries=8)
    label = flat(smoke.label(node))
    identity, roman, note = data[key][n - 1]
    assert flat(roman) in label, (key, n, identity, 'unexpected pronunciation')
    assert flat(note) in label, (key, n, identity, 'unexpected reading aid')
    assert not smoke.GURMUKHI.search(label), (key, n, identity, 'hidden script')
    return identity


def end(p, data, key):
    total = len(data[key])
    p.jump(total - 3, True)
    check(p, data, key, total - 3)
    last = None
    for _ in range(18):
        p.swipe(scale=.28)
        nodes = p.screen()
        tail = p.match(nodes, f'reader-line-{total}')
        if tail is not None:
            last = check(p, data, key, total, tail)
        if last and p.match(nodes, 'End of this reading') is not None:
            return last
    raise AssertionError((key, 'last line or end marker missing'))


def top(p, resume=False):
    # The library keeps its scroll position while a reading is open.
    # Resume sits above the list on a compact screen.
    for _ in range(7):
        nodes = p.screen()
        first = p.match(nodes, 'resume-reading')
        if first is not None and smoke.bounds(first)[3]-smoke.bounds(first)[1] >= .07*p.h:
            return
        if not resume and not any(smoke.name(n)=='resume-reading' for n in nodes) and p.match(nodes, 'japji-sahib') is not None:
            return
        p.swipe(up=False)


def prayer(p, data, key, aliases):
    id_, title, count, alias = EXPECT[key]
    top(p)
    if key not in ('JAPJ', 'JAAP', 'SKMI', 'RHRS'):
        toggle = p.find('more-prayers', True)
        if 'Show fewer' not in smoke.label(toggle):
            p.tapnode(toggle)
        else:
            top(p)
    p.tap(id_, True)
    p.visible(title)
    start = check(p, data, key, 1)
    p.capture(key + '-first')
    if key == 'ARDS':
        p.jump(11, True)
        check(p, data, key, 11)
        p.tap('reader-line-11')
        p.visible('Panthic Ardas')
        if not any('NTHB' in smoke.label(n) for n in p.screen()):
            p.swipe(scale=.3)
        p.visible('NTHB')
        p.capture('ARDS-source')
        p.tap('sheet-close')
    mid = (count + 1) // 2
    p.jump(mid, True)
    middle = check(p, data, key, mid)
    # Work with the dedicated test profile even after a prior partial run.
    if 'Remove bookmark' in smoke.label(p.find('bookmark-current')):
        p.tap('bookmark-current')
        p.visible('Bookmark this line')
    p.tap('bookmark-current')
    p.visible('Remove bookmark')
    p.tap('reader-back')
    top(p, resume=True)
    p.tap('resume-reading')
    p.visible(title)
    assert check(p, data, key, mid) == middle
    p.capture(key + '-resume')
    p.tap('reader-back')
    p.tap('bookmarks', True)
    assert title in smoke.label(p.find('saved-0'))
    p.tap('saved-0')
    p.visible(title)
    assert check(p, data, key, mid) == middle
    last = end(p, data, key)
    p.capture(key + '-end')
    p.tap('reader-back')
    if aliases:
        p.tap('open-search')
        p.tap('search-field')
        p.text(alias)
        p.tap('search')
        p.visible(title)
        assert check(p, data, key, 1) == start
        p.tap('reader-back')
    return dict(first=start, count=count, resume=middle, bookmark=middle, last=last,
                alias=alias if aliases else None)


def repeated(p, data):
    p.tap('tab-routine')
    p.find('first-paath', True)  # fail safely unless this profile has an empty schedule
    for i in range(2):
        p.tap('add-slot')
        p.tap('choose-paath')
        p.tap('paath-filter')
        p.text('Ardaas')
        p.tap('use-ardas')
        p.tap('save-slot')
        label = smoke.label(p.find(f'slot-{i}', True))
        assert 'Ardas' in label and ('06:30', '07:00')[i] in label
    p.capture('ARDS-repeated')
    for i, n in enumerate((7, 16)):
        p.tap(f'slot-{i}', True)
        check(p, data, 'ARDS', 1)
        p.jump(n, True)
        check(p, data, 'ARDS', n)
        p.tap('reader-back')
    p.launch('continue')
    p.tap('tab-routine')
    p.tap('slot-0', True)
    check(p, data, 'ARDS', 7)
    p.capture('ARDS-slot-0')
    end(p, data, 'ARDS')
    p.tap('complete-paath', True)
    p.tap('reader-back')
    assert 'Undo' in smoke.label(p.find('done-0'))
    assert 'Mark complete' in smoke.label(p.find('done-1'))
    p.capture('ARDS-one-completed')
    p.tap('slot-1', True)
    check(p, data, 'ARDS', 16)
    p.capture('ARDS-slot-1')
    p.tap('reader-back')
    p.tap('done-0')
    assert 'Mark complete' in smoke.label(p.find('done-0'))
    p.capture('ARDS-undone')


def main():
    if not __debug__:
        raise RuntimeError('Run with assertions enabled')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--serial', required=True)
    parser.add_argument('--avd', required=True)
    parser.add_argument('--out', type=Path, default=HERE.parent / 'dist/android-prayers')
    parser.add_argument('--only', nargs='+', choices=EXPECT.keys())
    parser.add_argument('--routine', action='store_true')
    parser.add_argument('--routine-only', action='store_true')
    parser.add_argument('--aliases', action='store_true', help='Also navigate by ten search spellings')
    args = parser.parse_args()
    if not args.avd.strip():
        parser.error('Name the expected disposable AVD')
    data = reference()
    p = smoke.TestPhone(args.serial, args.out, args.avd)
    p.audit = True
    p.launch('continue')
    result = {}
    report = p.out / 'prayer-checks.json'
    if not args.routine_only:
        p.tap('tab-reader')
        for key in args.only or EXPECT:
            result[key] = prayer(p, data, key, args.aliases)
            report.write_text(json.dumps(result, indent=2), encoding='utf-8')
            print(key, 'passed', result[key], flush=True)
    if args.routine or args.routine_only:
        repeated(p, data)
        result['repeated'] = {'key': 'ARDS', 'resumed': [7, 16], 'completeAndUndo': True}
        report.write_text(json.dumps(result, indent=2), encoding='utf-8')
        print('Repeated Ardas passed', flush=True)


if __name__ == '__main__':
    main()
