import type {LiveCorpus} from './corpus';
import {queryKey,shingle} from './phonetic';

// Candidate retrieval over every canonical SGGS occurrence, then local
// sequence alignment. Exact identity matters here: semantic similarity would
// happily confuse two different lines about the same idea.
export type Candidate={
  /** Occurrence index where the heard text ends: the line being recited now. */
  line:number;
  /** Occurrence index where the aligned text starts. */
  start:number;
  /** Alignment score over the whole query, 0–1. */
  score:number;
  /** Alignment score over the aligned part of the query only, 0–1. */
  local:number;
  /** Sum of inverse document frequency of query shingles found in the aligned lines. */
  info:number;
  /** Number of query skeleton characters. */
  length:number;
};

const letters='bcdgjklmnprstvy';
const code=new Int8Array(128).fill(-1);
for(let i=0;i<letters.length;i++)code[letters.charCodeAt(i)]=i+1;
// Consonant 4-gram codes of a skeleton in one pass (same result as
// shingles(consonantKey(key))): vowels and h are skipped, repeats collapse.
function eachGram(key:string,visit:(gram:number)=>void){
  let v=0,have=0,prev=-1;
  for(let i=0;i<key.length;i++){
    const ch=key.charCodeAt(i);
    const c=ch<128?code[ch]:-1;
    if(c<0||c===prev)continue;
    prev=c;
    v=((v<<4)|c)&0xffff;
    if(++have>=shingle)visit(v);
  }
}
function gramCodes(key:string):number[]{
  const out:number[]=[];
  eachGram(key,g=>out.push(g));
  return out;
}
const vowel=(c:number)=>c===97||c===101||c===105||c===111||c===117;

export type MatcherOptions={maxShare?:number;anchors?:number;context?:number};
export class Matcher{
  private readonly offsets:Uint32Array;
  private readonly postings:Uint16Array;
  private readonly acc:Float32Array;
  readonly bytes:number;
  private readonly maxDf:number;
  private readonly anchors:number;
  private readonly context:number;
  constructor(readonly corpus:LiveCorpus,options:MatcherOptions={}){
    const n=corpus.count;
    if(n>65536)throw Error('Index assumes at most 65,536 occurrences');
    this.maxDf=Math.max(8,Math.floor(n*(options.maxShare??0.03)));
    this.anchors=options.anchors??16;
    this.context=options.context??2;
    // Two passes over the keys with a per-gram stamp instead of per-line sets:
    // count each gram once per line, then fill the postings.
    const counts=new Uint32Array(65537);
    const stamp=new Int32Array(65536).fill(-1);
    for(let i=0;i<n;i++)eachGram(corpus.keys[i],g=>{if(stamp[g]!==i){stamp[g]=i;counts[g+1]++}});
    for(let g=1;g<=65536;g++)counts[g]+=counts[g-1];
    this.offsets=counts;
    this.postings=new Uint16Array(counts[65536]);
    const fill=counts.slice(0,65536);
    stamp.fill(-1);
    for(let i=0;i<n;i++)eachGram(corpus.keys[i],g=>{if(stamp[g]!==i){stamp[g]=i;this.postings[fill[g]++]=i}});
    this.acc=new Float32Array(n);
    this.bytes=this.offsets.byteLength+this.postings.byteLength+this.acc.byteLength;
  }
  df(gram:number){return this.offsets[gram+1]-this.offsets[gram]}

  /** Ranked candidates for recognised speech (any script). Empty when nothing informative was heard. */
  search(heard:string,limit=8):Candidate[]{
    return this.searchKey(queryKey(heard),limit);
  }
  searchKey(key:string,limit=8):Candidate[]{
    const n=this.corpus.count;
    const grams=[...new Set(gramCodes(key))];
    const acc=this.acc;
    const touched:number[]=[];
    for(const g of grams){
      const df=this.df(g);
      if(!df||df>this.maxDf)continue;
      const w=Math.log(n/df);
      for(let p=this.offsets[g];p<this.offsets[g+1];p++){
        const line=this.postings[p];
        if(acc[line]===0)touched.push(line);
        acc[line]+=w;
      }
    }
    if(!touched.length)return [];
    // A heard phrase may straddle two lines: score each anchor with its best neighbour.
    const ranked=touched.map(i=>[i,acc[i]+0.8*Math.max(i>0?acc[i-1]:0,i+1<n?acc[i+1]:0)] as [number,number])
      .sort((a,b)=>b[1]-a[1]).slice(0,this.anchors);
    // Anchors far weaker than the best cannot win the alignment; skip them.
    const floor=ranked.length?ranked[0][1]*0.3:0;
    while(ranked.length>4&&ranked[ranked.length-1][1]<floor)ranked.pop();
    const out=new Map<number,Candidate>();
    for(const [anchor] of ranked){
      const c=this.align(key,anchor);
      if(!c)continue;
      let info=0;
      for(let l=c.start;l<=c.line;l++)info+=acc[l];
      c.info=info;
      const prior=out.get(c.line);
      if(!prior||prior.score<c.score)out.set(c.line,c);
    }
    for(const i of touched)acc[i]=0;
    return [...out.values()].sort((a,b)=>b.score-a.score||a.line-b.line).slice(0,limit);
  }

