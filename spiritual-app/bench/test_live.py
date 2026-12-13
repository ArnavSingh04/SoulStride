import json
import math
import statistics
import unittest

from baselines import HERE, PILOT_SHA, forecast, lookup, pilot, ranked, strict_timing
from family import collisions, report
from probe import AUDIO_SHA, REV, collapse
from score import score


def load(filename):
    return json.loads((HERE / filename).read_text(encoding='utf8'))


def sample(truth, shown, confidence=1, **metadata):
    return dict(truth=truth, shown=shown, confidence=confidence, **metadata)


def session(*frames):
    return dict(mode='unknown-sung', passageById={'A': 'one', 'B': 'one', 'C': 'two'}, frames=frames)


class LiveTests(unittest.TestCase):
    def test_full_line_keys_count_occurrences_and_scope(self):
        rows = pilot()
        self.assertEqual(collisions(rows, ['jp.293', 'jp.298'])['text']['ambiguous'], 2)
        self.assertEqual(collisions(rows, ['jp.293'])['initials']['unique'], 1)
        bundle = HERE.parent / 'sources/data/family.json'
        if bundle.exists():
            stats = report(json.loads(bundle.read_text(encoding='utf8')))
            self.assertEqual(stats['refrain'], ['jp.293', 'jp.298', 'jp.304', 'jp.310'])
            self.assertEqual(stats['combined']['lines'], 3552)
            self.assertEqual(stats['combined']['initials']['ambiguous'], 775)

    def test_manual_lookup_by_word_and_initial_preserves_occurrences(self):
        rows = pilot()
        self.assertEqual(lookup(rows, 'ਮਨਿ ਜੀਤੈ'), ['jp.292'])
        self.assertEqual(lookup(rows, 'ਆਪਸਜਮਜਜਜ', True), ['jp.292'])
        self.assertEqual(lookup(rows, 'ਸਤਿ ਨਾਮੁ'), ['jp.001'])
        refrain = ['jp.293', 'jp.298']
        self.assertEqual(lookup(rows, 'ਆਦੇਸੁ ਤਿਸੈ'), refrain)
        self.assertEqual(lookup(rows, 'ਆਤਆ', True), refrain)
        self.assertEqual(lookup(rows, 'ਮੌਸਮ'), [])
        self.assertEqual(lookup(rows, '॥'), [])
        self.assertEqual(set(ranked(rows, rows['jp.293'])[:2]), {(1., x) for x in refrain})

    def test_manual_replay_uses_only_pilot_ids_and_no_unique_ambiguous_citation(self):
        rows, events = pilot(), load('manual-events.json')
        self.assertEqual(events[0]['state'], 'searching')
        self.assertEqual(events[-1]['state'], 'stopped')
        self.assertEqual(events[1]['lineIds'], lookup(rows, 'ਆਤਆ', True))
        last = -1
        for event in events:
            self.assertGreater(event['elapsedMs'], last)
            last = event['elapsedMs']
            self.assertTrue(0 <= event['confidence'] <= 1)
            self.assertTrue(set(event['lineIds']).issubset(rows))
            if event['state'] == 'confirmed':
                self.assertEqual(len(event['lineIds']), 1)
            elif event['state'] != 'candidates':
                self.assertFalse(event['lineIds'])

    def test_strict_score_does_not_reward_silence_or_gap_padding(self):
        cases = load('annotation-times.json')['cases']
        self.assertEqual(len({c['id'].split('_')[0] for c in cases}), 4)
        self.assertEqual(strict_timing(cases, 5), dict(cases=12, seconds=3431, voiced=2807, correct=2152))
        self.assertEqual(strict_timing(cases, 0)['correct'], 2807)
        self.assertEqual(strict_timing(cases, None)['correct'], 0)
        late_join = dict(uem=[4, 9], segments=[[0, 9, 1, 1]])
        self.assertEqual(strict_timing([late_join], 5)['correct'], 0)

    def test_replay_cost_and_cap(self):
        self.assertEqual(forecast(300)['liveAUD'], 5.0832)
        self.assertEqual(forecast(240)['remainingAUD'], 5.93344)
        self.assertEqual(forecast(300, 900)['pcmBytes'], 604800000)
        self.assertEqual(forecast(0, 1)['liveAUD'], .000283)
        self.assertLess(forecast(600)['remainingAUD'], 0)
        with self.assertRaises(ValueError):
            forecast(10, -1)

    def test_probe_evidence_is_an_input_digest_bound_smoke(self):
        self.assertEqual(collapse([1, 1, 256, 1, 0], ['a', 'b']), 'bba')
        evidence = load('spoken-smoke.json')
        self.assertEqual(evidence['audioSha256'], AUDIO_SHA)
        self.assertEqual(evidence['modelRevision'], REV)
        self.assertEqual(evidence['pilotSha256'], PILOT_SHA)
        self.assertEqual([row['endSec'] for row in evidence['samples']], list(range(1, 31)))
        full = evidence['samples'][3:]
        ms = sorted(row['cpuMs'] for row in full)
        self.assertEqual(evidence['fullWindows'], len(ms))
        self.assertEqual(evidence['p50Ms'], statistics.median(ms))
        self.assertEqual(evidence['p95Ms'], ms[math.ceil(.95 * len(ms)) - 1])
        self.assertEqual([x['endSec'] for x in full if x['topTwo'][0][1] == 'jp.001'], list(range(5, 10)))
        self.assertFalse(any(x['topTwo'][0][1] == 'jp.002' for x in full))

    def test_missing_runs_wrong_locks_and_recovery_are_visible(self):
        a = session(sample(None, 'B'), sample(None, 'B'), sample('A', None),
                    sample('A', 'A'), sample('B', 'A', captionMs=200),
                    sample('C', 'A', change=True), sample('C', 'C', captionMs=400))
        b = session(sample('A', None, change=True), sample('A', None))
        result = score([a, b])
        self.assertEqual((result['rightLockStarts'], result['lockStarts']), (2, 3))
        self.assertEqual((result['identifiedSessions'], result['eligibleSessions']), (1, 2))
        self.assertEqual((result['exactSec'], result['voicedSec']), (2, 7))
        self.assertEqual((result['negativeSec'], result['falseEpisodesOnNegative']), (2, 1))
        self.assertEqual((result['changes'], result['recovered']), (2, 1))
        self.assertEqual(result['recoveryP95Sec'], 1)
        self.assertEqual(result['timeToStableP95Sec'], 2)
        self.assertEqual(result['captureToDisplayP95Ms'], 400)
        self.assertIsNone(result['actualAUDPerMinute'])
        self.assertIsNone(result['wireBytes'])

    def test_ambiguous_or_missing_metrics_are_not_silent_passes(self):
        a = session(sample('A', None, .4), sample('B', None, .5))
        self.assertIsNone(score([a])['timeToStableP95Sec'])
        self.assertIsNone(score([a])['captureToDisplayP95Ms'])
        a.update(chargedMicros=1000, wireBytes=20)
        self.assertEqual(score([a])['actualAUDPerMinute'], .03)
        with self.assertRaises(ValueError):
            score([a, dict(a, mode='unknown-spoken')])
        with self.assertRaises(ValueError):
            score([session(sample('A', 'invented'))])


if __name__ == '__main__':
    unittest.main()
