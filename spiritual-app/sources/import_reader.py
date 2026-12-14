"""Offline, deterministic projection. Only primary text and factual references leave this process."""
from __future__ import annotations
import argparse
from collections import Counter, defaultdict
from contextlib import closing
import hashlib
import json
from pathlib import Path
import re
import sqlite3
import subprocess
import tarfile
import urllib.request

ROOT = Path(__file__).resolve().parent
INPUT = ROOT / '.inputs'
TARGET = ROOT / 'data'
DB_HASH = '517890c7e7c2f3dcef7f21b51d074a581b8eded4ebe14c504b84ea075ff16aeb'
TOOLS = [
    ('https://registry.npmjs.org/@shabados/database/-/database-5.0.0-next.0.tgz',
     '839fa79860804550ca7e654f9ccdef3889451a7a95626e6c99466c6fc1b902b2', 'v5.tgz', 'master.sqlite', DB_HASH),
    ('https://registry.npmjs.org/gurmukhi-utils/-/gurmukhi-utils-3.2.2.tgz',
     '9f7a2236e5c250e883c9d17d9250d3bfcadb30ac20575d8cd67ce9fb56506c6b', 'gu.tgz', 'index.min.js',
     '7d6dcc38ca2be6329667aaa8764ab04a59e3f71fb3eea96ed5f7cbe64c12e39b'),
]
BASE = {'JAPJ': 385, 'JAAP': 801, 'SKMI': 2027, 'RHRS': 339}
RESTORED = {'ANND': 210, 'ARDS': 27, 'BNCP': 103, 'SHZR': 103, 'SHLA': 54, 'TPSS': 43}
PRAYERS = BASE | RESTORED
# Raw IDs in bani order, joined with LF, no trailing newline. Check before
# resolving the single documented SKMI exception. Equal sizes do not imply
# equal sequences (in particular, TPSS and TPDK both contain 43 rows).
ORDER_HASH = {
    'JAPJ': '70fd3caba7f6654e5c309ebc93a8c64dc750bbf8a2284e936327e110c90ed2b5',
    'JAAP': '3c6bc9f9c5bde1108b175a71d8eb7569427a9b3fa86d80e26e103fee1c227446',
    'SKMI': '65e302d3485f3b526e22bc76731c8eeb46d5c4b11818f1549620a89431a46843',
    'RHRS': '98ba058eed168b5e8452c5d7f5930eedd7dd6a4bca60b793cfbb90ee66d55018',
    'ANND': 'b46298513d28f307f797cf155938ec4cb26b46e269ec224e63a0ae5c0d158a66',
    'ARDS': 'eb66e55bd370e731822d4fac25bd6d6dc4d6e2f42c49b7bd1596850d7b5eedf6',
    'BNCP': '7df540912fefe05ba39926c9fc1c2ccb27410d3c56337ee70b106806088f9a4b',
    'SHZR': 'd9abfe650a480e11f07b92b6c82aef6cd8f2fcdb440b5b7b3aac492b49a44e83',
    'SHLA': '1f04a4b708b445a9d1bc956e8c435bfa4881140a02bb043a98aeebd55fe3723f',
    'TPSS': '97a1e57ac39a8a0eafbd1d0776682e148a66d11aadd9e89c795f830d1e273412'
}
ASSET = {'SGGS': 'SSA2', 'SDGR': 'DGDG', 'ARDS': 'NTHB'}
PILOT = {n: (ang, text) for n, ang, text in json.loads((ROOT/'pilot.json').read_text('utf8'))}
PRIMARY = """
SELECT l.id, g.id, g.author_id, s.id, s.source_id, a.asset_id,
       json_extract(a.additional, '$.page'), json_extract(a.additional, '$.line'), a.data
FROM sections s JOIN line_groups g ON g.section_id = s.id
JOIN lines l ON l.line_group_id = g.id
JOIN asset_lines a ON a.line_id = l.id AND a.type = 'primary'
WHERE s.source_id = 'SGGS' OR
(s.source_id IN ('SDGR','ARDS') AND l.id IN
 (SELECT line_id FROM bani_lines WHERE bani_id IN ('JAAP','RHRS','ARDS','BNCP','TPSS')))
-- Keep all published ordinals. Prayer order comes from bani_lines, never this projection.
ORDER BY CASE WHEN s.source_id='SGGS' THEN 0
              WHEN l.id IN (SELECT line_id FROM bani_lines WHERE bani_id IN ('JAAP','RHRS')) THEN 1
              WHEN s.source_id='SDGR' THEN 2 ELSE 3 END,
         s.source_order, g.section_order, l.line_group_order
"""


