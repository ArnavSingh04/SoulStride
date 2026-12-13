"""Run with py -3.12 -B sources/test_import.py after the pinned fetch."""
import sqlite3
import unittest
from unittest.mock import patch

from import_reader import INPUT, PRIMARY, check, prepare, prayer_refs
from reconcile import match


class Ingestion(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        prepare()
        cls.connection=sqlite3.connect((INPUT/'package/dist/master.sqlite').as_uri()+'?mode=ro',uri=True)
        cls.addClassCleanup(cls.connection.close)
        cls.rows=list(cls.connection.execute(PRIMARY))

    def test_corrupt_download(self):
        with patch('import_reader.digest',return_value='broken'):
            with self.assertRaisesRegex(ValueError,'changed'):
                prepare()

    def test_truncated_or_duplicate(self):
        for invalid in [self.rows[:-1],self.rows[:-1]+self.rows[:1]]:
            with self.assertRaisesRegex(ValueError,'Coverage'):
                check(invalid)

    def test_malformed_mark_and_source_substitution(self):
        first=self.rows[0]
        for text in ['\u0a3f'+first[-1],first[-1]+'\ufffd',self.rows[1][-1]]:
            with self.assertRaises(ValueError):
                check([(*first[:-1],text),*self.rows[1:]])

    def test_broken_sequence(self):
        rows=self.rows.copy()
        rows[1],rows[2]=rows[2],rows[1]
        with self.assertRaisesRegex(ValueError,'JAPJ sequence changed'):
            prayer_refs(self.connection,rows)

    def test_legacy_resegmentation_without_text_repair(self):
        rows=[[f'i{n}',*(['']*7),s] for n,s in enumerate(['one','two','third','four'])]
        self.assertEqual(match(['one two','third','other'],rows),
                         [[1,1,['i0','i1'],'resegmented'],[2,2,['i2'],'match'],[3,3,['i3'],'replace']])


if __name__=='__main__':
    unittest.main()
