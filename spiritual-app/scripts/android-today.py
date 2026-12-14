"""Check the local daily reading or six due reviews on a named headless API 33 AVD.

Use a young adult English guest with Roman pronunciation, English notes and
the six stories completed by android-opening.py. Expect an unrelated saved
prayer position and a bookmark. Use --seed-position once on an empty library.
--rollover temporarily switches only the emulator's time zone and restores it.
--review is a separate pass after two local dates have elapsed. It expects all
six first reviews due, in completion order. This script never sets the clock,
touches the network settings, signs in or reads app-private state.
--check-seed validates the local inputs without adb.
"""
from __future__ import annotations

import argparse
from datetime import date, datetime, timedelta
import importlib.util
import json
from pathlib import Path
import re
import subprocess
import time

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
spec = importlib.util.spec_from_file_location('android_opening', HERE / 'android-opening.py')
opening = importlib.util.module_from_spec(spec)
spec.loader.exec_module(opening)
flat, smoke = opening.flat, opening.smoke
ANCHOR = date(2026, 12, 14)
# Check the calendar and labels independently of dailyReading/dailyTarget.
# Read editorial copy and verified prayer occurrences from the local sources.
ORACLE = r"""
const {dailySelections} = require('./mobile/daily-selections');
const {prayerLines,corpus} = require('./sources');
const {authorName} = require('./sources/titles');
const assert = require('node:assert/strict');
const prayers = new Map(corpus.prayers.map(p => [p.id,p]));
const days = dailySelections.map(({prayer,ids,meaning,reflection}) => {
  const p = prayers.get(prayer), first = prayerLines.get(ids[0]);
  const start = p.lineIds.indexOf(ids[0]);
  assert(p.complete && start>=0 && first.ang && first.author && [1,2].includes(ids.length));
  assert.deepEqual(p.lineIds.slice(start,start+ids.length),ids);
  const lines = ids.map((id,i) => {
    const l = prayerLines.get(id);
    assert(l.review==='verified' && l.groupId===first.groupId && l.ang===first.ang && l.author===first.author);
    return {index:start+i+1,roman:l.roman.replace(/\|/g,'॥'),note:l.meanings.en.text};
  });
  const credit = {};
  for (const lang of ['en','hi']) credit[lang] = authorName(first.author,lang)+' · '+(lang==='en'?'Ang ':'अंग ')+first.ang;
  return {ids,lines,prayer,title:prayer==='rehraas-sahib'?'Rehras Sahib':p.title.en,credit,
    meaning:meaning.en,reflection:reflection.en};
});
const seed = prayerLines.get(prayers.get('jaap-sahib').lineIds[6]);
console.log(JSON.stringify({days,seedLine:seed.roman.replace(/\|/g,'॥')}));
"""


def calendar():
    raw = subprocess.check_output(['node', '--import', 'tsx', '-'], input=ORACLE.encode(),
                                  cwd=ROOT, timeout=60)
    data = json.loads(raw.decode('utf-8'))
    days = data['days']
    assert len(days) > 1 and len({d['ids'][0] for d in days}) == len(days)
    assert not smoke.GURMUKHI.search(raw.decode('utf-8'))
    for i, item in enumerate(days):
        assert item['prayer'] != 'jaap-sahib' and item['reflection'] and item['meaning']
        assert today(days, ANCHOR + timedelta(days=i-len(days))) == item
        assert item['ids'] != days[i-1]['ids']
        assert all(line['roman'] and line['note'] for line in item['lines'])
    return days, data['seedLine']


def today(days, local):
    return days[(local - ANCHOR).days % len(days)]


def alternate(utc, current):
    # Choose a neighbouring local date well clear of midnight. These Pacific
    # zones have fixed offsets. Use the emulator's UTC reading, never host time.
    options = []
    for zone, hours in [('Pacific/Pago_Pago', -11), ('Pacific/Honolulu', -10),
                        ('Pacific/Tarawa', 12), ('Pacific/Kiritimati', 14)]:
        there = utc + timedelta(hours=hours)
        minute = there.hour * 60 + there.minute
        if abs((there.date() - current).days) == 1:
            options.append((min(minute, 1439-minute), zone, there.date()))
    margin, zone, target = max(options)
    assert margin >= 5, 'Too close to a date boundary'
    return zone, target


