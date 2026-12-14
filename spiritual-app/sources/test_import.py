"""Run with py -3.12 -B sources/test_import.py after the pinned fetch."""
import sqlite3
import unittest
from collections import Counter
from unittest.mock import patch

from import_reader import INPUT, PRIMARY, PRAYERS, TARGET, check, plain, prepare, prayer_refs
from reconcile import LEGACY, compare_prayers, match, read, records


class Ingestion(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        prepare()
        cls.connection=sqlite3.connect((INPUT/'package/dist/master.sqlite').as_uri()+'?mode=ro',uri=True)
        cls.addClassCleanup(cls.connection.close)
        cls.rows=list(cls.connection.execute(PRIMARY))
        cls.primary={row[0]: row for row in cls.rows}
        cls.family=read(TARGET/'family.json')
        extra=read(TARGET/'restored.json')
        cls.family['lines']+='\n'+extra['lines']
        cls.family['sequences'].update(extra['sequences'])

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

    def test_all_links_and_source_words(self):
        check(self.rows)
        lines=records(self.family['lines'])
        projected={r[0]: r for r in lines}
        self.assertEqual(len(projected),len(lines))
        self.assertEqual(len(lines),3955)
        self.assertEqual(set(projected),set().union(*self.family['sequences'].values()))
        for key,count in PRAYERS.items():
            ids=self.family['sequences'][key]
            self.assertEqual(len(ids),count,key)
            expected=[uid for uid, in self.connection.execute(
                'SELECT line_id FROM bani_lines WHERE bani_id=? ORDER BY section_order,line_order',(key,))]
            if key=='SKMI':
                self.assertEqual(expected[972],'SEXD')
                expected[972]='SEBD'
            self.assertEqual([projected[i][1] for i in ids],expected,key)
            for uid,public in zip(expected,ids,strict=True):
                raw,group,author,section,source,asset,page,printed,data=self.primary[uid]
                self.assertEqual(projected[public][1:5],[raw,group,section,author],uid)
                self.assertEqual(projected[public][6:9],[str(page or ''),str(printed or ''),plain(data)],uid)
                self.assertEqual(asset,{'sg':'SSA2','jp':'SSA2','dg':'DGDG','ar':'NTHB'}[public[:2]])

    def test_ardas_provenance_and_petition(self):
        db=self.connection
        info=db.execute("""SELECT json_extract(reference,'$.title'),json_extract(reference,'$.publisher.name'),
                           json_extract(reference,'$.publication.date') FROM assets WHERE id='NTHB'""").fetchone()
        self.assertEqual(info,('Nitnem Te Hor Baniaa(n)','SGPC','2017-05'))
        refs=prayer_refs(db,self.rows)['ARDS']
        self.assertEqual([self.primary[i][4:6] for i in refs],[('SDGR','DGDG')]*10+[('ARDS','NTHB')]*17)
        self.assertEqual(self.primary['TQAC'][-1],plain('ਆਪ ਦੇ ਹਜ਼ੂਰ ... ਦੀ ਅਰਦਾਸ ਹੈ ਜੀ ।'))
        row=self.primary['TQAC']
        for invalid in [(*row[:5],'DGDG',*row[6:]),(*row[:6],119,*row[7:]),
                        (*row[:-1],row[-1].replace('...','')),(*row[:-1],row[-1].replace('।','॥'))]:
            with self.assertRaisesRegex(ValueError,'TQAC'):
                check([invalid if r==row else r for r in self.rows])

    def test_restored_editions_and_legacy_order(self):
        summary,checks=compare_prayers(self.family)
        self.assertEqual(set(summary),set(PRAYERS))
        self.assertEqual([(k,n[0],n[1]) for k,v in checks.items() for n in v if n[-1]=='unmapped'],
                         [('RHRS',306,'s43WC'),('SHZR',1,'sEYVJ')])
        for k in ('ANND','SHLA'):
            self.assertEqual([v[2] for v in checks[k]], [2,1,*range(3,len(checks[k])+1)])
        self.assertEqual([v[2] for v in checks['SHZR']],
                         [None,*range(1,18),19,18,*range(20,35),36,35,*range(37,104)])
        self.assertEqual([v[1] for v in checks['SHZR'] if v[-1]=='variant'],['sURWL'])
        for k in ('TPSS','BNCP','ARDS'):
            self.assertEqual([v[2] for v in checks[k]],list(range(1,PRAYERS[k]+1)))
        files={f['filename']:f['lines'] for f in read(LEGACY/'prayers.json')['files']}
        for short,filename,size,matched in [('ANN6','anand sahib.html',41,34),('TPDK','tav prasad savaiye.html',43,2)]:
            other=[uid for uid, in self.connection.execute('SELECT line_id FROM bani_lines WHERE bani_id=?',(short,))]
            self.assertEqual(len(other),size)
            self.assertEqual(len(set(other) & {item['shabad_id'][1:] for item in files[filename]}),matched)
        self.assertEqual(self.primary['EYVJ'][1:3],('2YH','NANK'))
        self.assertEqual(self.primary['KM4R'][1:3],('MRB','ARJN'))
        self.assertEqual(self.primary['EYVJ'][6],109)

    def test_shared_references_and_repeated_invocations(self):
        seq=self.family['sequences']
        counts=Counter(uid for ids in seq.values() for uid in ids)
        self.assertEqual(Counter(counts.values()),{1:3818,2:137})
        self.assertEqual(seq['BNCP'],seq['RHRS'][160:263])
        self.assertEqual(seq['ANND'][:28]+seq['ANND'][-6:],seq['RHRS'][271:305])
        rows={r[0]:r[8] for r in records(self.family['lines'])}
        first,second=seq['SHZR'][18],seq['SHZR'][79]
        self.assertNotEqual(first,second)
        self.assertEqual(rows[first],rows[second])

    def test_legacy_resegmentation_without_text_repair(self):
        rows=[[f'i{n}',*(['']*7),s] for n,s in enumerate(['one','two','third','four'])]
        self.assertEqual(match(['one two','third','other'],rows),
                         [[1,1,['i0','i1'],'resegmented'],[2,2,['i2'],'match'],[3,3,['i3'],'replace']])


if __name__=='__main__':
    unittest.main()
