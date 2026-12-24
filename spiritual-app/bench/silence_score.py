"""Score a lab trace from the 3/10/30 s silence fixture. Numbers only.

Input JSON {timing, history}: lab-timing rows [windowEndMs, decodeMs, index,
state, 0, accepted] and lab-history rows [windowEndMs, shownIndex, displayCode]
sampled as bench/pause.py does. Display code 1 = fresh match, 2 = held.
For every silence: the last line stays readable, no window inside the silence
is accepted as evidence, and the time to the first accepted line within one
line of the truth after speech returns.
"""
import argparse
import bisect
import json
from pathlib import Path
from silence_fixture import timeline
from challenge_score import LATER


def truth_at(ms):
    t = ms / 1000
    for kind, start, end, origin in timeline():
        if start < t <= end:
            return None if kind == 'silence' else 36 + bisect.bisect_right(LATER, origin + t - start) - 1
    return None


def score(timing, history):
    accepted = {row[0]: row[5] for row in timing}
    shown = {row[0]: row[1] for row in history}
    out = []
    for kind, start, end, _ in timeline():
        if kind != 'silence':
            continue
        before = [ms for ms in accepted if ms <= start * 1000 and accepted[ms] >= 0]
        held = accepted[max(before)] if before else None
        quiet = [ms for ms in sorted(accepted) if start * 1000 + 1000 <= ms <= end * 1000]
        kept = all(shown[ms] == held for ms in quiet if ms in shown)
        false_fresh = sum(1 for ms in quiet if accepted[ms] >= 0)
        rejoin = next((ms for ms in sorted(accepted) if ms > end * 1000 and accepted[ms] >= 0 and
                       truth_at(ms) is not None and abs(accepted[ms] - truth_at(ms)) <= 1), None)
        out.append(dict(silenceSec=round(end - start), heldLine=held, keptDuringSilence=kept,
                        silentWindows=len(quiet), falseFreshDuringSilence=false_fresh,
                        rejoinMs=None if rejoin is None else rejoin - round(end * 1000)))
    return out


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('trace', type=Path)
    trace = json.loads(p.parse_args().trace.read_text(encoding='utf8'))
    print(json.dumps(score(trace['timing'], trace['history']), indent=2))
