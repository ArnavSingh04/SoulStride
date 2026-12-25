"""Lab replay of the 3/10/30 s silence fixture on a disposable emulator. Numbers only.

Same preconditions as bench/pause.py (synthetic English guest, model installed
through the opt-in, microphone denied, metrics observer installed, offline).
Never installs an APK. Writes silence-trace.json and silence-report.json.
"""
import argparse
import hashlib
import json
import os
import re
import time
import zipfile
from pathlib import Path

from pause import Replay, TestPhone, APP, label
from pause_fixture import ROOT
from pause_score import require
from silence_fixture import SHA256, END_MS
from silence_score import score


def guard(phone, build):
    require(build > 120, 'Choose a new lab version above every previous APK')
    path = Path(os.environ['LOCALAPPDATA']) / 'SoulStride' / f'SoulStride-{build}-LAB.apk'
    with zipfile.ZipFile(path) as archive:
        require(archive.read('assets/pause.once') == b'', 'The negative-read marker is missing')
        require(hashlib.sha256(archive.read('assets/evaluation.pcm')).hexdigest() == SHA256, 'Wrong lab recording')
    info = phone.shell('dumpsys', 'package', APP)
    require(f'versionCode={build} ' in info, 'Unexpected installed build')
    require('android.permission.RECORD_AUDIO: granted=false' in info, 'Deny the microphone on this test AVD')
    apk = phone.shell('pm', 'path', APP).removeprefix('package:')
    require(re.fullmatch(r'/data/app/[A-Za-z0-9_+~=/.-]+/base\.apk', apk), 'Unexpected Android package path')
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    require(phone.shell('sha256sum', apk).split()[0] == digest, 'Installed APK does not match the lab build')
    return digest


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--serial', required=True)
    p.add_argument('--avd', required=True)
    p.add_argument('--build', required=True, type=int)
    p.add_argument('--out', required=True, type=Path)
    a = p.parse_args()
    target = a.out.resolve()
    require(not target.exists() and not target.is_relative_to(ROOT.parent), 'Use a fresh folder outside Git')
    phone = TestPhone(a.serial, target, a.avd)
    digest = guard(phone, a.build)
    phone.audit = True
    phone.online(False)
    phone.launch('continue')
    phone.tap('home-live', True)
    require('Listen' in label(phone.find('listen')), 'Install the pinned model through the opt-in first')
    replay = Replay(phone)
    require(replay.observe()['lab-position'] == [-1, -1, 0], 'Expected a new blank session')
    phone.tap('listen')
    timing, history, started = {}, {}, time.monotonic()
    while time.monotonic() - started < END_MS / 1000 + 60:
        nodes = replay.observe()
        for row in nodes['lab-timing']:
            timing[row[0]] = row
        for row in nodes['lab-history']:
            history[row[0]] = row
        if nodes['lab-position'][0] < 0 and nodes['lab-summary'][3] >= END_MS - 2000:
            require('previous-suggestion' in nodes, 'Lost the reading on the native interruption')
            break
        time.sleep(.8)
    else:
        raise RuntimeError('Expected a failed native read at the end of the edit')
    trace = dict(timing=sorted(timing.values()), history=sorted(history.values()))
    (phone.out / 'silence-trace.json').write_text(json.dumps(trace), encoding='utf8')
    report = dict(build=a.build, apk=digest, fixture=SHA256, silences=score(trace['timing'], trace['history']))
    (phone.out / 'silence-report.json').write_text(json.dumps(report, indent=2), encoding='utf8')
    (phone.out / 'silence-samples.json').write_text(json.dumps(replay.samples), encoding='utf8')
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
