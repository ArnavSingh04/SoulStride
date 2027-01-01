import React,{useCallback,useMemo,useRef,useState} from 'react';
import {FlatList,Pressable,ScrollView,View,useWindowDimensions,type ViewToken} from 'react-native';
import Svg,{Circle,Path,Rect} from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';
import {Sheet} from './reader/controls';
import {Valley} from './Art';
import {T,useUI,type Icon} from './ui';
import {radius} from './theme';
import {geometry,riverPath,type NodeBox} from './pathGeometry';
import {treeArt,treeGeometry,type Tier} from './treeGeometry';
import type {Layout} from './journeys';
import type {Composition} from './outline';
import type {JourneyMap,LearnNode} from './learnModel';

export const viewIcons:Record<Layout,Icon>={list:'list-outline',path:'trail-sign-outline',tree:'leaf-outline'};
export function useLabels(){
  const {t}=useUI();
  return {
    list:t('List','सूची','ਸੂਚੀ'),path:t('Path','रास्ता','ਰਾਹ'),tree:t('Tree','पेड़','ਰੁੱਖ'),
    ready:t('Ready','तैयार','ਤਿਆਰ'),locked:t('Locked','बंद','ਬੰਦ'),due:t('Review','दोहराएँ','ਦੁਹਰਾਓ'),
    done:t('Completed','पूरा','ਪੂਰਾ'),read:t('Read already','पढ़ लिया','ਪੜ੍ਹ ਲਿਆ'),unread:t('Unread','अभी नहीं पढ़ा','ਅਜੇ ਨਹੀਂ ਪੜ੍ਹਿਆ'),
    next:t('Up next','आगे','ਅਗਲਾ'),here:t('Current','अभी यहाँ','ਇਸ ਵੇਲੇ ਇੱਥੇ'),
    focus:t('Back to current','अभी के पाठ पर जाएँ','ਮੌਜੂਦਾ ਪਾਠ ਉੱਤੇ ਜਾਓ'),
    status(n:LearnNode){
      return n.unit?(n.status==='done'?this.read:this.unread):this[n.status];
    },
    spoken(n:LearnNode){
      return [n.current?this.here:'',this.status(n),n.title,n.location].filter(Boolean).join('. ');
    }
  };
}
export function glyph(n:LearnNode):Icon{
  if(n.status==='due')return 'refresh';
  if(n.status==='locked')return 'lock-closed-outline';
  if(n.status==='done')return 'checkmark';
  if(n.unit)return n.current?'book':'book-outline';
  return n.current?'play':'play-outline';
}
export function Badge({node:n,size}:{node:LearnNode;size:number}){
  const {p}=useUI();
  const locked=n.status==='locked',done=n.status==='done',due=n.status==='due';
  return <View style={{width:size,height:size,borderRadius:locked?size*.32:size/2,alignItems:'center',justifyContent:'center',
    backgroundColor:n.current?p.action:due?p.warm:done?p.mint:p.card,borderWidth:n.current?3:1.7,
    borderColor:n.current?p.amber:locked?p.line:due?p.deep:p.action}}>
    <Ionicons name={glyph(n)} size={Math.round(size*.46)} color={n.current?p.on:locked?p.soft:due?p.deep:p.action}/>
  </View>;
}

