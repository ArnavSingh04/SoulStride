import React from 'react';
import {View} from 'react-native';
import Svg,{Path,Circle,Defs,LinearGradient,Stop,ClipPath,Rect,Ellipse,G} from 'react-native-svg';
import {useUI} from './ui';
import {art} from './theme';

// A single continuous stream: the shape reappears in the learning path.
// Colours follow the selected palette and the light or dark appearance.
export function Valley({width=134}:{width?:number;night?:boolean}){
  const {palette,dark}=useUI();
  const c=art(palette,dark);
  return <View style={{width,height:width*1.024}} accessible={false} importantForAccessibility="no-hide-descendants">
    <Svg width="100%" height="100%" viewBox="0 0 170 174">
      <Defs>
        <LinearGradient id="glow" x1="0" y1="0" x2="0.19" y2="1">
          <Stop offset="0" stopColor={c.sky}/>
          <Stop offset=".63" stopColor={c.glow}/>
          <Stop offset="1" stopColor="#F59B55"/>
        </LinearGradient>
        <LinearGradient id="river" x1=".4" x2=".6" y1="0" y2="1">
          <Stop offset="0" stopColor="#FFF1BA"/><Stop offset="1" stopColor={c.river}/>
        </LinearGradient>
        <ClipPath id="valley"><Path d="M14 91C17 36 46 10 93 9C128 9 166 35 162 97C160 131 132 159 79 160C41 161 12 131 14 91Z"/></ClipPath>
      </Defs>
      <G clipPath="url(#valley)">
        <Rect width="170" height="174" fill="url(#glow)"/>
        <Circle cx="100" cy="64" r="38" fill="#FFF2B8" opacity=".29"/>
        <Circle cx="100" cy="64" r="30" fill="#FFF2B8" opacity=".6"/>
        <Circle cx="100" cy="64" r="22" fill={c.sun}/>
        <Path d="M0 81L34 56L53 69L75 57L110 82L145 55L172 68V174H0Z" fill={c.far}/>
        <Path d="M0 70L38 83L61 71L95 88L126 76L156 52L170 60L170 174H0Z" fill={c.mid}/>
        <Path d="M0 55Q27 64 44 82T99 94Q141 88 173 73V174H0Z" fill={c.near}/>
        <Path d="M0 81Q38 87 62 100L94 97Q139 90 173 104V174H0Z" fill={c.mid} opacity=".75"/>
        <Path d="M91 95C58 101 128 99 117 108C110 115 56 113 73 121C86 127 143 124 139 141L120 173H52C53 146 124 143 94 136S36 125 53 117S120 110 104 105C97 102 64 104 85 95Z" fill="url(#river)"/>
        <Path d="M3 97Q41 110 63 131L82 144Q54 150 40 172H0ZM172 98Q145 108 127 129L146 137L129 171H170Z" fill={c.shade}/>
        <Path d="M63 47H25M142 38H121M149 43H132M56 52H45" stroke="#FFFBEC" strokeWidth="2.5" strokeLinecap="round" opacity=".8"/>
      </G>
      <Path d="M40 31q5 0 8 6q2-6 9-7M66 27q4 0 6 4q2-5 7-5" stroke={c.shade} strokeWidth="2.3" strokeLinecap="round" fill="none"/>
      {[[14,118,.76],[24,125,1.15],[40,133,.72],[144,116,.7],[155,108,.9]].map(([x,y,k],i)=>
        <G key={i} transform={'translate('+x+' '+y+') scale('+k+')'}>
          <Path d="M0-53L-8-30L-5-31L-12-15L-7-16L-16 0H16L8-16L12-14L5-33L9-30Z" fill={i%2?c.shade:c.near}/>
          <Path d="M0-38V2" stroke={c.shade} strokeWidth="2.8" strokeLinecap="round"/>
        </G>)}
      <G fill="#FFA83A">{[[35,144],[45,138],[28,139],[129,152]].map(([x,y],i)=><Ellipse key={i} cx={x} cy={y} rx="3" ry="4"/>)}</G>
    </Svg>
  </View>;
}

