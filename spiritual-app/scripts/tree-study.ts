// node --require tsx/cjs scripts/tree-study.ts
import {mkdirSync,writeFileSync} from 'node:fs';
import {treeArt,treeGeometry} from '../mobile/treeGeometry';
import {colors,type PaletteName} from '../mobile/theme';

const width=360;
function study(x:number,label:string,count:number,palette:PaletteName,night:boolean){
  const p=colors(palette,night);
  const tiers=treeGeometry(Array.from({length:count},(_,i)=>i),width,1);
  let group=`<g transform="translate(${x} 0)"><rect width="360" height="632" rx="24" fill="${p.paper}"/><text x="20" y="38" fill="${p.ink}" font-size="21" font-weight="700">${label}</text>`;
  function tier(i:number,offset:number){
    const cell=tiers[i];
    group+=`<g transform="translate(0 ${offset})">`;
    for(const shape of treeArt(cell,width,p,palette,night,!i)){
      group+=`<path d="${shape.d}" fill="${shape.fill}" opacity="${shape.opacity}" transform="${shape.transform??''}"/>`;
    }
    for(const [k,{x,y}] of cell.centres.entries()){
      const n=cell.rows[k]+1,active=n===4,done=n<4;
      group+=`<circle cx="${x}" cy="${y}" r="27" stroke="${active?p.amber:done?p.action:p.line}" stroke-width="${active?4:2}" fill="${active?p.action:done?p.mint:p.card}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="700" fill="${active?p.on:p.ink}">${n}</text>`;
    }
    group+='</g>';
  }
  tier(0,64);tier(1,192);
  if(tiers.length>2){
    tier(2,298);
    group+=`<text x="180" text-anchor="middle" fill="${p.soft}" font-size="16" y="432">···</text>`;
    tier(tiers.length-1,448);
  }else{
    group+=`<text x="20" y="426" font-size="16" fill="${p.ink}">Six nodes on two tiers.</text><text x="20" y="454" font-size="16" fill="${p.ink}">Larger trees share the trunk across</text><text x="20" y="482" font-size="16" fill="${p.ink}">rows and end in a river valley.</text>`;
  }
  return group+'</g>';
}
const out='evidence/learn126';
mkdirSync(out,{recursive:true});
writeFileSync(out+'/branch-study.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1136" height="664" viewBox="0 0 1136 664" font-family="Arial, sans-serif"><rect width="1136" height="664" fill="#DCE5E4"/><g transform="translate(14 16)">${study(0,'So Dar · 6',6,'teal',false)}${study(374,'Japji Sahib · 39',39,'saffron',true)}${study(748,'Siree Raag · 221',221,'earth',false)}</g></svg>\n`);
