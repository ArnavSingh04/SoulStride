// Shared design tokens. Appearance (system, light, dark) is independent of
// the palette. Every palette keeps the same colour roles so Guide, Live and
// Reader screens can consume them without knowing which one is selected.
//
// Roles
//   paper   screen background            card   raised surface
//   ink     primary text                 soft   secondary text (≥4.5:1 on paper, card, mint)
//   edge    decorative divider           line   control outline (≥3:1, WCAG 1.4.11)
//   mint    selected / quiet fill        action links, icons and primary fill
//   on      text on an action fill       amber  highlight ring and accent
//   warm    reflective callout fill      deep   text on warm
//   error   problem text and icon        wrong  problem fill
//   scrim   sheet backdrop
export const appearances=['system','light','dark'] as const;
export type Appearance=typeof appearances[number];
export const paletteNames=['teal','saffron','earth'] as const;
export type PaletteName=typeof paletteNames[number];
export type Colors={paper:string;card:string;ink:string;soft:string;edge:string;line:string;mint:string;action:string;on:string;
  amber:string;warm:string;deep:string;error:string;wrong:string;scrim:string};
type Art={sky:string;glow:string;sun:string;far:string;mid:string;near:string;river:string;shade:string};
type Scheme={day:Colors;night:Colors;highDay:Partial<Colors>;highNight:Partial<Colors>;art:{day:Art;night:Art}};

