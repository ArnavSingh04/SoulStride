"""Guest-only Learn tour on a disposable, headless Android emulator.

Run with py -3.12 -B scripts/android-learn.py --build 127 --out <private scratch>
after a clean install on SSClean108 in its own ephemeral data directory.
Never installs, removes, clears, signs in, or prompts for microphone access.
Use --step to resume a phase. Keep synthetic hierarchy details in scratch.
Try --step start late location paaths layers rotation large smoke perf offline
on an unconfigured 127 guest. The optional offline step briefly disconnects
this one test emulator and restores connectivity inside a finally block.
"""
from __future__ import annotations
import argparse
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
DISPLAYS = {'compact': ('720x1280', 320), 'standard': ('1080x2400', 420)}


class Probe(smoke.TestPhone):
    def __init__(self, args):
        super().__init__('emulator-5582', args.out, 'SSClean108')
        package = self.shell('dumpsys', 'package', APP)
        assert re.search(rf'\bversionCode={args.build}\b', package), 'Run on the intended preview'
        self.file = self.out / 'report.json'
        self.report = json.loads(self.file.read_text('utf-8')) if self.file.exists() else {
            'build': args.build, 'phases': {}, 'screens': {}, 'performance': {}}
        assert self.report['build'] == args.build
        launches=self.out/'launches.json'
        if launches.exists():
            self.metrics=json.loads(launches.read_text('utf-8'))
        self.display = 'standard' if self.w == 1080 else 'compact'
        self.last = []

    def save(self):
        self.report['launches']=self.metrics
        self.file.write_text(json.dumps(self.report, indent=2, ensure_ascii=False) + '\n', 'utf-8')

    def fresh(self):
        self.last = self.screen()
        return self.last

    def get(self, key, scroll=False):
        for i in range(18 if scroll else 6):
            nodes = self.last if not i and self.last else self.fresh()
            n = self.match(nodes, key)
            if n is not None:
                return n
            if scroll:
                self.swipe(scale=.61 if key=='map-6EZX' else .41 if key=='map-CZHO' else .36)
            else:
                time.sleep(.3)
        raise AssertionError((key, [name(n) for n in self.last if name(n)][:30]))

    def press(self, key, scroll=False, delay=.42):
        n = self.get(key, scroll)
        assert n.get('enabled') != 'false', key
        print('Tap', key, flush=True)
        self.tapnode(n, delay)
        self.last = []

    def shot(self, key, expected=None):
        time.sleep(.3)
        nodes = self.fresh()
        if expected:
            self.get(expected)
            nodes = self.last
        if any(n.get('password') == 'true' for n in nodes):
            raise RuntimeError('Credential form cannot become evidence')
        app = [n for n in nodes if n.get('package') == APP]
        if not app:
            raise RuntimeError('Preview is not in the foreground')
        targets = [n for n in app if n.get('clickable') == 'true']
        _, density = DISPLAYS[self.display]
        small = []
        for n in targets:
            x, y, right, bottom = bounds(n)
            if min(right - x, bottom - y) + 1 < 48 * density / 160:
                small.append([name(n), [x, y, right, bottom]])
        self.report['screens'][key] = {'clickable':len(targets),
            'unlabelled':[name(n) for n in targets if not label(n)], 'small_or_partial': small}
        self.save()
        self.capture(key, False)

    def size(self, display):
        res, dpi = DISPLAYS[display]
        resize = self.display != display and 'start' in self.report['phases']
        self.display = display
        self.shell('wm', 'size', res)
        self.shell('wm', 'density', str(dpi))
        self.w, self.h = map(int, res.split('x'))
        time.sleep(1.2)
        if resize:
            self.launch('tab-home')
        self.last = []

    def night(self, dark=False, scale=1):
        self.shell('cmd', 'uimode', 'night', 'yes' if dark else 'no')
        self.shell('settings', 'put', 'system', 'font_scale', str(scale))
        self.last = []
        time.sleep(1.2)

    def home(self):
        self.last = []
        for _ in range(4):
            if self.match(self.fresh(), 'tab-home') is not None:
                self.press('tab-home')
                return
            self.key('BACK')
        self.launch('tab-home')
        self.last = []

    def settings(self):
        self.home()
        self.press('settings')

    def learn(self):
        self.press('tab-learn')
        self.get('learn-view')

    def mode(self, mode):
        n = self.get('mode-' + mode)
        if n.get('selected') != 'true':
            self.press('mode-' + mode)
        assert self.get('mode-' + mode).get('selected') == 'true'

    def layout(self, kind):
        self.press('learn-view')
        self.press('view-' + kind, scroll=True)
        self.get('learn-continue')

    def start(self):
        self.night()
        self.size('compact')
        self.launch('lang-en')
        self.press('lang-en')
        self.press('stage-young')
        self.press('begin')
        self.shot('guest-home', 'continue')
        self.learn()
        assert self.get('mode-stories').get('selected') == 'true'
        assert 'Path' in label(self.get('learn-view'))
        self.shot('fresh-default-path')
        self.report['fresh_caption'] = label(self.get('learn-continue'))
        assert '301' in self.report['fresh_caption'], 'Expected hosted edition after seed refresh'

    def views(self, size):
        self.size(size)
        self.home()
        self.learn()
        for mode in ('stories','passages'):
            self.mode(mode)
            self.press('return-current')
            for view in ('list','path','tree'):
                self.layout(view)
                self.shot(size + '-' + mode + '-' + view)
                if view == 'tree':
                    self.press('choose-composition')
                    self.press('map-' + ('japji' if mode == 'stories' else '1DSA'))
                    self.shot(size + '-' + mode + '-japji')
                    self.press('choose-section')
                    self.shot(size + '-' + mode + '-sections')
                    self.press('sheet-close')
                    if mode == 'stories':
                        self.press('choose-composition')
                        self.press('map-sodar')
                        self.shot(size + '-sodar')
                        self.press('choose-composition')
                        self.press('map-siree')
                        self.shot(size + '-siree')
                        self.press('choose-section')
                        self.shot(size + '-siree-overview')
                        self.press('sheet-close')
                        self.press('return-current')
        self.press('learn-view')
        self.shot(size + '-layout-picker')
        self.press('sheet-close')

    def search(self):
        self.home()
        self.learn()
        self.mode('passages')
        self.press('choose-study')
        self.press('path-search', delay=.7)
        self.text('Pauri 9')
        self.shot('search-keyboard', 'found-0')
        assert 'Suniai' in label(self.get('found-0'))
        self.press('found-0')
        self.shot('pauri-nine', 'passage-back')
        self.press('passage-back')
        self.shot('search-back', 'found-0')
        assert 'Suniai' in label(self.get('found-0'))
        self.press('sheet-close')
        self.layout('path')
        self.shot('same-passage-path', 'node-8')
        self.press('learn-continue')
        self.shot('same-passage-open', 'passage-back')
        self.press('passage-back')

    def late(self):
        self.home()
        self.learn()
        self.mode('passages')
        self.layout('tree')
        self.shot('passages-initial-tree')
        self.press('choose-composition')
        self.press('map-6EZX', scroll=True)
        self.shot('late-tree')
        buttons = [n for n in self.last if name(n).startswith('node-') and 'Siree Raag' in label(n)]
        assert buttons, 'Final reading absent'
        self.press(name(buttons[-1]))
        self.shot('late-selection', 'preview-start')
        start = time.monotonic()
        self.press('preview-start')
        for _ in range(8):
            current = self.fresh()
            if self.match(current, 'passage-back') is not None:
                break
            if self.match(current, 'retry-passage') is not None:
                self.shot('late-retry')
                self.press('retry-passage')
        elapsed = round((time.monotonic()-start)*1000)
        self.report['performance']['late_tap_to_observed_ms_including_adb'] = elapsed
        self.shot('late-display', 'passage-back')
        assert any('1430' in label(n) for n in self.last)
        assert any(name(n).startswith('reader-line-1430') for n in self.last)
        self.press('passage-back')
        self.press('surprise-scope')
        self.shot('scope-late')
        self.press('scope-1')
        self.press('surprise')
        self.shot('surprise-late', 'passage-back')
        self.press('passage-back')
        self.press('random-menu')
        self.press('resume-random')
        self.shot('resumed-surprise', 'passage-back')
        self.press('passage-back')
        self.press('random-menu')
        self.press('dismiss-random')
        self.press('surprise-scope')
        self.press('scope-0')
        self.press('learn-continue')
        self.shot('ordinary-after-surprise', 'passage-back')
        assert any('Siree Raag' in label(n) for n in self.last)
        self.press('passage-back')


    def prefs(self):
        self.size('standard')
        for show in ('stories','passages','both'):
            self.settings()
            self.press('show-learning-' + show, scroll=True)
            self.shot('settings-' + show)
            self.press('back')
            self.learn()
            self.shot('visibility-' + show)
            ids = {name(n) for n in self.last}
            assert ('mode-stories' in ids) == (show == 'both')
            assert ('mode-passages' in ids) == (show == 'both')
            if show != 'both':
                assert ('surprise' in ids) == (show == 'passages')
        for lang,palette in [('hi','saffron'), ('pa','earth'), ('en','teal')]:
            self.settings()
            self.press('language')
            self.press('lang-' + lang)
            self.press('palette-' + palette, scroll=True)
            self.press('back')
            self.learn()
            self.mode('stories')
            self.layout('path')
            self.shot(lang + '-' + palette + '-path')
            self.mode('passages')
            self.layout('tree')
            self.shot(lang + '-' + palette + '-tree')
        self.settings()
        self.press('reduce-motion', scroll=True)
        self.press('contrast', scroll=True)
        self.shot('contrast-motion')
        self.press('back')
        self.learn()
        self.shot('contrast-motion-learn')

    def large(self):
        self.size('compact')
        self.night(True, 2)
        self.home()
        self.learn()
        for mode in ('stories','passages'):
            self.mode(mode)
            for kind in ('tree','path','list'):
                self.layout(kind)
                self.shot('large-type-' + mode + '-' + kind)
        self.night()

    def smoke(self):
        self.home()
        self.press('home-live', scroll=True)
        self.shot('follow-live')
        self.key('BACK')
        self.last = []
        self.press('tab-guide')
        self.shot('guide')
        self.press('tab-routine')
        self.shot('routine')
        self.press('tab-reader')
        self.shot('reader')

    def perf(self):
        self.size('standard')
        self.night()
        self.launch('tab-home')
        self.last = []
        self.learn()
        self.mode('stories')
        for kind in ('path','tree','list'):
            self.layout(kind)
            if kind != 'list':
                self.press('choose-composition')
                self.press('map-siree')
            self.shell('dumpsys','gfxinfo',APP,'reset')
            for _ in range(7):
                self.shell('input','swipe',self.w//2,int(self.h*.79),self.w//2,int(self.h*.47),260)
                time.sleep(.45)
            gfx = self.shell('dumpsys','gfxinfo',APP)
            mem = self.shell('dumpsys','meminfo',APP)
            pss = re.search(r'TOTAL PSS:\s*(\d+)',mem) or re.search(r'TOTAL\s+(\d+)',mem)
            self.report['performance'][kind] = {
                'stats': [line.strip() for line in gfx.splitlines() if re.match(r'(Total frames rendered|Janky frames|90th percentile)',line.strip())],
                'pss_kib':int(pss[1]) if pss else None}
            self.shot('after-flings-' + kind)
            self.press('return-current')

    def location(self):
        self.home()
        self.learn()
        self.mode('passages')
        self.layout('list')
        self.shot('last-row-compact', 'node-5470')
        self.layout('path')
        assert '1430' in label(self.get('learn-continue'))
        self.size('standard')
        self.home()
        self.learn()
        self.shot('last-path-cold', 'node-5470')
        assert all(name_ in {name(n) for n in self.last} for name_ in ('node-5468','node-5469'))
        self.layout('tree')
        self.shot('last-tree-cold', 'node-5470')
        assert 'Reading 3' in label(self.get('learn-continue'))
        self.layout('list')
        self.shot('last-list-cold', 'node-5470')
        self.mode('stories')
        self.layout('tree')
        self.shot('story-number-cold')
        assert 'Story 27' in label(self.get('learn-continue'))

    def layers(self):
        self.home()
        self.learn()
        self.mode('passages')
        self.press('learn-continue')
        self.get('passage-back')
        self.press('layers')
        sw=self.get('translation',scroll=True)
        if sw.get('checked')!='true':
            self.press('translation')
        self.press('apply-layers')
        self.shot('two-layers', 'passage-back')
        lines=[n for n in self.last if name(n).startswith('reader-line-1430-') and bounds(n)[3]-bounds(n)[1]>30]
        assert lines, 'Open Raagmala on Ang 1430 before this check'
        assert any('Translation.' in label(n) and 'Meaning.' in label(n) for n in lines)
        assert not any(smoke.GURMUKHI.search(label(n)) for n in lines)
        self.press(name(lines[0]))
        self.shot('translation-credits','bookmark-line')
        self.press('sheet-close')
        self.press('passage-back')

    def paaths(self):
        self.size('standard')
        self.night()
        self.home()
        self.press('tab-reader')
        self.shot('full-catalogue', 'more-prayers')
        prayers = list(smoke.PRAYERS) + ['anand-sahib','ardas','chaupai-sahib','shabad-hazare','kirtan-sohila','tav-prasad-savaiye']
        for i,k in enumerate(prayers):
            nodes = self.last if self.last else self.fresh()
            if i>=4:
                toggle = self.match(nodes, 'more-prayers')
                if toggle is not None and 'More prayers' in label(toggle):
                    self.press('more-prayers')
            title = label(self.get(k, scroll=True)).split(' · ')[0]
            self.press(k)
            self.shot('paath-'+k,'reader-line-1')
            heading = next((label(n) for n in self.last if title in label(n)),None)
            first = label(self.get('reader-line-1'))
            assert first and heading, (k,title,heading)
            assert not any(smoke.GURMUKHI.search(label(n)) for n in self.last if name(n).startswith('reader-line-'))
            self.report.setdefault('paaths',{})[k] = {'title':title,'label':heading,'line':'reader-line-1'}
            self.save()
            self.press('reader-back')
        assert len(self.report['paaths'])==10

    def rotation(self):
        self.size('standard')
        self.night()
        self.home()
        self.learn()
        self.mode('passages')
        self.layout('tree')
        here = label(self.get('learn-continue'))
        self.shot('before-rotation')
        try:
            self.shell('wm', 'user-rotation', 'lock', '1')
            time.sleep(2)
            self.shot('landscape-learn','learn-continue')
            assert here.replace('Passages ','')==label(self.get('learn-continue')).replace('Passages ','')
            row = self.get('learn-continue')
            self.report['rotation_width_px']=bounds(row)[2]
            assert self.report['rotation_width_px']>1080
            self.layout('path')
            self.shot('landscape-path','learn-continue')
        finally:
            self.shell('wm', 'user-rotation', 'lock','0')
            time.sleep(1.3)
            self.shell('wm', 'user-rotation','free')
        self.shot('after-rotation','learn-continue')
        assert 'Path' in label(self.get('learn-view'))

    def offline(self):
        # One passage, outside the bundled Angs, in a fresh guest-only run.
        # This cannot affect the host or any other Android device.
        assert self.serial == 'emulator-5582'
        assert self.shell('cmd','connectivity','airplane-mode')=='disabled'
        self.size('standard')
        self.night()
        self.home()
        self.learn()
        self.mode('passages')
        self.layout('tree')
        before = label(self.get('learn-continue'))
        assert '1430' in before and '0 / 5471' in before
        self.press('choose-composition')
        self.press('map-CZHO',scroll=True)
        self.shot('one-item-random', 'node-4870')
        self.press('surprise-scope')
        assert 'Chaubolas' in label(self.get('scope-1'))
        self.press('scope-1')
        assert 'Chaubolas' in label(self.get('surprise-scope'))
        try:
            self.shell('cmd','connectivity','airplane-mode','enable')
            time.sleep(2.5)
            assert self.shell('cmd','connectivity','airplane-mode')=='enabled'
            self.press('surprise')
            self.shot('offline-retry','retry-passage')
            assert self.match(self.last,'passage-complete') is None
        finally:
            self.shell('cmd','connectivity','airplane-mode','disable')
            time.sleep(4)
            assert self.shell('cmd','connectivity','airplane-mode')=='disabled'
        self.press('retry-passage')
        self.shot('recovered-random','passage-back')
        assert any('Chaubole' in label(n) and '1363' in label(n) for n in self.last)
        assert any('Random reading' in label(n) for n in self.last)
        self.swipe()
        time.sleep(1.0)
        self.shot('paused-random','passage-back')
        address = next(label(n) for n in self.last if 'Chaubole' in label(n) and 'Ang' in label(n))
        self.launch('tab-home')
        self.last=[]
        self.learn()
        self.shot('relaunch-with-random','random-menu')
        assert label(self.get('learn-continue')) == before
        self.press('random-menu')
        self.press('resume-random')
        self.shot('resumed-after-restart','passage-back')
        assert any(label(n)==address for n in self.last), address
        n=self.get('passage-complete',scroll=True)
        x,y,r,b=bounds(n)
        if b-y<95:
            self.swipe(scale=.23)
            self.last=[]
            x,y,r,b=bounds(self.get('passage-complete'))
        self.shot('random-before-double-tap','passage-complete')
        # Send both guest input events back-to-back to probe duplicate writes.
        self.shell('input','tap',(x+r)//2,(y+b)//2,'&&','input','tap',(x+r)//2,(y+b)//2)
        time.sleep(1.1)
        self.shot('random-completed','passage-return')
        assert self.match(self.last,'passage-complete') is None
        self.press('passage-return')
        self.shot('ordinary-after-double-tap','learn-continue')
        after=label(self.get('learn-continue'))
        assert before.replace('0 / 5471','1 / 5471') == after, after
        assert self.match(self.last,'random-menu') is None
        self.press('surprise')
        self.shot('scope-exhausted')
        assert any('read every passage' in label(n) for n in self.last)
        repeat=next(n for n in self.last if 'reread one' in label(n).lower())
        self.tapnode(repeat)
        self.last=[]
        self.shot('explicit-reread','passage-back')
        assert any('Chaubole' in label(n) and '1363' in label(n) for n in self.last)
        self.press('passage-back')
        self.press('random-menu')
        self.press('dismiss-random')
        self.press('surprise-scope')
        self.press('scope-0')
        self.press('return-current')
        self.shot('ordinary-after-exhaustion','node-5470')
        assert label(self.get('learn-continue')) == after
        self.report['random_after_relaunch'] = address

    def run(self, steps):
        for step in steps:
            print('Starting',step,flush=True)
            try:
                if step in DISPLAYS:
                    self.views(step)
                else:
                    getattr(self, step)()
                self.report['phases'][step] = 'passed'
            except Exception as e:
                self.report['phases'][step] = str(e)[:300]
                print('FAIL', step, str(e)[:300],flush=True)
                try:
                    self.shot('failed-' + step)
                except Exception:
                    pass
                if step == 'start' and 'hosted edition' not in str(e):
                    self.save()
                    break
            finally:
                self.save()


if __name__ == '__main__':
    phases = ('start','compact','standard','search','late','prefs','large','smoke','perf','rotation','paaths')
    parser = argparse.ArgumentParser()
    parser.add_argument('--build',type=int,required=True)
    parser.add_argument('--out',type=Path,required=True)
    parser.add_argument('--step',choices=phases+('location','layers','offline'),nargs='+')
    args = parser.parse_args()
    phone = Probe(args)
    phone.run(args.step or phases)
    print(json.dumps(phone.report['phases'],indent=2))
    if any(v != 'passed' for v in phone.report['phases'].values()):
        raise SystemExit(1)