def validate(ok, detail):
    if not ok:
        raise ValueError(detail)


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def compact(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':'))


def prepare(fetch=False):
    for url, expected, name, item, item_hash in TOOLS:
        path = INPUT / 'package/dist' / item
        if fetch and not path.exists():
            path.parent.mkdir(exist_ok=True, parents=True)
            archive = INPUT / name
            if not archive.exists():
                with urllib.request.urlopen(url, timeout=120) as stream:
                    binary = stream.read()
                validate(digest(binary) == expected, f'Unexpected archive {name}')
                archive.write_bytes(binary)
            data = archive.read_bytes()
            validate(digest(data) == expected, f'Bad archive {name}')
            with tarfile.open(mode='r:gz', name=archive) as bundle:
                member = bundle.extractfile('package/dist/' + item).read()
            validate(digest(member) == item_hash, f'Bad member {item}')
            path.write_bytes(member)
        validate(path.is_file() and digest(path.read_bytes()) == item_hash,
                 f'Missing or changed {item}. Fetch the pinned inputs with --fetch.')


def prayer_refs(db, rows):
    # Check each reference against its unique primary row. A repeated phrase
    # or invocation at another location retains its own ID.
    sggs = [row[0] for row in rows if row[4] == 'SGGS']
    assets = {r[0]:r[5] for r in rows}
    refs = {}
    for name, size in PRAYERS.items():
        sequence = list(db.execute('SELECT line_id, section_order, line_order FROM bani_lines '
                                   'WHERE bani_id=? ORDER BY section_order,line_order', (name,)))
        validate(len(sequence) == size and len(set((s, n) for _, s, n in sequence)) == size, name)
        ids = [line for line, _, _ in sequence]
        validate(digest('\n'.join(ids).encode()) == ORDER_HASH[name], f'{name} reference order')
        if name in ('SKMI', 'JAPJ', 'ANND', 'SHLA'):
            start = sggs.index(ids[0])
            reading = sggs[start:sggs.index(ids[-1])+1]
            changes = [(i+1, a, b) for i, (a, b) in enumerate(zip(ids, reading)) if a != b]
            # Upstream SKMI row 973 references a missing ID. No words are edited. The adjacent
            # SGGS occurrences, printed Ang 278 and SriGranth agree on the actual occurrence.
            expected = [(973, 'SEXD', 'SEBD')] if name == 'SKMI' else []
            validate(len(reading) == size and changes == expected, f'{name} sequence changed')
            ids = reading
        if name == 'JAAP':
            validate(ids == [r[0] for r in rows if r[3]=='3HWM'], 'JAAP order')
        if name == 'RHRS':
            validate(list(Counter(s for _, s, _ in sequence).values()) ==
                     [4,8,148,1,1,101,8,28,6,11,9,14], 'RHRS sections')
        sources = [assets.get(uid) for uid in ids]
        if name == 'RHRS':
            expected = ['SSA2']*160 + ['DGDG']*111 + ['SSA2']*68
        elif name == 'ARDS':
            expected = ['DGDG']*10 + ['NTHB']*17
        else:
            expected = ['DGDG' if name in ('JAAP','BNCP','TPSS') else 'SSA2'] * size
        validate(sources == expected, f'{name} primary sources')
        validate(len(set(ids)) == size, f'Unexpected repeated ID {name}')
        refs[name] = ids
    validate(refs['BNCP'] == refs['RHRS'][160:263], 'BNCP/RHRS boundary')
    validate(refs['ANND'][:28]+refs['ANND'][-6:] == refs['RHRS'][271:305], 'ANND/RHRS overlap')
    return refs


