"""Check the lab-only pause replay by occurrence. Never credit held text as speech."""
import argparse
import bisect
import json
from pathlib import Path
from challenge_score import LATER
from pause_fixture import CUT_MS, PAUSE_MS, END_MS

RESUME = CUT_MS + PAUSE_MS
# Each recognition window ends on a whole second. The energy detector
# uses the final second, which is entirely silent from t=22 through t=50.
QUIET = range(22000, 51000, 1000)


def truth(ms):
    """Provisional onset annotations for this excerpt and speaker only."""
    if CUT_MS < ms <= RESUME:
        return None
    seconds = (ms - (PAUSE_MS if ms > RESUME else 0)) / 1000
    return 36 + bisect.bisect_right(LATER, seconds) - 1


def require(condition, message):
    if not condition:
        raise ValueError(message)


def rows_by_time(rows, size):
    output = {}
    last = 0
    for row in rows:
        require(isinstance(row, list) and len(row) == size and all(type(x) is int for x in row),
                'Expected numeric lab evidence')
        ms = row[0]
        require(4000 <= ms <= END_MS and ms % 1000 == 0 and ms > last, 'Reordered or invalid samples')
        output[ms] = row
        last = ms
    return output


def results(timing, history):
    frames = rows_by_time(timing, 6)
    screen = rows_by_time(history, 3)
    require(frames.keys() == screen.keys(), 'UI evidence missing')
    require(all(ms in frames for ms in QUIET), 'Incomplete silent interval')
    require(max(frames) >= END_MS - 2000, 'Interrupted before the expected negative read')
    previous = -1
    last_confirmed = None
    legacy_gap = None
    for ms, row in frames.items():
        _, cpu, _, _, _, accepted = row
        _, visible, phase = screen[ms]
        require(cpu >= 0 and -1 <= accepted < 385, 'Unknown source occurrence')
        if accepted >= 0:
            previous = accepted
            last_confirmed = ms
        elif ms in QUIET and legacy_gap is None and last_confirmed is not None and ms - last_confirmed > 2000:
            # Replay of the former JS presentation rule, not a handset observation.
            legacy_gap = ms
        require(visible == previous, 'Moved without new evidence or lost the last readable target')
        require(phase == (1 if accepted >= 0 else 2 if previous >= 0 else 0),
                'A held line was counted as fresh, or a fresh line was hidden')
    require(all(frames[t][-1] == -1 and screen[t][-1] == 2 for t in QUIET),
            'Silence must hold an earlier occurrence without recognition')
    require(legacy_gap is not None, 'No reproduction of the prior display gap')
    held = screen[QUIET[0]][1]
    require(held >= 0 and len({screen[t][1] for t in QUIET}) == 1, 'No stable position during pause')
    last_before = max(ms for ms, row in frames.items() if ms <= QUIET[0] and row[-1] >= 0)

    def voiced(samples):
        # Only the accepted field can earn a hit. Include missing callbacks
        # in the denominator. The last 100 ms block can end before inference.
        heard = [(ms, frames[ms][-1]) for ms in samples if ms in frames]
        active = [(ms, n) for ms, n in heard if n >= 0]
        exact = [ms for ms, n in active if n == truth(ms)]
        return dict(eligible=len(samples), missing=len(samples) - len(heard),
                    abstained=len(heard) - len(active), exact=len(exact), wrong=len(active) - len(exact),
                    firstExactMs=exact[0] if exact else None)

    before = voiced(range(4000, CUT_MS, 1000))
    after = voiced(range(51000, END_MS, 1000))
    require(before['firstExactMs'] and after['firstExactMs'], 'Match missing on one side of the pause')
    rejoin = next((ms for ms, row in frames.items() if ms > RESUME and row[-1] >= 0), None)
    require(rejoin is not None and frames[rejoin][-1] != held, 'Did not find the new line after the pause')
    return dict(windows=len(frames), before=before, after=after, silentWindows=len(QUIET),
                falseFreshDuringSilence=0, heldLine=held + 1, lastMatchMs=last_before,
                formerRuleWouldClearMs=legacy_gap, resumeMs=RESUME, rejoinedMs=rejoin,
                rejoinedLine=frames[rejoin][-1] + 1, firstCorrectAfterResumeMs=after['firstExactMs'] - RESUME)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('trace', type=Path)
    evidence = json.loads(parser.parse_args().trace.read_text(encoding='utf8'))
    print(json.dumps(results(evidence['timing'], evidence['history']), indent=2))