def spoken(node):
    return flat(node.get('content-desc', ''))


class Today(opening.Opening):
    def __init__(self, args, report):
        super().__init__(args, report)
        assert self.shell('getprop', 'ro.build.version.sdk') == '33', 'Expected API 33'
        self.audit = True
        self.language_menu = False
        self.touch = round(48 * int(re.findall(r'\d+', self.shell('wm', 'density'))[-1]) / 160) - 1
        self.report.update(mode='review' if args.review else 'daily', days=[], viewport=[self.w, self.h])
        for key in ('pauses', 'recovered', 'completed'):
            del self.report[key]
        self.report['reviews'] = []
        self.save()

    def save(self):
        self.report['seconds'] = round(time.monotonic() - self.started, 1)
        (self.out / 'today.json').write_text(json.dumps(self.report, indent=2), encoding='utf-8')

    def screen(self):
        nodes = super().screen()
        if self.language_menu:
            # The native name in the language picker is the only Punjabi
            # control. No hidden verse may leak here or anywhere else.
            for n in nodes:
                assert all(word == 'ਪੰਜਾਬੀ' for word in re.findall('[\u0a00-\u0a7f]+', smoke.label(n)))
        return nodes

    def swipe(self, *args, **kwargs):
        super().swipe(*args, **kwargs)
        self.cache = None

    def reach(self, key, up=True, height=None, attempts=11):
        # uiautomator sometimes includes off-screen children with a zero or
        # negative clipped height. Never click one of those rectangles.
        minimum = self.touch if height is None else height
        for _ in range(attempts):
            node = self.match(self.screen(), key)
            if node is not None:
                x, y, right, bottom = smoke.bounds(node)
                if bottom - y >= minimum and 0 <= y < bottom <= self.h and 0 <= x < right <= self.w:
                    return node
                up = y > self.h * .42
            self.swipe(up=up, scale=.28)
        raise AssertionError(('Unreachable', key))

    def button(self, key, fragment, up=True):
        node = self.reach(key, up)
        assert node.get('class') == 'android.widget.Button' and node.get('clickable') == 'true'
        assert node.get('enabled') == 'true' and flat(fragment) in spoken(node), (key, flat(fragment), spoken(node))
        x, _, right, _ = smoke.bounds(node)
        assert right-x >= self.touch, (key, 'narrow touch target')
        return node

    def copy(self, text):
        expected = flat(text)

        def visible(n):
            if flat(n.get('text', '')) != expected:
                return False
            x, y, right, bottom = smoke.bounds(n)
            return right > x and bottom - y >= self.touch // 3

        self.wait_for(visible, 'daily text', tries=8, scroll=True)

    def profile_check(self, key):
        self.tapnode(self.button('settings', 'Settings', False))
        self.expect('Guest')
        self.expect(f"6 / {self.report['count']} lessons complete · 150 XP")
        self.button('language', 'English')
        self.button('life-stage', 'Young adult')
        self.capture(key)
        if key == '01-profile':
            self.tap('reading-settings')
            for control, checked in [('original', False), ('pronounce-roman', True),
                                     ('meaning', True), ('translation', False), ('meaning-language-en', True)]:
                assert self.reach(control, height=20).get('checked') == str(checked).lower(), control
            self.tap('sheet-close')
            self.button('check-course', self.report['edition'])
        self.tap('back')
        self.find('continue')

    def language(self, lang):
        self.tapnode(self.reach('settings', False))
        self.tap('language', True)
        self.language_menu = True
        self.audit = False
        try:
            self.tap('lang-' + lang)
            self.find('back')
        finally:
            self.audit = True
            self.language_menu = False
            self.cache = None
        self.tap('back')
        self.find('continue')

    def seed_position(self, line):
        self.button('keep-reading', 'Read from the beginning')
        self.tap('tab-reader')
        self.tap('jaap-sahib', True)
        self.find('reader-back', tries=8)
        verse = self.button('reader-line-7', line)
        self.tapnode(verse)
        self.expect('Line 7')
        self.tapnode(self.button('bookmark-line', 'Bookmark this line'))
        self.find('reader-back')
        self.back()
        self.tap('bookmarks', True)
        self.tapnode(self.button('saved-0', line))
        self.find('reader-back', tries=8)
        self.button('reader-line-7', 'Bookmarked')
        self.launch('continue')
        self.report['seeded'] = 'Jaap Sahib line 7'

    def library(self, key):
        # Snapshot both independently. The first bookmark need not be the
        # most recent reading position and the section title alone is coarse.
        self.tap('tab-reader')
        outline = spoken(self.button('bookmarks', 'Bookmarks'))
        self.tap('bookmarks')
        first = spoken(self.button('saved-0', ''))
        assert first and ' · ' in first
        self.capture(key + '-bookmark')
        self.tap('sheet-close')
        self.tap('tab-home')
        self.reach('settings', False)
        link = self.button('keep-reading', 'Keep reading')
        self.tapnode(link)
        self.find('reader-back')
        verses = [n for n in self.screen() if smoke.name(n).startswith('reader-line-')
                  and self.match([n], smoke.name(n)) is not None]
        head = min(verses, key=lambda n: smoke.bounds(n)[1])
        assert spoken(head) and 'Selected line' not in spoken(head)
        self.capture(key + '-position')
        self.back()
        self.find('tab-home')
        return (outline, first, spoken(link), smoke.name(head), spoken(head))

    def local(self):
        return date.fromisoformat(self.shell('date', '+%Y-%m-%d'))

    def source(self, item, key):
        self.tap('today-context')
        self.find('reader-back', tries=8)
        self.expect(item['title'])
        for i, line in enumerate(item['lines']):
            node = self.button('reader-line-' + str(line['index']), line['roman'])
            assert flat(line['note']) in spoken(node)
            assert ('Selected line' in spoken(node)) == (i == 0)
            self.capture(key + '-line-' + str(i+1))
            if not i:
                self.tapnode(node)
                self.find('sheet-close')
                self.expect(f"{item['title']} · Ang {item['credit']['en'].split()[-1]} · Line {line['index']}")
                self.capture(key + '-citation')
                self.tap('sheet-close')
                self.find('reader-back')
        self.swipe(scale=.28)
        self.find('reader-back')
        self.back()
        assert self.find('tab-home').get('selected') == 'true'

    def card(self, days, local, key, lang='en', context=False):
        assert self.local() == local, 'Local date changed unexpectedly'
        item = today(days, local)
        hindi = lang == 'hi'
        label = 'आज की एक पंक्ति' if hindi else 'A line for today'
        toggle = ('सोचें' if hindi else 'Reflect') + ' · ' + label
        credit = item['credit'][lang]
        # Changing the interface does not change the user's reading layers.
        self.button('today-details', toggle)
        passage = self.reach('today-passage')
        words = spoken(passage)
        assert passage.get('class') == 'android.widget.TextView'
        assert ('रोमन उच्चारण' if hindi else 'Roman pronunciation') in words
        assert flat(' '.join(line['roman'] for line in item['lines'])) in words
        assert ('एक भाव' if hindi else 'One reading') in words
        assert flat(item['meaning']) in words and flat(credit) in words
        self.copy(' '.join(line['roman'] for line in item['lines']))
        self.copy(('एक भाव' if hindi else 'One reading') + ' · ' + item['meaning'])
        self.copy(credit)
        assert not any(smoke.name(n) == 'today-reflection' for n in self.screen())
        self.capture(key + '-line')
        self.tapnode(self.button('today-details', toggle, False))
        less = ('समेटें' if hindi else 'Less') + ' · ' + label
        self.button('today-details', less, False)
        self.copy(item['reflection'])
        self.button('today-context', ('संदर्भ में पढ़ें' if hindi else 'Read in context') + ' · ' + credit)
        self.capture(key + '-expanded')
        if context:
            self.source(item, key)
        self.tapnode(self.button('today-details', less, False))
        self.button('today-details', toggle, False)
        assert not any(smoke.name(n) == 'today-reflection' for n in self.screen())
        self.report['days'].append(dict(date=str(local), ids=item['ids'], label=credit, screen=key))
        self.save()
        return words

    def set_zone(self, zone):
        # The value restored below comes from the emulator. Restrict even
        # that input before passing it to the Android shell.
        assert re.fullmatch(r'[A-Za-z][A-Za-z0-9_+./-]{0,80}', zone)
        assert self.adb('emu', 'avd', 'name').decode().splitlines()[0].strip() == self.report['avd']
        assert self.shell('getprop', 'ro.kernel.qemu') == '1'
        self.shell('cmd', 'alarm', 'set-timezone', zone)
        self.cache = None
        for _ in range(15):
            if self.shell('getprop', 'persist.sys.timezone') == zone:
                return
            time.sleep(.2)
        raise RuntimeError('Emulator did not accept or retain the requested zone')

    def rollover(self, days, local):
        original = self.shell('getprop', 'persist.sys.timezone')
        assert re.fullmatch(r'[A-Za-z][A-Za-z0-9_+./-]{0,80}', original)
        # API 33 returns 255 for its usage screen, zero for set-timezone.
        # Accept the usage exit only here and still require the named verb.
        try:
            usage = self.adb('shell', 'cmd', 'alarm', 'help')
        except subprocess.CalledProcessError as error:
            if error.returncode != 255:
                raise
            usage = error.output
        assert b'set-timezone TZ' in usage
        utc = datetime.fromisoformat(self.shell('date', '-u', '+%Y-%m-%dT%H:%M:%S'))
        zone, target = alternate(utc, local)
        assert zone != original and today(days, target)['ids'] != today(days, local)['ids']
        pid = self.shell('pidof', smoke.APP)
        assert pid.isdigit()
        self.report['timezone'] = dict(original=original, target=zone, restored=False)
        self.save()
        try:
            self.key('HOME')
            self.set_zone(zone)
            assert self.local() == target
            self.shell('am', 'start', '-W', '-n', smoke.APP + '/.MainActivity')
            assert self.shell('pidof', smoke.APP) == pid, 'Expected a warm foreground'
            self.find('tab-home')
            self.reach('settings', False)
            self.card(days, target, '08-foreground')
            assert self.shell('getprop', 'persist.sys.timezone') == zone
        finally:
            self.set_zone(original)
            self.report['timezone']['restored'] = True
            self.save()
        # The second change happens in the foreground. The app refreshes
        # every 30 s. Do not tap a tab or restart to provoke a rerender.
        assert self.local() == local, 'Midnight crossed during the test'
        expected = flat(today(days, local)['meaning'])
        start = time.monotonic()
        self.reach('today-passage')
        while expected not in spoken(self.find('today-passage')):
            assert time.monotonic() - start < 38, 'No in-place local-day refresh'
            time.sleep(1)
            self.cache = None
        self.report['timezone']['refreshSeconds'] = round(time.monotonic() - start, 1)
        assert self.shell('pidof', smoke.APP) == pid, 'Unexpected restart'
        self.reach('settings', False)
        self.card(days, local, '09-restored')

    def review(self, stories):
        for i, (entry, variant, source) in enumerate(stories):
            key = 'review-' + str(i+1)
            prompt = variant['recall']
            home = self.button('continue', 'Time to revisit', False)
            assert flat(variant['title']) in spoken(home) and spoken(home).endswith('Review')
            self.capture(key + '-due')
            self.tapnode(home)
            self.expect('A little later')
            if prompt.get('situation'):
                self.expect(prompt['situation'], True)
            self.expect(prompt['prompt'], True)
            assert self.find('advance').get('enabled') == 'false'
            self.capture(key + '-recall')
            if not i:
                self.tapnode(self.button('lesson-source', 'Read the source'))
                self.find('sheet-close')
                self.tapnode(self.reach('open-source', attempts=28))
                self.find('reader-back', tries=8)
                anchor = int(entry['lineIds'][0].split('.')[1])
                line = self.button('reader-line-' + str(anchor), source)
                assert 'Selected line' in spoken(line)
                self.capture(key + '-source')
                self.back()
                self.expect(prompt['prompt'], True)
                wrong = self.choose(prompt, True)
                self.button('advance', 'Try again')
                self.capture(key + '-wrong')
                self.launch('continue')
                self.tap('continue')
                self.expect('Look again')
                self.expect(wrong['feedback'])
                self.capture(key + '-restored')
                self.tap('advance')
                self.expect(prompt['prompt'], True)
                assert self.find('advance').get('enabled') == 'false'
            self.choose(prompt)
            self.button('advance', 'Finish')
            self.capture(key + '-feedback')
            self.tap('advance')
            self.find('learn-continue', tries=8)
            self.tap('tab-home')
            self.find('continue')
            self.report['reviews'].append(dict(id=entry['id'], task=prompt['id']))
            self.save()
        self.launch('continue')
        self.button('continue', 'Continue learning')
        self.capture('review-queue-cleared')

    def exercise(self, args, stories, days, line):
        self.launch('continue')
        self.capture('00-home')
        self.profile_check('01-profile')
        if args.seed_position:
            self.seed_position(line)
        before = self.library('02-before')
        self.launch('continue')
        local = self.local()
        self.report['startDate'] = str(local)
        if args.review:
            self.review(stories)
            self.card(days, local, '03-after-reviews')
        else:
            home = self.button('continue', 'Continue learning')
            words = self.card(days, local, '03-first', context=True)
            self.launch('continue')
            assert spoken(self.find('continue')) == spoken(home)
            assert self.card(days, local, '04-restart') == words
            try:
                self.language('hi')
                self.card(days, local, '05-hindi', lang='hi')
            finally:
                self.launch('continue')
                self.language('en')
            assert self.card(days, local, '06-english') == words
            if args.rollover:
                self.rollover(days, local)
        self.launch('continue')
        after = self.library('10-after')
        assert before == after, 'Saved bookmark, reading position or layers changed'
        self.report['preserved'] = dict(bookmark=True, row=before[3], xp=150)
        self.launch('continue')
        self.profile_check('11-profile')
        assert self.local() == local
        self.report['status'] = 'passed'
        self.save()


