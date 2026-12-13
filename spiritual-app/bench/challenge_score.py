"""Score the held-back spoken excerpt and reuse tests separately.

Use either Android numeric timing rows or the optional desktop diagnostic.
The second 90 seconds of the same speaker are a holdout by time only.
All starts are provisional engineering annotations made by ear before
running the updated matcher on this excerpt. No field confidence assumed.
"""
from pathlib import Path
import argparse,bisect,json,statistics
from android_score import STARTS
from score import score,percentile95

# jp.037 was already in progress. The remaining onsets through jp.072
# are relative to the edit at t=90 in the underlying licensed recording.
LATER=[0,2.32,4.64,6.29,8.2,10.5,12.66,14.68,17.48,20.82,23.63,25.46,29.13,33.02,36.78,40.8,42.32,45.79,48.62,51.74,54.54,57.61,59.97,63.82,66.69,68.75,70.5,72.65,74.3,76.05,77.69,79.68,81.66,83.65,85.76,87.51]
assert len(LATER)==36
DURATION=190

def truth(t):
    """Index at the end of second t, before any cut at that boundary."""
    if not 1<=t<=DURATION:raise ValueError('Expected an integer second in the challenge')
    if t<=90:return 36+bisect.bisect_right(LATER,t)-1
    if t<=98 or t>182:return -1
    original=t-98 if t<=134 else t-134 if t<=152 else t-152+58
    return bisect.bisect_right(STARTS,original)-1

def results(rows,begin=1,end=90,slot=5):
    shown={r[0]//1000:r[slot] for r in rows if 0<r[0]<=DURATION*1000}
    def ident(i):return 'jp.%03d'%(i+1) if 0<=i<385 else None if i<0 else 'outside'
    labels={ident(i):'japji' for i in range(385)}
    labels['outside']='different'
    frames=[]
    first=first_exact=None
    missed=wrong=close=central=near=near_ok=0
    for t in range(begin,end+1):
        target=truth(t)
        suggestion=shown.get(t,-1)
        frames.append(dict(truth=ident(target),shown=ident(suggestion),confidence=0.))
        if suggestion>=0 and first is None:first=t-begin+1
        if target<0:continue
        if target==suggestion and first_exact is None:first_exact=t-begin+1
        missed+=int(suggestion<0)
        wrong+=int(suggestion>=0 and suggestion!=target)
        close+=int(suggestion>=0 and suggestion==target-1)
        if t<=90 and not any(abs(t-onset)<=.21 for onset in LATER):
            central+=1
            near_ok+=int(suggestion==target)
        elif t<=90:near+=1
    r=score([dict(mode='spoken selected' if slot==5 else 'spoken four-prayer diagnostic',passageById=labels,
                  frames=frames,wireBytes=0,chargedMicros=0)])
    r.update(firstSuggestionSec=first,firstCorrectSec=first_exact,voicedAbstentions=missed,
             wrongOnVoiced=wrong,oneBehind=close,provisionalBoundarySec=near,
             awayFromBoundaries=central,correctAwayFromBoundaries=near_ok)
    return r

def challenges(rows):
    # The first introduced opening after each gap begins with a brief
    # non-recitation introduction. Count the full elapsed time after the cut.
    out={'newExcerpt':results(rows),'edits':results(rows,91,190)}
    if len(rows[0])==10:
        out.update(otherSelectedSuggestions=[sum(r[x]>=0 for r in rows[:187]) for x in [6,7,8]],
                   fourPrayerNewExcerpt=results(rows,slot=9))
    found={r[0]//1000:r[5] for r in rows}
    def recovery(t,limit):
        return next((d for d in range(1,limit+1) if truth(t+d)>=0 and found.get(t+d)==truth(t+d)),None)
    out['recoverySecondsFromCut']=[recovery(98,36),recovery(134,18),recovery(152,30)]
    return out

def soak(rows,snapshots):
    processed,hits,total,last,peak=snapshots[-1]['summary']
    ms=[r[1] for r in rows]
    seconds={r[0]//1000:r[5] for r in rows}
    assert len(seconds)==len(ms)<=processed
    restarts=[]
    for t in range(DURATION,last//1000-15,DURATION):
        restarts.append(next((d for d in range(1,16) if seconds.get(t+d)==truth(d)),None))
    reached=[n for n in restarts if n is not None]
    return dict(finished=snapshots[-1]['finished'],audioMs=last,processed=processed,
                observed=len(ms),suggestions=hits,meanMs=round(total/processed,1),
                p50Ms=statistics.median(ms),p95Ms=percentile95(ms),peakMs=peak,
                maxPssKiB=max(x['pss'] for x in snapshots),returnTrials=len(restarts),
                within15s=len(reached),returnP95Sec=percentile95(reached))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('source',type=Path)
    source=p.parse_args().source
    def load(path):return json.loads(path.read_text(encoding='utf8'))
    rows=load(source/'soak-timing.json' if source.is_dir() else source)
    if not rows or rows[-1][0]<190000:raise ValueError('First cycle incomplete')
    out=challenges(rows)
    if source.is_dir():out['cadence']=soak(rows,load(source/'soak-summary.json'))
    print(json.dumps(out,indent=2))
