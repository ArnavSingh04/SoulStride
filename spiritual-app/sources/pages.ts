// Authoring and integrity tools only. Android uses pages.native.ts. One entry per 50 Angs, in source order.
// Each value is a single compact line-delimited block, not an eager array of objects.
type Pages = Record<string,string>;
const blocks: (()=>Pages)[] = [
  ()=>require('./data/ang-1.json'),
  ()=>require('./data/ang-51.json'),
  ()=>require('./data/ang-101.json'),
  ()=>require('./data/ang-151.json'),
  ()=>require('./data/ang-201.json'),
  ()=>require('./data/ang-251.json'),
  ()=>require('./data/ang-301.json'),
  ()=>require('./data/ang-351.json'),
  ()=>require('./data/ang-401.json'),
  ()=>require('./data/ang-451.json'),
  ()=>require('./data/ang-501.json'),
  ()=>require('./data/ang-551.json'),
  ()=>require('./data/ang-601.json'),
  ()=>require('./data/ang-651.json'),
  ()=>require('./data/ang-701.json'),
  ()=>require('./data/ang-751.json'),
  ()=>require('./data/ang-801.json'),
  ()=>require('./data/ang-851.json'),
  ()=>require('./data/ang-901.json'),
  ()=>require('./data/ang-951.json'),
  ()=>require('./data/ang-1001.json'),
  ()=>require('./data/ang-1051.json'),
  ()=>require('./data/ang-1101.json'),
  ()=>require('./data/ang-1151.json'),
  ()=>require('./data/ang-1201.json'),
  ()=>require('./data/ang-1251.json'),
  ()=>require('./data/ang-1301.json'),
  ()=>require('./data/ang-1351.json'),
  ()=>require('./data/ang-1401.json'),
];
export function pageText(ang:number):string {
  if(!Number.isInteger(ang) || ang<1 || ang>1430) return '';
  return blocks[Math.floor((ang-1)/50)]()[ang];
}

export async function ensureAng(ang:number):Promise<void> {
  if(!pageText(ang))throw Error('Unavailable Ang');
}
export function searchPreview(_id:string):import('./index').SourceLine|undefined{return undefined}
export async function searchCorpus(raw:string,initials:boolean,limit:number):Promise<string[]> {
  const {lookup}=await import('../mobile/reading');
  return (await lookup(raw,initials,()=>false,limit)).filter(l=>!!l.ang).map(l=>l.id);
}
