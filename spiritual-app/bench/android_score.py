"""Development evidence from the test-only Android cadence log.

The first 90 seconds are heard once for accuracy. Later passes are the same
recording. They test cadence and recovery, never independent accuracy.
"""
import argparse
import bisect
import json
import statistics
from pathlib import Path
from score import score,percentile95

# Approximate start times in the first 90 seconds of Hari Singh's
# JapjiSahib.ogg (CC BY-SA 3.0) in jp.001 ... jp.037 order. Manually
# estimated from licensed audio by the engineering reviewer. Intros and
# pauses are assigned to the preceding line until a new line starts.
# These are provisional, not independent or human field annotations.
STARTS=[2.45,8.59,9.06,10.43,12.7,15.3,18.37,20.37,22.98,26.4,28.67,30.91,33.45,36.5,39.26,41.61,44.6,46.91,49.45,51.62,53.64,55.57,57.24,59.43,61.42,63.37,65.39,67.4,69.42,70.9,72.9,76.35,78.63,81.1,84.06,86.55,89.09]

def first_cycle(rows):
    first={row[0]//1000:row for row in rows if 0<row[0]<=90000}
    def ident(i):return f'jp.{i+1:03d}' if i>=0 else None
    labels={ident(i):'japji' for i in range(385)}
    frames=[]
    suggestions=uncertain_edge=correct_central=total_central=lag=0
    for t in range(1,91):
        # Compare the suggestion to the occurrence at the trailing window
        # boundary. No compensation for lag or inference time.
        target=bisect.bisect_right(STARTS,t)-1
        shown=first[t][-1] if t in first else -1
        frames.append(dict(truth=ident(target),shown=ident(shown),confidence=0.))
        suggestions+=int(shown!=-1)
        lag+=int(shown!=-1 and shown==target-1)
        if any(abs(t-onset)<.21 for onset in STARTS):uncertain_edge+=1
        elif target>=0:
            total_central+=1
            correct_central+=int(shown==target)
    result=score([dict(mode='selected spoken · uncalibrated development clip',passageById=labels,
                       frames=frames,wireBytes=0,chargedMicros=0)])
    result.update(suggestions=suggestions,oneBehind=lag,firstSuggestionSec=next((t for t in sorted(first) if first[t][5]>=0),None),
                  unclearBoundarySec=uncertain_edge,centralCorrect=correct_central,centralVoiced=total_central,
                  voicedAbstentions=sum(x['truth'] is not None and x['shown'] is None for x in frames))
    return result

def timing(rows,snapshots):
    count,hits,total,last,peak=snapshots[-1]['summary']
    ms=[row[1] for row in rows]
    assert len(ms)<=count and len(set(x[0] for x in rows))==len(rows)
    restored=[]
    by_second={x[0]//1000:x[-1] for x in rows}
    for start in range(90,last//1000-15,90):
        for delta in range(1,16):
            truth=bisect.bisect_right(STARTS,delta)-1
            if truth>=0 and by_second.get(start+delta)==truth:
                restored.append(delta)
                break
    return dict(finished=snapshots[-1]['finished'],audioMs=last,processed=count,observed=len(ms),suggestions=hits,
                first90=first_cycle(rows),sameClipRejoins=len(restored),rejoinTrials=len(range(90,last//1000-15,90)),
                rejoinSuggestionP95Sec=percentile95(restored),medianMs=statistics.median(ms),
                p95Ms=percentile95(ms),peakMs=peak,meanMs=round(total/count,1),
                maxPssKiB=max(x['pss'] for x in snapshots))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder',type=Path)
    folder=parser.parse_args().folder
    def load(k):return json.loads((folder/('soak-'+k+'.json')).read_text(encoding='utf8'))
    print(json.dumps(timing(load('timing'),load('summary')),indent=2))
