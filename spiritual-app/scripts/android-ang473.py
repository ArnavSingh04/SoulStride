"""Android evidence for sg.473.E46Q on the synthetic, upgraded guest.

py -3.12 -B scripts/android-ang473.py --build 127 --out <scratch>
Needs the seeded Roman + English notes guest and an existing passage.
Open temporary full Reader from the current passage to preserve library
resume. Use --resume only if already in this temporary Reader on Ang 473.
"""
from __future__ import annotations
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import time

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('smoke', HERE / 'android-smoke.py')
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)
APP, name, label, bounds = smoke.APP, smoke.name, smoke.label, smoke.bounds
OCCURRENCE = 'sg.473.E46Q'
ROW = 'reader-line-473-24'
EXPECTED = json.loads((HERE.parent / 'sources/study/authored/asa-rbl.json').read_text('utf-8'))[OCCURRENCE]
PRONUNCIATION = ('jit mukh sadaa saalaaheeai', 'जितु मुखि सदा सालाहीऐ', 'ਜਿਤੁ ਮੁਖਿ ਸਦਾ ਸਾਲਾਹੀਐ')


def checked(n):
    assert n.get('checkable') == 'true', (name(n), 'Missing checkable state')
    return n.get('checked') == 'true'


class Reader(smoke.TestPhone):
    def __init__(self, args):
        super().__init__('emulator-5580', args.out, 'SSUpgrade120')
        package = self.shell('dumpsys', 'package', APP)
        assert re.search(rf'\bversionCode={args.build}\b', package), 'Run on the intended preview'
        self.file = self.out/'ang473.json'
        self.report = json.loads(self.file.read_text('utf-8')) if args.resume and self.file.exists() else {
            'versionCode':args.build, 'occurrence':OCCURRENCE, 'control':ROW, 'captures':{}}
        assert self.report['versionCode'] == args.build
        self.last = []

    def save(self):
        self.file.write_text(json.dumps(self.report, indent=2, ensure_ascii=False)+'\n', 'utf-8')

    def fresh(self):
        nodes = self.screen()
        assert not any(n.get('password') == 'true' for n in nodes)
        self.last = [n for n in nodes if n.get('package') == APP]
        return self.last

    def get(self, key, scroll=False):
        for i in range(8):
            nodes = self.last if not i and self.last else self.fresh()
            n = self.match(nodes, key)
            if n is not None:
                return n
            if scroll and i and self.match(nodes, 'apply-layers') is not None:
                self.swipe(scale=.24)
            else:
                time.sleep(.26)
        raise AssertionError(('Missing', key, [name(n) for n in self.last if name(n)][:35]))

    def press(self, key, scroll=False):
        n = self.get(key, scroll)
        assert n.get('enabled') != 'false', key
        print('Tap', key, flush=True)
        self.tapnode(n)
        self.last = []

    def prepare(self):
        self.launch('tab-home')
        self.report['before'] = label(self.get('keep-reading'))
        self.press('tab-learn')
        self.report['stories'] = self.get('mode-stories').get('selected') == 'true'
        self.save()
        if self.report['stories']:
            self.press('mode-passages')
        self.press('learn-continue')
        self.press('passage-reader')
        self.press('open-search')
        self.press('search-field')
        self.text('473')
        self.press('search')
        self.get('reader-line-473-1')
        self.align()
        target = label(self.get(ROW))
        assert PRONUNCIATION[0] in target and EXPECTED['en'][1] in target, target

    def align(self):
        # Centre the target after line wrapping changes. Read the exact
        # resource ID from a fresh screen at each step, never infer via pixels.
        for _ in range(30):
            nodes = self.fresh()
            row = self.match(nodes, ROW)
            if row is not None:
                _, top, _, bottom = bounds(row)
                if .14*self.h < top and bottom < .92*self.h:
                    return
                up, step = top >= .14*self.h, .21
            else:
                indices = [(int(m[1]),int(m[2])) for n in nodes
                           if (m:=re.fullmatch(r'reader-line-(\d+)-(\d+)',name(n)))]
                if not indices:
                    time.sleep(.4)
                    continue
                up = min(indices) < (473,24)
                step = .39 if max(indices) < (473,20) or min(indices) > (473,28) else .22
            self.swipe(up=up,scale=step)
        raise AssertionError(('Could not centre requested line', [name(n) for n in self.last]))

    def layers(self, lang, kind, roman=False):
        self.press('layers')
        assert not checked(self.get('original'))
        tab = 'pronounce-roman' if roman else 'pronounce-off'
        if not checked(self.get(tab)):
            self.press(tab)
        for option in ('meaning','translation'):
            if checked(self.get(option, True)) != (option == kind):
                self.press(option)
        radio = 'meaning-language-'+lang
        if not checked(self.get(radio, True)):
            self.press(radio)
        self.press('apply-layers')
        self.get('reader-back')
        self.align()

    def verify(self, lang, kind):
        n = self.get(ROW)
        spoken = label(n)
        expected = EXPECTED[lang][int(kind == 'meaning')]
        assert kind.title()+'. '+expected in spoken, spoken
        assert ('Translation. ' if kind == 'meaning' else 'Meaning. ') not in spoken
        assert not any(p in spoken for p in PRONUNCIATION)
        for other, values in EXPECTED.items():
            assert not any(text in spoken for text in values if text != expected)
        assert any('Ang 473' in label(x) for x in self.last), 'No visible location'
        key = 'ang473-'+lang+'-'+kind
        self.capture(key, False)
        visible = {name(x):label(x) for x in self.last if name(x).startswith('reader-line-473-')}
        absent = [k for k,v in visible.items() if 'Selected text unavailable' in v]
        mixed = [k for k,v in visible.items() if ('Translation. ' if kind == 'meaning' else 'Meaning. ') in v]
        self.report['captures'][key] = {
            'screenSha256':hashlib.sha256((self.out/(key+'.png')).read_bytes()).hexdigest(),
            'visibleRows':list(visible), 'mixedRows':mixed, 'missingRows':absent,
            'rowBounds':bounds(n), 'expectedTextSha256':hashlib.sha256(expected.encode('utf-8')).hexdigest()}
        self.save()

    def run(self, resume):
        if not resume:
            self.prepare()
        else:
            self.get('reader-back')
        for kind, langs in [('translation',['en','hi','pa']), ('meaning',['pa','hi','en'])]:
            for lang in langs:
                if resume and 'ang473-'+lang+'-'+kind in self.report['captures']:
                    continue
                self.layers(lang, kind)
                self.verify(lang, kind)
        self.layers('en','meaning',roman=True)
        spoken = label(self.get(ROW))
        assert PRONUNCIATION[0] in spoken and EXPECTED['en'][1] in spoken
        assert EXPECTED['en'][0] not in spoken and PRONUNCIATION[2] not in spoken
        self.press('reader-back')
        self.press('passage-back')
        if self.report.get('stories'):
            self.press('mode-stories')
        self.press('tab-home')
        self.report['after'] = label(self.get('keep-reading'))
        assert self.report['before'] == self.report['after'], self.report['after']
        self.report['restored'] = True
        self.save()
        if self.report['versionCode'] >= 127:
            assert not any(cap['mixedRows'] or cap['missingRows'] for cap in self.report['captures'].values())
        print('Verified Ang 473, six isolated layers and restored Roman + English meaning.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--build',required=True,type=int)
    parser.add_argument('--out',required=True,type=Path)
    parser.add_argument('--resume',action='store_true')
    options = parser.parse_args()
    Reader(options).run(options.resume)
