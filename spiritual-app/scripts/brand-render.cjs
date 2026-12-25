#!/usr/bin/env node
// Rasterise the SoulStride brand from editable SVG using the machine's
// Microsoft Edge in headless mode. No packages are installed.
//
//   node scripts/brand-render.cjs sheet   concept comparison under real launcher masks
//   node scripts/brand-render.cjs assets  launcher, adaptive layers, splash, notification, Play
//
// Sources: assets/brand/source/*.svg. Each master SVG has #background and
// #foreground groups. Monochrome and notification renders recolour the
// foreground with currentColor, keeping unfilled strokes unfilled.
'use strict';
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..');
const brand=path.join(root,'assets','brand');
const src=path.join(brand,'source');
const edge=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
if(!edge)throw Error('Microsoft Edge is required to rasterise the brand assets');
const work=fs.mkdtempSync(path.join(os.tmpdir(),'ss-brand-'));
const manrope=path.join(root,'node_modules/@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf').replace(/\\/g,'/');
const manropeMedium=path.join(root,'node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ttf').replace(/\\/g,'/');

const read=f=>fs.readFileSync(f,'utf8').replace(/<\?xml[^>]*>/,'').replace(/<!--[\s\S]*?-->/g,'');
let uid=0;
// Inline SVGs share one document, so gradient ids must be unique.
function inline(svg,cls=''){
  const n='s'+(uid++);
  return svg.replace(/id="([^"]+)"/g,(m,id)=>id==='background'||id==='foreground'?m:`id="${n}-${id}"`)
    .replace(/url\(#([^)]+)\)/g,(m,id)=>`url(#${n}-${id})`)
    .replace('<svg ',`<svg class="${cls}" `);
}
const base=`html,body{margin:0;padding:0;background:transparent}
@font-face{font-family:Brand;src:url('file:///${manrope}')}
@font-face{font-family:BrandText;src:url('file:///${manropeMedium}')}
svg{display:block}
.fg #background{display:none}
.bg #foreground{display:none}
.mono #background{display:none}
.mono #foreground [fill]:not([fill="none"]),.mono #foreground[fill]{fill:currentColor}
.mono #foreground [stroke]:not([stroke="none"]),.mono #foreground[stroke]{stroke:currentColor}`;
function shoot(html,file,w,h,transparent=true){
  const page=path.join(work,'p'+(uid++)+'.html');
  fs.writeFileSync(page,'<!doctype html><html><head><meta charset="utf-8"><style>'+base+'</style></head><body>'+html+'</body></html>');
  fs.mkdirSync(path.dirname(file),{recursive:true});
  execFileSync(edge,['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',
    '--user-data-dir='+path.join(work,'profile'),'--force-device-scale-factor=1','--run-all-compositor-stages-before-draw',
    ...(transparent?['--default-background-color=00000000']:[]),
    '--window-size='+w+','+h,'--screenshot='+file,'file:///'+page.replace(/\\/g,'/')],{stdio:'ignore',timeout:240000});
  if(!fs.existsSync(file))throw Error('Edge did not write '+file);
  console.log('wrote',path.relative(root,file),w+'x'+h);
}
// A squircle close to the common Android launcher superellipse (n≈5).
function squircle(){
  const pts=[];
  for(let i=0;i<=72;i++){
    const t=i/72*2*Math.PI,c=Math.cos(t),s=Math.sin(t);
    const x=.5+.5*Math.sign(c)*Math.abs(c)**(2/5),y=.5+.5*Math.sign(s)*Math.abs(s)**(2/5);
    pts.push(x.toFixed(4)+' '+y.toFixed(4));
  }
  return 'M'+pts.join('L')+'Z';
}
const masks={circle:'border-radius:50%',rounded:'border-radius:22%',teardrop:'border-radius:50% 50% 50% 12%'};
// Adaptive icons show the central 72 of 108 units through the mask.
function adaptive(svg,size,mask,opts={}){
  const big=size*1.5,off=-size*.25;
  const shape=mask==='squircle'?`clip-path:url(#sq${size})`:masks[mask];
  const clip=mask==='squircle'?`<svg width="0" height="0" style="position:absolute"><clipPath id="sq${size}" clipPathUnits="objectBoundingBox"><path d="${squircle()}"/></clipPath></svg>`:'';
  const tint=opts.mono?`background:${opts.mono[0]};color:${opts.mono[1]};`:'';
  const layer=opts.mono?inline(svg,'mono'):inline(svg);
  return clip+`<div style="width:${size}px;height:${size}px;overflow:hidden;position:relative;${shape};${tint}">
    <div style="position:absolute;left:${off}px;top:${off}px;width:${big}px;height:${big}px">${layer.replace('<svg ',`<svg width="${big}" height="${big}" `)}</div></div>`;
}
function sheet(){
  const files=fs.readdirSync(path.join(src,'concepts')).filter(f=>f.endsWith('.svg')).sort();
  const cell='display:flex;flex-direction:column;align-items:center;gap:6px;font:12px BrandText;color:#30454A';
  const rows=files.map(f=>{
    const svg=read(path.join(src,'concepts',f));
    const name=f.replace('.svg','').replace(/^[a-z]-/,'').replace(/-/g,' ');
    const at=(size,mask,label,opts)=>`<div style="${cell}">${adaptive(svg,size,mask,opts)}<span>${label}</span></div>`;
    return `<div style="display:flex;align-items:center;gap:22px;padding:14px 18px;border-bottom:1px solid #DCE5E4">
      <div style="width:150px;font:16px Brand;color:#102D33;text-transform:capitalize">${f[0].toUpperCase()} · ${name}</div>
      ${at(96,'circle','circle')}${at(96,'squircle','squircle')}${at(96,'rounded','rounded')}${at(96,'teardrop','teardrop')}
      ${at(96,'circle','themed light',{mono:['#D7EAE5','#1E4B45']})}
      <div style="${cell};background:#1B1F22;padding:8px;border-radius:12px;color:#ddd">${adaptive(svg,96,'circle',{mono:['#26403C','#BFEDE3']})}<span>themed dark</span></div>
      ${at(48,'circle','48 px')}${at(32,'squircle','32 px')}${at(24,'circle','24 px')}
      <div style="${cell};background:linear-gradient(160deg,#6E8FA8,#E8C7A0);padding:10px 14px;border-radius:12px;color:#fff">${adaptive(svg,56,'circle')}<span style="font:13px BrandText;color:#fff;text-shadow:0 1px 2px #0007">SoulStride</span></div>
    </div>`;
  }).join('');
  const html=`<div style="background:#FCFCF9;width:1380px"><div style="padding:16px 18px;font:20px Brand;color:#102D33">SoulStride launcher icon concepts · adaptive 108 dp layers under launcher masks, Android 13 themed icons and small sizes</div>${rows}</div>`;
  shoot(html,path.join(root,'evidence/ang100/design/icon/concepts.png'),1380,84+files.length*166,false);
}
// Preview 120 against the new mark. Preview 120 had a PNG foreground on a
// solid colour, no monochrome layer (Android 13 shows it untinted) and no
// notification icon (Android turns the opaque launcher icon into a white tile).
function compare(oldForeground,oldColour){
  const master=read(path.join(src,'soulstride-icon.svg'));
  const glyph=read(path.join(src,'soulstride-notification.svg'));
  const url='file:///'+path.resolve(oldForeground).replace(/\\/g,'/');
  const oldSvg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><rect id="background" width="108" height="108" fill="${oldColour}"/><g id="foreground"><image href="${url}" x="0" y="0" width="108" height="108"/></g></svg>`;
  const cell='display:flex;flex-direction:column;align-items:center;gap:6px;font:12px BrandText;color:#30454A';
  const row=(label,svg,mono,note)=>{
    const at=(size,mask,l,opts)=>`<div style="${cell}">${adaptive(svg,size,mask,opts)}<span>${l}</span></div>`;
    const themed=mono?at(96,'circle','themed light',{mono:['#D7EAE5','#1E4B45']}):at(96,'circle','themed: untinted');
    const bar=`<div style="${cell};background:#1B1F22;padding:10px 12px;border-radius:12px;color:#ddd"><div style="display:flex;gap:10px;align-items:center;color:#fff">
      <span style="font:15px BrandText">9:41</span>${note?`<div style="width:22px;height:22px;border-radius:4px;background:#fff"></div>`:inline(glyph,'mono').replace('<svg ','<svg width="24" height="24" ')}</div><span>status bar</span></div>`;
    return `<div style="display:flex;align-items:center;gap:22px;padding:14px 18px;border-bottom:1px solid #DCE5E4">
      <div style="width:130px;font:16px Brand;color:#102D33">${label}</div>
      ${at(96,'circle','circle')}${at(96,'squircle','squircle')}${at(96,'rounded','rounded')}${themed}
      ${at(48,'circle','48 px')}${at(24,'circle','24 px')}${bar}</div>`;
  };
  const html=`<div style="background:#FCFCF9;width:1100px"><div style="padding:16px 18px;font:20px Brand;color:#102D33">Launcher, themed and status bar icons · Preview 120 and this build</div>
    ${row('Preview 120',oldSvg,false,true)}${row('Ang 100',master,true,false)}</div>`;
  shoot(html,path.join(root,'evidence/ang100/design/icon/before-after.png'),1100,420,false);
}
function assets(only){
  const master=read(path.join(src,'soulstride-icon.svg'));
  const glyph=read(path.join(src,'soulstride-notification.svg'));
  const img=(svg,size,cls='')=>inline(svg,cls).replace('<svg ',`<svg width="${size}" height="${size}" `);
  // Square, unmasked uses (legacy launcher, Play listing) show the central
  // 84 of 108 units so the mark has the same presence as under a mask.
  const square=size=>{const big=size*108/84;return `<div style="width:${size}px;height:${size}px;overflow:hidden;position:relative">
    <div style="position:absolute;left:${(size-big)/2}px;top:${(size-big)/2}px">${img(master,big)}</div></div>`};
  const out=f=>path.join(brand,f);
  const jobs={
    icon:()=>shoot(square(1024),out('icon.png'),1024,1024,false),
    foreground:()=>shoot(img(master,1024,'fg'),out('adaptive-foreground.png'),1024,1024),
    background:()=>shoot(img(master,1024,'bg'),out('adaptive-background.png'),1024,1024,false),
    monochrome:()=>shoot(`<div style="color:#fff">${img(master,1024,'mono')}</div>`,out('adaptive-monochrome.png'),1024,1024),
    // Splash: the mark alone, centred with room for Android 12's circular crop.
    splash:()=>shoot(img(master,1024,'fg'),out('splash.png'),1024,1024),
    notification:()=>shoot(`<div style="color:#fff">${img(glyph,96,'mono')}</div>`,out('notification.png'),96,96),
    play:()=>shoot(square(512),out('play/icon-512.png'),512,512,false),
    favicon:()=>shoot(square(48),out('favicon.png'),48,48,false),
    feature:()=>shoot(`<div style="width:1024px;height:500px;position:relative;overflow:hidden;background:radial-gradient(120% 140% at 30% 40%,#0E5650,#06332F)">
      <div style="position:absolute;left:80px;top:90px;width:320px;height:320px">${img(master,320,'fg')}</div>
      <div style="position:absolute;left:400px;top:150px;font:84px Brand;color:#FFF4D6;letter-spacing:-1px">SoulStride</div>
      <div style="position:absolute;left:404px;top:262px;width:590px;font:29px BrandText;line-height:40px;color:#CFEBDD">Read, reflect and learn, one step each day.</div>
    </div>`,out('play/feature-1024x500.png'),1024,500,false)
  };
  for(const [k,job] of Object.entries(jobs))if(!only||only===k)job();
}
const mode=process.argv[2];
try{
  if(mode==='sheet')sheet();
  else if(mode==='assets')assets(process.argv[3]);
  else if(mode==='compare')compare(process.argv[3],process.argv[4]||'#083F3B');
  else throw Error('Use: sheet | assets [job] | compare <old-foreground.png> [colour]');
}finally{fs.rmSync(work,{recursive:true,force:true})}
