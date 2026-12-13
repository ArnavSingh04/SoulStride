// AUD micros are rounded UP per settled request. USD amounts are integer nanodollars.
// Maintain with scripts documented in README. An expired card disables paid actions.
export const CARD={
  version:'au-20261211.2',region:'ap-southeast-2',model:'amazon.nova-lite-v1:0',
  embeddingModel:'amazon.titan-embed-text-v2:0',
  effective:'2026-12-11T00:00:00Z',expires:'2027-01-10T00:00:00Z',
  // Sydney SKU G5Z77SJV36KW79WS is US$0.000026004 per 1,000 tokens
  // (AmazonBedrock catalog 20261211204013). Round 26.004 up to 27.
  input:63,output:252,embedding:27,second:166700, usdPer10000Aud:6494, fxBasisPoints:1000
} as const;
export const CAP=10_000_000;
export const MAX_TOKENS=640;
export const MAX_EMBED=8192;
export const MAX_SEC=15;
export type Units={input:number;output:number;embedding?:number}|{seconds:number};
// One reservation covers at most one Titan query and one Nova inference.
// Exact matches need neither. No hidden retries on either SDK command.
export const maximum={guide:{input:300000,output:MAX_TOKENS,embedding:MAX_EMBED},live:{seconds:MAX_SEC}};
export function cost(units:Units){
  const valid=(n:number,max:number)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  if('seconds' in units?!valid(units.seconds,MAX_SEC):!valid(units.input,maximum.guide.input)||
    !valid(units.output,MAX_TOKENS)||!valid(units.embedding??0,MAX_EMBED))throw Error('Invalid usage');
  const usdNano='seconds' in units?units.seconds*CARD.second:
    units.input*CARD.input+units.output*CARD.output+(units.embedding??0)*CARD.embedding;
  return Math.ceil(usdNano*(10000+CARD.fxBasisPoints)/(1000*CARD.usdPer10000Aud));
}
export function current(now:Date) {
  return now.valueOf()>=Date.parse(CARD.effective)&&now.valueOf()<Date.parse(CARD.expires)
    &&[CARD.input,CARD.output,CARD.embedding,CARD.second,CARD.usdPer10000Aud].every(n=>Number.isSafeInteger(n)&&n>0);
}
