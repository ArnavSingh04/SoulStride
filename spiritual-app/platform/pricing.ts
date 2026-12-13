// AUD micros are rounded UP per settled request. USD amounts are integer nanodollars.
// Maintain with scripts documented in README. An expired card disables paid actions.
export const CARD={
  version:'au-20261211.1',region:'ap-southeast-2',model:'amazon.nova-lite-v1:0',
  effective:'2026-12-11T00:00:00Z',expires:'2027-01-10T00:00:00Z',
  input:63,output:252,second:166700, usdPer10000Aud:6494, fxBasisPoints:1000
} as const;
export const CAP=10_000_000;
export const MAX_TOKENS=192;
export const MAX_SEC=15;
export type Units={input:number;output:number}|{seconds:number};
export const maximum={guide:{input:300000,output:MAX_TOKENS},live:{seconds:MAX_SEC}};
export function cost(units:Units){
  const valid=(n:number,max:number)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  if('seconds' in units?!valid(units.seconds,MAX_SEC):!valid(units.input,maximum.guide.input)||!valid(units.output,MAX_TOKENS))throw Error('Invalid usage');
  const usdNano='seconds' in units?units.seconds*CARD.second:units.input*CARD.input+units.output*CARD.output;
  return Math.ceil(usdNano*(10000+CARD.fxBasisPoints)/(1000*CARD.usdPer10000Aud));
}
export function current(now:Date) {
  return now.valueOf()>=Date.parse(CARD.effective)&&now.valueOf()<Date.parse(CARD.expires)
    &&[CARD.input,CARD.output,CARD.second,CARD.usdPer10000Aud].every(n=>Number.isSafeInteger(n)&&n>0);
}
