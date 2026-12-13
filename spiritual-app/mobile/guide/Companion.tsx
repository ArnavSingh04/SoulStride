import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

// A small floating morning sun. The static version is also the initial frame.
export function Companion({working}:{working:boolean}){
  const [reduce,setReduce]=useState(true);
  const lift=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    let active=true;
    const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduce);
    AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(active)setReduce(v)}).catch(()=>{});
    return ()=>{active=false;sub.remove()};
  },[]);
  useEffect(()=>{
    if(reduce){lift.setValue(0);return}
    const duration=working?580:2150;
    const motion=Animated.loop(Animated.sequence([
      Animated.timing(lift,{toValue:working?-6:-3,duration,useNativeDriver:true,isInteraction:false}),
      Animated.timing(lift,{toValue:0,duration,useNativeDriver:true,isInteraction:false})
    ]));
    motion.start();
    return ()=>motion.stop();
  },[working,reduce,lift]);
  return <Animated.View accessible={false} importantForAccessibility="no-hide-descendants"
      style={{transform:[{translateY:lift}]}}>
    <Svg width={76} height={82} viewBox="0 0 84 86">
      <Defs>
        <RadialGradient id="ember" cx="32%" cy="24%" rx="78%" ry="78%">
          <Stop offset="0" stopColor="#FFF9CB"/><Stop offset=".58" stopColor="#FFD366"/>
          <Stop offset="1" stopColor="#E4873B"/>
        </RadialGradient>
        <LinearGradient id="leaf" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#59B79D"/><Stop offset="1" stopColor="#12514A"/>
        </LinearGradient>
      </Defs>
      <Ellipse cx="42" cy="78" rx="21" ry="3" fill="#1D624F" opacity=".24"/>
      <Path d="M42 4v6M18 13l4 4M66 13l-4 4M6 35l6 1M78 35l-6 1" stroke="#E9AB43" strokeWidth="3.5" strokeLinecap="round"/>
      <Circle cx="42" cy="42" r="27" fill="url(#ember)"/>
      <Ellipse cx="31" cy="26" rx="6" ry="3" fill="white" opacity=".7" rotation="-27" origin="31,26"/>
      <Path d="M29 42q3 -4 6 0M49 42q3 -4 6 0M38 48q4 5 8 0" stroke="#413722" strokeWidth="2.6" strokeLinecap="round" fill="none"/>
      <Path d="M42 73Q17 74 8 51Q34 51 42 73Z" fill="url(#leaf)"/>
      <Path d="M40 73Q44 49 77 50Q67 75 40 73Z" fill="url(#leaf)"/>
      <Path d="M18 57q12 3 19 12m11-1q7-8 19-12" stroke="#9DDFC5" strokeWidth="1.7" opacity=".8" fill="none" strokeLinecap="round"/>
    </Svg>
  </Animated.View>;
}
