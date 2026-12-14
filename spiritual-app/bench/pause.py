"""Run the private, explicitly named Android lab continuity journey offline.

Requires a synthetic English guest, original script hidden, model installed
through the in-app opt-in, microphone denied and the test observer installed.
No on-device microphone or host audio. The script never installs an APK.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import runpy
import time
import zipfile

from pause_fixture import ROOT, SHA256, END_MS
from pause_score import require, results

TOOLS = runpy.run_path(str(ROOT / 'scripts/android-smoke.py'))
APP = TOOLS['APP']
TestPhone = TOOLS['TestPhone']
label = TOOLS['label']


def guard(phone, build):
    # Do not rely solely on a visible button or a package name shared with
    # the signed family APK. Bind this emulator's bytes to the actual edit.
    require(build > 115, 'Choose a new lab version')
    path = Path(os.environ['LOCALAPPDATA']) / 'SoulStride' / f'SoulStride-{build}-LAB.apk'
    with zipfile.ZipFile(path) as archive:
        require(archive.read('assets/pause.once') == b'', 'The negative-read marker is missing')
        content = archive.read('assets/evaluation.pcm')
        require(hashlib.sha256(content).hexdigest() == SHA256, 'Wrong lab recording')
    info = phone.shell('dumpsys', 'package', APP)
    require(f'versionCode={build} ' in info, 'Unexpected installed build')
    require('android.permission.RECORD_AUDIO: granted=false' in info, 'Deny the microphone on this test AVD')
    apk = phone.shell('pm', 'path', APP).removeprefix('package:')
    require(re.fullmatch(r'/data/app/[A-Za-z0-9_+~=/.-]+/base\.apk', apk), 'Unexpected Android package path')
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    require(phone.shell('sha256sum', apk).split()[0] == digest, 'Installed APK does not match the lab build')
    print('Verified lab APK', build, digest, flush=True)
    return digest


class Replay:
    def __init__(self, phone):
        self.phone = phone
        self.samples = []
        self.started = time.monotonic()

    def observe(self):
        for _ in range(5):
            values = self.phone.shell('am', 'instrument', '-w', 'app.soulstride.metrics/.Sample')
            raw = next((s.split('sample=', 1)[1] for s in values.splitlines()
                        if s.startswith('INSTRUMENTATION_RESULT: sample=')), None)
            if raw:
                nodes = json.loads(raw)
                required = ('lab-summary', 'lab-position', 'lab-history', 'lab-timing')
                if all(x in nodes for x in required):
                    # Observer filters the app package and reads numeric lab
                    # metadata plus an allowlist of public control coordinates.
                    require(len(nodes['lab-summary']) == 5 and len(nodes['lab-position']) == 3,
                            'Unexpected lab controls')
                    session, index, phase = nodes['lab-position']
                    ms = nodes['lab-summary'][3]
                    self.samples.append([round((time.monotonic()-self.started)*1000), session, ms, index, phase])
                    return nodes
            time.sleep(.3)
        raise RuntimeError('No numeric lab samples. Check the AVD, lab build and updated metrics observer.')

    def until(self, description, condition, seconds=20):
        limit = time.monotonic() + seconds
        while time.monotonic() < limit:
            nodes = self.observe()
            if condition(nodes):
                return nodes
            time.sleep(.25)
        raise AssertionError('Timed out waiting for ' + description)

    def tap(self, nodes, key):
        require(key in nodes, 'No control ' + key)
        x, y = nodes[key]
        require(0 < x < self.phone.w and 0 < y < self.phone.h, 'Invalid lab control position')
        self.phone.shell('input', 'tap', x, y)
        time.sleep(.35)

    def automatic(self):
        phone = self.phone
        phone.tap('listen')
        started = time.monotonic()
        session = None
        seen = {}
        while time.monotonic()-started < 140:
            nodes = self.observe()
            sid, index, phase = nodes['lab-position']
            ms = nodes['lab-summary'][3]
            if sid < 0:
                require('listen' in nodes and ms >= END_MS-2000, 'Capture ended unexpectedly')
                require(phase == 2 and 'previous-suggestion' in nodes, 'Lost the reading on a native interruption')
                break
            if session is None:
                session = sid
            require(sid == session and 'stop-live' in nodes, 'Changed or lost the active mic session')
            if ms < 4000:
                continue
            if ms >= 22000 and ms <= 50000:
                require(phase == 2 and 'matched-line' not in nodes and 'previous-suggestion' in nodes,
                        'Silent input displayed a new match or removed the held reading')
            captures = [('before', 10000, 21000, 1), ('held-early', 24000, 34000, 2),
                        ('held-middle', 34000, 43000, 2), ('held-late', 46000, 52000, 2),
                        ('rejoined', 53000, 80000, 1)]
            for key, first, last, expected in captures:
                if key not in seen and first <= ms <= last and phase == expected:
                    require(('matched-line' if phase == 1 else 'previous-suggestion') in nodes,
                            'Position exists but the current text is off screen')
                    phone.capture('pause-' + key, False)
                    seen[key] = [ms, index, phase]
                    print(key, 'at', ms, 'ms, Japji line', index+1, flush=True)
            time.sleep(.45 if ms < 22000 or 44000 < ms < 60000 else 1.35)
        else:
            raise RuntimeError('Expected a failed native read at the end of the edit')
        evidence = dict(timing=nodes['lab-timing'], history=nodes['lab-history'], screenshots=seen)
        (phone.out / 'pause-trace.json').write_text(json.dumps(evidence), encoding='utf8')
        report = results(evidence['timing'], evidence['history'])
        require(len(seen) == 5, 'Screens missing before, during or after the pause')
        phone.visible('Listening paused')
        require('Resume' in label(phone.find('listen')), 'Missing deliberate resume')
        phone.capture('pause-native-interruption')
        return session, report

    def controls(self, first):
        phone = self.phone
        phone.tap('listen')
        active = self.until('a new match', lambda n: 'matched-line' in n and 'pin' in n)
        second = active['lab-position'][0]
        require(second >= 0 and second != first, 'Reused an interrupted session')
        self.tap(active, 'pin')
        pinned = self.until('a manual pin', lambda n: 'pinned-line' in n and 'rejoin' in n)
        at = pinned['lab-position'][1]
        began = pinned['lab-summary'][3]
        advanced = self.until('speech to advance under a pin', lambda n: any(
            row[0] > began and row[5] > at for row in n['lab-timing']), 50)
        require(advanced['lab-position'] == [second, at, 3], 'Speech moved a pinned line')
        require('pinned-line' in advanced and 'matched-line' not in advanced, 'Pin displayed as a match')
        phone.capture('pause-pinned', False)
        self.tap(advanced, 'rejoin')
        joined = self.until('rejoin with different speech', lambda n: 'matched-line' in n
                            and n['lab-position'][1] > at, 50)
        require(joined['lab-position'][0] == second, 'Release pin restarted the mic')
        phone.capture('pause-unpinned', False)
        self.tap(joined, 'stop-live')
        stopped = self.until('explicit stop', lambda n: 'listen' in n and n['lab-position'][0] < 0)
        require(stopped['lab-position'][2] == 2 and 'previous-suggestion' in stopped, 'Stop discarded the reading')
        phone.visible('Listening stopped')
        phone.capture('pause-stopped')

        phone.tap('listen')
        active = self.until('matching after stop', lambda n: 'matched-line' in n)
        third = active['lab-position'][0]
        require(third >= 0 and third not in (first, second), 'Reused a stopped session')
        phone.key('HOME')
        time.sleep(1.25)
        # Re-open the same emulator activity without a force-stop.
        phone.shell('am', 'start', '-W', '-n', APP + '/.MainActivity')
        paused = self.until('foreground return', lambda n: 'listen' in n and 'previous-suggestion' in n)
        require(paused['lab-position'][0] < 0 and 'stop-live' not in paused, 'Resumed without a tap')
        phone.visible('Listening paused')
        phone.capture('pause-background-return')
        phone.key('BACK')
        phone.tap('home-live', True)
        empty = self.observe()
        require(empty['lab-position'] == [-1, -1, 0], 'A new route inherited reading or capture')
        require('listen' in empty and 'stop-live' not in empty, 'Fresh route began capture')
        phone.capture('pause-reopened')
        return dict(sessions=[first, second, third], pinnedLine=at+1,
                    rejoinedLine=joined['lab-position'][1]+1, backgroundStopped=True, reopenedEmpty=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--serial', required=True)
    parser.add_argument('--avd', required=True)
    parser.add_argument('--build', required=True, type=int)
    parser.add_argument('--out', required=True, type=Path)
    args = parser.parse_args()
    target = args.out.resolve()
    require(not target.exists() and not target.is_relative_to(ROOT.parent)
            and not any((p/'.git').exists() for p in target.parents), 'Use a fresh folder outside Git')
    require(re.fullmatch('[A-Za-z0-9_-]+', args.avd), 'Name the dedicated emulator')
    phone = TestPhone(args.serial, target, args.avd)
    digest = guard(phone, args.build)
    phone.audit = True
    phone.online(False)
    phone.launch('continue')
    phone.tap('home-live', True)
    phone.find('lab-summary')
    require('Listen' in label(phone.find('listen')), 'Install the pinned model through the opt-in first')
    replay = Replay(phone)
    require(replay.observe()['lab-position'] == [-1, -1, 0], 'Expected a new blank session')
    try:
        first, report = replay.automatic()
        report.update(build=args.build, apk=digest, fixture=SHA256)
        print(json.dumps(report, indent=2), flush=True)
        (phone.out / 'pause-report.json').write_text(json.dumps(report, indent=2), encoding='utf8')
        report.update(controls=replay.controls(first))
        require(phone.shell('settings', 'get', 'global', 'airplane_mode_on') == '1', 'Left offline mode')
        require('android.permission.RECORD_AUDIO: granted=false' in phone.shell('dumpsys', 'package', APP),
                'Permission changed')
        print(json.dumps(report['controls']), flush=True)
        (phone.out / 'pause-report.json').write_text(json.dumps(report, indent=2), encoding='utf8')
    finally:
        (phone.out / 'pause-samples.json').write_text(json.dumps(replay.samples), encoding='utf8')


if __name__ == '__main__':
    main()
