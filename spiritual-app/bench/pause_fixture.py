"""Make the lab-only continuity fixture from the hash-pinned public sample.

Hari Singh, JapjiSahib.ogg, CC BY-SA 3.0. Internal 16 kHz mono edit.
https://commons.wikimedia.org/wiki/File:JapjiSahib.ogg
No personal recordings, audio in Git or microphone input.
"""
import argparse
import hashlib
from pathlib import Path
from align_eval import ROOT, audio

CUT_MS = 20820  # Existing annotation, start of jp.046 in the later excerpt
PAUSE_MS = 30000
END_MS = 90000
SHA256 = 'ee48efe46722b165c76e8ea414b220dc56214ebeebb143073b5f2443d4a9c4a8'


def edit(folder):
    source = audio(folder)  # verifies the complete Ogg before decoding
    clip = source[90 * 32000:150 * 32000]
    cut = CUT_MS * 32
    result = clip[:cut] + bytes(PAUSE_MS * 32) + clip[cut:]
    if len(result) != END_MS * 32 or hashlib.sha256(result).hexdigest() != SHA256:
        raise ValueError('Unexpected edit. Check the original asset and FFmpeg build.')
    return result


def prepare(folder, output):
    target = output.resolve()
    if target.is_relative_to(ROOT.parent) or any((p / '.git').exists() for p in (target, *target.parents)):
        raise ValueError('Lab data must stay outside Git')
    if target.exists():
        raise ValueError('Choose a new private lab directory')
    pcm = edit(folder)
    target.mkdir(parents=True)
    with (target / 'evaluation.pcm').open('xb') as out:
        out.write(pcm)
    # The lab-only source signals a failed read at EOF instead of looping.
    (target / 'pause.once').touch(exist_ok=False)
    print('Lab pause fixture', len(pcm), 'bytes, SHA-256', SHA256)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True, help='Folder containing the pinned jp.ogg')
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    prepare(args.source, args.out)
