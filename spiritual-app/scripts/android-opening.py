"""Play the six opening stories on a named disposable, headless test emulator.

Use --onboard on a clean install, otherwise start with an empty guest profile
using the default reading layers. No installation, resets or connectivity changes.
--check-seed only checks the built edition and its local lesson blocks, without adb.
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import time
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
spec = importlib.util.spec_from_file_location('android_smoke', HERE / 'android-smoke.py')
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)
STORIES = ('japji.28', 'japji.mool', 'japji.time', 'japji.1.walk', 'japji.2', 'japji.3.voices')
LANGS = ('en', 'hi', 'pa')
STAGES = ('child', 'teen', 'young', 'adult')
SELECTED = dict(zip(LANGS, ('Selected line', 'चुनी पंक्ति', 'ਚੁਣੀ ਪੰਕਤੀ')))
RIGHT = dict(zip(LANGS, ('That fits', 'सही समझा', 'ਗੱਲ ਬਣ ਗਈ')))
WRONG = dict(zip(LANGS, ('Look again', 'फिर देखिए', 'ਫੇਰ ਵੇਖੋ')))
GUEST = dict(zip(LANGS, ('Guest', 'अतिथि', 'ਮਹਿਮਾਨ')))
MANAGED = dict(zip(LANGS, ('Parent managed', 'अभिभावक की देखरेख में', 'ਮਾਪਿਆਂ ਦੀ ਦੇਖਭਾਲ ਹੇਠ')))


def flat(value):
    return ' '.join(unicodedata.normalize('NFC', value).split())


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def opening(lang, stage):
    dist = ROOT / 'dist/v2'
    seed = json.loads((dist / 'seed.json').read_text(encoding='utf-8'))
    m = seed['manifest']
    assert digest(json.dumps(m, ensure_ascii=False, separators=(',', ':')).encode()) == seed['digest']
    assert m['teaching']['schema'] == 1 and m['review'] == 'verified'
    entries = {e['id']: e for e in m['catalog']}
    assert [e for e in entries if e != STORIES[0]][:5] == list(STORIES[1:])
    lines = {row.split('\t')[0]: row.split('\t') for page in seed['pages'].values()
             for row in page.splitlines() if row.startswith('jp.')}
    pilot = (ROOT / 'shared/pilot.ts').read_text(encoding='utf-8')
    cues = {'jp.' + n.zfill(3): text for n, text in re.findall(r"\[(\d+),\d+,'[^']+','([^']+)'\]", pilot)}
    blocks, stories = {}, []
    for ident in STORIES:
        e = entries[ident]
        anchor = e['lineIds'][0]
        assert anchor == e['focus']['spans'][0][0] and anchor in e['focus']['context']
        row = lines[anchor]
        source = {'en': cues.get(anchor, row[9]).replace('|', '॥'),
                  'hi': row[10].replace('ੴ', 'इक ओंकार'), 'pa': row[8]}[lang]
        assert source and int(row[6]) == e['ang']
        v, = (x for x in seed['first'][ident] if x['locale'] == lang and x['stage'] == stage)
        assert v['title'] == e['titles'][lang + '.' + stage]
        key = 'lesson.' + str(e['batch']) + '.' + lang + '.' + stage
        if key not in blocks:
            ref = m['chunks'][key]
            raw = (dist / 'objects' / (ref['sha256'] + '.json')).read_bytes()
            assert len(raw) == ref['bytes'] and digest(raw) == ref['sha256']
            block = json.loads(raw)
            assert block['key'] == key
            blocks[key] = {item['id']: item['variant'] for item in block['lessons']}
        assert blocks[key][ident] == v, (ident, 'offline seed does not match published block')
        if lang != 'pa':
            assert not smoke.GURMUKHI.search(source + json.dumps(v, ensure_ascii=False))
        for task in [*v['exercises'], v['recall']]:
            opts = task['options']
            assert len({flat(o['text']) for o in opts}) == len(opts) >= 2
            assert sum(o['id'] == task['correctId'] for o in opts) == 1
        stories.append((e, v, source))
    return dict(edition=m['version'], digest=seed['digest'], count=len(entries),
                lang=lang, stage=stage), stories


class Opening(smoke.TestPhone):
    # Reading a hierarchy is by far the slowest operation. Assertions, screenshots
    # and targeting share the last inspected tree until the next UI mutation.
    def __init__(self, args, report):
        super().__init__(args.serial, args.out, args.avd)
        found = re.search(r'\bversionCode=(\d+)\b', self.shell('dumpsys', 'package', smoke.APP))
        if not found or args.version_code is not None and int(found[1]) != args.version_code:
            raise RuntimeError('Expected preview build is not installed')
        self.lang = args.lang
        self.cache = None
        self.started = time.monotonic()
        self.report = dict(report, versionCode=int(found[1]), avd=args.avd, completed=[], shots=[],
                           inspected=0, pauses=0, recovered=False, status='running')
        self.save()

    def save(self):
        self.report['seconds'] = round(time.monotonic() - self.started, 1)
        (self.out / 'opening.json').write_text(json.dumps(self.report, indent=2), encoding='utf-8')

    def screen(self):
        if self.cache is None:
            nodes = super().screen()
            if any(n.get('password') == 'true' or n.get('class') == 'android.widget.EditText' for n in nodes):
                raise RuntimeError('Unexpected private form')
            self.cache = [n for n in nodes if n.get('package') == smoke.APP]
            if self.audit and any(smoke.GURMUKHI.search(smoke.label(n)) for n in self.cache):
                raise AssertionError('Hidden script in visible lesson or reader')
            self.report['inspected'] += 1
        return self.cache

    def capture(self, key):
        if not self.screen() or key in self.report['shots']:
            raise RuntimeError('Not a unique, inspected app screen')
        super().capture(key)
        self.report['shots'].append(key)
        self.save()

    def wait_for(self, match, target, tries=5, scroll=False):
        for i in range(tries):
            nodes = self.screen()
            node = next((n for n in nodes if match(n)), None)
            if node is not None:
                return node
            if i+1 < tries:
                if scroll and nodes:
                    self.swipe(scale=.31)
                else:
                    time.sleep(.25)
                self.cache = None
        ids = [smoke.name(n) for n in nodes if smoke.name(n)][:24]
        raise AssertionError(('Missing visible control or text', target, ids))

    def find(self, key, scroll=False, tries=5):
        return self.wait_for(lambda n: self.match([n], key) is not None,
                             key, max(tries, 8 if scroll else 0), scroll)

    def expect(self, text, scroll=False):
        expected = flat(text)
        return self.wait_for(lambda n: expected in flat(smoke.label(n)),
                             expected[:58], 8 if scroll else 4, scroll)

    def tapnode(self, node, delay=.2):
        if node not in self.screen() or node.get('enabled') == 'false':
            raise AssertionError(('Inactive target', smoke.name(node)))
        super().tapnode(node, delay)
        self.cache = None

    def tap(self, key, scroll=False):
        self.tapnode(self.find(key, scroll))

    def launch(self, expected):
        self.cache = None
        super().launch(expected)

    def back(self):
        self.key('BACK')
        self.cache = None

    def setup(self, onboard):
        self.audit = not onboard and self.lang != 'pa'
        if onboard:
            self.launch('lang-' + self.lang)
            self.tap('lang-' + self.lang)
            self.audit = self.lang != 'pa'
            self.tap('stage-' + self.report['stage'], True)
            self.find('begin')
            self.capture('00-reading-options')
            self.tap('begin')
        else:
            self.launch('continue')
        self.progress(0)
        self.capture('00-home')

    def progress(self, count):
        self.tap('settings')
        self.expect((MANAGED if self.report['stage'] == 'child' else GUEST)[self.lang])
        self.expect(f"{count} / {self.report['count']} ")
        self.expect(f'· {count*25} XP')
        if self.report['stage'] == 'child':
            self.find('language', True)
            self.find('reminders', True)
            # A signed managed child cannot change life stage. A local
            # child profile still presents the life-stage setting.
            if self.match(self.screen(), 'life-stage') is None:
                self.find('sign-out', True)
        else:
            self.find('life-stage', True)
        self.capture('profile-' + str(count*25))
        if count == 0:
            course = self.find('check-course', True)
            assert self.report['edition'] in smoke.label(course), 'Wrong lesson edition on emulator'
        self.tap('back')
        self.find('continue')

    def scene(self, key, v):
        self.find('advance', tries=8)
        self.expect(v['title'])
        self.expect(v['scene'], True)
        self.capture(key + '-story')
        if v.get('pause') and not self.report['pauses']:
            self.tap('reflect-0', True)
            self.expect(v['pause']['choices'][0]['response'], True)
            assert self.match(self.screen(), 'feedback') is None
            assert self.find('advance').get('enabled') != 'false'
            self.capture(key + '-optional-reflection')
            self.report['pauses'] += 1
        self.tap('advance')

    def reading(self, key, e, v, source):
        self.find('open-source')
        self.expect(e['chapter'][self.lang])
        self.expect(source)
        self.capture(key + '-source')
        self.tap('open-source')
        selected = int(e['lineIds'][0].split('.')[1])
        line = self.find('reader-line-' + str(selected), tries=8)
        spoken = flat(smoke.label(line))
        assert SELECTED[self.lang] in spoken and flat(source) in spoken, (key, 'wrong reader anchor')
        self.capture(key + '-reader')
        self.back()
        self.find('open-source')
        self.read_on()
        self.expect(v['explanation'], True)
        self.capture(key + '-insight')
        self.tap('advance')

    def choose(self, task, wrong=False):
        choices = {flat(o['text']): o for o in task['options'] if (o['id'] != task['correctId']) == wrong}

        def option(n):
            if not re.fullmatch('answer-[0-9]+', smoke.name(n)):
                return None
            desc = flat(n.get('content-desc') or n.get('text') or '')
            return choices.get(desc) if self.match([n], smoke.name(n)) is not None else None

        button = self.wait_for(option, task['id'], tries=8, scroll=True)
        picked = option(button)
        self.tapnode(button)
        self.wait_for(lambda n: smoke.name(n) == 'advance' and n.get('enabled') != 'false', 'Check enabled')
        self.tap('advance')
        self.expect((WRONG if wrong else RIGHT)[self.lang])
        self.expect(picked['feedback'])
        return picked

    def question(self, key, task, interrupt=False):
        if task.get('situation'):
            self.expect(task['situation'], True)
        self.expect(task['prompt'], True)
        self.capture(key)
        if interrupt:
            wrong = self.choose(task, True)
            self.capture(key + '-incorrect')
            self.tap('close-lesson')
            self.find('continue')
            self.capture(key + '-closed')
            self.launch('continue')  # TestPhone force-stops only the guarded preview package
            self.tap('continue')
            self.expect(WRONG[self.lang])
            self.expect(wrong['feedback'])
            self.capture(key + '-restored')
            self.tap('advance')
            self.expect(task['prompt'], True)
            assert self.find('advance').get('enabled') == 'false', 'Answer not cleared on retry'
            self.capture(key + '-retry')
            self.report['recovered'] = True
        self.choose(task)
        self.capture(key + '-correct')
        self.tap('advance')

    def run(self, stories, onboard):
        self.setup(onboard)
        self.expect(stories[0][1]['title'])
        for i, (e, v, source) in enumerate(stories):
            key = f"{i+1:02d}-{e['id']}"
            print('Playing', key, flush=True)
            self.tap('learn-continue' if i else 'continue')
            self.scene(key, v)
            if not v.get('beforeReading'):
                self.reading(key, e, v, source)
            for j, task in enumerate(v['exercises']):
                self.question(f'{key}-q{j+1}', task, interrupt=not i and not j)
                if not j and v.get('beforeReading'):
                    self.reading(key, e, v, source)
            if not i:
                # Immediate practice repeats the actual missed question, not the delayed task.
                self.question(key + '-missed', v['exercises'][0])
            self.expect(v['goal'])
            self.expect(v['reflection'], True)
            self.capture(key + '-takeaway')
            self.tap('advance')
            self.find('learn-continue', tries=8)
            if i+1 < len(stories):
                self.expect(stories[i+1][1]['title'])
            self.capture(key + '-path')
            self.report['completed'].append(dict(id=e['id'], title=v['title'], anchor=e['lineIds'][0],
                questions=[q['id'] for q in v['exercises']], beforeReading=bool(v.get('beforeReading'))))
            self.save()
        self.tap('tab-home')
        self.progress(len(stories))
        assert self.report['recovered']
        if any(v.get('pause') for _, v, _ in stories):
            assert self.report['pauses']
        self.report['status'] = 'passed'
        self.save()


def main():
    if not __debug__:
        raise RuntimeError('Run with assertions enabled')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--serial')
    parser.add_argument('--avd')
    parser.add_argument('--out', type=Path)
    parser.add_argument('--version-code', type=int)
    parser.add_argument('--onboard', action='store_true')
    parser.add_argument('--lang', choices=LANGS, default='en')
    parser.add_argument('--stage', choices=STAGES, default='young')
    parser.add_argument('--check-seed', action='store_true')
    args = parser.parse_args()
    if args.check_seed:
        for lang in LANGS:
            for stage in STAGES:
                report, stories = opening(lang, stage)
                print('Checked', report['edition'], lang, stage, len(stories))
        return
    if not args.avd or not args.avd.strip() or not args.serial or not args.out:
        parser.error('Supply --serial emulator-NNNN, --avd NAME and a new external --out DIRECTORY')
    args.out = args.out.resolve()
    if (args.out == ROOT.parent or ROOT.parent in args.out.parents or
            args.out.exists() and (not args.out.is_dir() or any(args.out.iterdir()))):
        parser.error('--out must be an empty directory outside the repository')
    report, stories = opening(args.lang, args.stage)
    device = Opening(args, report)
    try:
        device.run(stories, args.onboard)
    except Exception:
        device.report['status'] = 'failed'
        device.save()
        raise
    print('PASS', args.lang, args.stage, 'six stories, 150 XP', flush=True)


if __name__ == '__main__':
    main()

