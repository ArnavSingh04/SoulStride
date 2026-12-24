import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {readFileSync} from 'node:fs';
import {outline,unitOf} from '../mobile/outline';
import type {Entry} from '../shared/v2';
import type {Locale} from '../shared/v1';

// The built seed (npm run pack:build) is the catalogue a fresh install sees.
const seed=JSON.parse(readFileSync('dist/v2/seed.json','utf8')) as {manifest:{catalog:Entry[]}};
function synthetic(prefix:string,strand:string,chapter:(i:number,lang:Locale)=>string,n:number,start:number):Entry[]{
  const base=seed.manifest.catalog[0];
  return Array.from({length:n},(_,i)=>({...base,id:prefix+'.'+(i+1),strand,order:start+i,prerequisites:[],
    chapter:{en:chapter(i,'en'),hi:chapter(i,'hi'),pa:chapter(i,'pa')}}));
}
test('Learn outline covers every lesson once, in course order, without a wall of units',()=>{
  const catalog=seed.manifest.catalog;
  for(const lang of ['en','hi','pa'] as const){
    const tree=outline(catalog,lang);
    const rows=tree.flatMap(c=>c.sections.flatMap(s=>s.rows));
    a.deepEqual([...rows].sort((x,y)=>x-y),catalog.map((_,i)=>i));
    a.deepEqual(tree.map(c=>c.strand).slice(0,4),['japji','sodar','sopurakh','sohila']);
    for(const c of tree){
      a.deepEqual(c.sections.flatMap(s=>s.rows),c.rows);
      for(const s of c.sections)a.ok(s.rows.length<=13,c.strand+' '+s.title+' has '+s.rows.length);
    }
    // The familiar first story keeps its place inside Japji Sahib.
    const japji=tree[0].rows.map(i=>catalog[i].id);
    a.ok(japji.indexOf('japji.28')>japji.indexOf('japji.27'));
  }
  const siree=outline(catalog,'en').find(c=>c.strand==='siree')!;
  a.ok(siree.sections.length>=Math.ceil(siree.rows.length/13)&&siree.sections.length<=Math.ceil(siree.rows.length/6));
  a.ok(siree.sections.every(s=>s.title&&!s.title.includes('undefined')));
  // Two lessons on one Shabad stay in the same range.
  const ranges=siree.sections.map(s=>s.rows.map(i=>unitOf(catalog[i],'en').from));
  for(let k=1;k<ranges.length;k++)a.notEqual(ranges[k][0],ranges[k-1].at(-1));
});

test('Learn outline accepts unknown future strands, deeper chapters and explicit sections',()=>{
  const maajh=synthetic('maajh','maajh',(i,l)=>({en:'Raag Maajh',hi:'राग माझ',pa:'ਰਾਗ ਮਾਝ'})[l]+' · '+({en:'Ashtpadi',hi:'अष्टपदी',pa:'ਅਸ਼ਟਪਦੀ'})[l]+' '+(i+1),37,9000);
  const pahre=synthetic('pahre','siree-pahre',(i,l)=>({en:'Siree Raag',hi:'सिरी राग',pa:'ਸਿਰੀ ਰਾਗ'})[l]+' · Pahre · Pahra '+(i%4+1),8,8000);
  const vaar=synthetic('vaar','siree-vaar',(i,l)=>({en:'Siree Raag',hi:'सिरी राग',pa:'ਸਿਰੀ ਰਾਗ'})[l]+' · Vaar · Pauri '+(i+1),5,8500)
    .map((e,i)=>i<2?{...e,section:{en:'Opening saloks',hi:'आरंभिक सलोक',pa:'ਆਰੰਭਿਕ ਸਲੋਕ'}}:e) as Entry[];
  const odd={...seed.manifest.catalog[0],id:'odd.1',strand:'',order:99999,chapter:{en:'Untitled',hi:'',pa:''}} as Entry;
  const tree=outline([...seed.manifest.catalog,...maajh,...pahre,...vaar,odd],'en');
  const m=tree.find(c=>c.strand==='maajh')!;
  a.equal(m.title,'Raag Maajh');
  a.deepEqual(m.sections.map(s=>s.title),['Ashtpadi 1–10','Ashtpadi 11–20','Ashtpadi 21–30','Ashtpadi 31–37']);
  const p=tree.find(c=>c.strand==='siree-pahre')!;
  a.ok(p.sections.every(s=>s.title.startsWith('Pahre')));
  const v=tree.find(c=>c.strand==='siree-vaar')!;
  a.equal(v.sections[0].title,'Opening saloks · Pauri 1–2');
  a.equal(tree.at(-1)!.title,'Untitled');
  a.equal(outline(maajh,'pa')[0].sections[0].title,'ਅਸ਼ਟਪਦੀ 1–10');
});

test('Learn outline groups the Ang 100 Siree Raag and Raag Maajh labels that name an author',()=>{
  // As produced by curriculum/ang100/sections.ts: one divider, the unit, then the author.
  const author=['Guru Nanak Dev Ji','Guru Amar Das Ji','Guru Ram Das Ji','Guru Arjan Dev Ji'];
  const units:string[]=[
    ...Array.from({length:23},(_,i)=>'Shabad '+(i+1)+', '+author[Math.floor(i/6)]),
    ...Array.from({length:12},(_,i)=>'Ashtapadi '+(i+1)+', '+author[i%2]),
    'Pahare 1, Guru Nanak Dev Ji','Pahare 2, Guru Nanak Dev Ji',
    'Chhant 1, Guru Arjan Dev Ji','Chhant 2, stanza 1, Guru Arjan Dev Ji','Chhant 2, stanza 2, Guru Arjan Dev Ji','Chhant 2, dakhna 1, Guru Arjan Dev Ji',
    'Vanjara, Guru Ram Das Ji',
    ...Array.from({length:14},(_,i)=>'Vaar pauri '+(Math.floor(i/2)+1)+(i%2?'':', salok '+1)+', Guru Ram Das Ji'),
    'Bhagat bani 1, Bhagat Kabir Ji','Bhagat bani 2, Bhagat Trilochan Ji'
  ];
  const siree=synthetic('siree.x','siree',(i,l)=>({en:'Siree Raag',hi:'सिरी राग',pa:'ਸਿਰੀ ਰਾਗ'})[l]+' · '+units[i],units.length,5000);
  const maajh=synthetic('maajh.x','maajh',(i,l)=>({en:'Raag Maajh',hi:'राग माझ',pa:'ਰਾਗ ਮਾਝ'})[l]+' · Shabad '+(i+1)+', Guru Ram Das Ji',7,6000);
  const tree=outline([...siree,...maajh],'en');
  const titles=tree[0].sections.map(s=>s.title);
  // Even ranges, a single Vanjara shown as its lesson, and a Vaar never split mid-pauri.
  a.deepEqual(titles,['Shabad 1–8','Shabad 9–16','Shabad 17–23','Ashtapadi 1–12','Pahare 1–2','Chhant 1–2','Vanjara, Guru Ram Das Ji','Vaar pauri 1–4','Vaar pauri 5–7','Bhagat bani 1–2']);
  a.equal(tree[0].sections.find(s=>s.title==='Chhant 1–2')!.rows.length,4);
  a.deepEqual(tree[1].sections.map(s=>s.title),['Shabad 1–7']);
  // The lesson row keeps the author for the reader.
  a.equal(unitOf(siree[23],'en').unit,'Ashtapadi 1, Guru Nanak Dev Ji');
  a.equal(unitOf(siree[23],'en').name,'Ashtapadi');
});
