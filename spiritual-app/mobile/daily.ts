import {prayerLines} from '../sources';
import {authorName} from '../sources/titles';
import {dailySelections} from './daily-selections';
import {allowedProse,resolveLayers,type ReadingLayer} from './layers';
import type {State} from './model';
import {angLabel,occurrence,sequence} from './reading';

const anchor=Date.UTC(2026,11,14);
export function dailySelection(now:Date){
  // Use the phone's calendar fields. UTC arithmetic on these labels gives
  // each local date one slot, even across a 23- or 25-hour day.
  const day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
  const offset=(day-anchor)/86400000;
  const n=dailySelections.length;
  return dailySelections[((offset%n)+n)%n];
}

export function dailyTarget(lineId:string){
  const entry=dailySelections.find(v=>v.ids[0]===lineId);
  if(!entry)return;
  // Use the complete offline prayer, even for a line shared with Rehras.
  // This path never depends on a downloaded SGGS block or search preview.
  const list=sequence(entry.prayer)?.lineIds;
  if(!list)return;
  const start=list.indexOf(lineId);
  if(start<0||entry.ids.some((id,i)=>list[start+i]!==id))return;
  return occurrence(entry.prayer,start);
}

export function dailyReading(now:Date,s:State){
  const entry=dailySelection(now);
  if(!entry)return;
  const id=entry.ids[0],first=prayerLines.get(id);
  if(!first?.ang||!first.author||!dailyTarget(id))return;
  const locale=s.locale??'en';
  // An older profile can retain Punjabi notes after switching interface
  // language and hiding Gurmukhi. Apply the same prose guard as Guide.
  const language=allowedProse(entry.meaning[s.language],s)?s.language:locale;
  const settings=language===s.language?s:{...s,language};
  const rows:ReadingLayer[][]=[];
  for(const lineId of entry.ids){
    const line=prayerLines.get(lineId);
    if(!line||line.author!==first.author||line.ang!==first.ang||line.groupId!==first.groupId)return;
    rows.push(resolveLayers(line,settings));
  }
  // A two-line thought stays together in every visible layer. The compact
  // view uses the reader's first selected layer and offers the rest on tap.
  const layers:ReadingLayer[]=[];
  for(const layer of rows[0]){
    if(layer.kind==='fallback')continue;
    const parts=rows.map(row=>row.find(v=>v.kind===layer.kind)?.text);
    if(parts.every(Boolean))layers.push({...layer,text:parts.join(layer.kind==='meaning'?' ':'\n')});
  }
  if(!layers.length&&rows[0][0]?.kind==='fallback')layers.push(rows[0][0]);
  const [lead,...others]=layers;
  if(!lead)return;
  return {
    id,lead,extra:others.filter(item=>item.kind!=='meaning'),
    fallback:lead.kind==='fallback'?undefined:rows[0].find(item=>item.kind==='fallback')?.text,
    // In notes-only mode the selected Reader note is already a complete
    // plain-language reading. A second paraphrase would repeat it.
    meaning:lead.kind==='meaning'?undefined:entry.meaning[language],
    reflection:entry.reflection[language],
    credit:authorName(first.author,locale)+' · '+angLabel(first.ang,locale)
  };
}
