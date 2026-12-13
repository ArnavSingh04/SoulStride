import {requireOptionalNativeModule} from 'expo-modules-core';

export type AudioStatus='downloading'|'ready'|'preparing'|'listening'|'cue'|'ended'|'interrupted'|'downloadFailed'|'unsupported';
export interface Pulse{session:number;status:AudioStatus;value:number;cue:string;millis:number}
type Engine={
  available:()=>boolean;lab:()=>boolean;listen:()=>number;download:()=>number;stop:()=>void;removeModel:()=>void;
  addListener:(name:'update',handler:(event:Pulse)=>void)=>{remove:()=>void};
};
export const audio=requireOptionalNativeModule<Engine>('SoulFollow');
