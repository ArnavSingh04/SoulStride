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
PRAYERS = {'JAPJ': 385, 'JAAP': 801, 'SKMI': 2027, 'RHRS': 339}
PILOT = {n: (ang, text) for n, ang, text in json.loads((ROOT/'pilot.json').read_text('utf8'))}
PRIMARY = """
SELECT l.id, g.id, g.author_id, s.id, s.source_id, a.asset_id,
       json_extract(a.additional, '$.page'), json_extract(a.additional, '$.line'), a.data
FROM sections s JOIN line_groups g ON g.section_id = s.id
JOIN lines l ON l.line_group_id = g.id
JOIN asset_lines a ON a.line_id = l.id AND a.type = 'primary'
WHERE s.source_id = 'SGGS' OR
(s.source_id = 'SDGR' AND l.id IN (SELECT line_id FROM bani_lines WHERE bani_id IN ('JAAP','RHRS')))
ORDER BY s.source_id DESC, s.source_order, g.section_order, l.line_group_order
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
    # These two banis are contiguous readings, so prove membership and order against the source.
    sggs = [row[0] for row in rows if row[4] == 'SGGS']
    refs = {}
    for name, size in PRAYERS.items():
        sequence = list(db.execute('SELECT line_id, section_order, line_order FROM bani_lines '
                                   'WHERE bani_id=? ORDER BY section_order,line_order', (name,)))
        validate(len(sequence) == size and len(set((s, n) for _, s, n in sequence)) == size, name)
        ids = [line for line, _, _ in sequence]
        if name in ('SKMI', 'JAPJ'):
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
        validate(len(set(ids)) == size, f'Unexpected repeated ID {name}')
        refs[name] = ids
    return refs


def plain(text):
    # Shabad OS encodes optional vishraams as ASCII punctuation. Do not normalize
    # Gurmukhi, collapse marks, strip joiners or reorder textual words.
    return text.translate(str.maketrans('', '', '.,;'))


def check(rows):
    validate(len(rows) == len({r[0] for r in rows}) == 60555 + 801 + 111, 'Coverage or duplicate ID')
    sggs = [row for row in rows if row[4]=='SGGS']
    validate(len(sggs) == 60555 and len({r[1] for r in sggs}) == 5549, 'SGGS size')
    pages = [r[6] for r in sggs]
    validate(pages==sorted(pages) and set(pages)==set(range(1,1431)), 'Missing or disordered Ang')
    for uid, group, author, section, source, asset, page, _, text in rows:
        validate(asset == {'SGGS':'SSA2','SDGR':'DGDG'}[source], uid)
        validate(uid and group and author and section and page and text == text.strip() and
                 re.fullmatch(r'[\u0a01-\u0a75\u0965\u200d\ufe00\u2080-\u2089 .,;]+', text) and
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
    for roman, deva in json.loads(out.stdout):
        # A utility can leave uncommon Gurmukhi marks in its output. Suppress that layer
        # for this occurrence, never patch the source or publish mixed-script noise.
        if not re.fullmatch(r'[a-zA-Z0-9 |()\-]+', roman) or not re.search('[a-zA-Z]', roman):
            roman = ''
        if not re.fullmatch(r'[\u0900-\u097f\u0a74 ]+', deva) or not deva.strip():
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
    family = set().union(*prayers.values())
    pages = defaultdict(list)
    family_rows, catalog, ref_map, counts = [], {}, {}, Counter()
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
                     f'sg.{page}.{uid}' if source=='SGGS' else f'dg.{uid}')
        ref_map[uid] = public_id
        credit = authors[author] + ' Ji' if authors[author] else ''
        validate(credit or section=='6EZX', f'Unknown attribution {uid}')
        fields = [public_id,uid,group,section,author,str(n),str(page),str(printed or ''),original,roman,deva]
        # Search key is never displayed. A tagged field allows page-level filtering
        # without expanding all sixty thousand entries on a small device.
        roman_key = re.sub(r'[^a-z]', '', roman.lower().replace('w','v'))
        roman_key = re.sub('aa+', 'a', re.sub('ee+', 'i', re.sub('oo+', 'u',roman_key)))
        roman_key = re.sub('vaheguru','vahiguru',re.sub('ik[ou]n?kar','ikoankar',roman_key.replace('ai','e')))
        record = '\t'.join(fields + [roman_key])
        if uid in family:
            family_rows.append(record)
        if source == 'SGGS':
            pages[page].append(record)
            entry = catalog.setdefault(section, [sections[section],page,page])
            entry[2] = page
        counts[(source,'original')] += 1
        counts[(source,'roman')] += bool(roman)
        counts[(source,'devanagari')] += bool(deva)
    ids = {name:[ref_map[x] for x in seq] for name,seq in prayers.items()}
    common = {'sequences':ids, 'authors':{a:authors[a] for a in sorted({r[2] for r in rows})},
              'sections':catalog,'lines':'\n'.join(family_rows)}
    output = {'family.json':common}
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
