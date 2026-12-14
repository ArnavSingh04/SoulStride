import {strict as a} from 'node:assert';
import {test} from 'node:test';
import {authorName} from '../sources/titles';
import family from '../sources/data/family.json';

test('reader and Guide localise every known source author without guessing a missing name',()=>{
  for(const name of Object.values(family.authors)){
    if(!name)continue;
    const source=name+' Ji';
    a.equal(authorName(source,'en'),source);
    a.match(authorName(source,'hi'),/^[\u0900-\u097F ]+$/u,source);
    a.match(authorName(source,'pa'),/^[\u0A00-\u0A7F ]+$/u,source);
  }
  for(const lang of ['en','hi','pa'] as const){
    a.equal(authorName('',lang),'');
    a.equal(authorName('Unverified',lang),'Unverified');
  }
});
