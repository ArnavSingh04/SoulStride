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
  embedding:27,second:166700, usdPer10000Aud:6494, fxBasisPoints:1000
} as const);
export const CAP=10_000_000;
export const MAX_TOKENS=640;
export const MAX_CHILD_TOKENS=384;
export const MAX_EMBED=8192;
export const MAX_SEC=15;
export type Units={input:number;output:number;embedding?:number}|{seconds:number};
// One reservation covers at most one Titan query and one response. Use
// the larger 300K context bound even for Qwen (256K) and child turns.
// Exact matches need neither. No hidden retries on either SDK command.
export const maximum={guide:{input:300000,output:MAX_TOKENS,embedding:MAX_EMBED},live:{seconds:MAX_SEC}};
export function cost(units:Units){
  if(!selected&&'input' in units)throw Error('Unpriced Guide model');
  const valid=(n:number,max:number)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  if('seconds' in units?!valid(units.seconds,MAX_SEC):!valid(units.input,maximum.guide.input)||
    !valid(units.output,MAX_TOKENS)||!valid(units.embedding??0,MAX_EMBED))throw Error('Invalid usage');
  const usdNano='seconds' in units?units.seconds*CARD.second:
    units.input*CARD.input+units.output*CARD.output+(units.embedding??0)*CARD.embedding;
  return Math.ceil(usdNano*(10000+CARD.fxBasisPoints)/(1000*CARD.usdPer10000Aud));
}
export function current(now:Date) {
  return !!selected&&now.valueOf()>=Date.parse(CARD.effective)&&now.valueOf()<Date.parse(CARD.expires)
    &&[CARD.input,CARD.output,CARD.embedding,CARD.second,CARD.usdPer10000Aud].every(n=>Number.isSafeInteger(n)&&n>0);
}
