import type {Locale,Objective} from '../shared/v1';
import {variantFor} from '../shared/v1';
import {profile,type State} from './model';
import {courseSections,sectionByPassage,sourceSections} from '../sources';
import {sectionTitle} from '../sources/titles';

// Trusted passages may be preinstalled ahead of an edition. Only show a
// section in Learn when at least one objective appears in the active pack.
export function courseGroups(list:Objective[],lang:Locale){
  return courseSections.map((id,index)=>({
    first:40+index,
    title:sectionTitle(id,String(sourceSections[id][0]))[lang],
    items:list.filter(o=>sectionByPassage.get(o.passageId)===id)
  })).filter(g=>g.items.length);
}

export function requiredTitles(list:Objective[],lesson:Objective,s:State){
  const current=profile(s);
  return lesson.prerequisites.filter(id=>!s.done[id])
    .map(id=>variantFor(list.find(o=>o.id===id)!,current)!.title);
}
