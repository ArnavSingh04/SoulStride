import type {Exercise, Locale, Variant} from '../../shared/v1';
import {corpus} from '../../sources';

// The archive embeds exact source fragments in the middle of prose. Resolve
// *only those quotations*, at authoring time. This code never sees user text or
// touches the source lines. Unknown fragments are hard errors. We replace whole
// ambiguous activities with meaning tasks in the new edition.
type Pair=[roman:string,devanagari:string];
const labels=new Map<string,Pair>([
  ['ੴ',['Ik Oankaar','इक ओंकार']],
  ['ਵੈਰ',['vair','वैर']],['ਮ',['m','म']],['ਵੀ',['vee','भी']],['ਅਨ',['an','अन']],
  ['ਮੰਨਿ',['mann','मंनि']],['ਮਨਿ',['man','मनि']],
  ['੯',['9','९']],['੩',['3','३']],['੬',['6','६']],['੫',['5','५']],['੪',['4','४']],['੨',['2','२']],['੧',['1','१']]
]);
const lines=corpus.lines.filter(l=>l.ang&&l.order<=469).sort((a,b)=>a.order-b.order);
for(const line of lines){
  if(!line.roman||!line.devanagari)throw Error('Source cue layer missing '+line.id);
  const original=line.original.split(/\s+/u);
  const devanagari=line.devanagari.replace(/इक ओंकार/gu,'इक_ओंकार').split(/\s+/u);
  const roman=line.roman.replace(/^ik oankaar\b/i,'Ik_Oankaar').split(/\s+/u);
  // The five hand-checked Japji Roman cues use a full stop in place of
  // double danda. The title has a leading and trailing double danda too.
  if(line.id==='jp.002')roman.unshift('|');
  if(roman.at(-1)?.endsWith('.'))roman.push('|');
  if(original.length!==devanagari.length||original.length!==roman.length)throw Error('Unaligned term '+line.id);
  original.forEach((term,j)=>{
    if(!labels.has(term))labels.set(term,[roman[j].replace(/[.,]$/,''),devanagari[j]]);
  });
}

export function cue(raw:string,locale:Locale){
  if(locale==='pa')return raw;
  return raw.replace(/[\u0a00-\u0a7f]+/gu,word=>{
    const pair=labels.get(word);
    if(!pair)throw Error('Unmapped course cue '+word);
    return pair[locale==='en'?0:1];
  });
}
export function readable(id:string,archive:Variant):Variant {
  const {locale}=archive;
  const read=(s:string)=>cue(s,locale);
  const question=(q:Exercise):Exercise=>({
    ...q,kind:q.kind==='words'?'reading':q.kind,prompt:read(q.prompt),
    options:q.options.map(o=>({...o,text:read(o.text),feedback:read(o.feedback),conceptId:id+'.'+q.id+'.'+o.id}))
  });
  const v:Variant={
    ...archive,title:read(archive.title),scene:read(archive.scene),explanation:read(archive.explanation),
    goal:read(archive.goal),misconception:read(archive.misconception),reflection:read(archive.reflection),
    exercises:archive.exercises.map(question),recall:question(archive.recall)
  };
  // "mann" and "man" are not a useful contrast on a Roman-only display.
  // The entire visual puzzle is changed, including its later feedback.
  if(id==='japji.12'&&archive.stage==='young'&&locale!=='pa'){
    const en=locale==='en';
    v.scene=en?'You and a study partner each write one note beside the last line. You write “take to heart”. Your friend writes “in the mind”. Can both notes fit?':
      'आख़िरी पंक्ति के पास आपने लिखा “मन से मानना”। साथ पढ़ने वाले दोस्त ने लिखा “मन के भीतर”। क्या दोनों बातें साथ पढ़ सकते हैं?';
    v.explanation=en?'Guru Nanak Dev Ji moves from the limits of a writer’s account to a way of knowing. Taking Naam, the Name of the One, to heart describes the act. Within the mind is where the knowing happens.':
      'गुरु नानक देव जी लेखक की सीमा से आगे जानने की बात करते हैं। करतार के नाम को मन से मानना एक काम है। वह समझ कहाँ आती है? अपने मन में।';
    const yes=v.recall.options.find(o=>o.id===v.recall.correctId)!;
    yes.feedback=en?'This connects taking Naam to heart with knowing it inwardly. Your friend has nothing to prove.':
      'इसमें नाम को मन से मानना और मन के भीतर जानना जुड़ते हैं। दोस्त को कुछ साबित नहीं करना।';
  }
  return v;
}