def main():
    if not __debug__:
        raise RuntimeError('Run with assertions enabled')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--serial')
    parser.add_argument('--avd')
    parser.add_argument('--version-code', type=int)
    parser.add_argument('--out', type=Path)
    parser.add_argument('--seed-position', action='store_true')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--rollover', action='store_true')
    mode.add_argument('--review', action='store_true')
    mode.add_argument('--check-seed', action='store_true')
    args = parser.parse_args()
    args.lang, args.stage = 'en', 'young'
    if not args.check_seed:
        if not args.serial or not args.avd or not args.avd.strip() or not args.version_code or not args.out:
            parser.error('Supply --serial emulator-NNNN --avd NAME --version-code N --out EXTERNAL_DIRECTORY')
        args.out = args.out.resolve()
        if (args.out == ROOT.parent or ROOT.parent in args.out.parents or
                args.out.exists() and (not args.out.is_dir() or any(args.out.iterdir()))):
            parser.error('--out must be an empty directory outside the repository')
    report, stories = opening.opening(args.lang, args.stage)
    days, line = calendar()
    if args.check_seed:
        for hour in range(24):
            utc = datetime(2026, 12, 31, hour, 59)
            for offset in range(-12, 15):
                alternate(utc, (utc + timedelta(hours=offset)).date())
        print('Checked', report['edition'], len(days), 'daily readings and', len(stories), 'reviews')
        return
    device = Today(args, report)
    try:
        device.exercise(args, stories, days, line)
    except BaseException:
        device.report['status'] = 'failed'
        device.save()
        raise
    print('PASS', device.report['mode'], '6 completions and 150 XP preserved', flush=True)


if __name__ == '__main__':
    main()
