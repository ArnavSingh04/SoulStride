# Group drafted units into authoring jobs: units whose decision lines point at a
# shared lesson ID go to one writer. Reads drafts read-only; prints JSON.
# With --pending: only jobs with a code lacking its final map in
# curriculum/ang100/units (a paired job writes one map per code but one lesson
# file per lesson, so file names are not a done test), and consecutive small
# jobs (<=10 lines each, same author, kind and strand, <=3 lessons) paired.
import json, sys, pathlib
args = [a for a in sys.argv[1:] if not a.startswith('--')]
pending = '--pending' in sys.argv
root = pathlib.Path(args[0])
plan = json.loads((root/'curriculum/ang100/plan.json').read_text(encoding='utf-8'))
drafts = root/'curriculum/ang100/drafts'
units = {u['code']: u for u in plan['units']}
parent = {c: c for c in units}
def find(c):
    while parent[c] != c:
        parent[c] = parent[parent[c]]; c = parent[c]
    return c
owner = {}
missing = []
for code in units:
    f = drafts/(code+'.json')
    if not f.exists(): missing.append(code); continue
    d = json.loads(f.read_text(encoding='utf-8'))
    ids = {r['lesson'] for r in d.get('lines', [])} | {p['id'] for p in d.get('proposals', [])}
    for i in ids:
        if i in owner: parent[find(code)] = find(owner[i])
        else: owner[i] = code
groups = {}
for code in units:
    if code in missing: continue
    groups.setdefault(find(code), []).append(code)
order = {u['code']: i for i, u in enumerate(plan['units'])}
jobs = []
for codes in groups.values():
    codes.sort(key=order.get)
    props = []
    for c in codes:
        d = json.loads((drafts/(c+'.json')).read_text(encoding='utf-8'))
        props += [p['id'] for p in d.get('proposals', [])]
    u0 = units[codes[0]]
    jobs.append({'codes': codes, 'lessons': props, 'ang': [units[codes[0]]['ang'][0], units[codes[-1]]['ang'][-1]],
                 'author': u0['author'], 'kind': u0['kind'], 'strand': u0['strand'], 'lines': sum(units[c]['count'] for c in codes)})
jobs.sort(key=lambda j: order[j['codes'][0]])
if pending:
    jobs = [j for j in jobs if not all((root/'curriculum/ang100/units'/(c+'.json')).exists() for c in j['codes'])]
    paired, i = [], 0
    while i < len(jobs):
        j = jobs[i]
        k = jobs[i+1] if i+1 < len(jobs) else None
        if k and j['lines'] <= 10 and k['lines'] <= 10 and all(j[f] == k[f] for f in ('author', 'kind', 'strand'))                 and len(j['lessons'])+len(k['lessons']) <= 3:
            paired.append({**j, 'codes': j['codes']+k['codes'], 'lessons': j['lessons']+k['lessons'],
                           'ang': [j['ang'][0], k['ang'][1]], 'lines': j['lines']+k['lines']})
            i += 2
        else:
            paired.append(j); i += 1
    jobs = paired
json.dump({'missing': missing, 'jobs': jobs}, sys.stdout, ensure_ascii=False)
