"""Lab-only fixture with 3, 10 and 30 second silences (Ang 100 installed-app plan).

Hari Singh, JapjiSahib.ogg, CC BY-SA 3.0. Internal 16 kHz mono edit of the
held-out 90-180 s excerpt with silences inserted at annotated line onsets.
Writes evaluation.pcm and pause.once to a fresh private folder outside Git.
"""
import argparse
import hashlib
from pathlib import Path

EXCERPT = (90, 180)
# (onset within the excerpt in seconds, inserted silence in seconds):
# starts of jp.042, jp.052 and jp.062 in the provisional annotations.
PAUSES = ((10.5, 3), (40.8, 10), (68.75, 30))
# FFmpeg 9.0.2 decode of the pinned Ogg, 24 December 2026.
SHA256 = '5a80e3d595136d8d381a4451e9eedcc7cb41ed415d0b393b7e672cc8679729f6'
END_MS = 133000


def timeline():
    """Edited-time spans: (kind, start, end, excerpt time at start or None)."""
    spans, clock, cursor = [], 0.0, 0.0
    for onset, pause in PAUSES:
        spans.append(('speech', clock, clock + onset - cursor, cursor))
        clock += onset - cursor
        spans.append(('silence', clock, clock + pause, None))
        clock += pause
        cursor = onset
    spans.append(('speech', clock, clock + EXCERPT[1] - EXCERPT[0] - cursor, cursor))
    return spans


def edit(pcm):
    clip = pcm[EXCERPT[0] * 32000:EXCERPT[1] * 32000]
    out, cursor = bytearray(), 0
    for onset, pause in PAUSES:
        cut = round(onset * 16000) * 2
        out += clip[cursor:cut] + bytes(pause * 32000)
        cursor = cut
    return bytes(out + clip[cursor:])


def main():
    from align_eval import ROOT, audio
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--source', type=Path, required=True, help='Folder containing the pinned jp.ogg')
    p.add_argument('--out', type=Path, required=True)
    a = p.parse_args()
    target = a.out.resolve()
    if target.is_relative_to(ROOT.parent) or target.exists():
        raise ValueError('Choose a new private lab directory outside Git')
    pcm = edit(audio(a.source))
    if len(pcm) != END_MS * 32 or hashlib.sha256(pcm).hexdigest() != SHA256:
        raise ValueError('Unexpected edit. Check the original asset and FFmpeg build.')
    target.mkdir(parents=True)
    (target / 'evaluation.pcm').write_bytes(pcm)
    (target / 'pause.once').touch(exist_ok=False)
    print('Lab silence fixture', len(pcm), 'bytes, SHA-256', hashlib.sha256(pcm).hexdigest())


if __name__ == '__main__':
    main()