function Thumbnail({kind}:{kind:Layout}){
  const {p}=useUI();
  const tree=kind==='tree',path=kind==='path';
  const dots=tree?[[17,21],[40,12],[63,21],[23,41],[57,41]]:path?[[20,10],[56,29],[23,49]]:[[14,10],[14,29],[14,48]];
  return <View accessible={false} importantForAccessibility="no-hide-descendants" style={{height:60,alignSelf:'stretch'}}>
    <Svg width="100%" height={60} viewBox="0 0 80 60">
      <Rect width={80} height={60} fill={p.paper} rx={9}/>
      {tree?<><Path fill={p.mint} d="M8 26Q3 9 26 11Q39 -8 52 11Q79 9 72 32Q76 50 40 47Q6 54 8 26Z"/>
        <Path fill={p.soft} d="M38 11Q41 35 17 21Q25 32 38 31Q40 47 22 40Q26 47 38 47Q37 53 29 54H53Q43 53 43 47Q54 46 58 40Q42 46 42 31Q57 31 63 21Q43 34 41 11Z"/></>:
        path?<Path d="M20 10C20 23 56 14 56 29S23 35 23 49" strokeWidth={4} stroke={p.line} fill="none"/>:
        <Path d="M28 10H65M28 29H57M28 48H67" stroke={p.soft} strokeWidth={4} strokeLinecap="round"/>}
      {dots.map(([x,y],i)=><Circle key={x+'-'+y} cx={x} cy={y} r={i===1?6:4} stroke={i===1?p.amber:p.action} strokeWidth={2} fill={i===1?p.action:p.paper}/>)}
    </Svg>
  </View>;
}
export function ViewPicker({value,select,close}:{value:Layout;select:(l:Layout)=>void;close:()=>void}){
  const {p,t}=useUI(),labels=useLabels();
  const {width,fontScale}=useWindowDimensions(),stack=width/fontScale<306;
  return <Sheet title={t('Choose a view','कैसे देखें','ਦਿੱਖ ਚੁਣੋ')} close={close}>
    <ScrollView contentContainerStyle={{paddingHorizontal:16,paddingBottom:22}}>
      <View accessibilityRole="radiogroup" style={{flexDirection:stack?'column':'row',gap:8}}>
        {(['list','path','tree'] as const).map(kind=>{
          const on=kind===value;
          return <Pressable key={kind} testID={'view-'+kind} accessibilityRole="radio" accessibilityState={{checked:on}}
            accessibilityLabel={labels[kind]} onPress={()=>select(kind)}
            style={({pressed})=>({flexDirection:stack?'row':'column',alignItems:'center',padding:8,gap:8,borderRadius:16,
              flex:stack?undefined:1,borderWidth:on?2:1,borderColor:on?p.action:p.line,backgroundColor:pressed||on?p.mint:p.card})}>
            <View style={{width:stack?90:'100%'}}><Thumbnail kind={kind}/></View>
            <View style={{flexDirection:'row',alignItems:'center',gap:4,flex:stack?1:undefined}}>
              <Ionicons name={on?'checkmark-circle':'ellipse-outline'} size={18} color={on?p.action:p.soft}/>
              <T size={15} style={{flexShrink:1}} color={on?p.action:p.ink} heavy>{labels[kind]}</T>
            </View>
          </Pressable>;
        })}
      </View>
    </ScrollView>
  </Sheet>;
}

type MapProps={
  map:JourneyMap;c:Composition;width:number;focus:number;
  open:(i:number,preview?:boolean)=>void;remember:(i:number)=>void;
  move:(c:Composition)=>void;
};
function Between({map,c,move}:{map:JourneyMap;c:Composition;move:(c:Composition)=>void}){
  const {p,t}=useUI();
  const i=map.chapters.indexOf(c),prev=map.chapters[i-1],next=map.chapters[i+1];
  return <View style={{padding:12,flexDirection:'row',gap:8}}>
    {[prev,next].map((chapter,index)=>chapter?<Pressable key={chapter.strand} testID={index?'next-composition':'previous-composition'}
      accessibilityRole="button" accessibilityLabel={(index?t('Next','आगे','ਅੱਗੇ'):t('Previous','पिछली','ਪਿਛਲੀ'))+'. '+chapter.title}
      onPress={()=>move(chapter)}
      style={({pressed})=>({flex:1,flexDirection:index?'row-reverse':'row',alignItems:'center',minHeight:50,padding:8,borderRadius:14,gap:4,backgroundColor:pressed?p.mint:p.card})}>
      <Ionicons name={index?'arrow-forward':'arrow-back'} color={p.action} size={19}/>
      <T color={p.action} size={14} heavy style={{flexShrink:1,textAlign:index?'right':'left'}}>{chapter.title}</T>
    </Pressable>:null)}
  </View>;
}

