import type {Session,Turn} from './client';

// The server holds the current anchor for twenty minutes. Stop carrying
// client context early enough for a complete new request before that limit.
// Count from dispatch. An uncited control can never renew an earlier anchor.
const lifespan=20*60*1000;
const beforeSend=lifespan-30000;
export type Conversation={id:string;since?:number;unanswered?:{question:string;include:boolean}};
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
// Only the Guide's explicit unavailable result is eligible. Never use a
// transport failure, an unverified citation, or a failed assistant message.
// A user may choose to include the question in one new message in this visit.
export function offerFollowUp(context:Conversation,started:number,question:string,managed:boolean):Conversation{
  if(managed||!question.trim()||question.length>750||!active(context,started,true))return withoutQuestion(context);
  return {id:context.id,since:context.since??started,unanswered:{question:question.trim(),include:false}};
}
export function withoutQuestion(context:Conversation):Conversation{
  return context.unanswered?{id:context.id,since:context.since}:context;
}
export function answerContext(context:Conversation,question:string,managed:boolean,now:number){
  const prior=context.unanswered;
  if(!managed&&prior?.include&&active(context,now,true)&&prior.question!==question.trim()){
    return {pendingQuestion:prior.question};
  }
  return {};
}
export function received(context:Conversation,started:number,turn:Turn):Conversation{
  context=withoutQuestion(context);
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
