import {gurmukhiKey} from './phonetic';

// Compact Follow Live corpus. One row per canonical SGGS occurrence in source
// order, so neighbours and cross-Ang adjacency are index ±1. It holds IDs,
// Ang, shabad group and Raag section boundaries and a matching key. It holds
// no display text: the Reader renders every line from its verified layers.
export type LiveAsset={
  schema:1;
  edition:'ss-sggs-1';
  count:number;
  // First index of each Ang (1..1430), then count.
  angStart:number[];
  // Four-character source codes for sg.<ang>.<code>; Japji rows use jp.NNN.
  japji:number;
  codes:string;
  // Run-length boundaries: [firstIndex, code] in order.
  groups:[number,string][];
  sections:[number,string][];
  keys:string;
};

export type SourceRow={id:string;group:string;section:string;order:number;ang:number;original:string};

export function encodeCorpus(rows:SourceRow[]):LiveAsset{
  const sorted=[...rows].sort((a,b)=>a.order-b.order);
  const angStart:number[]=[];
  let japji=0,codes='';
  const groups:[number,string][]=[],sections:[number,string][]=[];
  sorted.forEach((row,i)=>{
    if(row.order!==i+1)throw Error('Source order has a gap at '+row.id);
    while(angStart.length<row.ang)angStart.push(i);
    if(row.ang!==angStart.length)throw Error('Ang order broken at '+row.id);
    const jp=/^jp\.(\d{3})$/.exec(row.id);
    if(jp){
      if(Number(jp[1])!==i+1||codes)throw Error('Japji rows must lead the edition');
      japji++;
    }else{
      const sg=/^sg\.(\d{1,4})\.([A-Z0-9]{4})$/.exec(row.id);
      if(!sg||Number(sg[1])!==row.ang)throw Error('Unexpected occurrence ID '+row.id);
      codes+=sg[2];
    }
    if(!i||sorted[i-1].group!==row.group)groups.push([i,row.group]);
    if(!i||sorted[i-1].section!==row.section)sections.push([i,row.section]);
  });
  angStart.push(sorted.length);
  return {schema:1,edition:'ss-sggs-1',count:sorted.length,angStart,japji,codes,groups,sections,
    keys:sorted.map(r=>gurmukhiKey(r.original)).join('\n')};
}

export class LiveCorpus{
  readonly count:number;
  readonly keys:string[];
  readonly group:Uint16Array;
  readonly section:Uint8Array;
  readonly groupStart:Uint32Array;
  readonly groupCodes:string[];
  readonly sectionCodes:string[];
  private readonly angOfIndex:Uint16Array;
  private readonly byId=new Map<string,number>();
  constructor(readonly asset:LiveAsset){
    const {count,angStart,japji,codes,groups,sections}=asset;
    if(asset.schema!==1||angStart.length!==1431||angStart[1430]!==count||codes.length!==4*(count-japji))
      throw Error('Unsupported Live corpus');
    this.count=count;
    this.keys=asset.keys.split('\n');
    if(this.keys.length!==count)throw Error('Live corpus keys');
    this.angOfIndex=new Uint16Array(count);
    for(let a=1;a<=1430;a++){
      if(angStart[a]<=angStart[a-1])throw Error('Empty Ang '+a);
      this.angOfIndex.fill(a,angStart[a-1],angStart[a]);
    }
    this.group=new Uint16Array(count);
    this.groupStart=new Uint32Array(groups.length+1);
    this.groupCodes=groups.map(g=>g[1]);
    groups.forEach(([first],g)=>{
      const end=g+1<groups.length?groups[g+1][0]:count;
      this.groupStart[g]=first;
      this.group.fill(g,first,end);
    });
    this.groupStart[groups.length]=count;
    this.section=new Uint8Array(count);
    this.sectionCodes=sections.map(s=>s[1]);
    sections.forEach(([first],s)=>this.section.fill(s,first,s+1<sections.length?sections[s+1][0]:count));
  }
  ang(i:number){return this.angOfIndex[i]}
  id(i:number){
    const {japji,codes}=this.asset;
    if(i<0||i>=this.count)return undefined;
    if(i<japji)return 'jp.'+String(i+1).padStart(3,'0');
    const k=4*(i-japji);
    return 'sg.'+this.angOfIndex[i]+'.'+codes.slice(k,k+4);
  }
  indexOf(id:string){
    if(!this.byId.size)for(let i=0;i<this.count;i++)this.byId.set(this.id(i)!,i);
    return this.byId.get(id)??-1;
  }
  sameGroup(a:number,b:number){return this.group[a]===this.group[b]}
  groupRange(i:number):[number,number]{
    const g=this.group[i];
    return [this.groupStart[g],this.groupStart[g+1]];
  }
}

// Rows from the Reader's compact page blocks (authoring and tests).
export function rowsFromPages(pageText:(ang:number)=>string):SourceRow[]{
  const rows:SourceRow[]=[];
  for(let a=1;a<=1430;a++){
    for(const row of pageText(a).split('\n')){
      if(!row.trim())continue;
      const f=row.split('\t');
      rows.push({id:f[0],group:f[2],section:f[3],order:Number(f[5]),ang:Number(f[6]),original:f[8]});
    }
  }
  return rows;
}
