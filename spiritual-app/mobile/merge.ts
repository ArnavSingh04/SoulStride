import type {ProgressEvent} from '../shared/v1';
import {wallClock} from './calendar';
import {localDay,schedule,type Repeat,type State} from './model';
export function mergeProgress(state:State,remote:ProgressEvent[],repeats:Repeat[]=[]):State {
  const done={...state.done};
  for(const e of remote){
    if(e.kind!=='complete'||e.objectiveId in done)continue;
    const due=wallClock(new Date(e.at));
    due.setDate(due.getDate()+(e.score<50?1:2));
    done[e.objectiveId]={at:e.at,due:localDay(due),score:e.score};
  }
  for(const e of remote){
    if(e.kind!=='review'||!Object.prototype.hasOwnProperty.call(done,e.objectiveId))continue;
    done[e.objectiveId]=schedule(done[e.objectiveId],{...e,round:1});
  }
  for(const e of [...repeats].sort((a,b)=>a.round-b.round)){
    if(Object.prototype.hasOwnProperty.call(done,e.objectiveId))done[e.objectiveId]=schedule(done[e.objectiveId],e);
  }
  const pendingReviews=state.pendingReviews?.filter(e=>!repeats.some(r=>r.objectiveId===e.objectiveId&&e.round===r.round));
  const confirmed=new Set(remote.map(e=>e.kind+'|'+e.objectiveId));
  return {...state,done,pendingReviews,pending:state.pending.filter(e=>!confirmed.has(e.kind+'|'+e.objectiveId))};
}