def plain(text):
    # Shabad OS encodes optional vishraams as ASCII punctuation. Do not normalize
    # Gurmukhi, collapse marks, strip joiners or reorder textual words.
    # TQAC contains the place for a petition in Ardas. Keep all three dots.
    if '...' in text:
        validate(text == 'ਆਪ ਦੇ ਹਜ਼ੂਰ ... ਦੀ ਅਰਦਾਸ ਹੈ ਜੀ ।', 'Unexpected ellipsis')
        return text
    return text.translate(str.maketrans('', '', '.,;'))


def check(rows):
    validate(len(rows) == len({r[0] for r in rows}) == 60555 + 965 + 17, 'Coverage or duplicate ID')
    validate(Counter(r[4] for r in rows) == {'SGGS':60555, 'SDGR':965, 'ARDS':17}, 'Source scope')
    sggs = [row for row in rows if row[4]=='SGGS']
    validate(len(sggs) == 60555 and len({r[1] for r in sggs}) == 5549, 'SGGS size')
    pages = [r[6] for r in sggs]
    validate(pages==sorted(pages) and set(pages)==set(range(1,1431)), 'Missing or disordered Ang')
    for uid, group, author, section, source, asset, page, _, text in rows:
        validate(asset == ASSET[source], uid)
        if source == 'ARDS':
            validate(section == 'TVPK' and author == 'SGPC' and page is None and text.endswith(' ।'), uid)
        else:
            validate(page and '।' not in text, uid)
        validate(('...' in text) == (uid == 'TQAC'), uid)
        validate(uid and group and author and section and text == text.strip() and
                 re.fullmatch(r'[\u0a01-\u0a75\u0964\u0965\u200d\ufe00\u2080-\u2089 .,;]+', text) and
                 not re.search(r'(?:^| )[\u0a3c-\u0a4d]', text), f'Invalid {uid}')
    for n, (ang, text) in PILOT.items():
        row = sggs[n-1]
        validate(row[6]==ang and plain(row[-1])==text and row[2]=='NANK', f'Pilot {n}')
    return sggs


def aids(texts):
    # Build-only converter in a separate Node process, pinned in prepare().
    program = """
const gu=require('./index.min.js');
const output=JSON.parse(require('node:fs').readFileSync(0,'utf8')).map(s=>[gu.toEnglish(s),gu.toHindi(s)]);
process.stdout.write(JSON.stringify(output));
"""
    out = subprocess.run(['node', '-e', program], cwd=INPUT/'package/dist', check=True,
                         input=compact(texts).encode(), stdout=subprocess.PIPE)
    for source, (roman, deva) in zip(texts, json.loads(out.stdout), strict=True):
        # A utility can leave uncommon Gurmukhi marks in its output. Suppress that layer
        # for this occurrence, never patch the source or publish mixed-script noise.
        if '...' in source:
            validate(all(s.count(' ... ') == 1 for s in (roman, deva)), 'Ardas petition')
            roman_check, deva_check = roman.replace('...', ''), deva.replace('...', '')
        else:
            roman_check, deva_check = roman, deva
        if not re.fullmatch(r'[a-zA-Z0-9 |()\-]+', roman_check) or not re.search('[a-zA-Z]', roman_check):
            roman = ''
        if not re.fullmatch(r'[\u0900-\u097f\u0a74 ]+', deva_check) or not deva_check.strip():
            deva = ''
        yield roman, deva