// Four versions of the opening scene. The illustration never carries a clue.
export function StoryMark({stage}:{stage:'child'|'teen'|'young'|'adult'}){
  const green='#217A74',ink='#115052',gold='#FFAE46';
  return <View importantForAccessibility="no-hide-descendants" accessible={false} style={{width:132,height:81,alignSelf:'center'}}>
    <Svg width="100%" height="100%" viewBox="0 0 150 92">
      <Path d="M14 58Q8 24 46 22C78 21 79 -3 112 11C150 28 132 75 111 80C78 90 23 91 14 58Z" fill="#C9EEE6"/>
      <Circle cx="104" cy="41" r="27" fill="#FFE29F"/>
      <Path d="M17 25L11 20M20 15V10M120 72L129 75M126 63H138" stroke={gold} strokeWidth="3.8" strokeLinecap="round"/>
      <Ellipse cx="73" cy="80" rx="41" ry="4.2" fill="#36998F" opacity={0.3}/>
      {stage==='young'&&<G transform="rotate(-13 70 44)">
        <Rect x="48" y="6" rx="8" width="41" height="71" fill={ink}/>
        <Rect x="51" y="9" rx="6" width="35" height="65" fill={green}/>
        <Path d="M62 12H75M65 69H72" stroke="#C9EEE6" strokeWidth="2.1" strokeLinecap="round"/>
        <Circle cx="69" cy="42" r="13.8" fill="#FFF9DC"/>
        <Path d="M61 37Q65 47 74 49L78 45L72 41L70 44Q67 42 66 40L69 38L65 33Z" fill={green}/>
        <Path d="M41 44Q34 38 41 30M34 48Q23 39 33 26M96 30Q103 37 96 44M103 26Q114 37 103 48"
          fill="none" stroke={ink} strokeWidth="3.6" strokeLinecap="round"/>
      </G>}
      {stage==='child'&&<G transform="rotate(8 75 40)">
        <Rect x="44" y="12" rx="5" width="62" height="66" fill="#FFFAE3"/>
        <Rect x="48" y="16" rx="2" width="54" height="47" fill={green}/>
        <Path d="M64 28H58Q59 40 69 40M86 28H92Q91 40 81 40M75 40V53M68 53H82" fill="none" stroke={gold} strokeWidth="4" strokeLinecap="round"/>
        <Path d="M63 23H87Q85 45 75 45Q65 45 63 23" fill={gold}/>
        <Path d="M68 26Q67 32 71 36" stroke="#FFFFDF" fill="none" strokeWidth="3" strokeLinecap="round"/>
      </G>}
      {stage==='teen'&&<G>
        <Path d="M34 29Q62 34 116 12M34 41Q62 46 116 24M34 53Q62 58 116 36M34 65Q62 70 116 48" stroke="#7CB8A9" strokeWidth="2" fill="none"/>
        <Path d="M57 65V32L97 18V51M57 41L96 27" fill="none" stroke={ink} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"/>
        <Ellipse cx="49" cy="65" rx="12" ry="8" fill={green} transform="rotate(-18 49 65)"/>
        <Ellipse cx="89" cy="52" rx="12" ry="8" fill={green} transform="rotate(-18 89 52)"/>
      </G>}
      {stage==='adult'&&<G transform="rotate(-7 78 40)">
        <Rect x="39" y="14" rx="6" width="71" height="58" fill={green}/>
        <Rect x="43" y="29" rx="2" width="63" height="39" fill="#FFFFED"/>
        <Path d="M57 9V19M92 9V19" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
        {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><Circle key={i} cx={54+i%4*14} cy={37+Math.floor(i/4)*11} r="3" fill={green}/>)}
        <Circle cx="96" cy="48" r="7" stroke="#EA8130" fill="none" strokeWidth="3.7"/>
      </G>}
      <Path d="M126 13L128 20L135 22L128 24L126 31L124 24L117 22L124 20Z" fill={gold}/>
    </Svg>
  </View>;
}
