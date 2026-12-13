// Capture text lives for one inference only. The aligner keeps numeric
// scores and occurrence indices, never an audio buffer or a transcript.
const aliases:Record<string,string>={
  'ਖ':'ਕ','ਖ਼':'ਕ','ਗ਼':'ਗ','ਘ':'ਗ','ਛ':'ਚ','ਝ':'ਜ','ਜ਼':'ਜ','ਠ':'ਟ','ਢ':'ਡ','ਣ':'ਨ','ਥ':'ਤ','ਧ':'ਦ','ਫ':'ਪ',
  'ਭ':'ਬ','ਫ਼':'ਪ','ੜ':'ਰ','ਸ਼':'ਸ','ਸ਼':'ਸ','ਲ਼':'ਲ','ਙ':'ਨ','ਞ':'ਨ','੍':'','਼':'','ੱ':'','ਿ':'','ੁ':'','ਂ':'ਨ','ੰ':'ਨ',
  'ਅ':'','ਆ':'ਾ','ਇ':'ੀ','ਈ':'ੀ','ਉ':'ੂ','ਊ':'ੂ','ਔ':'ੋ','ਓ':'ੋ','ਏ':'ੇ','ਐ':'ੇ','ੈ':'ੇ','ੌ':'ੋ'
};
export function shape(s:string){
  let key='';
  const v=s.normalize('NFC').replace(/ੴ/g,'ਇਕ ਓਅੰਕਾਰ').replace(/ਵਾਹਿ?ਗੁਰੂ|ਵਾਹੇਗੁਰੂ/g,'');
  for(const ch of v){
    if(ch<'ਁ'||ch>'ੵ'||ch>='੦'&&ch<='੯')continue;
    const k=aliases[ch]??ch;
    if(k!==key[key.length-1])key+=k;
  }
  return key;
}
export type Match={index:number;score:number;margin:number;accepted?:number};
const missing=():Match=>({index:-1,score:0,margin:0});
export class Alignment {
  private readonly sequence:string;
  private readonly labels:number[];
  private readonly size:number;
  private last=-1;
  private atMs=-1;
  private previous=-1;
  private stable=0;
  private seen=-1;
  constructor(verses:string[]){
    const tokens=verses.map(shape);
    this.size=tokens.length;
    this.sequence=tokens.join('');
    this.labels=tokens.flatMap((key,i)=>new Array(key.length).fill(i));
  }
  reset(index=-1){
    this.last=index;this.previous=-1;this.stable=0;this.atMs=-1;this.seen=-1;
  }
  match(text:string,endMs:number):Match{
    if(endMs<=this.seen)return missing();
    const after=this.seen;
    this.seen=endMs;
    if(this.atMs>=0&&endMs-this.atMs>6500)this.last=-1;
    const word=shape(text).slice(-54);
    if(word.length<7||new Set(word).size<5){
      this.previous=-1;this.stable=0;
      return missing();
    }
    // Semi-global edit alignment permits entry in the middle of a line.
    // A single numeric row spans the trailing cue. The free start moves
    // along the ordered prayer. Duplicates compete as distinct candidates.
    const n=word.length;
    const row=Uint16Array.from({length:n+1},(_,i)=>i);
    const scores=new Float32Array(this.size);
    const base=this.sequence;
    for(let i=0;i<base.length;i++){
      const ch=base.charCodeAt(i);
      let diagonal=0;
      for(let j=1;j<=n;j++){
        const old=row[j];
        const replace=diagonal+(word.charCodeAt(j-1)===ch?0:1);
        row[j]=Math.min(replace,old+1,row[j-1]+1);
        diagonal=old;
      }
      const label=this.labels[i],score=1-row[n]/n;
      if(score>scores[label])scores[label]=score;
    }
    let best=0,runner=0,index=-1;
    for(let i=0;i<scores.length;i++){
      const near=this.last>=0&&i-this.last>=0&&i-this.last<=2;
      const value=scores[i]+(near?0.105:0);
      if(value>best){runner=best;best=value;index=i}
      else if(value>runner)runner=value;
    }
    if(index<0)return missing();
    const margin=best-runner,score=scores[index];
    const result:Match={index,score,margin};
    const close=this.last>=0&&index>=this.last&&index<=this.last+2;
    const enough=score>=(close?.55:.64)&&margin>=(close?.035:.075);
    if(!enough){this.previous=-1;this.stable=0;return result}
    const steady=after>=0&&endMs-after<=3400&&index>=this.previous&&index<=this.previous+1&&this.previous>=0;
    this.stable=steady?this.stable+1:1;
    this.previous=index;
    if(this.stable>=2){
      this.last=index;this.atMs=endMs;result.accepted=index;
    }
    return result;
  }
}