// Only save user-initiated movement. A layout pass or automatic jump must
// never overwrite a new cursor delivered by the passage player.
export function useAnchor<T>(remember:(row:T)=>void){
  const first=useRef<T|undefined>(undefined);
  const dragged=useRef(false);
  const watch=useCallback(({viewableItems}:{viewableItems:ViewToken<T>[]})=>{
    first.current=viewableItems.find(v=>v.isViewable)?.item;
  },[]);
  const commit=(end:boolean)=>{
    if(dragged.current&&first.current!==undefined)remember(first.current);
    if(end)dragged.current=false;
  };
  return {
    onViewableItemsChanged:watch,
    onScrollBeginDrag:()=>{dragged.current=true},
    onScrollEndDrag:()=>commit(false),
    onMomentumScrollEnd:()=>commit(true)
  };
}
function River({boxes,i,width,map,c}:{boxes:NodeBox[];i:number;width:number;map:JourneyMap;c:Composition}){
  const {p}=useUI();
  const box=boxes[i],prev=boxes[i-1],next=boxes[i+1];
  const stream=(path:string,passed:boolean)=><>
    <Path d={path} fill="none" stroke={passed?p.action:p.edge} strokeWidth={passed?11:12}/>
    <Path d={path} fill="none" stroke={passed?p.on:p.mint} strokeWidth={passed?2:7} strokeOpacity={passed?.4:1}/>
  </>;
  return <View style={{position:'absolute',top:0,left:0,overflow:'hidden'}} pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants">
    <Svg height={box.length} width={width} viewBox={[0,0,width,box.length].join(" ")} preserveAspectRatio="none">
      {prev&&stream(riverPath(prev,box,box),map.completed.has(c.rows[i-1]))}
      {next&&stream(riverPath(box,next,box),map.completed.has(c.rows[i]))}
    </Svg>
  </View>;
}
export function PathMap({map,c,width,focus,open,remember,move}:MapProps){
  const {p,scale}=useUI(),labels=useLabels();
  const [measure,resize]=useState<Record<number,number>>({});
  const selected=c.rows.indexOf(map.current);
  const markers=useMemo(()=>new Set(c.sections.filter(sec=>sec.rows.length>1).map(sec=>sec.rows[0])),[c]);
  // Large text follows a narrower bend so there is still room for words.
  // Measure just the mounted labels and keep the cubic shared by both rows.
  const boxes=useMemo(()=>{
    const large=width/scale<285;
    const result=geometry(c.rows.map(i=>map.nodes[i].title),width,scale,false,selected,measure);
    if(large)for(const box of result)box.x=width*[.18,.23,.72,.81,.74,.26][box.index%6];
    return result;
  },[c,map.nodes,width,scale,selected,measure]);
  const start=Math.max(0,c.rows.indexOf(focus)-(width/scale<285?0:1));
  // Let the list mount the entire short chapter when it may fit in the viewport.
  const initial=useRef(c.rows.length<=4?0:start);
  const anchor=useAnchor<number>(remember);
  return <FlatList testID="journey" data={c.rows} keyExtractor={i=>map.nodes[i].id} initialScrollIndex={initial.current}
    getItemLayout={(_,i)=>boxes[i]} initialNumToRender={7} windowSize={5} maxToRenderPerBatch={7} {...anchor}
    ListFooterComponent={<Between map={map} c={c} move={move}/>}
    renderItem={({item:i,index:k})=>{
      const n=map.nodes[i],{x,length:height}=boxes[k];
      const right=x<width*.5;
      const size=n.current?60:50;
      const margin=size/2+10,edge=Math.min(x,width-x)-size/2-7;
      const marker=markers.has(i)||!k;
      const valley=Math.min(46,Math.floor(edge));
      const location=n.unit?n.detail:marker?n.detail:'';
      return <Pressable testID={'node-'+i} accessibilityRole="button" accessibilityState={{selected:n.current}} accessibilityLabel={labels.spoken(n)}
        onPress={()=>open(i)} style={({pressed})=>({height,justifyContent:'center',backgroundColor:pressed?p.mint:p.paper})}>
        {({pressed})=><>
          <River boxes={boxes} i={k} width={width} map={map} c={c}/>
          <View style={{position:'absolute',left:x-size/2,top:(height-size)/2}}><Badge node={n} size={size}/></View>
          <View onLayout={event=>{
            const h=Math.ceil(event.nativeEvent.layout.height);
            if(h!==measure[k])resize(old=>old[k]===h?old:{...old,[k]:h});
          }} style={{marginLeft:right?x+margin:12,marginRight:right?12:width-x+margin,
            alignItems:right?'flex-start':'flex-end',backgroundColor:pressed?p.mint:p.paper,gap:1,paddingVertical:3,borderRadius:radius.sm}}>
            {(n.current||n.status==='due'||n.status==='done')&&<T size={14} heavy color={p.action}>{n.current&&n.status!=='due'?labels.next:labels.status(n)}</T>}
            <T size={n.current?17:15} heavy={n.status!=='locked'} color={n.status==='locked'?p.soft:p.ink}
              style={{textAlign:right?'left':'right'}} linespace={1.34}>{n.title}</T>
            {!!location&&<T size={14} color={p.soft} style={{textAlign:right?'left':'right'}}>{location}</T>}
          </View>
          {marker&&valley>=29&&<View style={{position:'absolute',top:9,left:right?3:width-valley-3}}><Valley width={valley}/></View>}
        </>}
      </Pressable>;
    }}/>
}
function Branch({tier,map,c,width,open}:Pick<MapProps,'map'|'c'|'width'|'open'>&{tier:Tier}){
  const {p,palette,dark,scale}=useUI(),labels=useLabels();
  const complete=tier.rows.every(i=>map.completed.has(i));
  const art=useMemo(()=>treeArt(tier,width,p,palette,dark,complete),[tier,width,p,palette,dark,complete]);
  const {size}=tier;
  return <View style={{height:tier.length}}>
    <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{position:'absolute',left:0,top:0}}>
      <Svg width={width} height={tier.length} viewBox={[0,0,width,tier.length].join(" ")} preserveAspectRatio="none">
        {art.map(({d,fill,opacity,transform},k)=><Path key={k} d={d} fill={fill} opacity={opacity} transform={transform}/>)}
      </Svg>
    </View>
    {tier.rows.map((i,j)=>{
      const n=map.nodes[i],number=c.rows.indexOf(i)+1,{x,y}=tier.centres[j];
      const locked=n.status==='locked',done=n.status==='done',due=n.status==='due';
      return <Pressable key={n.id} onPress={()=>open(i,true)} testID={'node-'+i}
        accessibilityRole="button" accessibilityState={{selected:n.current}} accessibilityLabel={number+'. '+labels.spoken(n)}
        style={({pressed})=>({position:'absolute',left:x-size/2,top:y-size/2,width:size,height:size,borderRadius:locked?size*.35:size/2,
          alignItems:'center',justifyContent:'center',borderWidth:n.current?4:2,
          backgroundColor:n.current?p.action:due?p.warm:done||pressed?p.mint:p.card,
          borderColor:n.current?p.amber:locked?p.line:due?p.deep:p.action})}>
        <T size={number>=100?14:17} center heavy color={n.current?p.on:locked?p.soft:p.ink} linespace={1.15}>{number}</T>
        <View style={{position:'absolute',bottom:-6,right:-5,width:24,height:24,alignItems:'center',justifyContent:'center',
          borderRadius:12,borderWidth:1,borderColor:p.paper,backgroundColor:locked?p.soft:due?p.deep:p.action}}>
          <Ionicons name={glyph(n)} size={scale>1?17:15} color={locked?p.paper:due?p.warm:p.on}/>
        </View>
      </Pressable>;
    })}
  </View>;
}
export function TreeMap(props:MapProps){
  const {c,map,width,focus,remember,move}=props;
  const {scale}=useUI();
  const data=useMemo(()=>treeGeometry(c.rows,width,scale),[c,width,scale]);
  const initial=useRef(data.length<=4?0:Math.max(0,data.findIndex(row=>row.rows.includes(focus))-(width/scale<285?0:1)));
  const anchor=useAnchor<Tier>(tier=>remember(tier.rows[0]));
  return <FlatList testID="journey" data={data} keyExtractor={row=>map.nodes[row.rows[0]].id}
    initialScrollIndex={initial.current} getItemLayout={(_,i)=>data[i]} initialNumToRender={6} windowSize={4} maxToRenderPerBatch={5}
    ListFooterComponent={<Between map={map} c={c} move={move}/>} {...anchor}
    renderItem={({item})=><Branch {...props} tier={item}/>}/>;
}