def project(db):
    rows = list(db.execute(PRIMARY))
    check(rows)
    prayers = prayer_refs(db, rows)
    authors = {i: n for i,n in db.execute("select id,json_extract(name,'$.Latn') from authors")}
    authors.update(NANK='Guru Nanak Dev', GGSN='Guru Gobind Singh')
    # Do not turn disputed Raagmala attribution into a statement of fact.
    authors['ALAM'] = ''
    sections = {i:n for i,n in db.execute("select id,json_extract(name,'$.Latn') from sections")}
    n_by_jp = {k:i+1 for i,k in enumerate(prayers['JAPJ'])}
    family = set().union(*(prayers[key] for key in BASE))
    restored = set().union(*(prayers[key] for key in RESTORED)) - family
    pages = defaultdict(list)
    family_rows, extra_rows, catalog, ref_map, counts = [], [], {}, {}, Counter()
    texts = [plain(row[-1]) for row in rows]
    for n, (row, original, (roman, deva)) in enumerate(zip(rows, texts, aids(texts), strict=True), 1):
        uid, group, author, section, source, asset, page, printed, _ = row
        # Ang is where the line BEGINS. Verified against SGPC print and SriGranth.
        # Fix only the locator field, never an original code point or the order.
        if uid == 'JJSV':
            validate((page,printed)==(1337,19),'JJSV already corrected?')
            page=1336
        elif uid == 'V41B':
            validate((page,printed)==(1377,1),'V41B already corrected?')
            page=1378
        public_id = (f'jp.{n_by_jp[uid]:03d}' if uid in n_by_jp else
                     f'sg.{page}.{uid}' if source=='SGGS' else
                     f'dg.{uid}' if source=='SDGR' else f'ar.{uid}')
        ref_map[uid] = public_id
        credit = authors[author] + ' Ji' if authors[author] else ''
        validate(credit or section=='6EZX', f'Unknown attribution {uid}')
        fields = [public_id,uid,group,section,author,str(n),str(page or ''),str(printed or ''),original,roman,deva]
        # Search key is never displayed. A tagged field allows page-level filtering
        # without expanding all sixty thousand entries on a small device.
        roman_key = re.sub(r'[^a-z]', '', roman.lower().replace('w','v'))
        roman_key = re.sub('aa+', 'a', re.sub('ee+', 'i', re.sub('oo+', 'u',roman_key)))
        roman_key = re.sub('vaheguru','vahiguru',re.sub('ik[ou]n?kar','ikoankar',roman_key.replace('ai','e')))
        record = '\t'.join(fields + [roman_key])
        if uid in family:
            family_rows.append(record)
        elif uid in restored:
            extra_rows.append(record)
        if source == 'SGGS':
            pages[page].append(record)
            entry = catalog.setdefault(section, [sections[section],page,page])
            entry[2] = page
        counts[(source,'original')] += 1
        counts[(source,'roman')] += bool(roman)
        counts[(source,'devanagari')] += bool(deva)
    ids = {name:[ref_map[x] for x in seq] for name,seq in prayers.items()}
    # A separate supplement keeps the original four prayer assets and every
    # published page byte-identical. Shared links reuse their original rows.
    common = {'sequences':{key:ids[key] for key in BASE},
              'authors':{a:authors[a] for a in sorted({r[2] for r in rows if r[4]=='SGGS' or r[0] in family})},
              'sections':catalog,'lines':'\n'.join(family_rows)}
    validate(len(family_rows)==3552 and len(extra_rows)==403, 'Prayer reference coverage')
    output = {'family.json':common, 'restored.json':{
        'sequences':{key:ids[key] for key in RESTORED},
        'authors':{'SGPC':authors['SGPC']}, 'lines':'\n'.join(extra_rows)}}
    for first in range(1,1431,50):
        output[f'ang-{first}.json'] = {str(ang):'\n'.join(pages[ang]) for ang in range(first,min(first+50,1431))}
    return output, counts


def serialized(output):
    return {k: (json.dumps(v,ensure_ascii=False,indent=1)+'\n').encode() for k,v in output.items()}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch',action='store_true',help='Download checksum-pinned inputs if missing')
    parser.add_argument('--write',action='store_true',help='Write verified offline assets after validation')
    args=parser.parse_args()
    prepare(args.fetch)
    with closing(sqlite3.connect((INPUT/'package/dist/master.sqlite').as_uri()+'?mode=ro', uri=True)) as db:
        output, counts=project(db)
    assets=serialized(output)
    if args.write:
        TARGET.mkdir(exist_ok=True)
    changed=[]
    for name, data in assets.items():
        target=TARGET/name
        if not target.is_file() or target.read_bytes().replace(b'\r\n',b'\n') != data:
            changed.append(name)
            if args.write:
                temp=target.with_suffix('.tmp')
                temp.write_bytes(data)
                temp.replace(target)
    print('write' if args.write else 'dry run', 'changed', len(changed), 'of', len(assets))
    print('sha256',digest(b''.join(assets.values())))
    print(counts)


if __name__ == '__main__':
    main()
