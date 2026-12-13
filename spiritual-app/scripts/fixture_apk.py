"""Fail before installing a CI client if Metro reused a different target's code."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import sys

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = b'http://127.0.0.1:18948'


def check(apk, manifest):
    with ZipFile(apk) as archive:
        if archive.namelist().count('assets/index.android.bundle') != 1:
            raise ValueError('Expected exactly one Android bundle')
        bundle = archive.read('assets/index.android.bundle')
    if ORIGIN not in bundle or b'execute-api.' in bundle:
        raise ValueError('Require a loopback-only client. Isolate the Metro cache and rebuild.')
    if sha256(manifest.read_bytes()).hexdigest().encode('ascii') not in bundle:
        raise ValueError('Bundled edition differs from the fixture channel')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Pass the CI APK path')
    check(Path(sys.argv[1]), ROOT / 'dist/v2/manifest.json')
    print('CI bundle has the local fixture address and current edition.')
