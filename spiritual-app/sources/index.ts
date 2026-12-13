import {pilotLines} from '../shared/pilot';
import type {Corpus, Edition, Line, Passage} from '../shared/v1';
import rows from './pilot.json';

// Only the original, historical text is projected out of the existing prayer file.
// The digest covers UTF-8 JSON.stringify(rows), independent of Git line endings.
const edition: Edition = {
  id:'ss-japji-1', name:'SoulStride · Japji Sahib · SGGS 1, 6–7',
  source:'data/prayers.json · japji sahib.html · Gurmukhi · SriGranth.org Ang 1, 6, 7',
  sha256:'1e80d783464c65e74076342aafcab084bbabb69dd41052d4ccd8a208ba54c5a1',
  rights:{comparison:'allowed', editorial:'allowed', bundle:'allowed', offline:'allowed', publicRepo:'allowed', paid:'unknown'},
  review:'verified'
};
const lines = (rows as [number,number,string][]).map(([order,ang,original]):Line => {
  const pilot = pilotLines.find(x=>x.order===order);
  return pilot ?? {
    id:'jp.'+String(order).padStart(3,'0'), edition:edition.id, composition:'japji', order, ang,
    author:'Guru Nanak Dev Ji', original, review:'verified'
  };
});
const ids = (first:number,last:number) => lines.filter(l=>l.order>=first && l.order<=last).map(l=>l.id);
const passages:Passage[] = [
  {id:'japji.opening', lineIds:ids(1,4), title:{en:'Japji Sahib · Opening',hi:'जपुजी साहिब · आरंभ',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਆਰੰਭ'}},
  {id:'japji.28', lineIds:ids(290,294), title:{en:'Japji Sahib · Pauri 28',hi:'जपुजी साहिब · पौड़ी २८',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਪਉੜੀ ੨੮'}},
  {id:'japji.29', lineIds:ids(295,299), title:{en:'Japji Sahib · Pauri 29',hi:'जपुजी साहिब · पौड़ी २९',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਪਉੜੀ ੨੯'}}
];

// A passage is not a complete paath. Do not present this slice as one.
export const corpus: Corpus = {editions:[edition], lines, passages, prayers:[]};
