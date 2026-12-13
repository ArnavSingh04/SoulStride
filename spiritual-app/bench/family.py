"""Count ambiguous full-line cues in each actual paath and across the family bundle."""
import argparse
import json
import subprocess
from collections import defaultdict
from baselines import HERE, initials, letters


def collisions(rows, labels):
    # Count occurrence IDs rather than deduplicated strings. Full-line keys only.
    stats = {'lines': len(labels)}
    for key, fn in [('text', letters), ('initials', initials)]:
        groups = defaultdict(list)
        for line_id in labels:
            groups[fn(rows[line_id])].append(line_id)
        stats[key] = {
            'unique': sum(bool(cue) and len(matches) == 1 for cue, matches in groups.items()),
            'blank': len(groups.get('', [])),
            'ambiguous': sum(len(matches) for cue, matches in groups.items() if cue and len(matches) > 1),
        }
    return stats


def report(family):
    lines = [line.split('\t') for line in family['lines'].splitlines()]
    rows = {line[0]: line[8] for line in lines}
    if len(rows) != len(lines):
        raise ValueError('An occurrence ID was reused')
    scopes = family['sequences']
    return {
        'prayers': {name: collisions(rows, ids) for name, ids in scopes.items()},
        'combined': collisions(rows, list(rows)),
        'refrain': [key for key in scopes['JAPJ'] if letters(rows[key]) == letters(rows['jp.293'])]
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--commit', help='Optional local Git commit with the family projection')
    args = parser.parse_args()
    if args.commit:
        import re
        if not re.fullmatch('[0-9a-fA-F]{7,40}', args.commit):
            parser.error('Expected a local Git SHA')
        payload = subprocess.check_output(['git', 'show', args.commit + ':spiritual-app/sources/data/family.json'],
                                          cwd=HERE)
    else:
        payload = (HERE.parent / 'sources/data/family.json').read_bytes()
    print(json.dumps(report(json.loads(payload)), indent=2))
