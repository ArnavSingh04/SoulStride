"""Score one mode and one partition at a time. Input is a private JSON file outside Git."""
import argparse
import json
import math
from pathlib import Path


def percentile95(values):
    return sorted(values)[math.ceil(.95 * len(values)) - 1] if values else None


def score(sessions):
    if not sessions or len({s['mode'] for s in sessions}) != 1:
        raise ValueError('Provide one nonempty mode per report')
    anchors = voiced = exact = negative = false_seconds = false_episodes = 0
    locks = right_locks = identified = targets = changes = 0
    latency, acquisition, recovery = [], [], []
    observed_bytes, actual_micros = [], []
    for session in sessions:
        labels = session['passageById']
        frames = session['frames']
        if not frames:
            raise ValueError('Expected at least one second')
        for field, data in [('wireBytes', observed_bytes), ('chargedMicros', actual_micros)]:
            value = session.get(field)
            if value is not None:
                if type(value) is not int or value < 0:
                    raise ValueError(field)
                data.append(value)
        pending, start, first = [], None, None
        prior_lock, prior_false, prior_match = None, False, None
        for t, frame in enumerate(frames):
            anchors += 1
            target = frame['truth']
            caption = frame['shown']
            confidence = frame['confidence']
            if not 0 <= confidence <= 1:
                raise ValueError('Expected a score in the unit interval')
            if caption is not None and caption not in labels:
                raise ValueError('Unknown occurrence on screen')
            if target is not None and target not in labels:
                raise ValueError('Unknown annotation')
            if frame.get('change'):
                if target is None:
                    raise ValueError('A recovery interval must start on voiced scripture')
                # A new switch censors an unresolved prior one. Keep both in the denominator.
                changes += 1
                pending = [t]
                prior_match = None
            if target is None:
                negative += 1
                false_seconds += int(caption is not None)
                false_episodes += int(caption is not None and not prior_false)
            else:
                if start is None:
                    start = t
                voiced += 1
                exact += int(caption == target)
            prior_false = target is None and caption is not None
            if frame.get('captionMs') is not None:
                if caption is None or frame['captionMs'] < 0 or not math.isfinite(frame['captionMs']):
                    raise ValueError('Invalid end-to-end latency')
                latency.append(frame['captionMs'])

            lock = labels[caption] if caption is not None and confidence >= .99 else None
            match = lock is not None and target is not None and labels[target] == lock
            if lock is not None and lock != prior_lock:
                locks += 1
                right_locks += int(match)
            prior_lock = lock
            if match and prior_match == lock and first is None:
                first = t - start
            if pending and caption == target and match:
                recovery.append(t - pending.pop())
            prior_match = lock if match else None
        targets += int(start is not None)
        if first is not None:
            identified += 1
            acquisition.append(first)
    return {
        'mode': sessions[0]['mode'], 'sessions': len(sessions),
        'rightLockStarts': right_locks, 'lockStarts': locks,
        'identifiedSessions': identified, 'eligibleSessions': targets,
        'timeToStableP95Sec': percentile95(acquisition),
        'exactSec': exact, 'voicedSec': voiced,
        'negativeSec': negative, 'wrongDisplaySecOnNegative': false_seconds,
        'falseEpisodesOnNegative': false_episodes, 'recovered': len(recovery),
        'changes': changes, 'recoveryP95Sec': percentile95(recovery),
        'latencyCount': len(latency), 'captureToDisplayP95Ms': percentile95(latency),
        'wireBytes': sum(observed_bytes) if len(observed_bytes) == len(sessions) else None,
        'actualAUDPerMinute': (sum(actual_micros) * 60 / (anchors * 1e6)
                               if len(actual_micros) == len(sessions) else None)
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('input', type=Path)
    args = parser.parse_args()
    print(json.dumps(score(json.loads(args.input.read_text(encoding='utf8'))), indent=2))
