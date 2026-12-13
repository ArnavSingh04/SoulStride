// Every row draws the same cubic through its neighbours' centres, clipped
// to its own bounds. Matching tangents matter on an uneven, virtualised list.
const bends=[.225,.35,.6,.765,.67,.435,.225,.18];
export const position=(i:number,width:number,linear=false)=>linear?32:width*bends[i%bends.length];
export type NodeBox={x:number;length:number;index:number;offset:number};

export function geometry(titles:string[],width:number,scale:number,linear:boolean,selected:number,measured:Record<number,number>={}){
  let offset=0;
  return titles.map((title,index)=>{
    const x=position(index,width,linear);
    const room=linear?width-82:Math.max(x,width-x)-(index===selected?60:53);
    const indic=/[\u0900-\u0a7f]/u.test(title);
    const columns=Math.max(5,Math.floor(room/((index===selected?16:14)*scale*(indic?.54:.57))));
    let used=0,lines=1;
    for(const part of title.split(/\s+/u)){
      const unit=Array.from(part.replace(/\p{Mark}/gu,'')).length;
      if(used&&used+unit+1>columns){used=0;lines++}
      lines+=Math.floor((unit-1)/columns);
      used=(used?used+1:0)+(unit-1)%columns+1;
    }
    const estimate=Math.ceil((lines*(indic?26:22)+23)*scale);
    const length=Math.max(linear?84:104,Math.ceil((measured[index]??estimate)+16));
    const box={x,length,index,offset};
    offset+=length;
    return box;
  });
}
export function riverPath(from:NodeBox,to:NodeBox,local:NodeBox){
  const a=from.offset+from.length/2-local.offset;
  const b=to.offset+to.length/2-local.offset;
  const dh=(b-a)/3;
  return 'M'+from.x+' '+a+' C '+from.x+' '+(a+dh)+' '+to.x+' '+(b-dh)+' '+to.x+' '+b;
}
