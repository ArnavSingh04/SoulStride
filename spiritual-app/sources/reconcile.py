"""Read-only comparison. Mark unproven matches as unresolved. Never rewrite a source."""
from __future__ import annotations
import argparse
from collections import Counter
import difflib
from html.parser import HTMLParser
import json
import re
import urllib.request

from import_reader import INPUT, ROOT, TARGET, compact, digest, validate

LEGACY = ROOT.parent / 'data'
SAMPLES = [1, 6, 7, 10, 100, 219, 262, 278, 495, 1336, 1337, 1377, 1378, 1430]
TITLES = {'JAPJ':'japji', 'JAAP':'jaap', 'SKMI':'sukhmani', 'RHRS':'rehraas'}


def read(path: Path):
    return json.loads(path.read_text('utf-8'))


def records(block):
    return [r.split('\t') for r in block.split('\n')]


def match(originals, rows):
    """Order-aware sequence comparison. Whitespace is ignored only during matching."""
    def key(s):
        return ''.join(s.split())
    result=[]
    old = [key(s) for s in originals]
    new = [key(row[8]) for row in rows]
    for op,a,b,c,d in difflib.SequenceMatcher(None,old,new,autojunk=False).get_opcodes():
        if op=='equal':
            result.extend([[i+1, i+1, [rows[c+i-a][0]],'match'] for i in range(a,b)])
            continue
        if ''.join(old[a:b])==''.join(new[c:d]):
            op='resegmented'
        result.append([a+1 if b>a else None,b if b>a else None,[r[0] for r in rows[c:d]],op])
    return result


class GurmukhiHTML(HTMLParser):
    """Only read visible Gurmukhi, excluding tooltips, translations, notes and markup."""
    def __init__(self):
        super().__init__()
        self.capturing=False
        self.rows=[]

    def handle_starttag(self,tag,attrs):
        if tag=='font' and dict(attrs).get('color')=='#800000':
            self.capturing=True
            self.rows.append('')

    def handle_endtag(self,tag):
        if tag=='font':
            self.capturing=False

    def handle_data(self,data):
        if self.capturing:
            self.rows[-1]+=data


def compare_sample(ang, current, fetch):
    url=f'https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param={ang}'
    if fetch:
        with urllib.request.urlopen(url, timeout=30) as req:
            document=req.read().decode('utf-8')
    else:
        document=(INPUT/f'sri{ang}.html').read_text('utf-8')
    parser=GurmukhiHTML()
    parser.feed(document)
    reference=[' '.join(r.split()) for r in parser.rows if r.strip()]
    validate(len(reference)>10 and all(re.search(r'[\u0a01-\u0a75]',r) for r in reference),
             'Inspect changed reference markup on '+str(ang))
    comparison=match(reference,current)
    cases=[entry for entry in comparison if entry[-1]!='match']
    return {'url':url,'projectionSha256':digest(compact(reference).encode()),
            'referenceCount':len(reference),'ourCount':len(current),
            'agreed':len(comparison)-len(cases),'exceptions':cases}


def compare_prayers(family):
    files={item['filename']:item['lines'] for item in read(LEGACY/'prayers.json')['files']}
    corpus={row[0]:row for row in records(family['lines'])}
    summary={}
    mapping={}
    for key, title in TITLES.items():
        old=files[title+' sahib.html']
        new=[corpus[i] for i in family['sequences'][key]]
        by_raw={row[1]:(i+1,row) for i,row in enumerate(new)}
        checks=[]
        counts=Counter()
        for ordinal, item in enumerate(old,1):
            uid=item['shabad_id'].removeprefix('s')
            if key=='SKMI' and uid=='SEXD' and ordinal==973:
                uid='SEBD'
            loc,line=by_raw.get(uid,(None,None))
            if not line:
                status='unmapped'
            else:
                status='exact' if item['punjabi_line']==line[8] else 'variant'
                counts['moved']+=int(ordinal!=loc)
            counts[status]+=1
            checks.append([ordinal,item['shabad_id'],loc,line[0] if line else None,status])
        mapping[key]=checks
        summary[key]={'old':len(old),'new':len(new),**counts}
    return summary,mapping


def run(args):
    old=read(LEGACY/'sggs.json')
    validate([a['pageNumber'] for a in old]==list(range(1,1431)), 'Legacy Ang set changed')
    coverage={}
    legacy_refs={}
    samples={}
    for start in range(1,1431,50):
        block=read(TARGET/f'ang-{start}.json')
        for k,data in block.items():
            ang=int(k)
            lines=records(data)
            legacy=old[ang-1]['lines']
            anchors=match([r['punjabi'] for r in legacy],lines)
            legacy_refs[ang]=anchors
            agreed=sum(b-a+1 for a,b,_,state in anchors if state in ('match','resegmented'))
            coverage[ang]=[len(lines),sum(bool(r[9]) for r in lines),sum(bool(r[10]) for r in lines),
                           int(ang==6),0,0,len(legacy),agreed]
            if ang in SAMPLES and (args.fetch or args.cached):
                samples[ang]=compare_sample(ang,lines,args.fetch)
    family=read(TARGET/'family.json')
    prayer_summary,prayer_refs=compare_prayers(family)
    totals=[sum(col) for col in zip(*coverage.values())]
    validate(totals[:3]==[60555,60515,60425] and len(coverage)==1430,'Reader coverage changed')
    report={'columns':['original','roman','devanagari','translated_en','translated_hi','meaning_pa',
                       'legacy_rows','legacy_exact_or_resegmented'],
            'totals':totals,'legacyPrayers':prayer_summary,'angs':coverage}
    print('rows per layer and mapping',totals)
    print('prayers',prayer_summary)
    for ang,ref in samples.items():
        print(ang,ref['agreed'],ref['referenceCount'],ref['ourCount'])
    if args.write:
        # Only anonymous coverage, locations and digests are committed.
        (ROOT/'coverage.json').write_bytes((compact(report)+'\n').encode())
        if samples:
            (ROOT/'witness.json').write_bytes((json.dumps(samples,indent=2)+'\n').encode())
        target=ROOT/'.reports'
        target.mkdir(exist_ok=True)
        (target/'legacy-map.json').write_text(compact({'angs':legacy_refs,'prayers':prayer_refs}),encoding='utf8')
    else:
        validate(compact(report)==(ROOT/'coverage.json').read_text('utf-8').strip(),'Coverage changed')
        if samples:
            validate(compact(samples)==compact(read(ROOT/'witness.json')), 'Recheck changed witness')


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--write',action='store_true',help='Write summary and detailed private maps')
    group=cli.add_mutually_exclusive_group()
    group.add_argument('--fetch',action='store_true',help='Compare selected live SriGranth references')
    group.add_argument('--cached',action='store_true',help='Compare local reference snapshots')
    run(cli.parse_args())
