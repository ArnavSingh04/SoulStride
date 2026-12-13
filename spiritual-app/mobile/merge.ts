import type {ProgressEvent} from '../shared/v1';
import {localDay,type State} from './model';
export function mergeProgress(state:State,remote:ProgressEvent[]):State {
  const done={...state.done};
  for(const e of remote){
    if(e.kind!=='complete'||e.objectiveId in done)continue;
    const due=new Date(e.at);
    due.setDate(due.getDate()+2);
    done[e.objectiveId]={at:e.at,due:localDay(due),score:e.score};
  }
  for(const e of remote){
    if(e.kind!=='review'||!Object.prototype.hasOwnProperty.call(done,e.objectiveId))continue;
    done[e.objectiveId]={...done[e.objectiveId],reviewed:e.at};
  }
  const confirmed=new Set(remote.map(e=>e.kind+'|'+e.objectiveId));
  return {...state,done,pending:state.pending.filter(e=>!confirmed.has(e.kind+'|'+e.objectiveId))};
}