  // Smith–Waterman local alignment of the heard key against a few lines of
  // context around an anchor. A traceback attributes matched letters to lines,
  // so a phrase that only grazes the start of the next line still ends on the
  // line actually being recited.
  private H=new Float32Array(0);
  private D=new Uint8Array(0);
  private align(query:string,anchor:number):Candidate|undefined{
    const {keys,count}=this.corpus;
    const lo=Math.max(0,anchor-this.context),hi=Math.min(count-1,anchor+this.context);
    let text='';
    const owner:number[]=[];
    for(let l=lo;l<=hi;l++){
      text+=keys[l];
      for(let k=0;k<keys[l].length;k++)owner.push(l);
    }
    const m=query.length,n=text.length,w=m+1;
    if(!m||!n)return;
    if(this.H.length<(n+1)*w){this.H=new Float32Array((n+1)*w*2);this.D=new Uint8Array((n+1)*w*2)}
    const H=this.H,D=this.D;
    H.fill(0,0,w);D.fill(0,0,w);
    let possible=0;
    for(let j=0;j<m;j++)possible+=vowel(query.charCodeAt(j))?1:2;
    let best=0,bi=-1,bj=-1;
    for(let i=1;i<=n;i++){
      const a=text.charCodeAt(i-1),av=vowel(a),row=i*w,up=row-w;
      H[row]=0;D[row]=0;
      for(let j=1;j<=m;j++){
        const b=query.charCodeAt(j-1),bv=vowel(b);
        const diag=H[up+j-1]+(a===b?(bv?1:2):(av||bv?-0.5:-1));
        const skipText=H[up+j]-(av?0.75:1.25);
        const skipHeard=H[row+j-1]-(bv?0.75:1.25);
        let h=diag,d=1;
        if(skipText>h){h=skipText;d=2}
        if(skipHeard>h){h=skipHeard;d=3}
        if(h<=0){h=0;d=0}
        H[row+j]=h;D[row+j]=d;
        if(h>best){best=h;bi=i;bj=j}
      }
    }
    if(bi<0)return;
    const matched=new Map<number,number>();
    let i=bi,j=bj,qStart=bj,reach=-1;
    while(i>0&&j>0&&D[i*w+j]!==0){
      const d=D[i*w+j];
      if(d===1){
        const a=text.charCodeAt(i-1);
        if(a===query.charCodeAt(j-1)){
          matched.set(owner[i-1],(matched.get(owner[i-1])??0)+(vowel(a)?1:2));
          reach=Math.max(reach,i-1);
        }
        qStart=j-1;i--;j--;
      }else if(d===2)i--;
      else{qStart=j-1;j--}
    }
    let first=-1,last=-1;
    for(let l=lo;l<=hi;l++){
      let total=0;
      for(let k=0;k<keys[l].length;k++)total+=vowel(keys[l].charCodeAt(k))?1:2;
      if((matched.get(l)??0)>=Math.max(4,0.35*total)){if(first<0)first=l;last=l}
    }
    if(last<0){first=owner[Math.max(0,i-1)];last=owner[bi-1]}
    // A completed line followed by more speech: the reciter is on the next line
    // of the same shabad. The end of a shabad does not imply the next one.
    let lineEnd=0;
    for(let l=lo;l<=last;l++)lineEnd+=keys[l].length;
    const beyond=reach>=lineEnd-2&&reach<lineEnd&&m-bj>=3&&last+1<count&&this.corpus.group[last+1]===this.corpus.group[last];
    if(beyond)last++;
    let aligned=0;
    for(let k=qStart;k<bj;k++)aligned+=vowel(query.charCodeAt(k))?1:2;
    return {line:last,start:first,score:best/possible,local:aligned?best/aligned:0,info:0,length:m};
  }
}