export const schemes:Record<PaletteName,Scheme>={
  // The original SoulStride teal. Light values are unchanged for returning
  // readers; night ink is a little softer for long reading in the dark.
  teal:{
    day:{paper:'#FCFCF9',card:'#FFFFFF',ink:'#102D33',soft:'#4D6268',edge:'#DCE5E4',line:'#7E9599',mint:'#E2F3F0',action:'#006960',on:'#FFFFFF',
      amber:'#FFBE65',warm:'#FFF0D9',deep:'#7D420A',error:'#9A3C28',wrong:'#FFEBE4',scrim:'#041F2480'},
    night:{paper:'#0C1C22',card:'#152A30',ink:'#E6EFED',soft:'#B7CACE',edge:'#355056',line:'#6F8C92',mint:'#163D41',action:'#76E0CC',on:'#063532',
      amber:'#FFCF82',warm:'#49321B',deep:'#FFE2AE',error:'#FFB8A1',wrong:'#512723',scrim:'#000000A6'},
    highDay:{paper:'#FFFFFF',ink:'#07181B',soft:'#182F33',edge:'#617C80',line:'#3F5A5E',action:'#00493D',error:'#7A2614'},
    highNight:{paper:'#000000',card:'#0B1A1E',ink:'#FFFFFF',soft:'#F1F7F8',edge:'#9EB9BC',line:'#C4DADC',action:'#A4FFDF'},
    art:{day:{sky:'#99DBDD',glow:'#FFE3A9',sun:'#FFF7D2',far:'#8FBFB3',mid:'#409C95',near:'#217A78',river:'#8BE0DC',shade:'#165E58'},
      night:{sky:'#125160',glow:'#4F8E95',sun:'#FFF2B8',far:'#3E7470',mid:'#2C6E69',near:'#1B5654',river:'#5FB8B2',shade:'#0E3F3B'}}
  },
  // Saffron light with deep indigo ink. Indigo carries text and controls so
  // labels stay legible; saffron fills highlights, selection and progress.
  saffron:{
    day:{paper:'#FFFBF3',card:'#FFFFFF',ink:'#1C1F45',soft:'#4E5276',edge:'#ECE3D3',line:'#968B79',mint:'#FFEFD3',action:'#33308F',on:'#FFFFFF',
      amber:'#F59E0B',warm:'#FFE7C2',deep:'#7A3E00',error:'#A1331F',wrong:'#FFE6DF',scrim:'#1C1F4580'},
    night:{paper:'#0F1030',card:'#1A1C45',ink:'#EEE9DE',soft:'#C3C3DE',edge:'#34376A',line:'#7477A8',mint:'#2A2A62',action:'#FFB547',on:'#1C1F45',
      amber:'#FFC870',warm:'#4A3214',deep:'#FFD9A0',error:'#FFB4A3',wrong:'#4E2230',scrim:'#000000A6'},
    highDay:{paper:'#FFFFFF',ink:'#0B0D26',soft:'#22254A',edge:'#8A8170',line:'#4A4538',action:'#211E6E',error:'#7E2614',deep:'#5C2E00'},
    highNight:{paper:'#000000',card:'#10112B',ink:'#FFFFFF',soft:'#F0F0FA',edge:'#A3A6D6',line:'#C9CBEA',action:'#FFC66E'},
    art:{day:{sky:'#C9CDF2',glow:'#FFD9A0',sun:'#FFF4D6',far:'#A9A6D8',mid:'#6E6BB8',near:'#3F3C93',river:'#FFC870',shade:'#2B2970'},
      night:{sky:'#23265E',glow:'#6E5A9E',sun:'#FFE2A8',far:'#3D3F7E',mid:'#2E3070',near:'#222460',river:'#E9A54A',shade:'#16184A'}}
  },
  // A quiet, warm earth palette: unbleached paper, walnut ink and ochre.
  earth:{
    day:{paper:'#F8F4EC',card:'#FFFDF8',ink:'#2C251E',soft:'#5F5548',edge:'#E4DACA',line:'#94866F',mint:'#EEE5D3',action:'#7B4A26',on:'#FFFFFF',
      amber:'#D9A04E',warm:'#F6E6CC',deep:'#6E3B12',error:'#9B3524',wrong:'#F9E3DA',scrim:'#2C251E80'},
    night:{paper:'#17130F',card:'#221D18',ink:'#EBE3D7',soft:'#C8BCAB',edge:'#433A30',line:'#857766',mint:'#3A3027',action:'#E2B07A',on:'#2A1B0D',
      amber:'#E8B86A',warm:'#43301B',deep:'#F3D2A6',error:'#F4AE9C',wrong:'#4A2620',scrim:'#000000A6'},
    highDay:{paper:'#FFFFFF',ink:'#14100B',soft:'#2E271F',edge:'#8F826F',line:'#4D4234',action:'#5A3315',error:'#782516'},
    highNight:{paper:'#000000',card:'#15110D',ink:'#FFFFFF',soft:'#F4EEE5',edge:'#ADA08D',line:'#D2C6B4',action:'#F2C796'},
    art:{day:{sky:'#E7D6B8',glow:'#F6D9A6',sun:'#FFF6E2',far:'#C9B48F',mid:'#A07E55',near:'#7B5A36',river:'#E8C98F',shade:'#5E4327'},
      night:{sky:'#3A2E22',glow:'#6E5536',sun:'#F7DFB4',far:'#55452F',mid:'#463826',near:'#3A2D1E',river:'#C99B5C',shade:'#2A2016'}}
  }
};
export const isPalette=(v:unknown):v is PaletteName=>paletteNames.includes(v as PaletteName);
export const isAppearance=(v:unknown):v is Appearance=>appearances.includes(v as Appearance);
export function colors(name:PaletteName|undefined,dark:boolean,high=false):Colors{
  const s=schemes[isPalette(name)?name:'teal'];
  const base=dark?s.night:s.day;
  return high?{...base,...(dark?s.highNight:s.highDay)}:base;
}
export function art(name:PaletteName|undefined,dark:boolean):Art{
  return schemes[isPalette(name)?name:'teal'].art[dark?'night':'day'];
}

// Type scale in sp. Android font scale multiplies these. Secondary text never
// drops below `caption`; `micro` is reserved for non-essential metadata.
export const type={display:28,title:23,heading:19,lead:18,body:16,label:15,caption:14,micro:13} as const;
export const space={xs:4,sm:8,md:12,lg:16,xl:24,xxl:32} as const;
export const radius={sm:10,md:14,lg:18,xl:22,pill:999} as const;
// Minimum interactive size in dp.
export const target=48;
// Gurmukhi and Devanagari sit lower and smaller than Latin at the same size.
// Small interface labels gain one step so vowel signs stay distinguishable.
// Nothing renders below `micro`, whichever screen asks for it.
export const shownSize=(str:string,size:number)=>Math.max(type.micro,/[\u0900-\u0A7F]/.test(str)&&size<17?size+1:size);

// WCAG 2.x relative luminance and contrast ratio for #RRGGBB colours.
function luminance(hex:string){
  const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
export function contrast(a:string,b:string){
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
