import type {Plan} from './intent';
import {concept,keywords,overlap,personalLoss} from './terms';

// An additional route to short, verified readings in the existing edition.
// These are ideas to consider, not assertions about a user's situation.
// Never pass these hints, the rankings or these IDs to the answer model.
const topics=[
  ['jp.023','perceived nearness presence absence distance distant far दूर पास निकट दूरी अनुभव महसूस ਦੂਰ ਨੇੜੇ ਹਾਜ਼ਰ ਹਜ਼ੂਰੀ ਦੂਰੀ ਮਹਿਸੂਸ door nere duur'],
  ['sg.12.Y2GA','purpose opportunity behind wasting wasted chance अवसर मौका मकसद पीछे व्यर्थ ਮਕਸਦ ਮੌਕਾ ਪਿੱਛੇ ਵਿਅਰਥ ਅਜਾਈਂ mauka maksad'],
  ['sg.268.FEQR','disappointment resentment forgotten gratitude grateful thankless appreciate निराशा शिकायत कद्र कृतज्ञता ਨਿਰਾਸ਼ਾ ਸ਼ਿਕਾਇਤ ਕਦਰ ਸ਼ੁਕਰ ਨਾਸ਼ੁਕਰਾ shukar'],
  ['sg.473.04GR','impatient impatience harsh sharp snapped raised yelling temper frustrated चिढ़ झुँझला गुस्से कड़वा रूखा चिल्लाया ਖਿਝ ਖਿੱਝ ਕੌੜਾ ਫਿੱਕਾ ਰੁੱਖਾ ਝਿੜਕ tez kaura'],
  ['sg.522.4CBS','effort prepare preparation practice study revision attempt hardwork मेहनत तैयारी पढ़ाई प्रयास ਤਿਆਰੀ ਉੱਦਮ ਮਿਹਨਤ ਪੜ੍ਹਾਈ mehnat parhai tayyari'],
  ['sg.1384.0UJD','tenderness sensitivity kindness gentleness wound feelings softness hurt नरमी कोमल ठेस नर्मी ਨਰਮੀ ਕੋਮਲ ਠੇਸ ਦੁਖਾਇਆ ਦੁਖਾਉਣਾ narmi thes']
] as const;
const ideas=topics.map(([id,hints])=>({id,terms:[...new Set(keywords(hints).map(concept))]}));

// Everyday requests often lack a shared noun with the underlying teaching.
// Diversify weak results with truthful living, care for another's dignity,
// listening and the limits of control. The model compares them in context
// with actual lexical/vector hits and can also decline every candidate.
const commitments=new Set(keywords('promise promised promises promising commitment commitments pledged वादा वादे वचन वचनों ਵਾਅਦਾ ਵਾਅਦੇ ਬਚਨ ਕਰਾਰ vaada wada').map(concept));
const alternatives=['sg.62.83GC','sg.1384.0UJD','jp.073','jp.015'] as const;
export function principles(plan:Plan){
  const scores=new Map<string,number>();
  if(plan.exact||!plan.keys.length)return scores;
  const keys=[...new Set(plan.keys.map(concept))];
  for(const idea of ideas){
    const hits=overlap(idea.terms,keys);
    if(hits)scores.set(idea.id,.46+Math.min(hits,3)*.115);
  }
  if(plan.lived){
    for(const [i,id] of alternatives.entries()){
      if(!scores.has(id))scores.set(id,.42-i*.02);
    }
    // A commitment gives us stronger evidence about the dilemma than
    // a relative's identity. Preserve explicit passage and grief requests.
    if(keys.some(key=>commitments.has(key))&&!personalLoss(plan.question)){
      scores.set('sg.62.83GC',1.16);
      scores.set('sg.1384.0UJD',.78);
      return scores;
    }
    // An inference about another person's motives is an occasion to examine
    // our own honesty and willingness to listen. This is a search preference,
    // never a claim that scripture describes the event or the other person.
    if(plan.routing?.care==='inference'){
      scores.set('sg.62.83GC',1.12);
      scores.set('jp.073',.76);
    }
    // In a reported disagreement, compare the words people use with
    // conduct and with the effect of speech. Leave grief retrieval alone.
    if(plan.routing?.care==='reported'&&plan.routing.task==='guidance'&&!personalLoss(plan.question)){
      scores.set('jp.179',1.12);
      scores.set('sg.1384.0UJD',.78);
    }
  }
  return scores;
}
