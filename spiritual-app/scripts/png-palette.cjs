#!/usr/bin/env node
// Re-encode screenshots as 8-bit indexed PNGs to keep evidence small.
// Interface screenshots have few colours; a median-cut palette of 256
// keeps text edges and flat surfaces visually identical. Usage:
//   node scripts/png-palette.cjs <file-or-folder>...
// Only rewrites a file when the indexed version is smaller.
'use strict';
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const {PNG}=require('pngjs');

const table=new Uint32Array(256).map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
const crc=buf=>{let c=0xffffffff;for(const b of buf)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0};
function chunk(type,data){
  const len=Buffer.alloc(4);len.writeUInt32BE(data.length);
  const body=Buffer.concat([Buffer.from(type,'ascii'),data]);
  const sum=Buffer.alloc(4);sum.writeUInt32BE(crc(body));
  return Buffer.concat([len,body,sum]);
}
function palette(img){
  // Flat interface surfaces must keep their exact colour, so the most
  // frequent colours are kept as they are. The remaining slots come from
  // a median cut of everything else (anti-aliasing, illustrations).
  const {data}=img,exact=new Map();
  for(let i=0;i<data.length;i+=4){
    const k=data[i]<<16|data[i+1]<<8|data[i+2];
    exact.set(k,(exact.get(k)||0)+1);
  }
  const ranked=[...exact.entries()].sort((a,b)=>b[1]-a[1]);
  const fixed=ranked.slice(0,176).map(([k])=>[k>>16&255,k>>8&255,k&255]);
  const rest=ranked.slice(176).map(([k,n])=>({r:k>>16&255,g:k>>8&255,b:k&255,n}));
  const boxes=rest.length?[rest]:[];
  while(boxes.length&&boxes.length<256-fixed.length){
    let best=-1,score=0;
    boxes.forEach((b,i)=>{
      if(b.length<2)return;
      let lo=[255,255,255],hi=[0,0,0],n=0;
      for(const x of b){lo=[Math.min(lo[0],x.r),Math.min(lo[1],x.g),Math.min(lo[2],x.b)];hi=[Math.max(hi[0],x.r),Math.max(hi[1],x.g),Math.max(hi[2],x.b)];n+=x.n}
      const sc=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])*Math.sqrt(n);
      if(sc>score){score=sc;best=i}
    });
    if(best<0)break;
    const b=boxes[best];
    const span=['r','g','b'].map(c=>{let lo=255,hi=0;for(const x of b){lo=Math.min(lo,x[c]);hi=Math.max(hi,x[c])}return hi-lo});
    const axis=['r','g','b'][span.indexOf(Math.max(...span))];
    b.sort((x,y)=>x[axis]-y[axis]);
    const total=b.reduce((a,x)=>a+x.n,0);let acc=0,cut=1;
    for(let i=0;i<b.length-1;i++){acc+=b[i].n;if(acc>=total/2){cut=i+1;break}}
    boxes.splice(best,1,b.slice(0,cut),b.slice(cut));
  }
  return [...fixed,...boxes.map(b=>{const n=b.reduce((a,x)=>a+x.n,0)||1;return ['r','g','b'].map(c=>Math.round(b.reduce((a,x)=>a+x[c]*x.n,0)/n))})];
}
function exactPalette(img){
  const set=new Map();const {data}=img;
  for(let i=0;i<data.length;i+=4){
    const k=data[i]<<16|data[i+1]<<8|data[i+2];
    if(!set.has(k)){if(set.size>=256)return null;set.set(k,set.size)}
  }
  return [...set.keys()].map(k=>[k>>16&255,k>>8&255,k&255]);
}
function encode(file){
  const img=PNG.sync.read(fs.readFileSync(file));
  const pal=exactPalette(img)||palette(img);
  const cache=new Map();
  const nearest=(r,g,b)=>{
    const k=r<<16|g<<8|b;let v=cache.get(k);
    if(v!==undefined)return v;
    let d=1e9;
    for(let i=0;i<pal.length;i++){const [pr,pg,pb]=pal[i];const e=(pr-r)**2*2+(pg-g)**2*4+(pb-b)**2*3;if(e<d){d=e;v=i}}
    cache.set(k,v);return v;
  };
  const {width,height,data}=img;
  const raw=Buffer.alloc((width+1)*height);
  for(let y=0;y<height;y++){
    raw[y*(width+1)]=0;
    for(let x=0;x<width;x++){const i=(y*width+x)*4;raw[y*(width+1)+1+x]=nearest(data[i],data[i+1],data[i+2])}
  }
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width,0);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=3;
  const plte=Buffer.from(pal.flat());
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('PLTE',plte),
    chunk('IDAT',zlib.deflateSync(raw,{level:9,memLevel:9})),chunk('IEND',Buffer.alloc(0))]);
}
const files=process.argv.slice(2).flatMap(p=>fs.statSync(p).isDirectory()?fs.readdirSync(p).filter(f=>f.endsWith('.png')).map(f=>path.join(p,f)):[p]);
let before=0,after=0;
for(const f of files){
  const old=fs.statSync(f).size;
  const head=fs.readFileSync(f).subarray(24,26);
  if(head[1]===3){before+=old;after+=old;continue}
  const out=encode(f);
  before+=old;
  if(out.length<old){fs.writeFileSync(f,out);after+=out.length}else after+=old;
}
console.log(files.length+' files',before,'->',after);
