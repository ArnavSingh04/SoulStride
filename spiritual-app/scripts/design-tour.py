"""Design screenshot tour on a named disposable emulator (SSClean108 or SSRoot108).

Drives a guest through every main screen at a compact (720x1280 @ 320 dpi)
or large (1080x2400 @ 420 dpi) display, in light and dark, with Android font
scales, three locales and, when present, the selectable palettes. Each step is
independent: a missing control is logged and the tour continues, so the same
script captures the baseline (Preview 120) and the redesigned build.

    py -3.12 -B scripts/design-tour.py --serial emulator-5560 --avd SSClean108 \
        --size compact --out evidence/ang100/design/before/compact [--clean APK]

Never point it at an upgrade-test emulator. Screenshots contain synthetic guest
state only: no account, invitation, Guide question or recording.
"""
from __future__ import annotations
from pathlib import Path
import argparse
import importlib.util
import json
import re
import statistics
import subprocess
import time

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('smoke', HERE / 'android-smoke.py')
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)
APP = smoke.APP
ALLOWED = {'SSClean108', 'SSRoot108'}
SIZES = {'compact': ('720x1280', 320), 'large': ('1080x2400', 420)}


class Tour(smoke.TestPhone):
    def __init__(self, serial, out, avd, xml_dir):
        if avd not in ALLOWED:
            raise RuntimeError('Only the disposable design emulators may be used')
        self.xml_dir = Path(xml_dir)
        self.xml_dir.mkdir(parents=True, exist_ok=True)
        super().__init__(serial, out, avd)
        self.log = []

    def refresh_size(self):
        self.w, self.h = map(int, re.findall(r'\d+', self.shell('wm', 'size'))[-2:])

    def shot(self, key):
        """PNG into evidence, sanitised hierarchy beside it in the scratch folder."""
        time.sleep(.6)
        nodes = self.screen()
        if any(n.get('password') == 'true' for n in nodes):
            raise RuntimeError('Credential form must stay out of evidence')
        data = self.adb('exec-out', 'screencap', '-p')
        assert data[:8] == b'\x89PNG\r\n\x1a\n'
        (self.out / (key + '.png')).write_bytes(data)
        rows = [{k: n.get(k) for k in ('resource-id', 'text', 'content-desc', 'bounds', 'clickable', 'class')}
                for n in nodes if n.get('package') == APP and (smoke.name(n) or smoke.label(n))]
        (self.xml_dir / (key + '.json')).write_text(json.dumps(rows, ensure_ascii=False, indent=0), encoding='utf8')
        print('Screen', key, flush=True)

    def step(self, key, fn):
        try:
            fn()
            self.log.append((key, 'ok'))
        except Exception as e:  # keep touring; record what was missing
            print('Step failed', key, repr(e)[:300], flush=True)
            self.log.append((key, 'failed: ' + repr(e)[:200]))
            try:
                self.key('BACK')
            except Exception:
                pass

    def has(self, key):
        return self.match(self.screen(), key) is not None

    def maybe(self, key, delay=.45):
        n = self.match(self.screen(), key)
        if n is not None:
            self.tapnode(n, delay)
            return True
        return False

    def home(self):
        for _ in range(5):
            if self.has('tab-home'):
                self.tap('tab-home')
                return
            self.key('BACK')
        self.launch('tab-home')

    def settings_for(self, dark=False, font=1.0):
        self.shell('cmd', 'uimode', 'night', 'yes' if dark else 'no')
        self.shell('settings', 'put', 'system', 'font_scale', str(font))
        time.sleep(1.2)


def display(t: Tour, size):
    res, dpi = SIZES[size]
    t.shell('wm', 'size', res)
    t.shell('wm', 'density', str(dpi))
    time.sleep(1.5)
    t.refresh_size()


