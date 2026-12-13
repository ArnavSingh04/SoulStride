"""Local, deterministic Follow Live references. No network, playback or microphone."""
import hashlib
import json
import math
import re
from difflib import SequenceMatcher
from pathlib import Path

HERE = Path(__file__).resolve().parent
PILOT_SHA = '1e80d783464c65e74076342aafcab084bbabb69dd41052d4ccd8a208ba54c5a1'


def pilot():
    rows = json.loads((HERE.parent / 'sources/pilot.json').read_text(encoding='utf8'))
    payload = json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode()
    if hashlib.sha256(payload).hexdigest() != PILOT_SHA:
        raise ValueError('Revalidate the pilot and fixtures before changing the benchmark corpus')
    return {f'jp.{order:03d}': original for order, _, original in rows}


def letters(text):
    # Search-only. Exclude punctuation, spaces and verse counters.
    return re.sub(r'[^\u0a00-\u0a65\u0a70-\u0a75]', '', text)


def initials(text):
    return ''.join(letters(word)[:1] for word in text.split())


def lookup(rows, cue, first_letters=False):
    key = letters(cue)
    if not key:
        return []
    field = initials if first_letters else letters
    return [line_id for line_id, text in rows.items() if key in field(text)]


def ranked(rows, cue):
    """An uncalibrated similarity score. Even the top result needs user confirmation."""
    key = letters(cue)
    if not key:
        return []
    return sorted(
        [(round(SequenceMatcher(None, key, letters(text)).ratio(), 3), line_id)
         for line_id, text in rows.items()], reverse=True
    )


def strict_timing(cases, lag):
    """Count only labelled frames. Require exact occurrence. None simulates silence."""
    hits = voiced = frames = 0
    for case in cases:
        start, end = case['uem']

        def at(t):
            if t < start:
                return None
            for a, b, shabad, line in reversed(case['segments']):
                if a <= t < b:
                    return shabad, line
            return None

        for t in range(math.ceil(start), math.ceil(end)):
            frames += 1
            target = at(t)
            if target is not None:
                voiced += 1
                if lag is not None and target == at(t - lag):
                    hits += 1
    return dict(cases=len(cases), seconds=frames, voiced=voiced, correct=hits)


def forecast(minutes, replay_seconds=0):
    # Historical estimate tied to platform/pricing.ts au-20261211.1. Never authorize spend.
    if any(type(n) is not int or n < 0 for n in (minutes, replay_seconds)):
        raise ValueError('Expected whole, nonnegative durations')
    seconds = minutes * 60 + replay_seconds
    # Reserve up to 15 seconds at a time, with an upward round per window.
    def micros(n):
        return math.ceil(n * 166700 * 11000 / (1000 * 6494))
    full, tail = divmod(seconds, 15)
    held = full * micros(15) + micros(tail)
    return dict(listeningMinutes=minutes, replaySeconds=replay_seconds,
                pcmBytes=seconds * 16000 * 2, liveAUD=held / 1e6,
                remainingAUD=(10_000_000 - held) / 1e6)


def main():
    cases = json.loads((HERE / 'annotation-times.json').read_text(encoding='utf8'))['cases']
    rows = pilot()
    print(json.dumps({
        'manual': {cue: lookup(rows, cue, initial) for cue, initial in [
            ('ਮਨਿ ਜੀਤੈ', False), ('ਆਪਸਜਮਜਜਜ', True), ('ਆਦੇਸੁ ਤਿਸੈ', False),
            ('ਆਤਆ', True), ('ਸਤਿ ਨਾਮੁ', False), ('ਮੌਸਮ', False)
        ]},
        'lexical': {cue: ranked(rows, cue)[:2] for cue in ['ਮਨਿ ਜੀਤੈ', 'ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ', 'ਮੌਸਮ']},
        'strictSeconds': {str(lag): strict_timing(cases, lag) for lag in [None, 0, 5]},
        'forecast': [forecast(m, replay) for m in [240, 300] for replay in [0, m * 3]]
    }, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
