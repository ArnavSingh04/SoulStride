import unittest
from silence_fixture import PAUSES, timeline, edit
from silence_score import score, truth_at
from tester_score import aggregate


class SilenceFixture(unittest.TestCase):
    def test_timeline_and_edit_lengths(self):
        spans = timeline()
        self.assertEqual([round(e - s, 2) for k, s, e, _ in spans if k == 'silence'], [3, 10, 30])
        self.assertAlmostEqual(spans[-1][2], 90 + sum(p for _, p in PAUSES))
        pcm = bytes(range(256)) * (200 * 32000 // 256)
        self.assertEqual(len(edit(pcm)), (90 + 43) * 32000)
        self.assertIsNone(truth_at(12000))
        self.assertEqual(truth_at(5000), 38)

    def test_held_line_false_fresh_and_rejoin(self):
        timing, history, last = [], [], -1
        for s in range(4, 134):
            ms = s * 1000
            t = truth_at(ms)
            n = t if t is not None else -1
            if n >= 0:
                last = n
            timing.append([ms, 50, n, 2, 0, n])
            history.append([ms, last, 1 if n >= 0 else 2])
        out = score(timing, history)
        self.assertEqual([o['silenceSec'] for o in out], [3, 10, 30])
        self.assertTrue(all(o['keptDuringSilence'] and o['falseFreshDuringSilence'] == 0 for o in out))
        self.assertTrue(all(o['rejoinMs'] is not None and o['rejoinMs'] <= 1000 for o in out))
        silent = next(i for i, row in enumerate(timing) if row[0] == 90000)
        self.assertIsNone(truth_at(90000))
        timing[silent][5] = 50
        self.assertEqual(sum(o['falseFreshDuringSilence'] for o in score(timing, history)), 1)


class TesterReports(unittest.TestCase):
    def test_precision_counts_only_judged_automatic_locks(self):
        r = dict(schema=1, route='device', seconds=600, stage='adult', locale='en',
                 moments=[dict(at=5, id='jp.005', kind='lock'), dict(at=9, id='sg.1000.CRVE', kind='switch'),
                          dict(at=12, id='jp.036', kind='pin'), dict(at=30, id='sg.523.GDTJ', kind='switch')],
                 verdicts=['right', 'wrong', None, 'unsure'])
        total = aggregate([r])
        self.assertEqual((total['locks'], total['right'], total['wrong'], total['unsure'], total['pins']),
                         (3, 1, 1, 1, 1))
        self.assertEqual(total['precisionAmongJudgedLocks'], 50.0)
        with self.assertRaises(ValueError):
            aggregate([dict(r, moments=[dict(at=1, id='not-an-id', kind='lock')], verdicts=['right'])])


if __name__ == '__main__':
    unittest.main()
