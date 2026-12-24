// Expected monthly cost, reproducible from the pinned price card. Run with
// `node --import tsx estimate.ts`. Variable usage (Guide and cloud Live) is
// what the A$10 per-person ceiling meters. Fixed hosting is shown separately
// and is never charged against a person's allowance.
import {CAP,CARD,MAX_SEC,QWEN,guideRate} from './pricing';

// Micro-AUD exactly as the ledger rounds one settled entry (10% margin, rounded up).
const micros=(usdNano:number)=>Math.ceil(usdNano*(10000+CARD.fxBasisPoints)/(1000*CARD.usdPer10000Aud));
// A full grounded Qwen turn: a routing call, one query embedding, one answer
// and one independent review. Deliberately above the measured A$0.0013 mean
// per attempt in guide-v2/README.md, which includes cheaper fallbacks.
export const TYPICAL_TURN={route:{input:1500,output:60},embedding:60,input:6000,output:450,review:{input:5000,output:60}};
export function turnMicros(t=TYPICAL_TURN){
  const rate=guideRate(QWEN)!;
  return micros((t.input+t.route.input+t.review.input)*rate.input+(t.output+t.route.output+t.review.output)*rate.output+t.embedding*CARD.embedding);
}
// Transcribe streaming bills whole seconds with no minimum (CARD.minimumSeconds).
// One hour is modelled as 240 settled 15-second entries; Live's 5-6 second
// windows round each entry up to a whole micro-AUD, a difference under A$0.001 an hour.
export const liveHourMicros=()=>3600/MAX_SEC*micros(MAX_SEC*CARD.second);
export function variable({sundays,questions}:{sundays:number;questions:number}){
  const live=sundays*liveHourMicros(),guide=questions*turnMicros();
  return {live,guide,total:live+guide,cap:CAP,withinCap:live+guide<=CAP};
}

// Fixed hosting in US dollars per month, Sydney list prices (price list
// versions in README). Usage is for a five-person family preview: about 1,500
// API requests each, Guide turns of 6 s and other requests of 150 ms at 512 MB.
export const HOSTING_RATES={
  lambdaRequest:0.0000002,           // AWSLambda 92KS5FMQEEJ39ACN, ARM requests
  lambdaGbSecond:0.0000133334,       // AWSLambda KDEJ26SV7QK2N7DW, ARM tier 1
  httpRequest:0.00000129,            // AmazonApiGateway GHZQQPU8NMGFKBQZ
  secret:0.40, secretCall:0.000005,  // AWSSecretsManager 9V3KJ6GA4S2MWX7F, 79UWV932AH7VMY2Z
  logIngestGb:0.67,                  // AmazonCloudWatch VSJ57WXDQXM2VKQK
  s3GbMonth:0.025, s3Get:0.00000044  // AmazonS3 5QVJMK36NJC9G6DC, ZE67FX933AEQ43H2
};
export function hosting({people=5,requests=1500,turns=60,secretCalls=9000,logGb=0.05,storageGb=0.05}={}){
  const r=HOSTING_RATES,total=people*requests,guide=people*turns;
  const gbSeconds=(guide*6+(total-guide)*0.15)*0.5;
  const aws={
    lambda:total*r.lambdaRequest+gbSeconds*r.lambdaGbSecond,
    api:total*r.httpRequest,
    secrets:r.secret+secretCalls*r.secretCall,
    logs:logGb*r.logIngestGb,
    storage:storageGb*r.s3GbMonth+total*r.s3Get
  };
  const awsUsd=Object.values(aws).reduce((a,b)=>a+b,0);
  // Railway bills the workspace plan; light Postgres usage fits inside the
  // included credit (Hobby US$5 or Pro US$20 per month, docs.railway.com).
  return {aws,awsUsd,railwayUsd:{hobby:5,pro:20}};
}

if(process.argv[1]?.endsWith('estimate.ts')){
  const aud=(m:number,places=2)=>'A$'+(m/1e6).toFixed(places);
  console.log('Card',CARD.version,'model',CARD.model,'expires',CARD.expires,'| typical Guide turn',aud(turnMicros(),4),'| Live hour',aud(liveHourMicros(),4));
  for(const sundays of [4,5])for(const questions of [60,300]){
    const v=variable({sundays,questions});
    console.log(`${sundays} one-hour Sundays + ${questions} Guide turns: Live ${aud(v.live)} + Guide ${aud(v.guide)} = ${aud(v.total)} of ${aud(v.cap)}`);
  }
  const h=hosting();
  const usdToAud=(u:number)=>'A$'+(u*10000/CARD.usdPer10000Aud).toFixed(2);
  console.log('Fixed AWS hosting, five people: US$'+h.awsUsd.toFixed(2),'('+usdToAud(h.awsUsd)+')',JSON.stringify(Object.fromEntries(Object.entries(h.aws).map(([k,v])=>[k,+v.toFixed(4)]))));
  console.log('Railway workspace plan: US$5 Hobby ('+usdToAud(5)+') or US$20 Pro ('+usdToAud(20)+'), usage included');
}
