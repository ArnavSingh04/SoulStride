import unittest
from pause_score import results, truth


class PauseScoring(unittest.TestCase):
    def setUp(self):
        self.timing = []
        self.history = []
        last = -1
        for second in range(4, 90):
            t = second * 1000
            n = truth(t) if 5 <= second < 21 or second >= 53 else 44 if second == 21 else -1
            if n >= 0:
                last = n
            self.timing.append([t, 50, n, 0, 0, n])
            self.history.append([t, last, 1 if n >= 0 else 2 if last >= 0 else 0])

    def test_expected_silence_and_old_presentation_rule(self):
        self.assertEqual([truth(t) for t in (20000, 22000, 50000, 53000)], [44, None, None, 45])
        summary = results(self.timing, self.history)
        self.assertEqual(summary['heldLine'], 45)
        self.assertEqual(summary['silentWindows'], 29)
        self.assertEqual(summary['formerRuleWouldClearMs'], 24000)
        self.assertEqual(summary['rejoinedLine'], 46)
        self.assertEqual(summary['firstCorrectAfterResumeMs'], 2180)
        self.assertEqual(summary['before']['exact'], 16)
        self.assertEqual(summary['after']['exact'], 37)

    def test_a_held_position_is_not_an_accepted_cue(self):
        self.history[20][2] = 1
        with self.assertRaises(ValueError):
            results(self.timing, self.history)
        self.timing[20][-1] = self.history[20][1]
        with self.assertRaises(ValueError):
            results(self.timing, self.history)

    def test_dropped_view_or_missing_evidence_fails(self):
        for bad in ([-1, 0], [46, 2]):
            self.history[20][1:] = bad
            with self.assertRaises(ValueError):
                results(self.timing, self.history)
        del self.timing[20]
        del self.history[20]
        with self.assertRaises(ValueError):
            results(self.timing, self.history)

    def test_abstention_or_missing_callback_does_not_earn_a_hit(self):
        self.timing[55][-1] = -1
        self.history[55][1:] = [self.history[54][1], 2]
        del self.timing[60]
        del self.history[60]
        summary = results(self.timing, self.history)
        self.assertEqual(summary['after']['exact'], 35)
        self.assertEqual(summary['after']['missing'], 1)
        self.assertEqual(summary['after']['abstained'], 3)
        self.assertEqual(summary['after']['eligible'], 39)
