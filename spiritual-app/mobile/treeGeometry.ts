import {art,type Colors,type PaletteName} from './theme';

// Each virtual cell owns an entire tier. Adjacent tiers share the same
// position and radius at the cut, even after changing width or type scale.
export type Tier={index:number;offset:number;length:number;rows:number[];centres:{x:number;y:number}[];size:number;total:number};
export type Shape={d:string;fill:string;opacity?:number};
export function treeGeometry(rows:number[],width:number,scale:number):Tier[]{
  const size=Math.max(56,Math.ceil(scale*32+26));
  const capacity=Math.min(3,Math.max(1,Math.floor((width-16)/(size+22))));
  const total=Math.ceil(rows.length/capacity);
  let offset=0,start=0;
  return Array.from({length:total},(_,index)=>{
    const top=index===0,last=index===total-1;
    const length=size+50+(top?22:0)+(last?62:0);
    const count=Math.ceil((rows.length-start)/(total-index));
    const spread=Math.max((size+9)/width+.03,[.292,.318,.278,.307][index%4]);
    const places=count===1?[.5]:count===2?[.27,.73]:[.5-spread,.5+(index%2?-.03:.025),.5+spread];
    const centres=places.map((fraction,k)=>({x:Math.round(width*fraction),y:Math.round(size/2+19+(top?22:0)+k*4)}));
    const tier={index,offset,length,rows:rows.slice(start,start+count),centres,size,total};
    start+=count;offset+=length;
    return tier;
  });
}
function disc(x:number,y:number,r:number){
  return `M${x-r} ${y}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0Z`;
}
const spray='M0 0Q-6 -20 -25 -18Q-23 -4 0 0M-1 2Q-28 0 -27 15Q-11 17 -1 2M2 -1Q-7 -23 6 -29Q17 -18 2 -1M2 2Q18 -15 26 -5Q18 7 2 2';
const crown='M-52 6Q-63 -17 -41 -18C-43 -32 -31 -43 -17 -39C-12 -60 18 -60 22 -37Q40 -45 44 -21Q66 -18 52 8Q63 25 34 30Q25 44 2 39Q-20 45 -31 29Q-55 31 -52 6Z';
const knot='M0 0Q-19 -7 -8 -17Q6 -16 0 0M3 0Q5 -18 18 -15Q24 -2 3 0M0 1Q-11 9 -21 5Q-14 -3 0 1';
export type TreeShape=Shape&{transform?:string};
export function treeArt(tier:Tier,width:number,p:Colors,palette:PaletteName,dark:boolean,complete:boolean):TreeShape[]{
  const c=art(palette,dark),shapes:TreeShape[]=[];
  const paint=(d:string,fill:string,opacity=1,transform?:string)=>shapes.push({d,fill,opacity,transform});
  const {index:i,total,length:h,centres,size}=tier;
  const top=!i,last=i===total-1,mid=width/2,ground=h-27;
  const bend=(k:number)=>mid+[0,7,-4,-9,3,9][k%6];
  const radius=(k:number)=>Math.round(5+10*Math.sqrt(k/total));
  const a=bend(i),b=bend(i+1),r=radius(i),s=radius(i+1);
  const twist=i%2?14:-12;
  const trunk=dark?p.soft:c.shade;
  const deep=dark?c.river:c.near;
  const glow=dark?p.amber:c.river;
  const start=top?24:-1,end=last?ground:h+1;
  if(top){
    const x=width*.65;
    paint(disc(x,41,37),p.amber,.16);
    paint(disc(x,41,28),p.amber,.36);
    paint(disc(x,41,19),dark?c.sun:p.amber);
    paint('M14 22q7 -4 14 3q4 -8 14 -7q-10 3 -13 12q-8 -8 -15 -8M40 11q5 -2 9 2q4 -5 10 -4q-8 3 -9 8q-5 -5 -10 -6',deep,.83,`translate(${width*.15} 0)`);
  }
  if(last){
    paint(`M6 ${ground+1}Q${mid*.58} ${ground-42} ${mid} ${ground-16}Q${mid*1.63} ${ground-48} ${width-6} ${ground+1}Q${mid} ${h+2} 6 ${ground+1}Z`,c.far,.26);
    paint(`M24 ${ground+2}Q${mid} ${ground-30} ${width-24} ${ground+1}Q${mid} ${h+9} 24 ${ground+2}Z`,c.mid,.55);
    paint(`M${b-17} ${ground-5}c21 4 56 0 60 3c3 4 -43 7 -34 8q15 4 51 3l-23 4q-56 -2 -46 -8q9 -4 28 -5Z`,glow,.85);
    paint(`M${b-s} ${ground-42}Q${b-10} ${ground-7} ${b-56} ${ground+1}Q${b-31} ${ground+2} ${b-12} ${ground-5}L${b-23} ${ground+5}L${b+2} ${ground-1}L${b+22} ${ground+4}L${b+12} ${ground-5}Q${b+28} ${ground+2} ${b+51} ${ground-3}Q${b+9} ${ground-6} ${b+s} ${ground-39}Z`,trunk);
    paint(knot,c.near,1,`translate(${width*.21} ${ground-4}) rotate(20) scale(.8)`);
    paint(knot,c.mid,1,`translate(${width*.79} ${ground-3}) rotate(-25) scale(.7)`);
  }
  for(const [k,{x,y}] of centres.entries()){
    const flip=x<mid?-1:1;
    const m=Math.min((width/centres.length-3)/121,1.12);
    paint(crown,complete?c.mid:c.far,complete?.35:.26,`translate(${x} ${y-3}) scale(${m} ${top?1:.88})`);
    const ox=x+Math.min(size*.65,width*.12)*flip;
    paint(spray,k%2?c.mid:deep,.84,`translate(${ox} ${y+6}) rotate(${flip*42}) scale(${m*.71})`);
    paint(knot,k%2?deep:c.mid,.9,`translate(${x-36*flip} ${y-19}) rotate(${-flip*40}) scale(${m*.88})`);
    paint(disc(ox-4*flip,y+13,3)+disc(ox+2*flip,y+16,2),p.amber);
  }
  // Curved, filled limbs grow out of the centre below each fruit. The
  // pointed forks are silhouettes rather than constant-width connectors.
  for(const {x,y} of centres){
    const dir=x<mid?-1:1;
    const fork=last?h-52:h-10,join=last?mid+twist/2:b+twist*.22;
    const reach=(v:number)=>Math.round(join+(x-join)*v);
    const dx=dir*(9+i%3);
    paint(`M${join-dx} ${fork-8}C${reach(.24)} ${y+14} ${reach(.75)} ${y+48} ${x} ${y}C${x+6*dir} ${y+46} ${reach(.32)} ${y+30} ${join+dx} ${fork+8}Z`,trunk);
    paint(`M${reach(.6)} ${y+33}Q${reach(.89)} ${y+33} ${x+dir*(size*.66)} ${y+6}Q${x+dir*28} ${y+34} ${reach(.58)} ${y+39}Z`,trunk,.95);
    paint(knot,complete?deep:c.mid,.95,`translate(${reach(.52)} ${y+34}) rotate(${-46*dir}) scale(.7)`);
  }
  paint(`M${a-r} ${start}C${a-r} ${h*.26} ${b-s+twist*2} ${h*.57} ${b-s} ${end}H${b+s}C${b+s+twist} ${h*.62} ${a+r} ${h*.25} ${a+r} ${start}Z`,trunk);
  paint(`M${a-1} ${start}C${a-2} ${h*.29} ${b+twist*1.7} ${h*.6} ${b-2} ${end}H${b+5}C${b+twist*1.45+5} ${h*.55} ${a+5} ${h*.27} ${a+3} ${start}Z`,dark?c.mid:c.far,.58);
  if(top)paint(spray,deep,.85,`translate(${mid} 29) rotate(-10) scale(.8)`);
  return shapes;
}
