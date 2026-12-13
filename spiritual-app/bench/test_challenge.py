import unittest
from challenge_score import truth,challenges,soak

class ChallengeScoring(unittest.TestCase):
    def setUp(self):
        # Synthetic recogniser to test boundaries and denominators only.
        self.rows=[[t*1000,50,0,0,0,truth(t)] for t in range(1,191)]
    def test_cuts(self):
        self.assertEqual([truth(t) for t in (1,90,91,98,99,100,101,135,136,137,153,182,183)],
                         [36,71,-1,-1,-1,-1,0,-1,-1,0,22,35,-1])
        report=challenges(self.rows)
        self.assertEqual(report['newExcerpt']['exactSec'],90)
        self.assertEqual(report['edits']['exactSec'],80)
        self.assertEqual(report['edits']['negativeSec'],20)
        self.assertEqual(report['edits']['wrongDisplaySecOnNegative'],0)
        self.assertEqual(report['recoverySecondsFromCut'],[3,3,1])
    def test_missing_is_not_correct_and_a_wrong_index_is_not_abstention(self):
        self.rows[89][5]=33
        self.rows[182][5]=20
        result=challenges(self.rows[3:])
        self.assertEqual(result['newExcerpt']['voicedAbstentions'],3)
        self.assertEqual(result['newExcerpt']['wrongOnVoiced'],1)
        self.assertEqual(result['newExcerpt']['exactSec'],86)
        self.assertEqual(result['edits']['wrongDisplaySecOnNegative'],1)
        self.assertEqual(result['newExcerpt']['lockStarts'],0)
        self.assertIsNone(result['newExcerpt']['captureToDisplayP95Ms'])
    def test_loops_are_counted_only_for_recovery(self):
        rows=self.rows+[[r[0]+190000,*r[1:]] for r in self.rows]
        self.assertEqual(challenges(rows),challenges(self.rows))
        self.assertEqual(soak(rows,[dict(summary=[380,340,19000,380000,50],pss=65000,finished=True)])['within15s'],1)
        with self.assertRaises(AssertionError):
            soak(rows+rows,[dict(summary=[760,680,38000,380000,50],pss=65000,finished=True)])
