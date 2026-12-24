"""Aggregate private tester reviews shared from Live (IDs, seconds, verdicts).

Each report is the JSON the app shares: {schema, route, seconds,
moments: [{at, id, kind}], verdicts: [right|wrong|unsure|null], stage, locale}.
Only automatic lock and switch moments count towards precision; pins are the
tester's own corrections. Unsure and unanswered moments are reported and never
counted as right. Keep the reports outside Git.
"""
import argparse
import json
import re
from pathlib import Path

ID = re.compile(r'^(jp\.\d{3}|sg\.\d{1,4}\.[A-Z0-9]{4})$')


def aggregate(reports):
    total = dict(sessions=0, minutes=0.0, locks=0, right=0, wrong=0, unsure=0, unanswered=0, pins=0)
    for r in reports:
        if r.get('schema') != 1 or len(r.get('moments', [])) != len(r.get('verdicts', [])):
            raise ValueError('Unexpected report')
        total['sessions'] += 1
        total['minutes'] += r['seconds'] / 60
        for m, v in zip(r['moments'], r['verdicts']):
            if not ID.match(m['id']):
                raise ValueError('Unexpected occurrence ID')
            if m['kind'] == 'pin':
                total['pins'] += 1
                continue
            total['locks'] += 1
            total[v if v in ('right', 'wrong', 'unsure') else 'unanswered'] += 1
    judged = total['right'] + total['wrong']
    total['precisionAmongJudgedLocks'] = round(100 * total['right'] / judged, 1) if judged else None
    total['minutes'] = round(total['minutes'], 1)
    return total


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('reports', type=Path, nargs='+')
    files = p.parse_args().reports
    print(json.dumps(aggregate([json.loads(f.read_text(encoding='utf8')) for f in files]), indent=2))