def perf(t: Tour, out: Path, label: str):
    """Cold and warm launch, memory and a reader scroll sample."""
    result = {}
    cold, warm = [], []
    for _ in range(5):
        t.shell('am', 'force-stop', APP)
        time.sleep(1.2)
        r = t.shell('am', 'start', '-W', '-n', APP + '/.MainActivity')
        cold.append(int(re.search(r'TotalTime:\s*(\d+)', r)[1]))
        time.sleep(3.5)
    for _ in range(5):
        t.key('HOME')
        time.sleep(1.2)
        r = t.shell('am', 'start', '-W', '-n', APP + '/.MainActivity')
        m = re.search(r'TotalTime:\s*(\d+)', r)
        if m:
            warm.append(int(m[1]))
        time.sleep(1.5)
    result['cold_ms'] = cold
    result['cold_median_ms'] = statistics.median(cold)
    result['warm_ms'] = warm
    result['warm_median_ms'] = statistics.median(warm) if warm else None
    t.find('tab-home', tries=12)
    time.sleep(2)
    mem = t.shell('dumpsys', 'meminfo', APP)
    m = re.search(r'TOTAL PSS:\s*(\d+)', mem) or re.search(r'TOTAL\s+(\d+)', mem)
    result['home_pss_kib'] = int(m[1]) if m else None
    # Reader scroll: Japji from the start, 15 flings.
    try:
        t.tap('tab-reader')
        t.tap('japji-sahib')
        t.find('reader-back', tries=10)
        time.sleep(1.5)
        t.shell('dumpsys', 'gfxinfo', APP, 'reset')
        for _ in range(15):
            t.shell('input', 'swipe', t.w // 2, int(t.h * .8), t.w // 2, int(t.h * .25), 220)
            time.sleep(.35)
        g = t.shell('dumpsys', 'gfxinfo', APP)
        def num(pat):
            mm = re.search(pat, g)
            return mm[1] if mm else None
        result['scroll'] = {'frames': num(r'Total frames rendered:\s*(\d+)'),
                            'janky': num(r'Janky frames:\s*(\d+ \([\d.]+%\))'),
                            'p50': num(r'50th percentile:\s*(\d+ms)'),
                            'p90': num(r'90th percentile:\s*(\d+ms)'),
                            'p95': num(r'95th percentile:\s*(\d+ms)'),
                            'p99': num(r'99th percentile:\s*(\d+ms)')}
        mem = t.shell('dumpsys', 'meminfo', APP)
        m = re.search(r'TOTAL PSS:\s*(\d+)', mem) or re.search(r'TOTAL\s+(\d+)', mem)
        result['reader_pss_kib'] = int(m[1]) if m else None
        t.tap('reader-back')
    except Exception as e:
        result['scroll_error'] = repr(e)[:200]
    pkg = t.shell('pm', 'path', APP)
    result['apk_path_present'] = bool(pkg)
    (out / ('perf-' + label + '.json')).write_text(json.dumps(result, indent=1), encoding='utf8')
    print('Perf', label, json.dumps(result), flush=True)
    return result


def onboarding(t: Tour, lang='en'):
    t.launch('lang-' + lang)
    t.shot('01-welcome-language')
    t.tap('lang-' + lang)
    t.shot('02-welcome-stage')
    t.tap('stage-young')
    t.shot('03-welcome-script')
    t.tap('begin')
    t.find('tab-home', tries=10)
    time.sleep(1.5)
    t.shot('04-home-new')


def learn(t: Tour, suffix=''):
    t.tap('tab-learn')
    time.sleep(1)
    t.shot('10-learn' + suffix)
    if suffix:
        return
    def picker():
        t.tap('choose-study')
        t.shot('11-learn-choose')
        t.tap('path-search', delay=1.0)
        t.text('shabad 5')
        time.sleep(1.0)
        t.shot('15-learn-search-keyboard')
        t.key('BACK')
        t.key('BACK')
        if t.has('sheet-close'):
            t.tap('sheet-close')
    t.step('learn-picker', picker)
    def preview():
        nodes = [n for n in t.screen() if smoke.name(n).startswith('node-') and n.get('selected') != 'true']
        if not nodes:
            raise AssertionError('no node')
        t.tapnode(nodes[-1], 1.0)
        t.shot('12-learn-preview')
        t.key('BACK')
    t.step('learn-preview', preview)
    def expand():
        t.tap('strand-siree', scroll=True)
        time.sleep(.6)
        t.shot('13-learn-siree')
        secs = [n for n in t.screen() if smoke.name(n).startswith('section-siree')]
        if secs:
            t.tapnode(secs[min(2, len(secs) - 1)], .8)
            t.shot('14-learn-siree-section')
    t.step('learn-expand', expand)
    t.step('learn-scrolled', lambda: (t.swipe(steps=3), t.shot('16-learn-scrolled')))


def lesson(t: Tour):
    t.tap('tab-learn')
    t.maybe('return-current')
    t.tap('learn-continue')
    time.sleep(2)
    t.find('advance', tries=12)
    t.shot('20-lesson-story')
    t.tap('advance')
    time.sleep(1)
    t.shot('21-lesson-passage')
    t.step('lesson-aa', lambda: (t.tap('layers'), t.shot('22-reading-options'), t.key('BACK')))
    t.read_on()
    t.tap('advance')
    time.sleep(.8)
    t.shot('23-lesson-question')
    # Choose the first option then check: either feedback is useful evidence.
    opts = [n for n in t.screen() if smoke.name(n).startswith('answer-')]
    if opts:
        t.tapnode(opts[0])
        t.shot('24-lesson-selected')
        t.tap('advance')
        time.sleep(.6)
        t.shot('25-lesson-feedback')
    t.step('lesson-source', lambda: (t.tap('lesson-source'), t.shot('26-lesson-source'), t.key('BACK')))
    t.tap('close-lesson')


def reader(t: Tour, suffix=''):
    t.tap('tab-reader')
    time.sleep(.8)
    t.shot('30-read-library' + suffix)
    t.tap('japji-sahib')
    t.find('reader-back', tries=10)
    time.sleep(1.2)
    t.shot('31-read-japji' + suffix)
    if not suffix:
        t.step('read-line', lambda: (t.tap('reader-line-3'), t.shot('32-read-line-details'), t.key('BACK')))
        t.step('read-search', lambda: (t.tap('open-search'), t.shot('33-read-search'), t.key('BACK')))
        t.step('read-scroll', lambda: (t.swipe(steps=6), t.shot('34-read-japji-later')))
    t.tap('reader-back')


def routine(t: Tour):
    t.tap('tab-routine')
    t.shot('40-routine-empty')
    t.step('routine-editor', lambda: (t.tap('add-slot'), t.shot('41-routine-editor'), t.tap('cancel-slot')))


def guide(t: Tour):
    t.tap('tab-guide')
    time.sleep(1.5)
    t.shot('50-guide')
    def keyboard():
        fields = [n for n in t.screen() if n.get('class') == 'android.widget.EditText']
        if not fields:
            raise AssertionError('no text field')
        t.tapnode(fields[0], 1.2)
        t.shot('51-guide-keyboard')
        t.key('BACK')
    t.step('guide-keyboard', keyboard)


def settings(t: Tour):
    t.home()
    t.tap('settings')
    time.sleep(.8)
    t.shot('60-settings')
    t.swipe(steps=2)
    t.shot('61-settings-more')
    t.swipe(steps=3)
    t.shot('62-settings-end')
    t.tap('back')


def live(t: Tour):
    t.home()
    t.tap('home-live')
    time.sleep(1.2)
    t.shot('70-live')
    t.key('BACK')


def palettes(t: Tour):
    """Only on builds with selectable palettes (testID palette-<name>)."""
    t.home()
    t.tap('settings')
    try:
        t.find('palette-teal', scroll=True)
    except AssertionError:
        t.tap('back')
        return False
    t.shot('63-appearance')
    for name in ('saffron', 'earth', 'teal'):
        t.tap('palette-' + name)
        time.sleep(.6)
        t.shot('64-appearance-' + name)
        if name != 'teal':
            t.home()
            t.shot('05-home-' + name)
            t.tap('tab-learn')
            t.shot('14-learn-' + name)
            t.tap('tab-reader')
            t.tap('japji-sahib')
            time.sleep(1)
            t.shot('35-read-japji-' + name)
            t.tap('reader-back')
            t.home()
            t.tap('settings')
            t.find('palette-teal', scroll=True)
            time.sleep(.5)
    t.home()
    return True


def setting(t: Tour, key):
    t.home()
    t.tap('settings')
    t.tap(key, scroll=True)
    time.sleep(.8)
    t.home()


def night_and_contrast(t: Tour):
    """In-app Dark on a light phone (night reading at a Gurdwara) and high contrast."""
    t.home()
    t.tap('settings')
    try:
        t.find('theme-dark', scroll=True)
    except AssertionError:
        t.tap('back')
        return False
    t.tap('theme-dark')
    time.sleep(1)
    t.home()
    t.shot('09-home-app-dark')
    t.tap('tab-reader')
    t.tap('japji-sahib')
    time.sleep(1.2)
    t.shot('36-read-japji-app-dark')
    t.tap('reader-back')
    t.tap('tab-learn')
    t.shot('17-learn-app-dark')
    setting(t, 'theme-system')
    setting(t, 'contrast')
    t.shot('09-home-high-contrast')
    t.tap('tab-reader')
    t.tap('japji-sahib')
    time.sleep(1.2)
    t.shot('37-read-japji-high-contrast')
    t.tap('reader-back')
    setting(t, 'contrast')
    return True


def offline(t: Tour):
    """An uncached Siree Raag preview with the network off, then back online."""
    t.tap('tab-learn')
    t.maybe('return-current')
    t.online(False)
    try:
        secs = [n for n in t.screen() if smoke.name(n).startswith('section-siree')]
        if not secs:
            t.tap('strand-siree', scroll=True)
            time.sleep(.6)
            t.swipe(steps=2)
            secs = [n for n in t.screen() if smoke.name(n).startswith('section-siree')]
        t.tapnode(secs[-1], .8)
        nodes = [n for n in t.screen() if smoke.name(n).startswith('node-')]
        t.tapnode(nodes[-1], 2.5)
        t.shot('18-learn-offline-preview')
        t.key('BACK')
    finally:
        t.online(True)


def reminder(t: Tour):
    """A real routine reminder, to see the status bar and shade icon."""
    t.home()
    t.tap('tab-routine')
    t.tap('add-slot')
    h, m, sec = map(int, t.shell('date', '+%H:%M:%S').split(':'))
    m += 2 if sec < 40 else 3
    h, m = (h + m // 60) % 24, m % 60
    t.set_clock(h, m)
    t.tap('remind')
    t.tap('save-slot', True)
    for key in ('permission_allow_button', 'Allow'):
        if t.maybe(key, 1.0):
            break
    t.shot('42-routine-reminder-set')
    t.key('HOME')
    deadline = time.time() + 240
    while time.time() < deadline:
        if APP in t.shell('cmd', 'notification', 'list'):
            break
        time.sleep(10)
    time.sleep(3)
    t.shell('cmd', 'statusbar', 'expand-notifications')
    time.sleep(2)
    data = t.adb('exec-out', 'screencap', '-p')
    (t.out / '43-reminder-shade.png').write_bytes(data)
    t.shell('cmd', 'statusbar', 'collapse')
    t.launch('tab-home')


def sources(t: Tour):
    """Every source link has a one-step route back to where it was opened."""
    t.tap('tab-learn')
    t.maybe('return-current')
    nodes = [n for n in t.screen() if smoke.name(n).startswith('node-') and n.get('selected') != 'true']
    t.tapnode(nodes[-1], 1.0)
    t.tap('preview-source', delay=1.5)
    t.find('reader-back', tries=10)
    t.shot('19-learn-source-open')
    t.tap('reader-back', delay=1.0)
    t.find('preview-source', tries=6)
    t.shot('19-learn-source-back')
    t.key('BACK')
    t.home()
    t.tap('today-context', scroll=True, delay=1.5)
    t.find('reader-back', tries=10)
    t.shot('38-daily-line-source')
    t.key('BACK')
    time.sleep(.8)
    t.shot('38-daily-line-back')


def locale(t: Tour, lang):
    t.home()
    t.tap('settings')
    t.tap('language')
    t.tap('lang-' + lang)
    time.sleep(1)
    t.home()
    t.shot('80-home-' + lang)
    t.tap('tab-reader')
    t.tap('japji-sahib')
    time.sleep(1.2)
    t.shot('81-read-japji-' + lang)
    t.tap('reader-back')
    t.tap('tab-learn')
    t.shot('82-learn-' + lang)
    t.home()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--serial', required=True)
    ap.add_argument('--avd', required=True)
    ap.add_argument('--size', choices=SIZES, required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--xml', default=None)
    ap.add_argument('--clean', help='APK to clean-install first')
    ap.add_argument('--perf', action='store_true')
    ap.add_argument('--only', default='')
    args = ap.parse_args()
    out = Path(args.out)
    t = Tour(args.serial, out, args.avd, args.xml or (out.parent / ('.xml-' + out.name)))
    if args.clean:
        subprocess.run(['adb', '-s', args.serial, 'uninstall', APP], capture_output=True)
        subprocess.check_call(['adb', '-s', args.serial, 'install', args.clean])
    display(t, args.size)
    t.settings_for(False, 1.0)
    t.online(True)
    only = set(filter(None, args.only.split(',')))
    run = lambda k: not only or k in only
    if run('onboard'):
        t.step('onboard', lambda: onboarding(t))
    if run('learn'):
        t.step('learn', lambda: learn(t))
    if run('lesson'):
        t.step('lesson', lambda: lesson(t))
    if run('reader'):
        t.step('reader', lambda: reader(t))
    if run('routine'):
        t.step('routine', lambda: routine(t))
    if run('guide'):
        t.step('guide', lambda: guide(t))
    if run('settings'):
        t.step('settings', lambda: settings(t))
    if run('live'):
        t.step('live', lambda: live(t))
    if run('home'):
        t.step('home', lambda: (t.home(), t.shot('06-home-returning')))
    if run('palettes'):
        t.step('palettes', lambda: palettes(t))
    if run('dark'):
        def dark():
            t.settings_for(True, 1.0)
            t.home()
            t.shot('07-home-dark')
            learn(t, '-dark')
            reader(t, '-dark')
            t.home()
        t.step('dark', dark)
        t.settings_for(False, 1.0)
    if run('sources'):
        t.step('sources', lambda: sources(t))
    if run('reminder'):
        t.step('reminder', lambda: reminder(t))
    if run('offline'):
        t.step('offline', lambda: offline(t))
    if run('night'):
        t.step('night', lambda: night_and_contrast(t))
    if run('font'):
        for scale in ('1.3', '2.0'):
            def big(scale=scale):
                t.settings_for(False, float(scale))
                tag = scale.replace('.', '')
                t.home()
                t.shot('08-home-font' + tag)
                learn(t, '-font' + tag)
                reader(t, '-font' + tag)
                t.home()
            t.step('font' + scale, big)
        t.settings_for(False, 1.0)
    if run('locale'):
        for lang in ('hi', 'pa', 'en'):
            if lang == 'en':
                t.step('locale-en', lambda: locale(t, 'en'))
            else:
                t.step('locale-' + lang, lambda lang=lang: locale(t, lang))
    if args.perf:
        t.step('perf', lambda: perf(t, out, args.size))
    (out / 'tour-log.json').write_text(json.dumps(t.log, indent=1), encoding='utf8')
    t.shell('wm', 'size', 'reset')
    t.shell('wm', 'density', 'reset')
    t.settings_for(False, 1.0)
    print('Tour log', json.dumps(t.log), flush=True)


if __name__ == '__main__':
    main()
