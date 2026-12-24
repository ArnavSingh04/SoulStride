// AUD micros are rounded UP per settled request. USD amounts are integer nanodollars.
// Maintain with scripts documented in README. An expired card disables paid actions.
export const LITE='amazon.nova-lite-v1:0';
export const QWEN='qwen.qwen3-235b-a22b-2507-v1:0';
export type GuideModel=typeof LITE|typeof QWEN;

// Pin the model and the price version as one selection. Never substitute a
// differently billed model after a failure or accept a client-supplied choice.
export function guideRate(model:string|undefined){
  if(model===undefined||model===LITE){
    return {version:'au-20261211.2',model:LITE,input:63,output:252} as const;
  }
  if(model===QWEN){
    // Standard Sydney SKUs S6S262W8M2584SQV and CTDGQ966MVU9K297,
    // catalog 20261211204013. Both Bedrock endpoints have the same rates.
    // US$0.2266/M in and US$0.9064/M out, rounded up per token.
    return {version:'au-20261211.3',model:QWEN,input:227,output:907} as const;
  }
}
const selected=guideRate(process.env.SS_GUIDE_MODEL);
export const CARD=Object.freeze({
  ...(selected??{version:'disabled',model:null,input:0,output:0} as const),
  region:'ap-southeast-2',
  embeddingModel:'amazon.titan-embed-text-v2:0',
  effective:'2026-12-11T00:00:00Z',expires:'2027-01-10T00:00:00Z',
  // Sydney SKU G5Z77SJV36KW79WS is US$0.000026004 per 1,000 tokens
  // (AmazonBedrock catalog 20261211204013). Round 26.004 up to 27.
  embedding:27,second:166700, usdPer10000Aud:6494, fxBasisPoints:1000,
  // Transcribe standard streaming bills whole seconds with no minimum
  // (aws.amazon.com/transcribe/pricing, checked 24 December 2026). A Live
  // window settles at least this many seconds if AWS ever adds one.
  minimumSeconds:0
} as const);
export const CAP=10_000_000;
export const MAX_TOKENS=768;
export const MAX_ROUTING_TOKENS=128;
export const MAX_CHILD_TOKENS=384;
// A single flat object of independent findings, with no generated explanation.
export const MAX_REVIEW_TOKENS=128;
export const MAX_CONTEXT=300000;
// All receipts preceding a new language-model dispatch share this input
// ceiling. Only the final dispatch can consume the full model context.
export const MAX_BEFORE_REVIEW=32000;
export const MAX_EMBED=8192;
export const MAX_SEC=15;
export type Tokens={input:number;output:number};
export type GuideUnits=Tokens & {embedding?:number;route?:Tokens;draft?:Tokens;draftReview?:Tokens;revision?:Tokens;revisionReview?:Tokens;review?:Tokens};
export type Units=GuideUnits|{seconds:number};
// One Titan query. The route, drafts and their rejected reviews all use
// one output allowance. A last personal application uses only the remainder.
// The last verification has its own allowance. Never retry a lost receipt.
export const maximum={guide:{input:MAX_BEFORE_REVIEW,output:MAX_TOKENS,embedding:MAX_EMBED,
  review:{input:MAX_CONTEXT,output:MAX_REVIEW_TOKENS}},live:{seconds:MAX_SEC}};
export function consumed(units:GuideUnits){
  const extra=[units.route,units.draft,units.draftReview,units.revision,units.revisionReview];
  return {input:extra.reduce((n,r)=>n+(r?.input??0),units.input),
    output:extra.reduce((n,r)=>n+(r?.output??0),units.output)};
}
export function cost(units:Units){
  if(!selected&&'input' in units)throw Error('Unpriced Guide model');
  const valid=(n:number,max:number)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  const receipt=(r:Tokens|undefined,cap:number)=>r===undefined||!!r&&valid(r.input,MAX_CONTEXT)&&valid(r.output,cap);
  let usdNano;
  if('seconds' in units){
    if(!valid(units.seconds,MAX_SEC))throw Error('Invalid usage');
    usdNano=units.seconds*CARD.second;
  }else{
    const usage=consumed(units);
    if(!receipt(units,MAX_TOKENS)||!valid(units.embedding??0,MAX_EMBED)||
       !receipt(units.route,MAX_ROUTING_TOKENS)||!receipt(units.draft,MAX_TOKENS)||
       !receipt(units.review,MAX_REVIEW_TOKENS)||!receipt(units.draftReview,MAX_REVIEW_TOKENS)||
       !receipt(units.revision,MAX_TOKENS)||!receipt(units.revisionReview,MAX_REVIEW_TOKENS)||
       units.revision&&!units.draft||units.revisionReview&&!units.revision||
       units.draftReview&&!units.draft||usage.output>MAX_TOKENS||
       usage.input-(units.review?0:units.input)>MAX_BEFORE_REVIEW)throw Error('Invalid usage');
    usdNano=(usage.input+(units.review?.input??0))*CARD.input+
      (usage.output+(units.review?.output??0))*CARD.output+(units.embedding??0)*CARD.embedding;
  }
  return Math.ceil(usdNano*(10000+CARD.fxBasisPoints)/(1000*CARD.usdPer10000Aud));
}
export function current(now:Date) {
  return !!selected&&now.valueOf()>=Date.parse(CARD.effective)&&now.valueOf()<Date.parse(CARD.expires)
    &&[CARD.input,CARD.output,CARD.embedding,CARD.second,CARD.usdPer10000Aud].every(n=>Number.isSafeInteger(n)&&n>0);
}
