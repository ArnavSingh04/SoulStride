import React from 'react';
import {View} from 'react-native';
import Svg,{Path,Circle,Defs,LinearGradient,Stop,ClipPath,Rect,Ellipse,G} from 'react-native-svg';

// A single continuous stream: the shape reappears in the learning path.
export function Valley({width=134,night=false}:{width?:number;night?:boolean}){
  return <View style={{width,height:width*1.024}} accessible={false} importantForAccessibility="no-hide-descendants">
    <Svg width="100%" height="100%" viewBox="0 0 170 174">
      <Defs>
        <LinearGradient id="glow" x1="0" y1="0" x2="0.19" y2="1">
          <Stop offset="0" stopColor={night?'#125160':'#99DBDD'}/>
          <Stop offset=".63" stopColor={night?'#4F8E95':'#FFE3A9'}/>
          <Stop offset="1" stopColor="#F59B55"/>
        </LinearGradient>
        <LinearGradient id="river" x1=".4" x2=".6" y1="0" y2="1">
          <Stop offset="0" stopColor="#FFF1BA"/><Stop offset="1" stopColor="#8BE0DC"/>
        </LinearGradient>
        <ClipPath id="valley"><Path d="M14 91C17 36 46 10 93 9C128 9 166 35 162 97C160 131 132 159 79 160C41 161 12 131 14 91Z"/></ClipPath>
      </Defs>
      <G clipPath="url(#valley)">
        <Rect width="170" height="174" fill="url(#glow)"/>
        <Circle cx="100" cy="64" r="38" fill="#FFF2B8" opacity=".29"/>
        <Circle cx="100" cy="64" r="30" fill="#FFF2B8" opacity=".6"/>
        <Circle cx="100" cy="64" r="22" fill="#FFF7D2"/>
        <Path d="M0 81L34 56L53 69L75 57L110 82L145 55L172 68V174H0Z" fill="#8FBFB3"/>
        <Path d="M0 70L38 83L61 71L95 88L126 76L156 52L170 60L170 174H0Z" fill="#409C95"/>
        <Path d="M0 55Q27 64 44 82T99 94Q141 88 173 73V174H0Z" fill="#217A78"/>
        <Path d="M0 81Q38 87 62 100L94 97Q139 90 173 104V174H0Z" fill="#60AC8E"/>
        <Path d="M91 95C58 101 128 99 117 108C110 115 56 113 73 121C86 127 143 124 139 141L120 173H52C53 146 124 143 94 136S36 125 53 117S120 110 104 105C97 102 64 104 85 95Z" fill="url(#river)"/>
        <Path d="M3 97Q41 110 63 131L82 144Q54 150 40 172H0ZM172 98Q145 108 127 129L146 137L129 171H170Z" fill="#165E58"/>
        <Path d="M63 47H25M142 38H121M149 43H132M56 52H45" stroke="#FFFBEC" strokeWidth="2.5" strokeLinecap="round" opacity=".8"/>
      </G>
      <Path d="M40 31q5 0 8 6q2-6 9-7M66 27q4 0 6 4q2-5 7-5" stroke="#155858" strokeWidth="2.3" strokeLinecap="round" fill="none"/>
      {[[14,118,.76],[24,125,1.15],[40,133,.72],[144,116,.7],[155,108,.9]].map(([x,y,k],i)=>
        <G key={i} transform={'translate('+x+' '+y+') scale('+k+')'}>
          <Path d="M0-53L-8-30L-5-31L-12-15L-7-16L-16 0H16L8-16L12-14L5-33L9-30Z" fill={i%2?'#134D4B':'#28665D'}/>
          <Path d="M0-38V2" stroke="#0E4B49" strokeWidth="2.8" strokeLinecap="round"/>
        </G>)}
      <G fill="#FFA83A">{[[35,144],[45,138],[28,139],[129,152]].map(([x,y],i)=><Ellipse key={i} cx={x} cy={y} rx="3" ry="4"/>)}</G>
    </Svg>
  </View>;
}
