import type {Session,Turn} from './client';

// The server holds the current anchor for twenty minutes. Stop carrying
// client context early enough for a complete new request before that limit.
// Count from dispatch. An uncited control can never renew an earlier anchor.
const lifespan=20*60*1000;
const beforeSend=lifespan-30000;
export type Conversation={id:string;since?:number};
export type Exchange=Turn&{id:string;thread:string};
export const conversation=(id:string):Conversation=>({id});

export function active(context:Conversation,now:number,starting=false){
  if(context.since===undefined)return true;
  const elapsed=now-context.since;
  return elapsed>=0&&elapsed<(starting?beforeSend:lifespan);
}
export function expiresIn(context:Conversation,now:number){
  if(context.since===undefined)return;
  return active(context,now)?lifespan-(now-context.since):0;
}
export function received(context:Conversation,started:number,turn:Turn):Conversation{
  return context.since===undefined||!turn.uncertain&&turn.lines.length?{id:context.id,since:started}:context;
}
export function recent(items:Exchange[],context:Conversation,managed:boolean,now:number){
  if(managed)return;
  if(!active(context,now,true))return [];
  return items.filter(item=>item.thread===context.id).slice(-3).map(({question,message})=>({question,message}));
}
export function continuation(items:Exchange[],context:Conversation,now:number){
  const last=items.at(-1);
  return !!last&&last.thread===context.id&&active(context,now,true)&&!last.uncertain&&last.lines.length>0;
}
export function starters(draft:string,managed:boolean,loading:boolean){
  return managed||!loading&&draft.length===0;
}
export function canDeliver(owner:Session,current:Session|undefined,context:Conversation,
  thread:string,signal:AbortSignal,now:number){
  return !signal.aborted&&owner===current&&owner.cloud&&Date.parse(owner.expiresAt)>now&&
    thread===context.id&&active(context,now);
}
